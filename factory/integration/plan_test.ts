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
import { join, relative } from "@std/path";
import {
  gitIn,
  newRepository,
} from "../_shared/testing/checker_conformance.ts";
import { assertProcessConformance } from "../_shared/testing/process_conformance.ts";
import { filesInReadme, filesOf, Repo } from "./harness.ts";
import { FAIL, LENS, PASS } from "./reference/set_up.ts";

const ITEM = "acme-42";
const PLAN = `${ITEM}-plan`;
/** From the folder the work is in, which it is outside of. */
const FILE = `plans/${ITEM}.md`;
const PAGE = { id: "page", text: "Add the page and its test" };
const ROLLBACK = { id: "rollback", text: "Turn off the login flag" };

/** An item in the README's process, with a lens for its plan and its work. */
async function onPlanProcess(
  test: (
    repo: Repo,
    tools: {
      work: string;
      write(body: string): Promise<void>;
      /** Has the lens answer this about the current version. */
      review(kind: "plan" | "commit", answer: unknown): Promise<string>;
      moves(method: string): Promise<string>;
      shut(method: string, message: string): Promise<void>;
    },
  ) => Promise<void>,
  { approval, conformance = {} }: {
    approval?: "none";
    /** Other settings for the lens that compares the work with the plan. */
    conformance?: Record<string, unknown>;
  } = {},
): Promise<void> {
  const files = await filesInReadme("ledgers/plan/README.md");
  assertEquals(Object.keys(files), ["acme_process.ts", "acme_stages.ts"]);
  await Repo.with(async (repo) => {
    const work = join(repo.dir, "work", ITEM);
    await Deno.mkdir(work, { recursive: true });
    await Deno.mkdir(join(repo.dir, "plans"));
    await newRepository(work);
    const answers = join(repo.dir, "answer.json");
    await repo.create("@swamp/factory/item", ITEM);
    await repo.run(ITEM, "open", { title: "Add a login page" });
    const names = { plan: "review", commit: "conformance" };
    const lens = (name: string) => [{ name, type: LENS, checker: name }];
    for (
      const [ledger, settings] of [
        ["plan", {
          requiredSteps: ["rollback"],
          file: FILE,
          ...(approval ? { approval } : {}),
        }],
        ["findings", {
          requiredVerifiers: {
            plan: lens(names.plan),
            commit: lens(names.commit),
          },
          acceptWhen: 'actor.kind == "person"',
        }],
        ["evidence", {
          requiredEvidence: {
            plan: [],
            commit: [{ ...lens(names.commit)[0], kind: "check_run" }],
          },
        }],
      ] as const
    ) {
      await repo.create(`@swamp/factory/${ledger}`, `${ITEM}-${ledger}`);
      await repo.run(`${ITEM}-${ledger}`, "open", { settings });
    }
    for (const name of Object.values(names)) {
      await repo.runType(LENS, "open", `${ITEM}-${name}`, {
        verifier: name,
        runner: { type: "@demo/runner", settings: { answers } },
        model: "model-a",
        prompt: "Is it good?",
        expectedFiles: { plan: `../../${FILE}` },
        workingDir: work,
        ...(name === names.commit ? conformance : {}),
      });
    }
    await test(repo, {
      work,
      write: (body) =>
        repo.run(PLAN, "write", { body, steps: [PAGE, ROLLBACK] }),
      review: async (kind, answer) => {
        await Deno.writeTextFile(answers, JSON.stringify(answer));
        const { ok, output } = await repo.verify(ITEM, kind, [
          `${ITEM}-${names[kind]}`,
        ]);
        assert(ok, output);
        const { verifiers } = await repo.summary(ITEM, "findings", kind);
        return (verifiers as Record<string, string>)[names[kind]];
      },
      moves: async (method) => {
        await repo.run(ITEM, method);
        await repo.run(ITEM, "show");
        return String((await repo.data(ITEM, "view-main")).state);
      },
      shut: (method, message) => repo.refused(ITEM, method, {}, message),
    });
  }, { ...files, ...(await filesOf("reference", "fake_runner.ts")) });
}

