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
import { BUG, openItem, Repo } from "./harness.ts";

const SHUT = "The plan needs clean checks.";

Deno.test("a gate on findings opens only for a plan every checker passed", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-findings`;
    await openItem(repo, item);
    const record = (
      subject: string,
      verifier: string,
      verdict: string,
      rest: Record<string, unknown> = {},
    ) => repo.run(ledger, "record", { subject, verifier, verdict, ...rest });
    const shut = () => repo.refused(item, "demo_approve", {}, SHUT);

    await shut();
    const v1 = await repo.advance(item, "plan", "v1");
    // A note whose ledger has not finished.
    await repo.run(item, "note", { source: "findings", subject: v1 });
    await shut();
    await record(v1, "security", "pass");
    await shut(); // style is missing
    await record(v1, "style", "error", { reason: "timed out" });
    await shut();
    await record(v1, "style", "fail", { findings: [BUG] });
    await shut();

    const v2 = await repo.advance(item, "plan", "v2");
    await repo.run(ledger, "summary", { subject: v2 });
    await shut();
    await record(v2, "security", "pass");
    await record(v2, "style", "pass");
    const v3 = await repo.advance(item, "plan", "v3");
    await repo.run(ledger, "summary", { subject: v3 });
    await shut(); // v2 passed, and v3 is another plan
    await record(v3, "security", "pass");
    await record(v3, "style", "pass");
    await repo.run(item, "demo_approve");

    // Back for a second lap over the same plan, last lap's checks are not enough.
    await repo.run(item, "demo_rework");
    await repo.run(ledger, "summary", { subject: v3 });
    await record(v3, "security", "pass");
    await shut();
    await record(v3, "style", "pass");
    await repo.run(item, "demo_approve");

    await repo.run(item, "summary");
    assertEquals((await repo.data(item, "summary-main")).state, "building");
  });
});
