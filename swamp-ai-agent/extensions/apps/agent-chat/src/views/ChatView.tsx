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
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Spinner,
} from "@swamp-club/ui";
import { ArrowDownIcon } from "lucide-react";
import type { RefObject } from "react";
import { useStickToBottom } from "use-stick-to-bottom";
import { useOpenTrace, useSlow } from "../chat/hooks.ts";
import {
  type AgentSummary,
  keepsHere,
  notKept,
  sentIn,
  textOf,
  type Turn,
} from "../chat/model.ts";
import { keepsResults } from "../chat/steps.ts";
import { Composer } from "./Composer.tsx";
import { Question, TurnView } from "./TurnView.tsx";

/** A question on its way: shown until its turn arrives. */
export interface Pending {
  agent: string;
  /** Unset while it starts a new conversation. */
  conversation?: string;
  /** That conversation's id in the list. */
  root?: string;
  /** Unset when only input was sent. */
  question?: string;
  input?: Record<string, unknown>;
}

const LOCAL =
  "Asking needs swamp serve --dashboard: the local dashboard can't run methods";

function Working({ tools }: { tools: readonly string[] }) {
  const slow = useSlow(tools.length === 0);
  return (
    <p
      className="flex items-center gap-2 text-muted-foreground text-sm"
      role="status"
    >
      <Spinner />
      {tools.length > 0
        ? `Used ${tools.at(-1)}, ${tools.length} tool call${
          tools.length === 1 ? "" : "s"
        } so far`
        : slow
        ? "Working on it. If the agent is busy with another question, this one waits its turn"
        : "Working on it…"}
    </p>
  );
}

export function ChatView(props: {
  agent: string;
  summary?: AgentSummary;
  turns: Turn[];
  /** Earlier turns were left out. */
  more: boolean;
  loading: boolean;
  error?: string;
  pending?: Pending;
  tools: readonly string[];
  /** The agent is answering in another conversation. */
  elsewhere: boolean;
  local: boolean;
  /** For the composer, which this view can't outlive. */
  refocus: RefObject<boolean>;
  onReload(): void;
  onSend(
    question: string | undefined,
    input?: Record<string, unknown>,
  ): Promise<boolean>;
}) {
  const { turns, pending, loading, error } = props;
  const slow = useSlow(loading);
  const { scrollRef, contentRef, isAtBottom, scrollToBottom } =
    useStickToBottom({ initial: "instant" });
  const last = turns.at(-1);
  const openTrace = useOpenTrace(props.agent);
  const keep = props.summary?.keepAnswersFor;
  const unkept = keep !== undefined && !keepsHere(keep)
    ? notKept(keep)
    : undefined;
  const results = props.summary && keepsResults(props.summary);
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative min-h-0 flex-1">
        <div ref={scrollRef} className="h-full overflow-y-auto">
          <div
            ref={contentRef}
            className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4"
          >
            {props.more && (
              <p className="text-center text-muted-foreground text-xs">
                This conversation is long, so its earliest turns aren't shown.
              </p>
            )}
            {turns.map((turn) => (
              <TurnView key={turn.id} turn={turn} onOpenTrace={openTrace} />
            ))}
            {loading && (
              <p
                className="flex items-center gap-2 text-muted-foreground text-sm"
                role="status"
              >
                <Spinner />
                {slow
                  ? "Waiting for the agent. It may be answering another question"
                  : "Loading the conversation…"}
              </p>
            )}
            {error !== undefined && (
              <Alert variant="destructive">
                <AlertTitle>This conversation could not be loaded</AlertTitle>
                <AlertDescription>
                  <p className="whitespace-pre-wrap">{error}</p>
                  {unkept && <p>{unkept}</p>}
                  <Button size="sm" variant="outline" onClick={props.onReload}>
                    Try again
                  </Button>
                </AlertDescription>
              </Alert>
            )}
            {unkept && turns.length > 0 && !pending && (
              <p className="text-center text-muted-foreground text-xs">
                {unkept}{" "}
                Copy what you need: an answer that isn't kept is gone once you
                leave it, and your next question starts anew.
              </p>
            )}
            {pending && (
              <>
                <Question text={textOf(pending)} />
                <Working tools={props.tools} />
              </>
            )}
            {!loading && error === undefined && turns.length === 0 &&
              !pending && (
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>Ask {props.agent}</EmptyTitle>
                  <EmptyDescription>
                    It answers only from what you may read yourself. {unkept
                      ? `${unkept} You see each one once.`
                      : "Your questions and answers are saved, and anyone who may read this agent's data can read them."}
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
          </div>
        </div>
        {!isAtBottom && (
          <Button
            size="icon"
            variant="outline"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full"
            aria-label="Go to the latest"
            onClick={() => void scrollToBottom()}
          >
            <ArrowDownIcon className="size-4" />
          </Button>
        )}
      </div>
      {results && (
        <p className="mx-auto w-full max-w-3xl px-4 pb-1 text-muted-foreground text-xs">
          {results}
        </p>
      )}
      <Composer
        agent={props.agent}
        inputSchema={props.summary?.inputSchema}
        lastInput={last && sentIn(last.question).input}
        busy={pending !== undefined}
        blocked={props.local
          ? LOCAL
          : props.elsewhere
          ? "Your last question is still being answered"
          : loading || (error !== undefined && !unkept)
          ? "This conversation has to load first"
          : undefined}
        refocus={props.refocus}
        onSend={props.onSend}
      />
    </div>
  );
}
