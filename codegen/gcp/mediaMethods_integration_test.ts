// Integration test for the generic GCP media methods (swamp-club#4450).
//
// Exercises the generated, checked-in models (the code that ships) against a
// stateful mock server on Deno.serve({ port: 0 }):
//
// - storage objects create_media: resumable chunked upload that hits a 503
//   mid-upload and resumes from the committed range; redaction of the
//   session URI and tokens from errors (with an HTML error body)
// - storage objects get_media: alt=media download of exact bytes, a slash-named
//   object stored under a sanitized data name, maxBytes over the
//   Content-Length failing before anything is written
// - drive files export: the raw exported bytes are written, not parsed as JSON
// - chromewebstore items create_media: simple-only method, streamed
//   multipart/related body checked byte for byte with its Content-Length; a
//   401 on the streamed body fails clearly instead of sending an empty retry
// - androidpublisher edits images upload_media: a source over the Discovery
//   maxSize fails before any request
// - a body shorter than its Content-Length fails rather than being stored
//
// A drift guard first asserts the checked-in gcpMedia.ts equals the current
// generator output, so this test cannot pass against stale generated code.

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "@std/assert";
import { createModelTestContext } from "@swamp-club/swamp-testing";
import { formatCode } from "../shared/version.ts";
import { generateGcpMediaLibFile } from "./mediaLibGenerator.ts";

const MODELS = new URL("../../model/gcp/", import.meta.url);
const ACCESS_TOKEN = "ya29.test-SECRET-token-abcdef";
const SESSION_SECRET = "SESSION-SECRET-0123456789";
const QUANTUM = 256 * 1024;

// deno-lint-ignore no-explicit-any
type AnyMethod = { arguments: { parse: (v: unknown) => any }; execute: any };

async function loadMethod(
  modelPath: string,
  method: string,
): Promise<AnyMethod> {
  const mod = await import(new URL(modelPath, MODELS).href);
  const m = mod.model.methods[method] as AnyMethod | undefined;
  if (!m) throw new Error(`${modelPath} has no method ${method}`);
  return m;
}

// ---------------------------------------------------------------------------
// Mock server
// ---------------------------------------------------------------------------

interface RecordedRequest {
  method: string;
  path: string;
  query: URLSearchParams;
  headers: Headers;
  body: Uint8Array;
}

interface UploadSession {
  path: string;
  metadata: unknown;
  committed: Uint8Array[];
  committedBytes: number;
}

interface Mock {
  baseUrl: string;
  requests: RecordedRequest[];
  /** Objects served by GET .../o/{object}?alt=media, keyed by object name */
  objects: Map<string, Uint8Array>;
  /** Respond to the Nth (0-based) session PUT with this instead */
  putFaults: Map<number, () => Response>;
  /** Respond to every simple upload with this instead */
  simpleUploadFault?: () => Response;
  close: () => Promise<void>;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.byteLength, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.byteLength;
  }
  return out;
}

