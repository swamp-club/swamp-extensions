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

// Simulate mode's panel and dock. The panel shows the frame: the step and
// what the engine said, the work item's status as `status` reports it, the
// steps a person can take from here, the journal, the metrics on the
// simulated clock, and the scenarios with Copy as scenario. The dock plays
// the frames: transport, a tick per step, and a ribbon of the stages.
// Positions on the timeline are set as style properties, through the CSSOM,
// which the page's CSP allows; nothing writes a style attribute.

import type { CSSProperties } from "react";
import type { SyntheticEvent } from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { useEffect, useRef } from "react";
import { currentCycle } from "../../extensions/models/_lib/engine/run_record.ts";
import {
  type Action,
  type ActionGroup,
  actionsAt,
  EXIT_LABELS,
  exitState,
  formatSeconds,
  journalText,
  OVERRIDE_NOTE,
  timeline,
  unrecordable,
} from "./simulate.ts";
import {
  catalogue,
  copyEntry,
  copyWalk,
  currentRun,
  discardWalk,
  drawn,
  frame,
  frameIndex,
  frames,
  goFrame,
  good,
  mode,
  pickScenario,
  playing,
  runs,
  scenario,
  scenarioText,
  setPlaying,
  setSpeed,
  type SimTab,
  simTab,
  speed,
  takeStep,
  walk,
  walkError,
  walkPending,
} from "./state.ts";
import { modeMeta, Tabs, useScrollStop } from "./ui.tsx";

const SPEEDS = [0.5, 1, 2, 4];

const seconds = (ms: number) =>
  formatSeconds(Math.max(0, Math.round(ms / 1000)));

function Outcome() {
  useSignals();
  const f = frame.value!;
  const [cls, text] = f.refused
    ? f.asExpected ? ["exp", "Refused · as expected"] : ["bad", "Refused"]
    : f.asExpected
    ? ["ok", "OK"]
    : ["bad", "Not as expected"];
  return <span className={`oc ${cls}`}>{text}</span>;
}

function StepCard() {
  useSignals();
  const f = frame.value!;
  const bad = !f.asExpected;
  return (
    <div
      className={`step-card ${bad ? "bad" : f.refused ? "exp" : "ok"}`}
      aria-live="polite"
    >
      <div className="sc-top">
        <span className="sc-n">Step {f.index}</span>
        <Outcome />
      </div>
      <p className="sc-label">{f.label}</p>
      <p className="sc-msg">{f.message}</p>
      {f.note !== undefined && <p className="sc-note">{f.note}</p>}
    </div>
  );
}

