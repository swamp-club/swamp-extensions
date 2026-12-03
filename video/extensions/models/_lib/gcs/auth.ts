// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Google Cloud Storage access tokens: from a credentials JSON handed in (a
 * service-account key or an authorized_user file, read from a vault), or
 * else from Application Default Credentials: GOOGLE_APPLICATION_CREDENTIALS,
 * gcloud's ADC file, then the metadata server.
 *
 * @module
 */

const SCOPE = "https://www.googleapis.com/auth/devstorage.read_write";
const GOOGLE_TOKEN_URI = "https://oauth2.googleapis.com/token";
const METADATA_TOKEN =
  "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token";
const TOKEN_TIMEOUT_MS = 10_000;

interface ServiceAccountKey {
  type: "service_account";
  client_email: string;
  private_key: string;
  token_uri?: string;
}

interface AuthorizedUser {
  type: "authorized_user";
  client_id: string;
  client_secret: string;
  refresh_token: string;
  token_uri?: string;
}

type Credentials = ServiceAccountKey | AuthorizedUser;

/** Returns a current access token, refreshing it shortly before it expires. */
export type TokenSource = () => Promise<string>;

function base64url(data: Uint8Array): string {
  let s = "";
  for (let i = 0; i < data.length; i += 8192) {
    s += String.fromCharCode(...data.subarray(i, i + 8192));
  }
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function json(o: unknown): string {
  return base64url(new TextEncoder().encode(JSON.stringify(o)));
}

async function signedJwt(sa: ServiceAccountKey, aud: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const input = `${json({ alg: "RS256", typ: "JWT" })}.${
    json({ iss: sa.client_email, scope: SCOPE, aud, iat: now, exp: now + 3600 })
  }`;
  const pem = sa.private_key.replace(/-----[A-Z ]+-----|\s/g, "");
  const key = await crypto.subtle.importKey(
    "pkcs8",
    Uint8Array.from(atob(pem), (c) => c.charCodeAt(0)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(input),
  );
  return `${input}.${base64url(new Uint8Array(sig))}`;
}

/** Parse a credentials JSON, saying what's wrong without echoing it. */
export function parseCredentials(text: string, where: string): Credentials {
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(text);
  } catch {
    throw new Error(`${where} is not JSON`);
  }
  if (
    c.type === "service_account" && typeof c.client_email === "string" &&
    typeof c.private_key === "string"
  ) return c as unknown as ServiceAccountKey;
  if (
    c.type === "authorized_user" && typeof c.client_id === "string" &&
    typeof c.client_secret === "string" && typeof c.refresh_token === "string"
  ) return c as unknown as AuthorizedUser;
  throw new Error(
    `${where} is neither a service-account key nor an authorized_user file`,
  );
}

async function tokenRequest(
  url: string,
  init: RequestInit,
  what: string,
  signal: AbortSignal,
): Promise<{ token: string; expiresIn: number }> {
  const res = await fetch(url, {
    ...init,
    signal: AbortSignal.any([signal, AbortSignal.timeout(TOKEN_TIMEOUT_MS)]),
  });
  const text = await res.text();
  if (!res.ok) {
    // The token endpoint's error body names the reason (invalid_grant and
    // so on) and carries no secret.
    const reason = text.match(/"error"\s*:\s*"([^"]+)"/)?.[1] ?? text.slice(
      0,
      200,
    );
    throw new Error(`${what} failed (${res.status}): ${reason}`);
  }
  const body = JSON.parse(text) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!body.access_token) throw new Error(`${what} returned no access token`);
  return { token: body.access_token, expiresIn: body.expires_in ?? 3600 };
}

/** A token_uri must be https, or http on this machine (a test fake). */
function checkTokenUri(uri: string): string {
  let url: URL;
  try {
    url = new URL(uri);
  } catch {
    throw new Error("the credentials' token_uri is not a URL");
  }
  const local = url.protocol === "http:" &&
    ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !local) {
    throw new Error(
      "the credentials' token_uri must be https, or http on 127.0.0.1/localhost",
    );
  }
  return uri;
}

function fromCredentials(c: Credentials, signal: AbortSignal) {
  if (c.type === "service_account") {
    const uri = checkTokenUri(c.token_uri ?? GOOGLE_TOKEN_URI);
    return async () =>
      tokenRequest(
        uri,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: await signedJwt(c, uri),
          }),
        },
        "the service-account token exchange",
        signal,
      );
  }
  const uri = checkTokenUri(c.token_uri ?? GOOGLE_TOKEN_URI);
  return () =>
    tokenRequest(
      uri,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          client_id: c.client_id,
          client_secret: c.client_secret,
          refresh_token: c.refresh_token,
        }),
      },
      "refreshing the gcloud credentials (gcloud auth application-default login)",
      signal,
    );
}

async function readIfExists(path: string): Promise<string | undefined> {
  try {
    return await Deno.readTextFile(path);
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) return undefined;
    throw e;
  }
}

function adcFile(): string | undefined {
  const config = Deno.env.get("CLOUDSDK_CONFIG");
  if (config) return `${config}/application_default_credentials.json`;
  if (Deno.build.os === "windows") {
    const appData = Deno.env.get("APPDATA");
    return appData
      ? `${appData}/gcloud/application_default_credentials.json`
      : undefined;
  }
  const home = Deno.env.get("HOME");
  return home
    ? `${home}/.config/gcloud/application_default_credentials.json`
    : undefined;
}

/**
 * A token source for GCS. `credentialsJson` wins; without it, ADC in the
 * usual order. Nothing is fetched until the first token is asked for.
 */
export function gcsTokenSource(
  credentialsJson: string | undefined,
  signal: AbortSignal,
): TokenSource {
  let fetchToken:
    | (() => Promise<{ token: string; expiresIn: number }>)
    | undefined;
  let cached: { token: string; expiresAt: number } | undefined;
  const resolve = async () => {
    if (credentialsJson) {
      return fromCredentials(
        parseCredentials(credentialsJson, "gcsCredentialsJson"),
        signal,
      );
    }
    const envPath = Deno.env.get("GOOGLE_APPLICATION_CREDENTIALS");
    if (envPath) {
      const text = await readIfExists(envPath);
      if (text === undefined) {
        throw new Error(
          `GOOGLE_APPLICATION_CREDENTIALS points at ${envPath}, which doesn't exist`,
        );
      }
      return fromCredentials(
        parseCredentials(text, "GOOGLE_APPLICATION_CREDENTIALS"),
        signal,
      );
    }
    const file = adcFile();
    const text = file ? await readIfExists(file) : undefined;
    if (text !== undefined) {
      return fromCredentials(parseCredentials(text, file!), signal);
    }
    return () =>
      tokenRequest(
        METADATA_TOKEN,
        { headers: { "Metadata-Flavor": "Google" } },
        "no GCS credentials: pass gcsCredentialsJson, run gcloud auth application-default login, or run on Google Cloud; the metadata server request",
        signal,
      );
  };
  return async () => {
    if (cached && Date.now() < cached.expiresAt - 60_000) return cached.token;
    fetchToken ??= await resolve();
    const { token, expiresIn } = await fetchToken();
    cached = { token, expiresAt: Date.now() + expiresIn * 1000 };
    return token;
  };
}
