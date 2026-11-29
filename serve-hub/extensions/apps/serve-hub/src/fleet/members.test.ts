import { describe, expect, test } from "bun:test";
import {
  fingerprint,
  HUB_VERSION,
  member,
  OLD_VERSION,
  olderHubMember,
  profile,
  uuid,
} from "../fixtures.ts";
import {
  ANY,
  applyFilter,
  checkedInSince,
  clockOffset,
  countByStatus,
  filterChoices,
  instanceCounts,
  instanceState,
  lastSeenByName,
  liveOf,
  needsAttention,
  nextClockGaps,
  NO_FILTER,
  NOT_REPORTED,
  OFFLINE_AFTER_MS,
  splitHub,
  STALE_AFTER_MS,
  tableRows,
  toRow,
  toRows,
  workerSplit,
} from "./members.ts";

/** Thirty seconds after the fixtures' check-ins: they are all live. */
const NOW = Date.parse("2026-11-26T12:00:30.000Z");

describe("rows", () => {
  test("members in all three statuses sort online, stale, offline", () => {
    const rows = toRows([
      member("c", { status: "offline" }),
      member("a", { status: "stale" }),
      member("b", { status: "online" }),
    ], HUB_VERSION);
    expect(rows.map((r) => [r.name, r.status])).toEqual([
      ["b", "online"],
      ["a", "stale"],
      ["c", "offline"],
    ]);
    expect(countByStatus(rows)).toEqual({
      online: 1,
      stale: 1,
      offline: 1,
      removed: 0,
    });
  });

  test("status comes from the record, last seen and team from the live view", () => {
    const row = toRow(member("m1", { status: "stale" }), HUB_VERSION);
    expect(row.status).toBe("stale");
    expect(row.lastSeenAt).toBe("2026-11-26T12:00:00.000Z");
    expect(row.team).toBe("leader · 3-node team");
    expect(row.liveReported).toBe(true);
  });

  test("a member with several live instances counts each", () => {
    const m = member("pool", {
      instances: [1, 2, 3].map((n) => ({
        instanceId: uuid(n),
        swampVersion: HUB_VERSION,
        firstSeen: "2026-11-26T10:00:00.000Z",
      })),
    });
    // only the fixture's first instance has checked in; give the others one
    const seen = "2026-11-26T12:00:00.000Z";
    const live = {
      lastSeenAt: seen,
      instances: [1, 2, 3].map((n) => ({
        instanceId: uuid(n),
        lastSeenAt: seen,
        runtime: null,
      })),
    };
    expect(toRow({ ...m, live }, HUB_VERSION, NOW).instanceCount).toBe(3);
  });

  test("a reply with no live view (a hub before 4.1) is not reported", () => {
    const m = olderHubMember("old");
    expect(liveOf(m)).toBeNull();
    const row = toRow(m, HUB_VERSION);
    expect(row.lastSeenAt).toBeNull();
    expect(row.liveReported).toBe(false);
    // no runtime facts and no fingerprinted team either
    expect(row.team).toBe(NOT_REPORTED);
  });

  test("the record's stale team never stands in for a live one", () => {
    const m = member("t", {
      fingerprint: fingerprint({ team: { role: "peer", nodes: 2 } }),
      live: { lastSeenAt: null, instances: [] },
    });
    expect(toRow(m, HUB_VERSION).team).toBe(NOT_REPORTED);
  });

  test("an empty fleet has no rows", () => {
    expect(toRows([], HUB_VERSION)).toEqual([]);
  });
});

describe("filters", () => {
  const rows = toRows([
    member("same"),
    member("behind", {
      fingerprint: fingerprint({ swampVersion: OLD_VERSION }),
    }),
    member("laptop", {
      fingerprint: fingerprint({
        ...profile("local"),
        authMode: "none",
        tls: false,
        remoteOnly: true,
      }),
    }),
  ], HUB_VERSION);

  test("not on the hub's version", () => {
    const shown = applyFilter(rows, { ...NO_FILTER, offHubVersion: true });
    expect(shown.map((r) => r.name)).toEqual(["behind"]);
  });

  test("with no hub version the filter does not apply, so it cannot hide everyone", () => {
    const unknown = toRows([member("a"), member("b")], null);
    expect(applyFilter(unknown, { ...NO_FILTER, offHubVersion: true }))
      .toHaveLength(2);
  });

  test("mode local", () => {
    const shown = applyFilter(rows, { ...NO_FILTER, deploymentMode: "local" });
    expect(shown.map((r) => r.name)).toEqual(["laptop"]);
  });

  test("auth, TLS, remote-only, status and name combine", () => {
    expect(
      applyFilter(rows, { ...NO_FILTER, authMode: "none" })
        .map((r) => r.name),
    ).toEqual(["laptop"]);
    expect(applyFilter(rows, { ...NO_FILTER, tls: "off" }).map((r) => r.name))
      .toEqual(["laptop"]);
    expect(
      applyFilter(rows, { ...NO_FILTER, remoteOnly: "no" }).map((r) => r.name),
    ).toEqual(["behind", "same"]);
    expect(applyFilter(rows, { ...NO_FILTER, status: "stale" })).toEqual([]);
    expect(applyFilter(rows, { ...NO_FILTER, text: "LAP" }).map((r) => r.name))
      .toEqual(["laptop"]);
    expect(applyFilter(rows, { ...NO_FILTER, status: ANY })).toHaveLength(3);
  });

  test("choices come from the fleet", () => {
    expect(filterChoices(rows)).toEqual({
      deploymentModes: ["durable", "local"],
      authModes: ["none", "token"],
    });
  });
});

