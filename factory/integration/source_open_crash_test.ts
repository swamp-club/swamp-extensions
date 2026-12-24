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
import { join } from "@std/path";
import { grafana, onAlerts } from "./process/source_set_up.ts";

/** How many items have their own record on disk, saved for good or not yet. */
function recordsIn(dir: string): number {
  try {
    return [...Deno.readDirSync(dir)].filter(({ name }) => {
      try {
        return Deno.statSync(join(dir, name, "item-main")).isDirectory;
      } catch {
        return false;
      }
    }).length;
  } catch {
    return 0;
  }
}

Deno.test("an item killed while it is opened goes on as the README says", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    const dir = join(repo.dir, ".swamp/data/@swamp/factory/item");
    const ways = [];
    for (let i = 0; i < 4; i++) {
      const payload = grafana(`s${i}`, { started: 100 });
      const before = recordsIn(dir);
      const run = repo.start(...alerts.args("grafana", payload));
      let ended = false;
      const status = run.status.finally(() => ended = true);
      // Its record is there, and swamp has not yet noted that it moved.
      while (!ended && recordsIn(dir) === before) {
        await new Promise((resolve) => setTimeout(resolve, 1));
      }
      if (!ended) run.kill("SIGKILL");
      await status;
      const again = await alerts.send("grafana", payload);
      if (!again.ok) {
        ways.push(await alerts.recover("grafana", payload, again.output));
      }
      const [item, ...others] = (await Promise.all(
        (await alerts.items()).map(async (item) => {
          const { event } = await alerts.summary(item);
          return (event as { signal: string }).signal === `s${i}` ? [item] : [];
        }),
      )).flat();
      assertEquals(others, []);
      assertEquals((await alerts.summary(item)).count, 1);
      // It is in the state it should be in: the process can go on from there.
      await alerts.sent(
        "grafana",
        grafana(`s${i}`, { started: 100, ended: 80 }),
      );
      await repo.run(item, "alert_resolve");
    }
    console.log(ways.join(", "));
    assert(
      ways.some((way) => way !== "no definition"),
      "no run was killed at the moment this is about",
    );
  });
});
