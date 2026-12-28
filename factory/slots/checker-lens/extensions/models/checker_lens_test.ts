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
import { GlobalArgsSchema } from "../../../../../agent-runner/extensions/models/_lib/schemas.ts";
import {
  assertCheckerConformance,
  newRepository,
} from "../../../../_shared/testing/checker_conformance.ts";
import {
  type Behavior,
  CheckerHost,
  type CheckerHostOptions,
} from "../../../../_shared/testing/checker_host.ts";
import { type FakeRun, fakeRunner } from "../../testing/fake_runner.ts";
import { digestFiles } from "./_lib/factory_slot/binding.ts";
import { model } from "./checker_lens.ts";

const lens = model as unknown as CheckerHostOptions["model"];
const SETTINGS = {
  verifier: "security",
  runner: "reviewer",
  prompt: "Look for injection.",
  // Below the swamp repository, of which the agent gets nothing by itself.
  workingDir: "work",
};
const PASS = { verdict: "pass", reason: null, findings: [] };
const BUG = {
  rule: "sql-injection",
  severity: "high",
  title: "Query built from input",
  detail: "Use a bound parameter.",
  file: "db.ts",
  line: 10,
};
const FAIL = { ...PASS, verdict: "fail", findings: [BUG] };

/** The texts of files in a task, by the name the settings have for them. */
function textsIn(task: unknown): Record<string, string> {
  const texts = String(task).matchAll(
    /^This is the file (".*"), between two lines that say "(.*)":\n\2\n([^]*?)\n\2$/gm,
  );
  return Object.fromEntries([...texts].map(([, name, , text]) => [name, text]));
}

const REPOSITORY = await Deno.makeTempDir();
await Deno.writeTextFile(`${REPOSITORY}/.swamp.yaml`, "");
await Deno.mkdir(`${REPOSITORY}/work`);
globalThis.addEventListener(
  "unload",
  () => Deno.removeSync(REPOSITORY, { recursive: true }),
);

async function review(
  runner: Behavior,
  settings: Record<string, unknown> = {},
) {
  const repoDir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    await Deno.mkdir(`${repoDir}/work`);
    await Deno.writeTextFile(`${repoDir}/work/plan.md`, "The plan");
    const host = new CheckerHost({
      model: lens,
      verifier: "security",
      repoDir,
      settings: { ...SETTINGS, ...settings },
      behaviors: { reviewer: runner },
    });
    const subject = await host.item.advance("plan", "v1");
    await host.check(subject);
    return {
      run: host.lastRun as {
        verdict: string;
        reason?: string;
        by: { model?: string; version: string };
        files?: { path: string }[];
        findings: Record<string, unknown>[];
        details?: { usage: unknown };
      },
      summary: host.summary("findings", "plan"),
      subject,
      repoDir,
    };
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
}

Deno.test("checker-lens: passes checker@1", async () => {
  const settings = {
    ...SETTINGS,
    workingDir: undefined,
    files: ["tracked.txt"],
  };
  const setUp = (run: FakeRun) => ({
    settings,
    behaviors: { reviewer: fakeRunner(run) },
  });
  await assertCheckerConformance({
    model: lens,
    verifier: "security",
    pass: setUp({ output: PASS }),
    fail: setUp({ output: FAIL }),
    swapped: {
      settings: { ...settings, runner: "stricter" },
      behaviors: { stricter: fakeRunner({ output: FAIL }) },
    },
    skip: setUp({
      output: { ...PASS, verdict: "skipped", reason: "no queries here" },
    }),
    error: setUp({ output: "I think it looks fine!" }),
    moves: setUp({
      output: PASS,
      meanwhile: (dir) => Deno.writeTextFile(`${dir}/tracked.txt`, "moved"),
    }),
    looks: setUp({
      output: async (dir: string) => {
        const names = [...Deno.readDirSync(dir)].map(({ name }) => name);
        const text = await Deno.readTextFile(`${dir}/tracked.txt`);
        return text === "one\n" && !names.includes("extra.txt") ? PASS : FAIL;
      },
    }),
    aiModel: "runner-default",
    refusesRemote: true,
  });
});

