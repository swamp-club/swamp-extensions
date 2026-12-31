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

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { fromFileUrl, join } from "@std/path";
import {
  assertNextConformance,
  assertProcessConformance,
} from "../_shared/testing/process_conformance.ts";
import {
  approve,
  datastores,
  DRIVE,
  files,
  ITEM,
  nameOf,
  onItsOwn,
  openApproval,
  stage,
  withoutServer,
  WORK,
} from "./drive/set_up.ts";
import { HEAL } from "./drive/heal.ts";
import { filesInReadme, Repo, type Shared, until } from "./harness.ts";

const LEDGER = `${ITEM}-attestation`;
const LEDGERS = new URL("../ledgers/", import.meta.url);
const README = await Deno.readTextFile(
  new URL("attestation/README.md", LEDGERS),
);

/** The factory README's files with every change that this ledger's shows. */
async function attestedFiles(): Promise<Record<string, string>> {
  const own = { ...await files(), ...await filesInReadme() };
  const diffs = [...README.matchAll(/^```diff\n([\s\S]*?)^```$/gm)];
  assertEquals(diffs.length, 6);
  for (const [, diff] of diffs) {
    const side = (sign: string) =>
      diff.split("\n").filter((line) => line && !line.startsWith(sign))
        .map((line) => `${line.slice(1)}\n`).join("");
    const [before, after] = [side("+"), side("-")];
    const name = Object.keys(own).filter((name) => own[name].includes(before));
    assertEquals(
      [name.length, own[name[0]]?.split(before).length],
      [1, 2],
      diff,
    );
    own[name[0]] = own[name[0]].replace(before, () => after);
  }
  return withoutServer(own);
}

const state = async (repo: Repo) => (await repo.data(ITEM, "_lifecycle")).state;
const attested = (repo: Repo) => repo.summary(ITEM, "attestation", "commit");

interface Entry {
  document?: string;
  digest?: string;
  missing: string[];
}
async function entries(repo: Repo): Promise<Entry[]> {
  await repo.run(LEDGER, "show");
  const { subjects } = await repo.data(LEDGER, "view-main") as {
    subjects: { entries: Entry[] }[];
  };
  return subjects.flatMap(({ entries }) => entries);
}
async function check(repo: Repo, subject: string) {
  await repo.run(LEDGER, "check", { subject });
  return await repo.data(LEDGER, "view-check");
}

/** The lease README's stage, with the two steps that this README shows. */
async function attesting(): Promise<string> {
  const steps = README.match(/^```yaml\n(- name: rules\n[\s\S]*?)^```$/m)?.[1];
  assert(steps, "the README has no steps");
  const [, rules, work] = steps.match(
    /^(- name: rules\n[\s\S]*?)(- name: work[\s\S]*)$/,
  )!;
  const whole = await stage("attesting", "acme_ship");
  const from = whole.indexOf("      - name: work\n");
  const task = whole.slice(from).match(WORK);
  assert(from > 0 && task?.index);
  return whole.slice(0, from) +
    (rules + work).replaceAll(/^(?=.)/gm, "      ") +
    whole.slice(from + task.index + task[0].length);
}

const verdict = (repo: Repo, subject: string) =>
  repo.run(`${ITEM}-findings`, "record", {
    ...{ subject, verifier: "security", verdict: "pass", findings: [] },
  });

