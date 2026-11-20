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

// The field explorer: a stage's fields in groups, each with its value or its
// default and whether it is required. Clicking a field's name opens a box
// beside the panel, over the graph, saying what the field does; clicking a
// long value (a prompt, a schema) opens the same box with the whole value, a
// JSON Schema as a list of its fields. Nothing changes on hover. Rows come
// from field_rows.ts.

import { type ComponentChildren, Fragment } from "preact";
import { useLayoutEffect, useRef, useState } from "preact/hooks";
import { signal } from "@preact/signals";
import type { StageSpec } from "../../extensions/models/_lib/engine/definition_schema.ts";
import {
  type ExplorerGroup,
  type FieldRow,
  FILE_POPOVER_WIDTH,
  nextFieldIndex,
  notApplicableText,
  type Placement,
  placePopover,
  rowTags,
  type RowValue,
  splitUnset,
  stageExplorer,
  valueOpens,
} from "./field_rows.ts";
import {
  type OutlineNode,
  schemaOutline,
} from "../../extensions/models/_lib/engine/schema_outline.ts";
import {
  api,
  copyFieldReference,
  factory,
  getJson,
  select,
  showInSource,
} from "./state.ts";
import type { FindingView } from "../../extensions/models/_lib/engine/design_view.ts";
import { type ProductFlow, usesByStage } from "./flow.ts";
import { findingTarget } from "./selection.ts";
import { Markdown, splitFrontMatter } from "./markdown.tsx";
import type { RefText } from "../../extensions/models/_lib/engine/file_refs.ts";

/** Documents shown as their source rather than rendered, kept between
 * boxes. */
export const showSource = signal(false);

const isMarkdownPath = (path: string) => /\.(md|markdown|mdx)$/i.test(path);

/**
 * A prompt or a file: markdown rendered (a skill's front matter as fields),
 * with a switch to its exact source; anything else as its source.
 */
function DocView({ text, markdown }: { text: string; markdown: boolean }) {
  if (!markdown) return <pre class="fbox-pre" tabIndex={0}>{text}</pre>;
  const source = showSource.value;
  const { fields, body } = splitFrontMatter(text);
  return (
    <>
      <div class="fbox-switch" role="group" aria-label="Show as">
        <button
          type="button"
          aria-pressed={!source}
          onClick={() => (showSource.value = false)}
        >
          Rendered
        </button>
        <button
          type="button"
          aria-pressed={source}
          onClick={() => (showSource.value = true)}
        >
          Source
        </button>
      </div>
      {source
        ? <pre class="fbox-pre" tabIndex={0}>{text}</pre>
        : (
          <div class="fbox-doc">
            {fields.length > 0 && (
              <dl class="fbox-front">
                {fields.map(([k, v]) => (
                  <Fragment key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </Fragment>
                ))}
              </dl>
            )}
            <Markdown text={body} />
          </div>
        )}
    </>
  );
}

/** Every description shown under its field at once, kept between stages. */
export const describeAll = signal(false);

/** The open box: what a field is, or its whole value. */
export interface FieldBox {
  mode: "field" | "value";
  row: FieldRow;
  /** The element that opened it, which gets focus back when it closes. */
  openerId: string;
  /** A file the value names, or a skill, read from the studio server. */
  file?: { url: string; title: string; kind: "file" | "skill" };
}

export const fieldBox = signal<FieldBox | null>(null);

const BOX_ID = "field-box";
const FIELD_NAME = ".fname";
/** What Left and Right move between in a row: its value buttons and the
 * links to stages its inputs come from. */
const ROW_STOPS = ".fvalbtn, .flink";

const nameId = (row: FieldRow) => `fn-${row.id}`;
const valueId = (row: FieldRow) => `fv-${row.id}`;

function toggleBox(
  mode: FieldBox["mode"],
  row: FieldRow,
  openerId: string,
  file?: FieldBox["file"],
) {
  const open = fieldBox.value;
  fieldBox.value = open !== null && open.openerId === openerId &&
      open.mode === mode
    ? null
    : { mode, row, openerId, ...(file !== undefined ? { file } : {}) };
}