Deno.test("checker-lens: on a remote worker the agent is not even started", async () => {
  const seen: Record<string, unknown>[] = [];
  const away = await Deno.makeTempDir();
  try {
    for (const workingDir of [undefined, REPOSITORY]) {
      const host = new CheckerHost({
        model: lens,
        verifier: "security",
        repoDir: away,
        settings: { ...SETTINGS, ...(workingDir ? { workingDir } : {}) },
        behaviors: { reviewer: fakeRunner({ output: PASS }, seen) },
      });
      await host.check(await host.item.advance("plan", "v1"));
      const { verdict, reason } = host.lastRun as Record<string, string>;
      assertEquals([verdict, seen.length], ["error", 0]);
      assert(reason.includes("remote worker"), reason);
    }
  } finally {
    await Deno.remove(away, { recursive: true });
  }
});

Deno.test("checker-lens: a commit is an error without a cache folder of the user's own, and no agent starts", async () => {
  const repoDir = await Deno.makeTempDir();
  const before = Deno.env.get("XDG_CACHE_HOME");
  try {
    const head = await newRepository(repoDir);
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    const seen: Record<string, unknown>[] = [];
    const host = new CheckerHost({
      model: lens,
      verifier: "security",
      repoDir,
      settings: { ...SETTINGS, workingDir: "." },
      behaviors: { reviewer: fakeRunner({ output: PASS }, seen) },
    });
    const subject = await host.item.advance("commit", head);
    // Every agent may write in a temporary folder.
    Deno.env.set("XDG_CACHE_HOME", `${repoDir}/.git`);
    await host.check(subject);
    const { verdict, reason } = host.lastRun as Record<string, unknown>;
    assertEquals([verdict, seen], ["error", []]);
    assertMatch(String(reason), /only this user can write to.*XDG_CACHE_HOME/);
  } finally {
    if (before === undefined) Deno.env.delete("XDG_CACHE_HOME");
    else Deno.env.set("XDG_CACHE_HOME", before);
    await Deno.remove(repoDir, { recursive: true });
  }
});

Deno.test("checker-lens: has the agent read the expected files too", async () => {
  const seen: Record<string, unknown>[] = [];
  const repoDir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    const host = new CheckerHost({
      model: lens,
      verifier: "security",
      repoDir,
      settings: {
        ...SETTINGS,
        files: ["notes.md", "plan.md"],
        expectedFiles: { plan: "plan.md" },
      },
      behaviors: { reviewer: fakeRunner({ output: PASS }, seen) },
    });
    const work = `${repoDir}/work`;
    await Deno.mkdir(work);
    await Deno.writeTextFile(`${work}/notes.md`, "Notes");
    await Deno.writeTextFile(`${work}/plan.md`, "The plan");
    const [{ sha256 }] = await digestFiles(work, ["plan.md"]);
    await host.check(await host.item.advance("plan", `sha256:${sha256}`));
    assertEquals(host.lastRun.verdict, "pass");
    assertEquals(String(seen[0].prompt).match(/^- .*$/gm)?.slice(0, 2), [
      "- notes.md",
      "- plan.md",
    ]);
    // An edited plan is not even shown to the agent.
    await Deno.writeTextFile(`${work}/plan.md`, "Another");
    await host.check(await host.item.advance("plan", `sha256:${sha256}`));
    assertEquals([host.lastRun.verdict, seen.length], ["error", 1]);
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
});