/** An item with a clean plan, as far as its commit is built. */
async function built(repo: Repo, settings?: Record<string, unknown>) {
  await repo.workflow("acme-planning", await stage("planning", "acme_planned"));
  await repo.workflow("acme-building", await stage("building", "acme_built"));
  await repo.workflow("acme-attesting", await attesting());
  await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Fix" });
  await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
  await repo.run(`${ITEM}-findings`, "open", {
    settings: {
      requiredVerifiers: { plan: ["security"], commit: ["security"] },
    },
  });
  await openApproval(repo);
  const plan = await repo.advance(ITEM, "plan", "v1");
  await verdict(repo, plan);
  await approve(repo, plan);
  await repo.must(...DRIVE, "--input", "stages=2");
  assertEquals(await state(repo), "building");
  await repo.create("@swamp/factory/attestation", LEDGER);
  const given = README.match(/are `(\{"requires"[^`]*\})`/)?.[1];
  assert(given, "the README has no settings");
  await repo.run(LEDGER, "open", { settings: settings ?? JSON.parse(given) });
  return await repo.advance(ITEM, "commit", "4b1d0a");
}

Deno.test("the README's Start works as written, and a reader can check the file", async () => {
  const start = (ledger: string, text: string) => {
    const code = text.match(/^## Start$[\s\S]*?^```sh\n([\s\S]*?)^```$/m)?.[1];
    assert(code, `the ${ledger} README has no Start`);
    return code.replaceAll(/^swamp extension pull .*\n/gm, "");
  };
  await Repo.with(async (repo) => {
    for (const ledger of ["item", "evidence"]) {
      await repo.sh(
        start(
          ledger,
          await Deno.readTextFile(new URL(`${ledger}/README.md`, LEDGERS)),
        ),
      );
    }
    await repo.sh(start("attestation", README));
    const hand = README.match(/^```sh\n(swamp data get [\s\S]*?)^```$/m)?.[1];
    assert(hand, "the README does not hand the document on");
    await repo.sh(`{ ${hand} } > sum.txt`);
    const { digest, complete } = await repo.summary(
      ...["acme-42", "attestation", "commit"] as const,
    );
    assertEquals(complete, true);
    const sum = await Deno.readTextFile(join(repo.dir, "sum.txt"));
    assertEquals(sum.split(" ")[0], digest);
    const handed = JSON.parse(
      await Deno.readTextFile(join(repo.dir, "attestation.json")),
    );
    assertEquals(handed.process, null);
    assertEquals(handed.covers[0].entries[0].name, "7");
  }, {});
});

Deno.test("the README's stage takes an item from open to done with drive", async () => {
  await Repo.with(async (repo) => {
    const own = (name: string) =>
      import(`file://${join(repo.dir, "extensions/models", name)}`);
    const { extension, workingStates, nonWorkingStages } = await own(
      "acme_process.ts",
    );
    const { lifecycle } = extension;
    assertProcessConformance({
      ...{ lifecycle, workingStates, nonWorkingStages },
      uncheckedApprovals: true,
    }, "acme");
    const { extension: { methods } } = await own("acme_next.ts");
    await assertNextConformance(extension, methods[0].acme_next);

    const subject = await built(repo);
    await repo.must(...DRIVE);
    assertEquals(await state(repo), "done");
    const [{ document, digest }, ...others] = await entries(repo);
    assertEquals(others, []);
    assertEquals((await attested(repo)).digest, digest);
    const { process, covers, leftOut } = JSON.parse(document!);
    await repo.run(ITEM, "acme_rules");
    assertEquals(process.digest, (await repo.data(ITEM, "view-rules")).digest);
    assertEquals(process.digest.length, 64);
    assertEquals(covers.map((c: { note: string }) => c.note), [
      "findings-plan",
    ]);
    assert(!leftOut.includes("findings-plan"));
    assertEquals((await check(repo, subject)).matches, true);
  }, await attestedFiles());
});

Deno.test("what is missing sends the item to a person, who can attest again", async () => {
  await Repo.with(async (repo) => {
    const subject = await built(repo, {
      requires: { commit: ["findings-plan", "findings-commit"] },
    });
    await repo.swamp(...DRIVE);
    assertEquals(await state(repo), "needs_attention");
    assertEquals(await attested(repo), {
      ...{ complete: false, missing: ["findings-commit (missing)"] },
      ...{ digest: null, at: null, subjects: {} },
    });
    await verdict(repo, subject);
    await repo.run(ITEM, "acme_attest_again");
    await repo.must(...DRIVE);
    assertEquals(await state(repo), "done");
  }, await attestedFiles());
});

