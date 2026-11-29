import { describe, expect, test } from "bun:test";
import { type Clock, POLL_INTERVAL_MS, RefreshPolicy } from "./policy.ts";

/** A clock the test advances by hand. */
function fakeClock() {
  let now = 0;
  let next = 1;
  const timers = new Map<number, { fn: () => void; ms: number; at: number }>();
  const clock: Clock = {
    setInterval(fn, ms) {
      const id = next++;
      timers.set(id, { fn, ms, at: now + ms });
      return id;
    },
    clearInterval(handle) {
      timers.delete(handle as number);
    },
  };
  const advance = (ms: number) => {
    const end = now + ms;
    for (;;) {
      const due = [...timers.values()].filter((t) => t.at <= end)
        .sort((a, b) => a.at - b.at)[0];
      if (!due) break;
      now = due.at;
      due.at += due.ms;
      due.fn();
    }
    now = end;
  };
  return { clock, advance, active: () => timers.size };
}

describe("refresh policy", () => {
  test("polls every 30 s while visible", () => {
    const { clock, advance } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(true);
    expect(fetches).toBe(0); // the first load is the caller's
    advance(POLL_INTERVAL_MS - 1);
    expect(fetches).toBe(0);
    advance(1);
    expect(fetches).toBe(1);
    advance(POLL_INTERVAL_MS * 3);
    expect(fetches).toBe(4);
  });

  test("polls nothing while hidden, and fetches once on coming back", () => {
    const { clock, advance, active } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(true);
    policy.setVisible(false);
    expect(active()).toBe(0);
    advance(POLL_INTERVAL_MS * 10);
    expect(fetches).toBe(0);
    policy.setVisible(true);
    expect(fetches).toBe(1);
    advance(POLL_INTERVAL_MS);
    expect(fetches).toBe(2);
  });

  test("hidden from the start polls nothing", () => {
    const { clock, advance } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(false);
    advance(POLL_INTERVAL_MS * 5);
    expect(fetches).toBe(0);
    expect(policy.polling).toBe(false);
  });

  test("a swamp/serve-member change refetches at once and restarts the poll", () => {
    const { clock, advance } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(true);
    advance(20_000);
    policy.dataChanged();
    expect(fetches).toBe(1);
    advance(20_000); // 40 s in: the old timer would have fired at 30 s
    expect(fetches).toBe(1);
    advance(10_000);
    expect(fetches).toBe(2);
  });

  test("a change while hidden waits until visible", () => {
    const { clock } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(false);
    policy.dataChanged();
    expect(fetches).toBe(0);
    policy.setVisible(true);
    expect(fetches).toBe(1);
  });

  test("dispose stops everything", () => {
    const { clock, advance, active } = fakeClock();
    let fetches = 0;
    const policy = new RefreshPolicy(() => fetches++, clock);
    policy.setVisible(true);
    policy.dispose();
    expect(active()).toBe(0);
    policy.dataChanged();
    policy.setVisible(false);
    policy.setVisible(true);
    advance(POLL_INTERVAL_MS * 2);
    expect(fetches).toBe(0);
  });
});
