/// <reference lib="dom" />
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
// The page's state, as signals, and the actions that change it. Components
// read signals and call actions; nothing else writes them.

import { batch, computed, effect, signal } from "@preact/signals-core";
import {
  changedSince,
  fingerprints,
  markSeen,
  parseSeen,
  type Seen,
} from "./changes.ts";
import {
  ANY_ID,
  chooseOrientation,
  layout,
  type Orientation,
} from "./layout.ts";
import {
  type IncludedFile,
  loadDefinition,
  type Loaded,
  type Located,
} from "./model.ts";
import type { StudioSource } from "./broker_source.ts";
import { applyTheme } from "./theme_apply.ts";
import { navModel } from "./nav.ts";
import {
  parseRoute,
  type Route,
  routeHref,
  routePath,
  sameRoute,
} from "./route.ts";
import { inFile, itemReferenceLine, referenceLine } from "./reference.ts";
import { follow, type Target, targetKey } from "./selection.ts";
import {
  branch,
  entryYaml,
  overlay,
  payloadCatalogue,
  placeholderOverrides,
  play,
  type Played,
  runAll,
  type ScenarioRun,
  toScenarioEntry,
  type Walk,
  walkScenario,
} from "./simulate.ts";
import type { ScenarioStep } from "../../extensions/models/_lib/engine/scenario.ts";
import type {
  BoardCard,
  TicketsResponse,
  WorkItemProblem,
} from "../../extensions/models/_lib/engine/studio_cards.ts";
import { type BoardFilter, NO_FILTER } from "./board.ts";
import type { FactoryDefinition } from "../../extensions/models/_lib/engine/definition_schema.ts";
import type { DesignView } from "../../extensions/models/_lib/engine/design_view.ts";
import {
  copyIsCurrent,
  hasTicket,
  type Item,
  itemOverlay,
  loadItem,
  pinnedDiffers,
  replay,
  runAsScenario,
  type RunMark,
  runMark,
  type TicketResponse,
  titleOf,
  type WorkItemResponse,
} from "./work_item.ts";
import type { PayloadVersion } from "../../extensions/models/_lib/engine/studio_item_types.ts";
import { currentCycle } from "../../extensions/models/_lib/engine/run_record.ts";

export interface FactoryEntry {
  name: string;
  path: string | null;
  error?: string;
}

export interface FileText {
  path: string;
  text: string;
  digest: string;
  /** The files the definition includes, read by the server; absent from a
   * remote serve. */
  includes?: IncludedFile[];
}

export type StudioEvent =
  | { kind: "factories" }
  | { kind: "definition"; factory: string }
  | { kind: "work-items"; factory: string }
  | { kind: "work-item"; key: string }
  | { kind: "tickets"; factory: string }
  | { kind: "readable" }
  | { kind: "theme" };

type OkLoaded = Extract<Loaded, { ok: true }>;

/** The view shown: a factory view, one work item, or one ticket. */
export type Mode = Route["view"];
export type PanelTab = "inspect" | "findings" | "source";
export type SimTab = "run" | "journal" | "metrics" | "scenarios";
export type ItemTab = "now" | "timeline" | "metrics" | "ticket" | "scenario";

const PICK_KEY = "stagecraft-studio.factory";
const SEEN_KEY = "stagecraft-studio.seen.";

// --- signals -------------------------------------------------------------------

export const factories = signal<FactoryEntry[]>([]);
export const factory = signal<string | null>(null);
/** Why the factory list or the definition could not be shown. */
export const sourceError = signal<string | null>(null);
export const live = signal(false);
export const flashText = signal<string | null>(null);
export const mode = signal<Mode>("design");
/** The work item a /w/<key> address names. */
export const workItemKey = signal<string | null>(null);
/** The ticket a /f/<factory>/ticket/<id> address names. */
export const ticketAt = signal<{ factory: string; id: string } | null>(null);

// The work-item page.
/** The work item as last read; null before the first read, or for another
 * key. */
export const workItem = signal<Item | null>(null);
/** Why the work item could not be read: no such key, or its records. */
export const workItemError = signal<string | null>(null);
/** The panel's tab; Ticket when a newly opened work item names a ticket. */
export const itemTab = signal<ItemTab>("now");
/** The work item's ticket, as its tracker last recorded it; read when the
 * Ticket tab opens and on Refresh, never on a timer. */
export const itemTicket = signal<
  { key: string; data: TicketResponse; at: number } | null
>(null);
export const itemTicketError = signal<string | null>(null);
/** The timeline entry picked, by journal index; its stage is lit. */
export const itemEntry = signal<number | null>(null);
/** The run as a scenario entry, with what it left out and whether it
 * replays to where the run is; null until worked out. */
export const itemCopy = signal<
  {
    /** The page's run when the copy was asked for, and the payload read's
     * own run it was made from (see copyIsCurrent). */
    asked: RunMark;
    made: RunMark;
    text: string;
    notes: string[];
    passed: boolean;
    problem: string | null;
  } | null
>(null);

// The Board.
/** The factory's work items as last read; null before the first read. */
export const board = signal<
  { factory: string; items: BoardCard[]; problems: WorkItemProblem[] } | null
>(null);
export const boardError = signal<string | null>(null);
export const boardFilter = signal<BoardFilter>(NO_FILTER);
export const showFinished = signal(false);
/** The factory's tickets with no work item, read with the board; null
 * before the first read. */
export const tickets = signal<
  { factory: string; data: TicketsResponse } | null
>(null);
export const ticketsError = signal<string | null>(null);
/** Whether the Board shows the Claimed column. */
export const showClaimed = signal(false);

// The ticket page.
/** The ticket as last read; null before the first read, or for another. */
export const ticketPage = signal<
  { factory: string; id: string; data: TicketResponse } | null
>(null);
export const ticketPageError = signal<string | null>(null);
/** How many cards each column shows, where Show more was pressed. */
export const shown = signal<Record<string, number>>({});
/** The Board columns showing no cards that a person opened from a rail. */
export const openedCols = signal<ReadonlySet<string>>(new Set());
/** The time cards measure against; ticks so durations stay current. */
export const clock = signal(Date.now());
export const panelTab = signal<PanelTab>("inspect");
export const sourceScope = signal<"stage" | "file">("stage");
/** A field the Source tab marks, from the field box's Show in source; any
 * selection clears it. */