function startMock(): Mock {
  const requests: RecordedRequest[] = [];
  const objects = new Map<string, Uint8Array>();
  const putFaults = new Map<number, () => Response>();
  const sessions = new Map<string, UploadSession>();
  let puts = 0;
  let nextSession = 1;
  const mock: Partial<Mock> = { requests, objects, putFaults };

  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (req) => {
      const url = new URL(req.url);
      const body = new Uint8Array(await req.arrayBuffer());
      requests.push({
        method: req.method,
        path: url.pathname,
        query: url.searchParams,
        headers: req.headers,
        body,
      });

      // Resumable session chunks and status queries
      const uploadId = url.searchParams.get("upload_id");
      if (req.method === "PUT" && uploadId) {
        const n = puts++;
        const fault = putFaults.get(n);
        if (fault) return fault();
        const session = sessions.get(uploadId);
        if (!session) return new Response("no such session", { status: 404 });
        const range = req.headers.get("Content-Range") ?? "";
        const status = /^bytes \*\/(\d+)$/.exec(range);
        const chunk = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(range);
        let total: number;
        if (status) {
          total = Number(status[1]);
        } else if (chunk) {
          const start = Number(chunk[1]);
          total = Number(chunk[3]);
          if (start !== session.committedBytes) {
            return new Response("offset mismatch", { status: 400 });
          }
          session.committed.push(body);
          session.committedBytes += body.byteLength;
        } else {
          return new Response("bad range", { status: 400 });
        }
        if (session.committedBytes >= total) {
          const content = concat(session.committed);
          const meta = (session.metadata ?? {}) as Record<string, unknown>;
          const name = String(url.searchParams.get("name") ?? meta["name"]);
          objects.set(name, content);
          return Response.json({ name, size: String(content.byteLength) });
        }
        return new Response(null, {
          status: 308,
          headers: session.committedBytes > 0
            ? { Range: `bytes=0-${session.committedBytes - 1}` }
            : {},
        });
      }

      // Session start
      if (url.searchParams.get("uploadType") === "resumable") {
        const id = `${SESSION_SECRET}-${nextSession++}`;
        sessions.set(id, {
          path: url.pathname,
          metadata: body.byteLength > 0
            ? JSON.parse(new TextDecoder().decode(body))
            : undefined,
          committed: [],
          committedBytes: 0,
        });
        const location = new URL(url.pathname, url.origin);
        for (const [k, v] of url.searchParams) location.searchParams.set(k, v);
        location.searchParams.set("upload_id", id);
        return new Response(null, {
          status: 200,
          headers: { Location: location.toString() },
        });
      }

      // Simple uploads (multipart or bare media)
      const uploadType = url.searchParams.get("uploadType");
      if (uploadType === "multipart" || uploadType === "media") {
        if (mock.simpleUploadFault) return mock.simpleUploadFault();
        return Response.json({ id: "item-1", bytes: body.byteLength });
      }

      // Drive export: raw bytes, no alt=media
      const exportMatch = /^\/drive\/v3\/files\/([^/]+)\/export$/.exec(
        url.pathname,
      );
      if (exportMatch) {
        return new Response(`exported ${exportMatch[1]} as text`, {
          headers: { "Content-Type": "text/plain" },
        });
      }

      // Storage object media download
      const objectMatch = /^\/storage\/v1\/b\/([^/]+)\/o\/(.+)$/.exec(
        url.pathname,
      );
      if (objectMatch && url.searchParams.get("alt") === "media") {
        const content = objects.get(decodeURIComponent(objectMatch[2]));
        if (!content) return new Response("not found", { status: 404 });
        return new Response(content.slice(), {
          headers: { "Content-Type": "application/octet-stream" },
        });
      }

      return new Response(`unhandled ${req.method} ${url.pathname}`, {
        status: 500,
      });
    },
  );
  mock.baseUrl = `http://127.0.0.1:${server.addr.port}`;
  mock.close = async () => {
    await server.shutdown();
  };
  return mock as Mock;
}

async function withMock(fn: (mock: Mock) => Promise<void>) {
  const mock = startMock();
  try {
    await fn(mock);
  } finally {
    await mock.close();
  }
}

function globalArgs(
  mock: Mock,
  servicePath: string,
  extra: Record<string, unknown> = {},
) {
  return {
    apiEndpoint: `${mock.baseUrl}${servicePath}`,
    accessToken: ACCESS_TOKEN,
    project: "test-project",
    ...extra,
  };
}

async function tempFileWith(bytes: Uint8Array): Promise<string> {
  const path = await Deno.makeTempFile({ prefix: "gcp-media-test-" });
  await Deno.writeFile(path, bytes);
  return path;
}

function patterned(length: number): Uint8Array {
  const out = new Uint8Array(length);
  for (let i = 0; i < length; i++) out[i] = (i * 31 + 7) % 251;
  return out;
}

// ---------------------------------------------------------------------------
// Drift guard
// ---------------------------------------------------------------------------