/** The document of the plan the ledger wrote last. */
async function documentOf(repo: Repo): Promise<string> {
  await repo.run(PLAN, "show");
  const { subjects } = await repo.data(PLAN, "view-main") as {
    subjects: { entries: { document: string }[] }[];
  };
  return subjects.at(-1)!.entries[0].document;
}

const UNCLEAN = "The plan needs clean reviews";
const NOT_CONFORMED = "The work needs clean checks";
const FOREIGN = "holds a file this ledger didn't write";

Deno.test("a plan is reviewed, sent back, revised, approved and followed", async () => {
  await onPlanProcess(async (repo, { work, write, review, moves, shut }) => {
    const { extension, workingStates } = await import(
      `file://${join(repo.dir, "extensions/models/acme_process.ts")}`
    );
    assertProcessConformance(
      { lifecycle: extension.lifecycle, workingStates },
      "acme",
    );

    await shut("acme_submit", "The plan is not written");
    await repo.refused(
      PLAN,
      "write",
      { body: "Add a login page", steps: [PAGE] },
      '"rollback"',
    );
    await shut("acme_submit", "The plan is not written");
    await write("Add a login page");
    assertEquals(await moves("acme_submit"), "in_review");
    await shut("acme_approve", UNCLEAN);
    assertEquals(await review("plan", FAIL), "fail");
    await shut("acme_approve", UNCLEAN);
    assertEquals(await moves("acme_send_back"), "draft");

    // What the lens read is what the subject names.
    await write("Add a login page, behind a flag");
    const { subject } = await repo.data(ITEM, "subject-plan");
    const text = await Deno.readFile(join(repo.dir, FILE));
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", text));
    const hex = [...hash].map((b) => b.toString(16).padStart(2, "0")).join("");
    assertEquals(subject, `plan:${ITEM}@sha256:${hex}#2`);
    assertEquals((await repo.summary(ITEM, "plan", "plan")).version, 2);
    await moves("acme_submit");
    await shut("acme_approve", UNCLEAN);
    assertEquals(await review("plan", PASS), "pass");
    // Tried again, the same plan keeps its review and its date.
    const { judgedAt } = await repo.data(ITEM, "note-plan-plan");
    await write("Add a login page, behind a flag");
    await shut("acme_approve_unattended", "or a person to approve it");
    assertEquals(await moves("acme_approve"), "approved");
    // Also after it was approved, where another plan would shut the last gate.
    await write("Add a login page, behind a flag");
    assertEquals(
      (await repo.data(ITEM, "note-plan-plan")).judgedAt,
      judgedAt,
    );

    await Deno.writeTextFile(join(work, "page.txt"), "a page\n");
    await gitIn(work, "add", "page.txt");
    await gitIn(work, "commit", "--quiet", "--no-gpg-sign", "-m", "page");
    const commit = await repo.advance(
      ITEM,
      "commit",
      await gitIn(work, "rev-parse", "HEAD"),
    );
    await shut("acme_finish", NOT_CONFORMED);
    assertEquals(await review("commit", FAIL), "fail");
    await shut("acme_finish", NOT_CONFORMED);

    // The deviation is justified by a person, as any finding is.
    await repo.run(`${ITEM}-findings`, "show");
    const { subjects } = await repo.data(`${ITEM}-findings`, "view-main") as {
      subjects: {
        subject: string;
        entries: { findings: { id: string }[] }[];
      }[];
    };
    const judged = subjects.find((s) => s.subject === commit)!;
    await repo.run(`${ITEM}-findings`, "dispose", {
      subject: commit,
      verifier: "conformance",
      finding: judged.entries[0].findings[0].id,
      disposition: "accepted",
      reason: "The flag service does it",
    });
    assertEquals(await moves("acme_finish"), "done");
  });
});

