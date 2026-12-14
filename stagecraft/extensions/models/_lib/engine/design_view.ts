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

import type { GraphFinding, GraphReport } from "./graph.ts";
import {
  DEFAULT_MAX_CYCLES,
  DEFAULT_MAX_DISPATCHES,
  DEFAULT_MAX_INTERRUPTIONS,
  DEFAULT_MIN_APPROVALS,
  type FactoryDefinition,
  type GateSpec,
  skillLabel,
  type TransitionSpec,
} from "./definition_schema.ts";
import type { IncludeSource } from "./includes.ts";
import type { PromptField } from "./repo_paths.ts";

// ---------------------------------------------------------------------------
// The design view: what the studio shows of a factory definition, derived
// once from the definition and its graph report. Each transition carries its
// gates in words, whether it is a human stop, and whether it loops back, so
// the studio draws the graph rather than re-deriving it. Pure, and reads no
// clock. See DESIGN.md, "The design view".
// ---------------------------------------------------------------------------

export interface GateView {
  type: GateSpec["type"];
  /** The gate in words. */
  text: string;
  /** A person decides it. */
  human: boolean;
  /** For a human-approval gate with `when`: the condition it applies under. */
  when?: string;
  description?: string;
}

export interface TransitionView {
  name: string;
  /** Document path, as graph findings give it. */
  path: string;
  to: string;
  description?: string;
  manual: boolean;
  gates: GateView[];
  /** Taking it needs a person: manual, or an unconditional human approval. */
  humanStop: boolean;
  /** A human approval that applies only under a condition. */
  conditionalHumanStop: boolean;
  /** It closes a cycle (see loopPaths). Never a global transition. */
  loop: boolean;
  /** How many times it may be taken, when it has a limit of its own. */
  maxCycles?: number;
}

export interface WorkView {
  mode: string;
  description?: string;
  /** Each skill's name, or the path a skill's text was read from. */
  skills: string[];
  /** The text of each skill read from a file, by its path. */
  skillTexts?: Record<string, string>;
  /** The file each included prompt field's text was read from, by field. */
  includes?: Partial<Record<PromptField, string>>;
  /** The workflow, or behavior.method, a workflow or behavior stage calls, as
   * written: placeholders are shown, never filled. */
  call?: string;
  /** The stage's let names. */
  let: string[];
  /** The let values a workflow or behavior call sends as inputs. */
  passAsInputs: string[];
  inject: string[];
  /** The injected products a route to the stage may leave unrecorded. */
  optional: string[];
  resultEvidence?: string;
  systemPrompt?: string;
  command?: string;
  constraints?: string;
}

export interface ProductView {
  kind: "artifact" | "evidence";
  name: string;
  description?: string;
  /** For an artifact: kind findings, and what it reviews. */
  findings?: boolean;
  reviews?: string;
}

export interface StageView {
  id: string;
  description?: string;
  initial: boolean;
  terminal: boolean;
  maxCycles: number;
  /** The exits into the stage with a limit of their own, in document order
   * (swamp-club #5093); absent when there are none. */
  exitLimitsIn?: { from: string; exit: string; maxCycles: number }[];
  maxDispatchesPerCycle: number;
  maxInterruptionsPerCycle: number;
  trackerStatus?: string;
  work?: WorkView;
  products: ProductView[];
  transitions: TransitionView[];
}

export interface FindingView extends GraphFinding {
  severity: "error" | "warning";
}

export interface DesignView {
  /** The factory's name: the definition has none of its own. */
  name: string;
  description?: string;
  digest: string;
  stages: StageView[];
  /** Transitions available from every non-terminal stage. */
  globalTransitions: TransitionView[];
  findings: FindingView[];
}

// --- the view ----------------------------------------------------------------

function quoted(names: string[]): string {
  return names.map((n) => `'${n}'`).join(", ");
}

