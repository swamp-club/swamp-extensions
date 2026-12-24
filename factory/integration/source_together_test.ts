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

import { assert, assertEquals } from "@std/assert";
import { grafana, onAlerts } from "./process/source_set_up.ts";

/** Two runs at once about each of two new signals, over and over. */
async function racing(rounds: number) {
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    for (let i = 0; i < rounds; i++) {
      // Two runs about each of two new signals. Swamp can lose what one of two
      // runs saved when both are a behavior's first (swamp-club#6369).
      const results = await Promise.all(
        [`a${i}`, `b${i}`].flatMap((signal) => [
          alerts.send("grafana", grafana(signal, { started: 100 })),
          alerts.send("grafana", grafana(signal, { started: 90 })),
        ]),
      );
      for (const { ok, output } of results) assert(ok, output);
    }
    const seen = new Set<string>();
    for (const item of await alerts.items()) {
      const { signals, seq, events } = await repo.data(
        `${item}-signals`,
        "state-main",
      ) as { signals: Record<string, unknown>; seq: number; events: unknown[] };
      const [signal, ...others] = Object.keys(signals);
      assertEquals(others, [], `${item} holds two signals`);
      assert(!seen.has(signal), `${signal} has two items`);
      seen.add(signal);
      assertEquals([seq, events.length], [2, 2], `${signal} lost an event`);
      const { count, event } = await alerts.summary(item);
      assertEquals(
        [count, (event as { signal: string }).signal],
        [2, signal],
        `${signal}: its item was told something else`,
      );
    }
    assertEquals(seen.size, rounds * 2);
  });
}

Deno.test("events at the same moment never cross or get lost", async () => {
  // 20 pairs of first runs, in two repos side by side.
  await Promise.all([racing(5), racing(5)]);
});