export const sourceField = signal<string | null>(null);

/** The file as last read, checked or not. */
export const loaded = signal<Loaded | null>(null);
/** The last version that passed the schema; the graph draws this one. */
export const good = signal<OkLoaded | null>(null);
export const selection = signal<Target | null>(null);
/** A finding's trace, walked on the graph, and how far the walk has got. */
export const trace = signal<{ stages: string[]; step: number } | null>(null);
export const seen = signal<Seen | null>(null);
export const zoom = signal(1);

// Simulate mode.
/** Every saved scenario of the factory, as last run; null before the first. */
export const runs = signal<ScenarioRun[] | null>(null);
/** The scenario played, or the one the walk branched from. */
export const scenario = signal<string | null>(null);
export const frameIndex = signal(0);
export const playing = signal(false);
export const speed = signal(1);
export const simTab = signal<SimTab>("run");
/** The person's own walk, when they have branched from a frame. */
export const walk = signal<Walk | null>(null);
/** The walk as last played, on the definition as it is now. */
export const walkPlayed = signal<Played | null>(null);
/** Why the walk could not run on the engine, when it could not. */
export const walkError = signal<string | null>(null);
/** The walk `walkPlayed` and `walkError` are for. */
const walkSettled = signal<Walk | null>(null);
/** The walk as a scenario entry, re-run on its own to say if it passes. */
export const copyEntry = signal<
  {
    text: string;
    passed: boolean;
    failures: string[];
    /** Stages overridden with the placeholder note still on. */
    placeholders: string[];
  } | null
>(null);

// --- derived -------------------------------------------------------------------

/**
 * The saved scenarios in the factory's model definition file, which also
 * holds its definition: read with it, from the last load.
 */
export const scenarios = computed(() => loaded.value?.scenarios ?? null);

/** The picked scenario's text, as the file holds it. */
export const scenarioText = computed(() =>
  scenarios.value?.find((s) => s.name === scenario.value)?.text ?? null
);

/** The picked scenario's run. */
export const currentRun = computed(() =>
  runs.value?.find((r) => r.name === scenario.value) ?? null
);

/** A step taken, not yet played on the engine: the page waits for it. */
export const walkPending = computed(() =>
  walk.value !== null && good.value !== null &&
  walkSettled.value !== walk.value
);

/**
 * The frames played: the walk's when there is one, else the scenario's. While
 * a step plays, the frames it replaces stay, shown pending: the walk's before
 * the step, or on a first step the scenario's it branched from.
 */
export const frames = computed(() => {
  const r = currentRun.value;
  const base = r?.ok ? r.played.frames : [];
  if (walk.value === null) return base;
  return walkPlayed.value?.frames ?? (walkPending.value ? base : []);
});

/** The frame the Run, Journal and Metrics tabs show: the scenario's, or on a
 * work item's page, the work item as it is now. */
export const frame = computed(() =>
  mode.value === "work-item"
    ? workItem.value?.frame ?? null
    : frames.value[frameIndex.value] ?? null
);

export const catalogue = computed(() => payloadCatalogue(runs.value ?? []));

/** What the graph draws over the definition: a scenario's frame in
 * Simulate mode, the work item as it is on its page. */
export const simOverlay = computed(() => {
  if (mode.value === "simulate") {
    return overlay(frames.value, frameIndex.value);
  }
  const item = workItem.value;
  return mode.value === "work-item" && item !== null ? itemOverlay(item) : null;
});

/** A definition as the graph draws it. */
export interface Drawn {
  /** Changes when another definition is drawn, so the graph fits anew. */
  file: string;
  definition: FactoryDefinition;
  view: DesignView;
  findings: Located[];
}

/**
 * The definition the graph and panels draw: the factory's last good one, or
 * on a work item's page the one it pinned, which may be older.
 */
export const drawn = computed<Drawn | null>(() => {
  if (mode.value !== "work-item") return good.value;
  const item = workItem.value;
  return item === null ? null : {
    file: `/w/${item.data.run.key}@${item.data.pinned.digest}`,
    definition: item.definition,
    view: item.view,
    // The pinned copy is drawn as it ran; its findings are the file's
    // business, shown in Design mode.
    findings: [],
  };
});

/**
 * Which way the graph is drawn (swamp-club #3380): a person's choice, or
 * auto, where the graph picks across or down for its pane's width.
 */
export type OrientationSetting = "auto" | Orientation;
const ORIENT_KEY = "stagecraft-studio.orientation";
function readOrientation(): OrientationSetting {
  const v = read(ORIENT_KEY);
  return v === "across" || v === "down" ? v : "auto";
}
export const orientationSetting = signal<OrientationSetting>(
  readOrientation(),
);
/** What auto picked, last time the pane was measured. */
export const autoOrientation = signal<Orientation>("across");
export const orientation = computed<Orientation>(() =>
  orientationSetting.value === "auto"
    ? autoOrientation.value
    : orientationSetting.value
);
export function setOrientation(setting: OrientationSetting) {
  orientationSetting.value = setting;
  write(ORIENT_KEY, setting);
}

/**
 * The colour theme: a person's choice, or system, which follows the
 * operating system's light or dark setting. The page's root carries the one
 * in effect as data-theme, which the stylesheet reads.
 */
export type ThemeSetting = "system" | "light" | "dark";
// theme.js reads the same key before the first paint.
const THEME_KEY = "stagecraft-studio.theme";
function readTheme(): ThemeSetting {
  const v = read(THEME_KEY);
  return v === "light" || v === "dark" ? v : "system";
}
export const themeSetting = signal<ThemeSetting>(readTheme());
const prefersLight = globalThis.matchMedia?.("(prefers-color-scheme: light)");
/** What the operating system asks for; exported for the tests. */
export const systemLight = signal(prefersLight?.matches ?? false);
prefersLight?.addEventListener("change", (e) => {
  systemLight.value = e.matches;
});
/**
 * The dashboard's light or dark, when the studio runs as a swamp app: it
 * picks the studio's palette, and the studio's own switch is hidden.
 */
export const hostTheme = signal<"light" | "dark" | null>(null);

