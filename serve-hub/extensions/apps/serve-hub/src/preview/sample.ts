// A sample fleet for the dev preview: every status, older versions, several
// instances, and a history per member. Values are invented; shapes are the
// hub's.

import type { FederationMember } from "@swamp-club/app-sdk";
import {
  fingerprint,
  HUB_VERSION,
  member,
  OLD_VERSION,
  profile,
  uuid,
} from "../fixtures.ts";

const minutesAgo = (n: number) =>
  new Date(Date.now() - n * 60_000).toISOString();

function live(
  seen: number,
  ids: number[],
  team: { role: "leader" | "follower" | "peer" | "single"; nodes: number },
) {
  return {
    lastSeenAt: minutesAgo(seen),
    instances: ids.map((id, i) => ({
      instanceId: uuid(id),
      lastSeenAt: minutesAgo(seen + i),
      runtime: { team, startedAt: minutesAgo(600), ready: true },
    })),
  };
}

function instances(ids: number[], version = HUB_VERSION) {
  return ids.map((id) => ({
    instanceId: uuid(id),
    swampVersion: version,
    firstSeen: minutesAgo(3000),
  }));
}

function workers(current: number, older = 0) {
  const byVersion: Record<string, number> = { [HUB_VERSION]: current };
  if (older > 0) byVersion[OLD_VERSION] = older;
  return {
    total: current + older,
    byVersion,
    byLabelKey: { pool: current + older },
  };
}

export const SAMPLE_FLEET: FederationMember[] = [
  // the hub lists its own record, as a real hub does; its record has no
  // instances (F15), only its live view does
  member("demo-hub", {
    role: "hub",
    fingerprint: fingerprint({ federationRole: "hub" }),
    instances: [],
    live: live(0.05, [90], { role: "single", nodes: 1 }),
  }),
  member("sandbox", {
    fingerprint: fingerprint({
      ...profile("local"),
      authMode: "none",
      tls: false,
      workers: workers(1),
      team: { role: "single", nodes: 1 },
    }),
    instances: instances([11]),
    live: live(0.2, [11], { role: "single", nodes: 1 }),
  }),
  // restarted: the process before the restart stays in the record for a
  // day, stale, beside the one running now
  member("edge-eu", {
    fingerprint: fingerprint({ workers: workers(3, 2) }),
    instances: instances([20, 21]),
    live: {
      lastSeenAt: minutesAgo(0.4),
      instances: [
        {
          instanceId: uuid(21),
          lastSeenAt: minutesAgo(0.4),
          runtime: {
            team: { role: "single", nodes: 1 },
            startedAt: minutesAgo(30),
            ready: true,
          },
        },
        {
          instanceId: uuid(20),
          lastSeenAt: minutesAgo(31),
          runtime: {
            team: { role: "single", nodes: 1 },
            startedAt: minutesAgo(900),
            ready: true,
          },
        },
      ],
    },
  }),
  member("payments-staging", {
    status: "stale",
    fingerprint: fingerprint({ workers: workers(0) }),
    instances: instances([31]),
    live: live(2, [31], { role: "single", nodes: 1 }),
  }),
  member("payments-prod", {
    fingerprint: fingerprint({
      remoteOnly: true,
      authMode: "oauth",
      workers: workers(4, 2),
    }),
    instances: instances([41, 42, 43]),
    live: live(0.1, [41, 42, 43], { role: "leader", nodes: 3 }),
  }),
  member("data-eng", {
    status: "offline",
    fingerprint: fingerprint({
      swampVersion: OLD_VERSION,
      ...profile("limited"),
      workers: { total: 4, byVersion: { [OLD_VERSION]: 4 }, byLabelKey: {} },
    }),
    instances: instances([51], OLD_VERSION),
    live: live(45, [51], { role: "single", nodes: 1 }),
  }),
];

/** Three versions per member: joined, a settings change, today's status. */
export function sampleVersions(
  name: string,
  fleet: readonly FederationMember[] = SAMPLE_FLEET,
) {
  const current = fleet.find((m) => m.name === name);
  if (!current) return [];
  const { live: _live, ...record } = current;
  const joined = { ...record, status: "online" as const };
  const changed = {
    ...joined,
    fingerprint: { ...joined.fingerprint, settingsHash: "c".repeat(64) },
  };
  return [joined, changed, record].map((content, i) => ({
    version: i + 1,
    createdAt: minutesAgo(3000 - i * 900),
    content,
  }));
}

const TEAMS = ["payments", "data", "edge", "ml", "search", "billing", "infra"];
const PLACES = ["eu", "us", "ap", "sa"];

/** A large invented fleet for trying the map at scale: ?members=60. */
export function bigFleet(n: number): FederationMember[] {
  return Array.from({ length: n }, (_, i) => {
    const name = `${TEAMS[i % TEAMS.length]}-${
      PLACES[Math.floor(i / TEAMS.length) % PLACES.length]
    }-${Math.floor(i / (TEAMS.length * PLACES.length)) + 1}`;
    const roll = (i * 37) % 100;
    const status = roll < 82 ? "online" : roll < 92 ? "stale" : "offline";
    const behind = (i * 13) % 100 < 15;
    const current = (i * 7) % 6;
    const older = behind ? 0 : (i * 11) % 3 === 0 ? 1 : 0;
    const version = behind ? OLD_VERSION : HUB_VERSION;
    const byVersion: Record<string, number> = {};
    if (current > 0) byVersion[version] = current;
    if (older > 0) byVersion[OLD_VERSION] = older;
    return member(name, {
      memberId: uuid(1000 + i),
      status,
      fingerprint: fingerprint({
        swampVersion: version,
        // a spread of real setups: local, durable and durable (limited)
        ...profile(i % 9 === 0 ? "local" : i % 7 === 0 ? "limited" : "durable"),
        remoteOnly: i % 11 === 0,
        workers: { total: current + older, byVersion, byLabelKey: {} },
      }),
      instances: instances([2000 + i], version),
      live: live(
        status === "online" ? (i % 5) * 0.1 : status === "stale" ? 2 : 40,
        [2000 + i],
        { role: "single", nodes: 1 },
      ),
    });
  });
}
