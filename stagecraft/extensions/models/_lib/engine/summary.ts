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

import { type Actor, type JournalEvent, personName } from "./journal.ts";
import type { FactoryDefinition } from "./definition_schema.ts";
import {
  computeMetrics,
  type DispatchOutcomes,
  type Metrics,
  type Summary,
} from "./metrics.ts";
import type { RunRecord, Usage } from "./run_record.ts";
import { subagentCount } from "./dispatch_usage.ts";

// ---------------------------------------------------------------------------
// The work-item summary: the journal as a timeline, per era, with the
// metrics. Rendered statically from the run record and the pinned factory
// definition, so the same run always renders the same summary. Product payloads
// are not shown, only their versions and digests. Shared by the `summary`
// method and the summary report, which is why it takes plain values and no
// context.
// ---------------------------------------------------------------------------

export interface WorkItemSummary {
  markdown: string;
  metrics: Metrics;
  timeline: JournalEvent[];
}

export function buildSummary(
  run: RunRecord,
  definition: FactoryDefinition,
): WorkItemSummary {
  const metrics = computeMetrics(run, definition);
  return {
    markdown: renderMarkdown(run, metrics),
    metrics,
    timeline: run.journal,
  };
}

/** A duration as hours, minutes and seconds; "–" for none. */
export function formatDuration(ms: number | null): string {
  if (ms === null) return "–";
  const seconds = Math.round(ms / 1000);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function cell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function row(cells: string[]): string {
  return `| ${cells.map(cell).join(" | ")} |`;
}

function table(head: string[], rows: string[][]): string[] {
  if (rows.length === 0) return ["_None._"];
  return [row(head), row(head.map(() => "---")), ...rows.map(row)];
}

function actorText(actor: Actor): string {
  const who = actor.principal ?? "(no principal)";
  return actor.asserted !== undefined
    ? `${who} for ${personName(actor.asserted)}`
    : who;
}

function detail(event: JournalEvent, run: RunRecord): string {
  switch (event.type) {
    case "started":
      return `started in factory '${event.factory}'`;
    case "dispatched":
      return `dispatch ${event.dispatchId}`;
    case "usage":
      return usageEventText(event, run);
    case "outcome":
      return `dispatch ${event.dispatchId} ${event.outcome}` +
        (event.supersededBy !== undefined
          ? ` (superseded by dispatch ${event.supersededBy})`
          : "");
    case "checkpoint":
      return `checkpoint for dispatch ${event.dispatchId} version ${event.version}`;
    case "recorded":
      return `${event.kind} '${event.name}' version ${event.version} ` +
        `(${event.digest.slice(0, 19)})`;
    case "repaired":
      return `${event.kind} '${event.name}' version ${event.version} ` +
        `re-referenced by a repair (written ${event.writtenAt})`;
    case "rejected":
      return `${event.kind} '${event.name}' rejected: ${
        event.errors.join("; ")
      }`;
    case "approval": {
      const note = run.approvals.find((a) => a.id === event.approvalId)?.note;
      return `${event.decision === "approve" ? "approved" : "declined"} ` +
        `'${event.gateId}'` + (note !== undefined ? `: ${note}` : "");
    }
    case "advanced":
      return `'${event.transition}' to '${event.to}' (cycle ${event.toCycle})`;
    case "override":
      return `${event.kind} override for '${event.for}'`;
    case "awaiting": {
      const held = [
        ...(event.dispatchOverride !== undefined
          ? [
            event.dispatchOverride.interruptions !== undefined
              ? `a dispatch override (${event.dispatchOverride.interruptions.count} of ${
                event.dispatchOverride.interruptions.limit +
                event.dispatchOverride.granted
              } interruptions)`
              : `a dispatch override (${event.dispatchOverride.count} of ${
                event.dispatchOverride.limit + event.dispatchOverride.granted
              } dispatches)`,
          ]
          : []),
        ...event.exits.map((e) =>
          `'${e.transition}'` +
          (e.gateIds.length > 0 ? ` [${e.gateIds.join(", ")}]` : "") +
          (e.manual ? " (manual)" : "") +
          (e.readyAt !== undefined ? ` from ${e.readyAt}` : "")
        ),
      ];
      return held.length === 0
        ? "no exit awaits a person"
        : "awaiting a person: " + held.join(", ");
    }
    case "reset":
      return `reset from era ${event.previousEra}` +
        (event.repinned !== undefined
          ? `, definition repinned (${event.repinned.digest.slice(0, 19)})`
          : "");
    case "repinned":
      return `repinned where it stands: definition ` +
        `${event.from.digest.slice(0, 19)} to ${event.to.digest.slice(0, 19)}` +
        ` (pinned copy ${event.from.version ?? "?"} to ${event.to.version})`;
    case "retargeted":
      return `retargeted from ${refsText(event.from)} to ` +
        `${refsText(event.to)}: ${event.reason}`;
    case "rebound":
      return `rebound from tracker '${event.from.tracker.instance}' ` +
        `(${refsText(event.from.refs)}) to tracker ` +
        `'${event.to.tracker.instance}' (${refsText(event.to.refs)}): ` +
        event.reason;
    case "held":
      return `held: ${event.reason}`;
    case "released":
      return "released";
    case "on_enter":
      return `onEnter ${event.target} ${event.outcome.replace("_", " ")}` +
        (event.reason !== undefined ? `: ${event.reason}` : "");
  }
}

function refsText(refs: Record<string, string>): string {
  const entries = Object.entries(refs);
  return entries.length === 0
    ? "(none)"
    : entries.map(([k, v]) => `${k} ${v}`).join(", ");
}

function summaryLines(summary: Summary): string[] {
  const u = summary.usage;
  return [
    ...table(
      ["Stage", "Visits", "Re-entries", "Time (finished visits)", "Open"],
      Object.entries(summary.stages).map(([stage, t]) => [
        stage,
        String(t.visits),
        String(t.reentries),
        formatDuration(t.timeMs),
        t.open ? "yes" : "",
      ]),
    ),
    "",
    `- **Waits at human stops:** ${summary.waits.count} (${summary.waits.open} open), ` +
    `${formatDuration(summary.waits.timeMs)} finished (overlaps counted once)`,
    `- **Rework:** ${summary.rework.reentries} re-entries, ` +
    `${summary.rework.declines} declines, ${summary.rework.rejections} rejected payloads` +
    (Object.keys(summary.rework.reviewRounds).length > 0
      ? "; review rounds: " + Object.entries(summary.rework.reviewRounds)
        .map(([name, r]) => `${name} of ${r.reviews}: ${r.rounds}`).join(", ")
      : ""),
    `- **Dispatches:** ${summary.dispatches.count} (${summary.dispatches.retries} retries` +
    outcomesText(summary.dispatchOutcomes) + ")",
    `- **Overrides:** ${summary.overrides.cycle} cycle, ${summary.overrides.dispatch} dispatch`,
    `- **Tokens (attested):** ${u.totalTokens} over ` +
    `${u.dispatchesWithUsage} dispatch(es)` +
    partialText(u) +
    (u.dispatchesWithSplit > 0
      ? ` (${u.inputTokens} in, ${u.outputTokens} out over ` +
        `${u.dispatchesWithSplit} with the split)`
      : "") +
    (u.dispatchesWithCache > 0
      ? ` (${u.cacheReadTokens} cache read, ${u.cacheWriteTokens} cache ` +
        `write over ${u.dispatchesWithCache} with cache figures)`
      : "") +
    (u.toolUses > 0 ? `; ${u.toolUses} tool uses` : "") +
    (u.durationMs > 0 ? `; ${formatDuration(u.durationMs)} reported` : "") +
    `; ${u.dispatchesWithoutUsage} without usage` +
    (u.dispatchesWithoutUsage > 0
      ? ": " + Object.entries(u.withoutUsageByMode)
        .map(([mode, n]) => `${n} ${mode}`).join(", ")
      : "") +
    (Object.keys(u.byModel).length > 0
      ? "; " +
        Object.entries(u.byModel).map(([model, m]) =>
          `${model}: ${m.totalTokens}`
        ).join(", ")
      : ""),
  ];
}

/**
 * The partial dispatches in the tokens line. Open or closed, their missing
 * reports may still be recorded (swamp-club #5292), so none is final.
 */
function partialText(u: Summary["usage"]): string {
  if (u.dispatchesPartial === 0) return "";
  return `, ${u.dispatchesPartial} partial: ${u.subagentsReported} of ` +
    `${u.subagentsExpected} subagents reported, usage still to come`;
}

/** The outcomes worth a reader's attention, once there are any. */
function outcomesText(o: DispatchOutcomes): string {
  const parts = [
    ...(o.interrupted > 0 ? [`${o.interrupted} interrupted`] : []),
    ...(o.failed > 0 ? [`${o.failed} failed`] : []),
    ...(o.open > 0 ? [`${o.open} open`] : []),
  ];
  return parts.length > 0 ? `; ${parts.join(", ")}` : "";
}

/**
 * A usage event: the dispatch's single record, or each subagent's record it
 * added and how many of the dispatch's subagents had reported by then, so a
 * partial figure reads as partial.
 */
function usageEventText(
  event: Extract<JournalEvent, { type: "usage" }>,
  run: RunRecord,
): string {
  const head = `usage for dispatch ${event.dispatchId}`;
  const dispatch = run.dispatches.find((d) => d.id === event.dispatchId);
  if (dispatch === undefined) return head;
  if (event.subagents === undefined) {
    return dispatch.usage !== undefined
      ? `${head}: ${usageText(dispatch.usage)}, attested`
      : head;
  }
  const records = event.subagents.map((n) => {
    const record = dispatch.subagentUsage?.find((u) => u.subagent === n);
    return `subagent ${n}` +
      (record !== undefined ? `: ${usageText(record)}` : "");
  });
  // Subagents reported up to and including this event.
  const upTo = run.journal.indexOf(event);
  const seen = new Set<number>();
  for (const e of run.journal.slice(0, upTo + 1)) {
    if (e.type === "usage" && e.dispatchId === event.dispatchId) {
      for (const n of e.subagents ?? []) seen.add(n);
    }
  }
  const expected = subagentCount(dispatch);
  return `${head}, ${records.join("; ")}, attested; ` +
    (seen.size >= expected
      ? `complete (${expected} of ${expected} subagents)`
      : `partial: ${seen.size} of ${expected} subagents reported`);
}

/** One dispatch's reported usage, as reported. */
function usageText(usage: Omit<Usage, "attested">): string {
  const parts: string[] = [];
  if (usage.totalTokens !== undefined) {
    parts.push(`${usage.totalTokens} tokens`);
  }
  if (usage.inputTokens !== undefined && usage.outputTokens !== undefined) {
    parts.push(`${usage.inputTokens} in, ${usage.outputTokens} out`);
  }
  if (
    usage.cacheReadTokens !== undefined && usage.cacheWriteTokens !== undefined
  ) {
    parts.push(
      `${usage.cacheReadTokens} cache read, ${usage.cacheWriteTokens} ` +
        "cache write",
    );
  }
  if (usage.toolUses !== undefined) parts.push(`${usage.toolUses} tool uses`);
  if (usage.durationMs !== undefined) {
    parts.push(formatDuration(usage.durationMs));
  }
  return parts.join(", ") +
    (usage.model !== undefined ? ` (${usage.model})` : "");
}

function renderMarkdown(run: RunRecord, metrics: Metrics): string {
  const refs = Object.entries(run.externalRefs);
  // Every map the work item pointed at before, oldest first.
  const previous = run.journal.flatMap((e) =>
    e.type === "retargeted"
      ? [e.from]
      : e.type === "rebound"
      ? [e.from.refs]
      : []
  );
  const lines = [
    `# Work item ${run.key}${run.title === undefined ? "" : `: ${run.title}`}`,
    "",
    `- **Factory:** ${run.factory} (${run.definition.digest.slice(0, 19)})`,
    `- **Status:** ${run.status} at stage '${run.stage}'`,
    `- **Started:** ${metrics.startedAt}`,
    `- **Finished:** ${metrics.endedAt ?? "not yet"}` +
    (metrics.durationMs !== null
      ? ` (${formatDuration(metrics.durationMs)})`
      : ""),
    ...(refs.length > 0
      ? [`- **Tracker:** ${refsText(run.externalRefs)}`]
      : []),
    ...(previous.length > 0
      ? [`- **Previously:** ${previous.map(refsText).join("; then ")}`]
      : []),
    `- **Journal version:** ${metrics.journalVersion}`,
    "",
    "## Metrics",
    "",
    ...summaryLines(metrics.summary),
  ];
  metrics.eras.forEach((era, i) => {
    lines.push(
      "",
      `## Era ${i + 1} (${era.era})`,
      "",
      `${era.startedAt} to ${era.endedAt ?? "still running"}` +
        (era.endedBy !== null ? `, ended by ${era.endedBy}` : "") +
        (era.durationMs !== null ? ` (${formatDuration(era.durationMs)})` : ""),
      "",
      "### Timeline",
      "",
      ...table(
        ["Time", "Stage", "Event", "Actor"],
        run.journal.filter((e) => e.era === era.era).map((e) => [
          e.at,
          `${e.stage} (${e.cycle})`,
          detail(e, run),
          actorText(e.actor),
        ]),
      ),
      "",
      "### Waits at human stops",
      "",
      ...table(
        ["Stage", "Exit", "From", "Until", "Waited", "Ended by"],
        era.waits.map((w) => [
          `${w.stage} (${w.cycle})`,
          w.transition === null ? "dispatch override" : w.transition +
            (w.gateIds.length > 0 ? ` [${w.gateIds.join(", ")}]` : "") +
            (w.manual ? " (manual)" : ""),
          w.from,
          w.until ?? "waiting",
          formatDuration(w.durationMs),
          w.endedBy ?? "",
        ]),
      ),
    );
    if (metrics.eras.length > 1) {
      lines.push("", "### Era metrics", "", ...summaryLines(era.summary));
    }
  });
  return lines.join("\n") + "\n";
}
