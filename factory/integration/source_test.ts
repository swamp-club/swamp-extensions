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
import { axiom, gcp, grafana, onAlerts } from "./process/source_set_up.ts";

/** The pipeline's Gate 2, for one sender. */
function gate2(
  source: string,
  payloads: {
    fired: unknown;
    resolved: unknown;
    /** It fires again inside the window, when the sender can say so. */
    refired?: unknown;
  },
) {
  Deno.test(`${source}: one item for an alert, and nothing for a repeat`, async () => {
    await onAlerts([source], async (alerts) => {
      const { repo } = alerts;
      await alerts.sent(source, payloads.fired);
      const [item, ...others] = await alerts.items();
      assertEquals(others, []);
      const first = await alerts.summary(item);
      assertEquals([first.firing, first.count], [1, 1]);

      // A repeat leaves the note as it was, and so whatever was decided on it.
      const note = await repo.data(item, "note-signals-event");
      await alerts.sent(source, payloads.fired);
      assertEquals(await repo.data(item, "note-signals-event"), note);
      await repo.refused(item, "alert_resolve", {}, "still firing");

      await alerts.sent(source, payloads.resolved);
      assertEquals((await alerts.summary(item)).allResolved, true);
      await repo.run(item, "alert_resolve");

      let events = 2;
      if (payloads.refired) {
        await alerts.sent(source, payloads.refired);
        events++;
        const { reopened, firing } = await alerts.summary(item);
        assertEquals([reopened, firing], [true, 1]);
        await repo.run(item, "alert_reopen");
      }
      assertEquals(await alerts.items(), [item]);
      assertEquals(await alerts.round(item), events);
      assertEquals((await alerts.summary(item)).count, events);
    });
  });
}

gate2("grafana", {
  fired: grafana("a", { started: 100 }),
  resolved: grafana("a", { started: 100, ended: 80 }),
  refired: grafana("a", { started: 60 }),
});
gate2("axiom", {
  fired: axiom("Open", 100),
  resolved: axiom("Closed", 80),
  refired: axiom("Open", 60),
});
// Google gives each incident an id of its own, so one never fires again.
gate2("gcp", {
  fired: gcp("open", { started: 100 }),
  resolved: gcp("closed", { started: 100, ended: 80 }),
});