Deno.test("a check that fails after the document was written still stops the item", async () => {
  await Repo.with(async (repo) => {
    const subject = await built(repo);
    await repo.must(...DRIVE, "--input", "stages=1");
    assertEquals(await state(repo), "attesting");
    await repo.run(LEDGER, "assemble", { subject });
    await repo.run(`${ITEM}-findings`, "record", {
      subject: (await repo.data(ITEM, "subject-plan")).subject,
      ...{ verifier: "security", verdict: "fail" },
      findings: [{ severity: "critical", title: "It leaks" }],
    });
    assertEquals((await attested(repo)).complete, true);
    assertEquals((await check(repo, subject)).changed, ["findings-plan"]);
    await repo.refused(
      ITEM,
      "acme_ship",
      {},
      "It needs a clean, approved plan",
    );
    await repo.advance(ITEM, "commit", "77aa01");
    assertEquals(
      (await repo.data(ITEM, "note-attestation-commit")).current,
      false,
    );
  }, await attestedFiles());
});

Deno.test("a new plan after the document was written stops the item, also a clean one", async () => {
  await Repo.with(async (repo) => {
    const subject = await built(repo);
    await repo.must(...DRIVE, "--input", "stages=1");
    assertEquals(await state(repo), "attesting");
    await repo.run(LEDGER, "assemble", { subject });
    assertEquals((await attested(repo)).complete, true);
    const plan = await repo.advance(ITEM, "plan", "v2");
    await verdict(repo, plan);
    await approve(repo, plan);
    const refusal =
      "It needs a clean, approved plan and a complete attestation.";
    await repo.refused(ITEM, "acme_ship", {}, refusal);
    await repo.run(LEDGER, "summary", { subject });
    assertEquals((await attested(repo)).missing, [
      "findings-plan (another version)",
    ]);
    await repo.refused(ITEM, "acme_ship", {}, refusal);
    await repo.must(...DRIVE);
    assertEquals(await state(repo), "done");
    const [{ document }] = await entries(repo);
    assertEquals(JSON.parse(document!).covers[0].subject, `plan:${ITEM}@v2#2`);
  }, await attestedFiles());
});

/** Waits before the ledger saves its entry, or before its last note. */
const held = (text: string, where: "save" | "note") => {
  const line = where === "save"
    ? "          await store.save(context, subject, [next]);\n"
    : "          return judge(settings, next, subject);\n";
  assertEquals(text.split(line).length, 2, where);
  const hold = `          {
            const { repoDir } = context as unknown as { repoDir: string };
            const there = () =>
              Deno.stat(repoDir + "/hold").then(() => true, () => false);
            while (await there()) {
              await Deno.writeTextFile(repoDir + "/held", "");
              await new Promise((resolve) => setTimeout(resolve, 50));
            }
          }
`;
  return text.replace(line, () => hold + line);
};

for (const where of ["save", "note"] as const) {
  Deno.test(`a stage killed before its ${where} is finished by heal, with one document`, async () => {
    const here = fromFileUrl(new URL("attestation", LEDGERS));
    const slow = await Deno.makeTempDir({ prefix: "factory-slow-" });
    try {
      const { success } = await new Deno.Command("sh", {
        args: ["-c", 'cp -R "$0/." "$1"', here, slow],
      }).output();
      assert(success);
      const file = join(slow, "extensions/models/attestation.ts");
      await Deno.writeTextFile(
        file,
        held(await Deno.readTextFile(file), where),
      );
      await Repo.with(async (repo) => {
        await repo.must("extension", "source", "rm", here);
        await repo.must("extension", "source", "add", slow);
        const subject = await built(repo);
        await repo.must(...DRIVE, "--input", "stages=1");
        assertEquals(await state(repo), "attesting");
        const there = (name: string) =>
          Deno.stat(join(repo.dir, name)).then(() => true, () => false);
        await Deno.writeTextFile(join(repo.dir, "hold"), "");
        const run = repo.start(
          ...["workflow", "run", "acme-attesting", "--input", `item=${ITEM}`],
        );
        await until(`it is before its ${where}`, () => there("held"), 200);
        run.kill("SIGKILL");
        await run.status;
        await Deno.remove(join(repo.dir, "hold"));
        assertEquals(await state(repo), "attesting");
        await until("heal finishes it", async () => {
          await repo.swamp(...HEAL);
          return await state(repo) === "done";
        }, 200);
        const all = await entries(repo);
        assertEquals([all.length, all[0].missing], [1, []]);
        assertEquals((await check(repo, subject)).matches, true);
      }, await attestedFiles());
    } finally {
      await Deno.remove(slow, { recursive: true });
    }
  });
}

