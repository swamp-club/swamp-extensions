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
import { fromFileUrl, join } from "@std/path";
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
    await repo.create("@demo/approval", `${item}-review`);
    const decide = { item, subject, summary: { approved: true } };
    await repo.refused(`${item}-review`, "decide", {
      ...decide,
      source: "findings",
    }, REFUSED);
    assertEquals(await hasNote(repo, item, "note-findings-plan"), false);
    await repo.run(`${item}-review`, "decide", {
      ...decide,
      source: "review",
    });
    assertEquals(await repo.summary(item, "review", "plan"), {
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
    await repo.create("@demo/approval", `${item}-review`);
    const decide = () =>
      repo.refused(
        `${item}-review`,
        "decide",
        { item, subject, source: "review" },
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
    const ledger = `${item}-review`;
    await repo.create("@demo/approval", ledger);
    const decide = { item, subject, source: "review" };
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
    const kit = [
      "findings",
      "signals",
      "outputs",
      "outcome",
      "approval",
      "attestation",
    ];
    for (const source of kit) {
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

const HERE = fromFileUrl(new URL("../ledgers/item", import.meta.url));

/** The item as it was before `signals` was the kit's and writers were kept. */
async function olderItem(): Promise<string> {
  const dir = await Deno.makeTempDir({ prefix: "factory-older-item-" });
  const { success } = await new Deno.Command("sh", {
    args: ["-c", 'cp -R "$0/." "$1"', HERE, dir],
  }).output();
  assert(success);
  const file = join(dir, "extensions/models/item.ts");
  let text = await Deno.readTextFile(file);
  for (
    const [now, then] of [
      ['  "@swamp/factory/signals",\n', ""],
      ["writers: { ...writers, [name]: writer }", "writers"],
    ]
  ) {
    assert(text.includes(now), now);
    text = text.replace(now, then);
  }
  await Deno.writeTextFile(file, text);
  return dir;
}

Deno.test("an approval from a ledger that an update refuses opens no gate", async () => {
  const files = await demo();
  const gate = `self.data["note-signals-plan"] != null && ` +
    `self.data["note-signals-plan"].attributes.current`;
  const process = files["process.ts"].replace(
    'when: "${{ " + planIsClean + " }}"',
    () => "when: " + JSON.stringify("${{ " + gate + " }}"),
  );
  assert(process !== files["process.ts"]);
  const older = await olderItem();
  try {
    await Repo.with(async (repo) => {
      const source = (method: string, path: string) =>
        repo.must("extension", "source", method, path);
      await source("rm", HERE);
      await source("add", older);
      const item = "demo-1";
      const ledger = `${item}-signals`;
      await repo.create(ITEM, item, { noteSources: ["@demo/approval"] });
      await repo.run(item, "open", { title: "Fix it" });
      const subject = await repo.advance(item, "plan", "v1");
      await repo.create("@demo/approval", ledger);
      await repo.run(ledger, "decide", {
        item,
        subject,
        source: "signals",
        summary: { approved: true },
      });
      const { state } = await stateOf(repo, item);

      await source("rm", older);
      await source("add", HERE);
      // The first thing to run after the update.
      await repo.refused(item, "demo_approve", {}, "does not count any more");
      assertEquals((await stateOf(repo, item)).state, state);
      const current = async () =>
        (await repo.data(item, "note-signals-plan")).current;
      assertEquals(await current(), true);
      await repo.create(FINDINGS_TYPE, `${item}-findings`);
      await repo.run(`${item}-findings`, "open", { settings: FINDINGS });
      await repo.run(`${item}-findings`, "summary", { subject });
      assertEquals(await current(), false);
      const { ok, output } = await repo.try(item, "demo_approve");
      assert(!ok && !output.includes("does not count any more"), output);
    }, { ...files, "process.ts": process });
  } finally {
    await Deno.remove(older, { recursive: true });
  }
});

const stateOf = async (repo: Repo, item: string) =>
  JSON.parse(await repo.must("behavior", "get", item, "--json")).lifecycle;
