// React state over the data layer: the fleet, one member and its history, each
// refetched by the refresh policy rather than on their own timers.

import { useCallback, useEffect, useRef, useState } from "react";
import type { FederationMember } from "@swamp-club/app-sdk";
import { useDataChanges, useSwamp } from "@swamp-club/app-sdk/react";
import {
  type Fleet,
  type History,
  loadFleet,
  loadHistory,
  loadMember,
  MEMBER_TYPE,
} from "./data/source.ts";
import { clockOffset, nextClockGaps } from "./fleet/members.ts";
import { classifyError, type ErrorState } from "./errors/states.ts";
import { LatestLoad } from "./refresh/latest.ts";
import { POLL_INTERVAL_MS, RefreshPolicy } from "./refresh/policy.ts";

export interface Loaded<T> {
  readonly data: T | null;
  readonly error: ErrorState | null;
  readonly loading: boolean;
}

/** Runs `load` when `key` or `revision` changes; keeps the last answer while a refetch runs. */
function useLoad<T>(
  requestType: string,
  key: string | null,
  /** Moves to load again; unlike a new key, it never discards an answer. */
  revision: string | number,
  load: () => Promise<T>,
): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({
    data: null,
    error: null,
    loading: key !== null,
  });
  const loadRef = useRef(load);
  loadRef.current = load;
  const running = useRef<LatestLoad<T> | null>(null);
  useEffect(() => {
    if (key === null) return;
    const made = new LatestLoad<T>(
      () => loadRef.current(),
      (data) => setState({ data, error: null, loading: false }),
      (reason) => {
        const error = classifyError(reason, requestType);
        // a withdrawn grant takes what it showed with it; only a passing
        // failure keeps the last answer on screen
        setState((s) => ({
          data: error.kind === "error" ? s.data : null,
          error,
          loading: false,
        }));
      },
    );
    running.current = made;
    return () => {
      made.dispose();
      running.current = null;
    };
  }, [key, requestType]);
  // nothing starts while hidden: what was asked for is loaded on coming back
  const { visible } = useSwamp();
  const wanted = useRef(false);
  useEffect(() => {
    wanted.current = true;
  }, [key, requestType, revision]);
  useEffect(() => {
    if (running.current === null) return;
    if (!visible) {
      if (running.current.hold()) wanted.current = true;
      return;
    }
    if (!wanted.current) return;
    wanted.current = false;
    setState((s) => ({ ...s, loading: true }));
    running.current.request();
  }, [key, requestType, revision, visible]);
  return state;
}

export interface FleetState extends Loaded<Fleet> {
  /** Moves on every refetch, so views of one member follow the list. */
  readonly tick: number;
  readonly changeMode: string;
}

/** The member list: polled every 30 s while visible, refetched on a record change. */
export function useFleet(): FleetState {
  const { client, connected, visible } = useSwamp();
  const [tick, setTick] = useState(0);
  const policy = useRef<RefreshPolicy | null>(null);
  const visibleNow = useRef(visible);
  visibleNow.current = visible;
  // made and disposed by one effect, so StrictMode's remount in development
  // gets a working policy rather than the one its first cleanup disposed
  useEffect(() => {
    const made = new RefreshPolicy(() => setTick((t) => t + 1));
    made.setVisible(visibleNow.current);
    policy.current = made;
    return () => {
      made.dispose();
      if (policy.current === made) policy.current = null;
    };
  }, []);
  useEffect(() => policy.current?.setVisible(visible), [visible]);

  // where serve keeps a change feed this is pushed; where it polls, the policy's
  // own 30 s poll already covers it, so only live changes trigger a refetch
  const changes = useDataChanges({
    types: [MEMBER_TYPE],
    enabled: connected && visible,
    pollMs: POLL_INTERVAL_MS,
  });
  useEffect(() => {
    if (changes.mode === "live" && changes.version > 0) {
      policy.current?.dataChanged();
    }
  }, [changes.version, changes.mode]);

  // one failed server.version must not forget the version already known
  const hubVersion = useRef<string | null>(null);
  const gaps = useRef<readonly number[]>([]);
  const load = useCallback(async () => {
    const fleet = await loadFleet(client, hubVersion.current);
    hubVersion.current = fleet.hubVersion;
    gaps.current = nextClockGaps(gaps.current, fleet.members, fleet.fetchedAt);
    return { ...fleet, clockOffset: clockOffset(gaps.current) };
  }, [client]);
  const state = useLoad(
    "federation.member.list",
    connected ? "fleet" : null,
    tick,
    load,
  );
  return { ...state, tick, changeMode: changes.mode };
}

/** One member, refetched whenever the list is. */
export function useMember(
  name: string | null,
  tick: number,
): Loaded<FederationMember> {
  const { client, connected } = useSwamp();
  return useLoad(
    "federation.member.get",
    connected && name !== null ? `member:${name}` : null,
    tick,
    () => loadMember(client, name ?? ""),
  );
}

/** The record without the live view: history changes only when this does. */
export function recordKey(member: FederationMember | null): string | null {
  if (member === null) return null;
  const { live: _live, ...record } = member;
  return JSON.stringify(record);
}

export function useHistory(
  name: string | null,
  record: string | null,
  tick: number,
): Loaded<History> {
  const { client, connected } = useSwamp();
  const [attempt, setAttempt] = useState(0);
  const state = useLoad(
    "data.versions",
    connected && name !== null && record !== null ? `history:${name}` : null,
    `${record}:${attempt}`,
    () => loadHistory(client, name ?? ""),
  );
  // a failed load is tried again with the next refresh, not left on screen
  const failed = useRef(false);
  failed.current = state.error !== null;
  useEffect(() => {
    if (failed.current) setAttempt((n) => n + 1);
  }, [tick]);
  return state;
}