Deno.test("media lib: checked-in gcpMedia.ts matches the generator", async () => {
  const expected = await formatCode(generateGcpMediaLibFile());
  for (const service of ["storage", "drive", "chromewebstore"]) {
    const actual = await Deno.readTextFile(
      new URL(`${service}/extensions/models/_lib/gcpMedia.ts`, MODELS),
    );
    assertEquals(
      actual,
      expected,
      `model/gcp/${service} gcpMedia.ts is stale; run deno task generate:gcp`,
    );
  }
});

// ---------------------------------------------------------------------------
// Resumable upload
// ---------------------------------------------------------------------------

Deno.test("storage create_media: resumable upload resumes after a 503", async () => {
  await withMock(async (mock) => {
    const content = patterned(3 * QUANTUM + 1000);
    const path = await tempFileWith(content);
    try {
      // Second chunk PUT fails; the next request must be a status query.
      mock.putFaults.set(
        1,
        () => new Response("<html>backend busy</html>", { status: 503 }),
      );
      const method = await loadMethod(
        "storage/extensions/models/objects.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/storage/v1/", { bucket: "bkt" }),
      });
      await method.execute(
        method.arguments.parse({
          sourcePath: path,
          name: "data/report.bin",
          chunkSizeBytes: QUANTUM,
          retryDelayMs: 1,
        }),
        t.context,
      );

      assertEquals(mock.objects.get("data/report.bin"), content);
      const start = mock.requests.find((r) =>
        r.query.get("uploadType") === "resumable"
      )!;
      assertEquals(start.path, "/upload/storage/v1/b/bkt/o");
      assertEquals(start.query.get("name"), "data/report.bin");
      // Full resource back, as reads ask for, so the stored state is complete
      assertEquals(start.query.get("fields"), "*");
      assertEquals(
        start.headers.get("X-Upload-Content-Length"),
        String(content.byteLength),
      );
      assertEquals(
        start.headers.get("Authorization"),
        `Bearer ${ACCESS_TOKEN}`,
      );

      const puts = mock.requests.filter((r) => r.query.has("upload_id"));
      // chunk 0, chunk 1 (503), status query, chunk 1 again, chunks 2 and 3
      assertEquals(
        puts[2].headers.get("Content-Range"),
        `bytes */${content.byteLength}`,
      );
      assertEquals(
        puts[3].headers.get("Content-Range"),
        `bytes ${QUANTUM}-${2 * QUANTUM - 1}/${content.byteLength}`,
      );
      // Session PUTs carry no bearer token: the session URI is the credential.
      assert(puts.every((r) => r.headers.get("Authorization") === null));

      const written = t.getWrittenResources();
      assertEquals(written.length, 1);
      assertEquals(written[0].specName, "state");
      assertEquals(written[0].name, "data_report.bin");
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("storage create_media: a non-JSON final response fails with its cause, not as retries", async () => {
  await withMock(async (mock) => {
    const path = await tempFileWith(patterned(1000));
    try {
      mock.putFaults.set(0, () =>
        new Response("<html>proxy page</html>", {
          status: 200,
          headers: { "Content-Type": "text/html" },
        }));
      const method = await loadMethod(
        "storage/extensions/models/objects.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/storage/v1/", { bucket: "bkt" }),
      });
      const error = await assertRejects(() =>
        method.execute(
          method.arguments.parse({
            sourcePath: path,
            name: "x",
            retryDelayMs: 1,
          }),
          t.context,
        )
      );
      assertStringIncludes((error as Error).message, "not JSON");
      assert(!(error as Error).message.includes("gave up"));
      // One chunk PUT, no status-query retries
      assertEquals(
        mock.requests.filter((r) => r.query.has("upload_id")).length,
        1,
      );
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("storage create_media: uploads keep an apiEndpoint path prefix", async () => {
  await withMock(async (mock) => {
    const path = await tempFileWith(patterned(1000));
    try {
      const method = await loadMethod(
        "storage/extensions/models/objects.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/gcp/storage/v1/", { bucket: "bkt" }),
      });
      await method.execute(
        method.arguments.parse({ sourcePath: path, name: "x" }),
        t.context,
      );
      const start = mock.requests.find((r) =>
        r.query.get("uploadType") === "resumable"
      )!;
      assertEquals(start.path, "/gcp/upload/storage/v1/b/bkt/o");
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("storage create_media: errors redact the session URI and tokens", async () => {
  await withMock(async (mock) => {
    const path = await tempFileWith(patterned(1000));
    try {
      mock.putFaults.set(0, () =>
        new Response(
          `<html><body>Bad request for upload_id=${SESSION_SECRET}-1 with Bearer ${ACCESS_TOKEN}</body></html>`,
          { status: 400, headers: { "Content-Type": "text/html" } },
        ));
      const method = await loadMethod(
        "storage/extensions/models/objects.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/storage/v1/", { bucket: "bkt" }),
      });
      const error = await assertRejects(() =>
        method.execute(
          method.arguments.parse({ sourcePath: path, name: "x" }),
          t.context,
        )
      );
      const message = (error as Error).message;
      assertStringIncludes(message, "HTTP 400");
      assert(!message.includes(SESSION_SECRET), message);
      assert(!message.includes(ACCESS_TOKEN), message);
      assertStringIncludes(message, "[REDACTED]");
    } finally {
      await Deno.remove(path);
    }
  });
});

// ---------------------------------------------------------------------------
// Downloads
// ---------------------------------------------------------------------------

Deno.test("storage get_media: slash-named object downloads under a sanitized name", async () => {
  await withMock(async (mock) => {
    const content = patterned(5000);
    mock.objects.set("logs/2026/app.log", content);
    const method = await loadMethod(
      "storage/extensions/models/objects.ts",
      "get_media",
    );
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/storage/v1/", { bucket: "bkt" }),
    });
    await method.execute(
      method.arguments.parse({ identifier: "logs/2026/app.log" }),
      t.context,
    );
    const download = mock.requests.at(-1)!;
    assertEquals(download.query.get("alt"), "media");
    const files = t.getWrittenFiles();
    assertEquals(files.length, 1);
    assertEquals(files[0].specName, "media");
    assertEquals(files[0].name, "media-logs_2026_app.log");
    assertEquals(files[0].content, content);
  });
});

Deno.test("storage get_media: identifier falls back to stored state", async () => {
  await withMock(async (mock) => {
    mock.objects.set("from-state.txt", new TextEncoder().encode("state"));
    const method = await loadMethod(
      "storage/extensions/models/objects.ts",
      "get_media",
    );
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/storage/v1/", {
        bucket: "bkt",
        name: "obj",
      }),
      storedResources: { obj: { name: "from-state.txt" } },
    });
    await method.execute(method.arguments.parse({}), t.context);
    assertEquals(
      new TextDecoder().decode(t.getWrittenFiles()[0].content),
      "state",
    );
  });
});

Deno.test("storage get_media: a download never overwrites the state of the same object", async () => {
  await withMock(async (mock) => {
    const content = patterned(4000);
    const path = await tempFileWith(content);
    try {
      const upload = await loadMethod(
        "storage/extensions/models/objects.ts",
        "create_media",
      );
      const download = await loadMethod(
        "storage/extensions/models/objects.ts",
        "get_media",
      );
      // State and object share a name: state is stored as "report.bin".
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/storage/v1/", {
          bucket: "bkt",
          name: "report.bin",
        }),
      });
      await upload.execute(
        upload.arguments.parse({ sourcePath: path, name: "report.bin" }),
        t.context,
      );
      await download.execute(download.arguments.parse({}), t.context);
      const state = await t.context.readResource("report.bin");
      assertEquals(state?.["name"], "report.bin");
      const files = t.getWrittenFiles();
      assertEquals(files.length, 1);
      assertEquals(files[0].name, "media-report.bin");
      assertEquals(files[0].content, content);

      // An explicit outputName equal to the state name is refused.
      await assertRejects(
        () =>
          download.execute(
            download.arguments.parse({ outputName: "report.bin" }),
            t.context,
          ),
        Error,
        "would overwrite the stored state",
      );
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("storage get_media: a value missing from state fails instead of falling back", async () => {
  await withMock(async (mock) => {
    const method = await loadMethod(
      "storage/extensions/models/objects.ts",
      "get_media",
    );
    // The marker sync writes when the resource is gone has no name.
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/storage/v1/", {
        bucket: "bkt",
        name: "obj",
      }),
      storedResources: { obj: { status: "not_found" } },
    });
    await assertRejects(
      () => method.execute(method.arguments.parse({}), t.context),
      Error,
      "Stored state has no name for object; pass identifier",
    );
    assertEquals(mock.requests.length, 0);
  });
});

