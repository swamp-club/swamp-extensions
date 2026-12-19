// The fleet: loaded on connect, every minute while visible, and at once when
// a swamp/serve-share record changes where serve keeps a change feed.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDataChanges, useSwamp } from "@swamp-club/app-sdk/react";
import {
  type Fleet,
  type InstanceRow,
  loadFleet,
  SHARE_TYPE,
  ShareCache,
} from "./data/source.ts";
import { exportText } from "./sbom/fleet.ts";

export const POLL_MS = 60_000;

export interface FleetState {
  readonly data: Fleet | null;
  readonly error: { code: string; message: string } | null;
  readonly loading: boolean;
  readonly reload: () => void;
}

function describe(error: unknown): { code: string; message: string } {
  const e = error as { code?: unknown; message?: unknown };
  return {
    code: typeof e?.code === "string" ? e.code : "error",
    message: typeof e?.message === "string" ? e.message : String(error),
  };
}

export function useFleet(): FleetState {
  const { client, connected, visible } = useSwamp();
  const cache = useRef(new ShareCache());
  const [tick, setTick] = useState(0);
  const [state, setState] = useState<Omit<FleetState, "reload">>({
    data: null,
    error: null,
    loading: true,
  });
  const reload = useCallback(() => setTick((t) => t + 1), []);

  const changes = useDataChanges({
    types: [SHARE_TYPE],
    enabled: connected && visible,
    pollMs: POLL_MS,
  });
  useEffect(() => {
    if (changes.mode === "live" && changes.version > 0) reload();
  }, [changes.version, changes.mode, reload]);

  useEffect(() => {
    if (!connected || !visible) return;
    const id = setInterval(reload, POLL_MS);
    return () => clearInterval(id);
  }, [connected, visible, reload]);

  useEffect(() => {
    if (!connected || !visible) return;
    let current = true;
    setState((s) => ({ ...s, loading: true }));
    loadFleet(client, cache.current).then(
      (data) => {
        if (current) setState({ data, error: null, loading: false });
      },
      (error: unknown) => {
        if (current) {
          setState((s) => ({ ...s, error: describe(error), loading: false }));
        }
      },
    );
    return () => {
      current = false;
    };
  }, [client, connected, visible, tick]);

  return { ...state, reload };
}

/** one instance's export text, built only while shown and once per share, not per refresh */
export function useExportText(row: InstanceRow | null): string | null {
  const key = row?.key;
  const digest = row?.digest;
  const receivedAt = row?.receivedAt;
  const latest = useRef(row);
  latest.current = row;
  return useMemo(
    () => (latest.current === null ? null : exportText(latest.current)),
    [key, digest, receivedAt],
  );
}
