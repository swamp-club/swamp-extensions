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
import { type Alerts, grafana, onAlerts } from "./process/source_set_up.ts";

/** Kills a run after a while, unless it was done. */
async function killedAfter(
  alerts: Alerts,
  payload: unknown,
  milliseconds: number,
): Promise<boolean> {
  const run = alerts.repo.start(...alerts.args("grafana", payload));
  const timer = setTimeout(() => {
    try {
      run.kill("SIGKILL");
    } catch {
      // It was done.
    }
  }, milliseconds);
  const { signal } = await run.status;
  clearTimeout(timer);
  return signal === "SIGKILL";
}

/** Kills one run at each of these parts of its length, then sends it again. */
async function killing(parts: readonly number[]) {
  let killed = 0;
  let recovered = 0;
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    // How long a whole run takes here, so the kills are spread over all of it.
    const start = Date.now();
    await alerts.sent("grafana", grafana("warm-up", { started: 100 }));
    const whole = Date.now() - start;

    for (const [i, part] of parts.entries()) {
      const signal = `s${i}`;
      const payload = grafana(signal, { started: 100 });
      if (await killedAfter(alerts, payload, whole * part)) killed++;
      const again = await alerts.send("grafana", payload);
      if (!again.ok) {
        // Killed at a bad moment for swamp.
        recovered++;
        await alerts.recover("grafana", payload, again.output);
      }
      const mine = [];
      for (const item of await alerts.items()) {
        const { events } = await repo.data(`${item}-signals`, "state-main") as {
          events: { signal: string }[];
        };
        if (events[0].signal === signal) mine.push({ item, events });
      }
      assertEquals(mine.length, 1, `${signal} is on one item`);
      const [{ item, events }] = mine;
      assertEquals(
        [
          events.length,
          await alerts.round(item),
          (await alerts.summary(item)).count,
        ],
        [1, 1, 1],
        `${signal} counts once`,
      );
    }
    await repo.run("grafana", "undelivered", { delivery: "end" });
    assertEquals((await repo.data("grafana", "delivery-end")).items, []);
  });
  return { killed, recovered };
}

Deno.test("a payload sent again after a kill counts once", async () => {
  const parts = Array.from({ length: 12 }, (_, i) => (i + 1) / 13);
  // Two repos side by side, each with every other kill.
  const results = await Promise.all(
    [0, 1].map((half) => killing(parts.filter((_, i) => i % 2 === half))),
  );
  const killed = results.reduce((sum, result) => sum + result.killed, 0);
  const recovered = results.reduce((sum, result) => sum + result.recovered, 0);
  console.log(
    `${killed} of ${parts.length} killed, ${recovered} needed a person`,
  );
  assert(killed >= parts.length / 2, `only ${killed} were killed in time`);
});
