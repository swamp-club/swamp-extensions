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
 * Test double: a token endpoint and the slice of the Cloud Storage JSON API
 * the GCS client uses, on a local port. Every write must carry
 * ifGenerationMatch=0; one without it is refused, so a test proves the
 * client never overwrites.
 *
 * @module
 */

export interface FakeGcsCall {
  op: string;
  object?: string;
}

function gcsError(status: number, message: string): Response {
  return Response.json({ error: { code: status, message } }, { status });
}

export class FakeGcs {
  readonly accessToken = `ya29.fake-gcs-${crypto.randomUUID()}`;
  /** "bucket/name" -> bytes */
  objects = new Map<string, Uint8Array<ArrayBuffer>>();
  calls: FakeGcsCall[] = [];
  /** Prefixes per list page, to exercise paging. */
  pageSize = 1000;
  /** Grant types the token endpoint saw. */
  grants: string[] = [];
  /** Runs before an object is committed: lets a test race another writer. */
  beforeCommit?: (object: string) => void;
  /** Answer the next request of an op with this instead. */
  faults = new Map<string, Response[]>();

  private sessions = new Map<
    string,
    { object: string; size: number; parts: Uint8Array[]; got: number }
  >();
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

  get tokenUri(): string {
    return `${this.base}/token`;
  }

  put(bucket: string, name: string, bytes: Uint8Array | string): void {
    this.objects.set(
      `${bucket}/${name}`,
      typeof bytes === "string"
        ? new TextEncoder().encode(bytes)
        : new Uint8Array(bytes),
    );
  }

  get(bucket: string, name: string): Uint8Array<ArrayBuffer> | undefined {
    return this.objects.get(`${bucket}/${name}`);
  }

  text(bucket: string, name: string): string | undefined {
    const b = this.get(bucket, name);
    return b && new TextDecoder().decode(b);
  }

  /** Object names under a bucket, sorted. */
  names(bucket: string): string[] {
    return [...this.objects.keys()].filter((k) => k.startsWith(`${bucket}/`))
      .map((k) => k.slice(bucket.length + 1)).sort();
  }

  ops(): string[] {
    return this.calls.map((c) => c.op);
  }

  fail(op: string, res: Response): void {
    this.faults.set(op, [...(this.faults.get(op) ?? []), res]);
  }

  private commit(object: string, bytes: Uint8Array<ArrayBuffer>): Response {
    this.beforeCommit?.(object);
    if (this.objects.has(object)) {
      return gcsError(
        412,
        "At least one of the pre-conditions you specified did not hold.",
      );
    }
    this.objects.set(object, bytes);
    return Response.json({ name: object, generation: String(Date.now()) });
  }

  private async handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    if (path === "/token") {
      const form = new URLSearchParams(await req.text());
      this.grants.push(form.get("grant_type") ?? "");
      this.calls.push({ op: "token" });
      return Response.json({
        access_token: this.accessToken,
        expires_in: 3600,
        token_type: "Bearer",
      });
    }
    if (req.headers.get("Authorization") !== `Bearer ${this.accessToken}`) {
      return gcsError(401, "Invalid Credentials");
    }
    const session = path.match(/^\/session\/([\w-]+)$/);
    const upload = path.match(/^\/upload\/storage\/v1\/b\/([^/]+)\/o$/);
    const list = path.match(/^\/storage\/v1\/b\/([^/]+)\/o$/);
    const read = path.match(/^\/storage\/v1\/b\/([^/]+)\/o\/(.+)$/);
    const op = session
      ? "upload.chunk"
      : upload
      ? `upload.${url.searchParams.get("uploadType")}`
      : list
      ? "list"
      : read
      ? "read"
      : "unknown";
    const fault = this.faults.get(op)?.shift();
    if (session) {
      const s = this.sessions.get(session[1]);
      if (!s) return gcsError(404, "no such session");
      this.calls.push({ op, object: s.object });
      if (fault) return fault;
      const body = new Uint8Array(await req.arrayBuffer());
      const range = req.headers.get("Content-Range") ?? "";
      const m = range.match(/^bytes (\d+)-(\d+)\/(\d+|\*)$/);
      if (m && Number(m[1]) !== s.got) {
        return gcsError(400, `expected offset ${s.got}, got ${m[1]}`);
      }
      s.parts.push(body);
      s.got += body.length;
      if (s.got < s.size) {
        return new Response(null, {
          status: 308,
          headers: { Range: `bytes=0-${s.got - 1}` },
        });
      }
      this.sessions.delete(session[1]);
      const all = new Uint8Array(s.got);
      let at = 0;
      for (const p of s.parts) {
        all.set(p, at);
        at += p.length;
      }
      return this.commit(s.object, all);
    }
    if (upload) {
      const name = url.searchParams.get("name") ?? "";
      const object = `${decodeURIComponent(upload[1])}/${name}`;
      this.calls.push({ op, object });
      if (fault) return fault;
      if (url.searchParams.get("ifGenerationMatch") !== "0") {
        return gcsError(
          400,
          "fake GCS: writes must be create-only (ifGenerationMatch=0)",
        );
      }
      if (op === "upload.media") {
        return this.commit(object, new Uint8Array(await req.arrayBuffer()));
      }
      if (op === "upload.resumable") {
        await req.body?.cancel();
        if (this.objects.has(object)) {
          return gcsError(
            412,
            "At least one of the pre-conditions you specified did not hold.",
          );
        }
        const id = crypto.randomUUID();
        this.sessions.set(id, {
          object,
          size: Number(req.headers.get("X-Upload-Content-Length") ?? 0),
          parts: [],
          got: 0,
        });
        return new Response(null, {
          status: 200,
          headers: { Location: `${this.base}/session/${id}` },
        });
      }
      return gcsError(400, "unknown uploadType");
    }
    if (list && req.method === "GET") {
      const bucket = decodeURIComponent(list[1]);
      const prefix = url.searchParams.get("prefix") ?? "";
      this.calls.push({ op, object: `${bucket}/${prefix}` });
      if (fault) return fault;
      const found = new Set<string>();
      for (const name of this.names(bucket)) {
        if (!name.startsWith(prefix)) continue;
        const rest = name.slice(prefix.length);
        const slash = rest.indexOf("/");
        if (slash >= 0) found.add(prefix + rest.slice(0, slash + 1));
      }
      const all = [...found].sort();
      const from = Number(url.searchParams.get("pageToken") ?? 0);
      const page = all.slice(from, from + this.pageSize);
      const next = from + this.pageSize < all.length
        ? String(from + this.pageSize)
        : undefined;
      return Response.json({ prefixes: page, nextPageToken: next });
    }
    if (read && req.method === "GET") {
      const object = `${decodeURIComponent(read[1])}/${
        decodeURIComponent(read[2])
      }`;
      this.calls.push({ op, object });
      if (fault) return fault;
      const bytes = this.objects.get(object);
      if (!bytes) return gcsError(404, "No such object");
      return new Response(bytes);
    }
    return gcsError(404, `fake GCS: no route for ${req.method} ${path}`);
  }
}