Deno.test("a plan that changes after it was approved is reviewed again", async () => {
  await onPlanProcess(async (repo, { work, write, review, moves, shut }) => {
    await write("Add a login page");
    await moves("acme_submit");
    await review("plan", PASS);
    assertEquals(await moves("acme_approve_unattended"), "approved");
    await repo.advance(ITEM, "commit", await gitIn(work, "rev-parse", "HEAD"));
    assertEquals(await review("commit", PASS), "pass");

    await write("Add a login page, and drop the old one");
    await shut("acme_finish", NOT_CONFORMED);
    // A clean review is not enough, since nobody approved this one.
    assertEquals(await review("plan", PASS), "pass");
    await shut("acme_finish", NOT_CONFORMED);
    assertEquals(await moves("acme_replan"), "draft");
    await moves("acme_submit");
    assertEquals(await moves("acme_approve_unattended"), "approved");
    // The work was compared with the last plan, and not yet with this one. A
    // check that ends now may have started before, so it does not count either.
    await shut("acme_finish", NOT_CONFORMED);
    assertEquals(await review("commit", PASS), "pass");
    await shut("acme_finish", NOT_CONFORMED);
    await repo.run(ITEM, "advance", {
      kind: "commit",
      digest: await gitIn(work, "rev-parse", "HEAD"),
      newRound: true,
    });
    await shut("acme_finish", NOT_CONFORMED);
    assertEquals(await review("commit", PASS), "pass");
    assertEquals(await moves("acme_finish"), "done");
  }, { approval: "none" });
});

Deno.test("a plan sent back too often is rejected", async () => {
  await onPlanProcess(async (_repo, { write, moves }) => {
    const states: string[] = [];
    for (const attempt of [1, 2, 3]) {
      await write(`Attempt ${attempt}`);
      await moves("acme_submit");
      states.push(await moves("acme_send_back"));
    }
    assertEquals(states, ["draft", "draft", "rejected"]);
  });
});

Deno.test("a plan is written only where open says, in the repository", async () => {
  const outside = await Deno.makeTempDir();
  const type = "@swamp/factory/plan";
  const plan = { body: "Add a login page", steps: [PAGE] };
  try {
    await Repo.with(async (repo) => {
      await repo.create("@swamp/factory/item", ITEM);
      await repo.run(ITEM, "open", { title: "Add a login page" });
      await repo.create(type, PLAN);
      await Deno.mkdir(join(repo.dir, "work"));
      await Deno.symlink(outside, join(repo.dir, "work/out"));
      const up = relative(await Deno.realPath(repo.dir), outside);

      // Whoever writes first brings a file of their own.
      for (const file of ["work/plan.md", `${up}/plan.md`, `${outside}/p.md`]) {
        const { ok, output } = await repo.tryType(type, "write", PLAN, {
          requiredSteps: [],
          file,
          ...plan,
        });
        assertEquals(ok, false, `${file} was written`);
        assert(
          output.includes(
            file === "work/plan.md" ? "Open the ledger first" : "file",
          ),
          output,
        );
      }
      for (
        const file of [
          `${outside}/plan.md`,
          `${up}/plan.md`,
          "work/../../plan.md",
          "C:/plan.md",
          ".swamp/plan.md",
          ".git/hooks/pre-commit",
          "work/.GIT/plan.md",
          "extensions/models/plan.ts",
          "workflows/plan.yaml",
        ]
      ) {
        await repo.refused(
          PLAN,
          "open",
          { settings: { requiredSteps: [], file } },
          "a .md file inside the swamp repository",
        );
      }
      await repo.refused(
        PLAN,
        "open",
        { settings: { requiredSteps: [], file: "work/out/plan.md" } },
        "leads out of the swamp",
      );

      // Only a plan this ledger wrote is ever replaced or removed.
      const textOf = (name: string) =>
        Deno.readTextFile(join(repo.dir, "work", name));
      const old = (name: string) =>
        Deno.writeTextFile(join(repo.dir, "work", name), "An old plan");
      const inWork = () =>
        [...Deno.readDirSync(join(repo.dir, "work"))].map((f) => f.name).sort();
      const readme = join(repo.dir, "README.md");
      await Deno.writeTextFile(readme, "Read me");
      await repo.refused(
        PLAN,
        "open",
        { settings: { requiredSteps: [], file: "README.md" } },
        FOREIGN,
      );
      assertEquals(await Deno.readTextFile(readme), "Read me");
      await repo.run(PLAN, "open", {
        settings: { requiredSteps: [], file: "work/draft.md" },
      });
      await old("draft.md");
      await repo.refused(PLAN, "write", plan, FOREIGN);
      assertEquals(await textOf("draft.md"), "An old plan");
      await Deno.remove(join(repo.dir, "work/draft.md"));
      await repo.run(PLAN, "write", plan);
      await repo.repin(PLAN, { file: "work/next.md" });
      assertEquals(inWork(), ["next.md", "out"]);
      // Somebody has replaced it since, so it stays where it is.
      await old("next.md");
      await repo.refused(PLAN, "repin", {
        settings: { requiredSteps: [], file: "README.md" },
      }, FOREIGN);
      await repo.repin(PLAN, { file: "work/plan.md" });
      assertEquals(await textOf("next.md"), "An old plan");
      assertEquals((await repo.data(PLAN, "moved-main")).left, "work/next.md");
      assertEquals(await Deno.readTextFile(readme), "Read me");
      assertEquals(
        await Deno.readTextFile(join(repo.dir, "work/plan.md")),
        await documentOf(repo),
      );

      assertEquals([...Deno.readDirSync(outside)], []);
      assertEquals(inWork(), ["next.md", "out", "plan.md"]);
    }, await filesInReadme("ledgers/plan/README.md"));
  } finally {
    await Deno.remove(outside, { recursive: true });
  }
});