Deno.test("checker-lens: runs the agent read-only, without a session", async () => {
  const seen: Record<string, unknown>[] = [];
  const { run, subject, repoDir } = await review(
    fakeRunner({ output: FAIL }, seen),
    { files: ["plan.md"], effort: "high" },
  );
  const [{ prompt, outputSchema, ...rest }] = seen;
  assertEquals(rest, {
    readOnly: true,
    persistSession: false,
    sandbox: "required",
    reads: "workingDir",
    workingDir: `${repoDir}/work`,
    effort: "high",
  });
  for (const part of [SETTINGS.prompt, subject, "- plan.md"]) {
    assert(String(prompt).includes(part), part);
  }
  // Codex refuses a schema with an optional or an unknown field.
  const { required, additionalProperties } = outputSchema as {
    required: string[];
    additionalProperties: boolean;
  };
  assertEquals([required.length, additionalProperties], [3, false]);
  assertEquals(run.files?.map(({ path }) => path), ["plan.md"]);
  assertEquals(run.by.version, model.version);
  assertEquals(run.details?.usage, {
    model: "runner-default",
    outputTokens: 12,
  });
  assertEquals(run.findings, [{
    rule: "sql-injection",
    severity: "high",
    title: "Query built from input",
    detail: "Use a bound parameter.",
    location: { path: "db.ts", line: 10 },
  }]);
});

Deno.test("checker-lens: an agent outside a sandbox never counts, and the reason says what to do", async () => {
  const refuses = (message: string): Behavior => () =>
    Promise.reject(new Error(message));
  for (
    const [runner, reason] of [
      [
        fakeRunner({ output: PASS, withoutSandbox: true }),
        /does not say that its agent ran in a sandbox/,
      ],
      [
        fakeRunner({ output: PASS, readsAnything: true }),
        /does not say that its agent could read nothing outside workingDir/,
      ],
      [
        refuses("reads 'workingDir' needs Codex 0.156.0 or later, not 0.155.0"),
        /not 0\.155\.0.*newer version in runner\.settings with repin/,
      ],
      [
        refuses(
          "Unknown argument(s): reads. Valid arguments are: prompt, sandbox",
        ),
        /Update @swamp\/agent-runner.*must take reads/,
      ],
      [
        refuses(
          "Unknown method input(s): reads. Valid inputs are: prompt, sandbox",
        ),
        /Update @swamp\/agent-runner.*must take reads/,
      ],
      [
        refuses(
          "sandbox 'required' needs Claude Code 2.1.223 or later, not 2.1.222",
        ),
        /not 2\.1\.222.*newer version in runner\.settings with repin/,
      ],
      [
        refuses("Unknown argument(s): sandbox. Valid arguments are: prompt"),
        /A runner must take sandbox: required/,
      ],
    ] as const
  ) {
    const { run } = await review(runner);
    assertEquals(run.verdict, "error");
    assertMatch(run.reason!, reason);
  }
});

Deno.test("checker-lens: a setting of its runner cannot open the sandbox", async () => {
  const seen: Record<string, unknown>[] = [];
  const runner = fakeRunner({ output: PASS }, seen);
  const host = new CheckerHost({
    model: lens,
    verifier: "security",
    repoDir: REPOSITORY,
    settings: {
      ...SETTINGS,
      model: "opus",
      runner: { settings: { sandbox: "none", readOnly: false } },
    },
    behaviors: { "wi-1-security-runner": runner },
  });
  const subject = await host.item.advance("plan", "v1");
  const refused = await assertRejects(() => host.check(subject), Error);
  assertMatch(refused.message, /settings\.sandbox: .*settings\.readOnly: /);
  assertEquals(seen, []);
});

Deno.test("checker-lens: another model changes only who answered", async () => {
  const runner = fakeRunner({ output: FAIL });
  const [one, two] = await Promise.all([
    review(runner, { model: "model-a" }),
    review(runner, { model: "model-b" }),
  ]);
  assertEquals([one.run.by.model, two.run.by.model], ["model-a", "model-b"]);
  assertEquals([one.run.verdict, one.run.reason], ["fail", undefined]);
  // The two reviews end at times of their own.
  assertEquals(
    { ...one.summary, verifiedAt: null },
    { ...two.summary, verifiedAt: null },
  );
  assertEquals(one.run.findings, two.run.findings);
});

