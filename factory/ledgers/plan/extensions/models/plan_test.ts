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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { assertMakerConformance } from "../../../../_shared/testing/maker_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { parseSubject, subjectKey } from "./_lib/factory/subject.ts";
import { model } from "./plan.ts";

const BUILD = { id: "build", text: "Build it" };
const ROLLBACK = { id: "rollback", text: "Revert the commit" };

function setUp(
  settings: Record<string, unknown> = { requiredSteps: [] },
  repoDir?: string,
) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(model, "wi-1-plan", settings, item, repoDir);
  const open = () => host.run({ method: "open", arguments: { settings } });
  const write = (body: string, steps: unknown[] = [BUILD]) =>
    host.run({ method: "write", arguments: { body, steps } });
  const note = () => item.noteOf("plan", "plan")!;
  const shown = async () => {
    await host.run({ method: "show", arguments: {} });
    return (host.data.get("view-main") as {
      subjects: { subject: string; entries: Record<string, unknown>[] }[];
    }).subjects.map(({ entries: [entry] }) => entry);
  };
  return { item, host, open, write, note, shown };
}

/** A folder with the file by which swamp's repositories are known. */
async function newRepository(): Promise<string> {
  const dir = await Deno.makeTempDir();
  await Deno.writeTextFile(`${dir}/.swamp.yaml`, "");
  return dir;
}

/** What is in it besides. */
const entriesOf = (dir: string) =>
  [...Deno.readDirSync(dir)].filter(({ name }) => name !== ".swamp.yaml");

async function refused(run: Promise<unknown>, code: string): Promise<string> {
  const error = await assertRejects(() => run, Error);
  assertEquals(errorCodeOf(error.message), code, error.message);
  return error.message;
}

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return "sha256:" +
    [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
      .join("");
}

/** A document as the ledger marks it, written out by hand. */
const markedBy = async (ledger: string, plan: string) =>
  `---
# Written by swamp, which refuses this file once anybody changes it.
ledger: ${ledger}
checksum: ${await sha256(plan)}
---
${plan}`;

const withFile = { requiredSteps: [], file: "plan.md" };

