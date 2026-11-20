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
// The studio page: a factory picker, Design mode (the graph, the inspector,
// the findings and the source of the factory definition, re-checked in the
// browser whenever the file changes) and Simulate mode (the factory's saved
// scenarios played on the engine, re-run whenever the file changes, and
// walks a person takes from any frame). It is read-only: the agent edits the
// files and the page reloads them. Text
// from a file is only ever rendered as text, never as markup.

import "./jitless.ts";
import { render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Findings } from "./findings.tsx";
import { fitZoom, Graph } from "./graph.tsx";
import { BoardMode } from "./board_view.tsx";
import { Inspector } from "./inspector.tsx";
import { targetKey } from "./selection.ts";
import { Dock, SimPanel } from "./simulate_view.tsx";
import { Source } from "./source.tsx";
import {
  FACTORY_VIEWS,
  navCurrent,
  navHref,
  readBasePath,
  setBasePath,
  titleFor,
  VIEW_NAMES,
} from "./route.ts";
import { reveal, Tabs, useScrollStop } from "./ui.tsx";
import { TicketMode } from "./ticket_view.tsx";
import { GoToItem, ItemHead, ItemPanel } from "./work_item_view.tsx";
import {
  changed,
  currentRoute,
  factories,
  factory,
  flashText,
  followAddress,
  go,
  graph,
  keepBoardCurrent,
  listen,
  live,
  loaded,
  loadFactories,
  loadThemeReport,
  loadTicketPage,
  loadWorkItem,
  markStagesSeen,
  mode,
  orientation,
  orientationSetting,
  type PanelTab,
  panelTab,
  selectFactory,
  selection,
  setOrientation,
  setTheme,
  sourceError,
  stale,
  startRoute,
  theme,
  themeReport,
  themeSetting,
  zoom,
} from "./state.ts";

function Bar() {
  const list = factories.value;
  const entry = list.find((f) => f.name === factory.value);
  return (
    <header class="bar">
      <div class="brand" aria-label="Stagecraft Studio">
        <span class="a">STAGECRAFT</span>
        <span class="b">STUDIO</span>
        <small>Read-only</small>
      </div>
      <div class="file">
        <label for="factory-pick" class="sr-only">Factory</label>
        <select
          id="factory-pick"
          disabled={list.length === 0}
          value={factory.value ?? ""}
          onChange={(e) => void selectFactory(e.currentTarget.value, "push")}
        >
          {list.map((f) => <option key={f.name} value={f.name}>{f.name}
          </option>)}
        </select>
        <span class="path">{entry?.path ?? ""}</span>
      </div>
      <div
        class={`health ${live.value ? "good" : "bad"}`}
        role="status"
        aria-live="polite"
      >
        <span class="dot" />
        <b>{live.value ? "Live" : "Disconnected"}</b>
        <span>
          {live.value
            ? "reloads when a file changes"
            : "is swamp behavior run studio serve still running?"}
        </span>
      </div>
      <div class="spacer" />
      <GoToItem />
      <ViewNav />
      <ThemePick />
      <ThemeNote />
      <span class="flash" role="status" aria-live="polite">
        {flashText.value ?? ""}
      </span>
    </header>
  );
}