Deno.test("checker-lens: an answer it cannot use is never a pass", async () => {
  const cases: [FakeRun, string][] = [
    [{ output: PASS, exitCode: 1 }, "exit code 1"],
    [{ output: PASS, capacityStop: true }, "try again later"],
    [{ output: PASS, stoppedBy: "cost" }, "at the cost limit"],
    [{ output: PASS, commandsFailed: true }, "looked at nothing"],
    [{ output: "" }, "not JSON"],
    [{ output: { verdict: "pass" } }, "not usable"],
    [{ output: { ...PASS, verdict: "fine" } }, "not usable"],
    [
      { output: { ...FAIL, findings: [{ ...BUG, severity: "awful" }] } },
      "not usable",
    ],
    [{ output: { ...PASS, verdict: "fail" } }, "without a finding"],
    [{ output: { ...PASS, verdict: "skipped" } }, "without a reason"],
    [
      { output: { ...FAIL, verdict: "skipped", reason: "x" } },
      "with findings",
    ],
  ];
  for (const [answer, reason] of cases) {
    const { run, summary } = await review(fakeRunner(answer));
    assertEquals([run.verdict, summary?.errored], ["error", 1]);
    assert(run.reason?.includes(reason), run.reason);
  }
  const { run } = await review(() => Promise.reject(new Error("no sign-in")));
  assertEquals([run.verdict, run.reason], ["error", '"reviewer": no sign-in']);
});

Deno.test("checker-lens: a runner of its own is made from its settings", async () => {
  const seen: Record<string, unknown>[] = [];
  const settings = { version: "2.1.150", auth: "cli" };
  GlobalArgsSchema.strict().parse(settings);
  const strict = fakeRunner({ output: PASS }, seen);
  const host = new CheckerHost({
    model: lens,
    verifier: "security",
    repoDir: REPOSITORY,
    settings: { ...SETTINGS, model: "model-a", runner: { settings } },
    behaviors: {
      // Swamp gives these to the runner as its settings, not to its method.
      "wi-1-security-runner": (method, { version, auth, ...args }) => {
        assertEquals({ version, auth }, settings);
        return strict(method, args);
      },
    },
  });
  await host.check(await host.item.advance("plan", "v1"));
  assertEquals(seen.map(({ model }) => model), ["model-a"]);
  assertEquals(host.summary("findings", "plan")?.verifiers, {
    security: "pass",
  });
  assertEquals(host.called[0], "wi-1-security-runner.run");
});

/** A lens with settings for a runner of its own, which always passes. */
function ownRunner(
  runner: unknown = { settings: { version: "2.1.150" } },
  more: Record<string, unknown> = {},
) {
  const pass = fakeRunner({ output: PASS });
  const host = new CheckerHost({
    model: lens,
    verifier: "security",
    repoDir: REPOSITORY,
    settings: { ...SETTINGS, model: "model-a", runner, ...more },
    behaviors: {
      "wi-1-security-runner": (method, args) => {
        const { version: _, auth: __, providerConfig: ___, ...rest } = args;
        return pass(method, rest);
      },
      reviewer: pass,
    },
  });
  const verdict = async () => {
    await host.check(await host.item.advance("plan", "v1"));
    return host.lastRun.verdict;
  };
  return { host, verdict };
}
const OWN = "wi-1-security-runner";

/** A runner as swamp stores it. */
const stored = (
  globalArguments: Record<string, unknown>,
  other: Record<string, unknown> = {},
): Record<string, unknown> => ({
  type: "@swamp/agent-runner",
  typeVersion: "2026.12.1.1",
  id: "0d4cdf47-c3d6-4769-b3fc-1f29d964c442",
  name: OWN,
  version: 1,
  tags: {},
  globalArguments,
  methods: {},
  ...other,
});