async function inTempDir(run: (dir: string) => Promise<void>): Promise<void> {
  const dir = await newRepository();
  try {
    await run(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

const names = (dir: string) => entriesOf(dir).map(({ name }) => name).sort();

Deno.test("plan: passes ledger@1 against the real item", async () => {
  await assertMakerConformance({
    model,
    ledger: "plan",
    kind: "plan",
    item: (name) => new RealItem(name),
    settings: { requiredSteps: ["build"] },
    stricterSettings: { requiredSteps: ["build", "rollback"] },
    badSettings: [
      { settings: { requiredSteps: ["Roll back"] }, code: "settings_invalid" },
      {
        settings: { requiredSteps: [], approval: "maybe" },
        code: "settings_invalid",
      },
    ],
    incompleteSettings: [{}, { approval: "none" }],
    write: (version) => ({
      method: "write",
      arguments: { body: `Plan ${version}`, steps: [BUILD] },
    }),
    isBlocked: ({ missing }) => (missing as string[]).length > 0,
  });
});

Deno.test("plan: the note says what a gate needs", async () => {
  const { host, write, note } = setUp({ requiredSteps: ["rollback"] });
  await write("Add a page", [BUILD, ROLLBACK]);
  assertEquals(note().summary, {
    version: 1,
    steps: 2,
    missing: [],
    needsApproval: true,
  });
  await host.run({
    method: "repin",
    arguments: {
      settings: { requiredSteps: ["rollback", "tests"], approval: "none" },
    },
  });
  assertEquals(note().summary, {
    version: 1,
    steps: 2,
    missing: ["tests"],
    needsApproval: false,
  });
});

Deno.test("plan: one without a required step, or with an id twice, is refused", async () => {
  const { item, host, write } = setUp({ requiredSteps: ["rollback", "tests"] });
  const why = await refused(write("Add a page"), "data_invalid");
  assert(why.includes('"rollback", "tests"'), why);
  await assertRejects(() => write("Add a page", [ROLLBACK, ROLLBACK]));
  await assertRejects(() => write("Add a page", []));
  await assertRejects(() => write(" \n", [ROLLBACK]));
  assertEquals([host.data.size, item.noteOf("plan", "plan")], [0, undefined]);
});

Deno.test("plan: versions count up, and the author stays the author", async () => {
  const { host, write, shown } = setUp();
  await write("One");
  await host.run({
    method: "write",
    arguments: { body: "One\r\n", steps: [BUILD] },
  }, "user:sam");
  await write("Two");
  await write("One");
  const all = await shown();
  assertEquals(all.map(({ version }) => version), [1, 2, 3]);
  assertEquals(
    all.map(({ by }) => (by as { id: string }).id),
    ["tester", "tester", "tester"],
  );
});

Deno.test("plan: two plans never make one document", async () => {
  const list = "\n\n## Steps\n\n1. **a**: x\n";
  const plans: [string, unknown[]][] = [
    ["P", [{ id: "a", text: "x" }, { id: "b", text: "y" }]],
    ["P", [{ id: "a", text: "x\n2. **b**: y" }]],
    ["P", [{ id: "a", text: "x\n   2. **b**: y" }]],
    ["P", [{ id: "a", text: "x\n\n2. **b**: y" }]],
    [`P${list}`, [{ id: "b", text: "y" }]],
    ["P", [{ id: "a", text: `x${list}` }, { id: "b", text: "y" }]],
    ["P", [{ id: "a", text: `x\n\n## Steps\n\n1. **b**: y` }]],
  ];
  const { write, note } = setUp();
  const digests = new Set<string>();
  for (const [body, steps] of plans) {
    await write(body, steps);
    digests.add(parseSubject(note().subject).digest);
  }
  assertEquals(digests.size, plans.length);
});

Deno.test("plan: the file holds the document its digest names", async () => {
  const dir = await newRepository();
  try {
    const file = `${dir}/plan.md`;
    const secret = `${dir}/secret`;
    await Deno.writeTextFile(secret, "keep");
    const { host, item, open, write, note, shown } = setUp({
      requiredSteps: [],
      file: "plan.md",
    }, dir);
    await open();
    // An agent that works in the folder may leave a link there.
    await Deno.symlink(secret, file);
    await refused(write("Add a page"), "settings_invalid");
    assertEquals(item.noteOf("plan", "plan"), undefined);
    await Deno.remove(file);
    await write("Add a page", [BUILD, ROLLBACK]);
    const text = await Deno.readTextFile(file);
    const plan =
      "\nAdd a page\n\n## Steps\n\n1. **build**: Build it\n2. **rollback**: Revert the commit\n";
    assertEquals(text, await markedBy("wi-1-plan", plan));
    assertEquals(parseSubject(note().subject).digest, await sha256(text));
    assertEquals((await shown())[0].document, text);
    assertEquals(await Deno.readTextFile(secret), "keep");

    const before = note();
    await Deno.remove(file);
    await host.run({ method: "export", arguments: {} });
    assertEquals(await Deno.readTextFile(file), text);
    assertEquals(note().judgedAt, before.judgedAt);
    assertEquals(entriesOf(dir).length, 2);

    // Somebody made another plan current without writing it here.
    await item.advance("plan", "v9");
    await Deno.remove(file);
    await refused(
      host.run({ method: "export", arguments: {} }),
      "subject_not_current",
    );
    await assertRejects(() => Deno.stat(file), Deno.errors.NotFound);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: the file is the current plan or is not there", async () => {
  const dir = await newRepository();
  try {
    const file = `${dir}/plan.md`;
    const { host, item, open, write, note } = setUp({
      requiredSteps: [],
      file: "plan.md",
    }, dir);
    await open();
    await write("One");
    const first = note().subject;
    const call = item.call.bind(item);
    const seen: string[][] = [];
    const listed = () => entriesOf(dir).map(({ name }) => name);
    let fails = true;
    item.call = async (options, by) => {
      if (options.method === "advance") {
        seen.push(listed().filter((name) => name === "plan.md"));
        if (fails) return { ok: false, error: { message: "lock timeout" } };
      }
      return await call(options, by);
    };
    // The item still has the first plan, so a review must not read the second.
    await refused(write("Two"), "item_call_failed");
    assertEquals([note().subject, listed()], [first, []]);
    await host.run({ method: "export", arguments: {} });
    assertEquals(
      parseSubject(first).digest,
      await sha256(await Deno.readTextFile(file)),
    );

    fails = false;
    await write("Two");
    assertEquals(
      parseSubject(note().subject).digest,
      await sha256(await Deno.readTextFile(file)),
    );
    // The same plan again leaves the file alone, for a review under way.
    await write("Two");
    assertEquals(seen, [[], [], ["plan.md"]]);
    assertEquals(listed(), ["plan.md"]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: a file it cannot write changes nothing", async () => {
  const dir = await newRepository();
  try {
    await Deno.mkdir(`${dir}/folder.md`);
    const settings = { requiredSteps: [], file: "missing/plan.md" };
    const { item, open, write } = setUp(settings, dir);
    await open();
    await assertRejects(() => write("One"), Error, "could not be written");
    assertEquals(item.noteOf("plan", "plan"), undefined);
    const folder = setUp({ requiredSteps: [], file: "folder.md" }, dir);
    await refused(folder.open(), "settings_invalid");
    assertEquals(folder.host.data.size, 0);
    assert((await Deno.stat(`${dir}/folder.md`)).isDirectory);
    assertEquals(entriesOf(dir).length, 1);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
  const none = setUp();
  await none.write("One");
  await refused(
    none.host.run({ method: "export", arguments: {} }),
    "settings_invalid",
  );
});

Deno.test("plan: no settings name a file outside the repository", async () => {
  for (
    const file of [
      "/etc/plan.md",
      "//host/plan.md",
      "~/plan.md",
      "C:\\plan.md",
      "c:/plan.md",
      "C:plan.md",
      "\\\\host\\plan.md",
      "..",
      "../plan.md",
      "work/../../plan.md",
      "work/../plan.md",
      "..\\plan.md",
      "work/..",
      ".",
      "./",
      "work/",
      "plan\0.md",
      "",
      ".git/hooks/pre-commit",
      ".git/hooks/plan.md",
      "work/.git/plan.md",
      "extensions/models/plan.ts",
      "workflows/plan.yaml",
      "plan",
      "plan.md.ts",
      "plan.md/",
      "plan_md",
      ".md",
      "work/.md",
      ".GIT/config",
      "./.swamp/data.md",
      ".//.Swamp/data.md",
      "work/.git/hooks/pre-commit",
      "work/.git",
    ]
  ) {
    const settings = { requiredSteps: [], file };
    assertEquals(model.globalArguments.safeParse(settings).success, false);
    const { host } = setUp({});
    for (const method of ["open", "repin"]) {
      const why = await refused(
        host.run({ method, arguments: { settings } }),
        "settings_invalid",
      );
      assert(why.includes("file: "), why);
    }
    assertEquals(host.data.size, 0, file);
  }
  for (
    const file of [
      "plan.md",
      "./work/plan.md",
      "a/..b/c..md",
      ".github/PLAN.MD",
    ]
  ) {
    assert(model.globalArguments.safeParse({ file }).success, file);
  }
});

Deno.test("plan: only an opened ledger writes a file", async () => {
  const dir = await newRepository();
  try {
    const settings = { requiredSteps: [], file: "plan.md" };
    const { item, host, open, write } = setUp(settings, dir);
    for (
      const run of [
        () => write("One"),
        () => host.run({ method: "export", arguments: {} }),
      ]
    ) {
      const why = await refused(run(), "settings_invalid");
      assert(why.includes("Open the ledger first"), why);
    }
    assertEquals(
      [host.data.size, item.noteOf("plan", "plan"), entriesOf(dir)],
      [0, undefined, []],
    );
    await open();
    // What a later run brings does not count.
    host.settings = { requiredSteps: [], file: "other.md" };
    await write("One");
    assertEquals(entriesOf(dir).map((f) => f.name), ["plan.md"]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: settings never leave another plan in the file", async () => {
  const dir = await newRepository();
  try {
    const names = () => entriesOf(dir).map((f) => f.name).sort();
    const stale = (name: string) => Deno.writeTextFile(`${dir}/${name}`, "Old");
    const settings = { requiredSteps: [], file: "a.md" };
    const { host, item, write, note, shown } = setUp({}, dir);
    const opened = (file: string) =>
      host.run({
        method: "open",
        arguments: { settings: { ...settings, file } },
      });
    const repin = (changes: Record<string, unknown>) =>
      host.run({
        method: "repin",
        arguments: { settings: { ...settings, ...changes } },
      });
    const exported = () => host.run({ method: "export", arguments: {} });
    const moved = () => host.data.get("moved-main")!;
    const holdsPlan = async (name: string) =>
      assertEquals(
        await sha256(await Deno.readTextFile(`${dir}/${name}`)),
        parseSubject(note().subject).digest,
      );

    // Opening refuses a file that is there, and leaves it alone.
    await stale("a.md");
    const why = await refused(opened("a.md"), "settings_invalid");
    assert(why.includes('"a.md" holds a file this ledger didn\'t write'), why);
    assertEquals([names(), host.data.size], [["a.md"], 0]);
    await Deno.remove(`${dir}/a.md`);
    await opened("a.md");
    await write("One");
    await opened("a.md");
    await holdsPlan("a.md");

    // Moving takes the plan along, and leaves none at the old place.
    const { judgedAt } = note();
    await stale("b.md");
    const before = JSON.stringify([...host.data]);
    await refused(repin({ file: "b.md" }), "settings_invalid");
    // A folder that is not there changes nothing either.
    await refused(repin({ file: "missing/c.md" }), "settings_invalid");
    assertEquals(JSON.stringify([...host.data]), before);
    assertEquals(await Deno.readTextFile(`${dir}/b.md`), "Old");
    await holdsPlan("a.md");
    assert(note().summary);
    await Deno.remove(`${dir}/b.md`);
    await repin({ file: "b.md" });
    assertEquals([names(), note().judgedAt], [["b.md"], judgedAt]);
    await holdsPlan("b.md");
    assertEquals([moved().left, moved().written], [undefined, true]);
    await repin({ file: "b.md", approval: "none" });
    await holdsPlan("b.md");

    // Somebody replaced it since. It is theirs, so nothing here touches it.
    await stale("b.md");
    for (const run of [() => write("Two"), () => write("One"), exported]) {
      await refused(run(), "settings_invalid");
    }
    assertEquals(note().judgedAt, judgedAt);
    await repin({ file: "c.md" });
    assertEquals(await Deno.readTextFile(`${dir}/b.md`), "Old");
    assertEquals(moved().left, "b.md");
    assert(String(moved().message).includes("was left as it is"));
    await holdsPlan("c.md");
    await Deno.remove(`${dir}/b.md`);

    // Somebody else's plan is current, so this one is written nowhere.
    await item.advance("plan", "v9");
    await repin({ file: "d.md" });
    assertEquals([names(), moved().written], [[], false]);
    await write("Two");
    // An older plan of its own is replaced.
    const [{ document }] = await shown();
    await Deno.writeTextFile(`${dir}/d.md`, String(document));
    await write("Three");
    await holdsPlan("d.md");
    await repin({ file: undefined });
    assertEquals([names(), moved().written], [[], false]);
    await repin({ file: "a.md" });
    await holdsPlan("a.md");

    // Somebody puts files in both places while the item is called.
    const call = item.call.bind(item);
    item.call = async (options, by) => {
      await stale("a.md");
      await stale("f.md");
      return await call(options, by);
    };
    await refused(repin({ file: "f.md" }), "settings_invalid");
    item.call = call;
    for (const name of ["a.md", "f.md"]) {
      assertEquals(await Deno.readTextFile(`${dir}/${name}`), "Old");
      await Deno.remove(`${dir}/${name}`);
    }
    await repin({ file: "a.md" });
    await exported();
    await holdsPlan("a.md");

    // Nothing written yet, and a folder still to be made.
    const early = setUp({ requiredSteps: [], file: "later/a.md" }, dir);
    await early.open();
    await early.host.run({
      method: "repin",
      arguments: { settings: { ...settings, file: "other/a.md" } },
    });
    // A record that cannot be read is repaired.
    host.data.set("settings-main", { settings: 1 });
    await repin({ file: "e.md" });
    await holdsPlan("e.md");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: a write that failed never leaves a file it does not know", async () => {
  const dir = await newRepository();
  try {
    const { item, open, write, note } = setUp({
      requiredSteps: [],
      file: "plan.md",
    }, dir);
    await open();
    await write("One");
    for (const nth of [1, 2]) {
      item.failNoteIn = nth;
      await assertRejects(() => write(`Fails ${nth}`));
      // Another plan than the one that failed, as an agent would write.
      await write(`After ${nth}`);
      assertEquals(
        parseSubject(note().subject).digest,
        await sha256(await Deno.readTextFile(`${dir}/plan.md`)),
      );
      assertEquals(entriesOf(dir).length, 1);
    }
    // Somebody puts a file there while the item is called.
    const call = item.call.bind(item);
    item.call = async (options, by) => {
      if (options.method === "advance") {
        await Deno.writeTextFile(`${dir}/plan.md`, "Mine");
      }
      return await call(options, by);
    };
    await refused(write("Two"), "settings_invalid");
    assertEquals(await Deno.readTextFile(`${dir}/plan.md`), "Mine");
    assertEquals(note().summary, undefined);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: a linked folder is used only inside the repository", async () => {
  const dir = await newRepository();
  try {
    const repo = `${dir}/repo`;
    await Deno.mkdir(`${repo}/work/deep`, { recursive: true });
    await Deno.writeTextFile(`${repo}/.swamp.yaml`, "");
    await Deno.mkdir(`${dir}/repo-other/deep`, { recursive: true });
    await Deno.symlink(`${dir}/repo-other`, `${repo}/out`);
    await Deno.symlink("work", `${repo}/in`);
    await Deno.mkdir(`${repo}/.git/hooks`, { recursive: true });
    await Deno.symlink(".git", `${repo}/git`);
    for (
      const file of [
        "out/plan.md",
        "out/deep/plan.md",
        "git/plan.md",
        "git/hooks/plan.md",
      ]
    ) {
      const early = setUp({ requiredSteps: [], file }, repo);
      await refused(early.open(), "settings_invalid");
      assertEquals(early.host.data.size, 0);
      // Or the link comes later.
      const { item, host, open, write } = setUp({
        requiredSteps: [],
        file: file.replace("/", "-later/"),
      }, repo);
      await open();
      const [link] = file.split("/");
      await Deno.symlink(link, `${repo}/${link}-later`);
      const why = await refused(write("One"), "settings_invalid");
      assert(why.includes("leads out"), why);
      assertEquals(item.noteOf("plan", "plan"), undefined);
      assertEquals(host.data.has("settings-main"), true);
      await Deno.remove(`${repo}/${link}-later`);
    }
    assertEquals([...Deno.readDirSync(`${repo}/.git/hooks`)], []);
    assertEquals(
      [...Deno.readDirSync(`${dir}/repo-other`)].map((f) => f.name),
      ["deep"],
    );
    assertEquals([...Deno.readDirSync(`${dir}/repo-other/deep`)], []);
    // Swapped for a link while the item is called.
    const swapped = setUp({ requiredSteps: [], file: "work/plan.md" }, repo);
    await swapped.open();
    const call = swapped.item.call.bind(swapped.item);
    swapped.item.call = async (options, by) => {
      const result = await call(options, by);
      if (options.method === "advance") {
        await Deno.rename(`${repo}/work`, `${repo}/moved`);
        await Deno.symlink(`${dir}/repo-other`, `${repo}/work`);
      }
      return result;
    };
    await refused(swapped.write("One"), "settings_invalid");
    assertEquals([...Deno.readDirSync(`${dir}/repo-other`)].length, 1);
    await Deno.remove(`${repo}/work`);
    await Deno.rename(`${repo}/moved`, `${repo}/work`);

    // The repository itself may be reached by a link.
    await Deno.symlink(repo, `${dir}/link`);
    const { open, write } = setUp(
      { requiredSteps: [], file: "in/plan.md" },
      `${dir}/link`,
    );
    await open();
    await write("One");
    assert((await Deno.stat(`${repo}/work/plan.md`)).isFile);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("plan: it has nothing to say of a plan it does not hold", async () => {
  const { item, host } = setUp();
  const subject = await item.advance("plan", "v1");
  await refused(
    host.run({ method: "summary", arguments: { subject } }),
    "data_invalid",
  );
  assertEquals(item.noteOf("plan", "plan"), undefined);
  const misnamed = new LedgerHost(
    model,
    "wi-1-plans",
    { requiredSteps: [] },
    item,
  );
  await refused(
    misnamed.run({
      method: "write",
      arguments: { body: "One", steps: [BUILD] },
    }),
    "subject_other_item",
  );
});

Deno.test("plan: after a crash lost its record, another plan is written", () =>
  inTempDir(async (dir) => {
    const { host, open, write, note } = setUp(withFile, dir);
    await open();
    await write("One");
    const kept = structuredClone(host.data);
    await write("Two");
    // Swamp drops what a killed method had saved, and the file stays.
    host.data.clear();
    for (const [name, record] of kept) host.data.set(name, record);
    await write("Three");
    assertEquals(
      await sha256(await Deno.readTextFile(`${dir}/plan.md`)),
      parseSubject(note().subject).digest,
    );
  }));

Deno.test("plan: a mark makes nobody else's file the ledger's", () =>
  inTempDir(async (dir) => {
    const file = `${dir}/plan.md`;
    const { host, open, write, note } = setUp(withFile, dir);
    await open();
    await write("One");
    const document = await Deno.readTextFile(file);
    const own = await markedBy("wi-1-plan", "\nLost\n");
    for (
      const [text, why] of [
        // A worker that drops a step from the plan it is checked against.
        [document.replace("Build it", "Skip it"), "that somebody changed"],
        [`${document}\n`, "that somebody changed"],
        [document.slice(0, -1), "that somebody changed"],
        [document.replace("Written", "Edited"), "that somebody changed"],
        [`${own.split("\nLost")[0]}\nMy notes\n`, "that somebody changed"],
        [`\ufeff${own}`, "didn't write"],
        [own.replaceAll("\n", "\r\n"), "didn't write"],
        [`---\nledger: wi-1-plan\n---\nMine`, "didn't write"],
        [await markedBy("wi-2-plan", "\nTheirs\n"), 'plan of "wi-2-plan"'],
      ]
    ) {
      await Deno.writeTextFile(file, text);
      const { subject } = note();
      for (
        const run of [
          () => write("Two"),
          () => host.run({ method: "export", arguments: {} }),
        ]
      ) {
        const message = await refused(run(), "settings_invalid");
        assert(message.includes(why), message);
      }
      assertEquals([await Deno.readTextFile(file), note().subject], [
        text,
        subject,
      ]);
    }
    await Deno.writeFile(file, new Uint8Array([0xff, 0xfe, 0]));
    await refused(write("Two"), "settings_invalid");
    // Edited with a mark that fits, or an older plan put back: no export or
    // repin hides it. A new plan replaces it, as after a crash.
    await Deno.writeTextFile(file, own);
    const exported = () => host.run({ method: "export", arguments: {} });
    const why = await refused(exported(), "settings_invalid");
    assert(why.includes("another plan than the ledger's current one"), why);
    await host.run({ method: "repin", arguments: { settings: withFile } });
    assertEquals(await Deno.readTextFile(file), own);
    assertEquals(host.data.get("moved-main")?.written, false);
    await write("Two");
    await Deno.writeTextFile(file, document);
    await refused(exported(), "settings_invalid");
  }));

Deno.test("plan: two ledgers never replace each other's file", () =>
  inTempDir(async (dir) => {
    const item = new RealItem("wi-2");
    const other = new LedgerHost(model, "wi-2-plan", withFile, item, dir);
    const openOther = () =>
      other.run({ method: "open", arguments: { settings: withFile } });
    const first = setUp(withFile, dir);
    await first.open();
    await first.write("One");
    const why = await refused(openOther(), "settings_invalid");
    assert(why.includes('a plan of "wi-1-plan"'), why);
    assertEquals(other.data.size, 0);
    // Both opened before either wrote.
    await Deno.remove(`${dir}/plan.md`);
    await openOther();
    await first.write("Two");
    const text = await Deno.readTextFile(`${dir}/plan.md`);
    await refused(
      other.run({
        method: "write",
        arguments: { body: "One", steps: [BUILD] },
      }),
      "settings_invalid",
    );
    assertEquals(await Deno.readTextFile(`${dir}/plan.md`), text);
  }));

Deno.test("plan: what a killed write left is cleared, and nothing else", () =>
  inTempDir(async (dir) => {
    const uuid = () => crypto.randomUUID();
    const put = (name: string, text = "half a pl") =>
      Deno.writeTextFile(`${dir}/${name}`, text);
    // A folder is never one of its files, whatever its name.
    await Deno.mkdir(`${dir}/.wi-1-plan.${uuid()}.tmp`);
    const folder = names(dir);
    const others = [
      ...folder,
      `.wi-2-plan.${uuid()}.tmp`,
      ".wi-1-plan.notes.tmp",
      `plan.md.${uuid()}`,
    ].sort();
    for (const name of others.filter((n) => !folder.includes(n))) {
      await put(name);
    }
    const { host, open, write, shown } = setUp(withFile, dir);
    const stale = () => put(`.wi-1-plan.${uuid()}.tmp`);
    await stale();
    // Its own plan by the mark, though it holds none: a crash lost that too.
    await put("plan.md", await markedBy("wi-1-plan", "\nLost\n"));
    await open();
    assertEquals(names(dir), others);
    const all = [...others, "plan.md"].sort();
    const again = {
      write: () => write("One"),
      "the same write": () => write("One"),
      open,
      export: () => host.run({ method: "export", arguments: {} }),
      repin: () =>
        host.run({ method: "repin", arguments: { settings: withFile } }),
    };
    for (const [what, run] of Object.entries(again)) {
      await stale();
      await run();
      assertEquals(names(dir), all, what);
    }
    // As 2026.12.23.1 named them.
    await put(`plan.md.${uuid()}`, String((await shown())[0].document));
    await write("Two");
    assertEquals(names(dir), all);
  }));

Deno.test("plan: a repin run again writes the file that is missing", () =>
  inTempDir(async (dir) => {
    await Deno.mkdir(`${dir}/a`);
    const { item, host, open, write, note } = setUp(withFile, dir);
    const repin = (settings: Record<string, unknown> = {}) =>
      host.run({
        method: "repin",
        arguments: {
          settings: { ...withFile, file: "a/plan.md", ...settings },
        },
      });
    const moved = () => host.data.get("moved-main");
    await open();
    await write("One");
    // The folder takes no file just after the settings were saved.
    const save = item.call.bind(item);
    item.call = async (options, by) => {
      const result = await save(options, by);
      await Deno.chmod(`${dir}/a`, 0o500);
      return result;
    };
    await assertRejects(() => repin(), Error, "could not be written");
    item.call = save;
    await Deno.chmod(`${dir}/a`, 0o700);
    assertEquals([names(dir), names(`${dir}/a`)], [["a"], []]);
    await repin();
    assertEquals(
      await sha256(await Deno.readTextFile(`${dir}/a/plan.md`)),
      parseSubject(note().subject).digest,
    );
    assertEquals([moved()?.to, moved()?.written], ["a/plan.md", true]);

    // Somebody's file does not stop other settings.
    await Deno.writeTextFile(`${dir}/a/plan.md`, "Mine");
    await repin({ approval: "none" });
    assertEquals(await Deno.readTextFile(`${dir}/a/plan.md`), "Mine");
    assertEquals(note().summary?.needsApproval, false);
    assertEquals(moved()?.written, false);
    assert(String(moved()?.message).includes("didn't write"));
  }));

Deno.test("plan: one saved without a mark keeps its reviews", () =>
  inTempDir(async (dir) => {
    const { item, host, open, write, note, shown } = setUp(withFile, dir);
    await open();
    // What 2026.12.23.1 left: the record, the file and the item's subject.
    const document = "One\n\n## Steps\n\n1. **build**: Build it\n";
    await write("One");
    const [key, record] = [...host.data].find(([name]) =>
      name.startsWith("judged-")
    )!;
    const { entries: [{ marked: _, ...entry }] } = record as {
      entries: Record<string, unknown>[];
    };
    const subject = await item.advance("plan", await sha256(document));
    const older = `judged-${await subjectKey(parseSubject(subject))}`;
    host.data.delete(key);
    host.data.set(older, { subject, entries: [entry] });
    host.data.set("subjects-main", { keys: [older] });
    await Deno.writeTextFile(`${dir}/plan.md`, document);

    await write("One");
    assertEquals(note().subject, subject);
    await Deno.remove(`${dir}/plan.md`);
    await host.run({ method: "export", arguments: {} });
    assertEquals(await Deno.readTextFile(`${dir}/plan.md`), document);
    assertEquals((await shown())[0].document, document);
    await write("Two");
    const text = await Deno.readTextFile(`${dir}/plan.md`);
    assert(text.startsWith("---\n"), text);
    assertEquals(parseSubject(note().subject).round, 3);
  }));

Deno.test("plan: on a remote worker it is written, and its note says so", async () => {
  const { item, host, open, write, note, shown } = setUp();
  host.remote = true;
  await open();
  await write("One");
  await write("Two");
  assertEquals(note().subject, item.data.get("subject-plan")?.subject);
  assertEquals((await shown()).map(({ version }) => version), [1, 2]);
});

Deno.test("plan: cut off between the item and its note, the same write finishes it", async () => {
  const { item, host, open, write, note, shown } = setUp();
  await open();
  await write("One");
  // The item has moved on, and the ledger never heard of it.
  host.dieAfterCall = 1;
  await assertRejects(() => write("Two"), Error, "killed");
  const { subject } = item.data.get("subject-plan") as { subject: string };
  assert(subject.endsWith("#2"), subject);
  assertEquals([note().current, note().summary], [false, undefined]);
  await write("Two");
  assertEquals([note().subject, note().current], [subject, true]);
  assert(note().summary);
  assertEquals((await shown()).length, 2);
});

Deno.test("plan: a file is refused where the repository is not, before anything changes", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const { item, host, open, write } = setUp(
      { requiredSteps: [], file: "plan.md" },
      dir,
    );
    host.remote = true;
    await open();
    const why = await refused(write("One"), "settings_invalid");
    assert(why.includes("remote worker"), why);
    assertEquals(item.data.has("subject-plan"), false);
    await refused(
      host.run({ method: "export", arguments: {} }),
      "settings_invalid",
    );
    const pinned = host.data.get("settings");
    for (const file of ["other.md", undefined]) {
      await refused(
        host.run({
          method: "repin",
          arguments: {
            settings: { requiredSteps: [], ...(file ? { file } : {}) },
          },
        }),
        "settings_invalid",
      );
    }
    assertEquals(host.data.get("settings"), pinned);
    assertEquals(entriesOf(dir), []);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
