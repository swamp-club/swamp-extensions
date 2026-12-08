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
// The inspector: select a stage, an exit or a gate to understand it. A
// stage shows every field the definition schema allows it, in the field
// explorer (field_explorer.tsx), with its exits as cards whose gates can be
// selected. With nothing selected it shows the factory definition as a
// whole.

import { useSignals } from "@preact/signals-react/runtime";
import type { TransitionView } from "../../extensions/models/_lib/engine/design_view.ts";
import { useLayoutEffect, useRef } from "react";
import {
  FieldBoxView,
  FieldExplorer,
  FieldName,
  FieldRows,
  keepFieldStop,
  moveFieldStop,
  onFieldKey,
} from "./field_explorer.tsx";
import { gateRows, gateTypeRow, transitionRows } from "./field_rows.ts";
import { type ProductFlow, productFlow } from "./flow.ts";
import type { FactoryDefinition } from "../../extensions/models/_lib/engine/definition_schema.ts";
import { ANY_ID } from "./layout.ts";
import { gateIdentity, type Target, targetAt, targetKey } from "./selection.ts";
import { changed, good, graph, select, selection } from "./state.ts";
import { CopyButton, modeMeta, MODES, onCopyKey, TARGET_ATTR } from "./ui.tsx";

/** Each definition's product flows, worked out once. */
const flowCache = new WeakMap<FactoryDefinition, Map<string, ProductFlow>>();
function flowsOf(definition: FactoryDefinition): Map<string, ProductFlow> {
  let flows = flowCache.get(definition);
  if (flows === undefined) {
    flows = productFlow(definition);
    flowCache.set(definition, flows);
  }
  return flows;
}

/** The stage (or ANY_ID) whose details to show for a selection. */
function focusStage(sel: Target | null): string | null {
  if (sel === null) return null;
  if (sel.kind === "stage") return sel.stage;
  if (sel.kind === "any") return ANY_ID;
  if (sel.kind === "finding") {
    const g = good.value;
    const at = g === null ? null : targetAt(g.definition, sel.path);
    return at === null ? null : focusStage(at);
  }
  return sel.stage ?? ANY_ID;
}

export function Inspector() {
  useSignals();
  const root = useRef<HTMLDivElement>(null);
  // The field names are one tab stop; keep it on a shown one as rows change.
  useLayoutEffect(() => {
    const el = root.current;
    keepFieldStop(el);
    if (el === null) return;
    // Opening or closing a details shows or hides field names; toggle does
    // not bubble, so it is caught on the way down.
    const toggled = () => keepFieldStop(el);
    el.addEventListener("toggle", toggled, true);
    return () => el.removeEventListener("toggle", toggled, true);
  });
  const g = good.value;
  if (g === null) {
    return (
      <p className="empty">No factory definition that passes the schema yet.</p>
    );
  }
  const stage = focusStage(selection.value);
  return (
    <div
      className="insp"
      ref={root}
      onKeyDown={(e) => {
        onFieldKey(e, root.current);
        onCopyKey(e);
      }}
      onFocus={(e) => {
        const t = e.target as HTMLElement;
        if (t.matches?.(".fname")) moveFieldStop(root.current, t);
      }}
    >
      {stage === null
        ? <Overview />
        : stage === ANY_ID
        ? <AnyStage />
        : <StageDetails id={stage} />}
      <FieldBoxView />
    </div>
  );
}

