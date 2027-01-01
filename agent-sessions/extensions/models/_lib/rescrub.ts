/**
 * Re-applies the current redaction to stored session records, so a record
 * whose transcript is gone, which import can no longer rewrite from its
 * source, does not keep what an older rule missed (swamp-club#5069). A
 * record's call text is already redacted and capped; redacting it again only
 * ever removes content.
 *
 * @module
 */

import {
  AGENT_SESSION_LIMITS,
  AGENT_SESSION_LIST_SELECT,
  AGENT_SESSION_QUERY_PREDICATE,
  type AgentSessionRecord,
  readAgentSessionRecord,
} from "./contract/session_record.ts";
import {
  type DataHandle,
  type ImportContext,
  sessionRecordTags,
} from "./importer.ts";
import {
  capText,
  elideQuotedText,
  redact,
  type RedactContext,
  REDACTION_TAG,
  REDACTION_VERSION,
  stripHeredocs,
} from "./redact.ts";

/** What the scrub needs from the host: an import's context and data queries. */
export interface RescrubContext extends ImportContext {
  queryData(predicate: string, select?: string): Promise<unknown[]>;
}

/** What a scrub wrote. */
export interface RescrubResult {
  readonly dataHandles: DataHandle[];
  /** Records rewritten under the current redaction. */
  readonly rewritten: number;
  /** Records left as they were because they could not be read or written. */
  readonly left: number;
}

/** Cuts text to a length, never leaving half a surrogate pair at the cut. */
function fit(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const last = cut.charCodeAt(cut.length - 1);
  return last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut;
}

/**
 * A stored record with the current redaction applied: each call's text is
 * elided (shell calls), redacted and capped again, and its category and rule
 * and each finding's title and detail redacted. Paths in a stored text are already relative, so the
 * context needs no cwd.
 */
export function rescrubRecord(
  record: AgentSessionRecord,
  ctx: RedactContext,
): AgentSessionRecord {
  const label = (text: string) =>
    fit(redact(text, ctx), AGENT_SESSION_LIMITS.labelTextLength);
  return {
    ...record,
    turns: record.turns.map((turn) => ({
      ...turn,
      calls: turn.calls.map((call) => {
        const text = call.toolKind === "shell"
          ? elideQuotedText(stripHeredocs(call.text), { stored: true })
          : call.text;
        const capped = capText(redact(text, ctx));
        const { truncated: _, ...rest } = call;
        return {
          ...rest,
          text: capped.text,
          ...(call.category !== undefined
            ? { category: label(call.category) }
            : {}),
          ...(call.rule !== undefined ? { rule: label(call.rule) } : {}),
          ...(call.truncated || capped.truncated ? { truncated: true } : {}),
        };
      }),
    })),
    findings: record.findings.map((finding) => ({
      ...finding,
      title: fit(
        redact(finding.title, ctx),
        AGENT_SESSION_LIMITS.findingTitleLength,
      ),
      detail: fit(
        redact(finding.detail, ctx),
        AGENT_SESSION_LIMITS.findingDetailLength,
      ),
    })),
  };
}

/** Compares two dotted CalVer versions part by part, as numbers. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (Number.isNaN(d)) return a < b ? -1 : a > b ? 1 : 0;
    if (d !== 0) return d;
  }
  return 0;
}

/**
 * Whether a record tagged with `tag` needs the current redaction: it has no
 * tag, an older one, or one that is not a dotted version. A newer tag, from a
 * machine on a newer version sharing the datastore, is left alone, so
 * machines never take turns rewriting it.
 */
export function needsRescrub(tag: unknown): boolean {
  return typeof tag !== "string" || !/^\d+(?:\.\d+)*$/.test(tag) ||
    compareVersions(tag, REDACTION_VERSION) < 0;
}

function grouped(items: readonly string[]): string {
  const more = items.length > 5 ? `; and ${items.length - 5} more` : "";
  return `${items.slice(0, 5).join("; ")}${more}`;
}

/** How many records the pass reads and writes at once. */
const CONCURRENCY = 8;

