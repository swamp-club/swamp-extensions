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
 * OAuth 2.0 for the YouTube Data API: Google's installed-app flow with a
 * loopback redirect and PKCE, the code exchange and the refresh grant. No
 * secret, code, verifier or token ever goes into an error message.
 *
 * @module
 */

/** Where the OAuth and API requests go. */
export interface Endpoints {
  auth: string;
  token: string;
  api: string;
  upload: string;
}

export const GOOGLE_ENDPOINTS: Endpoints = {
  auth: "https://accounts.google.com/o/oauth2/v2/auth",
  token: "https://oauth2.googleapis.com/token",
  api: "https://www.googleapis.com/youtube/v3",
  upload: "https://www.googleapis.com/upload/youtube/v3",
};

/**
 * The narrowest single scope that covers upload, captions, video updates
 * and playlist items (youtube.upload alone can't do the last three).
 */
export const SCOPE = "https://www.googleapis.com/auth/youtube.force-ssl";

const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

/**
 * Google's endpoints, with any override applied. An override must be https,
 * or plain http on this machine (a test stub): the client secret and tokens
 * go wherever these point.
 */
export function resolveEndpoints(
  override: Partial<Endpoints> | undefined,
): Endpoints {
  const out = { ...GOOGLE_ENDPOINTS, ...override };
  for (const [key, value] of Object.entries(out)) {
    let url: URL;
    try {
      url = new URL(value);
    } catch {
      throw new Error(`endpoints.${key} is not a URL`);
    }
    const local = url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname);
    if (url.protocol !== "https:" && !local) {
      throw new Error(
        `endpoints.${key} must be https, or http on 127.0.0.1/localhost`,
      );
    }
  }
  return out;
}

export interface OAuthClient {
  clientId: string;
  clientSecret: string;
}

export class OAuthError extends Error {
  constructor(message: string, readonly code?: string) {
    super(message);
    this.name = "OAuthError";
  }
}

function base64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomToken(bytes: number): string {
  return base64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

export interface Pkce {
  verifier: string;
  challenge: string;
  state: string;
}

export async function newPkce(): Promise<Pkce> {
  const verifier = randomToken(48);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(verifier),
  );
  return {
    verifier,
    challenge: base64url(new Uint8Array(digest)),
    state: randomToken(16),
  };
}

export function loopbackRedirectUri(port: number): string {
  return `http://127.0.0.1:${port}/`;
}

/** The consent URL the user opens in a browser. */
export function consentUrl(
  endpoints: Endpoints,
  clientId: string,
  redirectUri: string,
  pkce: Pkce,
): string {
  const url = new URL(endpoints.auth);
  url.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: SCOPE,
    // offline + consent: Google returns a refresh token every time.
    access_type: "offline",
    prompt: "consent",
    code_challenge: pkce.challenge,
    code_challenge_method: "S256",
    state: pkce.state,
  }).toString();
  return url.toString();
}

/** The authorization code from a redirect URL, after checking its state. */
export function codeFromRedirect(redirect: string, state: string): string {
  let url: URL;
  try {
    url = new URL(redirect);
  } catch {
    throw new OAuthError(
      "redirectUrl is not a URL: paste the whole address from the browser",
    );
  }
  const error = url.searchParams.get("error");
  if (error) {
    throw new OAuthError(`Google refused the consent: ${error}`, error);
  }
  if (url.searchParams.get("state") !== state) {
    throw new OAuthError(
      "the redirect's state doesn't match this authorization: start authorize again",
      "state_mismatch",
    );
  }
  const code = url.searchParams.get("code");
  if (!code) throw new OAuthError("the redirect URL has no code");
  return code;
}

const DONE_PAGE = "<!doctype html><title>swamp</title>" +
  "<p>Authorized. You can close this tab and go back to swamp.</p>";

/**
 * Listen on 127.0.0.1:`port` for the one redirect from Google's consent
 * page; resolves with its code. `onListening` gets the redirect URI once the
 * port is bound (port 0 picks a free one).
 */