/** The dashboard's light or dark changed. */
export function setHostTheme(mode: "light" | "dark") {
  hostTheme.value = mode;
}
export const theme = computed<"light" | "dark">(() =>
  hostTheme.value ??
    (themeSetting.value === "system"
      ? systemLight.value ? "light" : "dark"
      : themeSetting.value)
);
effect(() => {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = theme.value;
  }
});
export function setTheme(setting: ThemeSetting) {
  themeSetting.value = setting;
  write(THEME_KEY, setting);
}

/** The drawn definition laid out both ways: auto compares their fits. */
export const layouts = computed(() => {
  const g = drawn.value;
  return g === null ? null : {
    across: layout(g.definition, g.view),
    down: layout(g.definition, g.view, "down"),
  };
});

/** The definition autoOrientation was last picked for. */
let pickedFor: string | null = null;

/** Forget which definition autoOrientation was picked for. For tests. */
export function resetPickedFor() {
  pickedFor = null;
}

/**
 * Auto: pick across or down for the drawn definition in a pane this size.
 * The choice holds (hysteresis) only while the same definition is drawn:
 * another one starts from across, as it would on a fresh page, so how a
 * factory is drawn never depends on the one viewed before it.
 */
export function pickOrientation(pane: { width: number; height: number }) {
  const both = layouts.value;
  if (both === null || orientationSetting.value !== "auto") return;
  // A pane hidden while mounted measures nothing: every fit would clamp to
  // the least zoom and read across. Keep the choice until it is shown.
  if (pane.width <= 0 || pane.height <= 0) return;
  const file = drawn.value?.file ?? null;
  const current = pickedFor === file ? autoOrientation.value : "across";
  pickedFor = file;
  autoOrientation.value = chooseOrientation(
    both.across,
    both.down,
    pane,
    current,
  );
}

/** The layout the graph draws. Lanes and flow are the same either way, so
 * the Board's column order and the selection do not depend on it. */
export const graph = computed(() => layouts.value?.[orientation.value] ?? null);

export const nav = computed(() => {
  const g = drawn.value, l = graph.value;
  return g === null || l === null ? null : navModel(g.definition, l);
});

/** Whether the work item is drawn on an older definition than the file's. */
export const pinnedIsOlder = computed(() => {
  const item = workItem.value, g = good.value;
  return item !== null && g !== null &&
    factory.value === item.data.run.factory &&
    pinnedDiffers(item, g.view.digest);
});

/**
 * The graph shows the last version that passed, not the file as it is: the
 * file fails the schema, or could not be read or checked at all.
 */
export const stale = computed(() =>
  good.value !== null &&
  (loaded.value === null ? sourceError.value !== null : !loaded.value.ok)
);

export const fingerprintsNow = computed(() =>
  good.value === null ? null : fingerprints(good.value.definition)
);

export const changed = computed(() => {
  const now = fingerprintsNow.value;
  return now === null ? new Set<string>() : changedSince(seen.value, now);
});

// --- storage -------------------------------------------------------------------
// Private windows and blocked storage throw; the page works without it.

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the marks just last as long as the page.
  }
}

export const rememberedFactory = () => read(PICK_KEY);

// --- the server ------------------------------------------------------------------

// --- the source -------------------------------------------------------------------
// The page reads through one source: its /api routes and live updates,
// answered in the page over swamp app requests (broker_source.ts). The app
// entry sets it before the page starts.

let source: StudioSource | null = null;

/** Sets what the page reads through; called once, before startStudio. */
export function setStudioSource(next: StudioSource) {
  source = next;
}

function studioSource(): StudioSource {
  if (source === null) throw new Error("the studio has no source to read");
  return source;
}

export async function getJson<T>(path: string): Promise<T> {
  const res = await studioSource().get(path);
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.error ?? `${res.status} ${res.statusText}`);
  }
  if (body === null) throw new Error(`${path} did not answer with JSON`);
  return body as T;
}

export const api = (...parts: string[]) =>
  `/api/factories/${parts.map(encodeURIComponent).join("/")}`;

const message = (e: unknown) => e instanceof Error ? e.message : String(e);

// --- actions ---------------------------------------------------------------------

let flashTimer: ReturnType<typeof setTimeout> | undefined;
export function flash(text: string) {
  flashText.value = text;
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => (flashText.value = null), 4000);
}

function saveSeen(value: Seen) {
  seen.value = value;
  const name = factory.value;
  if (name !== null) write(SEEN_KEY + name, JSON.stringify(value));
}

/** Mark stages as seen: the given ones, or all of them. */
export function markStagesSeen(ids: string[] | "all") {
  const now = fingerprintsNow.value;
  if (now === null) return;
  saveSeen(markSeen(seen.value, now, ids));
}

/** The tile a target sits on, for its changed mark. */
function tileOf(target: Target | null): string | null {
  if (target === null || target.kind === "finding") return null;
  if (target.kind === "any" || target.stage === null) return ANY_ID;
  return target.stage;
}

export function select(target: Target | null) {
  batch(() => {
    selection.value = target;
    sourceField.value = null;
    // A stage, exit or gate picked on the graph is explained by the inspector.
    if (
      target !== null && target.kind !== "finding" &&
      panelTab.value === "findings"
    ) {
      panelTab.value = "inspect";
    }
    if (target?.kind !== "finding") trace.value = null;
    const tile = tileOf(target);
    if (tile !== null && changed.value.has(tile)) markStagesSeen([tile]);
  });
}

/** Put a line on the clipboard, and say so. */
/** Copy reference for one field: the file, the field's path in it, and what
 * it is, as `referenceLine` gives a stage or an exit. */
export async function copyFieldReference(path: string, what: string) {
  const g = good.value;
  if (g === null) return;
  await copyLine(`${g.file} ${inFile(path)} (${what})`);
}

/** Opens the Source tab on one field's lines. */
export function showInSource(path: string) {
  batch(() => {
    sourceField.value = path;
    sourceScope.value = "file";
    panelTab.value = "source";
  });
}

/**
 * Text to copy that the clipboard refused, shown selected in a box for the
 * person to copy with the keyboard: a swamp app's frame may not write the
 * clipboard (copy_box.tsx).
 */
export const copyFallback = signal<{ text: string; what: string } | null>(
  null,
);

/** Puts text on the clipboard and says so, or opens the copy box. */
async function copyText(text: string, what: string, done: string) {
  try {
    await navigator.clipboard.writeText(text);
    flash(done);
  } catch {
    copyFallback.value = { text, what };
  }
}

