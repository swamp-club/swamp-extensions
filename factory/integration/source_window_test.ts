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

import { assertEquals } from "@std/assert";
import { grafana, onAlerts } from "./process/source_set_up.ts";

Deno.test("after the window an alert gets a new item", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    await alerts.sent("grafana", grafana("a", { started: 600 }));
    await alerts.sent("grafana", grafana("a", { started: 600, ended: 500 }));
    await alerts.sent("grafana", grafana("a", { started: 200 }));
    const items = await alerts.items();
    assertEquals(items.map((name) => name.split("-").at(-1)), ["1", "2"]);
    assertEquals(
      await Promise.all(
        items.map(async (i) => (await alerts.summary(i)).firing),
      ),
      [0, 1],
    );
  });
});

Deno.test("what a ledger never heard of is handed on again", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    const payload = grafana("a", { started: 100 });
    // Taken in, and then nothing more happened.
    await repo.run("grafana", "receive", { payload, delivery: "alone" });
    assertEquals(await alerts.items(), []);
    await repo.must("workflow", "run", "intake-again-grafana");
    const [item] = await alerts.items();
    assertEquals((await alerts.summary(item)).firing, 1);

    await repo.run("grafana", "undelivered", { delivery: "look" });
    assertEquals((await repo.data("grafana", "delivery-look")).items, []);

    // A person closed it: the note says so once that is handed on.
    await repo.run("grafana", "resolve", { item, delivery: "closed" });
    await repo.must("workflow", "run", "intake-again-grafana");
    const { allResolved, event } = await alerts.summary(item);
    assertEquals([allResolved, (event as { byHand: boolean }).byHand], [
      true,
      true,
    ]);
  });
});