/** The studio server's address for a file a stage's field names. */
function fileOf(stage: string | undefined, row: FieldRow): FieldBox["file"] {
  const v = row.value;
  const name = factory.value;
  if (stage === undefined || name === null || v.kind !== "prose" || !v.ref) {
    return undefined;
  }
  return {
    url: api(name, "refs", stage, row.field.name),
    title: v.ref,
    kind: "file",
  };
}

/** Closes the box and gives focus back to what opened it. */
export function closeFieldBox() {
  const open = fieldBox.value;
  if (open === null) return;
  fieldBox.value = null;
  document.getElementById(open.openerId)?.focus();
}

/** The field names a person can reach: not inside a closed details. */
function shownNames(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FIELD_NAME)].filter((e) =>
    e.parentElement?.closest("details:not([open])") === null
  );
}

/**
 * Keeps one field name under root as the tab stop: the one that had it, if
 * it is still shown, else the first. Run after every render, since the rows
 * change with the selection; it only touches tabIndex. Closes the box when
 * what opened it is gone (another stage was selected).
 */
export function keepFieldStop(root: HTMLElement | null) {
  if (root === null) return;
  const names = shownNames(root);
  const stop = names.find((e) => e.tabIndex === 0) ?? names[0];
  for (const e of root.querySelectorAll<HTMLElement>(FIELD_NAME)) {
    e.tabIndex = e === stop ? 0 : -1;
  }
  const open = fieldBox.value;
  if (open !== null && document.getElementById(open.openerId) === null) {
    fieldBox.value = null;
  }
}

/**
 * Up, Down, Home and End on a field name move to another one; Right moves
 * to its value when the value opens a box, Left back to the name; Escape
 * closes the box.
 */
export function onFieldKey(e: KeyboardEvent, root: HTMLElement | null) {
  const target = e.target as HTMLElement;
  if (root === null) return;
  const onName = target.matches?.(FIELD_NAME);
  const onValue = target.matches?.(ROW_STOPS) &&
    target.closest(".frow") !== null;
  if (!onName && !onValue) return;
  if (e.key === "Escape" && fieldBox.value !== null) {
    e.preventDefault();
    e.stopPropagation();
    fieldBox.value = null;
    return;
  }
  const row = target.closest(".frow");
  const stops = row === null
    ? []
    : [...row.querySelectorAll<HTMLElement>(ROW_STOPS)];
  if (e.key === "ArrowRight" && (onName || onValue)) {
    const next = onName ? stops[0] : stops[stops.indexOf(target) + 1];
    if (next) {
      e.preventDefault();
      next.focus();
    }
    return;
  }
  if (onValue && e.key === "ArrowLeft") {
    e.preventDefault();
    const at = stops.indexOf(target);
    (at > 0 ? stops[at - 1] : row?.querySelector<HTMLElement>(FIELD_NAME))
      ?.focus();
    return;
  }
  if (!onName) return;
  const names = shownNames(root);
  const next = nextFieldIndex(e.key, names.indexOf(target), names.length);
  if (next === null) return;
  e.preventDefault();
  moveFieldStop(root, names[next]);
  names[next].focus();
}

/** Makes `to` the field names' tab stop (on a click or a move). */
export function moveFieldStop(root: HTMLElement | null, to: HTMLElement) {
  if (root === null) return;
  for (const e of root.querySelectorAll<HTMLElement>(FIELD_NAME)) {
    e.tabIndex = e === to ? 0 : -1;
  }
}

