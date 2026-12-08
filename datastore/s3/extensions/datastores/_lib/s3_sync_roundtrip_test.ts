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

import { assert } from "jsr:@std/assert@1.0.19";
import {
  assertSyncServiceRoundTripConformance,
  type SyncServiceRoundTripFixture,
} from "@swamp-club/swamp-testing";
import { S3CacheSyncService } from "./s3_cache_sync.ts";
import { S3Client } from "./s3_client.ts";
import { createS3EmulatorHandler } from "./s3_emulator_test_util.ts";

const NAMESPACE = "conformance-ns";

/** An empty v1 index, so pushes keep the monolith rather than start shards. */
const EMPTY_MONOLITH = new TextEncoder().encode(
  JSON.stringify({
    version: 1,
    lastPulled: new Date(0).toISOString(),
    entries: {},
  }),
);

/**
 * One bucket and two caches. With `monolith`, the root and the namespace
 * start from an empty monolith and the fixture's cleanup fails if a v2 shard
 * meta appeared, so a monolith case never runs on shards.
 */
async function createFixture(
  monolith: boolean,
): Promise<SyncServiceRoundTripFixture> {
  const { handler, state } = createS3EmulatorHandler();
  if (monolith) {
    for (
      const key of [
        ".datastore-index.json",
        `${NAMESPACE}/.datastore-index.json`,
      ]
    ) {
      state.objects.set(key, {
        body: EMPTY_MONOLITH,
        etag: crypto.randomUUID().replaceAll("-", ""),
        lastModified: new Date(),
      });
    }
  }
  const server = Deno.serve({ port: 0, onListen() {} }, handler);
  const { port } = server.addr as Deno.NetAddr;
  const client = () =>
    new S3Client({
      bucket: "test-bucket",
      region: "us-east-1",
      endpoint: `http://127.0.0.1:${port}`,
      forcePathStyle: true,
    });
  const connect = async () => {
    const cacheDir = await Deno.makeTempDir({ prefix: "s3sync-rt-" });
    return { service: new S3CacheSyncService(client(), cacheDir), cacheDir };
  };
  const first = await connect();
  const second = await connect();
  // A first pull of an empty bucket leaves no sidecar, so the next push
  // walks the whole cache. The repair cases need a cache that has synced
  // and is clean, which takes one pull more than the suite's warm-up.
  // A separate service, because a pull binds the namespace.
  await new S3CacheSyncService(client(), first.cacheDir).pullChanged();
  const store = (key: string, body: Uint8Array) =>
    state.objects.set(key, {
      body,
      etag: crypto.randomUUID().replaceAll("-", ""),
      lastModified: new Date(),
    });
  return {
    first,
    second,
    // 403 is not retried, so one denial fails the whole call.
    failNextPush: () => {
      let armed = true;
      state.options.denyPut = () => {
        const deny = armed;
        armed = false;
        return deny;
      };
    },
    failNextFetch: () => {
      let armed = true;
      state.options.respondToGet = () => {
        if (!armed) return undefined;
        armed = false;
        return new Response(
          `<?xml version="1.0"?><Error><Code>AccessDenied</Code><Message>AccessDenied</Message></Error>`,
          { status: 403, headers: { "content-type": "application/xml" } },
        );
      };
    },
    namespace: NAMESPACE,
    remoteWrites: () =>
      state.requests.filter((r) => r.method !== "GET" && r.method !== "HEAD")
        .length,
    removeRemoteObject: (key) => {
      state.objects.delete(key);
    },
    replaceRemoteObject: (key, bytes) => {
      store(key, bytes);
    },
    putRootKeyObject: async (ns, relPath, bytes) => {
      const cacheFile = `${first.cacheDir}/${ns}/${relPath}`;
      await Deno.mkdir(cacheFile.slice(0, cacheFile.lastIndexOf("/")), {
        recursive: true,
      });
      await Deno.writeFile(cacheFile, bytes);
      await first.service.markDirty({ namespace: ns });
      await first.service.pushChanged({ namespace: ns });
      const moved = state.objects.get(`${ns}/${relPath}`);
      if (!moved) throw new Error(`push stored no ${ns}/${relPath}`);
      state.objects.delete(`${ns}/${relPath}`);
      state.objects.set(relPath, moved);
    },
    md5: "not-digest",
    reconnectSecond: () => new S3CacheSyncService(client(), second.cacheDir),
    putControlPlaneObject: (ns, key, bytes) => {
      store(ns ? `${ns}/_control/${key}` : `_control/${key}`, bytes);
    },
    putFormatMarker: (bytes) => {
      store("_control/datastore-format", bytes);
    },
    cleanup: async () => {
      await server.shutdown();
      await Deno.remove(first.cacheDir, { recursive: true });
      await Deno.remove(second.cacheDir, { recursive: true });
      // A monolith push dual-writes shards under a v1 meta; v2 means shards.
      const metas = [...state.objects].filter(([key, object]) =>
        key.endsWith("_index/_meta.json") &&
        JSON.parse(new TextDecoder().decode(object.body)).version === 2
      ).map(([key]) => key);
      if (monolith && metas.length > 0) {
        throw new Error(
          `a monolith fixture's push started shards: ${metas.join(", ")}`,
        );
      }
    },
  };
}