function StatusCard() {
  useSignals();
  const f = frame.value!;
  const g = drawn.value;
  const stage = g?.definition.stages.find((s) => s.id === f.run.stage);
  const meta = modeMeta(stage?.work?.mode);
  const elapsed = Date.parse(f.at) - Date.parse(f.metrics.startedAt);
  return (
    <div className="status-card">
      <div className="st-row">
        <span className="eyebrow">status</span>
        <span className="clock">
          +{seconds(elapsed)} <small>simulated clock</small>
        </span>
      </div>
      <h2 className="insp-title">{f.run.stage}</h2>
      <div className="chips">
        <span className={`mchip ${meta.cls}`}>{meta.glyph} {meta.label}</span>
        <span className="lchip">cycle {currentCycle(f.run)}</span>
        <span className={`lchip${f.run.status === "terminal" ? " good" : ""}`}>
          {f.run.status}
        </span>
      </div>
      {f.readiness.length > 0 && (
        <>
          <h3>Exits</h3>
          <ul className="readiness">
            {f.readiness.map((r) => {
              const state = exitState(r);
              return (
                <li className={`rd r-${state}`} key={r.name}>
                  <span className="rs">{EXIT_LABELS[state]}</span>
                  <b>{r.manual ? `✋ ${r.name}` : r.name}</b>
                  <span className="to">→ {r.to}</span>
                  {r.failures.length > 0 && (
                    <ul>
                      {r.failures.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

const GROUPS: [ActionGroup, string][] = [
  ["move", "Move"],
  ["decide", "Decide"],
  ["override", "Override"],
  ["record", "Record"],
  ["wait", "Wait"],
];

function WalkFromHere() {
  useSignals();
  const f = frame.value!;
  const g = good.value;
  const r = currentRun.value;
  if (g === null) return null;
  if (walk.value === null && (r === null || !r.ok)) return null;
  const actions = actionsAt(g.definition, f, catalogue.value);
  const missing = unrecordable(g.definition, f, catalogue.value);
  const by = (group: ActionGroup) => actions.filter((a) => a.group === group);
  const take = (a: Action) => () => void takeStep(a.step);
  return (
    <section className="walk" aria-labelledby="walk-title">
      <h3 id="walk-title">Walk from here</h3>
      {actions.length === 0
        ? <p className="empty">The work item is done: nothing more to take.</p>
        : (
          <p className="desc muted small">
            Take the next step yourself, on the real engine. The walk goes on
            from where it lands{walk.value === null
              ? `, branched from ${scenario.value} at step ${f.index}`
              : ""}.
          </p>
        )}
      {GROUPS.map(([group, title]) => {
        const list = by(group);
        if (list.length === 0) return null;
        return (
          <div
            className="act-group"
            key={group}
            role="group"
            aria-label={title}
          >
            <span className="act-title">{title}</span>
            <div className="acts">
              {list.map((a) => (
                <button
                  type="button"
                  key={a.key}
                  className={`act a-${group}`}
                  title={a.hint ?? a.label}
                  onClick={take(a)}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {missing.length > 0 && (
        <p className="desc muted small">
          No saved scenario records {missing.join(", ")}{" "}
          yet, so there is no payload to offer for{" "}
          {missing.length === 1 ? "it" : "them"}.
        </p>
      )}
    </section>
  );
}

function WalkBanner() {
  useSignals();
  const w = walk.value;
  if (w === null) return null;
  const gone = !runs.value?.some((r) => r.name === w.base);
  return (
    <div className="walk-banner" role="status">
      <span>
        <b>Your walk</b>, from {w.base} at step {w.branchAt}
        {gone ? " (base scenario removed)" : ""}: {w.steps.length} step
        {w.steps.length === 1 ? "" : "s"} of your own
        {walkPending.value ? " · playing on the engine…" : ""}
      </span>
      <span className="wb-actions">
        <button
          type="button"
          className="copy"
          onClick={() => (simTab.value = "scenarios")}
        >
          Copy as scenario…
        </button>
        <button type="button" className="copy" onClick={discardWalk}>
          Discard walk
        </button>
      </span>
    </div>
  );
}

function RunTab() {
  useSignals();
  // A walk keeps its banner, and so its Discard, even when it cannot run.
  if (frame.value === null) {
    if (walk.value === null) return <NoRun />;
    return (
      <div className="run">
        <WalkBanner />
        <NoRun />
      </div>
    );
  }
  // While a step plays, the frame it replaces shows pending and takes no
  // clicks.
  const pending = walkPending.value;
  return (
    <div className="run">
      <WalkBanner />
      <div
        className={pending ? "run-frame walk-pending" : "run-frame"}
        inert={pending}
        aria-busy={pending}
      >
        <StepCard />
        <StatusCard />
        <WalkFromHere />
      </div>
    </div>
  );
}

function NoRun() {
  useSignals();
  const r = currentRun.value;
  if (runs.value === null) {
    return <p className="empty">Running the scenarios…</p>;
  }
  if (runs.value.length === 0) {
    return (
      <p className="empty">
        No saved scenarios yet. The agent saves them under
        globalArguments.scenarios in the factory's model definition, and they
        play here as soon as it does.
      </p>
    );
  }
  if (r !== null && !r.ok) {
    return (
      <div className="problem" role="alert">
        {r.name} could not run: {r.error}
      </div>
    );
  }
  if (walk.value !== null) {
    if (walkPending.value) {
      return <p className="empty">Playing the walk on the engine…</p>;
    }
    return (
      <div className="problem" role="alert">
        The walk could not run{walkError.value === null
          ? "."
          : `: ${walkError.value}`}
      </div>
    );
  }
  return <p className="empty">Pick a scenario.</p>;
}

export function JournalTab() {
  useSignals();
  const f = frame.value;
  if (f === null) return <NoRun />;
  const start = Date.parse(f.metrics.startedAt);
  return (
    <ol className="journal">
      {f.run.journal.map((e, i) => (
        <li key={i} className={`j-${e.type}`}>
          <time>+{seconds(Date.parse(e.at) - start)}</time>
          <span className="jt">{e.type}</span>
          <span className="jx">
            {journalText(e)} <small>@{e.stage}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function MetricsTab() {
  useSignals();
  const f = frame.value;
  if (f === null) return <NoRun />;
  const m = f.metrics;
  const sum = m.summary;
  const rows = Object.entries(sum.stages);
  const max = Math.max(1, ...rows.map(([, s]) => s.timeMs));
  const waits = m.eras[m.eras.length - 1]?.waits ?? [];
  return (
    <div className="insp">
      <p className="eyebrow">
        {mode.value === "work-item"
          ? "computeMetrics on the run · real clock"
          : "computeMetrics on this frame · simulated clock"}
      </p>
      <dl className="stats">
        <div>
          <dt>Elapsed</dt>
          <dd>{seconds(Date.parse(f.at) - Date.parse(m.startedAt))}</dd>
        </div>
        <div>
          <dt>Re-entries</dt>
          <dd className="pink">{sum.rework.reentries}</dd>
        </div>
        <div>
          <dt>Waits on a person</dt>
          <dd className="gold">
            {sum.waits.count}
            <small>· {seconds(sum.waits.timeMs)}</small>
          </dd>
        </div>
        <div>
          <dt>Overrides</dt>
          <dd>{sum.overrides.cycle + sum.overrides.dispatch}</dd>
        </div>
      </dl>
      <h3>Time in stage</h3>
      <div className="bars" role="list">
        {rows.map(([id, s]) => (
          <div className="bar-row" role="listitem" key={id}>
            <span className="bl">{id}</span>
            <span className="bt">
              <span
                className={`bf${s.open ? " open" : ""}`}
                style={{ width: `${(100 * s.timeMs / max).toFixed(1)}%` }}
              />
            </span>
            <span className="bv">
              {seconds(s.timeMs)}
              {s.visits > 1 && <small>×{s.visits}</small>}
            </span>
          </div>
        ))}
      </div>
      {waits.length > 0 && (
        <>
          <h3>Waits</h3>
          <ul className="waits">
            {waits.map((w, i) => (
              <li key={i}>
                <b>{w.stage}.{w.transition ?? "dispatch override"}</b>
                <span>
                  {w.gateIds.join(", ") || (w.manual ? "manual" : "")}
                </span>
                <span className="wv">
                  {w.durationMs === null ? "open" : seconds(w.durationMs)} ·
                  {" "}
                  {w.endedBy ?? "waiting"}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function CopyAsScenario() {
  useSignals();
  const c = copyEntry.value;
  if (walk.value !== null && !walkPending.value && walkError.value !== null) {
    return (
      <p className="warn-line">
        ✗ The walk could not run on the engine, so there is nothing to copy:
        {" "}
        {walkError.value}
      </p>
    );
  }
  if (walk.value !== null && walk.value.steps.length > 0 && c === null) {
    return <p className="desc muted small">Checking the walk on the engine…</p>;
  }
  if (walk.value === null || c === null) {
    return (
      <p className="desc muted small">
        Take a step of your own from any frame (Run, Walk from here), and the
        walk shows here as a scenario to copy and hand to the agent.
      </p>
    );
  }
  return (
    <>
      <p className={c.passed ? "all-clear" : "warn-line"}>
        {c.passed
          ? "✓ Passes as it is, on the engine"
          : "✗ Does not pass as it is"}
      </p>
      {!c.passed && (
        <ul className="failures">
          {c.failures.map((m, i) => <li key={i}>{m}</li>)}
        </ul>
      )}
      <p className="desc muted small">
        One entry for globalArguments.scenarios. Paste it to the agent, which
        names it, adjusts it and saves it.
      </p>
      {c.placeholders.length > 0 && (
        <p className="desc muted small">
          {c.placeholders.length === 1
            ? `The override of ${c.placeholders[0]} carries`
            : `The overrides of ${c.placeholders.join(", ")} carry`}{" "}
          the placeholder note "{OVERRIDE_NOTE}": tell the agent why a person
          granted{" "}
          {c.placeholders.length === 1 ? "it" : "them"}, so the saved note gives
          the reason.
        </p>
      )}
      <div className="insp-actions">
        <button type="button" className="copy" onClick={() => void copyWalk()}>
          ⧉ Copy as scenario
        </button>
      </div>
      <pre
        className="code small"
        tabIndex={0}
        aria-label="The walk as a scenario"
      >
        {c.text}
      </pre>
    </>
  );
}

function ScenariosTab() {
  useSignals();
  const list = runs.value;
  const r = currentRun.value;
  return (
    <div className="insp">
      {list === null && <p className="empty">Running the scenarios…</p>}
      {list !== null && list.length === 0 && <NoRun />}
      {list !== null && list.length > 0 && (
        <>
          <p className="summary">
            {list.filter((s) => s.ok && s.played.passed).length} of{" "}
            {list.length} pass
          </p>
          <ul className="scenarios">
            {list.map((s) => {
              const passed = s.ok && s.played.passed;
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    className={passed ? "pass" : "fail"}
                    title={s.path}
                    aria-pressed={s.name === scenario.value &&
                      walk.value === null}
                    onClick={() => pickScenario(s.name)}
                  >
                    <span className="sv">{passed ? "✓" : "✗"}</span> {s.name}
                    {s.ok && !s.played.passed &&
                      ` · ${s.played.failures.length} unexpected`}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {r !== null && r.ok && r.played.failures.length > 0 && (
        <div className="problem" role="alert">
          <b>{r.name}: steps that did not go as expected</b>
          <ul className="failures">
            {r.played.failures.map((f) => {
              // While a walk is shown, only a step before its branch is the
              // same frame in the walk; the others are the scenario's alone.
              const w = walk.value;
              const shown = w === null || f.step <= w.branchAt;
              return (
                <li key={f.step}>
                  {shown
                    ? (
                      <button
                        type="button"
                        className="link"
                        onClick={() => goFrame(f.step)}
                      >
                        step {f.step}
                      </button>
                    )
                    : <span>step {f.step}</span>} {f.label}: {f.message}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <h3>Copy as scenario</h3>
      <CopyAsScenario />
      {scenarioText.value !== null && (
        <>
          <h3>{scenario.value}, as saved</h3>
          <pre className="code small" tabIndex={0}>{scenarioText.value}</pre>
        </>
      )}
    </div>
  );
}

function PanelBody() {
  useSignals();
  switch (simTab.value) {
    case "run":
      return <RunTab />;
    case "journal":
      return <JournalTab />;
    case "metrics":
      return <MetricsTab />;
    case "scenarios":
      return <ScenariosTab />;
  }
}

export function SimPanel() {
  useSignals();
  const list = runs.value;
  const failing = list?.filter((s) => !s.ok || !s.played.passed).length ?? 0;
  const body = useRef<HTMLDivElement>(null);
  useScrollStop(body);
  return (
    <aside className="panel" aria-label="Simulation">
      <Tabs<SimTab>
        label="Simulation"
        tabs={[
          ["run", "Run"],
          ["journal", "Journal"],
          ["metrics", "Metrics"],
          ["scenarios", failing > 0 ? `Scenarios ✗${failing}` : "Scenarios"],
        ]}
        value={simTab.value}
        onChange={(t) => (simTab.value = t)}
        controls="sim-body"
      />
      <div
        className="panel-body"
        id="sim-body"
        role="tabpanel"
        aria-labelledby={`tab-${simTab.value}`}
        ref={body}
      >
        <PanelBody />
      </div>
    </aside>
  );
}

/** A key the dock may take: not one a focused control already uses. */
function forDock(e: KeyboardEvent): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey) return false;
  const el = e.target instanceof Element ? e.target : null;
  return el === null ||
    el.closest(
        "button, a, input, select, textarea, summary, [role=tree], " +
          "[role=tablist], [contenteditable]",
      ) === null;
}

export function Dock() {
  useSignals();
  const list = frames.value;
  const n = list.length;
  const at = frameIndex.value;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!forDock(e)) return;
      if (e.key === " ") setPlaying(!playing.value);
      else if (e.key === "ArrowRight") goFrame(frameIndex.value + 1);
      else if (e.key === "ArrowLeft") goFrame(frameIndex.value - 1);
      else return;
      e.preventDefault();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const w = walk.value;
  const pending = walkPending.value;
  const { ticks, ribbon } = timeline(list, w === null ? Infinity : w.branchAt);
  const g = good.value;
  const names = runs.value ?? [];
  const onPick = (e: SyntheticEvent<HTMLSelectElement>) => {
    const select = e.currentTarget;
    pickScenario(select.value);
    // A cancelled discard keeps the scenario; show it again.
    select.value = scenario.value ?? "";
  };
  return (
    <div className="dock" role="region" aria-label="Playback">
      <div className="transport">
        <label htmlFor="scn-pick" className="sr-only">Scenario</label>
        <select
          id="scn-pick"
          disabled={names.length === 0}
          value={scenario.value ?? ""}
          onChange={onPick}
        >
          {names.map((s) => (
            <option key={s.name} value={s.name}>
              {s.ok && s.played.passed ? "✓" : "✗"} {s.name}
            </option>
          ))}
        </select>
        {w !== null && <span className="lchip pink">walk</span>}
        <div
          className={pending ? "grp walk-pending" : "grp"}
          role="group"
          aria-label="Transport"
          inert={pending}
        >
          <button
            type="button"
            aria-label="First step"
            onClick={() => goFrame(0)}
          >
            |◀
          </button>
          <button
            type="button"
            aria-label="Back one step"
            onClick={() => goFrame(at - 1)}
          >
            ◁
          </button>
          <button
            type="button"
            className="play"
            aria-label={playing.value ? "Pause" : "Play"}
            disabled={n < 2}
            onClick={() => setPlaying(!playing.value)}
          >
            {playing.value ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            aria-label="Forward one step"
            onClick={() => goFrame(at + 1)}
          >
            ▷
          </button>
          <button
            type="button"
            aria-label="Last step"
            onClick={() => goFrame(n - 1)}
          >
            ▶|
          </button>
          <button
            type="button"
            className="wide"
            aria-label={`Speed ${speed.value} times; change`}
            onClick={() =>
              setSpeed(
                SPEEDS[(SPEEDS.indexOf(speed.value) + 1) % SPEEDS.length],
              )}
          >
            {speed.value}×
          </button>
        </div>
        <span className="frame-count" aria-live="polite">
          {n === 0 ? "–" : `step ${at} / ${n - 1}`}
        </span>
        <span className="keys-hint">Space plays · ← → step</span>
      </div>
      {n > 0 && (
        <div
          className={pending ? "timeline walk-pending" : "timeline"}
          style={{ "--n": String(n) } as CSSProperties}
          inert={pending}
        >
          <div className="ribbon" aria-hidden="true">
            {ribbon.map((s) => {
              const stage = g?.definition.stages.find((x) => x.id === s.stage);
              const meta = modeMeta(stage?.work?.mode);
              const cur = at >= s.from && at <= s.to;
              return (
                <span
                  key={`${s.stage}-${s.from}`}
                  className={`rseg ${meta.cls}${cur ? " cur" : ""}`}
                  style={{ gridColumn: `${s.from + 1} / ${s.to + 2}` }}
                  title={s.stage}
                >
                  <span>{s.stage}</span>
                </span>
              );
            })}
          </div>
          <div className="ticks" role="group" aria-label="Steps">
            {ticks.map((t) => (
              <button
                type="button"
                key={t.index}
                className={[
                  "tick",
                  `k-${t.kind}`,
                  t.refused ? "refused" : "",
                  t.asExpected ? "" : "bad",
                  t.walked ? "walked" : "",
                  t.index === at ? "cur" : "",
                  t.index < at ? "past" : "",
                ].filter(Boolean).join(" ")}
                style={{ gridColumn: String(t.index + 1) }}
                aria-label={`Step ${t.index}: ${t.label}${
                  t.refused ? ", refused" : ""
                }${t.asExpected ? "" : ", not as expected"}${
                  t.walked ? ", your step" : ""
                }`}
                aria-current={t.index === at ? "step" : undefined}
                title={`${t.index} · ${t.label}`}
                onClick={() => goFrame(t.index)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
