// Every request the app sends, in one place: reads only. The member list comes
// from federation:read; shares are swamp/serve-share data under data:read.

import type {
  DataQueryReply,
  FederationMember,
  FederationMemberListReply,
} from "@swamp-club/app-sdk";
import { type ParsedSbom, parseSbom } from "../sbom/model.ts";

export const SHARE_NAME = "@swamp/instance-sbom/sbom";
export const SHARE_TYPE = "swamp/serve-share";
export const SHARE_PREDICATE =
  `modelType == "${SHARE_TYPE}" && tags.share == "${SHARE_NAME}"`;
/** tags only: documents are read one at a time, and only when their digest is new */
export const SHARE_SELECT =
  `{"modelId": modelId, "modelName": modelName, "name": name, "createdAt": createdAt, "tags": tags}`;
export const SHARE_LIMIT = 1000;
const FETCH_BATCH = 8;

export interface Requester {
  request<T>(type: string, payload?: Record<string, unknown>): Promise<T>;
}

/** one stored share, as its tags describe it */
export interface ShareRef {
  readonly modelId: string;
  readonly memberName: string;
  readonly dataName: string;
  readonly instanceId: string;
  readonly memberId: string;
  readonly digest: string;
  readonly withdrawn: boolean;
  readonly createdAt: string | null;
}

/** a share's stored content: the hub's envelope around the member's document */
export interface ShareRecord {
  readonly memberName: string;
  readonly memberId: string;
  readonly instanceId: string;
  readonly digest: string;
  readonly receivedAt: string | null;
  readonly withdrawn: boolean;
  readonly document: unknown;
}

export type InstanceState =
  | "sharing"
  | "withdrawn"
  | "not-sharing"
  | "unreadable";

export interface InstanceRow {
  readonly key: string;
  readonly memberName: string;
  readonly memberId: string;
  readonly memberStatus: string | null;
  readonly instanceId: string | null;
  readonly lastSeenAt: string | null;
  readonly state: InstanceState;
  readonly receivedAt: string | null;
  readonly digest: string | null;
  readonly document: unknown;
  readonly sbom: ParsedSbom | null;
  readonly problem: string | null;
  /** a share whose instance has not checked in within core's offline threshold */
  readonly stale: boolean;
}

export interface Fleet {
  readonly rows: readonly InstanceRow[];
  readonly fetchedAt: number;
  /** the query hit its limit, so some shares were not listed */
  readonly limited: boolean;
}

type Json = Record<string, unknown>;

