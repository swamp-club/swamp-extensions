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
import { demo, Repo } from "./harness.ts";

Deno.test("a receipt that names a version is read at that version", async () => {
  const files = await demo();
  // Its exit code says which run it was.
  const counting = files["tests.ts"]
    .replace(
      "subject: z.string() }),",
      "subject: z.string(), code: z.number() }),",
    )
    .replace(
      "args: { subject: string }",
      "args: { subject: string; code: number }",
    )
    .replace("exitCode: 0", "exitCode: args.code");
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-evidence`;
    await repo.create("@swamp/factory/item", item);
    await repo.run(item, "open", { title: "Fix it" });
    await repo.create("@swamp/factory/evidence", ledger, {
      requiredEvidence: { commit: ["check_run"] },
    });
    await repo.create("@demo/tests", `${item}-tests`);
    const subject = await repo.advance(item, "commit", "abc");
    for (const code of [7, 0]) {
      await repo.run(`${item}-tests`, "check", { subject, code });
    }
    const recorded = async (version?: number) => {
      await repo.run(ledger, "record", {
        subject,
        kind: "check_run",
        name: "tests",
        receipt: {
          behavior: `${item}-tests`,
          name: "run-main",
          ...(version === undefined ? {} : { version }),
        },
      });
      await repo.run(ledger, "show");
      const { subjects } = await repo.data(ledger, "view-main") as {
        subjects: {
          entries: {
            data: { exitCode: number };
            receipt: { version: number };
          }[];
        }[];
      };
      const [entry] = subjects[0].entries;
      return [entry.receipt.version, entry.data.exitCode];
    };
    assertEquals(await recorded(1), [1, 7]);
    assertEquals(await recorded(), [2, 0]);
    await repo.refused(ledger, "record", {
      subject,
      kind: "check_run",
      name: "tests",
      receipt: { behavior: `${item}-tests`, name: "run-main", version: 9 },
    }, "[factory:receipt_invalid]");
  }, { ...files, "tests.ts": counting });
});