function Overview() {
  useSignals();
  const g = good.value!;
  const v = g.view;
  const modes = new Map<string, number>();
  for (const s of v.stages) {
    const m = s.work?.mode ?? "none";
    modes.set(m, (modes.get(m) ?? 0) + 1);
  }
  const all = [
    ...v.stages.flatMap((s) => s.transitions),
    ...v.globalTransitions,
  ];
  const stops = all.filter((t) => t.humanStop).length;
  const cond = all.filter((t) => t.conditionalHumanStop).length;
  const loops = all.filter((t) => t.loop).length;
  return (
    <>
      <p className="eyebrow">Factory definition</p>
      <h2 className="insp-title">{v.name}</h2>
      <p className="path-line">{g.file}</p>
      {v.description
        ? <p className="desc">{v.description}</p>
        : <p className="desc muted">No description.</p>}
      <dl className="stats">
        <div>
          <dt>Stages</dt>
          <dd>{v.stages.length}</dd>
        </div>
        <div>
          <dt>Exits</dt>
          <dd>{all.length}</dd>
        </div>
        <div>
          <dt>Human stops</dt>
          <dd className="gold">
            {stops}
            {cond > 0 && <small>+{cond} conditional</small>}
          </dd>
        </div>
        <div>
          <dt>Loops back</dt>
          <dd className="pink">{loops}</dd>
        </div>
      </dl>
      <h3>Work modes</h3>
      <ul className="modes-list">
        {[...modes].map(([m, n]) => {
          const meta = MODES[m] ?? MODES.none;
          return (
            <li className={meta.cls} key={m}>
              <span className="mchip">{meta.glyph} {meta.label}</span>
              <span className="n">{n}</span>
              <span className="blurb">{meta.blurb}</span>
            </li>
          );
        })}
      </ul>
      <h3>Reading the graph</h3>
      <ul className="key">
        <li>
          <span className="k-lane">Open</span> A{" "}
          {graph.value?.orientation === "down" ? "column" : "row"}{" "}
          is the tracker status a ticket shows while the work is in that stage.
        </li>
        <li>
          <span className="k-fwd" aria-hidden="true" /> Forward.{" "}
          <span className="k-loop" aria-hidden="true" />{" "}
          A loop back (rework, dashed).{" "}
          <span className="k-glob" aria-hidden="true" />{" "}
          A global exit, from any stage (dotted).
        </li>
        <li>
          <span className="k-human">◆</span> A person approves.{" "}
          <span className="k-cond">◇</span> Only when a condition holds.{" "}
          <b>✋</b> A manual exit a person takes.{" "}
          <span className="k-pip" aria-hidden="true" /> Any other gate.
        </li>
        <li>
          <span className="c-changed-key">Changed</span>{" "}
          The stage differs from what you last looked at. Selecting it marks it
          seen.
        </li>
        <li>
          Select a stage, an exit or a gate to inspect it. Copy reference gives
          a line to paste to the agent, which makes the change; the page reloads
          when the file does.
        </li>
      </ul>
    </>
  );
}

function AnyStage() {
  useSignals();
  const g = good.value!;
  const target: Target = { kind: "any" };
  return (
    <>
      <p className="eyebrow">Global exits</p>
      <h2 className="insp-title">Any stage</h2>
      <div className="insp-actions">
        <CopyButton target={target} label="the global exits" />
      </div>
      <p className="desc">
        Open from every stage but a terminal one. They never close a cycle.
      </p>
      <h3>Exits</h3>
      {g.view.globalTransitions.map((t) => (
        <ExitCard key={t.path} t={t} stage={null} />
      ))}
    </>
  );
}

function StageDetails({ id }: { id: string }) {
  useSignals();
  const g = good.value!;
  const s = g.view.stages.find((x) => x.id === id);
  if (s === undefined) return <Overview />;
  const spec = g.definition.stages.find((x) => x.id === id)!;
  const meta = modeMeta(s.work?.mode);
  const tile = graph.value?.tiles.get(id);
  const lane = tile === undefined ? undefined : graph.value!.lanes[tile.lane];
  const target: Target = { kind: "stage", stage: id };
  return (
    <>
      <p className="eyebrow">
        Stage{s.initial ? " · entry" : ""}
        {s.terminal ? " · terminal" : ""}
        {changed.value.has(id) ? " · changed" : ""}
      </p>
      <h2 className="insp-title">{s.id}</h2>
      <div className="chips">
        <span className={`mchip ${meta.cls}`} title={meta.blurb}>
          {meta.glyph} {meta.label}
        </span>
        {lane !== undefined && (
          <span className="lchip lane-chip">{lane.label}</span>
        )}
      </div>
      <div className="insp-actions">
        <CopyButton target={target} label={`stage ${id}`} />
      </div>
      <FieldExplorer
        spec={spec}
        at={["stages", g.definition.stages.indexOf(spec)]}
        flows={flowsOf(g.definition)}
        findings={g.view.findings.filter((f) => f.stage === id)}
        {...(s.work?.includes !== undefined
          ? { includes: s.work.includes }
          : {})}
        exits={s.transitions.map((t) => (
          <ExitCard key={t.path} t={t} stage={id} />
        ))}
      />
    </>
  );
}