function isRecord(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

/** a select query answers in `projected`; an older serve may answer in results */
export function shareRows(reply: DataQueryReply): Json[] {
  const projected = reply.data.projected;
  if (projected?.shape === "map") return projected.rows.filter(isRecord);
  if (projected?.shape === "scalar") return projected.values.filter(isRecord);
  return ((reply.data.results ?? []) as unknown[]).filter(isRecord);
}

export function readShareRef(row: Json): ShareRef | null {
  const tags = isRecord(row.tags) ? row.tags : {};
  const modelId = str(row.modelId);
  const dataName = str(row.name);
  const instanceId = str(tags.instanceId);
  if (modelId === null || dataName === null || instanceId === null) {
    return null;
  }
  return {
    modelId,
    memberName: str(row.modelName) ?? str(tags.modelName) ?? "",
    dataName,
    instanceId,
    memberId: str(tags.memberId) ?? "",
    digest: str(tags.digest) ?? "",
    withdrawn: tags.withdrawn === "true",
    createdAt: str(row.createdAt),
  };
}

/** the stored content: a query answers it parsed; a string is parsed here */
export function readShareRecord(content: unknown): ShareRecord {
  if (content === undefined || content === null) {
    throw new Error("the share has no content");
  }
  const parsed: unknown = typeof content === "string"
    ? JSON.parse(content)
    : content;
  if (!isRecord(parsed)) throw new Error("the share is not a JSON object");
  return {
    memberName: str(parsed.memberName) ?? "",
    memberId: str(parsed.memberId) ?? "",
    instanceId: str(parsed.instanceId) ?? "",
    digest: str(parsed.digest) ?? "",
    receivedAt: str(parsed.receivedAt),
    withdrawn: parsed.withdrawn === true,
    document: parsed.document,
  };
}

export async function listShares(
  client: Requester,
): Promise<{ refs: ShareRef[]; limited: boolean }> {
  const reply = await client.request<DataQueryReply>("data.query", {
    predicate: SHARE_PREDICATE,
    select: SHARE_SELECT,
    limit: SHARE_LIMIT,
  });
  const refs = shareRows(reply)
    .map(readShareRef)
    .filter((r): r is ShareRef => r !== null);
  return { refs, limited: reply.data.limited === true };
}

/** ids and data names the hub writes; anything else is never put in a predicate */
const SAFE_IDENT = /^[A-Za-z0-9._-]+$/;

/**
 * one share's content by query: a share's behavior is named after its member,
 * as the member's own record is, so data.get by name finds the wrong one
 */
export function shareContentPredicate(ref: ShareRef): string {
  if (!SAFE_IDENT.test(ref.modelId) || !SAFE_IDENT.test(ref.dataName)) {
    throw new Error("the share is not named as the hub names shares");
  }
  return `modelType == "${SHARE_TYPE}" && modelId == "${ref.modelId}" && name == "${ref.dataName}"`;
}

export async function readShare(
  client: Requester,
  ref: ShareRef,
): Promise<ShareRecord> {
  const reply = await client.request<DataQueryReply>("data.query", {
    predicate: shareContentPredicate(ref),
    select: "content",
    limit: 1,
  });
  const projected = reply.data.projected;
  // an object content answers as a map row, a string as a scalar
  const content = projected?.shape === "map"
    ? projected.rows[0]
    : projected?.shape === "scalar"
    ? projected.values[0]
    : (reply.data.results ?? [])[0]?.content;
  if (content === undefined) throw new Error("the share is no longer stored");
  return readShareRecord(content);
}

/** documents by data name and digest: an unchanged share is never read twice */
export class ShareCache {
  readonly #records = new Map<string, ShareRecord>();

  static key(ref: ShareRef): string {
    return `${ref.dataName}#${ref.digest}`;
  }

  get(ref: ShareRef): ShareRecord | undefined {
    return this.#records.get(ShareCache.key(ref));
  }

  /** keeps only the keys still listed */
  retain(refs: readonly ShareRef[], fresh: Map<string, ShareRecord>): void {
    const keep = new Set(refs.map(ShareCache.key));
    for (const key of [...this.#records.keys()]) {
      if (!keep.has(key)) this.#records.delete(key);
    }
    for (const [key, record] of fresh) this.#records.set(key, record);
  }
}

interface Read {
  record: ShareRecord | null;
  problem: string | null;
}

async function readAll(
  client: Requester,
  refs: readonly ShareRef[],
  cache: ShareCache,
): Promise<Map<string, Read>> {
  const out = new Map<string, Read>();
  const fresh = new Map<string, ShareRecord>();
  const wanted = refs.filter((r) => !r.withdrawn);
  const missing = wanted.filter((r) => cache.get(r) === undefined);
  for (const r of wanted) {
    const hit = cache.get(r);
    if (hit) out.set(ShareCache.key(r), { record: hit, problem: null });
  }
  for (let i = 0; i < missing.length; i += FETCH_BATCH) {
    await Promise.all(
      missing.slice(i, i + FETCH_BATCH).map(async (ref) => {
        try {
          const record = await readShare(client, ref);
          fresh.set(ShareCache.key(ref), record);
          out.set(ShareCache.key(ref), { record, problem: null });
        } catch (error) {
          out.set(ShareCache.key(ref), {
            record: null,
            problem: error instanceof Error ? error.message : String(error),
          });
        }
      }),
    );
  }
  cache.retain(refs, fresh);
  return out;
}

function liveSeen(member: FederationMember, instanceId: string): string | null {
  return member.live?.instances.find((i) => i.instanceId === instanceId)
    ?.lastSeenAt ?? null;
}

/** core's OFFLINE_AFTER_MS: a healthy member in backoff stays silent for at most 5 minutes */
export const STALE_AFTER_MS = 10 * 60 * 1000;

export function isStale(lastSeenAt: string | null, now: number): boolean {
  if (lastSeenAt === null) return true;
  const at = Date.parse(lastSeenAt);
  return !Number.isFinite(at) || now - at > STALE_AFTER_MS;
}

function rowFor(
  member: { name: string; memberId: string; status: string | null },
  instanceId: string | null,
  lastSeenAt: string | null,
  ref: ShareRef | undefined,
  read: Read | undefined,
  now: number,
): InstanceRow {
  const base = {
    key: `${member.memberId || member.name}/${instanceId ?? "-"}`,
    memberName: member.name,
    memberId: member.memberId,
    memberStatus: member.status,
    instanceId,
    lastSeenAt,
    stale: ref !== undefined && isStale(lastSeenAt, now),
  };
  if (ref === undefined) {
    return {
      ...base,
      state: "not-sharing",
      receivedAt: null,
      digest: null,
      document: null,
      sbom: null,
      problem: null,
    };
  }
  if (ref.withdrawn) {
    return {
      ...base,
      state: "withdrawn",
      receivedAt: ref.createdAt,
      digest: ref.digest,
      document: null,
      sbom: null,
      problem: null,
    };
  }
  const record = read?.record ?? null;
  const sbom = record === null ? null : parseSbom(record.document);
  return {
    ...base,
    state: sbom === null ? "unreadable" : "sharing",
    receivedAt: record?.receivedAt ?? ref.createdAt,
    digest: ref.digest,
    document: record?.document ?? null,
    sbom,
    problem: read?.problem ??
      (sbom === null ? "the shared document is not CycloneDX" : null),
  };
}

/** every member instance, sharing or not, and any share whose instance has left the record */
const RECENT_MS = 2 * 60 * 1000;

export function buildRows(
  members: readonly FederationMember[],
  refs: readonly ShareRef[],
  reads: Map<string, Read>,
  now: number = Date.now(),
): InstanceRow[] {
  const rows: InstanceRow[] = [];
  const used = new Set<ShareRef>();
  const refFor = (memberId: string, instanceId: string) => {
    const ref = refs.find((r) =>
      r.instanceId === instanceId &&
      (r.memberId === "" || r.memberId === memberId)
    );
    if (ref) used.add(ref);
    return ref;
  };
  for (const m of members) {
    if (m.role === "hub") continue;
    const ids = new Set<string>([
      ...m.instances.map((i) => i.instanceId),
      ...(m.live?.instances ?? []).map((i) => i.instanceId),
    ]);
    const who = { name: m.name, memberId: m.memberId, status: m.status };
    if (ids.size === 0) {
      rows.push(rowFor(who, null, null, undefined, undefined, now));
      continue;
    }
    let added = 0;
    for (const id of [...ids].sort()) {
      const ref = refFor(m.memberId, id);
      // an instance that stopped checking in and shares nothing is a past restart
      const seen = liveSeen(m, id);
      if (!ref && (seen === null || now - Date.parse(seen) > RECENT_MS)) {
        continue;
      }
      added++;
      rows.push(rowFor(
        who,
        id,
        liveSeen(m, id),
        ref,
        ref ? reads.get(ShareCache.key(ref)) : undefined,
        now,
      ));
    }
    if (added === 0) {
      rows.push(rowFor(who, null, null, undefined, undefined, now));
    }
  }
  for (const ref of refs) {
    if (used.has(ref)) continue;
    rows.push(rowFor(
      { name: ref.memberName, memberId: ref.memberId, status: null },
      ref.instanceId,
      null,
      ref,
      reads.get(ShareCache.key(ref)),
      now,
    ));
  }
  return rows.sort((a, b) =>
    a.memberName.localeCompare(b.memberName) ||
    Number(a.stale) - Number(b.stale) ||
    (a.instanceId ?? "").localeCompare(b.instanceId ?? "")
  );
}

/** the hub's clock when it answered, so ages do not depend on the viewer's */
export function replyNow(
  reply: { now?: string },
  fallback: number = Date.now(),
): number {
  const at = reply.now === undefined ? NaN : Date.parse(reply.now);
  return Number.isFinite(at) ? at : fallback;
}

export async function loadFleet(
  client: Requester,
  cache: ShareCache,
): Promise<Fleet> {
  const [list, shares] = await Promise.all([
    client.request<FederationMemberListReply>("federation.member.list"),
    listShares(client),
  ]);
  const reads = await readAll(client, shares.refs, cache);
  return {
    rows: buildRows(list.members, shares.refs, reads, replyNow(list)),
    fetchedAt: Date.now(),
    limited: shares.limited,
  };
}
