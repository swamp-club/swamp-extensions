import { describe, expect, test } from "bun:test";
import { fingerprint, member, uuid } from "../fixtures.ts";
import {
  buildTimeline,
  diffRecords,
  type MemberRecord,
  parseRecord,
} from "./timeline.ts";

function record(over: Partial<MemberRecord> = {}): MemberRecord {
  const { live: _live, ...rest } = member("m1");
  return { ...rest, ...over };
}

describe("history", () => {
  test("several data versions become entries, newest first, each naming its change", () => {
    const v1 = record();
    const v2 = record({
      fingerprint: fingerprint({ settingsHash: "b".repeat(64) }),
    });
    const v3 = record({
      ...v2,
      instances: [...v2.instances, {
        instanceId: uuid(2),
        swampVersion: v2.fingerprint.swampVersion,
        firstSeen: "2026-11-26T13:00:00.000Z",
      }],
    });
    const v4 = record({ ...v3, status: "offline" });
    const entries = buildTimeline([
      { version: 3, createdAt: "t3", record: v3 },
      { version: 1, createdAt: "t1", record: v1 },
      { version: 4, createdAt: "t4", record: v4 },
      { version: 2, createdAt: "t2", record: v2 },
    ]);
    expect(entries.map((e) => e.version)).toEqual([4, 3, 2, 1]);
    expect(entries[3]).toMatchObject({ kind: "joined", at: "t1" });
    expect(entries[2].changes).toEqual([{
      field: "fingerprint.settingsHash",
      summary: "settings hash aaaaaaaaaaaa → bbbbbbbbbbbb",
    }]);
    expect(entries[1].changes).toEqual([{
      field: "instances",
      summary: "instance 00000000 joined the pool",
    }]);
    expect(entries[0].changes).toEqual([{
      field: "status",
      summary: "status online → offline",
    }]);
  });

  test("scalar fingerprint fields show both values; objects say changed", () => {
    const changes = diffRecords(
      record(),
      record({
        fingerprint: fingerprint({
          swampVersion: "new",
          extensions: [],
        }),
      }),
    );
    expect(changes.map((c) => c.summary)).toEqual([
      "fingerprint extensions changed",
      "swampVersion 20261126.232111.0-sha.88d06532 → new",
    ]);
  });

  test("an instance leaving and a removal are named", () => {
    const changes = diffRecords(
      record(),
      record({
        status: "removed",
        instances: [],
        removedAt: "2026-11-27T00:00:00.000Z",
      }),
    );
    expect(changes.map((c) => c.field)).toEqual([
      "status",
      "removedAt",
      "instances",
    ]);
  });

  test("an unreadable version is kept and the next diffs from the last readable one", () => {
    const entries = buildTimeline([
      { version: 1, createdAt: "t1", record: record() },
      { version: 2, createdAt: "t2", record: null },
      { version: 3, createdAt: "t3", record: record({ status: "stale" }) },
    ]);
    expect(entries.map((e) => e.kind)).toEqual([
      "changed",
      "unreadable",
      "joined",
    ]);
    expect(entries[0].changes[0].summary).toBe("status online → stale");
  });

  test("parses utf-8 and base64 content and refuses other shapes", () => {
    const text = JSON.stringify(record());
    expect(parseRecord(text, "utf-8")?.name).toBe("m1");
    expect(parseRecord(btoa(text), "base64")?.name).toBe("m1");
    expect(parseRecord("{}", "utf-8")).toBeNull();
    expect(parseRecord("not json", "utf-8")).toBeNull();
    expect(parseRecord(undefined, undefined)).toBeNull();
  });
});

describe("history review fixes", () => {
  test("a truncated history never calls its oldest version the join", () => {
    const entries = buildTimeline([
      { version: 71, createdAt: "t71", record: record() },
      { version: 72, createdAt: "t72", record: record({ status: "stale" }) },
    ], { hasOlder: true });
    expect(entries[1]).toMatchObject({ version: 71, kind: "oldest-shown" });
    expect(entries[1].changes[0].summary).toBe("oldest version shown");
  });

  test("a restore is named", () => {
    const removed = record({
      status: "removed",
      removedAt: "2026-11-27T00:00:00.000Z",
    });
    const changes = diffRecords(removed, record());
    expect(changes.map((c) => c.summary)).toContain("restored to the hub");
  });
});

describe("history leaves out runtime facts", () => {
  test("a restart beside a settings change lists the change and the new instance, not startedAt", () => {
    const before = record({
      fingerprint: fingerprint({
        settingsHash: "296cceb32e4d".padEnd(64, "0"),
        startedAt: "2026-11-27T00:13:15.000Z",
        ready: true,
        team: { role: "single", nodes: 1 },
      }),
    });
    const after = record({
      fingerprint: fingerprint({
        settingsHash: "22bb4836d01b".padEnd(64, "0"),
        startedAt: "2026-11-27T01:29:54.000Z",
        ready: false,
        team: { role: "leader", nodes: 2 },
      }),
      instances: [...before.instances, {
        instanceId: uuid(9),
        swampVersion: before.fingerprint.swampVersion,
        firstSeen: "2026-11-27T01:29:54.000Z",
      }],
    });
    expect(diffRecords(before, after).map((c) => c.field)).toEqual([
      "fingerprint.settingsHash",
      "instances",
    ]);
  });

  test("a version where only runtime facts moved says nothing changed", () => {
    const before = record();
    const after = record({
      fingerprint: fingerprint({ startedAt: "2026-11-27T02:00:00.000Z" }),
    });
    expect(diffRecords(before, after)).toEqual([]);
  });
});

describe("history colours", () => {
  test("a status change carries the new status; other changes none", () => {
    const entries = buildTimeline([
      { version: 1, createdAt: "t1", record: record() },
      {
        version: 2,
        createdAt: "t2",
        record: record({
          fingerprint: fingerprint({ settingsHash: "b".repeat(64) }),
        }),
      },
      { version: 3, createdAt: "t3", record: record({ status: "offline" }) },
    ]);
    expect(entries.map((e) => e.status)).toEqual([
      "offline",
      undefined,
      "online",
    ]);
  });

  test("the hub registers, it does not join", () => {
    const entries = buildTimeline([
      { version: 1, createdAt: "t1", record: record({ role: "hub" }) },
    ]);
    expect(entries[0].changes[0].summary).toBe("registered as the hub");
  });
});

test("malformed instances make one version unreadable, not the whole history", () => {
  const text = JSON.stringify({ ...record(), instances: [null] });
  expect(parseRecord(text, "utf-8")).toBeNull();
});