export function describeGate(gate: GateSpec): GateView {
  const view = (text: string, human = false): GateView => {
    const result: GateView = { type: gate.type, text, human };
    if (gate.description !== undefined) result.description = gate.description;
    return result;
  };
  switch (gate.type) {
    case "artifact-exists":
      return view(`artifact '${gate.config.artifact}' is recorded`);
    case "artifact-fresh":
      return view(
        `artifact '${gate.config.artifact}' reviews the current version of ` +
          "its subject" +
          (gate.config.recordedThisCycle === true
            ? ", and was recorded this cycle"
            : ""),
      );
    case "findings-clear":
      return view(
        `artifact '${gate.config.artifact}' has no ${
          gate.config.blocking.join("/")
        } findings`,
      );
    case "findings-open":
      return view(
        `artifact '${gate.config.artifact}' has an open ${
          gate.config.blocking.join("/")
        } finding`,
      );
    case "human-approval": {
      const n = gate.config.minApprovals ?? DEFAULT_MIN_APPROVALS;
      const result = view(
        `${n} human approval${n === 1 ? "" : "s"} ('${gate.config.id}')`,
        true,
      );
      if (gate.config.when !== undefined) result.when = gate.config.when;
      return result;
    }
    case "evidence-recorded": {
      const parts = [`evidence '${gate.config.name}' is recorded`];
      const fields = Object.keys(gate.config.requireField ?? {});
      if (fields.length > 0) parts.push(`with ${quoted(fields)} set`);
      const matched = Object.keys(gate.config.match ?? {});
      if (matched.length > 0) {
        parts.push(`with ${quoted(matched)} matching a schema`);
      }
      return view(parts.join(" "));
    }
    case "cooldown": {
      const after = gate.config.afterEvidence !== undefined
        ? `evidence '${gate.config.afterEvidence}'`
        : `artifact '${gate.config.afterArtifact}'`;
      return view(`${gate.config.seconds}s have passed since ${after}`);
    }
    case "max-cycles":
      return view(
        `stage '${gate.config.stage}' entered ${
          gate.config.invert === true ? "at least" : "fewer than"
        } ${gate.config.limit} time(s)`,
      );
    case "cel":
      return view(
        `cel: ${gate.config.expr}` +
          (gate.config.message !== undefined
            ? ` (${gate.config.message})`
            : ""),
      );
  }
}

function transitionView(t: TransitionSpec, path: string): TransitionView {
  const gates = (t.gates ?? []).map(describeGate);
  const manual = t.manual === true;
  const view: TransitionView = {
    name: t.name,
    path,
    to: t.to,
    manual,
    gates,
    humanStop: manual || gates.some((g) => g.human && g.when === undefined),
    conditionalHumanStop: gates.some((g) => g.human && g.when !== undefined),
    loop: false,
  };
  if (t.description !== undefined) view.description = t.description;
  if (t.maxCycles !== undefined) view.maxCycles = t.maxCycles;
  return view;
}

/**
 * The document paths of transitions that close a cycle: a depth-first walk
 * along stage transitions (not global ones), from the initial stage and then
 * from any stage it never reached, in document order, meets their target on
 * its current path. Leaving them out leaves a graph with no cycles in which
 * every stage keeps the edge the walk entered it by.
 */
function loopPaths(definition: FactoryDefinition): Set<string> {
  const index = new Map(definition.stages.map((s, i) => [s.id, i]));
  const loops = new Set<string>();
  const done = new Set<number>();
  const onPath = new Set<number>();
  const walk = (i: number) => {
    onPath.add(i);
    (definition.stages[i].transitions ?? []).forEach((t, k) => {
      const to = index.get(t.to);
      if (to === undefined) return;
      if (onPath.has(to)) loops.add(`stages.${i}.transitions.${k}`);
      else if (!done.has(to)) walk(to);
    });
    onPath.delete(i);
    done.add(i);
  };
  const initial = definition.stages.findIndex((s) => s.initial === true);
  if (initial >= 0) walk(initial);
  definition.stages.forEach((_, i) => {
    if (!done.has(i)) walk(i);
  });
  return loops;
}

/** Everything the studio shows, derived from the factory definition and its
 * report. */