const twoClones = async (shared: Shared) =>
  await Repo.with(
    async (repo) => {
      const subject = await built(repo);
      await repo.clone(async (other) => {
        await repo.must(...DRIVE);
        assertEquals(await state(other), "done");
        const seen = await check(other, subject);
        assertEquals([seen.matches, seen.changed], [true, []]);
        assertEquals(await entries(other), await entries(repo));
        // The same again, from the other one, keeps the document.
        const { digest } = await attested(repo);
        const [{ document }] = await entries(repo);
        const { process } = JSON.parse(document!);
        await other.run(LEDGER, "assemble", { subject, process });
        assertEquals((await attested(repo)).digest, digest);
      });
    },
    await attestedFiles(),
    shared,
  );

for (const datastore of datastores) {
  Deno.test(`another checkout on ${nameOf(datastore)} sees the document and finds it unchanged`, () =>
    onItsOwn(datastore, twoClones));
}

Deno.test("a document that would hold a vault value is not saved", async () => {
  await Repo.with(async (repo) => {
    const subject = await built(repo);
    const secret = "made-up-secret-51";
    await repo.sh(
      `swamp vault create local_encryption team </dev/null
       printf %s '${secret}' | swamp vault put team key`,
    );
    await repo.workflow(
      "leak",
      `jobs:
  - name: leak
    steps:
      - name: leak
        task:
          type: behavior
          behavior: ${LEDGER}
          methodName: assemble
          inputs:
            subject: "${subject}"
            process: { digest: "\${{ vault.get('team', 'key') }}" }
`,
    );
    await repo.must("workflow", "run", "leak");
    assertEquals((await attested(repo)).missing, [
      "document (holds the text of a vault value)",
    ]);
    const [entry] = await entries(repo);
    assertEquals(JSON.stringify(entry).includes(secret), false);
  }, await attestedFiles());
});

Deno.test("an item opened before the kit had this ledger takes its notes after the upgrade", async () => {
  const here = fromFileUrl(new URL("item", LEDGERS));
  const older = await Deno.makeTempDir({ prefix: "factory-older-item-" });
  try {
    const { success } = await new Deno.Command("sh", {
      args: ["-c", 'cp -R "$0/." "$1"', here, older],
    }).output();
    assert(success);
    const file = join(older, "extensions/models/item.ts");
    const text = await Deno.readTextFile(file);
    const line = '  "@swamp/factory/attestation",\n';
    assertStringIncludes(text, line);
    await Deno.writeTextFile(file, text.replace(line, ""));
    await Repo.with(async (repo) => {
      const source = (method: string, path: string) =>
        repo.must("extension", "source", method, path);
      await source("rm", here);
      await source("add", older);
      const subject = await built(repo);
      await repo.refused(LEDGER, "assemble", { subject }, "takes none from");
      await source("rm", older);
      await source("add", here);
      await repo.run(LEDGER, "assemble", { subject });
      assertEquals((await attested(repo)).complete, true);
    }, await attestedFiles());
  } finally {
    await Deno.remove(older, { recursive: true });
  }
});
