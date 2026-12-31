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
/** People who approve through `swamp serve`, as the READMEs say. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { fromFileUrl, join } from "@std/path";
import { datastores, nameOf, onItsOwn } from "./drive/set_up.ts";
import { filesInReadme, Repo, type Result, type Shared } from "./harness.ts";
import { APP, PERSON, withLinkedApp } from "./linked_app.ts";

const ITEM = "acme-1";
const LEDGER = `${ITEM}-approval`;
const APPROVALS = {
  people: {
    ann: ["user:ann", "user:amy"],
    bob: ["user:bob"],
    eve: ["user:eve"],
  },
  approvals: { plan: { owner: { from: ["ann", "bob"], need: 2 } } },
};

/** One of the approval README's workflows, by the name in its first line. */
async function block(name: string): Promise<string> {
  const text = await Deno.readTextFile(
    fromFileUrl(new URL("../ledgers/approval/README.md", import.meta.url)),
  );
  const found = text.split(`\`\`\`yaml\n# workflow: ${name}\n`)[1]
    ?.split("\n```")[0];
  assert(found, `The README has no workflow "${name}"`);
  return `${found}\n`;
}

/** Calls the ledger for whoever runs it. */
const CALLER = `import { z } from "npm:zod@4.6.7";
interface Context {
  runModel(call: Record<string, unknown>): Promise<
    { ok: true } | { ok: false; error: { message: string } }
  >;
}
export const model = {
  type: "@demo/caller",
  version: "2026.12.30.1",
  globalArguments: z.object({}),
  resources: {},
  methods: {
    call: {
      description: "Answers for whoever runs it",
      arguments: z.object({ subject: z.string() }),
      execute: async ({ subject }: { subject: string }, context: Context) => {
        const result = await context.runModel({
          definition: "${LEDGER}",
          method: "answer",
          arguments: { subject, approval: "owner", answer: "approved" },
        });
        if (!result.ok) throw new Error(result.error.message);
        return { dataHandles: [] };
      },
    },
  },
};
`;

/** An item that waits for ann and bob, in the README's process. */
async function waiting(
  test: (repo: Repo, subject: string) => Promise<void>,
  settings: Record<string, unknown> = APPROVALS,
  shared?: Shared,
): Promise<void> {
  await Repo.with(
    async (repo) => {
      for (const name of ["acme-answer", "acme-approving"]) {
        await repo.workflow(name, await block(name));
      }
      for (const who of ["ann", "bob", "eve"]) {
        await repo.must(
          ...["access", "grant", "create", "--subject", `user:${who}`],
          ...["--allow", "run", "--on", "workflow:acme-answer"],
        );
      }
      await repo.create("@swamp/factory/item", ITEM);
      await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
      await repo.create("@swamp/factory/approval", LEDGER);
      await repo.run(ITEM, "open", { title: "Fix it" });
      await repo.run(`${ITEM}-findings`, "open", {
        settings: { requiredVerifiers: { plan: ["security"] } },
      });
      await repo.run(LEDGER, "open", { settings });
      const subject = await planned(repo, "v1");
      await test(repo, subject);
    },
    { ...await filesInReadme(), "caller.ts": CALLER },
    shared,
  );
}

async function planned(repo: Repo, digest: string): Promise<string> {
  const subject = await repo.advance(ITEM, "plan", digest);
  await repo.run(`${ITEM}-findings`, "record", {
    ...{ subject, verifier: "security", verdict: "pass", findings: [] },
  });
  await repo.run(LEDGER, "ask", { subject });
  await repo.run(ITEM, "acme_planned");
  return subject;
}

const answer = (subject: string, says = "approved") => [
  ...["workflow", "run", "acme-answer", "--input", `item=${ITEM}`],
  ...["--input", `subject=${subject}`, "--input", "approval=owner"],
  ...["--input", `answer=${says}`],
];
const stateOf = async (repo: Repo) =>
  (await repo.data(ITEM, "_lifecycle")).state;
