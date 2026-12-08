// Copyright (C) 2026 System Initiative, Inc.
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
  assertExists,
  assertRejects,
} from "jsr:@std/assert@1.0.19";
import { dirname, join } from "jsr:@std/path@1";
import {
  IndexAbsentError,
  IndexMovedDuringReadError,
  IndexShardMissingError,
  RootCandidateRejectedError,
  S3CacheSyncService,
  s3Md5Candidate,
  VersionsUnavailableError,
} from "./s3_cache_sync.ts";
import { S3Client } from "./s3_client.ts";
import {
  createS3EmulatorHandler,
  type S3EmulatorState,
} from "./s3_emulator_test_util.ts";
import { atomicWriteStream } from "./atomic_write.ts";
import type { RemoteIndexEntry } from "./interfaces.ts";

const NS = "mig-ns";
const encode = (text: string) => new TextEncoder().encode(text);

interface World extends AsyncDisposable {
  state: S3EmulatorState;
  service(cacheDir?: string): S3CacheSyncService;
  cache(): Promise<string>;
  /** Writes `rel` into a cache under `ns` and pushes it. */
  push(rel: string, text: string, ns?: string): Promise<string>;
  /** Stores a monolith index for `ns` listing `rels` at `text`'s size. */
  monolith(ns: string, files: Record<string, string>): void;
  put(key: string, body: Uint8Array): void;
  writes(): number;
}

async function world(): Promise<World> {
  const priorKey = Deno.env.get("AWS_ACCESS_KEY_ID");
  const priorSecret = Deno.env.get("AWS_SECRET_ACCESS_KEY");
  Deno.env.set("AWS_ACCESS_KEY_ID", "test");
  Deno.env.set("AWS_SECRET_ACCESS_KEY", "test");
  const { handler, state } = createS3EmulatorHandler();
  const server = Deno.serve({ port: 0, onListen() {} }, handler);
  const { port } = server.addr as Deno.NetAddr;
  const dirs: string[] = [];
  const client = () =>
    new S3Client({
      bucket: "test-bucket",
      region: "us-east-1",
      endpoint: `http://127.0.0.1:${port}`,
      forcePathStyle: true,
    });
  const cache = async () => {
    const dir = await Deno.makeTempDir({ prefix: "s3mig-" });
    dirs.push(dir);
    return dir;
  };
  const put = (key: string, body: Uint8Array) =>
    state.objects.set(key, {
      body,
      etag: crypto.randomUUID().replaceAll("-", ""),
      lastModified: new Date(),
    });
  const pushCache = await cache();
  return {
    state,
    service: (cacheDir = pushCache) =>
      new S3CacheSyncService(client(), cacheDir),
    cache,
    push: async (rel, text, ns = NS) => {
      const file = join(pushCache, ns, ...rel.split("/"));
      await Deno.mkdir(dirname(file), { recursive: true });
      await Deno.writeTextFile(file, text);
      const service = new S3CacheSyncService(client(), pushCache);
      await service.markDirty({ namespace: ns });
      await service.pushChanged({ namespace: ns });
      return pushCache;
    },
    monolith: (ns, files) => {
      const entries = Object.fromEntries(
        Object.entries(files).map(([rel, text]) => [rel, {
          key: rel,
          size: encode(text).length,
          lastModified: new Date(0).toISOString(),
        }]),
      );
      put(
        ns ? `${ns}/.datastore-index.json` : ".datastore-index.json",
        encode(JSON.stringify({ version: 1, lastPulled: "", entries })),
      );
    },
    put,
    writes: () =>
      state.requests.filter((r) => r.method !== "GET" && r.method !== "HEAD")
        .length,
    [Symbol.asyncDispose]: async () => {
      await server.shutdown();
      for (const dir of dirs) await Deno.remove(dir, { recursive: true });
      if (priorKey !== undefined) Deno.env.set("AWS_ACCESS_KEY_ID", priorKey);
      else Deno.env.delete("AWS_ACCESS_KEY_ID");
      if (priorSecret !== undefined) {
        Deno.env.set("AWS_SECRET_ACCESS_KEY", priorSecret);
      } else Deno.env.delete("AWS_SECRET_ACCESS_KEY");
    },
  };
}