export async function copyLine(line: string) {
  await copyText(line, "Reference", `Copied: ${line}`);
}

export async function copyReference(target: Target) {
  if (mode.value === "work-item") {
    const item = workItem.value;
    if (item !== null) {
      await copyLine(
        itemReferenceLine(itemFacts(item), item.definition, target),
      );
    }
    return;
  }
  const g = good.value;
  if (g === null) return;
  await copyLine(referenceLine(g.file, g.definition, target, g.view.findings));
}

/** The work item and where it is, for its reference line. */
function itemFacts(item: Item) {
  const run = item.data.run;
  return {
    key: run.key,
    title: titleOf(run),
    factory: run.factory,
    stage: run.stage,
    cycle: currentCycle(run),
  };
}

/** Asks for a scenario copy so far; the latest is the one that writes. */
let copyAsks = 0;

/**
 * Work out the run as a scenario entry and replay it on the pinned
 * definition, once per run as far as its journal goes: a live re-read that
 * leaves the journal as it was keeps the copy, and one that adds to it makes
 * the copy again.
 */
export async function prepareItemCopy() {
  const item = workItem.value;
  if (item === null) return;
  const c = itemCopy.value;
  if (c !== null && copyIsCurrent(c, item.data.run)) return;
  const asked = runMark(item.data.run);
  // Only the latest ask writes: an earlier one finishing late would leave a
  // copy of a run the page has moved past, and nothing would ask again.
  const ask = ++copyAsks;
  const superseded = () =>
    ask !== copyAsks || workItem.value?.data.run.key !== asked.key;
  // The payloads are read only here: a live re-read of the page skips them.
  // The copy is made from that read's own run, so run and payloads agree.
  let payloads: PayloadVersion[];
  let source: Item;
  try {
    const read = await getJson<WorkItemResponse>(
      `/api/work-items/${encodeURIComponent(asked.key)}?payloads=1`,
    );
    payloads = read.payloads ?? [];
    source = loadItem(read);
  } catch (e) {
    if (!superseded()) {
      itemCopy.value = {
        asked,
        made: asked,
        text: "",
        notes: [],
        passed: false,
        problem: `could not read the product payloads: ${message(e)}`,
      };
    }
    return;
  }
  if (superseded()) return;
  const { entry, notes } = runAsScenario(source, payloads);
  const { passed, problem } = await replay(source, entry);
  if (superseded()) return;
  itemCopy.value = {
    asked,
    made: runMark(source.data.run),
    text: entryYaml(entry),
    notes,
    passed,
    problem,
  };
}

/** Copy the run as a scenario entry, for the agent to save. */
export async function copyItemScenario() {
  const c = itemCopy.value;
  if (c === null) return;
  await copyText(
    c.text,
    "The run as a scenario entry",
    "Copied the run as a scenario entry",
  );
}

/** Pick a timeline entry: its stage is selected on the graph. */
export function pickEntry(index: number) {
  const item = workItem.value;
  const e = item?.data.run.journal[index];
  if (e === undefined) return;
  itemEntry.value = index;
  const stage = e.type === "advanced" ? e.to : e.stage;
  if (item!.definition.stages.some((s) => s.id === stage)) {
    select({ kind: "stage", stage });
  }
}

/** Copy reference for the work item itself, at its current stage. */
export async function copyItemReference() {
  const item = workItem.value;
  if (item !== null) await copyLine(itemReferenceLine(itemFacts(item)));
}

export async function loadFactories(asked: string | null = null) {
  const found = await getJson<{ factories: FactoryEntry[] }>("/api/factories");
  factories.value = found.factories;
  if (asked !== null && !found.factories.some((f) => f.name === asked)) {
    flash(`no factory named '${asked}'`);
  }
  const wanted = factory.value ?? asked ?? rememberedFactory();
  const pick = found.factories.find((f) => f.name === wanted)?.name ??
    found.factories[0]?.name ?? null;
  if (pick === null) {
    factory.value = null;
    loaded.value = null;
    good.value = null;
    sourceError.value =
      "No factories in this repo yet. Create one with swamp behavior create " +
      "@swamp/stagecraft/factory <name> --global-arg " +
      "tracker=<tracker>, then write its definition under " +
      "globalArguments.definition in its model definition file.";
  }
  return pick;
}

// A reload while one is in flight asks for one more after it, never more.
let loading: Promise<void> | null = null;
let again = false;

export function loadDefinitionFile(): Promise<void> {
  if (loading !== null) {
    again = true;
    return loading;
  }
  loading = (async () => {
    do {
      again = false;
      if (await readDefinition()) await runSimulation();
    } while (again);
  })().finally(() => (loading = null));
  return loading;
}

/** Read and check the file; true when it passed and Simulate should re-run. */
async function readDefinition(): Promise<boolean> {
  const name = factory.value;
  if (name === null) return false;
  let file: FileText;
  try {
    file = await getJson<FileText>(api(name));
  } catch (e) {
    if (factory.value !== name) return false;
    batch(() => {
      sourceError.value = message(e);
      loaded.value = null;
    });
    return false;
  }
  let result: Loaded;
  try {
    result = await loadDefinition(file.path, file.text, file.includes);
  } catch (e) {
    // The schema passed but the analysis threw: say so, and keep the last
    // good graph, marked stale.
    if (factory.value !== name) return false;
    batch(() => {
      sourceError.value = `${file.path} could not be checked: ${message(e)}`;
      loaded.value = null;
    });
    return false;
  }
  if (factory.value !== name) return false;
  batch(() => {
    sourceError.value = null;
    loaded.value = result;
    if (!result.ok) return;
    good.value = result;
    if (seen.value === null) {
      // The first look at this factory in this browser: nothing is changed.
      saveSeen(
        markSeen(
          parseSeen(read(SEEN_KEY + name)),
          fingerprints(result.definition),
          [],
        ),
      );
    }
    const before = selection.value;
    const after = follow(result.definition, result.view.findings, before);
    if (targetKey(after) !== targetKey(before)) selection.value = after;
    if (after === null || after.kind !== "finding") trace.value = null;
  });
  return result.ok;
}

// --- the address -----------------------------------------------------------------

/** The route the page shows now. */
export function currentRoute(): Route {
  const view = mode.value;
  if (view === "ticket") {
    const at = ticketAt.value;
    return { view, factory: at?.factory ?? "", id: at?.id ?? "" };
  }
  return view === "work-item"
    ? { view, key: workItemKey.value ?? "" }
    : { view, factory: factory.value };
}

