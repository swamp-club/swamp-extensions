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

import { Repo } from "./harness.ts";

const SHUT = "The plan needs clean checks.";

Deno.test("a verifier's type counts only from a run of that behavior type", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-2";
    const ledger = `${item}-findings`;
    await repo.create("@swamp/factory/item", item);
    await repo.create("@swamp/factory/findings", ledger);
    await repo.run(item, "open", { title: "Fix it" });
    await repo.run(ledger, "open", {
      settings: {
        requiredVerifiers: { plan: [{ name: "tests", type: "@demo/tests" }] },
      },
    });
    const subject = await repo.advance(item, "plan", "v1");
    const shut = () => repo.refused(item, "demo_approve", {}, SHUT);
    const recordRun = async (type: string, name: string) => {
      await repo.create(type, `${item}-${name}`);
      await repo.run(`${item}-${name}`, "check", { subject });
      await repo.run(ledger, "record", {
        subject,
        verifier: "tests",
        receipt: { behavior: `${item}-${name}`, name: "run-main" },
      });
    };
    await repo.run(ledger, "record", {
      subject,
      verifier: "tests",
      verdict: "pass",
    });
    await shut(); // a claim
    await recordRun("@demo/echo", "echo");
    await shut(); // another behavior that saves the same record
    await recordRun("@demo/tests", "tests");
    await repo.run(item, "demo_approve");
  });
});