async function readAll(
  service: S3CacheSyncService,
  namespace?: string,
): Promise<{ fingerprint: string; entries: Map<string, RemoteIndexEntry> }> {
  const snapshot = await service.readRemoteIndex(
    namespace === undefined ? undefined : { namespace },
  );
  const entries = new Map<string, RemoteIndexEntry>();
  for await (const entry of snapshot.entries) entries.set(entry.relPath, entry);
  return { fingerprint: snapshot.fingerprint, entries };
}

function shardKeys(state: S3EmulatorState, ns: string): string[] {
  return [...state.objects.keys()].filter((key) =>
    key.startsWith(`${ns}/_index/`) && !key.endsWith("_meta.json")
  );
}

const opts = { sanitizeResources: false };

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a listed shard that is missing throws index_shard_missing and writes nothing",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    for (const key of shardKeys(w.state, NS)) w.state.objects.delete(key);
    const before = w.writes();
    const err = await assertRejects(
      async () => w.service(await w.cache()).readRemoteIndex({ namespace: NS }),
      IndexShardMissingError,
    );
    assertEquals(err.code, "index_shard_missing");
    assertEquals(w.writes(), before, "the read wrote nothing");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a shard rewritten during every read refuses with index_moved_during_read",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const [shard] = shardKeys(w.state, NS);
    let metaReads = 0;
    // Written after the read took it, as a commit's shard lands before its meta.
    w.state.options.onRequest = (method, key) => {
      if (method !== "GET") return;
      if (key === `${NS}/_index/_meta.json`) metaReads++;
      if (key === shard) {
        queueMicrotask(() => {
          w.state.objects.get(shard)!.etag = crypto.randomUUID().replaceAll(
            "-",
            "",
          );
        });
      }
    };
    const err = await assertRejects(
      async () => w.service(await w.cache()).readRemoteIndex({ namespace: NS }),
      IndexMovedDuringReadError,
    );
    assertEquals(err.code, "index_moved_during_read");
    assertEquals(metaReads, 3, "each attempt read the index again");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a shard rewritten during one read is read again and the snapshot is consistent",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const [shard] = shardKeys(w.state, NS);
    let moved = false;
    w.state.options.onRequest = (method, key) => {
      if (method === "GET" && key === shard && !moved) {
        moved = true;
        queueMicrotask(() => {
          w.state.objects.get(shard)!.etag = "rewritten";
        });
      }
    };
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertExists(entries.get("data/m/1/raw")?.object);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a shard the meta no longer lists is outside the snapshot and ignored",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.put(`${NS}/_index/data--gone.json`, encode('{"version":1,"entries":{}}'));
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertEquals([...entries.keys()], ["data/m/1/raw"]);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: an index object whose GET ETag is unquoted still matches its listing",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.state.options.respondToGet = (key) => {
      if (!key.startsWith(`${NS}/_index/`)) return undefined;
      const object = w.state.objects.get(key)!;
      return new Response(object.body.slice().buffer, {
        status: 200,
        headers: { etag: object.etag },
      });
    };
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertExists(entries.get("data/m/1/raw"));
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a format marker that cannot be read refuses rather than failing open",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.state.options.respondTo = (method, key) =>
      method === "GET" && key === "_control/datastore-format"
        ? new Response(
          `<?xml version="1.0"?><Error><Code>AccessDenied</Code><Message>AccessDenied</Message></Error>`,
          { status: 403, headers: { "content-type": "application/xml" } },
        )
        : undefined;
    await assertRejects(() => w.service().readRemoteIndex({ namespace: NS }));
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a service bound to another namespace refuses rather than read its own index",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const service = w.service();
    await service.pullChanged({ namespace: "other" });
    await assertRejects(
      () => service.readRemoteIndex({ namespace: NS }),
      Error,
      "bound to namespace",
    );
    await assertRejects(() => service.readRemoteIndex(), Error, "bound");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: an unbound service reads the namespace's index, not the root's",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "namespaced");
    w.monolith("", { "data/root/1/raw": "root" });
    w.put("data/root/1/raw", encode("root"));
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertEquals([...entries.keys()], ["data/m/1/raw"]);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: an entry only at its root key is joined there, whatever the cache's dataKeyMigrated says",
  fn: async () => {
    await using w = await world();
    const cacheDir = await w.push("secrets/vault/key", "secret");
    const sidecar = JSON.parse(
      await Deno.readTextFile(join(cacheDir, ".datastore-sync-state.json")),
    );
    assertEquals(sidecar.dataKeyMigrated, true);
    const object = w.state.objects.get(`${NS}/secrets/vault/key`)!;
    w.state.objects.delete(`${NS}/secrets/vault/key`);
    w.state.objects.set("secrets/vault/key", object);
    const { entries } = await readAll(w.service(cacheDir), NS);
    const entry = entries.get("secrets/vault/key");
    assertEquals(entry?.objectKey, "secrets/vault/key");
    assertEquals(entry?.object?.size, 6);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: past 1,000 unmatched entries the root is listed under their shared directory, not HEADed",
  fn: async () => {
    await using w = await world();
    const files: Record<string, string> = {};
    for (let i = 0; i < 1001; i++) files[`data/m/${i}/raw`] = `v${i}`;
    w.monolith(NS, files);
    for (const [rel, text] of Object.entries(files)) w.put(rel, encode(text));
    w.state.requests.length = 0;
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertEquals(entries.size, 1001);
    assert([...entries.values()].every((e) => e.objectKey === e.relPath));
    assertEquals(
      w.state.requests.filter((r) =>
        r.method === "HEAD" && r.key?.startsWith("data/")
      )
        .length,
      0,
    );
    assert(w.state.requests.some((r) => r.listPrefix === "data/m/"));
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a denied root lookup throws rather than read as a missing object",
  fn: async () => {
    await using w = await world();
    w.monolith(NS, { "data/m/1/raw": "one" });
    w.state.options.respondTo = (method, key) =>
      method === "HEAD" && key === "data/m/1/raw"
        ? new Response(null, { status: 403 })
        : undefined;
    const cacheDir = await w.cache();
    await assertRejects(() =>
      w.service(cacheDir).readRemoteIndex({ namespace: NS })
    );
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a root object inside another namespace's directory refuses with root_candidate_rejected",
  fn: async () => {
    await using w = await world();
    w.monolith(NS, { "foreign/m/raw": "x", "data/m/1/raw": "ok" });
    w.put("foreign/m/raw", encode("x"));
    w.put("foreign/.namespace.json", encode("{}"));
    w.put("data/m/1/raw", encode("ok"));
    const err = await assertRejects(
      async () => w.service(await w.cache()).readRemoteIndex({ namespace: NS }),
      RootCandidateRejectedError,
    );
    assertEquals(err.code, "root_candidate_rejected");
    assertEquals(err.rejected, [{
      relPath: "foreign/m/raw",
      rootKey: "foreign/m/raw",
      namespaceDir: "foreign",
    }]);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a namespace named like a layout subdirectory accepts its own root objects",
  fn: async () => {
    await using w = await world();
    w.monolith("data", { "data/m/1/raw": "own" });
    w.put("data/m/1/raw", encode("own"));
    w.put("data/.namespace.json", encode("{}"));
    const { entries } = await readAll(w.service(await w.cache()), "data");
    assertEquals(entries.get("data/m/1/raw")?.objectKey, "data/m/1/raw");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a sibling namespace named like a layout subdirectory does not reject a root object",
  fn: async () => {
    await using w = await world();
    w.monolith(NS, { "data/m/1/raw": "root" });
    w.put("data/m/1/raw", encode("root"));
    w.put("data/.namespace.json", encode("{}"));
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertEquals(entries.get("data/m/1/raw")?.objectKey, "data/m/1/raw");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: data with no index refuses with index_absent; an empty remote is an empty snapshot",
  fn: async () => {
    await using w = await world();
    const empty = await readAll(w.service(await w.cache()), NS);
    assertEquals(empty.fingerprint, "empty");
    assertEquals(empty.entries.size, 0);
    w.put(`${NS}/data/m/1/raw`, encode("orphan"));
    const err = await assertRejects(
      async () => w.service(await w.cache()).readRemoteIndex({ namespace: NS }),
      IndexAbsentError,
    );
    assertEquals(err.code, "index_absent");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: shards without a meta refuse with index_absent rather than read the monolith",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.state.objects.delete(`${NS}/_index/_meta.json`);
    w.monolith(NS, {});
    await assertRejects(
      async () => w.service(await w.cache()).readRemoteIndex({ namespace: NS }),
      IndexAbsentError,
    );
  },
});

Deno.test({
  ...opts,
  name:
    "pullFile: records the GET's version, which readRemoteIndex lists; a root-key download records none",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    await w.push("data/m/2/raw", "two");
    const object = w.state.objects.get(`${NS}/data/m/2/raw`)!;
    w.state.objects.delete(`${NS}/data/m/2/raw`);
    w.state.objects.set("data/m/2/raw", object);
    const cacheDir = await w.cache();
    const reader = w.service(cacheDir);
    await reader.pullChanged({ namespace: NS });
    const state = await reader.localSyncState({ namespace: NS });
    const { entries } = await readAll(w.service(await w.cache()), NS);
    assertEquals(
      state.fileRecord("data/m/1/raw")?.readVersion,
      entries.get("data/m/1/raw")?.object?.version,
    );
    assertEquals(state.fileRecord("data/m/1/raw")?.sha256Verified, false);
    assertExists(state.fileRecord("data/m/2/raw"));
    assertEquals(state.fileRecord("data/m/2/raw")?.readVersion, undefined);
  },
});

Deno.test({
  ...opts,
  name:
    "pullFile: a local write landing right after the rename never pairs with the downloaded version",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "downloaded");
    const cacheDir = await w.cache();
    const target = join(cacheDir, NS, "data", "m", "1", "raw");
    const rename = Deno.rename;
    // Another writer on this cache, between the rename and the record.
    Deno.rename = async (from, to) => {
      await rename(from, to);
      if (to === target) {
        await Deno.writeTextFile(target, "a local edit, longer");
      }
    };
    try {
      await w.service(cacheDir).pullChanged({ namespace: NS });
    } finally {
      Deno.rename = rename;
    }
    const record = (await w.service(cacheDir).localSyncState({ namespace: NS }))
      .fileRecord("data/m/1/raw");
    assertExists(record?.readVersion);
    assertEquals(
      record.size,
      "downloaded".length,
      "the record describes the downloaded bytes, so the edit's stat cannot match it",
    );
  },
});

Deno.test({
  ...opts,
  name:
    "pushChanged: re-recording an edited file drops the version a download read",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const cacheDir = await w.cache();
    const service = w.service(cacheDir);
    await service.pullChanged({ namespace: NS });
    assertExists(
      (await service.localSyncState({ namespace: NS })).fileRecord(
        "data/m/1/raw",
      )?.readVersion,
    );
    await Deno.writeTextFile(
      join(cacheDir, NS, "data", "m", "1", "raw"),
      "edited",
    );
    await service.markDirty({ namespace: NS });
    await service.pushChanged({ namespace: NS });
    const record = (await w.service(cacheDir).localSyncState({ namespace: NS }))
      .fileRecord("data/m/1/raw");
    assertExists(record);
    assertEquals(record.readVersion, undefined);
  },
});