const asked = (repo: Repo) => repo.summary(ITEM, "approval", "plan");
const ALL = { ann: LEDGER, bob: LEDGER, eve: LEDGER };
/** They may run the workflow, and neither the item nor its ledger. */
const WORKFLOW_ONLY = { ann: "no-such", bob: "no-such" };

for (const datastore of datastores) {
  Deno.test(`two people approve at the same moment on ${nameOf(datastore)}: both count, and the item goes on`, () =>
    onItsOwn(datastore, (shared) =>
      waiting(
        async (repo, subject) => {
          await repo.serve(WORKFLOW_ONLY, async (as, run) => {
            const beside = await as("ann", LEDGER, "answer", {
              ...{ subject, approval: "owner", answer: "approved" },
            });
            assertEquals(beside.ok, false, beside.output);
            const both = await Promise.all([
              run("ann", ...answer(subject)),
              run("bob", ...answer(subject)),
            ]);
            // The one that comes second to the move is told so.
            for (const { ok, output } of both) {
              if (!ok) assertStringIncludes(output, "acme_approve");
            }
            assert(both.some(({ ok }) => ok), both[0].output);
          });
          assertEquals(await stateOf(repo), "building");
          // An approval holds for its version, also after a person stepped in.
          await repo.run(ITEM, "acme_stalled", { state: "building" });
          for (const move of ["resume", "planned", "approve", "ship"]) {
            await repo.run(ITEM, `acme_${move}`);
          }
          assertEquals(await stateOf(repo), "done");
          const { state, unchecked, clients, approvals } = await asked(repo);
          assertEquals([state, unchecked, clients], [
            ...["approved", false],
            ["direct:token"],
          ]);
          const { owner } = approvals as { owner: { approvedBy: string[] } };
          assertEquals(owner.approvedBy.toSorted(), ["ann", "bob"]);
        },
        APPROVALS,
        shared,
      )));
}

Deno.test("only a person who started this very run through serve can answer", () =>
  waiting(async (repo, subject) => {
    const args = { subject, approval: "owner", answer: "approved" };
    await repo.refused(LEDGER, "answer", args, "swamp serve has not checked");
    await repo.workflow(
      "outer",
      `jobs:
  - name: outer
    steps:
      - name: answer
        task: { type: workflow, workflowIdOrName: acme-answer, inputs: { item: ${ITEM}, subject: "${subject}", approval: owner, answer: approved } }
`,
    );
    await repo.workflow(
      "gated",
      `jobs:
  - name: gated
    steps:
      - name: gate
        task: { type: manual_approval, prompt: go }
      - name: answer
        dependsOn: [{ step: gate, condition: { type: succeeded } }]
        task: { type: behavior, behavior: ${LEDGER}, methodName: answer, inputs: { subject: "${subject}", approval: owner, answer: approved } }
`,
    );
    await repo.create("@demo/caller", "caller");
    await repo.must(
      ...["access", "grant", "create", "--subject", "user:ann"],
      ...["--allow", "run,approve", "--on", "workflow:*"],
    );
    await repo.serve({ ...ALL, ann: "*" }, async (as, run) => {
      const no = ({ ok, output }: Result, why: string) => {
        assertEquals(ok, false, output);
        assertStringIncludes(output, why);
      };
      no(await run("eve", ...answer(subject)), "eve may not answer");
      no(
        await run("ann", "workflow", "run", "outer"),
        "swamp serve has not checked",
      );
      no(await as("ann", "caller", "call", { subject }), "called this");
      await run("ann", "workflow", "run", "gated");
      await run("ann", "workflow", "approve", "gated", "gate");
      no(
        await run("ann", "workflow", "resume", "gated"),
        "swamp serve has not checked",
      );
      no(await run("ann", ...answer("plan:acme-1@v0#1")), "Nobody asked for");
    });
    const { state, approvals } = await asked(repo);
    assertEquals(state, "waiting");
    assertEquals(
      (approvals as { owner: { approvedBy: string[] } }).owner.approvedBy,
      [],
    );
    assertEquals(await stateOf(repo), "approving");
  }));

const ONE = {
  ...APPROVALS,
  approvals: { plan: { owner: { from: ["ann", "bob"] } } },
};
const DRIVE = [
  ...["workflow", "run", "@swamp/factory/drive"],
  ...["--input", `item=${ITEM}`, "--input", "next=acme_next"],
  // Its next stage is not part of this test.
  ...["--input", "stages=1"],
];