function ExitCard({ t, stage }: { t: TransitionView; stage: string | null }) {
  useSignals();
  const g = good.value!;
  const sel = selection.value;
  const target: Target = { kind: "exit", stage, exit: t.name };
  const selected = targetKey(sel) === targetKey(target);
  const stageIndex = stage === null
    ? -1
    : g.definition.stages.findIndex((s) => s.id === stage);
  const list = stage === null
    ? g.definition.globalTransitions ?? []
    : g.definition.stages[stageIndex]?.transitions ?? [];
  const exitIndex = list.findIndex((x) => x.name === t.name);
  const spec = list[exitIndex];
  const exitAt = stage === null
    ? ["globalTransitions", exitIndex]
    : ["stages", stageIndex, "transitions", exitIndex];
  const gates = spec?.gates ?? [];
  const from = stage ?? "any stage";
  return (
    <article
      className={`exit-card${selected ? " sel" : ""}${
        t.humanStop ? " human" : ""
      }`}
    >
      <header>
        <button
          type="button"
          className="exit-pick"
          aria-pressed={selected}
          {...{ [TARGET_ATTR]: JSON.stringify(target) }}
          onClick={() => select(target)}
        >
          <b>{t.name}</b>
          <span className="to">→ {t.to}</span>
        </button>
        {t.loop && <span className="lchip pink">↺ loop back</span>}
        {t.humanStop
          ? <span className="lchip gold">◆ person decides</span>
          : t.conditionalHumanStop
          ? <span className="lchip gold">◇ person, if…</span>
          : null}
        {t.manual && <span className="lchip">✋ manual</span>}
      </header>
      {spec !== undefined && (
        <FieldRows rows={transitionRows(spec, stage, exitAt)} />
      )}
      {t.gates.length > 0
        ? (
          <ul className="gates">
            {t.gates.map((gv, k) => {
              const gateTarget: Target = {
                kind: "gate",
                stage,
                exit: t.name,
                gate: gateIdentity(gates, k),
              };
              const gateSel = targetKey(sel) === targetKey(gateTarget);
              const gateKey = `f-${stage ?? "any"}-x-${t.name}-g${k}`
                .replace(/[^A-Za-z0-9_-]+/g, "-");
              return (
                <li
                  key={k}
                  className={`${
                    gv.human ? (gv.when ? "g-cond" : "g-human") : ""
                  }${gateSel ? " sel" : ""}`}
                >
                  <div className="gate-line">
                    <FieldName
                      row={gateTypeRow(gv.type, gateKey)}
                      className="gt"
                    />
                    <button
                      type="button"
                      className="gate-pick"
                      aria-pressed={gateSel}
                      {...{ [TARGET_ATTR]: JSON.stringify(gateTarget) }}
                      onClick={() => select(gateTarget)}
                    >
                      <span>{gv.text}</span>
                    </button>
                  </div>
                  {gv.description && <p className="gdesc">{gv.description}</p>}
                  {gates[k] !== undefined && (
                    <FieldRows
                      rows={gateRows(gates[k], gateKey, [
                        ...exitAt,
                        "gates",
                        k,
                      ])}
                    />
                  )}
                  {gateSel && (
                    <CopyButton
                      target={gateTarget}
                      label={`the ${gv.type} gate on exit ${t.name}`}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )
        : (
          <p className="muted small">
            No gates: the exit is open as soon as it is tried.
          </p>
        )}
      <div className="exit-actions">
        <CopyButton target={target} label={`exit ${t.name} from ${from}`} />
      </div>
    </article>
  );
}