Deno.test({
  ...opts,
  name:
    "localSyncState: a mark on the namespace directory reads as overflowed, and marks are namespace-relative",
  fn: async () => {
    await using w = await world();
    const cacheDir = await w.cache();
    await Deno.mkdir(join(cacheDir, NS));
    const sidecar = (dirtyPaths: string[]) =>
      Deno.writeTextFile(
        join(cacheDir, ".datastore-sync-state.json"),
        JSON.stringify({
          version: 2,
          remoteIndexETag: "",
          lastVerifiedAt: "",
          localDirty: false,
          dirtyPaths,
          bulkInvalidated: false,
          lazyPullActive: false,
          commitSeq: 4,
        }),
      );
    await sidecar([`${NS}/data/m/1/raw`, "other/data/x"]);
    const scoped = await w.service(cacheDir).localSyncState({ namespace: NS });
    assertEquals(scoped.dirtyPaths, ["data/m/1/raw"]);
    assertEquals(scoped.dirtyPathsOverflowed, false);
    assertEquals(scoped.fingerprint, "seq:4");
    await sidecar([NS]);
    const whole = await w.service(cacheDir).localSyncState({ namespace: NS });
    assertEquals(whole.dirtyPathsOverflowed, true);
    assertEquals(whole.dirty, true);
  },
});

