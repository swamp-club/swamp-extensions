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

import { assert, assertEquals, assertMatch, assertRejects } from "@std/assert";
import {
  gitIn,
  newRepository,
} from "../../../../_shared/testing/checker_conformance.ts";
import {
  CheckerHost,
  type CheckerHostOptions,
} from "../../../../_shared/testing/checker_host.ts";
import { type FakeRun, fakeRunner } from "../../testing/fake_runner.ts";
import { problemsOf, repaired } from "./_lib/runner_settings.ts";
import { model } from "./checker_lens.ts";

const lens = model as unknown as CheckerHostOptions["model"];
const PASS = { verdict: "pass", reason: null, findings: [] };
const SETTINGS = {
  verifier: "security",
  runner: "reviewer",
  prompt: "Look for injection.",
};

interface Reviewed {
  readonly verdict: string;
  readonly reason?: string;
  readonly details: { diff?: Record<string, unknown> };
  /** What the runner was asked, if it was. */
  readonly asked?: Record<string, unknown>;
}

/** A swamp repository, with an item's git repository in its folder `work`. */
async function inRepository(
  test: (places: {
    repoDir: string;
    work: string;
    commit(files: Record<string, string | undefined>): Promise<string>;
    review(
      kind: "plan" | "commit",
      digest: string,
      settings?: Record<string, unknown>,
      run?: FakeRun,
    ): Promise<Reviewed>;
  }) => Promise<void>,
): Promise<void> {
  const repoDir = await Deno.realPath(await Deno.makeTempDir());
  const work = `${repoDir}/work`;
  try {
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    await Deno.mkdir(work);
    await newRepository(work);
    await test({
      repoDir,
      work,
      commit: async (files) => {
        for (const [name, text] of Object.entries(files)) {
          if (text === undefined) await Deno.remove(`${work}/${name}`);
          else await Deno.writeTextFile(`${work}/${name}`, text);
        }
        await gitIn(work, "add", "-A");
        await gitIn(work, "commit", "-qm", "work", "--no-gpg-sign");
        return await gitIn(work, "rev-parse", "HEAD");
      },
      review: async (kind, digest, settings = {}, run = { output: PASS }) => {
        const seen: Record<string, unknown>[] = [];
        const host = new CheckerHost({
          model: lens,
          verifier: "security",
          repoDir,
          settings: { ...SETTINGS, ...settings },
          behaviors: { reviewer: fakeRunner(run, seen) },
        });
        await host.check(await host.item.advance(kind, digest));
        return { ...host.lastRun as unknown as Reviewed, asked: seen[0] };
      },
    });
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
}

/** The text in a task that is said to be this. */
function textOf(asked: Record<string, unknown> | undefined, what: RegExp) {
  const texts = String(asked?.prompt).matchAll(
    /^This is ([^\n]*), between two lines that say "(.*)":\n\2\n([^]*?)\n\2$/gm,
  );
  return [...texts].find(([, said]) => what.test(said))?.[3];
}
const DIFF = /^the change to review/;

Deno.test("checker-lens: of the swamp repository its agent gets only the text of what is named", () =>
  inRepository(async ({ repoDir, review }) => {
    await Deno.writeTextFile(`${repoDir}/plan.md`, "The plan");
    await Deno.mkdir(`${repoDir}/.swamp`);
    await Deno.writeTextFile(`${repoDir}/.swamp/key`, "a key");
    // Also from above it.
    const above = repoDir.slice(0, repoDir.lastIndexOf("/"));
    for (
      const [workingDir, file] of [
        [undefined, "plan.md"],
        [".", "plan.md"],
        [above, `${repoDir}/plan.md`],
      ]
    ) {
      let names: string[] | undefined;
      const { verdict, reason, asked } = await review("plan", "v1", {
        workingDir,
        files: [file!],
      }, {
        output: PASS,
        meanwhile: (dir) => {
          names = [...Deno.readDirSync(dir)].map(({ name }) => name);
          return Promise.resolve();
        },
      });
      assertEquals([verdict, reason, names], ["pass", undefined, []]);
      assertEquals(textOf(asked, /^the file/), "The plan");
      assertMatch(String(asked?.prompt), /no files for you to open/);
      assertEquals(asked?.reads, "workingDir");
      // Not in a temporary folder, which another agent could write to.
      assertMatch(String(asked?.workingDir), /\/swamp-factory\/copy-[^/]+$/);
      await assertRejects(() => Deno.stat(String(asked?.workingDir)));
    }
    const nothing = await review("plan", "v1");
    assertEquals([nothing.verdict, nothing.asked], ["error", undefined]);
    assertMatch(nothing.reason!, /nothing to review.*files.*workingDir/);
  }));

Deno.test("checker-lens: what a link leads to never reaches the agent, and nor does swamp's own folder", () =>
  inRepository(async ({ repoDir, work, commit, review }) => {
    const SECRET = "MARKER-secret";
    const elsewhere = await Deno.realPath(await Deno.makeTempDir());
    const write = (path: string) => Deno.writeTextFile(path, SECRET);
    try {
      await Deno.mkdir(`${repoDir}/.swamp`);
      await write(`${repoDir}/.swamp/key`);
      await write(`${repoDir}/tokens.txt`);
      await write(`${elsewhere}/key`);
      const links = {
        "swamp.md": "../.swamp/key",
        "swamp-too.md": `${repoDir}/.swamp/key`,
        "beside.md": "../tokens.txt",
        "outside.md": `${elsewhere}/key`,
        "folder": elsewhere,
        "chain.md": "outside.md",
      };
      for (const [name, to] of Object.entries(links)) {
        await Deno.symlink(to, `${work}/${name}`);
        await Deno.symlink(
          to.startsWith("../") ? to.slice(3) : to,
          `${repoDir}/${name}`,
        );
      }
      const names = [
        "swamp.md",
        "swamp-too.md",
        "beside.md",
        "outside.md",
        "chain.md",
        "folder/key",
        "./folder/../outside.md",
        `${work}/outside.md`,
      ];
      const hash = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(SECRET),
      );
      // Even if the item says that this very text is its plan.
      const digest = `sha256:${
        [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
          .join("")
      }`;
      const head = await commit({ "tracked.txt": "two\n" });
      const refuse = async (
        kind: "plan" | "commit",
        settings: Record<string, unknown>,
        why: RegExp,
      ) => {
        const what = JSON.stringify([kind, settings]);
        const run = await review(kind, kind === "plan" ? digest : head, {
          ...settings,
        });
        assertEquals([run.verdict, run.asked], ["error", undefined], what);
        assertMatch(run.reason!, why, what);
        assertEquals(JSON.stringify(run).includes(SECRET), false, what);
      };
      const isLink = /is a link and could lead anywhere|in the \.swamp folder/;
      for (const name of names) {
        // From the item's folder, and from the swamp repository itself.
        for (const workingDir of ["work", undefined]) {
          await refuse("plan", { workingDir, files: [name] }, isLink);
          const expectedFiles = { plan: name };
          await refuse("plan", { workingDir, expectedFiles }, isLink);
        }
        // Here they are in the commit, or are not there.
        await refuse(
          "commit",
          { workingDir: work, files: [name] },
          /is a link|\.swamp folder|leads out of it|is not there/,
        );
      }
      for (const file of ["../.swamp/key", `${repoDir}/.swamp/key`]) {
        const at = { workingDir: "work", files: [file] };
        await refuse("plan", at, /in the \.swamp folder/);
      }
      await refuse(
        "plan",
        { workingDir: ".swamp", files: ["key"] },
        /workingDir is in the \.swamp folder/,
      );

      // A link that stays in the agent's folder is the agent's to follow, and
      // the owner of the lens may name a file outside it.
      await Deno.symlink("tracked.txt", `${work}/within.md`);
      await Deno.writeTextFile(`${repoDir}/rules.md`, "The rules");
      const { verdict, reason, asked } = await review("plan", "v1", {
        workingDir: "work",
        files: ["within.md", "../rules.md"],
      });
      assertEquals([verdict, reason], ["pass", undefined]);
      assertMatch(String(asked?.prompt), /^- within\.md$/m);
      assertEquals(textOf(asked, /^the file/), "The rules");
    } finally {
      await Deno.remove(elsewhere, { recursive: true });
    }
  }));