export async function waitForRedirect(opts: {
  port: number;
  state: string;
  timeoutMs: number;
  signal: AbortSignal;
  onListening: (redirectUri: string) => void;
}): Promise<{ code: string; redirectUri: string }> {
  let settle!: {
    resolve: (code: string) => void;
    reject: (e: Error) => void;
  };
  const result = new Promise<string>((resolve, reject) => {
    settle = { resolve, reject };
  });
  const stop = new AbortController();
  const server = Deno.serve({
    hostname: "127.0.0.1",
    port: opts.port,
    signal: stop.signal,
    onListen: () => {},
  }, (req) => {
    const url = new URL(req.url);
    if (!url.searchParams.has("code") && !url.searchParams.has("error")) {
      return new Response("not found", { status: 404 });
    }
    // Not this authorization's redirect: refuse it and keep waiting.
    if (url.searchParams.get("state") !== opts.state) {
      return new Response("unexpected request", { status: 400 });
    }
    try {
      settle.resolve(codeFromRedirect(req.url, opts.state));
      return new Response(DONE_PAGE, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    } catch (e) {
      settle.reject(e as Error);
      return new Response("Authorization failed; see swamp's output.", {
        status: 400,
      });
    }
  });
  const redirectUri = loopbackRedirectUri(server.addr.port);
  const timer = setTimeout(
    () =>
      settle.reject(
        new OAuthError(
          `no redirect within ${Math.round(opts.timeoutMs / 1000)}s: ` +
            "open the URL in a browser that can reach this port " +
            "(over ssh: ssh -L <port>:127.0.0.1:<port>), or run authorize " +
            "with listen=false and paste the redirect URL",
          "timeout",
        ),
      ),
    opts.timeoutMs,
  );
  const onAbort = () => settle.reject(new OAuthError("cancelled", "aborted"));
  opts.signal.addEventListener("abort", onAbort, { once: true });
  try {
    opts.onListening(redirectUri);
    return { code: await result, redirectUri };
  } finally {
    clearTimeout(timer);
    opts.signal.removeEventListener("abort", onAbort);
    stop.abort();
    await server.finished;
  }
}

interface TokenResponse {
  access_token?: string;
  refresh_token?: string;
  scope?: string;
  error?: string;
  error_description?: string;
}

async function tokenRequest(
  endpoints: Endpoints,
  params: Record<string, string>,
  signal?: AbortSignal,
): Promise<TokenResponse> {
  let res: Response;
  try {
    res = await fetch(endpoints.token, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(params).toString(),
      signal,
    });
  } catch (e) {
    if (signal?.aborted) throw e;
    throw new OAuthError(
      `couldn't reach Google's token endpoint: ${(e as Error).name}`,
      "network",
    );
  }
  const text = await res.text();
  let body: TokenResponse = {};
  try {
    body = JSON.parse(text);
  } catch { /* an HTML error page: handled below */ }
  if (!res.ok || body.error) {
    const code = body.error ?? `http_${res.status}`;
    const why = body.error_description
      ? `: ${body.error_description.replace(/\.+$/, "")}`
      : "";
    const hint = code === "invalid_grant"
      ? ". The refresh token was revoked or expired: run authorize again " +
        "(a consent screen in Testing mode expires tokens after 7 days; " +
        "set it to In production)"
      : code === "invalid_client"
      ? ". Check the OAuth client id and secret"
      : "";
    throw new OAuthError(
      `Google's token endpoint refused the request (HTTP ${res.status} ${code})${why}${hint}`,
      code,
    );
  }
  return body;
}

export async function exchangeCode(
  endpoints: Endpoints,
  client: OAuthClient,
  code: string,
  verifier: string,
  redirectUri: string,
  signal?: AbortSignal,
): Promise<{ accessToken: string; refreshToken: string; scope: string }> {
  const body = await tokenRequest(endpoints, {
    grant_type: "authorization_code",
    code,
    code_verifier: verifier,
    redirect_uri: redirectUri,
    client_id: client.clientId,
    client_secret: client.clientSecret,
  }, signal);
  if (!body.access_token) {
    throw new OAuthError("Google returned no access token");
  }
  if (!body.refresh_token) {
    throw new OAuthError(
      "Google returned no refresh token: remove this app's access at " +
        "https://myaccount.google.com/permissions and run authorize again",
      "no_refresh_token",
    );
  }
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token,
    scope: body.scope ?? SCOPE,
  };
}

export async function refreshAccessToken(
  endpoints: Endpoints,
  client: OAuthClient,
  refreshToken: string,
  signal?: AbortSignal,
): Promise<string> {
  const body = await tokenRequest(endpoints, {
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: client.clientId,
    client_secret: client.clientSecret,
  }, signal);
  if (!body.access_token) {
    throw new OAuthError("Google returned no access token");
  }
  return body.access_token;
}