/**
 * Told the view's path (without the base path) whenever the page writes its
 * address: the swamp app passes it to the dashboard, whose address follows.
 */
let onAddress: ((path: string) => void) | null = null;

export function setAddressListener(listener: (path: string) => void) {
  onAddress = listener;
}

/** Put the current route in the address bar: a new entry, or in place. */
function writeAddress(how: "push" | "replace") {
  // Outside a browser (the unit tests) there is no address to write.
  if (typeof location === "undefined" || typeof history === "undefined") {
    return;
  }
  const route = currentRoute();
  const href = routeHref(route);
  if (href === location.pathname) return;
  if (how === "push") history.pushState(null, "", href);
  else history.replaceState(null, "", href);
  onAddress?.(routePath(route));
}

/** Show a view: another factory view, or a work item. */
export async function go(next: Route) {
  if (sameRoute(next, currentRoute())) return;
  await showRoute(next);
  writeAddress("push");
}

/** Show what a route names, leaving the address alone. */
async function showRoute(next: Route) {
  // Playback runs only where it can be seen.
  if (next.view !== "simulate") setPlaying(false);
  batch(() => {
    mode.value = next.view;
    workItemKey.value = next.view === "work-item" ? next.key : null;
    ticketAt.value = next.view === "ticket"
      ? { factory: next.factory, id: next.id }
      : null;
  });
  if (next.view === "work-item") {
    void loadWorkItem();
    return;
  }
  if (next.view === "ticket") {
    void loadTicketPage();
    return;
  }
  if (next.factory === null) return;
  if (next.factory === factory.value) {
    if (next.view === "board") void loadBoard();
    return;
  }
  if (factories.value.some((f) => f.name === next.factory)) {
    await selectFactory(next.factory);
  } else if (factories.value.length > 0) {
    flash(`no factory named '${next.factory}'`);
  }
}

/**
 * While the Board is shown: durations tick every half minute, and the
 * board is read again every two minutes. The second keeps the server's
 * poll alive (it forgets a board not asked for in five minutes), and
 * catches a change whose event was lost.
 */
export function keepBoardCurrent() {
  setInterval(() => (clock.value = Date.now()), 30 * 1000);
  // The work item's page is kept current the same way.
  const reread = () => {
    if (document.hidden) return;
    if (mode.value === "board") void loadBoard();
    if (mode.value === "work-item") void loadWorkItem();
    if (mode.value === "ticket") void loadTicketPage();
  };
  setInterval(reread, 2 * 60 * 1000);
  // A tab hidden for a while may have outlived the poll: read on return.
  document.addEventListener("visibilitychange", reread);
}

/** The browser's back and forward: show the route the address names. */
export function followAddress() {
  addEventListener("popstate", () => {
    void showRoute(parseRoute(location.pathname) ?? defaultRoute()).then(() =>
      writeAddress("replace")
    );
  });
}

/** The route the page opens at: the address's, or the design view. */
export function startRoute(): Route {
  const found = parseRoute(location.pathname);
  if (found === null) flash(`no view at ${location.pathname}`);
  const start = found ?? defaultRoute();
  batch(() => {
    mode.value = start.view;
    workItemKey.value = start.view === "work-item" ? start.key : null;
    ticketAt.value = start.view === "ticket"
      ? { factory: start.factory, id: start.id }
      : null;
  });
  return start;
}

function defaultRoute(): Route {
  return { view: "design", factory: null };
}

export async function selectFactory(
  name: string,
  how: "push" | "replace" = "replace",
) {
  batch(() => {
    factory.value = name;
    loaded.value = null;
    good.value = null;
    selection.value = null;
    trace.value = null;
    seen.value = null;
    zoom.value = 1;
    runs.value = null;
    scenario.value = null;
    frameIndex.value = 0;
    walk.value = null;
    walkPlayed.value = null;
    walkError.value = null;
    walkSettled.value = null;
    copyEntry.value = null;
    board.value = null;
    boardError.value = null;
    tickets.value = null;
    ticketsError.value = null;
    shown.value = {};
    openedCols.value = new Set();
  });
  setPlaying(false);
  write(PICK_KEY, name);
  // A work item's page keeps its own address; a factory view shows the
  // factory in its path.
  if (mode.value !== "work-item") writeAddress(how);
  if (mode.value === "board") void loadBoard();
  await loadDefinitionFile();
}

// --- the work item ---------------------------------------------------------------

let itemLoading: Promise<void> | null = null;
let itemAgain = false;

/**
 * Read the work item the address names. Asking also keeps the server's poll
 * of it alive, which tells the page when it moves. The factory it started in
 * is picked too, so the page can say whether it pinned an older definition.
 * A read while one is in flight asks for one more after it, never more.
 */
export function loadWorkItem(): Promise<void> {
  if (itemLoading !== null) {
    itemAgain = true;
    return itemLoading;
  }
  itemLoading = (async () => {
    do {
      itemAgain = false;
      const key = workItemKey.value;
      if (key === null) return;
      if (workItem.value?.data.run.key !== key) {
        batch(() => {
          workItem.value = null;
          workItemError.value = null;
          itemEntry.value = null;
        });
      }
      let item: Item;
      try {
        item = loadItem(
          await getJson<WorkItemResponse>(
            `/api/work-items/${encodeURIComponent(key)}`,
          ),
        );
      } catch (e) {
        // A re-read that fails keeps the item it has, with the reason; only
        // an item never read is shown as the error alone.
        if (workItemKey.value === key) {
          batch(() => {
            if (workItem.value?.data.run.key !== key) workItem.value = null;
            workItemError.value = message(e);
          });
        }
        continue;
      }
      if (workItemKey.value !== key) continue;
      const opened = workItem.value?.data.run.key !== key;
      batch(() => {
        workItem.value = item;
        workItemError.value = null;
        // A work item opened afresh starts on its ticket, when it has one.
        if (opened) itemTab.value = hasTicket(item.data.run) ? "ticket" : "now";
      });
      const started = item.data.run.factory;
      if (
        factory.value !== started &&
        factories.value.some((f) => f.name === started)
      ) {
        // Its file not loading is the factory views' to show; the item is
        // drawn on its pin either way.
        await selectFactory(started).catch((e) => {
          sourceError.value = message(e);
        });
      }
    } while (itemAgain);
  })().finally(() => (itemLoading = null));
  return itemLoading;
}