Deno.test("checker-lens: a hard link to a secret is not read", () =>
  inRepository(async ({ repoDir, work, review }) => {
    const elsewhere = await Deno.makeTempDir({ dir: repoDir });
    await Deno.mkdir(`${repoDir}/.swamp`);
    for (const secret of [`${repoDir}/.swamp/key`, `${elsewhere}/key`]) {
      await Deno.writeTextFile(secret, "MARKER-secret");
      for (const at of [repoDir, work]) {
        await Deno.remove(`${at}/plan.md`).catch(() => {});
        await Deno.link(secret, `${at}/plan.md`);
      }
      for (
        const settings of [
          { files: ["plan.md"] },
          { workingDir: ".", files: ["work/plan.md"] },
        ]
      ) {
        const run = await review("plan", "v1", settings);
        assertEquals([run.verdict, run.asked], ["error", undefined]);
        assertMatch(run.reason!, /is a hard link/);
        assertEquals(JSON.stringify(run).includes("MARKER"), false);
      }
    }
  }));

Deno.test("checker-lens: a workingDir with a link in its path is refused, and the agent never starts there", () =>
  inRepository(async ({ repoDir, work, review }) => {
    const elsewhere = await Deno.realPath(await Deno.makeTempDir());
    try {
      await Deno.mkdir(`${elsewhere}/deep`);
      await Deno.symlink(elsewhere, `${work}/sub`);
      await Deno.symlink(repoDir, `${work}/around`);
      for (
        const workingDir of [
          "work/sub",
          "work/sub/deep",
          "./work/sub/",
          "work/around",
          `${work}/sub`,
          `${work}/sub/deep`,
        ]
      ) {
        const { verdict, reason, asked } = await review("plan", "v1", {
          workingDir,
          documents: [],
        });
        assertEquals([verdict, asked], ["error", undefined], workingDir);
        assertMatch(reason!, /workingDir is not used.*is a link/);
      }
      // The folder itself is fine, also by its whole path.
      for (const workingDir of ["work", work]) {
        const { verdict, asked } = await review("plan", "v1", { workingDir });
        assertEquals([verdict, asked?.workingDir], ["pass", work]);
      }
    } finally {
      await Deno.remove(elsewhere, { recursive: true });
    }
  }));