Deno.test("storage get_media: maxBytes under the Content-Length fails before writing", async () => {
  await withMock(async (mock) => {
    mock.objects.set("big", patterned(1000));
    const method = await loadMethod(
      "storage/extensions/models/objects.ts",
      "get_media",
    );
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/storage/v1/", { bucket: "bkt" }),
    });
    await assertRejects(
      () =>
        method.execute(
          method.arguments.parse({ identifier: "big", maxBytes: 10 }),
          t.context,
        ),
      Error,
      "over maxBytes 10",
    );
    assertEquals(t.getWrittenFiles().length, 0);
  });
});

Deno.test("storage get_media: a body shorter than its Content-Length fails", async () => {
  // Deno.serve will not send a body shorter than its Content-Length, so the
  // response is built directly through a fetch stub, restored in finally.
  const realFetch = globalThis.fetch;
  globalThis.fetch = (() =>
    Promise.resolve(
      new Response(new Uint8Array(10), {
        headers: { "Content-Length": "100" },
      }),
    )) as typeof fetch;
  try {
    const method = await loadMethod(
      "storage/extensions/models/objects.ts",
      "get_media",
    );
    const t = createModelTestContext({
      globalArgs: {
        apiEndpoint: "http://127.0.0.1:9/storage/v1/",
        accessToken: ACCESS_TOKEN,
        project: "test-project",
        bucket: "bkt",
      },
    });
    await assertRejects(
      () =>
        method.execute(method.arguments.parse({ identifier: "x" }), t.context),
      Error,
      "ended after 10 of 100 bytes",
    );
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("drive export: writes the exported bytes instead of parsing JSON", async () => {
  await withMock(async (mock) => {
    const method = await loadMethod(
      "drive/extensions/models/files.ts",
      "export",
    );
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/drive/v3/"),
    });
    await method.execute(
      method.arguments.parse({ identifier: "doc-1", mimeType: "text/plain" }),
      t.context,
    );
    const request = mock.requests.at(-1)!;
    assertEquals(request.path, "/drive/v3/files/doc-1/export");
    assertEquals(request.query.get("mimeType"), "text/plain");
    assertEquals(request.query.get("alt"), null);
    const files = t.getWrittenFiles();
    assertEquals(files.length, 1);
    assertEquals(files[0].name, "media-doc-1");
    assertEquals(
      new TextDecoder().decode(files[0].content),
      "exported doc-1 as text",
    );
  });
});

Deno.test("drive export: a missing required mimeType fails before any request", async () => {
  await withMock(async (mock) => {
    const method = await loadMethod(
      "drive/extensions/models/files.ts",
      "export",
    );
    // A missing key is rejected by the argument schema...
    assertThrows(() => method.arguments.parse({ identifier: "doc-1" }));
    // ...and an explicit undefined, which z.any() accepts, by the method.
    const t = createModelTestContext({
      globalArgs: globalArgs(mock, "/drive/v3/"),
    });
    await assertRejects(
      () =>
        method.execute(
          method.arguments.parse({ identifier: "doc-1", mimeType: undefined }),
          t.context,
        ),
      Error,
      "export requires arguments: mimeType",
    );
    assertEquals(mock.requests.length, 0);
  });
});

Deno.test("drive files: the swamp-club#4449 enrichment methods are still present", async () => {
  const mod = await import(
    new URL("drive/extensions/models/files.ts", MODELS).href
  );
  const methods = Object.keys(mod.model.methods);
  for (
    const name of [
      "upload",
      "download_content",
      "create_media",
      "update_media",
      "get_media",
      "export",
    ]
  ) {
    assert(methods.includes(name), `missing ${name}`);
  }
  assertEquals(Object.keys(mod.model.files).sort(), ["content", "media"]);
});

// ---------------------------------------------------------------------------
// Simple-only uploads
// ---------------------------------------------------------------------------

Deno.test("chromewebstore create_media: streamed multipart body with Content-Length", async () => {
  await withMock(async (mock) => {
    const content = patterned(700_000);
    const path = await tempFileWith(content);
    try {
      const method = await loadMethod(
        "chromewebstore/extensions/models/items.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/", { name: "item" }),
      });
      await method.execute(
        method.arguments.parse({
          sourcePath: path,
          contentType: "application/zip",
          metadata: { title: "My extension" },
        }),
        t.context,
      );
      const request = mock.requests.at(-1)!;
      assertEquals(request.path, "/upload/chromewebstore/v1.1/items");
      assertEquals(request.query.get("uploadType"), "multipart");
      assertEquals(
        request.headers.get("Content-Length"),
        String(request.body.byteLength),
      );
      const boundary = /boundary=(\S+)/.exec(
        request.headers.get("Content-Type") ?? "",
      )![1];
      const expected = concat([
        new TextEncoder().encode(
          `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
            `{"title":"My extension"}\r\n--${boundary}\r\n` +
            `Content-Type: application/zip\r\n\r\n`,
        ),
        content,
        new TextEncoder().encode(`\r\n--${boundary}--\r\n`),
      ]);
      assertEquals(request.body, expected);
      assertEquals(t.getWrittenResources()[0].name, "item");
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("chromewebstore create_media: no metadata sends the bare media", async () => {
  await withMock(async (mock) => {
    const content = patterned(1234);
    const path = await tempFileWith(content);
    try {
      const method = await loadMethod(
        "chromewebstore/extensions/models/items.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/", { name: "item" }),
      });
      await method.execute(
        method.arguments.parse({ sourcePath: path }),
        t.context,
      );
      const request = mock.requests.at(-1)!;
      assertEquals(request.query.get("uploadType"), "media");
      assertEquals(
        request.headers.get("Content-Type"),
        "application/octet-stream",
      );
      assertEquals(request.headers.get("Content-Length"), "1234");
      assertEquals(request.body, content);
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("chromewebstore create_media: a 401 on a streamed body is not retried empty", async () => {
  await withMock(async (mock) => {
    const path = await tempFileWith(patterned(2000));
    try {
      mock.simpleUploadFault = () =>
        new Response("token expired", { status: 401 });
      const method = await loadMethod(
        "chromewebstore/extensions/models/items.ts",
        "create_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/", { name: "item" }),
      });
      await assertRejects(
        () =>
          method.execute(
            method.arguments.parse({ sourcePath: path, metadata: {} }),
            t.context,
          ),
        Error,
        "streamed body",
      );
      const uploads = mock.requests.filter((r) =>
        r.path.startsWith("/upload/")
      );
      assertEquals(uploads.length, 1);
    } finally {
      await Deno.remove(path);
    }
  });
});

Deno.test("androidpublisher images upload_media: over the Discovery maxSize fails before any request", async () => {
  await withMock(async (mock) => {
    // Sparse file one byte over the 15 MiB limit; no disk is used for it.
    const path = await Deno.makeTempFile({ prefix: "gcp-media-test-" });
    try {
      await Deno.truncate(path, 15728640 + 1);
      const method = await loadMethod(
        "androidpublisher/extensions/models/edits_images.ts",
        "upload_media",
      );
      const t = createModelTestContext({
        globalArgs: globalArgs(mock, "/", {
          packageName: "com.example",
          editId: "e1",
          language: "en-US",
          imageType: "icon",
        }),
      });
      await assertRejects(
        () =>
          method.execute(
            method.arguments.parse({
              sourcePath: path,
              contentType: "image/png",
            }),
            t.context,
          ),
        Error,
        "15728640-byte limit",
      );
      assertEquals(mock.requests.length, 0);
    } finally {
      await Deno.remove(path);
    }
  });
});
