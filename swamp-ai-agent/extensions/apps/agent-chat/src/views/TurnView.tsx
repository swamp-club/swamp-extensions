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

import { Alert, AlertDescription, AlertTitle, Badge } from "@swamp-club/ui";
import { CheckIcon, XIcon } from "lucide-react";
import { Fragment } from "react";
import {
  costOf,
  factsOf,
  pricedBy,
  sentIn,
  tookFor,
  type ToolCall,
  type Turn,
} from "../chat/model.ts";
import type { Trace } from "../chat/steps.ts";
import { copyOf } from "../chat/text.ts";
import { Answer } from "./Answer.tsx";
import { copyButton } from "./CopyButton.tsx";
import { Folded } from "./Folded.tsx";
import { fullTime } from "./format.ts";
import { JsonView } from "./JsonView.tsx";
import { Steps } from "./Steps.tsx";

const TITLES = {
  limit: "The question reached a limit",
  failed: "The question failed",
  cancelled: "The question was cancelled",
};

/** What somebody sent, as they typed it. */
export function Question({ text }: { text: string }) {
  const { question, input } = sentIn(text);
  return (
    <div className="ml-auto flex max-w-[85%] flex-col gap-2 rounded-lg bg-secondary px-4 py-3 text-secondary-foreground text-sm">
      {question !== undefined && (
        <p className="whitespace-pre-wrap break-words">{question}</p>
      )}
      {input && Object.keys(input).length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 font-mono text-xs">
          {Object.entries(input).map(([name, value]) => (
            <Fragment key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="min-w-0 break-words">
                {typeof value === "string" ? value : JSON.stringify(value)}
              </dd>
            </Fragment>
          ))}
        </dl>
      )}
    </div>
  );
}

export function ToolCallView(
  { call, mocked = false }: { call: ToolCall; mocked?: boolean },
) {
  return (
    <Folded
      label={
        <>
          <span className="font-mono">{call.tool}</span>
          {call.ok
            ? <CheckIcon className="size-3.5" aria-label="worked" />
            : (
              <XIcon
                className="size-3.5 text-[var(--swamp-danger)]"
                aria-label="failed"
              />
            )}
          {mocked && <Badge variant="outline">mocked</Badge>}
        </>
      }
    >
      <JsonView
        value={call.arguments ?? {}}
        title={`Arguments of ${call.tool}`}
      />
      {!mocked && (
        <p className="text-muted-foreground">
          What this tool returned isn't saved.
        </p>
      )}
    </Folded>
  );
}

function Details({ turn }: { turn: Turn }) {
  const rows = [
    ["Asked", fullTime(turn.askedAt)],
    ["Model", turn.model],
    ["Model calls", String(turn.modelCalls)],
    ...(turn.seconds === undefined ? [] : [["Took", tookFor(turn.seconds)]]),
    [
      "Tokens",
      `${turn.inputTokens.toLocaleString("en")} in, ${
        turn.outputTokens.toLocaleString("en")
      } out`,
    ],
    ["Cost", `${costOf(turn)} ${pricedBy(turn)}`],
    ...(turn.servedBy === undefined ? [] : [["Answered by", turn.servedBy]]),
    ...(turn.steps === undefined
      ? [[
        "Steps",
        "Not saved with this answer, which is from an older version",
      ]]
      : []),
    ["Id", turn.id],
  ];
  return (
    <Folded label={`Details · ${factsOf(turn)}`}>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
        {rows.map(([name, value]) => (
          <Fragment key={name}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="min-w-0 break-words">{value}</dd>
          </Fragment>
        ))}
      </dl>
    </Folded>
  );
}

/** Saving is for the command line, which shows the workflow first. */
function Offer({ command }: { command: string }) {
  return (
    <section
      className="flex flex-col gap-2 rounded-lg border p-3 text-sm"
      aria-label="A workflow for this question"
    >
      <p>
        You keep asking this kind of question. A workflow can do it without a
        model. This command shows it, and saves it if you say yes:
      </p>
      <div className="flex items-start justify-between gap-2">
        <code className="min-w-0 break-words font-mono text-xs">{command}</code>
        {copyButton("Copy command", () => copyOf(command))}
      </div>
    </section>
  );
}

export function TurnView({ turn, onOpenTrace }: {
  turn: Turn;
  onOpenTrace(id: string): Promise<Trace>;
}) {
  return (
    <>
      <Question text={turn.question} />
      <article className="flex min-w-0 flex-col gap-3" aria-label="Answer">
        {turn.steps && turn.steps.length > 0
          ? <Steps turn={turn} onOpenTrace={onOpenTrace} />
          : turn.toolCalls.map((call, i) => (
            <ToolCallView
              key={i}
              call={call}
            />
          ))}
        {turn.status !== "answered"
          ? (
            <Alert variant="destructive">
              <AlertTitle>{TITLES[turn.status]}</AlertTitle>
              <AlertDescription className="whitespace-pre-wrap">
                {turn.reason ?? "No reason was saved."}
              </AlertDescription>
            </Alert>
          )
          : turn.output !== undefined
          ? <JsonView value={turn.output} title="Answer" />
          : (
            <>
              <Answer text={turn.answer ?? ""} copy={copyButton} />
              <div className="flex justify-end">
                {copyButton("Copy answer", () => copyOf(turn.answer ?? ""))}
              </div>
            </>
          )}
        {turn.offer && <Offer command={turn.offer} />}
        {turn.note && (
          <p className="text-muted-foreground text-xs">{turn.note}</p>
        )}
        {!turn.unrecorded && <Details turn={turn} />}
      </article>
    </>
  );
}
