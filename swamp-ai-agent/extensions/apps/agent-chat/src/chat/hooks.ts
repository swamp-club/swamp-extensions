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

import { useMethodRun, useRequest, useSwamp } from "@swamp-club/app-sdk/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  casesSoFar,
  type CaseStatus,
  type Report,
  reportIn,
  type Reports,
  reportsIn,
  runsOf,
} from "./evals.ts";
import {
  type Agent,
  agentsFrom,
  type AgentSummary,
  type Conversation,
  conversationsIn,
  offerIn,
  summaryOf,
  type Turn,
  turnsIn,
} from "./model.ts";
import { type Trace, traceIn } from "./steps.ts";

export const messageOf = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

export function useAgents(): {
  agents: Agent[];
  loading: boolean;
  error?: string;
} {
  const { data, loading, error } = useRequest("model.search", {});
  const agents = useMemo(() => agentsFrom(data?.data.results ?? []), [data]);
  return { agents, loading, error: error ?? undefined };
}

export function useAgentSummary(
  agent: string | undefined,
): AgentSummary | undefined {
  const { data } = useRequest(
    "model.get",
    { modelIdOrName: agent ?? "" },
    { enabled: agent !== undefined },
  );
  // the last reply stays while the next one loads
  return useMemo(
    () =>
      data && data.data.name === agent
        ? summaryOf(data.data.globalArguments)
        : undefined,
    [data, agent],
  );
}

interface Loaded<T> {
  /** What was asked for; a reply for anything else is never shown. */
  key: string;
  value?: T;
  error?: string;
}

/**
 * Loads by running a method. swamp runs one method of an agent at a time, so
 * this can wait for as long as the agent takes to answer somebody. What fails
 * because the connection is lost is loaded again once it is back.
 */
function useLoaded<T>(key: string | undefined, load: () => Promise<T>) {
  const { connected } = useSwamp();
  const [state, setState] = useState<Loaded<T>>();
  const failed = useRef(false);
  failed.current = state?.key === key && state?.error !== undefined;
  const latest = useRef({ key, load, turn: 0 });
  latest.current.key = key;
  latest.current.load = load;
  const held = useRef<string>(undefined);

  const reload = useCallback(async () => {
    const { key, load } = latest.current;
    if (key === undefined) return;
    const turn = ++latest.current.turn;
    held.current = key;
    // what went wrong before is no news while it is tried again
    setState((now) => now?.error === undefined ? now : undefined);
    const next = await load().then(
      (value): Loaded<T> => ({ key, value }),
      (error): Loaded<T> => ({ key, error: messageOf(error) }),
    );
    if (turn === latest.current.turn) setState(next);
  }, []);
  /** Shows a value that is already known, in place of loading it. */
  const put = useCallback((key: string, value: T) => {
    latest.current.turn++;
    held.current = key;
    setState({ key, value });
  }, []);

  useEffect(() => {
    if (key === undefined) {
      // it can change while nobody looks at it, so coming back loads it again
      latest.current.turn++;
      held.current = undefined;
      setState(undefined);
    } else if (connected && (held.current !== key || failed.current)) {
      void reload();
    }
  }, [key, connected, reload]);

  const current = state?.key === key ? state : undefined;
  const lost = !connected && current?.error !== undefined;
  return {
    value: current?.value,
    error: lost ? undefined : current?.error,
    loading: key !== undefined && (current === undefined || lost),
    reload,
    put,
  };
}

/** True once something has taken long enough to need explaining. */
function useSlow(loading: boolean): boolean {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    setSlow(false);
    if (!loading) return;
    const timer = setTimeout(() => setSlow(true), 2000);
    return () => clearTimeout(timer);
  }, [loading]);
  return slow;
}

/** What to say once something takes long: `why`, unless swamp is out of reach. */
export function useWaiting(loading: boolean, why: string): string | undefined {
  const { connected } = useSwamp();
  const slow = useSlow(loading);
  if (!slow) return undefined;
  return connected ? why : "Reconnecting to swamp…";
}

/** The viewer's own conversations with an agent, the last used first. */
export function useConversations(agent: string | undefined, enabled: boolean) {
  const { run } = useMethodRun();
  const page = useCallback(
    async (skip: number) =>
      conversationsIn(
        await run({
          modelIdOrName: agent ?? "",
          methodName: "conversations",
          inputs: { skip },
        }),
      ),
    [run, agent],
  );
  const { value, put, ...rest } = useLoaded(
    enabled ? agent : undefined,
    () => page(0),
  );
  const conversations: Conversation[] = value?.conversations ?? [];
  const [loadingMore, setLoadingMore] = useState(false);
  const loadMore = async () => {
    if (agent === undefined) return;
    setLoadingMore(true);
    try {
      const next = await page(conversations.length);
      const known = new Set(conversations.map(({ id }) => id));
      put(agent, {
        conversations: [
          ...conversations,
          ...next.conversations.filter(({ id }) => !known.has(id)),
        ],
        more: next.more,
      });
    } finally {
      setLoadingMore(false);
    }
  };
  return {
    ...rest,
    conversations,
    more: value?.more ?? false,
    loadMore,
    loadingMore,
  };
}

