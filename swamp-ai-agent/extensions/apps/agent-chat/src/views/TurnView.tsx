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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@swamp-club/ui";
import { CheckIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { costOf, sentIn, type ToolCall, type Turn } from "../chat/model.ts";
import { Answer, Json } from "./Answer.tsx";
import { fullTime } from "./format.ts";

const TITLES = {
  limit: "The question reached a limit",
  failed: "The question failed",
  cancelled: "The question was cancelled",
};

function Folded(
  { label, children }: { label: ReactNode; children: ReactNode },
) {
  return (
    <Collapsible className="group/folded text-xs">
      <CollapsibleTrigger className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
        <ChevronRightIcon className="size-3.5 transition-transform group-data-[state=open]/folded:rotate-90" />
        {label}
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1.5 flex flex-col gap-1.5 pl-5">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

/** What somebody sent, as they typed it. */
export function Question({ text }: { text: string }) {
  const { text: typed, input } = sentIn(text);
  return (
    <div className="ml-auto flex max-w-[85%] flex-col gap-2 rounded-lg bg-secondary px-4 py-3 text-secondary-foreground text-sm">
      <p className="whitespace-pre-wrap break-words">{typed}</p>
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

function ToolCallView({ call }: { call: ToolCall }) {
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
        </>
      }
    >
      <Json value={call.arguments ?? {}} />
      <p className="text-muted-foreground">
        What this tool returned isn't saved.
      </p>
    </Folded>
  );
}

function Details({ turn }: { turn: Turn }) {
  const rows = [
    ["Asked", fullTime(turn.askedAt)],
    ["Model", turn.model],
    ["Model calls", String(turn.modelCalls)],
    [
      "Tokens",
      `${turn.inputTokens.toLocaleString("en")} in, ${
        turn.outputTokens.toLocaleString("en")
      } out`,
    ],
    ["Cost", `${costOf(turn)} at the public list price`],
    ["Id", turn.id],
  ];
  return (
    <Folded label={`Details · ${costOf(turn)}`}>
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

export function TurnView({ turn }: { turn: Turn }) {
  return (
    <>
      <Question text={turn.question} />
      <article className="flex min-w-0 flex-col gap-3" aria-label="Answer">
        {turn.toolCalls.map((call, i) => <ToolCallView key={i} call={call} />)}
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
          ? <Json value={turn.output} />
          : <Answer text={turn.answer ?? ""} />}
        {turn.note && (
          <p className="text-muted-foreground text-xs">{turn.note}</p>
        )}
        <Details turn={turn} />
      </article>
    </>
  );
}
