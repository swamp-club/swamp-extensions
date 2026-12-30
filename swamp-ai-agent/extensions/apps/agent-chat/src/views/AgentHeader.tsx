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
  Badge,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@swamp-club/ui";
import { PanelLeftIcon } from "lucide-react";
import type { ReactNode } from "react";
import { type AgentSummary, keptFor } from "../chat/model.ts";

function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <HoverCard openDelay={150}>
      <HoverCardTrigger asChild>
        <Badge variant="outline" tabIndex={0} className="cursor-default">
          {label}
        </Badge>
      </HoverCardTrigger>
      <HoverCardContent className="max-h-96 w-96 overflow-auto text-sm">
        {children}
      </HoverCardContent>
    </HoverCard>
  );
}

export function AgentHeader(props: {
  agent: string;
  summary?: AgentSummary;
  title: string;
  sidebar: boolean;
  onToggleSidebar(): void;
  /** Whether the eval reports are shown. */
  evals: boolean;
  onToggleEvals(): void;
}) {
  const { summary } = props;
  const toggle = props.sidebar ? "Hide the sidebar" : "Show the sidebar";
  return (
    <header className="flex flex-wrap items-center gap-3 border-b px-4 py-2.5">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={toggle}
        title={toggle}
        onClick={props.onToggleSidebar}
      >
        <PanelLeftIcon className="size-4" />
      </Button>
      <div className="flex min-w-0 flex-1 flex-col">
        <h1 className="truncate font-semibold text-base">{props.agent}</h1>
        <p className="truncate text-muted-foreground text-xs">{props.title}</p>
      </div>
      {summary && (
        <div className="flex flex-wrap items-center gap-1.5">
          {summary.model && <Badge variant="secondary">{summary.model}</Badge>}
          {summary.tools.length > 0 && (
            <More
              label={`${summary.tools.length} tool${
                summary.tools.length === 1 ? "" : "s"
              }`}
            >
              <ul className="flex flex-col gap-2">
                {summary.tools.map(({ name, target, description }) => (
                  <li key={name}>
                    <span className="font-medium font-mono">{name}</span>{" "}
                    <span className="font-mono text-muted-foreground text-xs">
                      {target}
                    </span>
                    {description && (
                      <p className="text-muted-foreground text-xs">
                        {description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </More>
          )}
          {summary.instructions && (
            <More label="Instructions">
              <p className="whitespace-pre-wrap">{summary.instructions}</p>
            </More>
          )}
          {summary.structured && (
            <Badge
              variant="outline"
              title="It answers with data, in a form its settings name"
            >
              structured
            </Badge>
          )}
          <Badge
            variant="outline"
            title="How long each question and its answer are kept"
          >
            kept {keptFor(summary.keepAnswersFor)}
          </Badge>
          {(summary.evals || props.evals) && (
            <Button size="sm" variant="outline" onClick={props.onToggleEvals}>
              {props.evals ? "Back to asking" : "Evals"}
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