Deno.test("checker-lens: reads: machine is as before", () =>
  inRepository(async ({ repoDir, work, commit, review }) => {
    const machine = { reads: "machine" };
    const { verdict, asked } = await review("plan", "v1", machine, {
      output: PASS,
      readsAnything: true,
    });
    const { prompt, outputSchema: _, ...args } = asked!;
    assertEquals([verdict, args], ["pass", {
      readOnly: true,
      persistSession: false,
      sandbox: "required",
      workingDir: repoDir,
    }]);
    assertMatch(String(prompt), /You can read files but not change anything\./);
    const head = await commit({ "tracked.txt": "two\n" });
    const settings = { ...machine, workingDir: work };
    const one = await review("commit", head, settings);
    assertEquals([one.verdict, textOf(one.asked, DIFF)], ["pass", undefined]);
    assertEquals("reads" in one.asked!, false);
  }));

Deno.test("checker-lens: a commit's change is in its task", () =>
  inRepository(async ({ work, commit, review }) => {
    const first = await gitIn(work, "rev-parse", "HEAD");
    const head = await commit({
      "tracked.txt": "two\n",
      "new file.txt": "diff --git a/x b/x\nplain\n",
      // It asks git to show nothing of this change.
      ".gitattributes": "*.txt -diff\n* binary\n",
    });
    const { verdict, reason, asked, details } = await review("commit", head, {
      workingDir: work,
    });
    assertEquals([verdict, reason], ["pass", undefined]);
    assert(String(asked?.workingDir).includes("/copy-"));
    assertEquals(asked?.reads, "workingDir");
    const diff = textOf(asked, DIFF)!;
    for (const line of ["-one", "+two", "+diff --git a/x b/x", "+plain"]) {
      assert(diff.split("\n").includes(line), `${line} in ${diff}`);
    }
    assertEquals(textOf(asked, /^the message/), "work");
    assertEquals(details.diff, { from: first, files: 3 });

    // The first commit of all has no parent.
    const root = await review("commit", first, { workingDir: work });
    assertEquals(root.verdict, "pass", root.reason);
    assert(textOf(root.asked, DIFF)!.includes("+one"));
    assertEquals(root.details.diff?.from, "nothing");
  }));