/** The migration read cases, each run plain, namespaced and on a monolith. */
const MIGRATION_READ_CASES = [
  "read-only-methods-make-no-writes",
  "remote-index-matches-push",
  "remote-index-reports-missing-object",
  "remote-index-version-changes",
  "remote-index-reads-the-listing",
  "local-sync-state-dirty",
  "local-sync-state-file-record",
  "local-sync-state-persists",
  "local-sync-state-writes-nothing",
  "internal-paths",
];

/** The cases the monolith factory runs again under `…-monolith`. */
const MONOLITH_CASES = [
  "remote-index-matches-push",
  "remote-index-reports-missing-object",
  "control-plane-candidates-not-merged",
];

/** The control-plane read and index-version cases. */
const CONTROL_PLANE_CASES = [
  "control-plane-read-scopes",
  "control-plane-read-never-binds",
  "control-plane-read-makes-no-writes",
  "control-plane-read-skips",
  "control-plane-versions-move",
  "control-plane-candidates-not-merged",
  "index-versions-move",
  "migration-nonce-remote-index",
  "migration-nonce-control-plane",
  "migration-nonce-fetch",
];

// Core's round-trip suite: two sync services on one bucket, as two machines
// would see it. It is what holds fetchContent to the DatastoreSyncService
// contract (swamp-club#3160).
//
// sanitizeResources: false — the AWS SDK's pooled connections outlive the
// test body but are reclaimed by GC.
Deno.test({
  name: "S3CacheSyncService passes the sync round-trip conformance suite",
  sanitizeResources: false,
  fn: async () => {
    const priorKey = Deno.env.get("AWS_ACCESS_KEY_ID");
    const priorSecret = Deno.env.get("AWS_SECRET_ACCESS_KEY");
    Deno.env.set("AWS_ACCESS_KEY_ID", "test");
    Deno.env.set("AWS_SECRET_ACCESS_KEY", "test");
    try {
      const result = await assertSyncServiceRoundTripConformance(
        () => createFixture(false),
        { monolithFactory: () => createFixture(true) },
      );
      for (
        const name of [
          "round-trip",
          "push-deletes",
          "bulk-mark",
          "failed-push-retry",
          "two-phase",
          "pull-nothing-new",
          "forward-slash-paths",
          "fetch-content",
          "fetch-content-error",
          "fetch-content-namespace",
          "repair-unpushed",
          "repair-unpushed-keeps-pending",
          "repair-unpushed-keeps-fingerprint",
          "repair-unpushed-classifies",
          "repair-unpushed-peer-deleted",
          "repair-unpushed-already-present",
          "mark-between-prepare-and-commit",
          "remark-between-prepare-and-commit",
          "bulk-between-prepare-and-commit",
          "vanish-during-walk",
          ...MIGRATION_READ_CASES,
          ...MIGRATION_READ_CASES.map((name) => `${name}-namespaced`),
          "remote-index-object-keys-namespaced",
          ...CONTROL_PLANE_CASES,
          ...MONOLITH_CASES.map((name) => `${name}-monolith`),
        ]
      ) {
        assert(result.passed.includes(name), `${name} did not run`);
      }
      for (const { name, reason } of result.skipped) {
        console.log(`skipped ${name}: ${reason}`);
      }
    } finally {
      if (priorKey !== undefined) Deno.env.set("AWS_ACCESS_KEY_ID", priorKey);
      else Deno.env.delete("AWS_ACCESS_KEY_ID");
      if (priorSecret !== undefined) {
        Deno.env.set("AWS_SECRET_ACCESS_KEY", priorSecret);
      } else Deno.env.delete("AWS_SECRET_ACCESS_KEY");
    }
  },
});
