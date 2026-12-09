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
  type Dispatch,
  type SubagentUsage,
  SubagentUsageSchema,
  type Usage,
  UsageSchema,
} from "./run_record.ts";

// ---------------------------------------------------------------------------
// A dispatch's usage. A dispatch stage sends one prompt per subagent, and
// each subagent's harness reports its own count, so usage is kept per
// subagent and added up here: tokens and tool uses summed (the input/output
// split and the cache pair only when every subagent gave them), duration the
// longest, since the subagents run side by side. A dispatch with no subagent
// prompts (interactive, workflow, behavior) takes one record, as does every
// dispatch recorded before usage was kept per subagent.
//
// A dispatch's usage is complete when every subagent has reported, and
// partial until then; metrics and the summary say which, so a partial
// figure is never read as final.
// ---------------------------------------------------------------------------

/** One usage report as a driver gives it: a subagent's, or the dispatch's. */
export interface UsageReport {
  subagent?: number;
  totalTokens?: number;
  inputTokens?: number;
  outputTokens?: number;
  cacheReadTokens?: number;
  cacheWriteTokens?: number;
  toolUses?: number;
  durationMs?: number;
  model?: string;
}

const REPORT_KEYS = new Set([
  "subagent",
  "totalTokens",
  "inputTokens",
  "outputTokens",
  "cacheReadTokens",
  "cacheWriteTokens",
  "toolUses",
  "durationMs",
  "model",
]);

/**
 * The usage a product write carries: one report, or a list of them (one per
 * subagent), as an object, a list, or either as JSON text. Returns the
 * reports, or why they cannot be read.
 */
export function usageReportsFrom(
  input: unknown,
): { ok: true; reports: UsageReport[] } | { ok: false; reason: string } {
  let value = input;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch (error) {
      return {
        ok: false,
        reason: `usage is not valid JSON: ${
          error instanceof Error ? error.message : String(error)
        }`,
      };
    }
  }
  const list = Array.isArray(value) ? value : [value];
  if (list.length === 0) {
    return { ok: false, reason: "usage is an empty list" };
  }
  const reports: UsageReport[] = [];
  for (const [i, item] of list.entries()) {
    const where = list.length > 1 ? `usage entry ${i + 1}` : "usage";
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      return { ok: false, reason: `${where} must be an object` };
    }
    const unknown = Object.keys(item).filter((k) => !REPORT_KEYS.has(k));
    if (unknown.length > 0) {
      return {
        ok: false,
        reason: `${where} has unknown field(s) ${unknown.join(", ")}; ` +
          `it takes ${[...REPORT_KEYS].join(", ")}`,
      };
    }
    const report: UsageReport = {};
    for (const [key, v] of Object.entries(item)) {
      if (v === undefined) continue;
      if (key === "model") {
        if (typeof v !== "string" || v === "") {
          return { ok: false, reason: `${where}: model must be a name` };
        }
        report.model = v;
        continue;
      }
      if (typeof v !== "number" || !Number.isInteger(v) || v < 0) {
        return {
          ok: false,
          reason: `${where}: ${key} must be a whole number, not ${
            JSON.stringify(v)
          }`,
        };
      }
      (report as Record<string, number>)[key] = v;
    }
    reports.push(report);
  }
  return { ok: true, reports };
}

/** How much of a dispatch's usage has been reported. */
export interface DispatchUsage {
  /** The dispatch's usage: the one record, or the subagents' added up. */
  usage: Usage;
  /** complete: every subagent has reported (or the one record is in);
   * partial: some subagents have not. */
  coverage: "complete" | "partial";
  /** A partial dispatch that has an outcome. Its missing subagents' reports
   * may still come: a driver records the product as soon as the result is
   * in, which closes the dispatch, and adds usage when the harness reports
   * it (swamp-club #5292). So closed says nothing about the figure being
   * final. */
  closed: boolean;
  /** Subagents that have reported, and how many the dispatch sent; both 0
   * for a dispatch with no subagent prompts or a single record. */
  reported: number;
  expected: number;
  /** The records the usage was added up from, each with its own model. */
  records: Usage[];
}

/** The number of subagents a dispatch sent: 0 for a dispatch that sent no
 * subagent prompts. */
export function subagentCount(dispatch: Dispatch): number {
  return dispatch.subagentPrompts?.length ?? 0;
}

/** A record's tokens: its totalTokens when reported, else every part it
 * reported added up (input, output, cache read and cache write). */
export function tokensOf(u: Usage | SubagentUsage): number {
  return u.totalTokens ??
    (u.inputTokens ?? 0) + (u.outputTokens ?? 0) +
      (u.cacheReadTokens ?? 0) + (u.cacheWriteTokens ?? 0);
}

