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
 * Test double: Cloud Storage's signed resumable uploads, on a local port.
 * `sign` hands out a URL set the way ops' sign_upload_urls would, with a
 * stand-in signature the fake remembers. A start is accepted only with that
 * signature, before its expiry, and with every signed header sent exactly;
 * the object is created only if it doesn't exist, checked at the start and
 * when the last chunk lands. Real V4 signatures are ops' code, tested there.
 *
 * @module
 */

import {
  FILE_ROLES,
  MANIFEST,
  MANIFEST_TYPE,
  STAGED_FILES,
  type UploadUrls,
} from "../staged.ts";

export interface FakeGcsCall {
  op: "start" | "chunk";
  object: string;
}

function xmlError(status: number, code: string, message: string): Response {
  return new Response(
    `<?xml version='1.0' encoding='UTF-8'?><Error><Code>${code}</Code><Message>${message}</Message></Error>`,
    { status, headers: { "Content-Type": "application/xml" } },
  );
}

interface Signed {
  object: string;
  headers: Record<string, string>;
  expiresAt: number;
}

export class FakeGcs {
  /** "bucket/name" -> bytes */
  objects = new Map<string, Uint8Array<ArrayBuffer>>();
  calls: FakeGcsCall[] = [];
  /** Runs before an object is committed: lets a test race another writer. */
  beforeCommit?: (object: string) => void;
  /** Answer the next request of an op with this instead. */
  faults = new Map<string, Response[]>();
  /**
   * Runs on every session PUT: a Response answers it instead. A promise
   * holds the request open until it settles (a hung connection).
   */
  beforeChunk?: () => Response | Promise<Response> | undefined;
  /**
   * Runs after a session PUT is taken, with the bytes it carried (0 for a
   * status ask): true makes the session lose every byte it kept and answer
   * 308 with no Range.
   */
  forget?: (bytes: number) => boolean;
  /** Take only half of the next N chunks (a 308 that kept less). */
  shortChunks = 0;
  /** The fake's clock, for expiry. */
  now = () => Date.now();

  private signed = new Map<string, Signed>();
  private sessions = new Map<
    string,
    { object: string; parts: Uint8Array[]; got: number }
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

  /** A URL set for one version, every URL valid for `seconds`. */
  sign(
    bucket: string,
    slug: string,
    version: string,
    seconds = 10800,
  ): UploadUrls {
    const expiresAt = this.now() + seconds * 1000;
    const roles = [
      ...FILE_ROLES.map((role) => ({ role, ...STAGED_FILES[role] })),
      { role: "manifest" as const, name: MANIFEST, type: MANIFEST_TYPE },
    ];
    return {
      bucket,
      slug,
      version,
      expiresAt: new Date(expiresAt).toISOString(),
      files: roles.map(({ role, name, type }) => {
        const signature = crypto.randomUUID().replaceAll("-", "");
        const headers = {
          "content-type": type,
          "x-goog-if-generation-match": "0",
          "x-goog-resumable": "start",
        };
        const object = `${bucket}/${slug}/${version}/${name}`;
        this.signed.set(signature, { object, headers, expiresAt });
        const q = new URLSearchParams({
          "X-Goog-Algorithm": "GOOG4-RSA-SHA256",
          "X-Goog-Expires": String(seconds),
          "X-Goog-SignedHeaders": Object.keys(headers).join(";"),
          "X-Goog-Signature": signature,
        });
        return {
          name,
          role,
          method: "POST" as const,
          url: `${this.base}/${object}?${q}`,
          headers,
        };
      }),
    };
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

  fail(op: FakeGcsCall["op"], res: Response): void {
    this.faults.set(op, [...(this.faults.get(op) ?? []), res]);
  }

  private exists(): Response {
    return xmlError(
      412,
      "PreconditionFailed",
      "At least one of the pre-conditions you specified did not hold.",
    );
  }

  private commit(object: string, bytes: Uint8Array<ArrayBuffer>): Response {
    this.beforeCommit?.(object);
    if (this.objects.has(object)) return this.exists();
    this.objects.set(object, bytes);
    return new Response(null, { status: 200 });
  }

  private async handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const session = url.pathname.match(/^\/session\/([\w-]+)$/);
    if (session && req.method === "PUT") {
      const s = this.sessions.get(session[1]);
      if (!s) return xmlError(404, "NoSuchUpload", "no such session");
      this.calls.push({ op: "chunk", object: s.object });
      const fault = this.faults.get("chunk")?.shift() ??
        await this.beforeChunk?.();
      if (fault) {
        await req.body?.cancel();
        return fault;
      }
      let body = new Uint8Array(await req.arrayBuffer());
      const range = req.headers.get("Content-Range") ?? "";
      const m = range.match(/^bytes (?:(\d+)-(\d+)|\*)\/(\d+|\*)$/);
      if (!m) return xmlError(400, "InvalidRange", `bad range ${range}`);
      if (m[1] !== undefined && Number(m[1]) !== s.got) {
        return xmlError(400, "InvalidRange", `expected ${s.got}, got ${m[1]}`);
      }
      const total = m[3] === "*" ? undefined : Number(m[3]);
      if (this.shortChunks > 0 && body.length > 1) {
        this.shortChunks--;
        body = body.slice(0, Math.floor(body.length / 2));
      }
      s.parts.push(body);
      s.got += body.length;
      if (this.forget?.(body.length)) {
        s.parts = [];
        s.got = 0;
        return new Response(null, { status: 308 });
      }
      if (total === undefined || s.got < total) {
        return new Response(null, {
          status: 308,
          headers: s.got ? { Range: `bytes=0-${s.got - 1}` } : {},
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
    if (req.method !== "POST") {
      return xmlError(405, "MethodNotAllowed", `${req.method}`);
    }
    const object = decodeURIComponent(url.pathname.slice(1));
    this.calls.push({ op: "start", object });
    const fault = this.faults.get("start")?.shift();
    await req.body?.cancel();
    if (fault) return fault;
    const signed = this.signed.get(
      url.searchParams.get("X-Goog-Signature") ?? "",
    );
    if (!signed || signed.object !== object) {
      return xmlError(
        403,
        "SignatureDoesNotMatch",
        "The request signature we calculated does not match the signature you provided.",
      );
    }
    for (const [k, v] of Object.entries(signed.headers)) {
      if (req.headers.get(k) !== v) {
        return xmlError(
          403,
          "SignatureDoesNotMatch",
          `signed header ${k} was not sent as signed`,
        );
      }
    }
    if (this.now() >= signed.expiresAt) {
      return xmlError(400, "ExpiredToken", "Invalid argument.");
    }
    if (this.objects.has(object)) return this.exists();
    const id = crypto.randomUUID();
    this.sessions.set(id, { object, parts: [], got: 0 });
    return new Response(null, {
      status: 201,
      headers: { Location: `${this.base}/session/${id}` },
    });
  }
}