Deno.test("an answer whose run was killed before the move is finished by the same answer, or by the stage", () =>
  waiting(async (repo, v1) => {
    // Nobody answered yet: the stage looks, as often as you like, and waits.
    for (let pass = 0; pass < 4; pass++) await repo.must(...DRIVE);
    assertEquals(await stateOf(repo), "approving");
    const says = (subject: string, answer: string) => ({
      ...{ subject, approval: "owner", answer },
    });
    await repo.serve(ALL, async (as, run) => {
      const { ok, output } = await as(
        ...["ann", LEDGER, "answer"] as const,
        says(v1, "rejected"),
      );
      assert(ok, output);
      assertEquals(await stateOf(repo), "approving");
      const again = await run("ann", ...answer(v1, "rejected"));
      assert(again.ok, again.output);
    });
    assertEquals(await stateOf(repo), "planning");

    const v2 = await planned(repo, "v2");
    await approvedBeside(repo, v2);
    assertEquals(await stateOf(repo), "approving");
    await repo.must(...DRIVE);
    assertEquals(await stateOf(repo), "building");
    const view = await shown(repo);
    assertEquals(view.map(({ entries }) => entries.length), [1, 1]);
  }, ONE));

Deno.test("an answer that comes before the item waits counts, and a rejected version never waits", () =>
  waiting(async (repo, v1) => {
    // As between `tell` and `move`: people are asked, and the item is not there.
    await repo.run(ITEM, "acme_replan");
    await repo.serve(ALL, async (_, run) => {
      const { ok, output } = await run("ann", ...answer(v1));
      assert(ok, output);
    });
    assertEquals(await stateOf(repo), "planning");
    await repo.run(ITEM, "acme_planned");
    await repo.must(...DRIVE);
    assertEquals(await stateOf(repo), "building");

    await repo.run(ITEM, "acme_stalled");
    await repo.run(ITEM, "acme_resume");
    const v2 = await planned(repo, "v2");
    await repo.run(ITEM, "acme_replan");
    await repo.serve({ amy: LEDGER }, async (as) => {
      const { ok, output } = await as("amy", LEDGER, "answer", {
        ...{ subject: v2, approval: "owner", answer: "rejected" },
      });
      assert(ok, output);
    });
    const { ok, output } = await repo.swamp(
      ...["behavior", "run", ITEM, "acme_planned"],
    );
    assertEquals(ok, false);
    assertStringIncludes(output, "approvals that were asked for");
    assertEquals(await stateOf(repo), "planning");
  }, ONE));

/** Ann, as another principal, runs the method alone, so nothing moves the item. */
async function approvedBeside(repo: Repo, subject: string): Promise<void> {
  await repo.serve({ amy: LEDGER }, async (as) => {
    const { ok, output } = await as("amy", LEDGER, "answer", {
      ...{ subject, approval: "owner", answer: "approved" },
    });
    assert(ok, output);
  });
}

async function shown(repo: Repo) {
  await repo.run(LEDGER, "show");
  return (await repo.data(LEDGER, "view-main")).subjects as {
    entries: unknown[];
  }[];
}

const THROUGH_APP = {
  people: { ann: [`user:${PERSON}`], bob: ["user:bob"] },
  approvals: {
    plan: { owner: { from: ["ann", "bob"], need: 2, apps: { [APP]: 1 } } },
  },
};

