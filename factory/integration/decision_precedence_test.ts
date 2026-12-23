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
import { assertProcessConformance } from "../_shared/testing/process_conformance.ts";
import { extension, workingStates } from "./process/triage.ts";
import { Triage } from "./process/triage_set_up.ts";

Deno.test("process@1 takes gates on what precedence decided", () => {
  assertProcessConformance(
    { lifecycle: extension.lifecycle, workingStates },
    "acme",
  );
});

Deno.test("a rule's answer stands over the AI's, and the AI's where none holds", async () => {
  await Triage.with(async (triage) => {
    const { repo } = triage;
    // The rules settle it, so the AI is not asked, although it is down.
    const known = await triage.open("acme-1", {
      fields: { incident: "INC-9" },
      ai: { outcome: "ignore", unavailable: true },
    });
    const settled = await triage.decide("acme-1", known, "action");
    assertEquals([settled.outcome, settled.attempts], ["attach", 1]);
    await repo.run("acme-1", "acme_attach");

    // The AI answers first. That opens nothing until the rules have spoken.
    const both = await triage.open("acme-2", {
      fields: { incident: "INC-9" },
      ai: { outcome: "ignore" },
    });
    const about = { question: "action", subject: both };
    await repo.run("acme-2-ai", "decide", about);
    const early = await triage.outcome("acme-2", both, "action");
    assertEquals([early.source, early.why], [
      "none",
      "acme-2-rules has not been asked",
    ]);
    await repo.run("acme-2-rules", "decide", about);
    const { outcomes, overruled } = await repo.summary(
      "acme-2",
      "decision",
      "alert",
    );
    assertEquals([outcomes, overruled], [
      { action: "attach" },
      { action: [{ by: "acme-2-ai", outcome: "ignore" }] },
    ]);
    await repo.run("acme-2", "acme_attach");

    // No rule holds, so the AI decides. Started again, it is not asked again.
    const fresh = await triage.open("acme-3", { ai: { outcome: "new" } });
    for (const attempts of [2, 3]) {
      const now = await triage.decide("acme-3", fresh, "action");
      assertEquals([now.outcome, now.source, now.attempts], [
        "new",
        "decider",
        attempts,
      ]);
    }
    await repo.refused("acme-3", "acme_attach", {}, "The action is not attach");
  });
});

Deno.test("without precedence a rule and an AI that differ need a person", async () => {
  await Triage.with(async (triage) => {
    const { repo } = triage;
    const subject = await triage.open("acme-1", {
      fields: { incident: "INC-9" },
      ai: { outcome: "ignore" },
    });
    const { questions } = triage.settings as {
      questions: { alert: { action: Record<string, unknown> } };
    };
    const { precedence: _, ...action } = questions.alert.action;
    await repo.run("acme-1-decision", "repin", {
      settings: { questions: { alert: { action } } },
    });
    for (const decider of ["ai", "rules"]) {
      await repo.run(`acme-1-${decider}`, "decide", {
        question: "action",
        subject,
      });
    }
    const now = await triage.outcome("acme-1", subject, "action");
    assertEquals([now.outcome, now.source], ["needs_person", "decider"]);
    await repo.refused("acme-1", "acme_attach", {}, "The action is not attach");
  });
});
