// One shared clock for relative times ("checked in 12 s ago"), so they age
// between polls. It ticks only while the app is visible.

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useSwamp } from "@swamp-club/app-sdk/react";

/** How often relative times are redrawn. */
export const TICK_MS = 1_000;

const NowContext = createContext<number>(Date.now());

export function NowProvider({ children }: { children: ReactNode }) {
  const { visible } = useSwamp();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!visible) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(id);
  }, [visible]);
  return <NowContext.Provider value={now}>{children}</NowContext.Provider>;
}

/** Replaces the time below it, to age the hub's timestamps by the hub's clock. */
export function NowAt(
  { now, children }: { now: number; children: ReactNode },
) {
  return <NowContext.Provider value={now}>{children}</NowContext.Provider>;
}

/** The current time, as of the last tick. */
export function useNow(): number {
  return useContext(NowContext);
}