for (const guarded of [false, true]) {
  const what = guarded
    ? "expectedFiles stops a worker that edits its plan"
    : "without expectedFiles a worker that edits its plan passes";
  Deno.test(`tampering: ${what}`, async () => {
    // A stand-in that really compares: each step needs its file in the commit.
    const plan = `../../${FILE}`;
    await onPlanProcess(async (repo, { work, write, review, moves, shut }) => {
      await write("Add a login page");
      await moves("acme_submit");
      assertEquals(await review("plan", PASS), "pass");
      assertEquals(await moves("acme_approve"), "approved");

      // The worker skips the rollback, and takes it out of the plan.
      const file = join(repo.dir, FILE);
      const approved = await Deno.readTextFile(file);
      await Deno.writeTextFile(file, approved.replace(/^2\. .*\n/m, ""));
      await Deno.writeTextFile(join(work, "page.txt"), "a page\n");
      await gitIn(work, "add", ".");
      await gitIn(work, "commit", "--quiet", "--no-gpg-sign", "-m", "page");
      await repo.advance(
        ITEM,
        "commit",
        await gitIn(work, "rev-parse", "HEAD"),
      );

      if (!guarded) {
        assertEquals(await review("commit", null), "pass");
        assertEquals(await moves("acme_finish"), "done");
        return;
      }
      assertEquals(await review("commit", null), "error");
      const { missing } = await repo.summary(ITEM, "evidence", "commit");
      assertEquals((missing as unknown[]).length, 1);
      await shut("acme_finish", NOT_CONFORMED);
      // Nothing puts it right behind a person's back.
      await repo.refused(PLAN, "export", {}, "that somebody changed");
      await Deno.remove(file);
      assertEquals(await review("commit", null), "error");
      await repo.run(PLAN, "export");
      assertEquals(await Deno.readTextFile(file), approved);
      assertEquals(await review("commit", null), "fail");
      await shut("acme_finish", NOT_CONFORMED);
    }, {
      conformance: {
        runner: { type: "@demo/runner", settings: { plan } },
        ...(guarded ? {} : { expectedFiles: {}, files: [plan] }),
      },
    });
  });
}