Deno.test("checker-lens: after a repair, diffFrom shows the whole change", () =>
  inRepository(async ({ work, commit, review }) => {
    const base = await gitIn(work, "rev-parse", "HEAD");
    await gitIn(work, "branch", "start");
    await commit({ "bug.txt": "the bug\n", "tracked.txt": "first try\n" });
    const repaired = await commit({ "tracked.txt": "second try\n" });
    // Others went on from the same start.
    await gitIn(work, "checkout", "-q", "start");
    await commit({ "other.txt": "not of this item\n" });
    const at = { workingDir: work };

    const alone = await review("commit", repaired, at);
    const last = textOf(alone.asked, DIFF)!;
    assertEquals(
      [last.includes("+the bug"), last.includes("+second try")],
      [false, true],
    );
    const { asked, details, reason } = await review("commit", repaired, {
      ...at,
      diffFrom: "start",
    });
    const whole = textOf(asked, DIFF);
    assert(whole, reason);
    for (
      const [text, there] of [
        ["+the bug", true],
        ["-one", true],
        ["+second try", true],
        ["first try", false],
        ["not of this item", false],
      ] as const
    ) assertEquals(whole.includes(text), there, text);
    assertEquals(details.diff, { from: base, files: 2 });

    for (
      const [diffFrom, why] of [
        ["nowhere", /repository in workingDir does not have/],
        ["--output=x", /repository in workingDir does not have/],
        [repaired, /no change to review/],
      ] as const
    ) {
      const refused = await review("commit", repaired, { ...at, diffFrom });
      assertEquals([refused.verdict, refused.asked], ["error", undefined]);
      assertMatch(refused.reason!, why);
    }
  }));

Deno.test("checker-lens: a file that became a link is in the change, with those around it", () =>
  inRepository(async ({ work, commit, review }) => {
    await commit({ "a.txt": "a\n", "z.txt": "z\n" });
    await Deno.remove(`${work}/tracked.txt`);
    await Deno.symlink("a.txt", `${work}/tracked.txt`);
    const head = await commit({ "a.txt": "a2\n", "z.txt": "z2\n" });
    const at = { workingDir: work };
    const { verdict, reason, asked, details } = await review(
      "commit",
      head,
      at,
    );
    assertEquals([verdict, reason], ["pass", undefined]);
    const lines = textOf(asked, DIFF)!.split("\n");
    for (const line of ["+a2", "-one", "+a.txt", "+z2"]) {
      assertEquals(lines.filter((one) => one === line).length, 1, line);
    }
    assertEquals(details.diff?.files, 3);
  }));

Deno.test("checker-lens: a commit whose parent a shallow clone left out is no first commit", () =>
  inRepository(async ({ repoDir, work, commit, review }) => {
    const head = await commit({ "tracked.txt": "two\n" });
    await gitIn(repoDir, "clone", "-q", "--depth=1", `file://${work}`, "cut");
    const { verdict, reason, asked } = await review("commit", head, {
      workingDir: "cut",
    });
    assertEquals([verdict, asked], ["error", undefined]);
    assertMatch(reason!, /does not have the parent of.*shallow.*diffFrom/);
  }));

Deno.test("checker-lens: a file whose diff does not fit is named in the task and the record", () =>
  inRepository(async ({ work, commit, review }) => {
    const long = "a long line of text\n".repeat(8_000);
    const head = await commit({
      "a-long.txt": long,
      "b.txt": "short\n",
      "tracked.txt": undefined,
    });
    const { verdict, reason, asked, details } = await review("commit", head, {
      workingDir: work,
    });
    assertEquals([verdict, reason], ["pass", undefined]);
    assert(new TextEncoder().encode(String(asked?.prompt)).length < 131_072);
    const diff = textOf(asked, DIFF)!;
    assertEquals(
      [diff.includes("+short"), diff.includes("-one"), diff.includes("a-long")],
      [true, true, false],
    );
    assertEquals(
      textOf(asked, /diff was too long.*Read each one/),
      '"a-long.txt" (+8000 -0)',
    );
    assertEquals(details.diff?.notShown, ["a-long.txt"]);
  }));

const runnerOf = (settings: Record<string, unknown>) => ({
  model: "model-a",
  runner: { settings: { version: "2.1.358", auth: "cli", ...settings } },
});