/** A dispatch's usage and how complete it is, or undefined with none. */
export function dispatchUsage(dispatch: Dispatch): DispatchUsage | undefined {
  if (dispatch.usage !== undefined) {
    // One record covers the dispatch, as it always has: nothing in a record
    // written before usage was kept per subagent says what it covered.
    return {
      usage: dispatch.usage,
      coverage: "complete",
      closed: false,
      reported: 0,
      expected: 0,
      records: [dispatch.usage],
    };
  }
  const parts = dispatch.subagentUsage ?? [];
  if (parts.length === 0) return undefined;
  const records = parts.map(({ subagent: _, ...rest }) => rest as Usage);
  const split = records.every((r) =>
    r.inputTokens !== undefined && r.outputTokens !== undefined
  );
  const cache = records.every((r) =>
    r.cacheReadTokens !== undefined && r.cacheWriteTokens !== undefined
  );
  const tools = records.filter((r) => r.toolUses !== undefined);
  const durations = records.flatMap((r) =>
    r.durationMs !== undefined ? [r.durationMs] : []
  );
  const models = new Set(records.map((r) => r.model));
  const model = models.size === 1 ? [...models][0] : undefined;
  const usage: Usage = {
    totalTokens: records.reduce((n, r) => n + tokensOf(r), 0),
    ...(split
      ? {
        inputTokens: records.reduce((n, r) => n + (r.inputTokens ?? 0), 0),
        outputTokens: records.reduce((n, r) => n + (r.outputTokens ?? 0), 0),
      }
      : {}),
    ...(cache
      ? {
        cacheReadTokens: records.reduce(
          (n, r) => n + (r.cacheReadTokens ?? 0),
          0,
        ),
        cacheWriteTokens: records.reduce(
          (n, r) => n + (r.cacheWriteTokens ?? 0),
          0,
        ),
      }
      : {}),
    ...(tools.length > 0
      ? { toolUses: tools.reduce((n, r) => n + (r.toolUses ?? 0), 0) }
      : {}),
    ...(durations.length > 0 ? { durationMs: Math.max(...durations) } : {}),
    ...(model !== undefined ? { model } : {}),
    attested: true,
  };
  const expected = subagentCount(dispatch);
  const reported = new Set(parts.map((p) => p.subagent)).size;
  const coverage = reported >= expected ? "complete" : "partial";
  return {
    usage,
    coverage,
    closed: coverage === "partial" && dispatch.outcome !== undefined,
    reported,
    expected,
    records,
  };
}

/** The usage line for a dispatch after a write: "complete", or "partial:
 * r of n subagents reported, usage still to come", open or closed alike,
 * since a closed dispatch's missing reports may still be recorded. */
export function coverageText(u: DispatchUsage): string {
  return u.coverage === "complete"
    ? "complete"
    : `partial: ${u.reported} of ${u.expected} subagents reported, ` +
      "usage still to come";
}

/**
 * Attach reports to a dispatch, or say why not. A dispatch that sent two or
 * more subagent prompts takes one report per subagent, each naming it: one
 * total for several subagents is how a partial figure was kept as final. A
 * dispatch that sent one takes a report that names subagent 1 or none. A
 * dispatch that sent none takes one report naming no subagent. Each
 * subagent, and each dispatch, takes usage once.
 */
export function attachUsage(
  dispatch: Dispatch,
  reports: UsageReport[],
):
  | { ok: true; dispatch: Dispatch; subagents?: number[] }
  | { ok: false; reason: string } {
  const id = dispatch.id;
  if (reports.length === 0) return { ok: false, reason: "no usage given" };
  if (dispatch.usage !== undefined) {
    return { ok: false, reason: `dispatch ${id} already has usage recorded` };
  }
  const count = subagentCount(dispatch);
  if (count === 0) {
    if (reports.some((r) => r.subagent !== undefined)) {
      return {
        ok: false,
        reason: `dispatch ${id} sent no subagent prompts, so its usage ` +
          "names no subagent",
      };
    }
    if (reports.length > 1) {
      return {
        ok: false,
        reason: `dispatch ${id} sent no subagent prompts, so it takes one ` +
          "usage record",
      };
    }
    const parsed = UsageSchema.safeParse({ ...reports[0], attested: true });
    if (!parsed.success) {
      return { ok: false, reason: parsed.error.issues[0].message };
    }
    return { ok: true, dispatch: { ...dispatch, usage: parsed.data } };
  }
  const existing = dispatch.subagentUsage ?? [];
  const taken = new Set(existing.map((u) => u.subagent));
  const added: SubagentUsage[] = [];
  for (const report of reports) {
    const subagent = report.subagent ?? (count === 1 ? 1 : undefined);
    if (subagent === undefined) {
      return {
        ok: false,
        reason: `dispatch ${id} sent ${count} subagents, so each usage ` +
          "record names its subagent (1 to " + `${count}): give each ` +
          "subagent's own report with subagent=<n>, never one total for " +
          "several. On a product write: usage=" +
          `'[{"subagent":1,...},{"subagent":2,...}]'`,
      };
    }
    if (subagent > count) {
      return {
        ok: false,
        reason: `dispatch ${id} sent ${count} subagent(s); there is no ` +
          `subagent ${subagent}`,
      };
    }
    if (taken.has(subagent)) {
      return {
        ok: false,
        reason: `dispatch ${id} already has usage for subagent ${subagent}`,
      };
    }
    taken.add(subagent);
    const parsed = SubagentUsageSchema.safeParse({
      ...report,
      subagent,
      attested: true,
    });
    if (!parsed.success) {
      return {
        ok: false,
        reason: `subagent ${subagent}: ${parsed.error.issues[0].message}`,
      };
    }
    added.push(parsed.data);
  }
  const subagentUsage = [...existing, ...added].sort((a, b) =>
    a.subagent - b.subagent
  );
  return {
    ok: true,
    dispatch: { ...dispatch, subagentUsage },
    subagents: added.map((u) => u.subagent),
  };
}
