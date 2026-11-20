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

// The field explorer's rows: every field a stage may hold, in the Inspect
// panel's groups, each with its value or its default, whether it is
// required, and what it does. Read from the definition schema's field
// documentation (field_docs.ts), so the panel and REFERENCE.md say the same
// thing. Pure and DOM-free; field_explorer.tsx draws it.

import {
  defaultLabel,
  type FieldInfo,
  GATE_TYPES,
  STAGE_FIELDS,
} from "../../extensions/models/_lib/engine/field_docs.ts";
import type {
  FieldGroup,
  GateSpec,
  StageSpec,
  TransitionSpec,
  WorkMode,
} from "../../extensions/models/_lib/engine/definition_schema.ts";
import { schemaSummary } from "../../extensions/models/_lib/engine/schema_outline.ts";
import { flowOf, letInputs, type ProductFlow, sourcesOf } from "./flow.ts";
import { fileReference } from "../../extensions/models/_lib/engine/file_refs.ts";
import {
  FINDINGS_SCHEMA,
  OUTCOME_SCHEMA,
} from "../../extensions/models/_lib/engine/payload_schema.ts";

export const FINDINGS_CONTRACT = "the built-in findings contract";
export const OUTCOME_CONTRACT = "the built-in outcome contract";

/**
 * A product's schema row says what its payload is checked against, not only
 * what the file writes: a findings artifact with no schema uses the built-in
 * findings contract, one with a schema uses both, and the evidence entry that
 * restates the stage's resultEvidence with no schema uses the outcome
 * contract (payload_schema.ts, validateArtifactPayload and
 * evidenceContract).
 */
function contractRows(
  rows: ItemRows[],
  products: readonly { name: string; kind?: string; schema?: unknown }[],
  resultEvidence: string | undefined,
  isEvidence: boolean,
) {
  rows.forEach((item, i) => {
    const spec = products[i];
    const schemaRow = item.rows.find((r) => r.label === "schema");
    if (spec === undefined || schemaRow === undefined) return;
    if (!isEvidence && spec.kind === "findings") {
      if (spec.schema === undefined) {
        schemaRow.value = {
          kind: "schema",
          schema: FINDINGS_SCHEMA,
          summary: schemaSummary(FINDINGS_SCHEMA),
          builtIn: FINDINGS_CONTRACT,
        };
      } else if (schemaRow.value.kind === "schema") {
        schemaRow.value.alsoBuiltIn = FINDINGS_CONTRACT;
      }
    }
    if (
      isEvidence && spec.schema === undefined && spec.name === resultEvidence
    ) {
      schemaRow.value = {
        kind: "schema",
        schema: OUTCOME_SCHEMA,
        summary: schemaSummary(OUTCOME_SCHEMA),
        builtIn: OUTCOME_CONTRACT,
      };
    }
  });
}

/** Prose longer than this, or over this many lines, starts collapsed. */
export const PROSE_INLINE_CHARS = 160;
export const PROSE_INLINE_LINES = 2;

export type RowValue =
  /** Left out, with no default. */
  | { kind: "unset" }
  /** Left out: the engine uses this. `literal` when it is a value, not
   * words. */
  | { kind: "default"; text: string; literal: boolean }
  /** A name, number, boolean or choice. */
  | { kind: "code"; text: string }
  /** `skills`: each item is a skill, opened from the repo on a click. */
  | { kind: "list"; items: string[]; skills?: true }
  /** Long text. `source` names the file it came from, once a definition can
   * read a field from a file; until then it is always absent. */
  | {
    kind: "prose";
    text: string;
    firstLine: string;
    lines: number;
    collapsed: boolean;
    source?: string;
    /** The repo file the whole value names (file_refs.ts), opened on a
     * click. */
    ref?: string;
  }
  | { kind: "cel"; text: string }
  | { kind: "map"; entries: { key: string; value: RowValue }[] }
  /** A JSON Schema: summarized in the row, outlined in the value box.
   * `builtIn` names the contract stagecraft applies when none is written;
   * `alsoBuiltIn` one it applies beside the written schema. */
  | {
    kind: "schema";
    schema: unknown;
    summary: string;
    builtIn?: string;
    alsoBuiltIn?: string;
  }
  /** A list of objects: its items are cards of their own. */
  | { kind: "count"; text: string }
  /** An object that is set: its fields are the rows under it. */
  | { kind: "object" };

