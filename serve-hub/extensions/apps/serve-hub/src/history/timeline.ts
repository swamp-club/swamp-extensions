// A member's history from the data versions of its swamp/serve-member record.
// The record changes only when something hashed changes (fingerprint, the
// instance pool, status); an unchanged check-in leaves it alone, so each
// version is a real change.

import type { FederationMember } from "@swamp-club/app-sdk";

/** The record as stored: a member without the hub's live view. */
export type MemberRecord = Omit<FederationMember, "live">;

export interface RecordVersion {
  readonly version: number;
  readonly createdAt: string;
  /** null when the version's content could not be read or parsed. */
  readonly record: MemberRecord | null;
}

export interface HistoryChange {
  readonly field: string;
  readonly summary: string;
}

export interface HistoryEntry {
  readonly version: number;
  readonly at: string;
  /** "oldest-shown" when older versions exist that were not read. */
  readonly kind: "joined" | "oldest-shown" | "changed" | "unreadable";
  readonly changes: readonly HistoryChange[];
  /** The status this version moved to, when it moved one (or the first status). */
  readonly status?: FederationMember["status"];
}

const shortId = (id: string) => id.slice(0, 8);

/**
 * Runtime facts in the fingerprint. They never create a version; they are
 * only copied in when something else changes, so listing them would read as
 * if they caused it (a restart's startedAt beside a settings change). A
 * restart already shows as an instance joining the pool.
 */
const RUNTIME_FIELDS = new Set(["team", "startedAt", "ready"]);

function scalar(value: unknown): string {
  if (value === null || value === undefined) return "none";
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (typeof value === "boolean") return value ? "yes" : "no";
  return JSON.stringify(value);
}

function isMemberRecord(value: unknown): value is MemberRecord {
  if (value === null || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === "string" && typeof v.status === "string" &&
    v.fingerprint !== null && typeof v.fingerprint === "object" &&
    Array.isArray(v.instances) &&
    v.instances.every((i) =>
      typeof (i as { instanceId?: unknown } | null)?.instanceId === "string"
    );
}

/** Parses a data.get reply's content, or null when it is not a member record. */
export function parseRecord(
  content: string | undefined,
  encoding: "utf-8" | "base64" | undefined,
): MemberRecord | null {
  if (content === undefined) return null;
  try {
    const text = encoding === "base64"
      ? new TextDecoder().decode(
        Uint8Array.from(atob(content), (c) => c.charCodeAt(0)),
      )
      : content;
    const parsed: unknown = JSON.parse(text);
    return isMemberRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** What changed from one record version to the next. */
export function diffRecords(
  before: MemberRecord,
  after: MemberRecord,
): HistoryChange[] {
  const changes: HistoryChange[] = [];
  if (before.status !== after.status) {
    changes.push({
      field: "status",
      summary: `status ${before.status} → ${after.status}`,
    });
  }
  if (before.role !== after.role) {
    changes.push({
      field: "role",
      summary: `role ${before.role} → ${after.role}`,
    });
  }
  if (before.removedAt !== after.removedAt) {
    changes.push(
      after.removedAt !== undefined
        ? { field: "removedAt", summary: "removed from the hub" }
        : { field: "removedAt", summary: "restored to the hub" },
    );
  }

  const fpBefore = before.fingerprint as unknown as Record<string, unknown>;
  const fpAfter = after.fingerprint as unknown as Record<string, unknown>;
  const keys = [...new Set([...Object.keys(fpBefore), ...Object.keys(fpAfter)])]
    .filter((key) => !RUNTIME_FIELDS.has(key))
    .sort();
  for (const key of keys) {
    const a = fpBefore[key];
    const b = fpAfter[key];
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    if (key === "settingsHash") {
      changes.push({
        field: "fingerprint.settingsHash",
        summary: `settings hash ${scalar(a).slice(0, 12)} → ${
          scalar(b).slice(0, 12)
        }`,
      });
    } else if (typeof a === "object" || typeof b === "object") {
      changes.push({
        field: `fingerprint.${key}`,
        summary: `fingerprint ${key} changed`,
      });
    } else {
      changes.push({
        field: `fingerprint.${key}`,
        summary: `${key} ${scalar(a)} → ${scalar(b)}`,
      });
    }
  }

  const idsBefore = new Set(before.instances.map((i) => i.instanceId));
  const idsAfter = new Set(after.instances.map((i) => i.instanceId));
  const added = [...idsAfter].filter((id) => !idsBefore.has(id));
  const gone = [...idsBefore].filter((id) => !idsAfter.has(id));
  if (added.length > 0) {
    changes.push({
      field: "instances",
      summary: `instance ${added.map(shortId).join(", ")} joined the pool`,
    });
  }
  if (gone.length > 0) {
    changes.push({
      field: "instances",
      summary: `instance ${gone.map(shortId).join(", ")} left the pool`,
    });
  }
  return changes;
}

/** Newest first: each entry says what changed from the version before it. */
export function buildTimeline(
  versions: readonly RecordVersion[],
  options: { hasOlder?: boolean } = {},
): HistoryEntry[] {
  const ordered = [...versions].sort((a, b) => a.version - b.version);
  const entries: HistoryEntry[] = [];
  let previous: MemberRecord | null = null;
  ordered.forEach((v, index) => {
    if (v.record === null) {
      entries.push({
        version: v.version,
        at: v.createdAt,
        kind: "unreadable",
        changes: [],
      });
      return;
    }
    if (index === 0 || previous === null) {
      entries.push({
        version: v.version,
        at: v.createdAt,
        kind: index === 0
          ? (options.hasOlder ? "oldest-shown" : "joined")
          : "changed",
        changes: index !== 0
          ? [{ field: "record", summary: "record readable again" }]
          : options.hasOlder
          ? [{ field: "record", summary: "oldest version shown" }]
          : [{
            field: "joined",
            summary: v.record.role === "hub"
              ? "registered as the hub"
              : `joined as ${v.record.role}`,
          }],
        // the first readable version sets the colour an outage reads from
        status: v.record.status,
      });
    } else {
      const changes = diffRecords(previous, v.record);
      const moved = previous.status !== v.record.status;
      entries.push({
        status: moved ? v.record.status : undefined,
        version: v.version,
        at: v.createdAt,
        kind: "changed",
        changes: changes.length > 0 ? changes : [{
          field: "record",
          summary: "record rewritten, no field changed",
        }],
      });
    }
    previous = v.record;
  });
  return entries.reverse();
}