Deno.test({
  ...opts,
  name:
    "localSyncState: a missing sidecar, or a cache that holds no such namespace, is dirty with no fingerprint",
  fn: async () => {
    await using w = await world();
    const cacheDir = await w.cache();
    const none = await w.service(cacheDir).localSyncState({ namespace: NS });
    assertEquals(none.dirty, true);
    assertEquals(none.fingerprint, undefined);
    await Deno.writeTextFile(
      join(cacheDir, ".datastore-sync-state.json"),
      JSON.stringify({
        version: 2,
        remoteIndexETag: "",
        lastVerifiedAt: "",
        localDirty: false,
        dirtyPaths: [],
        bulkInvalidated: false,
        lazyPullActive: false,
        commitSeq: 1,
      }),
    );
    const foreign = await w.service(cacheDir).localSyncState({ namespace: NS });
    assertEquals(foreign.dirty, true, "the cache has no mig-ns directory");
    assertEquals(foreign.fingerprint, undefined);
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: a v1 meta that changes during a monolith read retries, then refuses",
  fn: async () => {
    await using w = await world();
    w.monolith(NS, { "data/m/1/raw": "one" });
    w.put(`${NS}/data/m/1/raw`, encode("one"));
    w.put(
      `${NS}/_index/_meta.json`,
      encode(JSON.stringify({ version: 1, partitions: [] })),
    );
    // As an upgrade to v2 rewrites the meta after the read took the monolith.
    w.state.options.onRequest = (method, key) => {
      if (method === "GET" && key === `${NS}/.datastore-index.json`) {
        queueMicrotask(() => {
          w.state.objects.get(`${NS}/_index/_meta.json`)!.etag = crypto
            .randomUUID().replaceAll("-", "");
        });
      }
    };
    const cacheDir = await w.cache();
    await assertRejects(
      () => w.service(cacheDir).readRemoteIndex({ namespace: NS }),
      IndexMovedDuringReadError,
    );
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: an index object read with no ETag refuses with versions_unavailable rather than retry",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    let metaReads = 0;
    w.state.options.respondToGet = (key) => {
      if (key !== `${NS}/_index/_meta.json`) return undefined;
      metaReads++;
      return new Response(w.state.objects.get(key)!.body.slice().buffer, {
        status: 200,
      });
    };
    const cacheDir = await w.cache();
    const err = await assertRejects(
      () => w.service(cacheDir).readRemoteIndex({ namespace: NS }),
      VersionsUnavailableError,
    );
    assertEquals(err.code, "versions_unavailable");
    assertEquals(metaReads, 1, "it refused at once, with no retries");
  },
});

Deno.test("s3Md5Candidate: only an unquoted or quoted 32 lowercase hex ETag is a candidate", () => {
  const hex = "0123456789abcdef0123456789abcdef";
  assertEquals(s3Md5Candidate(hex), hex);
  assertEquals(s3Md5Candidate(`"${hex}"`), hex);
  assertEquals(s3Md5Candidate(hex.toUpperCase()), undefined);
  assertEquals(s3Md5Candidate(`W/"${hex}"`), undefined);
  assertEquals(s3Md5Candidate(`"${hex}-2"`), undefined);
  assertEquals(s3Md5Candidate("opaque"), undefined);
  assertEquals(s3Md5Candidate(undefined), undefined);
});

Deno.test("atomicWriteStream: hands back the downloaded file's stat, not a later write's", async () => {
  const dir = await Deno.makeTempDir({ prefix: "s3mig-aws-" });
  try {
    const path = join(dir, "f");
    const written: { stat?: Deno.FileInfo } = {};
    const body = new ReadableStream<Uint8Array>({
      start(c) {
        c.enqueue(encode("downloaded"));
        c.close();
      },
    });
    assert(await atomicWriteStream(path, body, undefined, written));
    await Deno.writeTextFile(path, "a local write landing after the rename");
    assertEquals(written.stat?.size, "downloaded".length);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

async function controlPlaneOf(
  service: S3CacheSyncService,
  namespace?: string,
) {
  const snapshot = await service.readControlPlane(
    namespace === undefined ? undefined : { namespace },
  );
  const own = new Map<string, { version: string; bytes: string }>();
  for await (const entry of snapshot.own) {
    own.set(entry.key, {
      version: entry.version,
      bytes: new TextDecoder().decode(entry.bytes),
    });
  }
  return {
    own,
    candidates: new Map(
      snapshot.rootCandidates.map((c) => [c.key, {
        version: c.version,
        bytes: new TextDecoder().decode(c.bytes),
      }]),
    ),
  };
}

Deno.test({
  ...opts,
  name:
    "readControlPlane: root candidates are listed only while the namespace's monolith index exists, datastore-wide keys never",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.put("_control/schedules/a", encode("root"));
    w.put("_control/writer/lease", encode("lease"));
    w.put("_control/lineage/0001/x.json", encode("lineage"));
    w.put(`${NS}/_control/schedules/b`, encode("own"));
    const sharded = await controlPlaneOf(w.service(await w.cache()), NS);
    assertEquals([...sharded.own.keys()], ["schedules/b"]);
    assertEquals(sharded.candidates.size, 0, "a sharded namespace lists none");
    w.monolith(NS, {});
    const monolith = await controlPlaneOf(w.service(await w.cache()), NS);
    assertEquals([...monolith.candidates.keys()], ["schedules/a"]);
    assertEquals(monolith.candidates.get("schedules/a")?.bytes, "root");
  },
});

Deno.test({
  ...opts,
  name:
    "readControlPlane: each key's version comes from the read that returned its bytes",
  fn: async () => {
    await using w = await world();
    w.put("_control/schedules/a", encode("before"));
    // As a writer replaces the key between the listing and the read.
    w.state.options.onRequest = (method, key) => {
      if (method === "GET" && key === "_control/schedules/a") {
        w.state.objects.set(key, {
          body: encode("after"),
          etag: "0".repeat(31) + "1",
          lastModified: new Date(),
        });
      }
    };
    const { own } = await controlPlaneOf(w.service(await w.cache()));
    assertEquals(own.get("schedules/a"), {
      version: "0".repeat(31) + "1",
      bytes: "after",
    });
  },
});

Deno.test({
  ...opts,
  name:
    "readControlPlane: never binds, so the same service then syncs another namespace",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const scoped = w.service(await w.cache());
    await scoped.readControlPlane({ namespace: NS });
    await scoped.pullChanged();
    const solo = w.service(await w.cache());
    await solo.readControlPlane();
    await solo.pullChanged({ namespace: NS });
  },
});

Deno.test({
  ...opts,
  name:
    "readControlPlane: a guard check that fails throws rather than reading as no candidates",
  fn: async () => {
    await using w = await world();
    w.monolith(NS, {});
    w.put("_control/schedules/a", encode("root"));
    w.state.options.respondTo = (method, key) =>
      method === "HEAD" && key === `${NS}/.datastore-index.json`
        ? new Response(null, { status: 403 })
        : undefined;
    const cacheDir = await w.cache();
    await assertRejects(() =>
      w.service(cacheDir).readControlPlane({ namespace: NS })
    );
  },
});

Deno.test({
  ...opts,
  name:
    "localSyncState: reports controlPlaneKeysMigrated only for the namespace the cache holds",
  fn: async () => {
    await using w = await world();
    const cacheDir = await w.push("data/m/1/raw", "one");
    const sidecar = JSON.parse(
      await Deno.readTextFile(join(cacheDir, ".datastore-sync-state.json")),
    );
    assertEquals(sidecar.controlPlaneKeysMigrated, true);
    assertEquals(
      (await w.service(cacheDir).localSyncState({ namespace: NS }))
        .controlPlaneKeysMigrated,
      true,
    );
    assertEquals(
      (await w.service(cacheDir).localSyncState({ namespace: "elsewhere" }))
        .controlPlaneKeysMigrated,
      undefined,
    );
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: indexVersions names the meta and listed shards, or the monolith",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    const sharded = await w.service(await w.cache()).readRemoteIndex({
      namespace: NS,
    });
    const keys = Object.keys(sharded.indexVersions ?? {}).sort();
    assert(keys.includes(`${NS}/_index/_meta.json`));
    assert(
      keys.some((k) =>
        k.startsWith(`${NS}/_index/`) && !k.endsWith("_meta.json")
      ),
    );
    w.monolith("solo-ns", { "data/m/2/raw": "two" });
    w.put("solo-ns/data/m/2/raw", encode("two"));
    const monolith = await w.service(await w.cache()).readRemoteIndex({
      namespace: "solo-ns",
    });
    assertEquals(Object.keys(monolith.indexVersions ?? {}), [
      "solo-ns/.datastore-index.json",
    ]);
  },
});