let ticketLoading: Promise<void> | null = null;
let ticketAgain = false;

/**
 * Read the work item's ticket for the Ticket tab. The route reads what the
 * tracker instance stored, so this is cheap; a read while one is in flight
 * asks for one more after it, never more. A failure is the tab's to show:
 * the rest of the page is untouched.
 */
export function loadTicket(): Promise<void> {
  if (ticketLoading !== null) {
    ticketAgain = true;
    return ticketLoading;
  }
  ticketLoading = (async () => {
    do {
      ticketAgain = false;
      const key = workItemKey.value;
      if (key === null) return;
      if (itemTicket.value?.key !== key) {
        batch(() => {
          itemTicket.value = null;
          itemTicketError.value = null;
        });
      }
      try {
        const data = await getJson<TicketResponse>(
          `/api/work-items/${encodeURIComponent(key)}/ticket`,
        );
        if (workItemKey.value !== key) continue;
        batch(() => {
          itemTicket.value = { key, data, at: Date.now() };
          itemTicketError.value = null;
        });
      } catch (e) {
        if (workItemKey.value === key) itemTicketError.value = message(e);
      }
    } while (ticketAgain);
  })().finally(() => (ticketLoading = null));
  return ticketLoading;
}

// --- the Board ----------------------------------------------------------------------

let boardLoading: Promise<void> | null = null;
let boardAgain = false;

type BoardRead = {
  factory: string;
  items: BoardCard[];
  problems: WorkItemProblem[];
};

/**
 * Read the factory's work items, and its tickets with no work item. Asking
 * also keeps the server's polls of them alive, which tell the page when one
 * changes. Both are read whichever changed: a work item starting changes no
 * ticket record, but takes its ticket off the ticket columns. A read while
 * one is in flight asks for one more after it, never more.
 *
 * When no board of this factory is shown yet, the cards are read first with
 * their cycle-limit parks left for later (parks=later), so a remote serve,
 * where each product read is a paced command, shows the cards at once; the
 * full read then fills the parks in (#4799). A refresh reads in full once.
 */
export function loadBoard(): Promise<void> {
  if (boardLoading !== null) {
    boardAgain = true;
    return boardLoading;
  }
  boardLoading = (async () => {
    do {
      boardAgain = false;
      const name = factory.value;
      if (name === null) return;
      const path = `/api/work-items?factory=${encodeURIComponent(name)}`;
      const ticketRead = getJson<TicketsResponse>(
        `/api/tickets?factory=${encodeURIComponent(name)}`,
      );
      // Settled below; this keeps a failure from going unheard meanwhile.
      ticketRead.catch(() => {});
      if (board.value?.factory !== name) {
        try {
          const quick = await getJson<BoardRead>(`${path}&parks=later`);
          if (factory.value === name) {
            batch(() => {
              board.value = quick;
              boardError.value = null;
              clock.value = Date.now();
            });
          }
        } catch {
          // The full read below says why, or shows the board anyway.
        }
        if (factory.value !== name) continue;
      }
      const [items, waiting] = await Promise.allSettled([
        getJson<BoardRead>(path),
        ticketRead,
      ]);
      if (factory.value !== name) continue;
      batch(() => {
        if (items.status === "fulfilled") {
          board.value = items.value;
          boardError.value = null;
          clock.value = Date.now();
        } else boardError.value = message(items.reason);
        // The tickets failing costs their columns, never the board.
        if (waiting.status === "fulfilled") {
          tickets.value = { factory: name, data: waiting.value };
          ticketsError.value = null;
        } else ticketsError.value = message(waiting.reason);
      });
    } while (boardAgain);
  })().finally(() => (boardLoading = null));
  return boardLoading;
}

// --- the ticket page ----------------------------------------------------------------

let ticketPageLoading: Promise<void> | null = null;
let ticketPageAgain = false;

/**
 * Read the ticket the address names, on its factory's tracker, and pick the
 * factory. The factory's tickets are read too, so the page knows whether the
 * ticket is claimed. A read while one is in flight asks for one more after
 * it, never more.
 */
export function loadTicketPage(): Promise<void> {
  if (ticketPageLoading !== null) {
    ticketPageAgain = true;
    return ticketPageLoading;
  }
  ticketPageLoading = (async () => {
    do {
      ticketPageAgain = false;
      const at = ticketAt.value;
      if (at === null) return;
      const same = (p: { factory: string; id: string } | null) =>
        p !== null && p.factory === at.factory && p.id === at.id;
      if (!same(ticketPage.value)) {
        batch(() => {
          ticketPage.value = null;
          ticketPageError.value = null;
        });
      }
      if (
        factory.value !== at.factory &&
        factories.value.some((f) => f.name === at.factory)
      ) {
        await selectFactory(at.factory).catch((e) => {
          sourceError.value = message(e);
        });
      }
      // The board's read, for the claim; its failure is the Board's to show.
      if (factory.value === at.factory) void loadBoard();
      try {
        const data = await getJson<TicketResponse>(
          `/api/tickets/${encodeURIComponent(at.factory)}/${
            encodeURIComponent(at.id)
          }`,
        );
        if (!same(ticketAt.value)) continue;
        batch(() => {
          ticketPage.value = { ...at, data };
          ticketPageError.value = null;
        });
      } catch (e) {
        if (same(ticketAt.value)) ticketPageError.value = message(e);
      }
    } while (ticketPageAgain);
  })().finally(() => (ticketPageLoading = null));
  return ticketPageLoading;
}

/** The factory list again; the selection is kept, or reloaded if it moved. */
export async function reloadFactories() {
  const before = factory.value;
  const path = factories.value.find((f) => f.name === before)?.path;
  let pick: string | null;
  try {
    pick = await loadFactories();
  } catch (e) {
    sourceError.value = message(e);
    return;
  }
  // The studio keeps a factory whose file does not parse, so one that went
  // is gone for real.
  if (before !== null && pick !== before) {
    flash(`factory '${before}' was removed`);
  }
  const now = factories.value.find((f) => f.name === pick);
  if (pick !== null && (pick !== before || now?.path !== path)) {
    await selectFactory(pick);
  }
}

// --- Simulate ----------------------------------------------------------------------