/** Light, dark, or whatever the system uses. */
function ThemePick() {
  return (
    <div class="theme-pick" role="group" aria-label="Theme">
      {(
        [
          ["system", "auto", `Follow the system (now ${theme.value})`],
          ["light", "light", "Light"],
          ["dark", "dark", "Dark"],
        ] as const
      ).map(([value, text, title]) => (
        <button
          type="button"
          key={value}
          title={title}
          aria-pressed={themeSetting.value === value}
          onClick={() => setTheme(value)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/**
 * What the studio ignored in the repo's theme, and its contrast warnings:
 * shown only when there is something to say. A click opens the list beside
 * it; Escape or another click closes it.
 */
function ThemeNote() {
  const [isOpen, setOpen] = useState(false);
  const report = themeReport.value;
  const count = report === null
    ? 0
    : report.problems.length + report.warnings.length;
  if (report === null || count === 0) return null;
  const close = () => setOpen(false);
  return (
    <div class="theme-note">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="theme-note-box"
        onClick={() => setOpen(!isOpen)}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        Theme: {count} {count === 1 ? "note" : "notes"}
      </button>
      {isOpen && (
        <div
          id="theme-note-box"
          class="theme-note-box"
          role="region"
          aria-label="Theme report"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <p>
            {report.applied
              ? `${report.path}: ${report.tokens.length} token(s), ${report.fonts} font(s) in use. The rest keeps the built-in look.`
              : `${
                report.path ?? "No theme"
              }: not in use; the built-in look shows.`}
          </p>
          {report.problems.length > 0 && (
            <>
              <h3>Ignored</h3>
              <ul>
                {report.problems.map((p, i) => (
                  <li key={`p${i}`}>
                    {p.line === undefined ? "" : `line ${p.line}: `}
                    {p.message}
                  </li>
                ))}
              </ul>
            </>
          )}
          {report.warnings.length > 0 && (
            <>
              <h3>Contrast</h3>
              <ul>
                {report.warnings.map((w, i) => (
                  <li key={`w${i}`}>{w.message}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * The views, as links: each is an address, and the one shown is marked with
 * aria-current ("page"; a work item or a ticket marks Board, which it is
 * under, "true").
 * The browser tab's title says the same. Simulate and Board wait for a
 * factory to be picked.
 */
function ViewNav() {
  const route = currentRoute();
  const title = titleFor(route, factory.value);
  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <nav class="modes" aria-label="Views">
      {FACTORY_VIEWS.map((view) => {
        const href = navHref(view, factory.value);
        if (href === null) {
          return (
            <a key={view} role="link" aria-disabled="true">
              {VIEW_NAMES[view]}
            </a>
          );
        }
        return (
          <a
            key={view}
            href={href}
            aria-current={navCurrent(route, view)}
            onClick={(e) => {
              // A new tab or window opens the address itself.
              if (
                e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey ||
                e.altKey
              ) return;
              e.preventDefault();
              void go({ view, factory: factory.value });
            }}
          >
            {VIEW_NAMES[view]}
          </a>
        );
      })}
    </nav>
  );
}

function Toolbar({ box }: { box: { current: HTMLElement | null } }) {
  const n = changed.value.size;
  const step = (k: number) => {
    zoom.value = Math.max(
      0.3,
      Math.min(2, Math.round((zoom.value + k) * 20) / 20),
    );
  };
  return (
    <div class="tools">
      <div class="grp" role="group" aria-label="Zoom">
        <button type="button" aria-label="Zoom out" onClick={() => step(-0.1)}>
          −
        </button>
        <span class="zoom-level">{Math.round(zoom.value * 100)}%</span>
        <button type="button" aria-label="Zoom in" onClick={() => step(0.1)}>
          +
        </button>
        <button
          type="button"
          class="wide"
          onClick={() =>
            fitZoom(box.current?.querySelector(".canvas") ?? null, graph.value)}
        >
          fit
        </button>
      </div>
      <span class="sep" />
      <div class="grp" role="group" aria-label="Draw the flow">
        {(
          [
            ["auto", "auto", "Across or down, whichever reads at this width"],
            ["across", "→ across", "Left to right"],
            ["down", "↓ down", "Top to bottom"],
          ] as const
        ).map(([value, text, title]) => (
          <button
            type="button"
            class="wide"
            key={value}
            title={value === "auto"
              ? `${title} (now ${orientation.value})`
              : title}
            aria-pressed={orientationSetting.value === value}
            onClick={() => setOrientation(value)}
          >
            {text}
          </button>
        ))}
      </div>
      {
        // The work item's graph is the definition it pinned, not the file:
        // what changed in the file, and whether it is stale, are Design's.
        mode.value !== "work-item" && (
          <>
            <span class="sep" />
            <span class={`changed-count${n > 0 ? " some" : ""}`}>
              {n === 0
                ? "no changes since you last looked"
                : `${n} changed since you last looked`}
            </span>
            {n > 0 && (
              <button
                type="button"
                class="wide"
                onClick={() => markStagesSeen("all")}
              >
                Mark all seen
              </button>
            )}
          </>
        )
      }
      {mode.value !== "work-item" && stale.value && (
        <span class="stale-note" role="status">
          STALE: showing the last version that passed; the file as it is has a
          problem
        </span>
      )}
    </div>
  );
}

function Legend() {
  return (
    <div class="legend">
      <span class="m-int">
        <i class="sw" />◈ interactive
      </span>
      <span class="m-dis">
        <i class="sw" />⇉ dispatch
      </span>
      <span class="m-wf">
        <i class="sw" />⚙ workflow
      </span>
      <span class="m-me">
        <i class="sw" />ƒ behavior
      </span>
      <span>
        <i class="ln fwd" />forward
      </span>
      <span>
        <i class="ln loop" />loop back
      </span>
      <span>
        <i class="ln glob" />global exit
      </span>
      <span class="gold">◆ person approves</span>
      <span>✋ manual</span>
    </div>
  );
}

function PanelBody() {
  switch (panelTab.value) {
    case "inspect":
      return <Inspector />;
    case "findings":
      return <Findings />;
    case "source":
      return <Source />;
  }
}

function DesignMode() {
  const wrap = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const l = loaded.value;
  const count = l === null ? 0 : l.ok ? l.findings.length : l.problems.length;
  const sel = targetKey(selection.value);
  // Bring what is selected into view in the inspector too.
  useEffect(() => {
    reveal(
      body.current,
      body.current?.querySelector(
        ".exit-card.sel, .gates .sel, .findings .sel",
      ),
    );
  }, [sel, panelTab.value]);
  useScrollStop(body);
  return (
    <div class="main" id="mode-panel" aria-label="Design">
      <section class="canvas-wrap" aria-label="Graph" ref={wrap}>
        <Toolbar box={wrap} />
        {sourceError.value !== null && (
          <div class="problem">{sourceError.value}</div>
        )}
        <Graph />
        <Legend />
        <p class="keys">
          <b>Graph keys:</b>{" "}
          arrows move between stages · Enter steps into a stage's exits · on an
          exit, Enter follows it to the next stage and → steps into its gates ·
          Esc steps back out · <kbd>c</kbd>{" "}
          copies a reference to paste to the agent
        </p>
      </section>
      <aside class="panel" aria-label="Details">
        <Tabs<PanelTab>
          label="Details"
          tabs={[
            ["inspect", "Inspect"],
            ["findings", `Findings ${count}`],
            ["source", "Source"],
          ]}
          value={panelTab.value}
          onChange={(t) => (panelTab.value = t)}
          controls="panel-body"
        />
        <div
          class="panel-body"
          id="panel-body"
          role="tabpanel"
          aria-labelledby={`tab-${panelTab.value}`}
          ref={body}
        >
          <PanelBody />
        </div>
      </aside>
    </div>
  );
}

function SimulateMode() {
  const wrap = useRef<HTMLElement>(null);
  return (
    <div class="main" id="mode-panel" aria-label="Simulate">
      <section class="canvas-wrap" aria-label="Graph" ref={wrap}>
        <Toolbar box={wrap} />
        {sourceError.value !== null && (
          <div class="problem">{sourceError.value}</div>
        )}
        <Graph />
        <Dock />
      </section>
      <SimPanel />
    </div>
  );
}

function WorkItemMode() {
  const wrap = useRef<HTMLElement>(null);
  return (
    <div class="main" id="mode-panel" aria-label="Work item">
      <section class="canvas-wrap" aria-label="Graph" ref={wrap}>
        <ItemHead />
        <Toolbar box={wrap} />
        <Graph />
        <Legend />
        <p class="keys">
          <b>Graph keys:</b>{" "}
          as in Design mode · the glowing stage is where the work item is; ×n on
          an exit is how often it was taken, and stages it never entered are
          dimmed · <kbd>c</kbd>{" "}
          copies a reference to the work item and what is selected
        </p>
      </section>
      <ItemPanel />
    </div>
  );
}

function View() {
  switch (mode.value) {
    case "design":
      return <DesignMode />;
    case "simulate":
      return <SimulateMode />;
    case "board":
      return <BoardMode />;
    case "work-item":
      return <WorkItemMode />;
    case "ticket":
      return <TicketMode />;
  }
}

function App() {
  return (
    <div class="app">
      <Bar />
      <View />
    </div>
  );
}

async function main() {
  // Behind a proxy the server names the prefix the page is served under.
  setBasePath(readBasePath(document));
  // The address names the view, and the factory if it is a factory view.
  const start = startRoute();
  render(<App />, document.getElementById("root")!);
  // Listen first, so a file saved while the first load is in flight is
  // reloaded rather than missed.
  listen();
  void loadThemeReport();
  followAddress();
  keepBoardCurrent();
  try {
    const pick = await loadFactories(
      start.view === "work-item" ? null : start.factory,
    );
    // A work item's page picks the factory the item started in, once the
    // list is in; any other view, or an item that cannot be read, the one
    // the list picked.
    if (start.view === "work-item") await loadWorkItem();
    if (start.view === "ticket") await loadTicketPage();
    if (pick !== null && factory.value === null) await selectFactory(pick);
  } catch (e) {
    sourceError.value = e instanceof Error ? e.message : String(e);
  }
}

void main();