export function FieldExplorer(
  { spec, exits, at, flows, findings, includes }: {
    spec: StageSpec;
    exits: ComponentChildren;
    /** The stage's document path (stages.2). */
    at?: (string | number)[];
    flows?: Map<string, ProductFlow>;
    /** The graph analysis's findings judged from this stage. */
    findings?: FindingView[];
    /** The file each included prompt field was read from. */
    includes?: Partial<Record<string, string>>;
  },
) {
  const ex = stageExplorer(spec, {
    ...(at !== undefined ? { at } : {}),
    ...(flows !== undefined ? { flows } : {}),
    ...(includes !== undefined ? { includes } : {}),
  });
  const skipped = ex.mode === undefined
    ? undefined
    : notApplicableText(ex.notApplicable, ex.mode);
  return (
    <section
      class={`explorer${describeAll.value ? " describe-all" : ""}`}
      aria-label="Stage fields"
    >
      <div class="explorer-bar">
        <span class="fhint">Click a field's name for what it does</span>
        <button
          type="button"
          class="copy"
          aria-pressed={describeAll.value}
          onClick={() => (describeAll.value = !describeAll.value)}
        >
          {describeAll.value ? "Hide descriptions" : "Describe every field"}
        </button>
      </div>
      {findings !== undefined && findings.length > 0 && (
        <StageFindings findings={findings} />
      )}
      {ex.groups.map((g) => (
        <Group
          key={g.group}
          g={g}
          stage={spec.id}
          extra={g.group === "work" && skipped !== undefined
            ? <p class="fskip">{skipped}</p>
            : null}
        >
          {g.group === "exits" ? exits : null}
        </Group>
      ))}
    </section>
  );
}

