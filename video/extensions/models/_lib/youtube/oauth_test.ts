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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  codeFromRedirect,
  consentUrl,
  exchangeCode,
  GOOGLE_ENDPOINTS,
  newPkce,
  OAuthError,
  refreshAccessToken,
  resolveEndpoints,
  SCOPE,
  waitForRedirect,
} from "./oauth.ts";
import { YoutubeStub } from "./stub.ts";

Deno.test("resolveEndpoints: Google by default; overrides only https or local http", () => {
  assertEquals(resolveEndpoints(undefined), GOOGLE_ENDPOINTS);
  assertEquals(
    resolveEndpoints({ token: "http://127.0.0.1:9/token" }).token,
    "http://127.0.0.1:9/token",
  );
  assertEquals(
    resolveEndpoints({ api: "https://proxy.example.com/yt" }).api,
    "https://proxy.example.com/yt",
  );
  assertThrows(
    () => resolveEndpoints({ token: "http://evil.example.com/token" }),
    Error,
    "endpoints.token must be https",
  );
  assertThrows(() => resolveEndpoints({ api: "nope" }), Error, "not a URL");
});

Deno.test("consentUrl: narrow scope, offline, PKCE S256 and state", async () => {
  const pkce = await newPkce();
  const url = new URL(
    consentUrl(GOOGLE_ENDPOINTS, "cid", "http://127.0.0.1:8391/", pkce),
  );
  const p = url.searchParams;
  assertEquals(p.get("scope"), SCOPE);
  assertEquals(p.get("access_type"), "offline");
  assertEquals(p.get("prompt"), "consent");
  assertEquals(p.get("code_challenge_method"), "S256");
  assertEquals(p.get("code_challenge"), pkce.challenge);
  assertEquals(p.get("state"), pkce.state);
  // the verifier itself never goes in the URL
  assert(!url.toString().includes(pkce.verifier));
});

Deno.test("codeFromRedirect: state checked, consent refusal named", () => {
  assertEquals(
    codeFromRedirect("http://127.0.0.1:1/?code=abc&state=s1", "s1"),
    "abc",
  );
  const e = assertThrows(
    () => codeFromRedirect("http://127.0.0.1:1/?code=abc&state=other", "s1"),
    OAuthError,
  );
  assertEquals(e.code, "state_mismatch");
  assertThrows(
    () => codeFromRedirect("http://127.0.0.1:1/?error=access_denied", "s1"),
    OAuthError,
    "access_denied",
  );
  assertThrows(() => codeFromRedirect("not a url", "s1"), OAuthError);
});

Deno.test("waitForRedirect: takes the browser's redirect on a free port", async () => {
  const ctl = new AbortController();
  let uri = "";
  const waiting = waitForRedirect({
    port: 0,
    state: "st",
    timeoutMs: 5000,
    signal: ctl.signal,
    onListening: (u) => uri = u,
  });
  assert(uri.startsWith("http://127.0.0.1:"));
  // a stray favicon request, or one with another state, doesn't end the wait
  await (await fetch(`${uri}favicon.ico`)).body?.cancel();
  const stray = await fetch(`${uri}?code=forged&state=other`);
  assertEquals(stray.status, 400);
  await stray.body?.cancel();
  const res = await fetch(`${uri}?code=the-code&state=st`);
  assertStringIncludes(await res.text(), "Authorized");
  const got = await waiting;
  assertEquals(got, { code: "the-code", redirectUri: uri });
});

Deno.test("waitForRedirect: times out with the ssh and paste hints", async () => {
  const e = await assertRejects(
    () =>
      waitForRedirect({
        port: 0,
        state: "st",
        timeoutMs: 50,
        signal: new AbortController().signal,
        onListening: () => {},
      }),
    OAuthError,
  );
  assertStringIncludes(e.message, "ssh -L");
  assertStringIncludes(e.message, "listen=false");
});

Deno.test("exchangeCode: PKCE verified; a wrong verifier is invalid_grant", async () => {
  const stub = new YoutubeStub().start();
  try {
    const pkce = await newPkce();
    const redirect = stub.consent(
      consentUrl(stub.endpoints, stub.clientId, "http://127.0.0.1:5/", pkce),
    );
    const code = codeFromRedirect(redirect, pkce.state);
    const client = {
      clientId: stub.clientId,
      clientSecret: stub.clientSecret,
    };
    const bad = await assertRejects(
      () =>
        exchangeCode(
          stub.endpoints,
          client,
          code,
          "wrong-verifier",
          "http://127.0.0.1:5/",
        ),
      OAuthError,
    );
    assertEquals(bad.code, "invalid_grant");
    const tokens = await exchangeCode(
      stub.endpoints,
      client,
      code,
      pkce.verifier,
      "http://127.0.0.1:5/",
    );
    assertEquals(tokens.refreshToken, stub.refreshToken);
    assertEquals(
      await refreshAccessToken(stub.endpoints, client, tokens.refreshToken),
      stub.accessToken,
    );
  } finally {
    await stub.stop();
  }
});

Deno.test("refreshAccessToken: revoked token and bad client named, secrets kept out", async () => {
  const stub = new YoutubeStub().start();
  try {
    stub.refreshRevoked = true;
    const client = {
      clientId: stub.clientId,
      clientSecret: stub.clientSecret,
    };
    const e = await assertRejects(
      () => refreshAccessToken(stub.endpoints, client, stub.refreshToken),
      OAuthError,
    );
    assertStringIncludes(e.message, "run authorize again");
    assertStringIncludes(e.message, "7 days");
    assert(!e.message.includes(stub.refreshToken));
    assert(!e.message.includes(stub.clientSecret));
    const c = await assertRejects(
      () =>
        refreshAccessToken(
          stub.endpoints,
          { ...client, clientSecret: "wrong" },
          stub.refreshToken,
        ),
      OAuthError,
    );
    assertStringIncludes(c.message, "invalid_client");
  } finally {
    await stub.stop();
  }
});

Deno.test("token endpoint: an HTML error page still gives a clear error", async () => {
  const stub = new YoutubeStub().start();
  try {
    stub.fail(
      "token.refresh_token",
      new Response("<html><body><h1>502 Bad Gateway</h1></body></html>", {
        status: 502,
        headers: { "content-type": "text/html" },
      }),
    );
    const e = await assertRejects(
      () =>
        refreshAccessToken(stub.endpoints, {
          clientId: stub.clientId,
          clientSecret: stub.clientSecret,
        }, stub.refreshToken),
      OAuthError,
    );
    assertStringIncludes(e.message, "HTTP 502");
  } finally {
    await stub.stop();
  }
});
