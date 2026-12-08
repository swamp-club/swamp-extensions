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

import type { CSSProperties } from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { Fragment, type ReactNode as ComponentChildren } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { signal } from "@preact/signals-core";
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
  useSignals();
  if (!markdown) return <pre className="fbox-pre" tabIndex={0}>{text}</pre>;
  const source = showSource.value;
  const { fields, body } = splitFrontMatter(text);
  return (
    <>
      <div className="fbox-switch" role="group" aria-label="Show as">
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
        ? <pre className="fbox-pre" tabIndex={0}>{text}</pre>
        : (
          <div className="fbox-doc">
            {fields.length > 0 && (
              <dl className="fbox-front">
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
export function onFieldKey(
  e: Pick<
    KeyboardEvent,
    | "key"
    | "target"
    | "preventDefault"
    | "stopPropagation"
    | "shiftKey"
    | "altKey"
    | "ctrlKey"
    | "metaKey"
  >,
  root: HTMLElement | null,
) {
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
  useSignals();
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
      className={`explorer${describeAll.value ? " describe-all" : ""}`}
      aria-label="Stage fields"
    >
      <div className="explorer-bar">
        <span className="fhint">Click a field's name for what it does</span>
        <button
          type="button"
          className="copy"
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
            ? <p className="fskip">{skipped}</p>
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
  useSignals();
  return (
    <>
      <h3>Findings</h3>
      <ul className="sfindings">
        {findings.map((f, i) => (
          <li key={i} className={`sf-${f.severity}`}>
            <button
              type="button"
              className="sf-pick"
              onClick={() => select(findingTarget(f))}
            >
              <span className="sf-sev">{f.severity}</span>
              <span className="sf-code">{f.code}</span>
              <span className="sf-msg">{f.message}</span>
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
  useSignals();
  const label = exit !== undefined
    ? short ? `→ ${exit}` : `${stage ?? "any stage"} → ${exit}`
    : stage ?? "any stage";
  return (
    <button
      type="button"
      className="flink"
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
  useSignals();
  return (
    <ul className="finputs">
      {inputs.map((i) => (
        <li key={i.name}>
          <code>{i.name}</code>
          <span className="ffrom">from</span>
          {i.from.length > 0
            ? i.from.map((st) => <StageLink key={st} stage={st} roving />)
            : <span className="fnone">no stage records it</span>}
        </li>
      ))}
    </ul>
  );
}

/** A product's flow: the other stages that record it, and what reads it. */
function Flow({ flow, here }: { flow: ProductFlow; here?: string }) {
  useSignals();
  const others = flow.recordedBy.filter((st) => st !== here);
  return (
    <div className="fflow">
      {others.length > 0 && (
        <p className="fflow-line">
          <span className="ffrom">also recorded by</span>
          {others.map((st) => <StageLink key={st} stage={st} />)}
        </p>
      )}
      <p className="fflow-head">Used by</p>
      {flow.uses.length === 0
        ? <p className="fnone">Nothing reads it.</p>
        : (
          <ul className="fflow-uses">
            {usesByStage(flow.uses).map((g) => (
              <li key={g.stage ?? "(any)"}>
                <StageLink stage={g.stage} />
                <span className="fflow-what">
                  {g.uses.map((u, i) => (
                    <Fragment key={i}>
                      {i > 0 && <span className="fflow-sep">·</span>}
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
  useSignals();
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
        <details className="fempty">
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
  useSignals();
  const { shown, unset } = splitUnset(rows);
  return (
    <div className="fields">
      <ShownRows rows={shown} stage={stage} />
      {unset.length > 0 && (
        <details className="funset">
          <summary>
            {unset.length} more not set:{" "}
            <span className="names">
              {unset.map((r) => r.label).join(", ")}
            </span>
          </summary>
          <ShownRows rows={unset} stage={stage} />
        </details>
      )}
    </div>
  );
}

function ShownRows({ rows, stage }: { rows: FieldRow[]; stage?: string }) {
  useSignals();
  return (
    <>
      {rows.map((row) => (
        <Fragment key={row.id}>
          <Row row={row} stage={stage} />
          {row.items !== undefined && row.items.length > 0 && (
            <ul className="fitems">
              {row.items.map((item, i) => (
                <li key={i} className="fitem">
                  <p className="fitem-title">
                    <code>{item.title}</code>
                    {item.declaredBy !== undefined && (
                      <span className="fitem-via">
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
  { row, className: cls }: { row: FieldRow; className?: string },
) {
  useSignals();
  const open = fieldBox.value;
  const expanded = open?.mode === "field" && open.row.id === row.id;
  return (
    <button
      type="button"
      className={`fname${cls ? ` ${cls}` : ""}`}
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
  useSignals();
  const open = fieldBox.value;
  const opens = valueOpens(row.value);
  const expanded = open?.mode === "value" && open.openerId === valueId(row);
  return (
    <div
      className={`frow${row.value.kind === "unset" ? " unset" : ""}${
        open?.row.id === row.id ? " open" : ""
      }`}
      style={row.depth > 0
        ? { "--depth": String(row.depth) } as CSSProperties
        : undefined}
    >
      <FieldName row={row} />
      <span className="fval">
        {opens
          ? (
            <button
              type="button"
              className="fvalbtn"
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
          <span className="flet-reads">
            <span className="ffrom">reads</span>
            <Inputs inputs={row.inputs} />
          </span>
        )}
        {rowTags(row).map((t) => (
          <span
            key={t}
            className={`ftag${
              t === "default" ? " fdefault" : t === "optional" ? " fopt" : ""
            }`}
          >
            {t}
          </span>
        ))}
      </span>
      <span className="fdesc">{row.field.description}</span>
    </div>
  );
}

/** A stage's skills, each a button that opens its file from the repo. */
function Skills({ row, items }: { row: FieldRow; items: string[] }) {
  useSignals();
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
            className="fvalbtn fskill"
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
  useSignals();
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
  useSignals();
  if (v.kind === "prose" && v.ref !== undefined) {
    return (
      <>
        <span className="first">{v.ref}</span>
        <span className="meta">file</span>
      </>
    );
  }
  if (v.kind === "prose") {
    return (
      <>
        <span className="first">{v.firstLine}</span>
        <span className="meta">
          {v.lines} line{v.lines === 1 ? "" : "s"}
          {v.source !== undefined ? ` · ${v.source}` : ""}
        </span>
      </>
    );
  }
  if (v.kind === "schema") {
    return (
      <>
        <span className="first">{v.summary}</span>
        <span className="meta">
          {v.builtIn !== undefined ? "built-in" : "JSON Schema"}
        </span>
      </>
    );
  }
  return <Value v={v} />;
}

function Value({ v }: { v: RowValue }) {
  useSignals();
  switch (v.kind) {
    case "unset":
      return <span className="fnone">not set</span>;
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
      return <code className="fcel">{v.text}</code>;
    case "map":
      return (
        <dl className="fmap">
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
      return <span className="fprose">{v.text}</span>;
  }
}

/**
 * The box: left of the inspector panel and over the graph, level with the
 * row that opened it, or across a narrow page. It takes focus when it opens;
 * Escape, its close button or a click elsewhere closes it, and focus goes
 * back to what opened it.
 */
export function FieldBoxView() {
  useSignals();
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
  const style: CSSProperties = place === null ? { visibility: "hidden" } : {
    left: `${place.left}px`,
    top: `${place.top}px`,
    width: `${place.width}px`,
    maxHeight: `${place.maxHeight}px`,
  };
  return (
    <div
      id={BOX_ID}
      ref={ref}
      className={`fbox ${place?.side ?? ""}${showsFile ? " fbox-file" : ""}`}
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
          <span className="fbox-kind">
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
          className="fbox-close"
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
  useSignals();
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
      {read === null && <p className="muted small">Reading…</p>}
      {read !== null && "error" in read && (
        <p className="fbox-source">{read.error}</p>
      )}
      {read !== null && "text" in read && (
        <>
          <p className="fbox-source">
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
      <p className="fbox-more">
        <button
          type="button"
          className="linkish"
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
  useSignals();
  const path = row.path;
  if (path === undefined) return null;
  return (
    <p className="fbox-actions">
      <button
        type="button"
        className="copy"
        onClick={() => void copyFieldReference(path, `field ${row.label}`)}
      >
        ⧉ Copy reference
      </button>
      <button
        type="button"
        className="copy"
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
  useSignals();
  const f = row.field;
  if (row.gateType) return <p className="fbox-desc">{f.description}</p>;
  const tags = rowTags(row).filter((t) => t !== "default");
  const fallback = f.default !== undefined
    ? <code>{String(f.default)}</code>
    : f.defaultText;
  return (
    <>
      <p className="fbox-desc">{f.description}</p>
      <dl className="fbox-facts">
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
                className="copy"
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
  useSignals();
  const v = row.value;
  return (
    <>
      {v.kind === "prose" && (
        <>
          {v.source !== undefined && (
            <p className="fbox-source">
              From <code>{v.source}</code>
            </p>
          )}
          <DocView text={v.text} markdown />
        </>
      )}
      {v.kind === "schema" && v.builtIn !== undefined && (
        <p className="fbox-source">
          Nothing is written here, so stagecraft checks the payload against{" "}
          {v.builtIn}.
        </p>
      )}
      {v.kind === "schema" && v.alsoBuiltIn !== undefined && (
        <p className="fbox-source">
          The payload is also checked against {v.alsoBuiltIn}.
        </p>
      )}
      {v.kind === "schema" && <SchemaView schema={v.schema} />}
      {v.kind !== "prose" && v.kind !== "schema" && <Value v={v} />}
      <FieldActions row={row} />
      <p className="fbox-more">
        <button
          type="button"
          className="linkish"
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
  useSignals();
  const outline = schemaOutline(schema);
  return (
    <>
      <p className="schema-sum">{outline.summary}</p>
      {outline.description && <p className="fbox-desc">{outline.description}
      </p>}
      {outline.fields.length > 0
        ? <SchemaNodes nodes={outline.fields} />
        : <p className="muted small">No fields declared.</p>}
    </>
  );
}

function SchemaNodes({ nodes }: { nodes: OutlineNode[] }) {
  useSignals();
  return (
    <ul className="schema-tree">
      {nodes.map((n) => (
        <li key={n.name}>
          <div className="sn-head">
            <code>{n.name}</code>
            <span className="sn-type">{n.type}</span>
            {n.required && <span className="ftag">required</span>}
          </div>
          {n.description && <p className="sn-desc">{n.description}</p>}
          {n.notes.length > 0 && (
            <p className="sn-notes">{n.notes.join(" · ")}</p>
          )}
          {n.children.length > 0 && <SchemaNodes nodes={n.children} />}
        </li>
      ))}
    </ul>
  );
}