export interface FieldRow {
  /** Unique on the page: names the row's description for aria-describedby. */
  id: string;
  /** The field's path from what the rows describe (context.inject). */
  label: string;
  field: FieldInfo;
  value: RowValue;
  /** Nesting under an object row. */
  depth: number;
  /** A list of objects' items (artifacts, tracker entries), each with its
   * own rows, drawn after the row. */
  items?: ItemRows[];
  /** A gate's type rather than a field: its box says what the gate does. */
  gateType?: true;
  /** Its document path in the definition (stages.0.work.constraints), for
   * Copy reference and Show in source; absent when not known. */
  path?: string;
  /** The products this row takes in (an inject list, let values), each with
   * the stages that record it. */
  inputs?: { name: string; from: string[] }[];
}

export interface ItemRows {
  title: string;
  rows: FieldRow[];
  /** A product's flow: who records it and what reads it. */
  flow?: ProductFlow;
  /** Not listed where it is drawn: the field that declares it instead
   * (work.resultEvidence for the stage's result evidence). */
  declaredBy?: string;
}

export interface ExplorerGroup {
  group: FieldGroup;
  title: string;
  rows: FieldRow[];
  /** Nothing in the group is set: it draws collapsed, behind this line. */
  emptyText?: string;
}

export interface StageExplorer {
  mode?: WorkMode;
  groups: ExplorerGroup[];
  /** Work fields the stage's mode refuses, left out of the rows. */
  notApplicable: string[];
}

export const GROUP_TITLES: Record<FieldGroup, string> = {
  identity: "Identity",
  work: "Work",
  prompts: "Prompts",
  products: "Products",
  exits: "Exits",
  limits: "Limits",
  ticket: "On the ticket",
};