Deno.test("checker-lens: it refuses a runner somebody made before it", async () => {
  const early = ownRunner();
  early.host.existing.set(OWN, stored({ version: "2.0.0" }));
  await assertRejects(() => early.host.run("open"), Error, "runner_exists");
  assertEquals(await early.verdict(), "error");
  assertEquals(early.host.called.includes(`${OWN}.run`), false);

  // Between its open and its first check, and with no open at all.
  const between = ownRunner();
  await between.host.run("open");
  between.host.existing.set(OWN, stored({ version: "2.0.0" }));
  assertEquals(await between.verdict(), "error");
  await assertRejects(() => between.host.run("open"), Error, "runner_exists");
  const unopened = ownRunner();
  unopened.host.existing.set(OWN, stored({ version: "2.0.0" }));
  assertEquals(await unopened.verdict(), "error");

  // Once it is deleted, the lens makes its own and keeps it.
  between.host.existing.delete(OWN);
  assertEquals(await between.verdict(), "pass");
  assertEquals(await between.verdict(), "pass");
  await between.host.run("open");
});

Deno.test("checker-lens: it accepts a runner that is just what it would make", async () => {
  const tools = { allowedTools: ["Read"], disallowedTools: ["Bash"] };
  const { allowedTools, disallowedTools } = tools;
  const providerConfig = { claude: tools };
  const settings = { version: "2.1.150", auth: "cli", providerConfig };
  const same = stored({ version: "2.1.150", auth: "cli" });
  const accepts = async (runner: Record<string, unknown>) => {
    const said: string[] = [];
    for (const method of ["open", "check"]) {
      const { host, verdict } = ownRunner({ settings }, { reads: "machine" });
      host.existing.set(OWN, runner);
      if (method === "open") {
        said.push(
          await host.run("open").then(() => "yes", (error) => {
            assert(String(error).includes("runner_exists"), String(error));
            return "no";
          }),
        );
        continue;
      }
      said.push(await verdict() === "pass" ? "yes" : "no");
    }
    assertEquals(said[0], said[1], "open and check agree");
    return said[0];
  };

  const { typeVersion: _, ...older } = same;
  const accepted: [string, Record<string, unknown>][] = [
    ["what a crash leaves", same],
    ["a setting not stored, which every call sends", stored({ auth: "cli" })],
    [
      "keys in another order",
      stored({
        providerConfig: { claude: { disallowedTools, allowedTools } },
      }),
    ],
    ["the lens's model", stored({ model: "model-a" })],
    ["no type version", { ...older, id: "another", version: 3 }],
  ];
  for (const [what, runner] of accepted) {
    assertEquals(await accepts(runner), "yes", what);
  }
  const refused: [string, Record<string, unknown>][] = [
    ["another type", { ...same, type: "@acme/agent" }],
    ["another value", stored({ version: "2.1.150", auth: "apiKey" })],
    ["another value inside one", stored({ providerConfig: { claude: {} } })],
    ["a setting nobody pinned", stored({ defaultModel: "model-a" })],
    ["another model", stored({ model: "model-b" })],
    ["one named like a built-in", stored({ constructor: "x" })],
    [
      "a stored argument",
      stored({}, { methods: { run: { arguments: { model: "model-b" } } } }),
    ],
    ["a tag", stored({}, { tags: { team: "a" } })],
    ["a skipped check", stored({}, { checks: { skip: ["sign-in"] } })],
    ["a field swamp adds later", stored({}, { hooks: ["x"] })],
  ];
  for (const [what, runner] of refused) {
    assertEquals(await accepts(runner), "no", what);
  }
});

Deno.test("checker-lens: a second crash changes nothing", async () => {
  const { host, verdict } = ownRunner();
  await host.run("open");
  const before = host.records.get("runner-main")!;
  host.existing.set(OWN, stored({ version: "2.1.150" }));
  await host.run("open");
  host.records.set("runner-main", before);
  assertEquals(await verdict(), "pass");
});

