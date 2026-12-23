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
import { join } from "@std/path";
import { assertProcessConformance } from "../_shared/testing/process_conformance.ts";
import { BUG, Repo } from "./harness.ts";

/** The README's own extension files, by the name in their first line. */
async function filesInReadme(): Promise<Record<string, string>> {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  const file = /^```ts\n\/\/ extensions\/models\/(\w+\.ts)\n([\s\S]*?)^```$/gm;
  return Object.fromEntries(
    [...readme.matchAll(file)].map(([, name, text]) => [name, text]),
  );
}

Deno.test("the README's process loads as written and gates an item", async () => {
  const files = await filesInReadme();
  assertEquals(Object.keys(files), ["acme_process.ts", "acme_stages.ts"]);
  await Repo.with(async (repo) => {
    const { extension, workingStates } = await import(
      `file://${join(repo.dir, "extensions/models/acme_process.ts")}`
    );
    assertProcessConformance(
      { lifecycle: extension.lifecycle, workingStates },
      "acme",
    );

    const item = "acme-42";
    const ledger = `${item}-findings`;
    await repo.create("@swamp/factory/item", item);
    await repo.create("@swamp/factory/findings", ledger);
    await repo.run(item, "open", { title: "Fix it" });
    await repo.run(ledger, "open", {
      settings: { requiredVerifiers: { plan: ["security"] } },
    });
    const check = (subject: string, verdict: string, findings: unknown[]) =>
      repo.run(ledger, "record", {
        subject,
        verifier: "security",
        verdict,
        findings,
      });
    const shut = (method: string) =>
      repo.refused(item, method, {}, "The plan needs clean checks.");

    const v1 = await repo.advance(item, "plan", "v1");
    await check(v1, "fail", [BUG]);
    await shut("acme_planned");
    await check(await repo.advance(item, "plan", "v2"), "pass", []);
    await repo.run(item, "acme_planned");
    // The plan changes while a person looks at it.
    const v3 = await repo.advance(item, "plan", "v3");
    await shut("acme_approve");
    await check(v3, "pass", []);
    await repo.run(item, "acme_approve");
    await repo.run(item, "acme_stalled", { state: "building" });
    await repo.run(item, "acme_resume");
    await repo.run(item, "acme_planned");
    await repo.run(item, "acme_approve");
    await repo.run(item, "acme_ship");

    // An item the process does not cover runs no stage unguarded.
    await repo.create("@swamp/factory/item", "other-1");
    await repo.refused("other-1", "acme_ship", {}, "No process applies");
  }, files);
});
