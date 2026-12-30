// Copyright (C) 2026 Elder Swamp Club, Inc.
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
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Checkbox,
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Spinner,
} from "@swamp-club/ui";
import {
  CheckIcon,
  ChevronRightIcon,
  CircleDashedIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import {
  type CaseResult,
  type CaseStatus,
  type EvalCase,
  type EvalSettings,
  mostFor,
  type Report,
  type ReportSummary,
  runsOf,
} from "../chat/evals.ts";
import { type Running, useSlow } from "../chat/hooks.ts";
import { costOf, factsOf, pricedBy } from "../chat/model.ts";
import { Answer } from "./Answer.tsx";
import { ConfirmDelete } from "./ConfirmDelete.tsx";
import { copyButton } from "./CopyButton.tsx";
import { fullTime, relativeTime } from "./format.ts";
import { JsonTree } from "./JsonTree.tsx";
import { Question, ToolCallView } from "./TurnView.tsx";

const DANGER = "text-[var(--swamp-danger)]";

function Status({ status }: { status?: CaseStatus | "running" }) {
  if (status === "running") return <Spinner className="size-4 shrink-0" />;
  if (status === "passed") {
    return (
      <CheckIcon
        className="size-4 shrink-0 text-[var(--swamp-success)]"
        aria-label="passed"
      />
    );
  }
  if (status === "failed") {
    return (
      <XIcon className={cn("size-4 shrink-0", DANGER)} aria-label="failed" />
    );
  }
  return (
    <CircleDashedIcon
      className="size-4 shrink-0 text-muted-foreground"
      aria-label="not run"
    />
  );
}

function Part({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-1.5">
      <h4 className="font-medium text-muted-foreground text-xs">{label}</h4>
      {children}
    </section>
  );
}

function Outcome({ result }: { result: CaseResult }) {
  return (
    <>
      {result.toolCalls.length > 0 && (
        <Part label="Tools">
          {result.toolCalls.map((call, i) => (
            <ToolCallView key={i} call={call} mocked={call.mocked} />
          ))}
        </Part>
      )}
      <Part label="Answer">
        {result.reason !== undefined
          ? <p className="whitespace-pre-wrap text-sm">{result.reason}</p>
          : result.output !== undefined
          ? <JsonTree value={result.output} copy={copyButton} />
          : <Answer text={result.answer ?? ""} copy={copyButton} />}
        {result.note && (
          <p className="text-muted-foreground text-xs">{result.note}</p>
        )}
      </Part>
    </>
  );
}

/** One case: as it ran in the report, or as the settings have it. */
function Case(props: {
  name: string;
  /** Unset for one that is no longer in the settings. */
  now?: EvalCase;
  result?: CaseResult;
  running?: CaseStatus | "running";
  chosen: boolean;
  locked: boolean;
  onChoose(chosen: boolean): void;
}) {
  const { name, now, result } = props;
  const mocks = result ? result.mocks : now?.mocks;
  const checks = result && result.checks.length > 0
    ? result.checks
    : (now?.assert ?? []).map((expression) => ({
      expression,
      passed: undefined,
      result: undefined,
    }));
  return (
    <li className="rounded-md border">
      <Collapsible className="group/case">
        <div className="flex items-center gap-2 px-3 py-2">
          {now && (
            <Checkbox
              checked={props.chosen}
              disabled={props.locked}
              onCheckedChange={(on) => props.onChoose(on === true)}
              aria-label={`Select ${name}`}
            />
          )}
          <CollapsibleTrigger className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm">
            <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/case:rotate-90" />
            <Status status={props.running ?? result?.status} />
            <span className="truncate font-mono">{name}</span>
            {!now && <Badge variant="outline">no longer in the settings</Badge>}
            {result && (
              <span className="ml-auto shrink-0 text-muted-foreground text-xs">
                {factsOf(result)}
              </span>
            )}
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="flex min-w-0 flex-col gap-4 border-t p-3">
          <Part label="Sent">
            <Question text={result?.sent ?? now?.sent ?? ""} />
          </Part>
          <Part label="Checks">
            {checks.length === 0
              ? (
                <p className="text-muted-foreground text-sm">
                  None: it passes when there is an answer.
                </p>
              )
              : (
                <ul className="flex flex-col gap-1.5">
                  {checks.map(({ expression, passed, result }, i) => (
                    <li key={i} className="flex min-w-0 items-start gap-2">
                      <Status
                        status={passed === undefined
                          ? undefined
                          : passed
                          ? "passed"
                          : "failed"}
                      />
                      <span className="min-w-0 break-words font-mono text-xs">
                        {expression}
                        {result !== undefined && (
                          <span className="block text-muted-foreground">
                            {result}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
          </Part>
          {mocks && (
            <Part label="In place of running tools">
              <JsonTree value={mocks} copy={copyButton} />
            </Part>
          )}
          {result && <Outcome result={result} />}
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

function ReportList(props: {
  reports: readonly ReportSummary[];
  id?: string;
  deleting?: string;
  onSelect(id: string): void;
  onDelete(id: string): void;
}) {
  const [confirming, setConfirming] = useState<string>();
  return (
    <>
      <ul className="flex flex-col gap-0.5" aria-label="Your eval reports">
        {props.reports.map((report) => {
          const { id, passed, failed, notRun, startedAt } = report;
          const count = `${passed}/${passed + failed + notRun} passed`;
          return (
            <li key={id} className="flex items-start gap-1">
              <button
                type="button"
                onClick={() => props.onSelect(id)}
                aria-current={id === props.id}
                title={fullTime(startedAt)}
                className={cn(
                  "flex min-w-0 flex-1 flex-col rounded-md px-2 py-1.5 text-left hover:bg-accent",
                  id === props.id && "bg-accent",
                )}
              >
                <span className="text-sm">{count}</span>
                <span className="text-muted-foreground text-xs">
                  {id === props.deleting
                    ? "Deleting…"
                    : `${relativeTime(startedAt)} · ${costOf(report)}`}
                </span>
              </button>
              <Button
                size="icon-sm"
                variant="ghost"
                className="shrink-0 text-muted-foreground"
                aria-label={`Delete report: ${count}`}
                title="Delete report"
                disabled={props.deleting !== undefined}
                onClick={() => setConfirming(id)}
              >
                <Trash2Icon className="size-4" />
              </Button>
            </li>
          );
        })}
      </ul>
      <ConfirmDelete
        title={confirming === undefined ? undefined : "Delete this report?"}
        onDelete={() => {
          if (confirming !== undefined) props.onDelete(confirming);
        }}
        onClose={() => setConfirming(undefined)}
      >
        This deletes the saved questions and answers in it. The logs of its run
        stay until your admin’s cleanup removes them.
      </ConfirmDelete>
    </>
  );
}

export function EvalsView(props: {
  settings?: EvalSettings;
  /** Why reports are not kept, if they are not. */
  unkept?: string;
  reports: readonly ReportSummary[];
  more: boolean;
  loading: boolean;
  error?: string;
  onReload(): void;
  id?: string;
  one: { value?: Report; loading: boolean; error?: string; reload(): void };
  running?: Running;
  /** The viewer's cases are running on another agent. */
  elsewhere: boolean;
  deleting?: string;
  local: boolean;
  onSelect(id: string): void;
  onDelete(id: string): void;
  onRun(names: string[]): void;
}) {
  const { settings, running, one } = props;
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());
  const slow = useSlow(props.loading || one.loading);
  const cases = settings?.cases ?? [];
  const report = one.value;
  const results = new Map(report?.cases.map((one) => [one.name, one]) ?? []);
  const gone = [...results.keys()].filter((name) =>
    !cases.some((one) => one.name === name)
  );
  const picked = cases.map(({ name }) => name).filter((name) =>
    chosen.has(name)
  );
  const missed = cases.map(({ name }) => name).filter((name) => {
    const result = results.get(name);
    return result !== undefined && result.status !== "passed";
  });
  const off = settings?.costUsd === undefined;
  const locked = running !== undefined || props.elsewhere || props.local || off;

  const run = (label: string, names: string[]) => (
    <Button
      size="sm"
      variant={label === "Run all" ? "default" : "outline"}
      disabled={locked || names.length === 0}
      onClick={() => props.onRun(names)}
    >
      {label}
      {settings && names.length > 0 && !off && (
        <span className="opacity-80">
          {` (${names.length}, at most $${
            mostFor(names.length, settings).toFixed(2)
          })`}
        </span>
      )}
    </Button>
  );

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          {run("Run all", cases.map(({ name }) => name))}
          {run("Run selected", picked)}
          {missed.length > 0 && (
            <Button
              size="sm"
              variant="ghost"
              disabled={locked}
              onClick={() => setChosen(new Set(missed))}
            >
              Select those that didn’t pass
            </Button>
          )}
        </div>
        <p className="text-muted-foreground text-xs" role="status">
          {props.local
            ? "Running evals needs swamp serve --dashboard: the local dashboard can't run methods"
            : off
            ? "Evals are off for this agent. An admin turns them on by setting evals.costUsd, the most that one may cost."
            : running
            ? `${running.done.size} of ${running.names.length} cases done. Other people's questions to this agent wait meanwhile${
              runsOf(running.names).length > 1
                ? ". Keep this page open: the cases go ten at a time"
                : "."
            }`
            : props.elsewhere
            ? "Your cases are still running on another agent."
            : `The cases are asked as you, so they read only what you may read. ${
              props.unkept
                ? `${props.unkept} The same goes for reports, so you see each one once.`
                : "Anyone who may read this agent's data can read the reports."
            }`}
        </p>
        {props.error !== undefined && (
          <Alert variant="destructive">
            <AlertTitle>Your reports could not be loaded</AlertTitle>
            <AlertDescription>
              <p className="whitespace-pre-wrap">{props.error}</p>
              <Button size="sm" variant="outline" onClick={props.onReload}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}
        {one.error !== undefined && (
          <Alert variant="destructive">
            <AlertTitle>This report could not be loaded</AlertTitle>
            <AlertDescription>
              <p className="whitespace-pre-wrap">{one.error}</p>
              <Button size="sm" variant="outline" onClick={one.reload}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}
        {(props.loading || one.loading) && (
          <p className="flex items-center gap-2 text-muted-foreground text-sm">
            <Spinner />
            {slow
              ? "Waiting for the agent. It may be answering a question"
              : "Loading…"}
          </p>
        )}
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex shrink-0 flex-col gap-2 md:w-56">
            <h2 className="font-semibold text-muted-foreground text-xs uppercase tracking-wide">
              Your reports
            </h2>
            {!props.loading && props.error === undefined &&
              props.reports.length === 0 && (
              <p className="text-muted-foreground text-sm">None yet.</p>
            )}
            <ReportList
              reports={props.reports}
              id={props.id}
              deleting={props.deleting}
              onSelect={props.onSelect}
              onDelete={props.onDelete}
            />
            {props.more && (
              <p className="text-muted-foreground text-xs">
                Older ones aren’t shown.
              </p>
            )}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h2 className="font-semibold text-muted-foreground text-xs uppercase tracking-wide">
              Cases
            </h2>
            {report && (
              <p className="text-muted-foreground text-xs">
                {`${
                  fullTime(report.startedAt)
                } · ${report.model} · ${report.passed} passed, ${report.failed} failed, ${report.notRun} not run · ${
                  costOf(report)
                } ${pricedBy(report)}${
                  report.servedBy === undefined
                    ? ""
                    : ` · answered by ${report.servedBy}`
                }`}
              </p>
            )}
            {cases.length + gone.length === 0 && (
              <p className="text-muted-foreground text-sm">
                This agent has no test cases. An admin adds them to its
                settings.
              </p>
            )}
            <ul className="flex flex-col gap-2" aria-label="Cases">
              {[...cases.map(({ name }) => name), ...gone].map((name) => (
                <Case
                  key={name}
                  name={name}
                  now={cases.find((one) => one.name === name)}
                  result={results.get(name)}
                  running={running?.names.includes(name)
                    ? running.done.get(name) ?? "running"
                    : undefined}
                  chosen={chosen.has(name)}
                  locked={locked}
                  onChoose={(on) => {
                    const next = new Set(chosen);
                    if (on) next.add(name);
                    else next.delete(name);
                    setChosen(next);
                  }}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