describe("runtime", () => {
  test("team comes from the freshest instance whatever the order", () => {
    const m = member("pool", {
      live: {
        lastSeenAt: "2026-11-26T12:00:00.000Z",
        instances: [
          {
            instanceId: uuid(1),
            lastSeenAt: "2026-11-26T09:00:00.000Z",
            runtime: {
              team: { role: "follower", nodes: 2 },
              startedAt: null,
              ready: true,
            },
          },
          {
            instanceId: uuid(2),
            lastSeenAt: "2026-11-26T12:00:00.000Z",
            runtime: {
              team: { role: "leader", nodes: 3 },
              startedAt: null,
              ready: true,
            },
          },
        ],
      },
    });
    expect(toRow(m, HUB_VERSION).team).toBe("leader · 3-node team");
  });
});

describe("cards", () => {
  test("workers split by whether they run their serve's version", () => {
    const m = member("w", {
      fingerprint: fingerprint({
        workers: {
          total: 5,
          byVersion: { [HUB_VERSION]: 3, [OLD_VERSION]: 2 },
          byLabelKey: {},
        },
      }),
    });
    expect(workerSplit(m)).toEqual({ current: 3, older: 2 });
  });

  test("a hub that lists itself is pulled out of the member cards", () => {
    const split = splitHub([member("a"), member("hq", { role: "hub" })]);
    expect(split.hub?.name).toBe("hq");
    expect(split.members.map((m) => m.name)).toEqual(["a"]);
    expect(splitHub([member("a")]).hub).toBeNull();
  });
});

describe("check-ins", () => {
  const at = (name: string, lastSeenAt: string | null) =>
    member(name, {
      live: { lastSeenAt, instances: [] },
    });

  test("only a check-in that moved forward counts", () => {
    const before = lastSeenByName([
      at("moved", "2026-11-27T00:00:00.000Z"),
      at("same", "2026-11-27T00:00:00.000Z"),
      at("first-ever", null),
    ]);
    const after = [
      at("moved", "2026-11-27T00:00:30.000Z"),
      at("same", "2026-11-27T00:00:00.000Z"),
      at("first-ever", "2026-11-27T00:00:10.000Z"),
      at("new-member", "2026-11-27T00:00:10.000Z"),
    ];
    expect(checkedInSince(before, after)).toEqual(["moved", "first-ever"]);
  });

  test("a hub with no live view never pulses", () => {
    const before = lastSeenByName([olderHubMember("old")]);
    expect(checkedInSince(before, [olderHubMember("old")])).toEqual([]);
  });
});

describe("attention", () => {
  test("anything not online, or behind the hub, needs attention", () => {
    expect(needsAttention(member("a"), HUB_VERSION)).toBe(false);
    expect(needsAttention(member("b", { status: "stale" }), HUB_VERSION))
      .toBe(true);
    const behind = member("c", {
      fingerprint: fingerprint({ swampVersion: OLD_VERSION }),
    });
    expect(needsAttention(behind, HUB_VERSION)).toBe(true);
    expect(needsAttention(behind, null)).toBe(false);
  });
});

describe("the table", () => {
  const hub = member("demo-hub", {
    role: "hub",
    instances: [],
    fingerprint: fingerprint({ swampVersion: OLD_VERSION }),
  });
  const fleet = [
    member("data-eng"),
    hub,
    member("edge-eu", { status: "stale" }),
    member("sandbox", {
      fingerprint: fingerprint({ swampVersion: OLD_VERSION }),
    }),
  ];

  test("the hub is pinned apart and not counted as a member", () => {
    const t = tableRows(fleet, HUB_VERSION, NO_FILTER);
    expect(t.hub?.name).toBe("demo-hub");
    expect(t.members.map((r) => r.name)).toEqual([
      "data-eng",
      "sandbox",
      "edge-eu",
    ]);
    expect(t.shown).toHaveLength(3);
  });

  test("filters apply to members only; the hub stays", () => {
    const t = tableRows(fleet, HUB_VERSION, {
      ...NO_FILTER,
      offHubVersion: true,
    });
    expect(t.hub?.name).toBe("demo-hub");
    expect(t.shown.map((r) => r.name)).toEqual(["sandbox"]);
    expect(t.members).toHaveLength(3);
  });

  test("the hub is the reference, never behind itself", () => {
    expect(tableRows(fleet, HUB_VERSION, NO_FILTER).hub?.onHubVersion).toBe(
      true,
    );
  });

  test("the hub's instances come from its live view when its record has none (F15)", () => {
    expect(
      tableRows(fleet, HUB_VERSION, NO_FILTER, NOW).hub?.instanceCount,
    ).toBe(1);
  });

  test("a hub that does not list itself leaves no hub row", () => {
    expect(tableRows([member("a")], HUB_VERSION, NO_FILTER).hub).toBeNull();
  });
});