/** What the graph analysis says about this stage, each opening its trace. */
function StageFindings({ findings }: { findings: FindingView[] }) {
  return (
    <>
      <h3>Findings</h3>
      <ul class="sfindings">
        {findings.map((f, i) => (
          <li key={i} class={`sf-${f.severity}`}>
            <button
              type="button"
              class="sf-pick"
              onClick={() => select(findingTarget(f))}
            >
              <span class="sf-sev">{f.severity}</span>
              <span class="sf-code">{f.code}</span>
              <span class="sf-msg">{f.message}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

/** A link to a stage, or to an exit of one: selecting it shows it. */
function StageLink(
  { stage, exit, roving, short }: {
    stage: string | null;
    exit?: string;
    roving?: boolean;
    /** Name only the exit (its stage is named already). */
    short?: boolean;
  },
) {
  const label = exit !== undefined
    ? short ? `→ ${exit}` : `${stage ?? "any stage"} → ${exit}`
    : stage ?? "any stage";
  return (
    <button
      type="button"
      class="flink"
      tabIndex={roving ? -1 : undefined}
      onClick={(e) => {
        e.stopPropagation();
        select(
          exit !== undefined
            ? { kind: "exit", stage, exit }
            : stage === null
            ? { kind: "any" }
            : { kind: "stage", stage },
        );
      }}
    >
      {label}
    </button>
  );
}

/** Where a row's inputs come from: each product and the stages that record
 * it, or a note that none does. */
function Inputs({ inputs }: { inputs: NonNullable<FieldRow["inputs"]> }) {
  return (
    <ul class="finputs">
      {inputs.map((i) => (
        <li key={i.name}>
          <code>{i.name}</code>
          <span class="ffrom">from</span>
          {i.from.length > 0
            ? i.from.map((st) => <StageLink key={st} stage={st} roving />)
            : <span class="fnone">no stage records it</span>}
        </li>
      ))}
    </ul>
  );
}

/** A product's flow: the other stages that record it, and what reads it. */
function Flow({ flow, here }: { flow: ProductFlow; here?: string }) {
  const others = flow.recordedBy.filter((st) => st !== here);
  return (
    <div class="fflow">
      {others.length > 0 && (
        <p class="fflow-line">
          <span class="ffrom">also recorded by</span>
          {others.map((st) => <StageLink key={st} stage={st} />)}
        </p>
      )}
      <p class="fflow-head">Used by</p>
      {flow.uses.length === 0
        ? <p class="fnone">Nothing reads it.</p>
        : (
          <ul class="fflow-uses">
            {usesByStage(flow.uses).map((g) => (
              <li key={g.stage ?? "(any)"}>
                <StageLink stage={g.stage} />
                <span class="fflow-what">
                  {g.uses.map((u, i) => (
                    <Fragment key={i}>
                      {i > 0 && <span class="fflow-sep">·</span>}
                      {u.exits.length > 0
                        ? (
                          <>
                            {u.what} on {u.exits.map((x) => (
                              <StageLink
                                key={x}
                                stage={g.stage}
                                exit={x}
                                short
                              />
                            ))}
                          </>
                        )
                        : u.what}
                    </Fragment>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}

function Group(
  { g, stage, extra, children }: {
    g: ExplorerGroup;
    stage: string;
    extra: ComponentChildren;
    children: ComponentChildren;
  },
) {
  const body = (
    <>
      <FieldRows rows={g.rows} stage={stage} />
      {extra}
      {children}
    </>
  );
  if (g.emptyText !== undefined) {
    return (
      <>
        <h3>{g.title}</h3>
        <details class="fempty">
          <summary>{g.emptyText}</summary>
          {body}
        </details>
      </>
    );
  }
  return (
    <>
      <h3>{g.title}</h3>
      {body}
    </>
  );
}

/** Field rows, each followed by its items' cards when it lists objects;
 * the fields left out with no default come last, collapsed. */
export function FieldRows(
  { rows, stage }: { rows: FieldRow[]; stage?: string },
) {
  const { shown, unset } = splitUnset(rows);
  return (
    <div class="fields">
      <ShownRows rows={shown} stage={stage} />
      {unset.length > 0 && (
        <details class="funset">
          <summary>
            {unset.length} more not set:{" "}
            <span class="names">{unset.map((r) => r.label).join(", ")}</span>
          </summary>
          <ShownRows rows={unset} stage={stage} />
        </details>
      )}
    </div>
  );
}

function ShownRows({ rows, stage }: { rows: FieldRow[]; stage?: string }) {
  return (
    <>
      {rows.map((row) => (
        <Fragment key={row.id}>
          <Row row={row} stage={stage} />
          {row.items !== undefined && row.items.length > 0 && (
            <ul class="fitems">
              {row.items.map((item, i) => (
                <li key={i} class="fitem">
                  <p class="fitem-title">
                    <code>{item.title}</code>
                    {item.declaredBy !== undefined && (
                      <span class="fitem-via">
                        recorded through <code>{item.declaredBy}</code>
                      </span>
                    )}
                  </p>
                  <FieldRows rows={item.rows} />
                  {item.flow !== undefined && (
                    <Flow
                      flow={item.flow}
                      {...(stage !== undefined ? { here: stage } : {})}
                    />
                  )}
                </li>
              ))}
            </ul>
          )}
        </Fragment>
      ))}
    </>
  );
}

/** A field's name: a button that opens the box saying what it does. */
export function FieldName(
  { row, class: cls }: { row: FieldRow; class?: string },
) {
  const open = fieldBox.value;
  const expanded = open?.mode === "field" && open.row.id === row.id;
  return (
    <button
      type="button"
      class={`fname${cls ? ` ${cls}` : ""}`}
      id={nameId(row)}
      tabIndex={-1}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-controls={expanded ? BOX_ID : undefined}
      onClick={(e) => {
        e.stopPropagation();
        toggleBox("field", row, nameId(row));
      }}
    >
      <Label text={row.label} />
    </button>
  );
}

function Row({ row, stage }: { row: FieldRow; stage?: string }) {
  const open = fieldBox.value;
  const opens = valueOpens(row.value);
  const expanded = open?.mode === "value" && open.openerId === valueId(row);
  return (
    <div
      class={`frow${row.value.kind === "unset" ? " unset" : ""}${
        open?.row.id === row.id ? " open" : ""
      }`}
      style={row.depth > 0 ? { "--depth": String(row.depth) } : undefined}
    >
      <FieldName row={row} />
      <span class="fval">
        {opens
          ? (
            <button
              type="button"
              class="fvalbtn"
              id={valueId(row)}
              tabIndex={-1}
              aria-haspopup="dialog"
              aria-expanded={expanded}
              aria-controls={expanded ? BOX_ID : undefined}
              onClick={(e) => {
                e.stopPropagation();
                toggleBox("value", row, valueId(row), fileOf(stage, row));
              }}
            >
              <ValueSummary v={row.value} />
            </button>
          )
          : row.value.kind === "list" && row.value.skills
          ? <Skills row={row} items={row.value.items} />
          : row.inputs !== undefined && row.value.kind === "list"
          ? <Inputs inputs={row.inputs} />
          : <Value v={row.value} />}
        {row.inputs !== undefined && row.value.kind === "map" && (
          <span class="flet-reads">
            <span class="ffrom">reads</span>
            <Inputs inputs={row.inputs} />
          </span>
        )}
        {rowTags(row).map((t) => (
          <span
            key={t}
            class={`ftag${
              t === "default" ? " fdefault" : t === "optional" ? " fopt" : ""
            }`}
          >
            {t}
          </span>
        ))}
      </span>
      <span class="fdesc">{row.field.description}</span>
    </div>
  );
}

/** A stage's skills, each a button that opens its file from the repo. */
function Skills({ row, items }: { row: FieldRow; items: string[] }) {
  const open = fieldBox.value;
  const name = factory.value;
  return (
    <>
      {items.map((skill, i) => {
        const id = `${valueId(row)}-${i}`;
        const expanded = open?.openerId === id;
        return (
          <button
            key={skill}
            type="button"
            class="fvalbtn fskill"
            id={id}
            tabIndex={-1}
            aria-haspopup="dialog"
            aria-expanded={expanded}
            aria-controls={expanded ? BOX_ID : undefined}
            onClick={(e) => {
              e.stopPropagation();
              toggleBox(
                "value",
                row,
                id,
                name === null ? undefined : {
                  url: api(name, "skills", skill),
                  title: skill,
                  kind: "skill",
                },
              );
            }}
          >
            {skill}
          </button>
        );
      })}
    </>
  );
}

/** A dotted path that wraps after its dots, never inside a name. */
function Label({ text }: { text: string }) {
  const parts = text.split(".");
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {i > 0 ? `.${p}` : p}
        </Fragment>
      ))}
    </>
  );
}

/** A value too long for its row, as one line; clicking opens it whole. */
function ValueSummary({ v }: { v: RowValue }) {
  if (v.kind === "prose" && v.ref !== undefined) {
    return (
      <>
        <span class="first">{v.ref}</span>
        <span class="meta">file</span>
      </>
    );
  }
  if (v.kind === "prose") {
    return (
      <>
        <span class="first">{v.firstLine}</span>
        <span class="meta">
          {v.lines} line{v.lines === 1 ? "" : "s"}
          {v.source !== undefined ? ` · ${v.source}` : ""}
        </span>
      </>
    );
  }
  if (v.kind === "schema") {
    return (
      <>
        <span class="first">{v.summary}</span>
        <span class="meta">
          {v.builtIn !== undefined ? "built-in" : "JSON Schema"}
        </span>
      </>
    );
  }
  return <Value v={v} />;
}

function Value({ v }: { v: RowValue }) {
  switch (v.kind) {
    case "unset":
      return <span class="fnone">not set</span>;
    case "default":
      return v.literal ? <code>{v.text}</code> : <span>{v.text}</span>;
    case "code":
      return <code>{v.text}</code>;
    case "count":
      return <span>{v.text}</span>;
    case "object":
      return null;
    case "list":
      return <>{v.items.map((x, i) => <code key={i}>{x}</code>)}</>;
    case "cel":
      return <code class="fcel">{v.text}</code>;
    case "map":
      return (
        <dl class="fmap">
          {v.entries.map((e) => (
            <div key={e.key}>
              <dt>{e.key}</dt>
              <dd>
                <Value v={e.value} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case "schema":
      return <span>{v.summary}</span>;
    case "prose":
      return <span class="fprose">{v.text}</span>;
  }
}

/**
 * The box: left of the inspector panel and over the graph, level with the
 * row that opened it, or across a narrow page. It takes focus when it opens;
 * Escape, its close button or a click elsewhere closes it, and focus goes
 * back to what opened it.
 */
export function FieldBoxView() {
  const box = fieldBox.value;
  const ref = useRef<HTMLDivElement>(null);
  const focusedFor = useRef<FieldBox | null>(null);
  const [place, setPlace] = useState<Placement | null>(null);
  // Placed from the row that opened it, and again whenever its content
  // changes size (a file arriving), so it stays on screen.
  useLayoutEffect(() => {
    const el = ref.current;
    if (box === null || el === null) return;
    const measure = () => {
      const opener = document.getElementById(box.openerId);
      const panel = opener?.closest(".insp");
      if (!opener || !panel) return;
      setPlace(placePopover(
        panel.getBoundingClientRect(),
        opener.getBoundingClientRect(),
        { width: innerWidth, height: innerHeight },
        el.scrollHeight,
        box.file !== undefined && box.mode === "value"
          ? FILE_POPOVER_WIDTH
          : undefined,
      ));
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const child of el.children) observer.observe(child);
    return () => observer.disconnect();
  }, [box]);
  // Focus once it is placed (hidden while it is measured, it can't take
  // it), and only once for each opening.
  useLayoutEffect(() => {
    if (place === null || box === null || focusedFor.current === box) return;
    focusedFor.current = box;
    ref.current?.focus({ preventScroll: true });
  }, [place, box]);
  useLayoutEffect(() => {
    if (box === null) return;
    const outside = (e: PointerEvent) => {
      const t = e.target as Element;
      if (ref.current?.contains(t) || t.closest?.(".fname, .fvalbtn")) return;
      fieldBox.value = null;
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [box]);
  if (box === null) return null;
  const { row, mode, file } = box;
  const showsFile = file !== undefined && mode === "value";
  const style = place === null ? { visibility: "hidden" } : {
    left: `${place.left}px`,
    top: `${place.top}px`,
    width: `${place.width}px`,
    maxHeight: `${place.maxHeight}px`,
  };
  return (
    <div
      id={BOX_ID}
      ref={ref}
      class={`fbox ${place?.side ?? ""}${showsFile ? " fbox-file" : ""}`}
      role="dialog"
      aria-labelledby={`${BOX_ID}-title`}
      tabIndex={-1}
      style={style}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        closeFieldBox();
      }}
    >
      <header>
        <h4 id={`${BOX_ID}-title`}>
          <code>{showsFile ? file.title : row.label}</code>
          <span class="fbox-kind">
            {showsFile
              ? file.kind
              : row.gateType
              ? "gate"
              : mode === "field"
              ? "field"
              : "value"}
          </span>
        </h4>
        <button
          type="button"
          class="fbox-close"
          aria-label="Close"
          onClick={closeFieldBox}
        >
          ×
        </button>
      </header>
      {mode === "field"
        ? <FieldFacts row={row} />
        : showsFile
        ? <FileView key={file.url} file={file} row={row} />
        : <WholeValue row={row} />}
    </div>
  );
}

/** A file the definition names, read from the studio server. */
function FileView(
  { file, row }: { file: NonNullable<FieldBox["file"]>; row: FieldRow },
) {
  const [read, setRead] = useState<
    { text: RefText } | { error: string } | null
  >(null);
  useLayoutEffect(() => {
    let live = true;
    getJson<RefText>(file.url).then(
      (text) => live && setRead({ text }),
      (e: unknown) =>
        live && setRead({ error: e instanceof Error ? e.message : String(e) }),
    );
    return () => {
      live = false;
    };
  }, [file.url]);
  return (
    <>
      {read === null && <p class="muted small">Reading…</p>}
      {read !== null && "error" in read && (
        <p class="fbox-source">{read.error}</p>
      )}
      {read !== null && "text" in read && (
        <>
          <p class="fbox-source">
            {read.text.path !== file.title && <code>{read.text.path}</code>}
            {read.text.also !== undefined && (
              <>
                · also at {read.text.also.map((p) => <code key={p}>{p}</code>)}
              </>
            )}
          </p>
          <DocView
            text={read.text.text}
            markdown={file.kind === "skill" || isMarkdownPath(read.text.path)}
          />
        </>
      )}
      <p class="fbox-more">
        <button
          type="button"
          class="linkish"
          onClick={() => (fieldBox.value = {
            ...fieldBox.value!,
            mode: "field",
          })}
        >
          What is {row.label}?
        </button>
      </p>
    </>
  );
}

/** Copy reference and Show in source for a field with a document path. */
function FieldActions({ row }: { row: FieldRow }) {
  const path = row.path;
  if (path === undefined) return null;
  return (
    <p class="fbox-actions">
      <button
        type="button"
        class="copy"
        onClick={() => void copyFieldReference(path, `field ${row.label}`)}
      >
        ⧉ Copy reference
      </button>
      <button
        type="button"
        class="copy"
        onClick={() => {
          fieldBox.value = null;
          showInSource(path);
        }}
      >
        Show in source
      </button>
    </p>
  );
}

function FieldFacts({ row }: { row: FieldRow }) {
  const f = row.field;
  if (row.gateType) return <p class="fbox-desc">{f.description}</p>;
  const tags = rowTags(row).filter((t) => t !== "default");
  const fallback = f.default !== undefined
    ? <code>{String(f.default)}</code>
    : f.defaultText;
  return (
    <>
      <p class="fbox-desc">{f.description}</p>
      <dl class="fbox-facts">
        <dt>Needed</dt>
        <dd>{tags.join(", ")}</dd>
        {fallback !== undefined && (
          <>
            <dt>Default</dt>
            <dd>{fallback}</dd>
          </>
        )}
        {f.values !== undefined && f.values.length > 1 &&
          f.shape !== "value" && (
          <>
            <dt>Allowed</dt>
            <dd>
              {f.values.map((v) => <code key={String(v)}>{String(v)}</code>)}
            </dd>
          </>
        )}
        {f.modes !== undefined && (
          <>
            <dt>Modes</dt>
            <dd>{f.modes.join(", ")} stages only</dd>
          </>
        )}
        <dt>Here</dt>
        <dd>
          {valueOpens(row.value)
            ? (
              <button
                type="button"
                class="copy"
                onClick={() => (fieldBox.value = {
                  ...fieldBox.value!,
                  mode: "value",
                })}
              >
                Show the value
              </button>
            )
            : <Value v={row.value} />}
        </dd>
      </dl>
      <FieldActions row={row} />
    </>
  );
}

function WholeValue({ row }: { row: FieldRow }) {
  const v = row.value;
  return (
    <>
      {v.kind === "prose" && (
        <>
          {v.source !== undefined && (
            <p class="fbox-source">
              From <code>{v.source}</code>
            </p>
          )}
          <DocView text={v.text} markdown />
        </>
      )}
      {v.kind === "schema" && v.builtIn !== undefined && (
        <p class="fbox-source">
          Nothing is written here, so stagecraft checks the payload against{" "}
          {v.builtIn}.
        </p>
      )}
      {v.kind === "schema" && v.alsoBuiltIn !== undefined && (
        <p class="fbox-source">
          The payload is also checked against {v.alsoBuiltIn}.
        </p>
      )}
      {v.kind === "schema" && <SchemaView schema={v.schema} />}
      {v.kind !== "prose" && v.kind !== "schema" && <Value v={v} />}
      <FieldActions row={row} />
      <p class="fbox-more">
        <button
          type="button"
          class="linkish"
          onClick={() => (fieldBox.value = {
            ...fieldBox.value!,
            mode: "field",
          })}
        >
          What is {row.label}?
        </button>
      </p>
    </>
  );
}

function SchemaView({ schema }: { schema: unknown }) {
  const outline = schemaOutline(schema);
  return (
    <>
      <p class="schema-sum">{outline.summary}</p>
      {outline.description && <p class="fbox-desc">{outline.description}</p>}
      {outline.fields.length > 0
        ? <SchemaNodes nodes={outline.fields} />
        : <p class="muted small">No fields declared.</p>}
    </>
  );
}

function SchemaNodes({ nodes }: { nodes: OutlineNode[] }) {
  return (
    <ul class="schema-tree">
      {nodes.map((n) => (
        <li key={n.name}>
          <div class="sn-head">
            <code>{n.name}</code>
            <span class="sn-type">{n.type}</span>
            {n.required && <span class="ftag">required</span>}
          </div>
          {n.description && <p class="sn-desc">{n.description}</p>}
          {n.notes.length > 0 && <p class="sn-notes">{n.notes.join(" · ")}</p>}
          {n.children.length > 0 && <SchemaNodes nodes={n.children} />}
        </li>
      ))}
    </ul>
  );
}