let reloads = 0;

/** The last walk error said, so a reload does not say it again. */
let toldWalkError: { walk: Walk; text: string } | null = null;

/**
 * The saved scenarios' names, which the walk's entry must not take: the last
 * good definition's, which a broken reload keeps.
 */
const savedNames = () => good.value?.scenarios.map((s) => s.name) ?? [];

/** Play a walk on a definition: its frames, or why it cannot run. */
async function playWalk(
  definition: OkLoaded["definition"],
  w: Walk,
): Promise<{ played: Played | null; error: string | null }> {
  try {
    return {
      played: await play(definition, walkScenario(w, savedNames())),
      error: null,
    };
  } catch (e) {
    const text = `The walk could not run: ${message(e)}`;
    if (toldWalkError?.walk !== w || toldWalkError.text !== text) {
      toldWalkError = { walk: w, text };
      flash(text);
    }
    return { played: null, error: message(e) };
  }
}

/** Run the walk's entry on its own, as validate will once it is saved. */
async function checkCopy(
  definition: OkLoaded["definition"],
  w: Walk,
  p: Played | null,
): Promise<typeof copyEntry.value> {
  if (p === null || w.steps.length === 0) return null;
  const entry = toScenarioEntry(w, p.frames, savedNames());
  const placeholders = placeholderOverrides(entry);
  try {
    const result = await play(definition, entry);
    return {
      text: entryYaml(entry),
      passed: result.passed,
      failures: result.failures.map((f) =>
        `step ${f.step}: ${f.label}: ${f.message}`
      ),
      placeholders,
    };
  } catch (e) {
    return {
      text: entryYaml(entry),
      passed: false,
      failures: [message(e)],
      placeholders,
    };
  }
}

function clampFrame() {
  const n = frames.value.length;
  frameIndex.value = Math.max(0, Math.min(frameIndex.value, n - 1));
}

/** The settle under way, which a later call joins rather than racing. */
let settling: Promise<void> | null = null;
/** Something changed since the settle under way last looked. */
let settleAgain = false;

/**
 * Play the walk, and check its Copy entry, on the definition as it is now.
 * One settle runs at a time: a call while it runs joins it and has it play
 * once more. A result is kept only if neither the walk nor the definition
 * changed while it ran; otherwise it plays again, so a step taken during a
 * reload, or a reload during a step, ends with the newest walk on the newest
 * definition. A walk discarded meanwhile leaves nothing behind.
 */
function settleWalk(): Promise<void> {
  if (settling !== null) {
    settleAgain = true;
    return settling;
  }
  settling = (async () => {
    try {
      do {
        settleAgain = false;
        if (!await settleOnce()) settleAgain = true;
      } while (settleAgain);
    } finally {
      settling = null;
    }
  })();
  return settling;
}

/** One round of settleWalk; false when the walk or definition moved on. */
async function settleOnce(): Promise<boolean> {
  const g = good.value, w = walk.value;
  if (g === null || w === null) {
    batch(() => {
      walkPlayed.value = null;
      walkError.value = null;
      walkSettled.value = null;
      copyEntry.value = null;
    });
    return true;
  }
  const { played, error } = await playWalk(g.definition, w);
  if (good.value !== g || walk.value !== w) return false;
  batch(() => {
    walkPlayed.value = played;
    walkError.value = error;
    walkSettled.value = w;
    clampFrame();
  });
  const copy = await checkCopy(g.definition, w, played);
  if (good.value !== g || walk.value !== w) return false;
  copyEntry.value = copy;
  return true;
}

/**
 * Run every saved scenario, and replay the walk, on the definition as last
 * loaded. A load that failed the schema never gets here: the last results
 * stay, under the STALE note, and the scenarios of a broken file never run
 * against the last good definition. Only a newer reload supersedes the
 * results; a walk step taken meanwhile does not.
 */
async function runSimulation() {
  const l = loaded.value, g = good.value, name = factory.value;
  if (l === null || !l.ok || g === null) return;
  const token = ++reloads;
  const results = await runAll(g.definition, l.scenarios);
  if (factory.value !== name || token !== reloads) return;
  batch(() => {
    runs.value = results;
    // A walk keeps its base's name even when the base is gone.
    if (
      walk.value === null &&
      !results.some((r) => r.name === scenario.value)
    ) {
      scenario.value = results[0]?.name ?? null;
    }
    clampFrame();
  });
  await settleWalk();
}

let playTimer: ReturnType<typeof setInterval> | undefined;

export function setPlaying(on: boolean) {
  // Stopping always works; playing waits until a step taken has played.
  if (on && walkPending.value) return;
  clearInterval(playTimer);
  playing.value = on;
  if (!on) return;
  if (frameIndex.value >= frames.value.length - 1) frameIndex.value = 0;
  playTimer = setInterval(() => {
    if (frameIndex.value >= frames.value.length - 1) setPlaying(false);
    else frameIndex.value++;
  }, 1100 / speed.value);
}

export function setSpeed(value: number) {
  speed.value = value;
  if (playing.value) setPlaying(true);
}

/** Show a frame; a person stepping or jumping pauses playback. */
export function goFrame(i: number) {
  if (walkPending.value) return;
  if (playing.value) setPlaying(false);
  frameIndex.value = Math.max(0, Math.min(i, frames.value.length - 1));
}

/** Play another scenario; a walk with steps of its own goes after a yes. */
export function pickScenario(name: string, ask = confirmDiscard) {
  if (name === scenario.value && walk.value === null) return;
  if (walk.value !== null && walk.value.steps.length > 0 && !ask()) return;
  setPlaying(false);
  batch(() => {
    walk.value = null;
    walkPlayed.value = null;
    walkError.value = null;
    walkSettled.value = null;
    copyEntry.value = null;
    scenario.value = name;
    frameIndex.value = 0;
  });
}

const confirmDiscard = () =>
  globalThis.confirm(
    "Discard your walk? Copy it as a scenario first to keep it.",
  );

/**
 * Take a step from the frame shown: the first branches from the scenario
 * there; later ones extend the walk, or cut it back to the frame shown and
 * go on from there.
 */
