// Every request the app sends, in one place: reads only.

import type {
  DataGetReply,
  DataVersionsReply,
  FederationMember,
  FederationMemberGetReply,
  FederationMemberListReply,
  ServerVersionReply,
} from "@swamp-club/app-sdk";
import {
  buildTimeline,
  type HistoryEntry,
  parseRecord,
  type RecordVersion,
} from "../history/timeline.ts";

/** A member's record is the swamp/serve-member behavior named after it. */
export const MEMBER_DATA_NAME = "member-main";
export const MEMBER_TYPE = "swamp/serve-member";
/** History reads at most this many of the newest versions. */
export const HISTORY_LIMIT = 50;
/** And this many at a time. */
const HISTORY_BATCH = 8;

/** The one method the app needs from SwampClient; tests pass a connected one. */
export interface Requester {
  request<T>(type: string, payload?: Record<string, unknown>): Promise<T>;
}

export interface Fleet {
  readonly members: FederationMember[];
  /** The hub's own swamp version, or null when it did not say. */
  readonly hubVersion: string | null;
  /** When the answer arrived, by this browser's clock. */
  readonly fetchedAt: number;
  /** What to add to this browser's clock to read the hub's. */
  readonly clockOffset: number;
}

export async function loadFleet(
  client: Requester,
  lastHubVersion: string | null = null,
): Promise<Fleet> {
  const [list, version] = await Promise.all([
    client.request<FederationMemberListReply>("federation.member.list"),
    // always allowed; a failure only hides the version filter's answer
    client.request<ServerVersionReply>("server.version").catch(() => null),
  ]);
  return {
    members: list.members,
    hubVersion: version?.version ?? lastHubVersion,
    fetchedAt: Date.now(),
    clockOffset: 0,
  };
}

export async function loadMember(
  client: Requester,
  name: string,
): Promise<FederationMember> {
  const reply = await client.request<FederationMemberGetReply>(
    "federation.member.get",
    { name },
  );
  return reply.member;
}

export interface History {
  readonly entries: HistoryEntry[];
  /** Versions older than the newest HISTORY_LIMIT were not read. */
  readonly truncated: boolean;
}

/** A missing version is kept as unreadable; any other failure is the caller's to show. */
async function readVersion(
  client: Requester,
  name: string,
  v: { version: number; createdAt: string },
): Promise<RecordVersion> {
  try {
    const got = await client.request<DataGetReply>("data.get", {
      modelIdOrName: name,
      dataName: MEMBER_DATA_NAME,
      version: v.version,
    });
    return {
      version: v.version,
      createdAt: v.createdAt,
      record: parseRecord(got.data.content, got.data.contentEncoding),
    };
  } catch (error) {
    if ((error as { code?: unknown }).code !== "not_found") throw error;
    return { version: v.version, createdAt: v.createdAt, record: null };
  }
}

export async function loadHistory(
  client: Requester,
  name: string,
): Promise<History> {
  const reply = await client.request<DataVersionsReply>("data.versions", {
    modelIdOrName: name,
    dataName: MEMBER_DATA_NAME,
  });
  const newest = [...reply.data.versions]
    .sort((a, b) => b.version - a.version)
    .slice(0, HISTORY_LIMIT);
  const records: RecordVersion[] = [];
  for (let i = 0; i < newest.length; i += HISTORY_BATCH) {
    records.push(
      ...await Promise.all(
        newest.slice(i, i + HISTORY_BATCH).map((v) =>
          readVersion(client, name, v)
        ),
      ),
    );
  }
  const truncated = reply.data.versions.length > newest.length;
  // versions may also have been garbage-collected: only v1 is the join
  const oldest = newest.at(-1)?.version ?? 1;
  return {
    entries: buildTimeline(records, { hasOlder: truncated || oldest > 1 }),
    truncated,
  };
}
