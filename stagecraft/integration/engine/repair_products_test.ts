// Copyright (C) 2026 System Initiative, Inc.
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

import { assert, assertEquals } from "@std/assert";
import { type SwampRepo, withRepo } from "../harness.ts";

// ---------------------------------------------------------------------------
// check_products and repair_products on real swamp, v2 and v3 (swamp-club
// #5548). The divergence is made without any test-only write: a payload whose
// text holds a vault expression is evaluated, stored redacted, and refused
// before the run record is committed (run_store.ts, storedChange). That
// leaves a latest payload version nothing references, as a lost run record
// version does.
// ---------------------------------------------------------------------------

const DEFINITION = {
  schemaVersion: 5,
  stages: [
    {
      id: "write",
      initial: true,
      artifacts: [{
        name: "summary",
        schema: {
          type: "object",
          required: ["text"],
          properties: { text: { type: "string", minLength: 1 } },
        },
      }],
      transitions: [{
        name: "submit",
        to: "done",
        gates: [{ type: "artifact-exists", config: { artifact: "summary" } }],
      }],
    },
    { id: "done", terminal: true },
  ],
};

/** Run `fn` in a fresh repo: the harness's v2, or a v3 filesystem
 * datastore set up before any record is written. */
async function inRepo(
  format: "v2" | "v3",
  fn: (repo: SwampRepo) => Promise<void>,
): Promise<void> {
  const store = format === "v3"
    ? await Deno.makeTempDir({ prefix: "stagecraft-v3-" })
    : null;
  try {
    await withRepo(async (repo) => {
      if (store !== null) {
        await repo.swamp([
          "datastore",
          "setup",
          "filesystem",
          "--path",
          store,
          "--format",
          "3",
          "--json",
        ]);
      }
      await fn(repo);
    });
  } finally {
    if (store !== null) await Deno.remove(store, { recursive: true });
  }
}

for (const format of ["v2", "v3"] as const) {
  Deno.test(`repair_products (${format}): the check finds a payload nothing references, a dry run writes nothing, apply restores the gate, and again writes nothing`, async () => {
    await inRepo(format, async (repo) => {
      await repo.swamp([
        "vault",
        "create",
        "local_encryption",
        "secrets",
        "--json",
      ]);
      await repo.swamp([
        "vault",
        "put",
        "secrets",
        "token",
        "s3cret-value",
        "--json",
      ]);
      await repo.factory("team", DEFINITION);
      const key = await repo.newKey("team");
      await repo.workItem(key, "start", { factory: "team" });

      // Evaluated, stored redacted, refused: the payload version stays.
      const refused = await repo.workItem(key, "record_artifact", {
        name: "summary",
        payload: JSON.stringify({
          text: "${{ vault.get('secrets', 'token') }}",
        }),
        ...await repo.expected(key),
      }, { allowFailure: true });
      assert(refused.code !== 0, refused.output);
      assert(
        refused.output.includes("was not stored as received"),
        refused.output,
      );
      assertEquals((await repo.versions(key))["artifact-summary"], 1);
      assertEquals((await repo.run(key)).products.artifacts.summary, undefined);

      const check = await repo.factoryMethod("team", "check_products");
      assert(
        check.output.includes(
          "artifact 'summary' version 1 is referenced by nothing in the run: " +
            "repairable, as recorded in stage 'write' cycle 1 at ",
        ),
        check.output,
      );
      const record = await repo.data("team", "product-check");
      assertEquals(
        (record.items as { key: string }[]).map((i) => i.key),
        [key],
      );

      const before = await repo.versions(key);
      const dry = await repo.workItem(key, "repair_products");
      assert(dry.output.includes("dry run, nothing written"), dry.output);
      assertEquals(await repo.versions(key), before);

      const applied = await repo.workItem(key, "repair_products", {
        apply: "true",
        onBehalfOf: "sam",
      });
      assert(
        applied.output.includes(
          "repaired: re-referenced artifact 'summary' version 1",
        ),
        applied.output,
      );
      const run = await repo.run(key);
      assertEquals(run.products.artifacts.summary?.version, 1);
      assertEquals(run.journal.at(-1)?.type, "repaired");

      const after = await repo.versions(key);
      const again = await repo.workItem(key, "repair_products", {
        apply: "true",
      });
      assert(
        again.output.includes(
          "no lost product references: nothing to repair; nothing written",
        ),
        again.output,
      );
      assertEquals(await repo.versions(key), after);

      await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      assertEquals((await repo.run(key)).stage, "done");
    });
  });
}
