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
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  toast,
} from "@swamp-club/ui";
import { useMethodRun, useSwamp } from "@swamp-club/app-sdk/react";
import { useRef, useState } from "react";
import {
  messageOf,
  useAgents,
  useAgentSummary,
  useConversations,
  useEvals,
  useOffer,
  useTurns,
} from "./chat/hooks.ts";
import {
  askedIn,
  keepsHere,
  mayRepeat,
  notKept,
  parsePath,
  pathFor,
  type Route,
  savedAs,
  titleOf,
  toolsSoFar,
  type Turn,
  unkeptTurn,
} from "./chat/model.ts";
import { AgentHeader } from "./views/AgentHeader.tsx";
import { ChatView, type Pending } from "./views/ChatView.tsx";
import { EvalsView } from "./views/EvalsView.tsx";
import { Sidebar } from "./views/Sidebar.tsx";

export function App() {
  const { app, path, navigate } = useSwamp();
  const route = parsePath(path);
  const { agent, conversation } = route;
  // a failed question that has no record, and so no address
  const [lost, setLost] = useState<{ agent: string; turn: Turn }>();
  const go = (to: Route) => {
    setLost(undefined);
    navigate(pathFor(to));
  };

  const agents = useAgents();
  const summary = useAgentSummary(agent);
  const list = useConversations(agent, !app.local);
  const chat = useTurns(agent, conversation, !app.local);
  const evals = useEvals(
    agent,
    route.report,
    route.evals === true && !app.local,
  );
  // where the viewer is by the time a run ends
  const here = useRef({ ...route, root: chat.root });
  here.current = { ...route, root: chat.root };
  const refocus = useRef(false);
  const asking = useMethodRun();
  const askOffer = useOffer();
  const deletion = useMethodRun();
  const [pending, setPending] = useState<Pending>();
  const [deleting, setDeleting] = useState<string>();
  const [deletingReport, setDeletingReport] = useState<string>();
  // out of the list at once: loading it again can wait for the agent
  const [deleted, setDeleted] = useState<ReadonlySet<string>>(new Set());
  const [sidebar, setSidebar] = useState(() => globalThis.innerWidth >= 900);

  const keep = summary?.keepAnswersFor;
  const unkept = keep !== undefined && !keepsHere(keep)
    ? notKept(keep)
    : undefined;

  const ask = async (
    question: string | undefined,
    input?: Record<string, unknown>,
  ): Promise<boolean> => {
    if (agent === undefined || pending !== undefined) return false;
    setPending({ agent, conversation, root: chat.root, question, input });
    setLost(undefined);
    let turn: Turn | undefined;
    let failure: Turn | undefined;
    try {
      const after = unkept ? undefined : chat.turns.at(-1)?.id;
      turn = askedIn(
        await asking.run({
          modelIdOrName: agent,
          methodName: "ask",
          inputs: {
            ...(question === undefined ? {} : { question }),
            ...(after === undefined ? {} : { after }),
            ...(input === undefined ? {} : { input }),
          },
        }),
      );
    } catch (error) {
      // one that ran and has no answer kept its record, which says why
      const id = savedAs(messageOf(error));
      failure = unkept && id === undefined
        ? unkeptTurn({ question, input }, messageOf(error))
        : undefined;
      turn = id === undefined ? undefined : await chat.read(agent, id).then(
        ({ turns }) => turns.find((one) => one.id === id),
        () => undefined,
      );
      if (turn === undefined && failure === undefined) {
        toast.error(messageOf(error));
      }
    }
    const now = here.current;
    if (turn !== undefined && now.agent === agent) {
      if (conversation === undefined || unkept) {
        // unless the viewer has gone to look at another one meanwhile
        if (now.conversation === conversation && !now.evals) {
          chat.begin(agent, turn);
          go({ agent, conversation: turn.id });
        }
      } else if (now.conversation === conversation) {
        chat.add(agent, conversation, turn);
      }
    }
    if (
      failure !== undefined && now.agent === agent &&
      now.conversation === conversation && !now.evals
    ) {
      go({ agent });
      setLost({ agent, turn: failure });
    }
    setPending(undefined);
    const listed = list.reload();
    if (
      turn !== undefined && conversation === undefined &&
      summary?.offersWorkflows && mayRepeat(turn)
    ) {
      const { id } = turn;
      // the agent does one thing at a time, and this can take it a while
      void listed.then(() => askOffer(agent, id)).then((offer) => {
        if (offer !== undefined) chat.offer(agent, id, offer);
      });
    }
    return turn !== undefined || failure !== undefined;
  };

  const remove = async (id: string) => {
    if (agent === undefined || deleting !== undefined) return;
    setDeleting(id);
    try {
      await deletion.run({
        modelIdOrName: agent,
        methodName: "delete_conversation",
        inputs: { id },
      });
      setDeleted((before) => new Set(before).add(id));
      const now = here.current;
      if (now.agent === agent && !now.evals && now.root === id) go({ agent });
    } catch (error) {
      toast.error(messageOf(error));
    }
    setDeleting(undefined);
    void list.reload();
  };

  const evaluate = (names: string[]) =>
    evals.start(names, (from, report) => {
      const now = here.current;
      if (now.agent === from && now.evals) {
        go({ agent: from, evals: true, report: report.id });
      }
    }).catch((error) => toast.error(messageOf(error)));

  const removeReport = async (id: string) => {
    if (agent === undefined || deletingReport !== undefined) return;
    setDeletingReport(id);
    try {
      await evals.remove(id);
      const now = here.current;
      if (now.agent === agent && now.evals && now.report === id) {
        go({ agent, evals: true });
      }
    } catch (error) {
      toast.error(messageOf(error));
    }
    setDeletingReport(undefined);
  };

  const shown = pending?.agent === agent &&
      pending?.conversation === conversation
    ? pending
    : undefined;
  const first = chat.turns[0];
  const title = list.conversations.find(({ id }) => id === conversation)
    ?.title ?? (first ? titleOf(first.question) : "New conversation");

  return (
    <div className="flex h-screen min-h-0 bg-background text-foreground">
      {(sidebar || agent === undefined) && (
        <Sidebar
          agents={agents.agents}
          loading={agents.loading}
          error={agents.error}
          agent={agent}
          list={{
            ...list,
            conversations: list.conversations.filter(({ id }) =>
              !deleted.has(id)
            ),
            loadMore: () =>
              void list.loadMore().catch((error) =>
                toast.error(messageOf(error))
              ),
          }}
          conversation={conversation}
          unkept={unkept}
          onSelectAgent={(name) => go({ agent: name })}
          onSelectConversation={(id) => go({ agent, conversation: id })}
          onNewConversation={() => go({ agent })}
          deleting={deleting}
          answering={(id) => pending?.agent === agent && pending?.root === id}
          onDelete={(id) => void remove(id)}
        />
      )}
      <main className="flex min-w-0 flex-1 flex-col">
        {agent === undefined
          ? (
            <Empty className="m-auto">
              <EmptyHeader>
                <EmptyTitle>Pick an agent</EmptyTitle>
                <EmptyDescription>
                  The agents you may see are on the left. An admin makes one
                  with <code>swamp behavior create @swamp/swamp-ai-agent</code>.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )
          : (
            <>
              <AgentHeader
                agent={agent}
                summary={summary}
                title={route.evals ? "Evals" : title}
                evals={route.evals === true}
                onToggleEvals={() => go({ agent, evals: !route.evals })}
                sidebar={sidebar}
                onToggleSidebar={() => setSidebar(!sidebar)}
              />
              {route.evals
                ? (
                  <EvalsView
                    key={agent}
                    settings={summary?.evals}
                    unkept={unkept}
                    reports={evals.reports}
                    more={evals.more}
                    loading={evals.loading}
                    error={evals.error}
                    onReload={() => void evals.reload()}
                    id={evals.id}
                    one={{
                      ...evals.one,
                      reload: () => void evals.one.reload(),
                    }}
                    running={evals.running?.agent === agent
                      ? evals.running
                      : undefined}
                    elsewhere={evals.running !== undefined &&
                      evals.running.agent !== agent}
                    deleting={deletingReport}
                    local={app.local}
                    onSelect={(report) => go({ agent, evals: true, report })}
                    onDelete={(id) => void removeReport(id)}
                    onRun={(names) => void evaluate(names)}
                  />
                )
                : (
                  <ChatView
                    key={pathFor(route)}
                    agent={agent}
                    summary={summary}
                    turns={conversation === undefined && lost?.agent === agent
                      ? [lost.turn]
                      : chat.turns}
                    more={chat.more}
                    loading={chat.loading}
                    error={chat.error}
                    pending={shown}
                    tools={shown ? toolsSoFar(asking.state.output) : []}
                    elsewhere={pending !== undefined && shown === undefined}
                    local={app.local}
                    refocus={refocus}
                    onReload={() => void chat.reload()}
                    onSend={ask}
                  />
                )}
            </>
          )}
      </main>
    </div>
  );
}