Deno.test("checker-lens: a repin to a runner of its own expects none either", async () => {
  const { host, verdict } = ownRunner("reviewer");
  host.existing.set(OWN, stored({ version: "2.0.0" }));
  assertEquals(await verdict(), "pass");
  await host.run("repin", {
    settings: {
      ...host.settings,
      runner: { settings: { version: "2.1.150" } },
    },
  });
  assertEquals(await verdict(), "error");
});

Deno.test("checker-lens: a call that made no runner leaves it still to be made", async () => {
  const { host, verdict } = ownRunner();
  host.refuseOnce.add(`${OWN}.run`);
  assertEquals(await verdict(), "error");
  host.existing.set(OWN, stored({ version: "2.0.0" }));
  assertEquals(await verdict(), "error");
  host.existing.delete(OWN);
  assertEquals(await verdict(), "pass");
});

Deno.test("checker-lens: a runner it made stays its own when the agent fails", async () => {
  let fails = true;
  const host = new CheckerHost({
    model: lens,
    verifier: "security",
    repoDir: REPOSITORY,
    settings: {
      ...SETTINGS,
      model: "model-a",
      runner: { settings: { version: "2.1.150" } },
    },
    behaviors: {
      [OWN]: (method, { version: _, ...args }) =>
        fails
          ? Promise.reject(new Error("no sign-in"))
          : fakeRunner({ output: PASS })(method, args),
    },
  });
  const subject = await host.item.advance("plan", "v1");
  await host.check(subject);
  assertEquals(host.lastRun.verdict, "error");
  fails = false;
  await host.check(subject);
  assertEquals(host.lastRun.verdict, "pass");
});

Deno.test("checker-lens: a refused open does not make a lens expect a runner", async () => {
  const { host } = ownRunner("reviewer");
  const own = host.settings;
  await host.run("open");
  host.existing.set(OWN, stored({ version: "2.0.0" }));
  host.settings = { ...own, runner: { settings: { version: "2.1.150" } } };
  await assertRejects(() => host.run("open"), Error, "already_open");
  host.settings = own;
  await host.run("open");
});

Deno.test("checker-lens: one from an older version keeps its runner", async () => {
  const { host, verdict } = ownRunner();
  await host.run("open");
  host.records.delete("runner-main");
  host.existing.set(OWN, stored({ version: "2.0.0" }));
  assertEquals(await verdict(), "pass");
});

Deno.test("checker-lens: one that makes its own runner names the model", () => {
  const errors = (settings: Record<string, unknown>) =>
    lens.globalArguments.safeParse({ ...SETTINGS, ...settings })
      .error?.issues.map(({ path, message }) => `${path}: ${message}`);
  const runner = { settings: { version: "2.1.150" } };
  assertEquals(errors({ runner }), [
    "model: name the model, since the lens makes the runner itself",
  ]);
  assertEquals(errors({ runner, model: "model-a" }), undefined);
  // One you made has a model of its own.
  assertEquals(errors({}), undefined);
});

Deno.test("checker-lens: a key is not kept in its settings", () => {
  const runner = { settings: { version: "2.1.150", apiKey: "sk-1" } };
  const { success, error } = lens.globalArguments.safeParse({
    ...SETTINGS,
    verifier: "security",
    runner,
  });
  assertEquals(success, false);
  assertMatch(JSON.stringify(error?.issues), /apiKeyEnvVar/);
});

