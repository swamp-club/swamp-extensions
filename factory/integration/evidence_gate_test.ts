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

const SHUT = "The commit needs a test run.";

Deno.test("a gate on evidence opens only for a run swamp recorded", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-evidence`;
    await openItem(repo, item);
    const plan = await repo.advance(item, "plan", "v1");
    for (const verifier of ["security", "style"]) {
      await repo.run(`${item}-findings`, "record", {
        subject: plan,
        verifier,
        verdict: "pass",
      });
    }
    await repo.run(item, "demo_approve");
    await repo.create("@demo/tests", `${item}-tests`);
    const shut = () => repo.refused(item, "demo_ship", {}, SHUT);
    const tests = { kind: "check_run", name: "tests" };
    // Another behavior type that saves the same record.
    await repo.create("@demo/echo", `${item}-echo`);
    const receipt = { behavior: `${item}-tests`, name: "run-main" };

    const old = await repo.advance(item, "commit", "aaa");
    await repo.run(`${item}-tests`, "check", { subject: old });
    const subject = await repo.advance(item, "commit", "bbb");
    await repo.refused(
      ledger,
      "record",
      { subject, ...tests, receipt },
      "[factory:receipt_invalid]",
    );
    await repo.run(ledger, "record", {
      subject,
      ...tests,
      data: { exitCode: 0 },
    });
    await shut(); // only a claim
    await repo.run(`${item}-echo`, "check", { subject });
    await repo.run(ledger, "record", {
      subject,
      ...tests,
      receipt: { behavior: `${item}-echo`, name: "run-main" },
    });
    await shut(); // not the behavior that runs the tests

    await repo.run(`${item}-tests`, "check", { subject });
    await repo.run(ledger, "record", { subject, ...tests, receipt });
    await repo.run(ledger, "show");
    const { subjects } = await repo.data(ledger, "view-main") as {
      subjects: { entries: Record<string, unknown>[] }[];
    };
    const [claim, echo, entry] = subjects[0].entries;
    assertEquals([claim.ran, claim.receipt], [false, undefined]);
    assertEquals((echo.receipt as { type: string }).type, "@demo/echo");
    assertEquals([entry.ran, entry.data], [true, {
      verdict: "pass",
      exitCode: 0,
    }]);
    assertEquals(
      (entry.receipt as { type: string }).type,
      "@demo/tests",
    );
    await repo.run(item, "demo_ship");
  });
});