Deno.test({
  ...opts,
  name:
    "readControlPlane: a service bound to a namespace reads the plane asked for, never its own",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.put("_control/schedules/root", encode("root"));
    w.put(`${NS}/_control/schedules/own`, encode("own"));
    const service = w.service(await w.cache());
    await service.pullChanged({ namespace: NS });
    const solo = await controlPlaneOf(service);
    assertEquals([...solo.own.keys()].includes("schedules/root"), true);
    assertEquals([...solo.own.keys()].includes("schedules/own"), false);
  },
});

async function unindexedOf(
  service: S3CacheSyncService,
  namespace?: string,
): Promise<{ relPath: string; objectKey: string; size: number }[]> {
  const snapshot = await service.readRemoteIndex(
    namespace === undefined ? undefined : { namespace },
  );
  const found: { relPath: string; objectKey: string; size: number }[] = [];
  for await (const o of snapshot.unindexed ?? []) found.push({ ...o });
  return found;
}

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: lists the namespace's objects the index does not name, without the sync's own files, and writes nothing (swamp-club #5566)",
  fn: async () => {
    await using w = await world();
    await w.push("data/m/1/raw", "one");
    w.put(`${NS}/data/m/2/raw`, encode("orphan"));
    w.put(`${NS}/_control/schedules/x`, encode("{}"));
    w.put(`${NS}/data/m/1/.lock`, encode("{}"));
    w.put(`${NS}/_litestream/0/x`, encode("l"));
    w.put("data/root-only/raw", encode("not this namespace's"));
    const before = w.writes();
    assertEquals(await unindexedOf(w.service(await w.cache()), NS), [
      { relPath: "data/m/2/raw", objectKey: `${NS}/data/m/2/raw`, size: 6 },
    ]);
    assertEquals(w.writes(), before, "the read wrote nothing");
  },
});

Deno.test({
  ...opts,
  name:
    "readRemoteIndex: at the root, another namespace's directory is never reported as unindexed (swamp-club #5566)",
  fn: async () => {
    await using w = await world();
    w.put("data/m/1/raw", encode("one"));
    w.monolith("", { "data/m/1/raw": "one" });
    w.put("data/m/9/raw", encode("orphaned"));
    w.put("other/.namespace.json", encode("{}"));
    w.put("other/data/m/1/raw", encode("theirs"));
    assertEquals(await unindexedOf(w.service(await w.cache())), [
      { relPath: "data/m/9/raw", objectKey: "data/m/9/raw", size: 8 },
    ]);
  },
});