Deno.test("the README's part of a stage opens the lens and checks the work", async () => {
  await onPlanProcess(async (repo, { work, write }) => {
    const readme = await Deno.readTextFile(
      new URL("../ledgers/plan/README.md", import.meta.url),
    );
    const part = readme.match(
      /^```yaml\n(- name: open-conformance\n[\s\S]*?)^```$/m,
    )
      ?.[1];
    assert(part, "the README has no part of a stage");
    // The live agent is all that is swapped.
    const steps = part.replace(
      /runner:\n.*$/m,
      `runner: { type: "@demo/runner", settings: { plan: "../../${FILE}" } }`,
    );
    assert(steps !== part);
    await repo.must("behavior", "delete", `${ITEM}-conformance`, "--force");
    await repo.workflow(
      "conform",
      `inputs:
  properties: { item: { type: string } }
  required: [item]
jobs:
  - name: conform
    steps:
${steps.replaceAll(/^(?=.)/gm, "      ")}`,
    );
    await write("Add a login page");
    for (const step of ["page", "rollback"]) {
      await Deno.writeTextFile(join(work, `${step}.txt`), "done\n");
      await gitIn(work, "add", ".");
      await gitIn(work, "commit", "--quiet", "--no-gpg-sign", "-m", step);
      await repo.advance(
        ITEM,
        "commit",
        await gitIn(work, "rev-parse", "HEAD"),
      );
      await repo.must("workflow", "run", "conform", "--input", `item=${ITEM}`);
      assertEquals(
        (await repo.summary(ITEM, "findings", "commit")).verifiers,
        { conformance: step === "page" ? "fail" : "pass" },
      );
    }
  });
});

Deno.test("a write that is killed never blocks another plan", async () => {
  await Repo.with(async (repo) => {
    await repo.create("@swamp/factory/item", ITEM);
    await repo.run(ITEM, "open", { title: "Add a login page" });
    await Deno.mkdir(join(repo.dir, "plans"));
    await repo.create("@swamp/factory/plan", PLAN);
    await repo.run(PLAN, "open", {
      settings: { requiredSteps: [], file: FILE },
    });
    const file = join(repo.dir, FILE);
    const text = () => Deno.readTextFile(file).catch(() => "");
    const steps = JSON.stringify([PAGE]);
    for (const attempt of [1, 2, 3]) {
      const killed = repo.start(
        ...["behavior", "run", PLAN, "write", "--input"],
        ...[`body=Killed ${attempt}`, "--input", `steps:json=${steps}`],
      );
      // As soon as the plan is there, when its record may still be lost.
      let ended = false;
      killed.status.then(() => ended = true);
      while (!ended && !(await text()).includes(`Killed ${attempt}`)) {
        await new Promise((resolve) => setTimeout(resolve, 1));
      }
      if (!ended) killed.kill("SIGKILL");
      await killed.status;
      assert((await text()).includes(`Killed ${attempt}`));
      const stale = `.${PLAN}.${crypto.randomUUID()}.tmp`;
      await Deno.writeTextFile(join(repo.dir, "plans", stale), "half a pl");

      await repo.run(PLAN, "write", {
        body: `Another ${attempt}`,
        steps: [PAGE],
      });
      assertEquals(await text(), await documentOf(repo));
      assert((await text()).includes(`Another ${attempt}`));
      assertEquals(
        [...Deno.readDirSync(join(repo.dir, "plans"))].map((f) => f.name),
        [`${ITEM}.md`],
      );
      assertEquals(
        (await repo.data(ITEM, "note-plan-plan")).subject,
        (await repo.data(ITEM, "subject-plan")).subject,
      );
    }

    // Another item's ledger that names the same file.
    const kept = await text();
    await repo.create("@swamp/factory/plan", "acme-43-plan");
    await repo.refused(
      "acme-43-plan",
      "open",
      { settings: { requiredSteps: [], file: FILE } },
      `holds a plan of "${PLAN}"`,
    );
    assertEquals(await text(), kept);
  }, await filesInReadme("ledgers/plan/README.md"));
});
