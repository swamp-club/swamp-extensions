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
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Spinner,
} from "@swamp-club/ui";
import { CheckIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { Fragment, type ReactNode, useState } from "react";
import { messageOf, useWaiting } from "../chat/hooks.ts";
import { costOf, timeOf, type Turn } from "../chat/model.ts";
import {
  barOf,
  dataIn,
  endedAs,
  nameOf,
  secondsOf,
  type Step,
  type Trace,
  wentWrong,
  whyNone,
} from "../chat/steps.ts";
import { Folded } from "./Folded.tsx";
import { JsonView } from "./JsonView.tsx";

const count = (n: number) => n.toLocaleString("en");

/** What a step returned or said: only ever as text, or as a tree of it. */
function Text({ label, text }: { label: string; text: string }) {
  return (
    <section aria-label={label} className="flex min-w-0 flex-col gap-1">
      <p className="text-muted-foreground">{label}</p>
      <JsonView value={dataIn(text) ?? text} title={label} />
    </section>
  );
}

const SAID: Record<string, string> = {
  model: "What the model wrote first",
  tool: "What it returned",
  correction: "What was wrong with the answer",
};

function Inside(
  { step, index, turn, trace }: {
    step: Step;
    index: number;
    turn: Turn;
    trace?: Trace;
  },
) {
  const call = step.kind === "tool"
    ? turn.toolCalls[step.call ?? -1]
    : undefined;
  const kept = trace?.get(index);
  const facts = [
    ["Began", `${secondsOf(step.at)} after the question`],
    ["Took", secondsOf(step.ms)],
    ...(step.ended === undefined ? [] : [["Ended", endedAs(step.ended)]]),
    ...(step.inputTokens === undefined ? [] : [[
      "Tokens",
      `${step.estimated ? "at most " : ""}${count(step.inputTokens)} in, ${
        count(step.outputTokens ?? 0)
      } out`,
    ]]),
    ...(step.costUsd === undefined ? [] : [[
      "Cost",
      costOf({ costUsd: step.costUsd, estimated: step.estimated }),
    ]]),
    ...(step.chars === undefined
      ? []
      : [["Given to the model", `${count(step.chars)} characters`]]),
  ];
  return (
    <>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
        {facts.map(([name, value]) => (
          <Fragment key={name}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="min-w-0 break-words">{value}</dd>
          </Fragment>
        ))}
      </dl>
      {call && (
        <section aria-label="Arguments" className="flex flex-col gap-1">
          <p className="text-muted-foreground">Arguments</p>
          <JsonView
            value={call.arguments ?? {}}
            title={`Arguments of ${call.tool}`}
          />
        </section>
      )}
      {kept?.text !== undefined
        ? (
          <Text
            label={SAID[step.kind] ?? "What was kept"}
            text={kept.text}
          />
        )
        : trace && (step.kind !== "model" || kept)
        ? <p className="text-muted-foreground">{whyNone(kept)}</p>
        : step.kind !== "tool"
        ? null
        : (
          <p className="text-muted-foreground">
            {turn.trace === undefined
              ? "What this tool returned isn't saved."
              : "What this tool returned can be opened above."}
          </p>
        )}
    </>
  );
}

function StepView(
  props: { step: Step; index: number; turn: Turn; trace?: Trace },
) {
  const { step, turn } = props;
  const wrong = wentWrong(step, turn);
  const { left, width } = barOf(step, turn.steps ?? []);
  return (
    <li>
      <Collapsible className="group/step">
        <CollapsibleTrigger className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left hover:bg-accent">
          <ChevronRightIcon className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/step:rotate-90" />
          <span
            className={`w-40 min-w-0 truncate ${
              step.kind === "tool" ? "font-mono" : ""
            }`}
          >
            {nameOf(step, turn)}
          </span>
          {step.kind === "correction"
            ? <span className="size-3.5 shrink-0" />
            : wrong
            ? (
              <XIcon
                className="size-3.5 shrink-0 text-[var(--swamp-danger)]"
                aria-label="failed"
              />
            )
            : <CheckIcon className="size-3.5 shrink-0" aria-label="worked" />}
          <span
            className="relative h-2 min-w-12 flex-1 rounded-sm bg-muted"
            aria-hidden
          >
            <span
              className={`absolute inset-y-0 rounded-sm ${
                wrong
                  ? "bg-[var(--swamp-danger)]"
                  : step.kind === "tool"
                  ? "bg-primary/50"
                  : "bg-primary"
              }`}
              style={{ left: `${left}%`, width: `${width}%` }}
            />
          </span>
          <span className="w-16 shrink-0 text-right tabular-nums">
            {secondsOf(step.ms)}
          </span>
          <span className="min-w-16 shrink-0 text-right text-muted-foreground tabular-nums">
            {step.costUsd === undefined
              ? ""
              : costOf({ costUsd: step.costUsd, estimated: step.estimated })}
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-1.5 mb-2 flex min-w-0 flex-col gap-2 pl-6">
          <Inside {...props} />
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

function OpenTrace({ keep, busy, error, onOpen }: {
  keep: string;
  busy: boolean;
  error?: string;
  onOpen(): void;
}) {
  const waiting = useWaiting(
    busy,
    "Waiting for the agent. It may be answering another question",
  );
  return (
    <>
      <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
        <Button size="sm" variant="outline" disabled={busy} onClick={onOpen}>
          {busy && <Spinner />}
          Open what the tools returned
        </Button>
        <span role="status">
          {waiting ?? `Kept for ${timeOf(keep) ?? keep}`}
        </span>
      </p>
      {error !== undefined && (
        <Alert variant="destructive">
          <AlertTitle>It could not be opened</AlertTitle>
          <AlertDescription className="whitespace-pre-wrap">
            {error}
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}

/** How the agent got to its answer, step by step on one line of time. */
export function Steps({ turn, onOpenTrace }: {
  turn: Turn;
  onOpenTrace(id: string): Promise<Trace>;
}) {
  const [trace, setTrace] = useState<Trace>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const steps = turn.steps ?? [];
  const open = async () => {
    setBusy(true);
    setError(undefined);
    try {
      setTrace(await onOpenTrace(turn.id));
    } catch (error) {
      setError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  const used = turn.toolCalls.map(({ tool, ok }, i): ReactNode => (
    <Fragment key={i}>
      {i > 0 && ", "}
      <span className="font-mono">{tool}</span>
      {!ok && " (failed)"}
    </Fragment>
  ));
  return (
    <Folded
      label={
        <span className="min-w-0 break-words text-left">
          {`${steps.length} step${steps.length === 1 ? "" : "s"}`}
          {used.length > 0 && <>{" · used "}{used}</>}
        </span>
      }
    >
      {turn.trace !== undefined && trace === undefined && (
        <OpenTrace
          keep={turn.trace}
          busy={busy}
          error={error}
          onOpen={() => void open()}
        />
      )}
      <ol className="flex min-w-0 flex-col" aria-label="Steps">
        {steps.map((step, i) => (
          <StepView key={i} step={step} index={i} turn={turn} trace={trace} />
        ))}
      </ol>
    </Folded>
  );
}
