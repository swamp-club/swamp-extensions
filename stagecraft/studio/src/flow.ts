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

// How products flow through a factory definition: for each artifact and
// evidence, the stages that record it, and everything that reads it (a
// stage's injected context, a gate, a CEL expression in a let value, a cel
// gate or an approval's when, a review link, a ticket entry). The field
// explorer shows a product's uses on its card, and where a stage's inputs
// come from on its inject and let rows. Pure and DOM-free.

import { parse as parseCel } from "npm:@marcbachmann/cel-js@7.6.1";
import {
  productKind,
  productRefs,
} from "../../extensions/models/_lib/engine/cel_refs.ts";
import type {
  FactoryDefinition,
  GateSpec,
  StageSpec,
  TransitionSpec,
} from "../../extensions/models/_lib/engine/definition_schema.ts";

export type ProductKind = "artifact" | "evidence";

/** One place a product is read. */
export interface ProductUse {
  /** The stage it is read in; null for a global exit. */
  stage: string | null;
  /** The exit, when a gate on it reads the product. */
  exit?: string;
  /** What reads it, in words: "injects", "artifact-exists gate", ... */
  what: string;
}

export interface ProductFlow {
  kind: ProductKind;
  /** The stages that declare or record it. */
  recordedBy: string[];
  uses: ProductUse[];
}

/** The product a gate is about, with its kind, if any. */
function gateProduct(gate: GateSpec): [ProductKind, string] | null {
  switch (gate.type) {
    case "artifact-exists":
    case "artifact-fresh":
    case "findings-clear":
    case "findings-open":
      return ["artifact", gate.config.artifact];
    case "evidence-recorded":
      return ["evidence", gate.config.name];
    case "cooldown":
      return gate.config.afterArtifact !== undefined
        ? ["artifact", gate.config.afterArtifact]
        : gate.config.afterEvidence !== undefined
        ? ["evidence", gate.config.afterEvidence]
        : null;
    default:
      return null;
  }
}

/** The products a CEL expression names, once each. */
export function celProducts(expr: string): [ProductKind, string][] {
  let ast: unknown;
  try {
    ast = parseCel(expr).ast;
  } catch {
    return [];
  }
  const seen = new Map<string, [ProductKind, string]>();
  for (const ref of productRefs(ast)) {
    const kind = productKind(ref.map);
    seen.set(`${kind}:${ref.name}`, [kind, ref.name]);
  }
  return [...seen.values()];
}