/**
 * Re-applies the current redaction to every session record of a behavior
 * whose redaction tag is absent, older or malformed, and writes it back under
 * the same name. It is written even when nothing changed, so it is not read
 * again. Names in `skip` (what this run's import just wrote) are left alone.
 *
 * One listing query finds the records; each is then read once and written
 * with the tags derived from what was read (sessionRecordTags, as import
 * writes them), so its content and tags always agree, and a record another
 * machine rewrote since the listing is redacted in its newer form. Right
 * before writing, the record is read again; if it changed (another machine
 * wrote it meanwhile), it is left for the next import rather than
 * overwritten with the older copy. Only a write landing between that second
 * read and this write can still be overwritten; the host offers no
 * conditional write to close it.
 *
 * The context's transcript roots are this machine's, so a root path an older
 * rule left in a record imported on another machine, under other roots, is
 * not masked here; it is still redacted by every other rule.
 *
 * Nothing here fails the import: a listing that fails is a warning; a record
 * gone since the listing is skipped quietly; one that cannot be read, does
 * not read as the current schema, or cannot be written is left as it was,
 * named in one warning per kind, and tried again next import.
 */
export async function rescrubSessions(
  ctx: RescrubContext,
  behaviorName: string,
  redactCtx: RedactContext,
  skip: ReadonlySet<string> = new Set(),
): Promise<RescrubResult> {
  const dataHandles: DataHandle[] = [];
  let rows: unknown[];
  try {
    rows = await ctx.queryData(
      `modelName == ${
        JSON.stringify(behaviorName)
      } && ${AGENT_SESSION_QUERY_PREDICATE}`,
      AGENT_SESSION_LIST_SELECT,
    );
  } catch (error) {
    ctx.logger.warn(
      `Could not list stored session records to redact them again, will retry next import: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return { dataHandles, rewritten: 0, left: 0 };
  }
  const due = new Set<string>();
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const r = row as { name?: unknown; tags?: unknown };
    if (typeof r.name !== "string" || skip.has(r.name)) continue;
    const tags = typeof r.tags === "object" && r.tags !== null
      ? r.tags as Record<string, unknown>
      : {};
    if (needsRescrub(tags[REDACTION_TAG])) due.add(r.name);
  }
  const unreadable: string[] = [];
  const failed: string[] = [];
  const changed: string[] = [];
  const one = async (name: string) => {
    try {
      const content = await ctx.readResource(name);
      if (content === null) return;
      const read = readAgentSessionRecord(content);
      if (read.kind !== "record") {
        unreadable.push(`${name} (${read.note})`);
        return;
      }
      const record = rescrubRecord(read.record, redactCtx);
      const again = await ctx.readResource(name);
      if (JSON.stringify(again) !== JSON.stringify(content)) {
        changed.push(name);
        return;
      }
      dataHandles.push(
        await ctx.writeResource(
          "session",
          name,
          record as unknown as Record<string, unknown>,
          { tags: sessionRecordTags(record) },
        ),
      );
    } catch (error) {
      failed.push(
        `${name} (${error instanceof Error ? error.message : String(error)})`,
      );
    }
  };
  const names = [...due].sort();
  for (let i = 0; i < names.length; i += CONCURRENCY) {
    await Promise.all(names.slice(i, i + CONCURRENCY).map(one));
  }
  if (unreadable.length > 0) {
    ctx.logger.warn(
      `Left ${unreadable.length} stored session record(s) as they were, unable to redact them again: ${
        grouped(unreadable.sort())
      }. Delete any that may hold what redaction now masks with: swamp data delete ${behaviorName} <name>`,
    );
  }
  if (failed.length > 0) {
    ctx.logger.warn(
      `Could not redact ${failed.length} stored session record(s) again, will retry next import: ${
        grouped(failed.sort())
      }`,
    );
  }
  if (changed.length > 0) {
    ctx.logger.info(
      `${changed.length} stored session record(s) changed while being redacted again and are left for the next import: ${
        grouped(changed.sort())
      }`,
    );
  }
  if (dataHandles.length > 0) {
    ctx.logger.info(
      `Applied the current redaction to ${dataHandles.length} stored session record(s); run swamp data gc to drop their earlier versions.`,
    );
  }
  return {
    dataHandles,
    rewritten: dataHandles.length,
    left: unreadable.length + failed.length + changed.length,
  };
}
