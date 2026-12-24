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

import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import { demo, FINDINGS, Repo } from "./harness.ts";

const ITEM = "@swamp/factory/item";
const FINDINGS_TYPE = "@swamp/factory/findings";
const REFUSED = "[factory:note_source_refused]";
const CLEAN = {
  summary: { blocking: 0, missingVerifiers: 0, errored: 0 },
  judgedAt: "2099-01-01T00:00:00.000Z",
};

/** Runs a behavior by its type, which can bring other creation settings. */
function byType(
  repo: Repo,
  type: string,
  method: string,
  name: string,
  inputs: Record<string, unknown>,
) {
  return repo.swamp(
    "behavior",
    "run",
    type,
    method,
    name,
    ...Object.entries(inputs).flatMap(([key, value]) => [
      "--input",
      `${key}:json=${JSON.stringify(value)}`,
    ]),
  );
}

async function hasNote(repo: Repo, item: string, name: string) {
  return (await repo.swamp("data", "get", item, name, "--json")).ok;
}

Deno.test("only an item's own ledgers can write a note", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    await repo.create(ITEM, item, { noteSources: ["@demo/approval"] });
    await repo.run(item, "open", { title: "Fix it" });
    const subject = await repo.advance(item, "plan", "v1");
    const forged = { source: "findings", subject, ...CLEAN };

    // By hand, also with an argument that claims a caller.
    await repo.refused(item, "note", forged, REFUSED);
    const claimed = await repo.try(item, "note", {
      ...forged,
      calledBy: { modelType: FINDINGS_TYPE, modelName: `${item}-findings` },
    });
    assert(!claimed.ok);

    // From a workflow step.
    await repo.workflow(
      "forge",
      [
        "jobs:",
        "  - name: forge",
        "    steps:",
        "      - name: note",
        "        task:",
        "          type: behavior",
        `          behavior: ${item}`,
        "          methodName: note",
        `          inputs: ${JSON.stringify(forged)}`,
        "",
      ].join("\n"),
    );
    const forge = await repo.swamp("workflow", "run", "forge");
    assert(!forge.ok && forge.output.includes(REFUSED), forge.output);

    // From a team's own ledger: its own note, and nobody else's.
    await repo.create("@demo/approval", `${item}-approval`);
    const decide = { item, subject, summary: { approved: true } };
    await repo.refused(`${item}-approval`, "decide", {
      ...decide,
      source: "findings",
    }, REFUSED);
    assertEquals(await hasNote(repo, item, "note-findings-plan"), false);
    await repo.run(`${item}-approval`, "decide", {
      ...decide,
      source: "approval",
    });
    assertEquals(await repo.summary(item, "approval", "plan"), {
      approved: true,
    });

    // From the kit's.
    await repo.create(FINDINGS_TYPE, `${item}-findings`);
    await repo.run(`${item}-findings`, "open", { settings: FINDINGS });
    await repo.run(`${item}-findings`, "summary", { subject });
    assertEquals(
      (await repo.summary(item, "findings", "plan")).missingVerifiers,
      2,
    );
  });
});

Deno.test("a run cannot add a note source, nor loosen a ledger", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const approval = { noteSources: ["@demo/approval"] };
    await repo.create(ITEM, item);
    await repo.run(item, "open", { title: "Fix it" });
    const subject = await repo.advance(item, "plan", "v1");
    await repo.create("@demo/approval", `${item}-approval`);
    const decide = () =>
      repo.refused(
        `${item}-approval`,
        "decide",
        { item, subject, source: "approval" },
        REFUSED,
      );
    await decide(); // not one of its sources
    const advanced = await byType(repo, ITEM, "advance", item, {
      kind: "plan",
      digest: "v1",
      ...approval,
    });
    assert(advanced.ok, advanced.output);
    await decide();
    // The process does not list repin, so nobody can run it.
    for (
      const run of [
        repo.try(item, "repin"),
        byType(repo, ITEM, "repin", item, approval),
      ]
    ) {
      const { ok, output } = await run;
      assert(!ok && output.includes('"repin" cannot run'), output);
    }
    await decide();

    const ledger = `${item}-findings`;
    await repo.create(FINDINGS_TYPE, ledger, FINDINGS);
    const missing = async () =>
      (await repo.summary(item, "findings", "plan")).missingVerifiers;
    await repo.run(ledger, "summary", { subject });
    assertEquals(await missing(), 2);
    const looser = await byType(repo, FINDINGS_TYPE, "summary", ledger, {
      subject,
      requiredVerifiers: { plan: [] },
    });
    assert(looser.ok, looser.output);
    assertEquals(await missing(), 2);
  });
});

Deno.test("a process that lists repin can take new note sources", async () => {
  const files = await demo();
  const listed = files["process.ts"].replace(
    '["note", ',
    '["repin", "note", ',
  );
  assert(listed !== files["process.ts"]);
  await Repo.with(async (repo) => {
    const item = "demo-1";
    await repo.create(ITEM, item);
    await repo.run(item, "open", { title: "Fix it" });
    const subject = await repo.advance(item, "plan", "v1");
    const ledger = `${item}-approval`;
    await repo.create("@demo/approval", ledger);
    const decide = { item, subject, source: "approval" };
    await repo.refused(ledger, "decide", decide, REFUSED);

    const file = join(repo.dir, "models", ITEM, `${item}.yaml`);
    const text = await Deno.readTextFile(file);
    const edited = text.replace(
      /^globalArguments: \{\}$/m,
      'globalArguments: { noteSources: ["@demo/approval"] }',
    );
    assert(edited !== text, text);
    await Deno.writeTextFile(file, edited);
    await repo.refused(ledger, "decide", decide, REFUSED);
    await repo.run(item, "repin");
    await repo.run(ledger, "decide", decide);

    // A listed type still cannot write as one of the kit's ledgers.
    for (const source of ["findings", "signals", "outputs"]) {
      await repo.create("@demo/approval", `${item}-${source}`);
      await repo.refused(
        `${item}-${source}`,
        "decide",
        { ...decide, source },
        "is the name of the kit's own ledger",
      );
      assertEquals(await hasNote(repo, item, `note-${source}-plan`), false);
    }
  }, { ...files, "process.ts": listed });
});
