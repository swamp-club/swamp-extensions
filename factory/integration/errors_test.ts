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
import { openItem, Repo } from "./harness.ts";

Deno.test("an error keeps its code on the way from the item through a ledger", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-findings`;
    await openItem(repo, item);
    const record = (subject: string, verifier = "security") =>
      ({ subject, verifier, verdict: "pass" }) as const;
    const v1 = await repo.advance(item, "plan", "v1");
    await repo.run(ledger, "record", record(v1));
    const v2 = await repo.advance(item, "plan", "v2");
    await repo.refused(
      ledger,
      "record",
      record(v1),
      "[factory:subject_not_current]",
    );
    // repin only gets past v1 by reading that code from a real failed call.
    await repo.run(ledger, "repin", {
      settings: { requiredVerifiers: { plan: ["security"] } },
    });

    // An item no process selects refuses its ledgers too.
    await repo.create("@swamp/factory/item", "other-1");
    await repo.create("@swamp/factory/findings", "other-1-findings");
    await repo.run("other-1-findings", "open", {
      settings: { requiredVerifiers: { plan: [] } },
    });
    await repo.refused(
      "other-1-findings",
      "record",
      record("plan:other-1@v1#1"),
      'No process applies to "other-1"',
    );

    // Two checkers finishing together both land.
    await Promise.all([
      repo.run(ledger, "record", record(v2)),
      repo.run(ledger, "record", record(v2, "style")),
    ]);
    const { summary } = await repo.data(item, "note-findings-plan");
    assertEquals(
      (summary as { verifiers: unknown }).verifiers,
      { security: "pass", style: "pass" },
    );
  });
});