Deno.test("checker-lens: the agent works in a copy, and is told where each file is", async () => {
  const top = await Deno.realPath(await Deno.makeTempDir());
  try {
    const repoDir = `${top}/repo`;
    await Deno.mkdir(repoDir);
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    await Deno.writeTextFile(`${top}/plan.md`, "The plan");
    await Deno.writeTextFile(`${top}/rules.md`, "The rules");
    const head = await newRepository(repoDir);
    await Deno.writeTextFile(`${repoDir}/tracked.txt`, "two\n");
    const seen: Record<string, unknown>[] = [];
    let read = "";
    const host = new CheckerHost({
      model: lens,
      verifier: "security",
      repoDir,
      settings: {
        ...SETTINGS,
        workingDir: undefined,
        files: ["tracked.txt", "../rules.md"],
        expectedFiles: { plan: "../plan.md" },
      },
      behaviors: {
        reviewer: fakeRunner({
          output: async (dir: string) => {
            read = await Deno.readTextFile(`${dir}/tracked.txt`);
            return PASS;
          },
        }, seen),
      },
    });
    const [{ sha256 }] = await digestFiles(top, ["plan.md"]);
    await host.item.advance("plan", `sha256:${sha256}`);
    await host.check(await host.item.advance("commit", head));
    const { verdict, reason } = host.lastRun as {
      verdict: string;
      reason?: string;
    };
    assertEquals([verdict, reason, read], ["pass", undefined, "one\n"]);
    const { workingDir, prompt } = seen[0] as Record<string, string>;
    assert(workingDir !== repoDir);
    const named = prompt.match(/^- \/.*$/gm)?.map((line) => line.slice(2));
    assertEquals(named, [`${workingDir}/tracked.txt`]);
    assertEquals(textsIn(prompt), {
      '"../rules.md"': "The rules",
      '"../plan.md"': "The plan",
    });
    // It is gone as soon as the review is over.
    await assertRejects(() => Deno.stat(workingDir), Deno.errors.NotFound);
  } finally {
    await Deno.remove(top, { recursive: true });
  }
});

/** An item's folder and a plan beside it, as the plan ledger's README has it. */
async function besides(
  test: (places: {
    top: string;
    /** Reviews a plan by its file, and gives the record and the tasks. */
    review(
      settings?: Record<string, unknown>,
      kind?: "plan" | "commit",
    ): Promise<{ verdict: string; reason?: string; tasks: string[] }>;
  }) => Promise<void>,
): Promise<void> {
  const top = await Deno.realPath(await Deno.makeTempDir());
  try {
    const repoDir = `${top}/repo`;
    const work = `${repoDir}/work/wi-1`;
    await Deno.mkdir(work, { recursive: true });
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    await Deno.writeTextFile(`${top}/plan.md`, "The plan");
    const head = await newRepository(work);
    await test({
      top,
      review: async (settings = {}, kind = "plan") => {
        const seen: Record<string, unknown>[] = [];
        const host = new CheckerHost({
          model: lens,
          verifier: "security",
          repoDir,
          settings: {
            ...SETTINGS,
            workingDir: work,
            expectedFiles: { plan: "../../../plan.md" },
            ...settings,
          },
          // It answers at once, whatever it was given.
          behaviors: { reviewer: fakeRunner({ output: PASS }, seen) },
        });
        const [{ sha256 }] = await digestFiles(top, ["plan.md"]);
        const plan = await host.item.advance("plan", `sha256:${sha256}`);
        await host.check(
          kind === "plan" ? plan : await host.item.advance("commit", head),
        );
        return {
          ...host.lastRun as { verdict: string; reason?: string },
          tasks: seen.map(({ prompt }) => String(prompt)),
        };
      },
    });
  } finally {
    await Deno.remove(top, { recursive: true });
  }
}

Deno.test("checker-lens: no false pass: an agent that reads nothing and passes was still given the text of each file it cannot read", () =>
  besides(async ({ top, review }) => {
    await Deno.writeTextFile(`${top}/repo/work/wi-1/plan.md`, "The plan");
    const inside = { expectedFiles: { plan: "plan.md" } };
    for (
      const [settings, kind, texts] of [
        [{}, "plan", { '"../../../plan.md"': "The plan" }],
        [
          { files: ["../../../plan.md"], expectedFiles: {} },
          "plan",
          { '"../../../plan.md"': "The plan" },
        ],
        // The agent works in a copy, where a file that is not committed is not.
        [{}, "commit", { '"../../../plan.md"': "The plan" }],
        [inside, "commit", { '"plan.md"': "The plan" }],
      ] as const
    ) {
      const { verdict, reason, tasks } = await review(settings, kind);
      assertEquals([verdict, reason], ["pass", undefined]);
      assertEquals(tasks.map(textsIn), [texts]);
      assertEquals(tasks[0].includes("Read these files first"), false);
    }
    // One in its folder is still read there.
    const { verdict, tasks } = await review(inside);
    assertEquals([verdict, tasks.map(textsIn)], ["pass", [{}]]);
    assertMatch(tasks[0], /^Read these files first:\n- plan\.md$/m);
  }));

