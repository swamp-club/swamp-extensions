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
 * Test double: Google's token endpoint and the slice of the YouTube Data
 * API the youtube behavior uses, on a local port, with faults to inject.
 *
 * @module
 */

import type { Endpoints } from "./oauth.ts";
import type { VideoResource } from "./client.ts";

export interface StubCall {
  op: string;
  method: string;
  /** The JSON part of the request, when it had one. */
  json?: Record<string, unknown>;
}

/**
 * What a fault does to one request: answer with this response instead, or
 * "partial" (an upload chunk: keep half the bytes, then answer 503).
 */
export type Fault = Response | "partial";

function googleError(status: number, reason: string, message: string) {
  return Response.json(
    { error: { code: status, message, errors: [{ reason, message }] } },
    { status },
  );
}

function rand(): string {
  return crypto.randomUUID().replaceAll("-", "");
}

async function sha256(text: string): Promise<string> {
  const d = new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
  );
  let s = "";
  for (const b of d) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** The JSON part of a multipart/related body, and the media after it. */
function splitMultipart(body: Uint8Array, contentType: string) {
  const boundary = contentType.match(/boundary=(.+)$/)?.[1] ?? "";
  const text = new TextDecoder().decode(body);
  const parts = text.split(`--${boundary}`).slice(1, -1);
  const content = (p: string) =>
    p.slice(p.indexOf("\r\n\r\n") + 4).replace(/\r\n$/, "");
  return {
    json: JSON.parse(content(parts[0])),
    media: content(parts[1] ?? ""),
  };
}

export class YoutubeStub {
  readonly clientId = "stub-client.apps.googleusercontent.com";
  readonly clientSecret = `GOCSPX-stub-secret-${rand()}`;
  readonly authCode = `4/stub-code-${rand()}`;
  readonly refreshToken = `1//stub-refresh-${rand()}`;
  accessToken = `ya29.stub-access-${rand()}`;

  channel: { id: string; title: string } | null = {
    id: "UCstubchannel",
    title: "Stub Channel",
  };
  /** Custom thumbnails need a verified channel. */
  verified = true;
  refreshRevoked = false;

  calls: StubCall[] = [];
  videos = new Map<string, VideoResource & { bytes: number }>();
  sessions = new Map<
    string,
    { size: number; received: Uint8Array[]; got: number; video: VideoResource }
  >();
  captions = new Map<string, { videoId: string; text: string }>();
  thumbnails = new Map<string, number>();
  playlistItems: { id: string; playlistId: string; videoId: string }[] = [];
  /** Session URLs handed out, to check they never leak. */
  sessionUrls: string[] = [];
  /** Faults by op, consumed one per matching request. */
  faults = new Map<string, Fault[]>();

  private challenge?: string;
  private redirectUri?: string;
  private server!: Deno.HttpServer<Deno.NetAddr>;
  base = "";

  start(): this {
    this.server = Deno.serve(
      { hostname: "127.0.0.1", port: 0, onListen: () => {} },
      (req) => this.handle(req),
    );
    this.base = `http://127.0.0.1:${this.server.addr.port}`;
    return this;
  }

  async stop(): Promise<void> {
    await this.server.shutdown();
  }

  get endpoints(): Endpoints {
    return {
      auth: `${this.base}/o/oauth2/v2/auth`,
      token: `${this.base}/token`,
      api: `${this.base}/youtube/v3`,
      upload: `${this.base}/upload/youtube/v3`,
    };
  }

  fail(op: string, ...faults: Fault[]): void {
    this.faults.set(op, [...(this.faults.get(op) ?? []), ...faults]);
  }

  /** Play the user at the consent screen: the URL the browser lands on. */
  consent(url: string): string {
    const u = new URL(url);
    this.challenge = u.searchParams.get("code_challenge") ?? undefined;
    this.redirectUri = u.searchParams.get("redirect_uri") ?? undefined;
    const back = new URL(this.redirectUri!);
    back.searchParams.set("code", this.authCode);
    back.searchParams.set("state", u.searchParams.get("state") ?? "");
    back.searchParams.set("scope", u.searchParams.get("scope") ?? "");
    return back.toString();
  }