/** Settings of a runner that would do nothing or open more, and what stays. */
const MISPLACED: [
  settings: Record<string, unknown>,
  named: string,
  repaired: Record<string, unknown>,
][] = [
  ...["prompt", "model", "reads", "workingDir"].map((key) =>
    [{ [key]: "x" }, `settings.${key}: take it out, and give`, {}] as [
      Record<string, unknown>,
      string,
      Record<string, unknown>,
    ]
  ),
  [
    { resumeSessionId: "s-1" },
    "settings.resumeSessionId: take it out, since each review",
    {},
  ],
  ...["readOnly", "persistSession", "sandbox", "outputSchema"].map((key) =>
    [{ [key]: true }, `settings.${key}: take it out, since the lens`, {}] as [
      Record<string, unknown>,
      string,
      Record<string, unknown>,
    ]
  ),
  [{ sandbx: "none" }, "settings.sandbx: @swamp/agent-runner has no", {}],
  // What an agent once wrote, believing that it held.
  [
    { providerConfig: { disallowedTools: ["Grep"] } },
    'providerConfig.disallowedTools: put it under "claude"',
    { providerConfig: { claude: { disallowedTools: ["Grep"] } } },
  ],
  [
    { providerConfig: { claude: { denied: [] } } },
    "providerConfig.claude.denied: nothing reads it",
    { providerConfig: { claude: {} } },
  ],
  [
    { providerConfig: { codex: { approvalPolicy: "never" } } },
    'providerConfig.codex: take it out, since this runner\'s provider is "claude"',
    { providerConfig: {} },
  ],
  [
    { providerConfig: { claude: { allowedTools: ["Bash"] } } },
    "providerConfig.claude.allowedTools: take it out, since it lets",
    { providerConfig: { claude: {} } },
  ],
  [
    { provider: "codex", providerConfig: { codex: { sandbox: "read-only" } } },
    "providerConfig.codex.sandbox: take it out, since it lets",
    { provider: "codex", providerConfig: { codex: {} } },
  ],
  [
    {
      provider: "codex",
      providerConfig: { codex: { approvalPolicy: "untrusted" } },
    },
    "providerConfig.codex.approvalPolicy: take it out, since it lets",
    { provider: "codex", providerConfig: { codex: {} } },
  ],
  [{ additionalDirs: ["/"] }, "settings.additionalDirs: take it out", {}],
];

Deno.test("checker-lens: a runner's setting that would do nothing is refused at open, repin and check, with its repair", async () => {
  for (const [settings, named, after] of MISPLACED) {
    const bad = { ...SETTINGS, ...runnerOf(settings) };
    const good = { ...SETTINGS, prompt: "It's 'fine'", ...runnerOf({}) };
    const hostWith = (settings: Record<string, unknown>) =>
      new CheckerHost({
        model: lens,
        verifier: "security",
        repoDir: Deno.cwd(),
        settings,
        behaviors: {},
      });
    const refused = async (run: () => Promise<unknown>) => {
      const { message } = await assertRejects(run, Error, named);
      assertMatch(message, /settings_invalid/);
      return message;
    };
    const fresh = hostWith(bad);
    await refused(() => fresh.run("open"));
    const other = hostWith(bad);
    const subject = await other.item.advance("plan", "v1");
    await refused(() => other.check(subject));

    const host = hostWith(good);
    await host.run("open");
    await refused(() => host.run("repin", { settings: bad }));

    // As a version that did not refuse them has saved them.
    const saved = { ...good, ...runnerOf(settings) };
    const { attributes, ...record } = host.records.get("settings-main")!;
    host.records.set("settings-main", {
      ...record,
      attributes: { ...attributes, settings: saved },
    });
    const said = await refused(async () =>
      host.check(await host.item.advance("plan", "v1"))
    );
    await refused(() => host.run("open"));
    const [, name, value] = said.match(
      /run: swamp behavior run (\S+) repin --input ('.*') \[factory:/,
    )!;
    assertEquals(name, "wi-1-security");
    // A shell gives swamp just these settings, and they are accepted.
    const { stdout } = await new Deno.Command("sh", {
      args: ["-c", `printf %s ${value}`],
    }).output();
    const [, json] = new TextDecoder().decode(stdout).split(/^settings:json=/);
    const settingsAfter = JSON.parse(json);
    assertEquals(settingsAfter, { ...good, ...runnerOf(after) });
    await host.run("repin", { settings: settingsAfter });
  }
});

Deno.test("checker-lens: with reads: machine, and for another type of runner, more may be set", () => {
  const more = {
    additionalDirs: ["/srv/rules"],
    providerConfig: { claude: { allowedTools: ["Read"] } },
  };
  const type = "@swamp/agent-runner";
  assertEquals(
    problemsOf({ runner: { type, settings: more }, reads: "machine" }),
    [],
  );
  const own = { type: "@acme/runner", settings: { anything: 1, model: "x" } };
  assertEquals(
    problemsOf({ runner: own }).map(({ path }) => path.at(-1)),
    ["model"],
  );
  // A key that is in both places keeps the value that already counted.
  const settings = {
    runner: {
      type,
      settings: {
        providerConfig: {
          disallowedTools: ["Grep"],
          claude: { disallowedTools: ["Glob"] },
        },
      },
    },
  };
  assertEquals(repaired(settings, problemsOf(settings)), {
    runner: {
      type,
      settings: { providerConfig: { claude: { disallowedTools: ["Glob"] } } },
    },
  });
});
