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
// Findings: the schema's errors when the file fails it, else the graph
// analysis's errors and warnings. Selecting a finding walks its trace
// across the graph, one stage at a time (all at once under reduced motion),
// and marks its path in the source.

import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { DEFINITION_SCHEMA_VERSION } from "../../extensions/models/_lib/engine/definition_schema.ts";
import type { Located, Problem } from "./model.ts";
import { findingTarget, targetKey } from "./selection.ts";
import { good, loaded, select, selection, trace } from "./state.ts";
import { CopyButton, onCopyKey, TARGET_ATTR } from "./ui.tsx";

const STEP_MS = 450;
let walk: ReturnType<typeof setInterval> | undefined;

export function walkTrace(stages: string[]) {
  clearInterval(walk);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (stages.length === 0) {
    trace.value = null;
    return;
  }
  trace.value = { stages, step: reduced ? stages.length - 1 : 0 };
  if (reduced) return;
  walk = setInterval(() => {
    const t = trace.value;
    if (t === null || t.stages !== stages || t.step >= stages.length - 1) {
      clearInterval(walk);
      return;
    }
    trace.value = { stages, step: t.step + 1 };
  }, STEP_MS);
}

function pickFinding(f: Located) {
  select(findingTarget(f));
  walkTrace(f.trace ?? (f.stage ? [f.stage] : []));
}

/** Up and Down move between the list's buttons of one class. */
function moveInList(e: ReactKeyboardEvent<HTMLElement>, cls: string) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const items = [
    ...e.currentTarget.querySelectorAll<HTMLButtonElement>(`button.${cls}`),
  ];
  const i = items.indexOf(e.target as HTMLButtonElement);
  if (i < 0) return;
  const next = items[i + (e.key === "ArrowDown" ? 1 : -1)];
  if (next === undefined) return;
  e.preventDefault();
  next.focus();
}

export function Findings() {
  useSignals();
  const from = loaded.value?.upgradedFrom ?? null;
  return (
    <>
      {from !== null && <UpgradedNote from={from} />}
      <FileFindings />
    </>
  );
}

/** Says the file is shown upgraded from an older schemaVersion. */
function UpgradedNote({ from }: { from: number }) {
  useSignals();
  return (
    <p className="desc upgraded">
      This file is written at schemaVersion {from}. It is shown upgraded to{" "}
      {DEFINITION_SCHEMA_VERSION}, as validate and work items read it, so paths
      name the upgraded form and are not marked in the source. The factory's
      next validate writes the upgrade into the file.
    </p>
  );
}

function FileFindings() {
  useSignals();
  const l = loaded.value;
  if (l !== null && !l.ok) return <Problems problems={l.problems} />;
  const g = good.value;
  if (g === null) return null;
  if (g.findings.length === 0) {
    return (
      <div className="insp">
        <p className="all-clear">✓ No findings</p>
        <p className="desc">
          Every stage is reachable, every loop is bounded, no two exits can be
          taken without a person choosing, and every product a stage injects is
          produced on every path into it.
        </p>
      </div>
    );
  }
  const selKey = targetKey(selection.value);
  const errors = g.findings.filter((f) => f.severity === "error").length;
  return (
    <div
      onKeyDown={(e) => {
        if (onCopyKey(e)) return;
        moveInList(e, "finding");
      }}
    >
      <p className="summary">
        {errors} error{errors === 1 ? "" : "s"}, {g.findings.length - errors}
        {" "}
        warning{g.findings.length - errors === 1 ? "" : "s"}. Errors are
        problems a work item will hit; warnings are designs worth a second look.
      </p>
      <ul className="findings">
        {g.findings.map((f, i) => {
          const target = findingTarget(f);
          const sel = targetKey(target) === selKey;
          return (
            <li key={`${i}:${f.code}:${f.path}`} className={sel ? "sel" : ""}>
              <button
                type="button"
                className={`finding ${f.severity}`}
                aria-pressed={sel}
                {...{ [TARGET_ATTR]: JSON.stringify(target) }}
                onClick={() =>
                  pickFinding(f)}
              >
                <span className="sev">
                  {f.severity === "error" ? "✖ ERROR" : "▲ WARNING"}
                </span>
                <code className="code-name">{f.code}</code>
                <span className="msg">{f.message}</span>
                <span className="where">
                  {f.path}
                  {f.range !== null ? ` · line ${f.range.line + 1}` : ""}
                  {f.trace ? ` · trace of ${f.trace.length}` : ""}
                </span>
              </button>
              {sel && (
                <CopyButton target={target} label={`the ${f.code} finding`} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Problems({ problems }: { problems: Problem[] }) {
  useSignals();
  return (
    <div className="problems" role="alert">
      <p className="summary">
        The file does not pass the schema, so it was not analysed. The graph
        shows the last version that passed. The agent's next edit reloads it.
      </p>
      <ul className="findings">
        {problems.map((p, i) => (
          <li key={i}>
            <div className="finding error">
              <span className="sev">✖ SCHEMA</span>
              <code className="code-name">{p.path}</code>
              <span className="msg">{p.message}</span>
              {p.range !== null && (
                <span className="where">line {p.range.line + 1}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
