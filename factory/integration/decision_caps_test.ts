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
import { Triage } from "./process/triage_set_up.ts";

Deno.test("the strictest cap lowers an AI's priority, and both are kept", async () => {
  await Triage.with(async (triage) => {
    const { repo } = triage;
    const shut = (item: string) =>
      repo.refused(item, "acme_page", {}, "The priority is not p1");
    const p1 = { outcome: "p1" };

    const labels = { max_priority: ["p3", "p2"] };
    const strict = await triage.open("acme-1", { fields: labels, ai: p1 });
    const now = await triage.decide("acme-1", strict, "priority");
    assertEquals([now.outcome, now.capped], ["p3", {
      from: "p1",
      to: "p3",
      rule: "label_p3",
      by: "acme-1-rules",
    }]);
    await shut("acme-1");
    await repo.run("acme-1-decision", "show");
    const { subjects } = await repo.data("acme-1-decision", "view-main") as {
      subjects: { entries: { outcome: string }[]; summary: unknown }[];
    };
    assertEquals(subjects[0].entries.map(({ outcome }) => outcome), [
      "needs_person",
      "p1",
    ]);

    const free = await triage.open("acme-2", { ai: p1 });
    assertEquals(
      (await triage.decide("acme-2", free, "priority")).outcome,
      "p1",
    );
    await repo.run("acme-2", "acme_page");

    // A cap makes nothing of an answer that is not sure enough, or missing.
    for (
      const [item, ai, source] of [
        ["acme-3", { ...p1, confidence: 0.5 }, "decider"],
        ["acme-4", { ...p1, unavailable: true }, "none"],
      ] as const
    ) {
      const subject = await triage.open(item, { fields: labels, ai });
      const doubtful = await triage.decide(item, subject, "priority");
      assertEquals(
        [doubtful.outcome, doubtful.source, doubtful.capped],
        ["needs_person", source, null],
      );
      await shut(item);
    }
  });
});

Deno.test("rules that break do not hand the question to the AI", async () => {
  await Triage.with(async (triage) => {
    const { repo } = triage;
    // The label is not a list, so the caps cannot be evaluated.
    const subject = await triage.open("acme-1", {
      fields: { max_priority: 2 },
      ai: { outcome: "p1" },
    });
    for (const attempts of [2, 3]) {
      const now = await triage.decide("acme-1", subject, "priority");
      assertEquals([now.outcome, now.source, now.attempts], [
        "needs_person",
        "none",
        attempts,
      ]);
    }
    await repo.refused("acme-1", "acme_page", {}, "The priority is not p1");
  });
});