/** Every product's flow, by `${kind}:${name}`. */
export function productFlow(
  definition: FactoryDefinition,
): Map<string, ProductFlow> {
  const flows = new Map<string, ProductFlow>();
  const flow = (kind: ProductKind, name: string): ProductFlow => {
    const key = `${kind}:${name}`;
    let f = flows.get(key);
    if (f === undefined) {
      f = { kind, recordedBy: [], uses: [] };
      flows.set(key, f);
    }
    return f;
  };
  const kindOf = (name: string): ProductKind =>
    flows.has(`artifact:${name}`) ? "artifact" : "evidence";
  const record = (kind: ProductKind, name: string, stage: string) => {
    const f = flow(kind, name);
    if (!f.recordedBy.includes(stage)) f.recordedBy.push(stage);
  };
  for (const stage of definition.stages) {
    for (const a of stage.artifacts ?? []) record("artifact", a.name, stage.id);
    for (const e of stage.evidence ?? []) record("evidence", e.name, stage.id);
    if (stage.work?.resultEvidence !== undefined) {
      record("evidence", stage.work.resultEvidence, stage.id);
    }
  }
  const use = (kind: ProductKind, name: string, u: ProductUse) =>
    flow(kind, name).uses.push(u);
  const gatesOf = (
    transitions: TransitionSpec[],
    stage: string | null,
  ) => {
    for (const t of transitions) {
      for (const gate of t.gates ?? []) {
        const product = gateProduct(gate);
        if (product !== null) {
          use(product[0], product[1], {
            stage,
            exit: t.name,
            what: `${gate.type} gate`,
          });
        }
        const expr = gate.type === "cel"
          ? gate.config.expr
          : gate.type === "human-approval"
          ? gate.config.when
          : undefined;
        if (expr === undefined) continue;
        const what = gate.type === "cel" ? "cel gate" : "an approval's when";
        for (const [kind, name] of celProducts(expr)) {
          use(kind, name, { stage, exit: t.name, what });
        }
      }
    }
  };
  for (const stage of definition.stages) {
    const ctx = stage.work?.context;
    for (const name of ctx?.inject ?? []) {
      use(kindOf(name), name, {
        stage: stage.id,
        what: ctx?.optional?.includes(name) ? "injects, optional" : "injects",
      });
    }
    for (const [letName, expr] of Object.entries(stage.work?.let ?? {})) {
      for (const [kind, name] of celProducts(expr)) {
        use(kind, name, { stage: stage.id, what: `let ${letName}` });
      }
    }
    for (const a of stage.artifacts ?? []) {
      if (a.reviews !== undefined) {
        use("artifact", a.reviews, {
          stage: stage.id,
          what: `reviewed by ${a.name}`,
        });
      }
    }
    for (const entry of stage.tracker?.entries ?? []) {
      if (typeof entry.on === "object" && "record" in entry.on) {
        use(kindOf(entry.on.record), entry.on.record, {
          stage: stage.id,
          what: `ticket entry ${entry.step}`,
        });
      }
    }
    const duplicate = stage.tracker?.duplicate;
    if (duplicate !== undefined) {
      use(kindOf(duplicate.record), duplicate.record, {
        stage: stage.id,
        what: "marks a duplicate",
      });
    }
    gatesOf(stage.transitions ?? [], stage.id);
  }
  gatesOf(definition.globalTransitions ?? [], null);
  return flows;
}

/** The stages a product comes from, for an input row; [] when none does. */
export function sourcesOf(
  flows: Map<string, ProductFlow>,
  name: string,
): string[] {
  return flows.get(`artifact:${name}`)?.recordedBy ??
    flows.get(`evidence:${name}`)?.recordedBy ?? [];
}

/** The flow of a product a stage declares. */
export function flowOf(
  flows: Map<string, ProductFlow>,
  kind: ProductKind,
  name: string,
): ProductFlow | undefined {
  return flows.get(`${kind}:${name}`);
}

/** The products a stage takes in through its let values, with sources. */
export function letInputs(
  stage: StageSpec,
  flows: Map<string, ProductFlow>,
): { name: string; from: string[] }[] {
  const out = new Map<string, string[]>();
  for (const expr of Object.values(stage.work?.let ?? {})) {
    for (const [, name] of celProducts(expr)) {
      if (!out.has(name)) out.set(name, sourcesOf(flows, name));
    }
  }
  return [...out].map(([name, from]) => ({ name, from }));
}

/** A product's uses in one stage (null: the global exits), in order; uses
 * of one kind on several exits are one, naming each exit. */
export interface StageUses {
  stage: string | null;
  uses: { what: string; exits: string[] }[];
}

/** Uses grouped by stage, in the order each stage first appears, so a stage
 * is listed once however many ways it reads the product. */
export function usesByStage(uses: readonly ProductUse[]): StageUses[] {
  const groups: StageUses[] = [];
  for (const u of uses) {
    let g = groups.find((x) => x.stage === u.stage);
    if (g === undefined) {
      g = { stage: u.stage, uses: [] };
      groups.push(g);
    }
    const same = g.uses.find((x) => x.what === u.what);
    if (same === undefined) {
      g.uses.push({
        what: u.what,
        exits: u.exit !== undefined ? [u.exit] : [],
      });
    } else if (u.exit !== undefined && !same.exits.includes(u.exit)) {
      same.exits.push(u.exit);
    }
  }
  return groups;
}