Deno.test("an app that a person linked counts once, cannot change the settings, and somebody else signs in", () =>
  waiting(async (repo, subject) => {
    const settings = JSON.stringify({
      ...THROUGH_APP,
      approvals: { plan: { owner: { from: ["ann"], apps: { [APP]: 1 } } } },
    });
    const only = (task: string) =>
      `jobs:
  - name: only
    steps:
      - name: only
        task: ${task}
`;
    await repo.workflow(
      "repin",
      only(
        `{ type: behavior, behavior: ${LEDGER}, methodName: repin, inputs: { settings: ${settings} } }`,
      ),
    );
    await repo.workflow(
      "nested",
      only("{ type: workflow, workflowIdOrName: repin }"),
    );
    const before = await repo.data(LEDGER, "settings-main");
    const workflows = ["acme-answer", "repin", "nested"];
    await withLinkedApp(repo, workflows, "bob", async (byApp, direct) => {
      for (
        const [workflow, why] of [
          ["repin", "cannot give a ledger its settings"],
          ["nested", "only a person can change the settings"],
        ]
      ) {
        const { status, said } = await byApp(workflow);
        assertEquals(status, "failed", said);
        assertStringIncludes(said, why);
      }
      assertEquals(await repo.data(LEDGER, "settings-main"), before);

      const { status, said } = await byApp("acme-answer", {
        ...{ item: ITEM, subject, approval: "owner", answer: "approved" },
      });
      assertEquals(status, "succeeded", said);
      const { state, approvals } = await asked(repo);
      assertEquals(state, "waiting");
      assertEquals(
        (approvals as { owner: { approvedBy: string[] } }).owner.approvedBy,
        ["ann"],
      );
      assertEquals(await stateOf(repo), "approving");

      const { ok, output } = await direct(...answer(subject));
      assert(ok, output);
    });
    const { state, viaApps, clients } = await asked(repo);
    assertEquals([state, viaApps], ["approved", { [APP]: 1 }]);
    assertEquals(
      (clients as string[]).toSorted(),
      ["direct:token", `integration:${APP}`],
    );
    assertEquals(await stateOf(repo), "building");
  }, THROUGH_APP));

Deno.test("what an app reads as the person says which version waits and which approvals there are, and nothing else", () =>
  waiting(async (repo, first) => {
    await repo.create("@swamp/factory/item", "acme-2");
    await repo.run("acme-2", "open", { title: "Another one" });
    await withLinkedApp(
      repo,
      ["acme-answer"],
      "bob",
      async (byApp, _, read) => {
        const requests = await read(LEDGER, "requests-main");
        const newest = () => requests.attributes?.kinds?.plan.at(-1);
        assertEquals(newest()?.subject, first, requests.said);
        assertEquals([newest()?.itemId !== "", newest()?.answers], [true, []]);
        const settings = await read(LEDGER, "settings-main");
        assertEquals(
          Object.keys(settings.attributes?.settings?.approvals.plan ?? {}),
          ["owner"],
          settings.said,
        );
        for (
          const [behavior, data] of [
            [ITEM, "note-approval-plan"],
            [`${ITEM}-findings`, "settings-main"],
            ["acme-2", "_lifecycle"],
          ]
        ) {
          await repo.data(behavior, data);
          const { said, attributes } = await read(behavior, data);
          assertEquals(attributes, undefined, said);
          assertStringIncludes(said, "Access denied");
        }
        const { status, said } = await byApp("acme-answer", {
          ...{ item: ITEM, subject: newest()?.subject, approval: "owner" },
          answer: "approved",
        });
        assertEquals(status, "succeeded", said);
      },
    );
  }, THROUGH_APP));

const HERE = fromFileUrl(new URL("../ledgers/item", import.meta.url));

Deno.test("an item from before the ledger refuses its note, and says what to do", async () =>
  Repo.with(async (repo) => {
    const older = join(repo.dir, "older-item");
    await repo.sh(`cp -R '${HERE}' older-item`);
    const file = join(older, "extensions/models/item.ts");
    const text = await Deno.readTextFile(file);
    const line = '  "@swamp/factory/approval",\n';
    assert(text.includes(line));
    await Deno.writeTextFile(file, text.replace(line, ""));
    await repo.must("extension", "source", "rm", HERE);
    await repo.must("extension", "source", "add", older);
    await repo.create("@swamp/factory/item", ITEM);
    await repo.create("@swamp/factory/approval", LEDGER, APPROVALS);
    await repo.run(ITEM, "open", { title: "Fix it" });
    const subject = await repo.advance(ITEM, "plan", "v1");
    await repo.refused(LEDGER, "ask", { subject }, "note_source_refused");
  }, await filesInReadme()));