  ops(): string[] {
    return this.calls.map((c) => c.op);
  }

  private fault(op: string): Fault | undefined {
    const q = this.faults.get(op);
    return q?.shift();
  }

  private async handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    if (path === "/token") return await this.token(req);
    const op = this.opOf(req.method, path, url);
    const body = new Uint8Array(await req.arrayBuffer());
    const type = req.headers.get("content-type") ?? "";
    let json: Record<string, unknown> | undefined;
    if (type.startsWith("application/json") && body.length) {
      json = JSON.parse(new TextDecoder().decode(body));
    } else if (type.startsWith("multipart/related")) {
      json = splitMultipart(body, type).json;
    }
    this.calls.push({ op, method: req.method, json });
    if (req.headers.get("authorization") !== `Bearer ${this.accessToken}`) {
      return googleError(401, "authError", "Invalid Credentials");
    }
    const f = this.fault(op);
    if (f instanceof Response) return f;
    switch (op) {
      case "channels.list":
        return Response.json({
          items: this.channel
            ? [{ id: this.channel.id, snippet: { title: this.channel.title } }]
            : [],
        });
      case "videos.list": {
        const v = this.videos.get(url.searchParams.get("id") ?? "");
        return Response.json({ items: v ? [this.public(v)] : [] });
      }
      case "videos.update": {
        const v = this.videos.get(String(json?.id));
        if (!v) return googleError(404, "videoNotFound", "no such video");
        v.snippet = json!.snippet as VideoResource["snippet"];
        v.status = { ...json!.status as object, uploadStatus: "processed" };
        return Response.json(this.public(v));
      }
      case "videos.insert.start":
        return this.startSession(req, json ?? {});
      case "videos.insert.put":
        return this.put(req, url, body, f === "partial");
      case "captions.insert": {
        const { media } = splitMultipart(body, type);
        const id = `cap-${rand().slice(0, 8)}`;
        const snippet = json!.snippet as { videoId: string };
        this.captions.set(id, { videoId: snippet.videoId, text: media });
        return Response.json({ id });
      }
      case "captions.update": {
        const { media } = splitMultipart(body, type);
        const c = this.captions.get(String(json?.id));
        if (!c) return googleError(404, "captionNotFound", "no such caption");
        c.text = media;
        return Response.json({ id: json!.id });
      }
      case "thumbnails.set": {
        if (!this.verified) {
          return googleError(
            403,
            "forbidden",
            "The authenticated user doesn't have permissions to upload and set custom video thumbnails.",
          );
        }
        this.thumbnails.set(url.searchParams.get("videoId") ?? "", body.length);
        return Response.json({ items: [{ default: { url: "x" } }] });
      }
      case "playlistItems.insert": {
        const s = json!.snippet as {
          playlistId: string;
          resourceId: { videoId: string };
        };
        const id = `pli-${rand().slice(0, 8)}`;
        this.playlistItems.push({
          id,
          playlistId: s.playlistId,
          videoId: s.resourceId.videoId,
        });
        return Response.json({ id });
      }
    }
    return new Response("not found", { status: 404 });
  }

  private opOf(method: string, path: string, url: URL): string {
    const api = path.replace(/^\/(upload\/)?youtube\/v3\//, "");
    if (path.startsWith("/upload/session/")) return "videos.insert.put";
    if (path.startsWith("/upload/") && api === "videos") {
      return "videos.insert.start";
    }
    if (api === "captions") {
      return method === "POST" ? "captions.insert" : "captions.update";
    }
    if (api === "thumbnails/set") return "thumbnails.set";
    if (api === "videos") {
      return method === "GET" ? "videos.list" : "videos.update";
    }
    if (api === "channels") return "channels.list";
    if (api === "playlistItems") return "playlistItems.insert";
    return `${method} ${url.pathname}`;
  }

  private public(v: VideoResource & { bytes: number }): VideoResource {
    return { id: v.id, snippet: v.snippet, status: v.status };
  }

  private async token(req: Request): Promise<Response> {
    const form = new URLSearchParams(await req.text());
    const grant = form.get("grant_type") ?? "";
    this.calls.push({ op: `token.${grant}`, method: "POST" });
    const f = this.fault(`token.${grant}`);
    if (f instanceof Response) return f;
    if (
      form.get("client_id") !== this.clientId ||
      form.get("client_secret") !== this.clientSecret
    ) {
      return Response.json({
        error: "invalid_client",
        error_description: "The OAuth client was not found.",
      }, { status: 401 });
    }
    if (grant === "authorization_code") {
      const ok = form.get("code") === this.authCode &&
        form.get("redirect_uri") === this.redirectUri &&
        this.challenge !== undefined &&
        await sha256(form.get("code_verifier") ?? "") === this.challenge;
      if (!ok) {
        return Response.json({
          error: "invalid_grant",
          error_description: "Bad Request",
        }, { status: 400 });
      }
      return Response.json({
        access_token: this.accessToken,
        refresh_token: this.refreshToken,
        scope: "https://www.googleapis.com/auth/youtube.force-ssl",
        token_type: "Bearer",
        expires_in: 3599,
      });
    }
    if (grant === "refresh_token") {
      if (
        this.refreshRevoked || form.get("refresh_token") !== this.refreshToken
      ) {
        return Response.json({
          error: "invalid_grant",
          error_description: "Token has been expired or revoked.",
        }, { status: 400 });
      }
      return Response.json({
        access_token: this.accessToken,
        token_type: "Bearer",
        expires_in: 3599,
      });
    }
    return Response.json({ error: "unsupported_grant_type" }, { status: 400 });
  }

  private startSession(req: Request, json: Record<string, unknown>) {
    const size = Number(req.headers.get("x-upload-content-length"));
    const id = rand();
    this.sessions.set(id, {
      size,
      received: [],
      got: 0,
      video: {
        id: "",
        snippet: json.snippet as VideoResource["snippet"],
        status: json.status as VideoResource["status"],
      },
    });
    const location =
      `${this.base}/upload/session/${id}?upload_id=secret-${rand()}`;
    this.sessionUrls.push(location);
    return new Response(null, { status: 200, headers: { location } });
  }

  private put(
    req: Request,
    url: URL,
    body: Uint8Array,
    partial: boolean,
  ): Response {
    const s = this.sessions.get(url.pathname.split("/").pop() ?? "");
    if (!s) return new Response("gone", { status: 404 });
    const range = req.headers.get("content-range") ?? "";
    const status = () =>
      new Response(null, {
        status: 308,
        headers: s.got ? { range: `bytes=0-${s.got - 1}` } : {},
      });
    if (range.startsWith("bytes */")) {
      return s.got === s.size ? this.finish(s) : status();
    }
    const m = range.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
    if (!m || Number(m[1]) !== s.got) {
      return new Response("bad range", { status: 400 });
    }
    const keep = partial ? body.subarray(0, Math.floor(body.length / 2)) : body;
    s.received.push(keep.slice());
    s.got += keep.length;
    if (partial) return googleError(503, "backendError", "Backend Error");
    return s.got === s.size ? this.finish(s) : status();
  }

  private finish(
    s: { size: number; video: VideoResource; got: number },
  ): Response {
    if (!s.video.id) {
      s.video.id = `vid${rand().slice(0, 8)}`;
      this.videos.set(s.video.id, {
        ...s.video,
        status: { ...s.video.status, uploadStatus: "uploaded" },
        bytes: s.got,
      });
    }
    return Response.json(this.public(this.videos.get(s.video.id)!), {
      status: 201,
    });
  }
}
