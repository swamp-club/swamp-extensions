// The member list as the table and map show it. Status comes from the hub's
// record (the sweeper derives it); last seen and runtime facts come from the
// live view, which a hub before Unit 4.1 does not send.

import type {
  FederationMember,
  FederationMemberLiveView,
  FederationMemberRuntime,
} from "@swamp-club/app-sdk";

export type MemberStatus = FederationMember["status"];

/**
 * An instance is live while its last check-in is younger than this: three
 * check-in intervals, as the hub's own sweeper decides (STALE_AFTER_MS).
 */
export const STALE_AFTER_MS = 3 * 30_000;
/** Past this without a check-in, an instance is offline (OFFLINE_AFTER_MS). */
export const OFFLINE_AFTER_MS = 10 * 60_000;

/** One instance's own state, by the same thresholds the hub uses for members. */
export type InstanceState = "online" | "stale" | "offline" | "unknown";

export function instanceState(
  lastSeenAt: string | undefined,
  now: number,
): InstanceState {
  if (lastSeenAt === undefined) return "unknown";
  const age = now - Date.parse(lastSeenAt);
  if (Number.isNaN(age)) return "unknown";
  if (age < STALE_AFTER_MS) return "online";
  return age < OFFLINE_AFTER_MS ? "stale" : "offline";
}

/** What the CLI prints for a fact the hub did not send. */
export const NOT_REPORTED = "not reported";

const STATUS_ORDER: Record<MemberStatus, number> = {
  online: 0,
  stale: 1,
  offline: 2,
  removed: 3,
};

/** The live view, or null from a hub that predates it (the type says it is always there). */
export function liveOf(
  member: FederationMember,
): FederationMemberLiveView | null {
  const live = (member as Partial<FederationMember>).live;
  return live !== null && typeof live === "object" ? live : null;
}

/** The freshest instance's runtime facts, or null when none were reported. */
export function runtimeOf(
  member: FederationMember,
): FederationMemberRuntime | null {
  // the hub sends freshest first, but the order is not relied on
  let freshest: FederationMemberLiveView["instances"][number] | null = null;
  for (const instance of liveOf(member)?.instances ?? []) {
    if (freshest === null || instance.lastSeenAt > freshest.lastSeenAt) {
      freshest = instance;
    }
  }
  return freshest?.runtime ?? null;
}

export function teamLabel(team: FederationMemberRuntime["team"]): string {
  if (team === null) return NOT_REPORTED;
  if (team.role === "single") return "single node";
  return `${team.role} · ${team.nodes}-node team`;
}

/**
 * How many of a member's instances are live and how many are stale. A
 * restart leaves the old instance in the record for up to a day, so the
 * record's count would show one serve as two. Counted over the record's
 * instances and the live view's together: a hub's own record lists none
 * (F15) while its live view does. Without a live view (a hub before 4.1)
 * nothing can be told apart, so every recorded instance counts.
 */
export function instanceCounts(
  member: FederationMember,
  now: number,
): { live: number; stale: number; offline: number; known: boolean } {
  const live = liveOf(member);
  if (live === null) {
    return {
      live: member.instances.length,
      stale: 0,
      offline: 0,
      known: false,
    };
  }
  const seen = new Map(live.instances.map((i) => [i.instanceId, i]));
  const ids = new Set([
    ...member.instances.map((i) => i.instanceId),
    ...seen.keys(),
  ]);
  let fresh = 0;
  let gone = 0;
  for (const id of ids) {
    const state = instanceState(seen.get(id)?.lastSeenAt, now);
    if (state === "online") fresh++;
    // never seen at all counts as offline: it has not checked in
    else if (state !== "stale") gone++;
  }
  return {
    live: fresh,
    stale: ids.size - fresh - gone,
    offline: gone,
    known: true,
  };
}