export async function takeStep(step: ScenarioStep) {
  // The frames shown are the ones the step replaces; it waits its turn.
  if (walkPending.value) return;
  const at = frameIndex.value;
  const w = walk.value;
  let next: Walk;
  if (w === null) {
    const r = currentRun.value;
    if (r === null || !r.ok) {
      flash(
        r === null
          ? "Pick a scenario to take a step from"
          : `${r.name} could not run, so there is no frame to step from`,
      );
      return;
    }
    next = branch(r.scenario, at);
  } else if (at >= w.baseSteps.length) {
    next = { ...w, steps: w.steps.slice(0, at - w.baseSteps.length) };
  } else {
    next = {
      ...w,
      branchAt: at,
      baseSteps: w.baseSteps.slice(0, at),
      steps: [],
    };
  }
  next = { ...next, steps: [...next.steps, step] };
  setPlaying(false);
  batch(() => {
    walk.value = next;
    // The entry for the walk before this step is not this walk's.
    copyEntry.value = null;
  });
  await settleWalk();
  // Show where the step landed, unless another step or a discard came first.
  if (walk.value === next) {
    frameIndex.value = Math.max(0, frames.value.length - 1);
  }
}

/** Leave the walk, back to the scenario at the frame it branched from. */
export function discardWalk() {
  const w = walk.value;
  if (w === null) return;
  setPlaying(false);
  batch(() => {
    walk.value = null;
    walkPlayed.value = null;
    walkError.value = null;
    walkSettled.value = null;
    copyEntry.value = null;
    if (!runs.value?.some((r) => r.name === scenario.value)) {
      scenario.value = runs.value?.[0]?.name ?? null;
    }
    frameIndex.value = w.branchAt;
    clampFrame();
  });
}

export async function copyWalk() {
  const c = copyEntry.value;
  if (c === null) return;
  await copyText(
    c.text,
    "The walk as a scenario",
    "Copied the walk as a scenario: paste it to the agent to save",
  );
}

/** What the studio made of the repo's theme, as /api/theme gives it. */
export interface ThemeReportView {
  path: string | null;
  applied: boolean;
  tokens: string[];
  fonts: number;
  problems: { line?: number; message: string }[];
  warnings: { message: string }[];
}

/** The theme report, null until read. */
export const themeReport = signal<ThemeReportView | null>(null);
let themeDigest = "";
let themeAsked = 0;

/**
 * Reads the theme report, and loads the theme's stylesheet under the digest
 * that report names: on the first read too, so a theme changed between the
 * page's own load of theme.css and this read still shows. An answer that
 * comes back after a newer request is dropped.
 */
export async function loadThemeReport(): Promise<void> {
  const asked = ++themeAsked;
  try {
    const res = await studioSource().get("/api/theme");
    if (!res.ok || asked !== themeAsked) return;
    const body = await res.json() as {
      digest: string;
      report: ThemeReportView;
    };
    if (asked !== themeAsked) return;
    themeReport.value = body.report;
    const loaded = studioSource().theme();
    if (body.digest !== themeDigest && loaded !== null) {
      applyTheme(loaded);
      themeDigest = body.digest;
    }
  } catch {
    // The report is a convenience; the built-in look still applies.
  }
}

/** Told when the connection to swamp drops or comes back (setConnected). */
let onConnection: ((connected: boolean) => void) | null = null;

/**
 * The page's first reads (startStudio's), kept so a failed one can run
 * again when the connection comes back; done once they succeed.
 */
let firstRead: (() => Promise<void>) | null = null;
let firstReadState: "running" | "failed" | "done" = "done";
/** The connection came back while the first reads ran: a failure retries. */
let retryWhenDone = false;

/**
 * Runs the page's first reads, for the view and factory the address names.
 * When they fail because the connection was down, the connection coming
 * back runs them again (listen); a failure while connected stays shown.
 */
export async function runFirstRead(read: () => Promise<void>) {
  firstRead = read;
  firstReadState = "running";
  try {
    await read();
    firstReadState = "done";
    retryWhenDone = false;
  } catch (e) {
    sourceError.value = message(e);
    if (retryWhenDone) {
      // The connection came up while these reads were refused.
      retryWhenDone = false;
      void loadThemeReport();
      return await runFirstRead(read);
    }
    firstReadState = "failed";
  }
}

/** The connection to swamp dropped or came back. */
export function setConnected(connected: boolean) {
  if (onConnection === null) live.value = connected;
  else onConnection(connected);
}

export function listen() {
  // A change while the connection was down was not heard, so coming back
  // reads the list and the definition again; so does a remote serve
  // answering again after its rate limit refused reads.
  const readAgain = () => {
    reloadFactories().then(() => loadDefinitionFile()).catch((e) => {
      sourceError.value = message(e);
    });
    if (mode.value === "board") void loadBoard();
    if (mode.value === "work-item") void loadWorkItem();
    if (mode.value === "ticket") void loadTicketPage();
    void loadThemeReport();
  };
  // The first connection reads nothing again: the page has just read it
  // all. Only a connection that comes back up reads again, so studio serve,
  // which says connected after every answer, never loops on a failing read.
  // A page that started disconnected comes up that way too; if its first
  // reads failed, they run again, for the view the address names.
  let dropped = !live.value;
  firstRead = null;
  firstReadState = "done";
  retryWhenDone = false;
  onConnection = (connected) => {
    live.value = connected;
    if (!connected) {
      dropped = true;
      return;
    }
    if (!dropped) return;
    dropped = false;
    if (firstReadState === "running") {
      retryWhenDone = true;
      return;
    }
    if (firstReadState === "failed" && firstRead !== null) {
      void loadThemeReport();
      void runFirstRead(firstRead);
      return;
    }
    readAgain();
  };
  studioSource().subscribe((event: StudioEvent) => {
    if (event.kind === "readable") {
      readAgain();
      return;
    }
    if (event.kind === "theme") {
      flash("theme reloaded");
      void loadThemeReport();
      return;
    }
    if (event.kind === "factories") {
      flash("factories reloaded");
      void reloadFactories();
      return;
    }
    if (event.kind === "work-item") {
      if (mode.value === "work-item" && event.key === workItemKey.value) {
        void loadWorkItem();
      }
      return;
    }
    if (event.factory !== factory.value) return;
    if (event.kind === "work-items" || event.kind === "tickets") {
      if (mode.value === "board") void loadBoard();
      if (mode.value === "ticket") void loadTicketPage();
      return;
    }
    flash("definition reloaded");
    void loadDefinitionFile();
  });
}