export function designView(
  factory: string,
  definition: FactoryDefinition,
  report: GraphReport,
  digest: string,
  /** Where included values came from (includes.ts), shown beside them. */
  sources: readonly IncludeSource[] = [],
): DesignView {
  const loops = loopPaths(definition);
  const stages = definition.stages.map((s, i): StageView => {
    const view: StageView = {
      id: s.id,
      initial: s.initial === true,
      terminal: s.terminal === true,
      maxCycles: s.maxCycles ?? DEFAULT_MAX_CYCLES,
      maxDispatchesPerCycle: s.maxDispatchesPerCycle ??
        DEFAULT_MAX_DISPATCHES,
      maxInterruptionsPerCycle: s.maxInterruptionsPerCycle ??
        DEFAULT_MAX_INTERRUPTIONS,
      products: [
        ...(s.artifacts ?? []).map((a): ProductView => {
          const p: ProductView = { kind: "artifact", name: a.name };
          if (a.description !== undefined) p.description = a.description;
          if (a.kind === "findings") p.findings = true;
          if (a.reviews !== undefined) p.reviews = a.reviews;
          return p;
        }),
        ...(s.evidence ?? []).map((e): ProductView => {
          const p: ProductView = { kind: "evidence", name: e.name };
          if (e.description !== undefined) p.description = e.description;
          return p;
        }),
      ],
      transitions: (s.transitions ?? []).map((t, k) => {
        const view = transitionView(t, `stages.${i}.transitions.${k}`);
        view.loop = loops.has(view.path);
        return view;
      }),
    };
    if (s.description !== undefined) view.description = s.description;
    if (s.tracker?.status !== undefined) {
      view.trackerStatus = s.tracker.status;
    }
    if (s.work !== undefined) {
      const w = s.work;
      const work: WorkView = {
        mode: w.mode,
        skills: (w.skills ?? []).map(skillLabel),
        let: Object.keys(w.let ?? {}),
        passAsInputs: (w.workflow ?? w.behavior)?.passAsInputs ?? [],
        inject: w.context?.inject ?? [],
        optional: w.context?.optional ?? [],
      };
      if (w.workflow !== undefined) work.call = w.workflow.name;
      if (w.behavior !== undefined) {
        work.call = `${w.behavior.behaviorIdOrName}.${w.behavior.methodName}`;
      }
      if (w.resultEvidence !== undefined) {
        work.resultEvidence = w.resultEvidence;
      }
      if (w.description !== undefined) work.description = w.description;
      if (w.systemPrompt !== undefined) work.systemPrompt = w.systemPrompt;
      if (w.command !== undefined) work.command = w.command;
      if (w.constraints !== undefined) work.constraints = w.constraints;
      const files = (w.skills ?? []).filter((k) => typeof k !== "string");
      if (files.length > 0) {
        work.skillTexts = Object.fromEntries(
          files.map((k) => [k.file, k.text]),
        );
      }
      const included = sources.filter((src) =>
        src.at.startsWith(`stages.${i}.work.`) && src.field !== "skills"
      );
      if (included.length > 0) {
        work.includes = Object.fromEntries(
          included.map((src) => [src.field, src.path]),
        );
      }
      view.work = work;
    }
    const limitsIn = definition.stages.flatMap((from) =>
      (from.transitions ?? []).flatMap((t) =>
        t.to === s.id && t.maxCycles !== undefined
          ? [{ from: from.id, exit: t.name, maxCycles: t.maxCycles }]
          : []
      )
    );
    if (limitsIn.length > 0) view.exitLimitsIn = limitsIn;
    return view;
  });
  const globalTransitions = (definition.globalTransitions ?? []).map((t, k) =>
    transitionView(t, `globalTransitions.${k}`)
  );
  const findings: FindingView[] = [
    ...report.errors.map((f): FindingView => ({ ...f, severity: "error" })),
    ...report.warnings.map((f): FindingView => ({ ...f, severity: "warning" })),
  ];
  const view: DesignView = {
    name: factory,
    digest,
    stages,
    globalTransitions,
    findings,
  };
  if (definition.description !== undefined) {
    view.description = definition.description;
  }
  return view;
}