export interface MemberRow {
  readonly name: string;
  readonly status: MemberStatus;
  readonly role: FederationMember["role"];
  readonly swampVersion: string;
  readonly deploymentMode: string;
  readonly authMode: string;
  readonly tls: boolean;
  readonly remoteOnly: boolean;
  /** The team role and node count from the live view; not reported without one. */
  readonly team: string;
  /** Live instances only: checked in within the stale threshold. */
  readonly instanceCount: number;
  /** Instances still in the record but past the stale threshold. */
  readonly staleInstances: number;
  /** null when the hub reported no check-in, or sent no live view. */
  readonly lastSeenAt: string | null;
  readonly liveReported: boolean;
  /** null when the hub's own version is unknown. */
  readonly onHubVersion: boolean | null;
}

export function toRow(
  member: FederationMember,
  hubVersion: string | null,
  now: number = Date.now(),
): MemberRow {
  const counts = instanceCounts(member, now);
  const live = liveOf(member);
  const fp = member.fingerprint;
  // live only: the record's copy of a runtime fact is stale by design
  const team = runtimeOf(member)?.team ?? null;
  return {
    name: member.name,
    status: member.status,
    role: member.role,
    swampVersion: fp.swampVersion,
    deploymentMode: fp.deploymentMode,
    authMode: fp.authMode,
    tls: fp.tls,
    remoteOnly: fp.remoteOnly,
    team: teamLabel(team),
    instanceCount: counts.live,
    staleInstances: counts.stale + counts.offline,
    lastSeenAt: live?.lastSeenAt ?? null,
    liveReported: live !== null,
    onHubVersion: hubVersion === null ? null : fp.swampVersion === hubVersion,
  };
}

/** Online first, then stale, offline and removed; by name within each. */
export function toRows(
  members: readonly FederationMember[],
  hubVersion: string | null,
  now: number = Date.now(),
): MemberRow[] {
  return members.map((m) => toRow(m, hubVersion, now)).sort((a, b) =>
    STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
    a.name.localeCompare(b.name)
  );
}

export function countByStatus(
  rows: readonly MemberRow[],
): Record<MemberStatus, number> {
  const counts: Record<MemberStatus, number> = {
    online: 0,
    stale: 0,
    offline: 0,
    removed: 0,
  };
  for (const row of rows) counts[row.status]++;
  return counts;
}

/** "any" matches everything; the kit's Select refuses an empty value. */
export const ANY = "__any";

export interface FleetFilter {
  readonly text: string;
  readonly status: MemberStatus | typeof ANY;
  readonly deploymentMode: string;
  readonly authMode: string;
  readonly tls: "on" | "off" | typeof ANY;
  readonly remoteOnly: "yes" | "no" | typeof ANY;
  /** Only members whose swamp version differs from the hub's. */
  readonly offHubVersion: boolean;
}

export const NO_FILTER: FleetFilter = {
  text: "",
  status: ANY,
  deploymentMode: ANY,
  authMode: ANY,
  tls: ANY,
  remoteOnly: ANY,
  offHubVersion: false,
};

export function matches(row: MemberRow, filter: FleetFilter): boolean {
  const text = filter.text.trim().toLowerCase();
  if (text !== "" && !row.name.toLowerCase().includes(text)) return false;
  if (filter.status !== ANY && row.status !== filter.status) return false;
  if (
    filter.deploymentMode !== ANY &&
    row.deploymentMode !== filter.deploymentMode
  ) return false;
  if (filter.authMode !== ANY && row.authMode !== filter.authMode) {
    return false;
  }
  if (filter.tls !== ANY && row.tls !== (filter.tls === "on")) return false;
  if (
    filter.remoteOnly !== ANY &&
    row.remoteOnly !== (filter.remoteOnly === "yes")
  ) return false;
  // an unknown hub version cannot show a member as behind it
  // and with nothing to compare against, the filter does not apply
  if (filter.offHubVersion && row.onHubVersion === true) return false;
  return true;
}

export function applyFilter(
  rows: readonly MemberRow[],
  filter: FleetFilter,
): MemberRow[] {
  return rows.filter((row) => matches(row, filter));
}

/** The values a filter can pick from, as the fleet has them. */
export function filterChoices(rows: readonly MemberRow[]): {
  deploymentModes: string[];
  authModes: string[];
} {
  const distinct = (pick: (row: MemberRow) => string) =>
    [...new Set(rows.map(pick))].sort();
  return {
    deploymentModes: distinct((r) => r.deploymentMode),
    authModes: distinct((r) => r.authMode),
  };
}