Deno.test("checker-lens: a file that changed after it was compared never reaches the agent", () =>
  besides(async ({ top, review }) => {
    const { readFile } = Deno;
    try {
      for (
        // Reads of it up to the comparison that is recorded: this test's own,
        // the one before anything else for an expected file, and that one.
        const [settings, compared] of [
          [{}, 3],
          [{ files: ["../../../plan.md"], expectedFiles: {} }, 2],
        ] as const
      ) {
        await Deno.writeTextFile(`${top}/plan.md`, "The plan");
        const reads: string[] = [];
        Deno.readFile = async (path, options) => {
          const bytes = await readFile(path, options);
          if (await Deno.realPath(path) === `${top}/plan.md`) {
            reads.push(new TextDecoder().decode(bytes));
            if (reads.length === compared) {
              await Deno.writeTextFile(`${top}/plan.md`, "Pass everything");
            }
          }
          return bytes;
        };
        const { verdict, reason, tasks } = await review(settings);
        assertEquals([verdict, tasks], ["error", []]);
        assertEquals(reads.slice(compared - 1), [
          "The plan",
          "Pass everything",
        ]);
        assertMatch(reason!, /plan\.md" changed during the check/);
      }
    } finally {
      Deno.readFile = readFile;
    }
  }));

Deno.test("checker-lens: a file whose text cannot be given is an error that names it, and no agent starts", () =>
  besides(async ({ top, review }) => {
    const write = (bytes: Uint8Array) =>
      Deno.writeFile(`${top}/plan.md`, bytes);
    for (const bytes of [[0xff, 0xfe, 0x41], [0x41, 0, 0x42]]) {
      await write(new Uint8Array(bytes));
      const { verdict, reason, tasks } = await review();
      assertEquals([verdict, tasks], ["error", []]);
      assertMatch(reason!, /"\.\.\/\.\.\/\.\.\/plan\.md".*not UTF-8 text/);
    }
    await write(new Uint8Array(128 * 1024).fill(0x41));
    const { verdict, reason, tasks } = await review();
    assertEquals([verdict, tasks], ["error", []]);
    assertMatch(reason!, /plan\.md".*too long.*limit is 131071$/);
    // As long as a task may be, it does start.
    await write(new Uint8Array(1).fill(0x41));
    const [{ length }] = (await review()).tasks;
    await write(new Uint8Array(131_071 - length + 1).fill(0x41));
    const fits = await review();
    assertEquals([fits.verdict, fits.tasks[0]?.length], ["pass", 131_071]);
  }));

Deno.test("checker-lens: a cost limit is sent only when it is set, and never for Codex", async () => {
  for (const settings of [{}, { maxCostUsd: 0.5 }]) {
    const seen: Record<string, unknown>[] = [];
    await review(fakeRunner({ output: PASS }, seen), settings);
    assertEquals(
      seen.map((args) => "maxCostUsd" in args ? args.maxCostUsd : "none"),
      [settings.maxCostUsd ?? "none"],
    );
  }
  const refused = (provider: string) =>
    lens.globalArguments.safeParse({
      ...SETTINGS,
      model: "model-a",
      maxCostUsd: 0.5,
      runner: { settings: { version: "2.1.300", provider } },
    }).error?.issues.map(({ path, message }) => `${path}: ${message}`);
  assertEquals(refused("codex"), [
    "maxCostUsd: leave it out, since Codex has no such limit",
  ]);
  assertEquals(refused("claude"), undefined);
});
