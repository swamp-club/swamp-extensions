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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  cn,
  ScrollArea,
  Separator,
  Spinner,
} from "@swamp-club/ui";
import { BotIcon, MessageSquarePlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { useSlow } from "../chat/hooks.ts";
import type { Agent, Conversation } from "../chat/model.ts";
import { relativeTime } from "./format.ts";

const HEADING =
  "font-semibold text-muted-foreground text-xs uppercase tracking-wide";

export function Sidebar(props: {
  agents: Agent[];
  loading: boolean;
  error?: string;
  agent?: string;
  list: {
    conversations: Conversation[];
    loading: boolean;
    error?: string;
    more: boolean;
    loadingMore: boolean;
    loadMore(): void;
    reload(): void;
  };
  conversation?: string;
  onSelectAgent(name: string): void;
  onSelectConversation(id: string): void;
  onNewConversation(): void;
  /** The conversation that is being deleted. */
  deleting?: string;
  /** Whether the agent is answering a question in this conversation. */
  answering(id: string): boolean;
  onDelete(id: string): void;
}) {
  const { list } = props;
  const [confirming, setConfirming] = useState<Conversation>();
  const deletingSlow = useSlow(props.deleting !== undefined);
  const slow = useSlow(list.loading);
  return (
    <aside className="flex w-72 shrink-0 flex-col border-r bg-muted/20">
      <h2 className={cn(HEADING, "px-4 pt-4 pb-2")}>Agents</h2>
      <nav
        className="flex max-h-1/2 flex-col gap-0.5 overflow-y-auto px-2"
        aria-label="Agents"
      >
        {props.loading && <Spinner className="m-2" />}
        {props.error !== undefined && (
          <p className="px-2 text-[var(--swamp-danger)] text-sm">
            {props.error}
          </p>
        )}
        {!props.loading && props.error === undefined &&
          props.agents.length === 0 && (
          <p className="px-2 text-muted-foreground text-sm">
            There are no agents here that you may see.
          </p>
        )}
        {props.agents.map((agent) => (
          <button
            key={agent.name}
            type="button"
            onClick={() => props.onSelectAgent(agent.name)}
            aria-current={agent.name === props.agent}
            className={cn(
              "flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
              agent.name === props.agent && "bg-accent font-medium",
            )}
            title={agent.description}
          >
            <BotIcon className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{agent.name}</span>
          </button>
        ))}
      </nav>
      {props.agent !== undefined && (
        <>
          <Separator className="my-3" />
          <div className="flex items-center justify-between px-4 pb-2">
            <h2 className={HEADING}>Your conversations</h2>
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="New conversation"
              title="New conversation"
              onClick={props.onNewConversation}
            >
              <MessageSquarePlusIcon className="size-4" />
            </Button>
          </div>
          <ScrollArea className="min-h-0 flex-1">
            <div className="flex flex-col gap-2 px-4 text-muted-foreground text-sm">
              {list.loading && (
                <p className="flex items-center gap-2" role="status">
                  <Spinner className="shrink-0" />
                  {slow
                    ? "Waiting for the agent. It may be answering another question"
                    : "Loading…"}
                </p>
              )}
              {list.error !== undefined && (
                <>
                  <p className="break-words text-[var(--swamp-danger)]">
                    {list.error}
                  </p>
                  <Button size="sm" variant="outline" onClick={list.reload}>
                    Try again
                  </Button>
                </>
              )}
              {!list.loading && list.error === undefined &&
                list.conversations.length === 0 && <p>None yet.</p>}
            </div>
            <ul className="flex flex-col gap-0.5 px-2 pb-4">
              {list.conversations.map((one) => {
                const { id, title, updatedAt, turns, unanswered } = one;
                const going = id === props.deleting;
                return (
                  <li key={id} className="flex items-start gap-1">
                    <button
                      type="button"
                      onClick={() => props.onSelectConversation(id)}
                      aria-current={id === props.conversation}
                      className={cn(
                        "flex min-w-0 flex-1 flex-col gap-0.5 rounded-md px-2 py-1.5 text-left hover:bg-accent",
                        id === props.conversation && "bg-accent",
                      )}
                    >
                      <span className="line-clamp-2 break-words text-sm">
                        {title}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {going
                          ? deletingSlow
                            ? "Waiting for the agent to delete this. It may be answering a question"
                            : "Deleting…"
                          : `${relativeTime(updatedAt)} · ${turns} question${
                            turns === 1 ? "" : "s"
                          }`}
                      </span>
                      {unanswered > 0 && (
                        <Badge
                          variant="outline"
                          className="border-[var(--swamp-danger)] text-[var(--swamp-danger)]"
                          title="Questions that failed or reached a limit"
                        >
                          {unanswered} unanswered
                        </Badge>
                      )}
                    </button>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      className="shrink-0 text-muted-foreground"
                      aria-label={`Delete conversation: ${title}`}
                      title={props.answering(id)
                        ? "The agent is answering in this conversation"
                        : "Delete conversation"}
                      disabled={props.deleting !== undefined ||
                        props.answering(id)}
                      onClick={() => setConfirming(one)}
                    >
                      {going
                        ? <Spinner className="size-4" />
                        : <Trash2Icon className="size-4" />}
                    </Button>
                  </li>
                );
              })}
            </ul>
            {list.more && (
              <Button
                size="sm"
                variant="ghost"
                className="mx-4 mb-4"
                disabled={list.loadingMore}
                onClick={list.loadMore}
              >
                {list.loadingMore ? "Loading…" : "Show older ones"}
              </Button>
            )}
          </ScrollArea>
          <AlertDialog
            open={confirming !== undefined}
            onOpenChange={(open) => {
              if (!open) setConfirming(undefined);
            }}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this conversation?</AlertDialogTitle>
                <AlertDialogDescription className="break-words">
                  {confirming && `“${confirming.title}” `}
                  This deletes the saved questions and answers. The logs of
                  those runs stay until your admin’s cleanup removes them.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    if (confirming) props.onDelete(confirming.id);
                  }}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </aside>
  );
}