/** Workers by whether they run their serve's own swamp version, as fingerprinted. */
export function workerSplit(member: FederationMember): {
  current: number;
  older: number;
} {
  const { byVersion, total } = member.fingerprint.workers;
  // the counts are the member's own claim: anything not a count is none
  const whole = (n: number) =>
    Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  const current = whole(byVersion[member.fingerprint.swampVersion] ?? 0);
  return { current, older: whole(whole(total) - current) };
}

/** The hub's own record, when the hub lists itself; never a member card. */
export function splitHub(members: readonly FederationMember[]): {
  hub: FederationMember | null;
  members: FederationMember[];
} {
  const hub = members.find((m) => m.role === "hub") ?? null;
  return { hub, members: members.filter((m) => m !== hub) };
}

/** Each member's last check-in, by name, to compare one poll with the next. */
export function lastSeenByName(
  members: readonly FederationMember[],
): Map<string, string | null> {
  return new Map(members.map((m) => [m.name, liveOf(m)?.lastSeenAt ?? null]));
}

/** Members whose check-in moved forward since `before`; a first sighting is not a check-in. */
export function checkedInSince(
  before: ReadonlyMap<string, string | null>,
  members: readonly FederationMember[],
): string[] {
  return members.flatMap((m) => {
    const now = liveOf(m)?.lastSeenAt ?? null;
    const was = before.get(m.name);
    if (now === null || was === undefined) return [];
    return was === null || now > was ? [m.name] : [];
  });
}

/** Stale, offline or removed, or not on the hub's version: worth a look. */
export function needsAttention(
  member: FederationMember,
  hubVersion: string | null,
): boolean {
  if (member.status !== "online") return true;
  return hubVersion !== null && member.fingerprint.swampVersion !== hubVersion;
}

/**
 * The hub's own row. It is the reference every member is compared against,
 * not a member, so it is always on its version.
 */
export function hubRow(
  hub: FederationMember,
  hubVersion: string | null,
  now: number = Date.now(),
): MemberRow {
  return { ...toRow(hub, hubVersion, now), onHubVersion: true };
}

/** What the table shows: the hub pinned apart, and members filtered and counted alone. */
export interface TableRows {
  /** The hub, shown above the members under any filter; null when it does not list itself. */
  readonly hub: MemberRow | null;
  /** Members that pass the filter, in table order. */
  readonly shown: MemberRow[];
  /** Every member, unfiltered: the denominator of "N of M members". */
  readonly members: MemberRow[];
}

export function tableRows(
  all: readonly FederationMember[],
  hubVersion: string | null,
  filter: FleetFilter,
  now: number = Date.now(),
): TableRows {
  const split = splitHub(all);
  const members = toRows(split.members, hubVersion, now);
  return {
    hub: split.hub === null ? null : hubRow(split.hub, hubVersion, now),
    shown: applyFilter(members, filter),
    members,
  };
}

/** Readings of the hub's clock kept: a few minutes of polls. */
const CLOCK_GAPS_KEPT = 8;

/**
 * Adds one reading of how far the hub's clock is from this browser's: the
 * hub's own last-seen against when the list arrived. Each reads low by the
 * time since the hub's last beat. A hub that is not online, or does not list
 * itself, gives none.
 */
export function nextClockGaps(
  kept: readonly number[],
  members: readonly FederationMember[],
  fetchedAt: number,
): readonly number[] {
  const { hub } = splitHub(members);
  const seen = hub?.status === "online" ? liveOf(hub)?.lastSeenAt : null;
  const gap = seen ? Date.parse(seen) - fetchedAt : NaN;
  return Number.isNaN(gap) ? kept : [...kept, gap].slice(-CLOCK_GAPS_KEPT);
}

/**
 * The offset to add to this browser's clock: the largest recent gap, the one
 * read soonest after a beat. It is applied whole at any size, so there is no
 * threshold for ages to jump across, and settles within a beat or two.
 */
export function clockOffset(gaps: readonly number[]): number {
  return gaps.length === 0 ? 0 : Math.max(...gaps);
}