/** The turns of one of the viewer's own conversations. */
export function useTurns(
  agent: string | undefined,
  conversation: string | undefined,
  enabled: boolean,
) {
  const { run } = useMethodRun();
  const read = useCallback(
    async (agent: string, id: string) =>
      turnsIn(
        await run({
          modelIdOrName: agent,
          methodName: "conversation",
          inputs: { id },
        }),
      ),
    [run],
  );
  const keyOf = (agent: string, id: string) => `${agent}/${id}`;
  const { value, put, ...rest } = useLoaded(
    enabled && agent !== undefined && conversation !== undefined
      ? keyOf(agent, conversation)
      : undefined,
    () => read(agent!, conversation!),
  );
  const turns: Turn[] = value?.turns ?? [];
  const current = useRef(value);
  current.current = value;
  const latestKey = useRef<string>(undefined);
  latestKey.current = agent !== undefined && conversation !== undefined
    ? keyOf(agent, conversation)
    : undefined;
  return {
    ...rest,
    turns,
    /** The open conversation's id in the list. */
    root: value?.root ?? conversation,
    more: value?.more ?? false,
    /** Starts a conversation with its first turn. */
    begin: (agent: string, turn: Turn) =>
      put(keyOf(agent, turn.id), { root: turn.id, turns: [turn], more: false }),
    /** Adds a turn to the one that is open. */
    add: (agent: string, id: string, turn: Turn) => {
      const now = current.current;
      // one that was loaded since holds it already
      if (!now || now.turns.some((one) => one.id === turn.id)) return;
      put(keyOf(agent, id), { ...now, turns: [...now.turns, turn] });
    },
    /** Adds the offer to a turn, if it is still open. */
    offer: (agent: string, id: string, offer: string) => {
      const now = current.current;
      if (latestKey.current !== keyOf(agent, id) || !now) return;
      put(keyOf(agent, id), {
        ...now,
        turns: now.turns.map((one) => one.id === id ? { ...one, offer } : one),
      });
    },
    read,
  };
}

/** Asks an agent for a workflow in place of a question. No is no news. */
export function useOffer() {
  const { run } = useMethodRun();
  return useCallback(
    (agent: string, id: string) =>
      run({
        modelIdOrName: agent,
        methodName: "offer_workflow",
        inputs: { id },
      }).then(offerIn, () => undefined),
    [run],
  );
}

/** Opens what was kept of the steps of one of the viewer's own answers. */
export function useOpenTrace(agent: string): (id: string) => Promise<Trace> {
  const { run } = useMethodRun();
  return useCallback(
    async (id) =>
      traceIn(
        await run({
          modelIdOrName: agent,
          methodName: "trace",
          inputs: { id },
        }),
      ),
    [run, agent],
  );
}

/** Cases that are being run, by the viewer. */
export interface Running {
  agent: string;
  names: string[];
  /** Those that have ended. */
  done: ReadonlyMap<string, CaseStatus>;
}

/** The viewer's own eval reports from an agent, and one of them in full. */
export function useEvals(
  agent: string | undefined,
  wanted: string | undefined,
  enabled: boolean,
) {
  const { run } = useMethodRun();
  const call = useCallback(
    (methodName: string, inputs: Record<string, unknown>) =>
      run({ modelIdOrName: agent ?? "", methodName, inputs }),
    [run, agent],
  );
  const { value, put, ...list } = useLoaded<Reports>(
    enabled ? agent : undefined,
    async () => reportsIn(await call("eval_reports", {})),
  );
  const reports = value?.reports ?? [];
  // for what goes on after the viewer has moved to another agent
  const current = useRef({ agent, value, enabled });
  current.current = { agent, value, enabled };
  // the latest, until one is picked
  const id = wanted ?? reports[0]?.id;
  const keyOf = (agent: string, id: string) => `${agent}/${id}`;
  const { put: putReport, ...one } = useLoaded<Report | undefined>(
    enabled && agent !== undefined && id !== undefined
      ? keyOf(agent, id)
      : undefined,
    async () => reportIn(await call("eval_report", { id })),
  );

  const evaluation = useMethodRun();
  const [running, setRunning] = useState<Omit<Running, "done">>();
  const [ended, setEnded] = useState<Running["done"]>(new Map());
  const done = useMemo(
    () => new Map([...ended, ...casesSoFar(evaluation.state.output)]),
    [ended, evaluation.state.output],
  );

  /** Runs the cases; `onReport` is told of each report as it is written. */
  const start = async (
    names: string[],
    onReport: (agent: string, report: Report) => void,
  ) => {
    if (agent === undefined || running !== undefined) return;
    setRunning({ agent, names });
    const statuses = new Map<string, CaseStatus>();
    setEnded(new Map());
    try {
      for (const cases of runsOf(names)) {
        const report = reportIn(
          await evaluation.run({
            modelIdOrName: agent,
            methodName: "eval",
            inputs: { cases, failOnFailure: false },
          }),
        );
        if (report === undefined) throw new Error("The eval gave no report");
        for (const { name, status } of report.cases) statuses.set(name, status);
        setEnded(new Map(statuses));
        const { agent: at, value: now, enabled: open } = current.current;
        if (at === agent && open) {
          // loading it would wait for the next run
          putReport(keyOf(agent, report.id), report);
          if (now === undefined) void list.reload();
          else put(agent, { ...now, reports: [report, ...now.reports] });
        }
        onReport(agent, report);
      }
    } finally {
      setRunning(undefined);
    }
  };

  return {
    ...list,
    reports,
    more: value?.more ?? false,
    id,
    one,
    running: running && { ...running, done },
    start,
    /** Out of the list at once: loading it again can wait for the agent. */
    remove: async (gone: string) => {
      if (agent === undefined) return;
      await call("delete_eval_report", { id: gone });
      const { agent: at, value: now } = current.current;
      if (at !== agent || now === undefined) return;
      put(agent, {
        ...now,
        reports: now.reports.filter(({ id }) => id !== gone),
      });
    },
  };
}
