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
  useTurns,
} from "./chat/hooks.ts";
import {
  askedIn,
  parsePath,
  pathFor,
  type Route,
  savedAs,
  sentIn,
  toolsSoFar,
  type Turn,
} from "./chat/model.ts";
import { AgentHeader } from "./views/AgentHeader.tsx";
import { ChatView, type Pending } from "./views/ChatView.tsx";
import { Sidebar } from "./views/Sidebar.tsx";

export function App() {
  const { app, path, navigate } = useSwamp();
  const route = parsePath(path);
  const { agent, conversation } = route;
  const go = (to: Route) => navigate(pathFor(to));
  // where the viewer is by the time an answer arrives
  const here = useRef(route);
  here.current = route;

  const agents = useAgents();
  const summary = useAgentSummary(agent);
  const list = useConversations(agent, !app.local);
  const chat = useTurns(agent, conversation, !app.local);
  const asking = useMethodRun();
  const [pending, setPending] = useState<Pending>();
  const [sidebar, setSidebar] = useState(() => globalThis.innerWidth >= 900);

  const ask = async (
    question: string,
    input?: Record<string, unknown>,
  ): Promise<boolean> => {
    if (agent === undefined || pending !== undefined) return false;
    setPending({ agent, conversation, question, input });
    let turn: Turn | undefined;
    try {
      const after = chat.turns.at(-1)?.id;
      turn = askedIn(
        await asking.run({
          modelIdOrName: agent,
          methodName: "ask",
          inputs: {
            question,
            ...(after === undefined ? {} : { after }),
            ...(input === undefined ? {} : { input }),
          },
        }),
      );
    } catch (error) {
      // one that ran and has no answer kept its record, which says why
      const id = savedAs(messageOf(error));
      turn = id === undefined ? undefined : await chat.read(agent, id).then(
        ({ turns }) => turns.find((one) => one.id === id),
        () => undefined,
      );
      if (turn === undefined) toast.error(messageOf(error));
    }
    const now = here.current;
    if (turn !== undefined && now.agent === agent) {
      if (conversation === undefined) {
        // unless the viewer has gone to look at another one meanwhile
        if (now.conversation === undefined) {
          chat.begin(agent, turn);
          go({ agent, conversation: turn.id });
        }
      } else if (now.conversation === conversation) {
        chat.add(agent, conversation, turn);
      }
    }
    setPending(undefined);
    void list.reload();
    return turn !== undefined;
  };

  const shown = pending?.agent === agent &&
      pending?.conversation === conversation
    ? pending
    : undefined;
  const first = chat.turns[0];
  const title = list.conversations.find(({ id }) => id === conversation)
    ?.title ?? (first ? sentIn(first.question).text : "New conversation");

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
            loadMore: () =>
              void list.loadMore().catch((error) =>
                toast.error(messageOf(error))
              ),
          }}
          conversation={conversation}
          onSelectAgent={(name) => go({ agent: name })}
          onSelectConversation={(id) => go({ agent, conversation: id })}
          onNewConversation={() => go({ agent })}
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
                title={title}
                sidebar={sidebar}
                onToggleSidebar={() => setSidebar(!sidebar)}
              />
              <ChatView
                key={pathFor(route)}
                agent={agent}
                summary={summary}
                turns={chat.turns}
                more={chat.more}
                loading={chat.loading}
                error={chat.error}
                pending={shown}
                tools={shown ? toolsSoFar(asking.state.output) : []}
                elsewhere={pending !== undefined && shown === undefined}
                local={app.local}
                onReload={() => void chat.reload()}
                onSend={ask}
              />
            </>
          )}
      </main>
    </div>
  );
}