describe("instances", () => {
  const restarted = member("edge-eu", {
    instances: [1, 2].map((n) => ({
      instanceId: uuid(n),
      swampVersion: HUB_VERSION,
      firstSeen: "2026-11-26T10:00:00.000Z",
    })),
    live: {
      lastSeenAt: "2026-11-26T12:00:00.000Z",
      instances: [
        // the running process
        {
          instanceId: uuid(2),
          lastSeenAt: "2026-11-26T12:00:00.000Z",
          runtime: null,
        },
        // the one before the restart, still in the record for a day
        {
          instanceId: uuid(1),
          lastSeenAt: "2026-11-26T11:00:00.000Z",
          runtime: null,
        },
      ],
    },
  });

  test("a restarted serve counts one live instance; the old one, an hour quiet, is offline", () => {
    expect(instanceCounts(restarted, NOW)).toEqual({
      live: 1,
      stale: 0,
      offline: 1,
      known: true,
    });
    const row = toRow(restarted, HUB_VERSION, NOW);
    expect(row.instanceCount).toBe(1);
    expect(row.staleInstances).toBe(1);
  });

  test("an offline serve has no live instance", () => {
    const later = NOW + 60 * 60_000;
    expect(instanceCounts(restarted, later).live).toBe(0);
  });

  test("without a live view every recorded instance counts", () => {
    expect(instanceCounts(olderHubMember("old"), NOW)).toEqual({
      live: 1,
      stale: 0,
      offline: 0,
      known: false,
    });
  });

  test("a hub's live instances count though its record has none (F15)", () => {
    const hub = member("hub", { role: "hub", instances: [] });
    expect(instanceCounts(hub, NOW).live).toBe(1);
  });
});

describe("an instance's own state", () => {
  const at = "2026-11-26T12:00:00.000Z";
  const t = Date.parse(at);
  test("online, then stale, then offline, by the hub's thresholds", () => {
    expect(instanceState(at, t + STALE_AFTER_MS - 1)).toBe("online");
    expect(instanceState(at, t + STALE_AFTER_MS)).toBe("stale");
    expect(instanceState(at, t + OFFLINE_AFTER_MS - 1)).toBe("stale");
    expect(instanceState(at, t + OFFLINE_AFTER_MS)).toBe("offline");
    expect(instanceState(undefined, t)).toBe("unknown");
  });
});

describe("the hub's clock", () => {
  const at = Date.parse("2026-11-26T12:00:00.000Z"); // the fixtures' last-seen
  const fleet = [member("hq", { role: "hub" }), member("a")];
  // polls land at any point in the hub's 30 s beat
  const read = (skew: number) =>
    [20_000, 4_000, 28_000, 11_000].reduce<readonly number[]>(
      (kept, sinceBeat) => nextClockGaps(kept, fleet, at + sinceBeat + skew),
      [],
    );

  test("at any skew the offset lands within a beat and never jumps about", () => {
    for (
      const skew of [-120_000, -20_000, 0, 15_000, 30_000, 45_000, 120_000]
    ) {
      const off = clockOffset(read(skew));
      expect(Math.abs(off + skew)).toBeLessThanOrEqual(4_000);
      const next = clockOffset(
        nextClockGaps(read(skew), fleet, at + 29_000 + skew),
      );
      expect(next).toBe(off);
    }
  });
  test("a fast viewer still counts live instances", () => {
    const viewer = at + 120_000;
    const now = viewer + clockOffset(nextClockGaps([], fleet, viewer));
    expect(instanceCounts(fleet[1], now).live).toBe(1);
  });
  test("with no online hub to read, nothing is guessed", () => {
    expect(clockOffset(nextClockGaps([], [member("a")], at + 999_000))).toBe(0);
    const stale = member("h", { role: "hub", status: "stale" });
    expect(nextClockGaps([], [stale], at + 999_000)).toEqual([]);
  });
});

test("worker counts a member made up cannot break the map's squares", () => {
  const split = (total: number, current: number) =>
    workerSplit(member("w", {
      fingerprint: fingerprint({
        workers: {
          total,
          byVersion: { [HUB_VERSION]: current },
          byLabelKey: {},
        },
      }),
    }));
  for (const n of [5e9, 1.5, -3, NaN, Infinity]) {
    for (const s of [split(n, 0), split(3, n), split(n, n)]) {
      for (const count of [s.current, s.older]) {
        expect(Number.isInteger(count) && count >= 0).toBe(true);
        // what the card allocates
        expect(() => Array(Math.min(count, 24))).not.toThrow();
      }
    }
  }
  expect(split(5, 3)).toEqual({ current: 3, older: 2 });
});