const EMPTY_TEXT: Partial<Record<FieldGroup, string>> = {
  work: "No work: nothing is done here; a person or an exit moves the " +
    "work item on.",
  prompts: "No prompts: whoever does the work gets no system prompt, " +
    "command or constraints.",
  products: "No products: the stage records no artifacts or evidence.",
  exits: "No exits.",
  ticket: "Not on the ticket: entering the stage leaves the ticket alone.",
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const slug = (text: string) => text.replace(/[^A-Za-z0-9_-]+/g, "-");

/** Short text for a value inside a map or list. */
function inline(value: unknown): string {
  if (typeof value === "string") return value;
  // A skill read from a file, as a pinned copy holds it: its path.
  if (isRecord(value) && typeof value.file === "string" && "text" in value) {
    return value.file;
  }
  if (isRecord(value)) {
    const keys = Object.keys(value);
    // A tracker entry's trigger: { record: plan } reads "record plan".
    if (keys.length === 1 && typeof value[keys[0]] !== "object") {
      return `${keys[0]} ${String(value[keys[0]])}`;
    }
  }
  return JSON.stringify(value);
}

export function proseValue(text: string, source?: string): RowValue {
  const lines = text.replace(/\n+$/, "").split("\n");
  const value: RowValue = {
    kind: "prose",
    text,
    firstLine: lines[0],
    lines: lines.length,
    collapsed: lines.length > PROSE_INLINE_LINES ||
      text.length > PROSE_INLINE_CHARS,
  };
  if (source !== undefined) value.source = source;
  return value;
}

const NOUNS: Record<string, [string, string]> = {
  transitions: ["exit", "exits"],
  artifacts: ["artifact", "artifacts"],
  gates: ["gate", "gates"],
};

/** "2 exits", "1 entry". */
const countText = (field: string, n: number) => {
  const [one, many] = NOUNS[field] ?? ["entry", "entries"];
  return `${n} ${n === 1 ? one : many}`;
};

/** A field's value as the explorer shows it. */
export function valueOf(field: FieldInfo, raw: unknown): RowValue {
  if (raw === undefined) {
    const text = defaultLabel(field);
    return text === undefined
      ? { kind: "unset" }
      : { kind: "default", text, literal: field.default !== undefined };
  }
  if (field.kind === "prose" && typeof raw === "string") {
    const value = proseValue(raw);
    const ref = field.group === "prompts" ? fileReference(raw) : null;
    if (ref !== null && value.kind === "prose") value.ref = ref;
    return value;
  }
  if (field.kind === "schema") {
    return { kind: "schema", schema: raw, summary: schemaSummary(raw) };
  }
  if (field.kind === "cel" && isRecord(raw)) {
    return {
      kind: "map",
      entries: Object.entries(raw).map(([key, v]) => ({
        key,
        value: { kind: "cel", text: String(v) },
      })),
    };
  }
  if (field.kind === "cel") return { kind: "cel", text: String(raw) };
  if (Array.isArray(raw)) {
    // Names, or skills read from files ({ file, text }), by their paths.
    if (field.path === "work.skills") {
      return { kind: "list", items: raw.map(inline), skills: true };
    }
    if (field.fields !== undefined || field.variants !== undefined) {
      return { kind: "count", text: countText(field.name, raw.length) };
    }
    return { kind: "list", items: raw.map(inline) };
  }
  if (field.shape === "object") return { kind: "object" };
  if (isRecord(raw)) {
    if (field.shape === "value") return { kind: "code", text: inline(raw) };
    return {
      kind: "map",
      entries: Object.entries(raw).map(([key, v]) => ({
        key,
        value: { kind: "code", text: inline(v) },
      })),
    };
  }
  return { kind: "code", text: String(raw) };
}

/**
 * Rows for an object's fields: each field, and under an object field that is
 * set, its own fields one level deeper. `skip` leaves out fields drawn
 * elsewhere (an item's name is its title).
 */
export function objectRows(
  fields: readonly FieldInfo[],
  value: Record<string, unknown> | undefined,
  idPrefix: string,
  options: {
    labelPrefix?: string;
    depth?: number;
    skip?: string[];
    /** The document path of `value`; rows get theirs under it. */
    at?: (string | number)[];
  } = {},
): FieldRow[] {
  const { labelPrefix = "", depth = 0, skip = [], at } = options;
  const rows: FieldRow[] = [];
  for (const field of fields) {
    if (skip.includes(field.name)) continue;
    const raw = value?.[field.name];
    const label = `${labelPrefix}${field.name}`;
    const row: FieldRow = {
      id: slug(`${idPrefix}-${label}`),
      label,
      field,
      value: valueOf(field, raw),
      depth,
    };
    const here = at === undefined ? undefined : [...at, field.name];
    if (here !== undefined) row.path = here.join(".");
    rows.push(row);
    if (field.shape === "object" && isRecord(raw) && field.fields) {
      rows.push(
        ...objectRows(field.fields, raw, idPrefix, {
          labelPrefix: `${label}.`,
          depth: depth + 1,
          ...(here !== undefined ? { at: here } : {}),
        }),
      );
    }
    if (
      field.shape === "list" && field.fields !== undefined &&
      Array.isArray(raw)
    ) {
      row.items = raw.map((item, i) =>
        itemRows(
          field,
          item,
          `${row.id}-${i}`,
          here === undefined ? undefined : [...here, i],
        )
      );
    }
  }
  return rows;
}

function itemRows(
  field: FieldInfo,
  item: unknown,
  id: string,
  at: (string | number)[] | undefined,
): ItemRows {
  const value = isRecord(item) ? item : {};
  const named = typeof value.name === "string";
  const title = named
    ? String(value.name)
    : typeof value.emoji === "string" && typeof value.step === "string"
    ? `${value.emoji} ${value.step}`
    : "entry";
  return {
    title,
    rows: objectRows(field.fields!, value, id, {
      skip: named ? ["name"] : [],
      ...(at !== undefined ? { at } : {}),
    }),
  };
}

const stageField = (name: string) => STAGE_FIELDS.find((f) => f.name === name)!;

/**
 * The evidence a stage records as its resultEvidence, drawn among its
 * products although no evidence entry lists it: the stage records it all the
 * same, against the built-in outcome contract. An entry of the same name is
 * the same product, drawn once.
 */
function resultEvidenceItem(row: FieldRow, spec: StageSpec, prefix: string) {
  const name = spec.work?.resultEvidence;
  if (
    name === undefined || (spec.evidence ?? []).some((e) => e.name === name)
  ) {
    return;
  }
  const evidence = stageField("evidence");
  const item: ItemRows = {
    title: name,
    rows: objectRows(evidence.fields!, { name }, `${prefix}-result`, {
      skip: ["name"],
    }),
    declaredBy: "work.resultEvidence",
  };
  row.items = [...(row.items ?? []), item];
  const n = row.items.length;
  row.value = {
    kind: "count",
    text: n === 1 ? "1 entry, the stage's result" : `${n} entries`,
  };
}

/** Where a stage's inputs come from: its injected products and the products
 * its let values read, each with the stages that record it. */
function inputsOf(
  rows: FieldRow[],
  spec: StageSpec,
  flows: Map<string, ProductFlow>,
) {
  for (const row of rows) {
    if (row.label === "work.context.inject") {
      row.inputs = (spec.work?.context?.inject ?? []).map((name) => ({
        name,
        from: sourcesOf(flows, name),
      }));
    }
    if (row.label === "work.let") {
      const inputs = letInputs(spec, flows);
      if (inputs.length > 0) row.inputs = inputs;
    }
  }
}

/** Every field the stage may hold, in the explorer's groups. Exits are
 * drawn as exit cards (transitionRows, gateRows); their group holds only the
 * transitions row. */
export function stageExplorer(
  spec: StageSpec,
  options: {
    /** The stage's document path (stages.2). */
    at?: (string | number)[];
    /** The definition's product flows, for inputs and uses. */
    flows?: Map<string, ProductFlow>;
    /** The file each included prompt field's text was read from
     * ({ file: <path> }), shown in the value's source slot. */
    includes?: Partial<Record<string, string>>;
  } = {},
): StageExplorer {
  const { at, flows, includes } = options;
  const prefix = `f-${spec.id}`;
  const raw = spec as unknown as Record<string, unknown>;
  const work = spec.work as Record<string, unknown> | undefined;
  const mode = spec.work?.mode;
  const workInfo = stageField("work");
  const notApplicable = mode === undefined ? [] : workInfo.fields!
    .filter((f) => f.modes !== undefined && !f.modes.includes(mode))
    .map((f) => f.name);
  const byGroup = new Map<FieldGroup, FieldRow[]>();
  const add = (group: FieldGroup, rows: FieldRow[]) =>
    byGroup.set(group, [...(byGroup.get(group) ?? []), ...rows]);
  for (const field of STAGE_FIELDS) {
    if (field === workInfo) {
      for (const w of workInfo.fields!) {
        if (notApplicable.includes(w.name)) continue;
        const rows = objectRows([w], work, prefix, {
          labelPrefix: "work.",
          ...(at !== undefined ? { at: [...at, "work"] } : {}),
        });
        const file = includes?.[w.name];
        if (file !== undefined && rows[0]?.value.kind === "prose") {
          rows[0].value.source = file;
        }
        if (flows !== undefined) inputsOf(rows, spec, flows);
        add(w.group!, rows);
      }
      continue;
    }
    const rows = objectRows([field], raw, prefix, at ? { at } : {});
    // Exits are drawn as exit cards, not items.
    if (field.name === "transitions") delete rows[0].items;
    if (field.name === "evidence") resultEvidenceItem(rows[0], spec, prefix);
    if (field.name === "artifacts" || field.name === "evidence") {
      const declared =
        (field.name === "artifacts" ? spec.artifacts : spec.evidence) ?? [];
      contractRows(
        rows[0].items ?? [],
        (rows[0].items ?? []).map((item) =>
          (declared as { name: string }[]).find((p) => p.name === item.title) ??
            { name: item.title }
        ),
        spec.work?.resultEvidence,
        field.name === "evidence",
      );
      if (flows !== undefined) {
        const kind = field.name === "artifacts" ? "artifact" : "evidence";
        for (const item of rows[0].items ?? []) {
          const f = flowOf(flows, kind, item.title);
          if (f !== undefined) item.flow = f;
        }
      }
    }
    add(field.group!, rows);
  }
  const setIn = (rows: FieldRow[]) =>
    rows.some((r) => r.depth === 0 && r.value.kind !== "unset");
  const groups: ExplorerGroup[] = [];
  for (const [group, title] of Object.entries(GROUP_TITLES)) {
    const rows = byGroup.get(group as FieldGroup) ?? [];
    const g: ExplorerGroup = { group: group as FieldGroup, title, rows };
    const empty = group === "work" ? work === undefined : !setIn(rows);
    const emptyText = EMPTY_TEXT[group as FieldGroup];
    if (empty && emptyText !== undefined) g.emptyText = emptyText;
    groups.push(g);
  }
  const result: StageExplorer = { groups, notApplicable };
  if (mode !== undefined) result.mode = mode;
  return result;
}

/** An exit's own rows: where it goes, why, and whether a person says go.
 * Its name heads the card and its gates are drawn one by one. */
export function transitionRows(
  spec: TransitionSpec,
  stage: string | null,
  at?: (string | number)[],
): FieldRow[] {
  const transitions = stageField("transitions");
  return objectRows(
    transitions.fields!,
    spec as unknown as Record<string, unknown>,
    `f-${stage ?? "any"}-x-${spec.name}`,
    { skip: ["name", "gates"], ...(at !== undefined ? { at } : {}) },
  );
}

/** A gate's config rows. Its type heads the gate's line already, and
 * gateTypeDescription says what it does there. */
export function gateRows(
  spec: GateSpec,
  idPrefix: string,
  at?: (string | number)[],
): FieldRow[] {
  const gate = GATE_TYPES.find((g) => g.tag === spec.type);
  if (gate === undefined) return [];
  const config = gate.fields.find((f) => f.name === "config")!;
  return objectRows(
    config.fields!,
    spec.config as Record<string, unknown>,
    idPrefix,
    {
      labelPrefix: "config.",
      ...(at !== undefined ? { at: [...at, "config"] } : {}),
    },
  );
}

/** What a gate type does, in words. */
export function gateTypeDescription(type: string): string | undefined {
  return GATE_TYPES.find((g) => g.tag === type)?.description;
}

/** A gate's type as a row, so its name opens the box like a field's: the
 * box says what that kind of gate does. */
export function gateTypeRow(type: string, idPrefix: string): FieldRow {
  const gate = GATE_TYPES.find((g) => g.tag === type);
  const field = gate?.fields.find((f) => f.name === "type");
  return {
    id: slug(`${idPrefix}-type`),
    label: type,
    field: {
      ...(field ?? {
        name: "type",
        path: "type",
        required: true,
        requiredInModes: false,
        shape: "choice",
      }),
      description: gate?.description ?? field?.description ?? "",
      values: undefined,
    },
    value: { kind: "code", text: type },
    depth: 0,
    gateType: true,
  };
}

/**
 * Rows split for drawing: the ones with something to show, in order, and the
 * ones left out with no default, which draw collapsed behind one line so a
 * stage reads as what it sets. A row nested under an unset object never
 * exists, so an unset row's own nested rows need no care.
 */
export function splitUnset(
  rows: FieldRow[],
): { shown: FieldRow[]; unset: FieldRow[] } {
  return {
    shown: rows.filter((r) => r.value.kind !== "unset"),
    unset: rows.filter((r) => r.value.kind === "unset"),
  };
}

/** What the explorer says beside a row's value: required or optional, and
 * the modes a field belongs to. */
export function rowTags(row: FieldRow): string[] {
  const tags: string[] = [];
  if (row.value.kind === "default") tags.push("default");
  if (row.value.kind === "schema" && row.value.builtIn) tags.push("built-in");
  if (row.field.requiredInModes && row.field.modes !== undefined) {
    tags.push(`required for ${row.field.modes.join(", ")}`);
  } else tags.push(row.field.required ? "required" : "optional");
  return tags;
}

/** The muted line naming the work fields a mode refuses. */
export function notApplicableText(
  names: readonly string[],
  mode: WorkMode,
): string | undefined {
  if (names.length === 0) return undefined;
  const list = names.length === 1
    ? names[0]
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `${list} ${names.length === 1 ? "doesn't" : "don't"} apply to ` +
    `${mode} stages.`;
}

/**
 * Where a key moves the field focus: the explorer's field names are one tab
 * stop, and Up, Down, Home and End move between the ones shown (the roving
 * pattern the tabs and the Board use). null: the key does not move it.
 */
export function nextFieldIndex(
  key: string,
  current: number,
  count: number,
): number | null {
  if (count === 0) return null;
  switch (key) {
    case "ArrowDown":
      return Math.min(current + 1, count - 1);
    case "ArrowUp":
      return Math.max(current - 1, 0);
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/** Whether clicking the value opens it in the box: text too long for the
 * row, text that names a file, or a schema. Everything else shows whole in
 * its row (skills open one by one). */
export function valueOpens(v: RowValue): boolean {
  return (v.kind === "prose" && (v.collapsed || v.ref !== undefined)) ||
    v.kind === "schema";
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Placement {
  left: number;
  top: number;
  width: number;
  maxHeight: number;
  /** beside: left of the panel, over the graph. over: across the panel,
   * when the page is too narrow for a box beside it. */
  side: "beside" | "over";
}

export const POPOVER_WIDTH = 420;
/** A file's box is wider, where there is room: it shows a document. */
export const FILE_POPOVER_WIDTH = 680;
export const POPOVER_MIN_BESIDE = 280;
const GAP = 12;
const GUTTER = 16;

/**
 * Where the field box goes: left of the inspector panel, over the graph, its
 * top level with the row that opened it and kept on screen; when there is no
 * room beside the panel, across the page with a gutter each side.
 */
export function placePopover(
  panel: Rect,
  opener: Rect,
  viewport: { width: number; height: number },
  height: number,
  preferred = POPOVER_WIDTH,
): Placement {
  const maxHeight = viewport.height - 2 * GAP;
  const shown = Math.min(height, maxHeight);
  const top = Math.max(
    GAP,
    Math.min(opener.top - 8, viewport.height - GAP - shown),
  );
  const room = panel.left - GAP - GUTTER;
  if (room >= POPOVER_MIN_BESIDE) {
    const width = Math.min(preferred, room);
    return {
      left: panel.left - GAP - width,
      top,
      width,
      maxHeight,
      side: "beside",
    };
  }
  const width = Math.min(preferred, viewport.width - 2 * GUTTER);
  return {
    left: Math.max(GUTTER, (viewport.width - width) / 2),
    top,
    width,
    maxHeight,
    side: "over",
  };
}
