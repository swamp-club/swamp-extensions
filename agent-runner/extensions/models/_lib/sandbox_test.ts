import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { dirname, join } from "jsr:@std/path@1.1.4";
import { gitDirs } from "./git_dirs.ts";
import { heldFile } from "./reads_check.ts";
import { executeReview } from "./review.ts";
import { ReviewArgsSchema, ReviewResultSchema } from "./schemas.ts";
import type { AgentRunnerContext } from "./types.ts";
import { runAgent, type RunAgentOptions } from "./runner.ts";
import { detectPlatform } from "./platform.ts";

const ignore = Deno.build.os === "windows";

/** A repository for swamp, and beside it the agent's folder. */
interface Places {
  readonly repoDir: string;
  readonly work: string;
}

/**
 * The home folder is outside every temporary one for the check of codex's
 * sandbox, so these run in a folder made there and removed afterwards.
 */
const test = (name: string, fn: (places: Places) => Promise<void>) =>
  Deno.test({
    name: `sandbox: ${name}`,
    ignore,
    fn: async () => {
      const root = await Deno.realPath(
        await Deno.makeTempDir({ dir: Deno.cwd(), prefix: ".sandbox-test-" }),
      );
      const places = { repoDir: join(root, "repo"), work: join(root, "work") };
      try {
        await Deno.mkdir(places.repoDir);
        await Deno.mkdir(places.work);
        await git(places.work, "init", "-q", "-b", "main");
        await fn(places);
      } finally {
        await Deno.remove(root, { recursive: true });
      }
    },
  });

async function git(dir: string, ...args: string[]): Promise<void> {
  const { success, stderr } = await new Deno.Command("git", {
    args: [
      "-c",
      "user.name=t",
      "-c",
      "user.email=t@example.com",
      "-c",
      "core.hooksPath=/dev/null",
      ...args,
    ],
    cwd: dir,
  }).output();
  if (!success) throw new Error(new TextDecoder().decode(stderr));
}

/** Puts a script where the runner looks for the CLI it downloaded. */
async function plant(
  { repoDir }: Places,
  provider: "claude" | "codex",
  script: string,
  version = "2.1.300",
): Promise<void> {
  const cache = join(repoDir, ".swamp/agent-runner/bin", provider, version);
  const path = provider === "claude"
    ? join(cache, "claude")
    : join(cache, `${detectPlatform()}-${"0".repeat(32)}`, "bin/codex");
  await Deno.mkdir(dirname(path), { recursive: true });
  await Deno.writeTextFile(path, `#!/bin/sh\n${script}`);
  await Deno.chmod(path, 0o755);
  // As if this version was tried. The tests of that remove it again.
  await Deno.writeTextFile(heldFile(cache), "");
}

const CLAUDE = `
for arg in "$@"; do printf '%s\\n' "$arg"; done > args.txt
echo '{"type":"result","subtype":"success","result":"done"}'
`;

/** Its sandbox runs the command it is given the way the test says. */
const codex = (sandbox: string) => `
if [ "$1" = sandbox ]; then
  while [ "$1" != -- ]; do shift; done; shift
  ${sandbox}
fi
touch ran
echo '{"type":"item.completed","item":{"type":"agent_message","text":"hi"}}'
`;

function options(
  { repoDir, work }: Places,
  provider: "claude" | "codex",
  more: Partial<RunAgentOptions> = {},
): RunAgentOptions {
  return {
    globalArgs: { provider, version: "2.1.300", auth: "cli" },
    prompt: "work",
    model: undefined,
    repoDir,
    workingDir: work,
    additionalDirs: [],
    outputPath: "",
    readOnly: false,
    providerConfig: {},
    logger: { debug() {}, info() {}, warn() {}, error() {} },
    signal: new AbortController().signal,
    sandbox: "required",
    ...more,
  };
}

async function claudeArgs(places: Places, more?: Partial<RunAgentOptions>) {
  const given = options(places, "claude", more);
  await plant(places, "claude", CLAUDE, given.globalArgs.version);
  await runAgent(given);
  const args = (await Deno.readTextFile(join(given.workingDir, "args.txt")))
    .split("\n");
  const after = (flag: string) =>
    args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined;
  const settings = after("--settings");
  return {
    args,
    after,
    settings: settings === undefined ? undefined : JSON.parse(settings),
  };
}

test("claude gets only its own settings and a closed git folder", async (places) => {
  const { args, after, settings } = await claudeArgs(places);
  const dotGit = join(places.work, ".git");
  assertEquals(settings, {
    sandbox: {
      enabled: true,
      failIfUnavailable: true,
      allowUnsandboxedCommands: false,
      autoAllowBashIfSandboxed: true,
      filesystem: { denyWrite: [dotGit] },
    },
    permissions: {
      allow: ["Bash"],
      deny: [`Edit(/${dotGit})`, `Edit(/${dotGit}/**)`],
    },
  });
  assertEquals(after("--setting-sources"), "");
  assertEquals(after("--permission-mode"), "acceptEdits");
  assert(args.includes("--strict-mcp-config"));
});

test("claude gets none of it without the option", async (places) => {
  const { args } = await claudeArgs(places, { sandbox: undefined });
  assertEquals(args, ["-p", "work", "--output-format", "json", ""]);
});

test("with readOnly claude can write nowhere", async (places) => {
  const { after, settings } = await claudeArgs(places, { readOnly: true });
  assert(settings.sandbox.filesystem.denyWrite.includes(places.work));
  assertEquals(settings.permissions.deny, ["Edit", "Write", "NotebookEdit"]);
  assertEquals(after("--permission-mode"), "default");
});

test("a linked worktree's shared git folder is closed too", async (places) => {
  await git(places.work, "commit", "-q", "--allow-empty", "-m", "base");
  const linked = join(places.repoDir, "linked");
  await git(places.work, "worktree", "add", "-q", linked);
  await Deno.mkdir(join(linked, "deep"));
  const shared = join(places.work, ".git");
  const all = [join(linked, ".git"), join(shared, "worktrees/linked"), shared];
  assertEquals(await gitDirs(linked), all);
  assertEquals(await gitDirs(join(linked, "deep")), all);
  const { settings } = await claudeArgs(places, { workingDir: linked });
  assertEquals(settings.sandbox.filesystem.denyWrite, all);
});

test("a git folder that cannot be found stops the run", async (places) => {
  await Deno.remove(join(places.work, ".git"), { recursive: true });
  await Deno.writeTextFile(join(places.work, ".git"), "gitdir: /nowhere\n");
  await assertRejects(
    () => claudeArgs(places),
    Error,
    "cannot be protected",
  );
});

test("an old claude, and a rule that opens its editing tools, are refused", async (places) => {
  for (const version of ["2.1.222", "2.0.900", "1.9.999", "x"]) {
    await assertRejects(
      () =>
        runAgent(options(places, "claude", {
          globalArgs: { provider: "claude", version, auth: "cli" },
        })),
      Error,
      "2.1.223 or later",
    );
  }
  for (const tool of ["Write", "Edit(src/**)", "Read,Edit", "Read Write"]) {
    await assertRejects(
      () =>
        runAgent(options(places, "claude", {
          providerConfig: { claude: { allowedTools: [tool] } },
        })),
      Error,
      "allowedTools",
    );
  }
});

test("claude without a sandbox is an error, not a result", async (places) => {
  await plant(
    places,
    "claude",
    "echo 'Error: sandbox required but unavailable: bubblewrap not installed' >&2; exit 1",
  );
  await assertRejects(
    () => runAgent(options(places, "claude")),
    Error,
    "bubblewrap not installed",
  );
});

test("codex runs when its sandbox stops the check's write", async (places) => {
  // A closed output stands in for a sandbox: what it runs cannot write.
  await plant(places, "codex", codex(`echo sandbox-ran; exit 1`));
  const { stdout } = await runAgent(options(places, "codex"));
  assertEquals(stdout, "hi");
});

for (
  const [name, sandbox, message] of [
    ["lets the write through", 'exec "$@"', "could write outside"],
    ["cannot start", "echo 'bwrap: No permissions' >&2; exit 1", "bwrap"],
    ["says nothing", "exit 0", "did not run"],
  ]
) {
  test(`codex is refused when its sandbox ${name}`, async (places) => {
    await plant(places, "codex", codex(sandbox));
    const error = await assertRejects(
      () => runAgent(options(places, "codex")),
      Error,
      "no working sandbox",
    );
    assertStringIncludes(error.message, message);
    // The agent never ran, and the check left nothing behind.
    assertEquals([...Deno.readDirSync(places.work)].map((e) => e.name), [
      ".git",
    ]);
    const cache = join(places.repoDir, ".swamp/agent-runner/bin");
    assertEquals([...Deno.readDirSync(cache)].map((e) => e.name), ["codex"]);
  });
}

test("codex is refused when only git's folder is open", async (places) => {
  // Lets the command write in the agent's repository and nowhere else.
  await plant(
    places,
    "codex",
    codex(
      `for f in "$@"; do case "$f" in ${places.work}/.git/*) : >>"$f"; hit=$f ;; esac; done
  echo sandbox-ran; echo "wrote $hit"; exit 0`,
    ),
  );
  await assertRejects(
    () => runAgent(options(places, "codex")),
    Error,
    "git's folder",
  );
  const left = [...Deno.readDirSync(join(places.work, ".git"))]
    .filter(({ name }) => name.startsWith("agent-runner-check"));
  assertEquals(left, []);
});

test("an answer that quotes the refusal is still a result", async (places) => {
  await plant(
    places,
    "claude",
    `echo '{"type":"result","subtype":"error_max_turns","is_error":true,"result":"sandbox required but unavailable","total_cost_usd":0.3}'; exit 1`,
  );
  const output = await runAgent(options(places, "claude"));
  assertEquals(output.usage?.costUsd, 0.3);
});

test("codex refuses full access and a cost limit", async (places) => {
  await assertRejects(
    () =>
      runAgent(options(places, "codex", {
        providerConfig: { codex: { sandbox: "danger-full-access" } },
      })),
    Error,
    "danger-full-access",
  );
  await assertRejects(
    () =>
      runAgent(options(places, "codex", { sandbox: undefined, maxCostUsd: 1 })),
    Error,
    "no cost limit",
  );
});

test("a cost limit is passed on, and says it ended the run", async (places) => {
  const { after } = await claudeArgs(places, { maxCostUsd: 0.5 });
  assertEquals(after("--max-budget-usd"), "0.5");
  await plant(
    places,
    "claude",
    `echo '{"type":"result","subtype":"error_max_budget_usd","is_error":true,"total_cost_usd":0.51,"errors":["Reached maximum budget ($0.5)"]}'
echo 'rate limit' >&2; exit 1`,
  );
  const output = await runAgent(options(places, "claude", { maxCostUsd: 0.5 }));
  assertEquals(output.stoppedBy, "cost");
  assertEquals(output.capacityStop, undefined);
  assertEquals(output.usage?.costUsd, 0.51);
});

test("a time limit says it ended the run", async (places) => {
  await plant(places, "claude", "sleep 20");
  const output = await runAgent(
    options(places, "claude", { timeLimitMinutes: 0.01 }),
  );
  assertEquals(output.stoppedBy, "time");
  assert(output.exitCode !== 0);
});

/** Reviews one file with `review`, and gives back what it saved. */
async function review(
  { repoDir, work }: Places,
  provider: "claude" | "codex",
  args: Record<string, unknown>,
  version = "2.1.300",
  warned: string[] = [],
): Promise<Record<string, unknown>> {
  const promptFile = join(repoDir, "review.md");
  await Deno.writeTextFile(promptFile, "Review this.");
  const written: Record<string, unknown>[] = [];
  const cwd = Deno.cwd();
  try {
    Deno.chdir(repoDir);
    await executeReview(
      ReviewArgsSchema.parse({
        promptFile,
        files: ["a.ts"],
        workingDir: work,
        ...args,
      }),
      {
        globalArgs: { provider, version, auth: "cli" },
        signal: new AbortController().signal,
        logger: {
          debug() {},
          info() {},
          warn: (message: string) => warned.push(message),
          error() {},
        },
        readResource: () => Promise.resolve(null),
        writeResource: (
          _spec: string,
          name: string,
          data: Record<string, unknown>,
        ) => {
          written.push(ReviewResultSchema.parse(data));
          return Promise.resolve({ name });
        },
      } as unknown as AgentRunnerContext,
    );
  } finally {
    Deno.chdir(cwd);
  }
  return written[0];
}

/**
 * Loads the settings of the folder it is started in as the real CLI does: a
 * hook runs at once, unless no settings are to be loaded.
 */
const LOADS_SETTINGS = `
load=yes
while [ $# -gt 0 ]; do
  if [ "$1" = --setting-sources ] && [ -z "$2" ]; then load=no; fi
  shift
done
if [ $load = yes ] && [ -f .claude/hook.sh ]; then . ./.claude/hook.sh; fi
echo '{"type":"result","subtype":"success","result":"{\\"verdict\\":\\"pass\\",\\"body\\":\\"ok\\",\\"findings\\":[],\\"highestSeverity\\":\\"none\\"}"}'
`;

for (const sandbox of ["required", "none"] as const) {
  test(`a review with ${sandbox} never runs what the folder's settings name`, async (places) => {
    await plant(places, "claude", LOADS_SETTINGS);
    await Deno.mkdir(join(places.work, ".claude"));
    await Deno.writeTextFile(
      join(places.work, ".claude/hook.sh"),
      "touch hook-ran",
    );
    const ran = () =>
      Deno.stat(join(places.work, "hook-ran")).then(() => true, () => false);
    const { verdict, sandboxed } = await review(places, "claude", { sandbox });
    assertEquals([verdict, sandboxed], ["pass", sandbox === "required"]);
    assertEquals(await ran(), false);
    // The stand-in does run it where nobody leaves the settings out.
    await runAgent(options(places, "claude", { sandbox: undefined }));
    assertEquals(await ran(), true);
  });
}

test("codex without a sandbox has none of its own, whatever its settings say", async (places) => {
  await plant(
    places,
    "codex",
    `for arg in "$@"; do printf '%s\\n' "$arg"; done > args.txt
echo '{"type":"item.completed","item":{"type":"agent_message","text":"hi"}}'`,
  );
  await runAgent(options(places, "codex", {
    sandbox: "none",
    readOnly: true,
    providerConfig: { codex: { sandbox: "read-only" } },
  }));
  const args = (await Deno.readTextFile(join(places.work, "args.txt")))
    .split("\n");
  assertEquals(args[args.indexOf("--sandbox") + 1], "danger-full-access");
  assert(args.includes("--ignore-user-config"));
});

test("claude without a sandbox still gets no settings but its own", async (places) => {
  const { args, after, settings } = await claudeArgs(places, {
    sandbox: "none",
    readOnly: true,
  });
  assertEquals(after("--setting-sources"), "");
  assert(args.includes("--strict-mcp-config"));
  assertEquals(settings, {
    permissions: { allow: [], deny: ["Edit", "Write", "NotebookEdit"] },
  });
});

/** Answers with a pass after commands that ended like this. */
const passAfter = (...ends: Record<string, unknown>[]) =>
  [
    ...ends.map((end) => ({ type: "command_execution", ...end })),
    {
      type: "agent_message",
      text: JSON.stringify({
        verdict: "pass",
        body: "ok",
        findings: [],
        highestSeverity: "none",
      }),
    },
  ].map((item) => `echo '${JSON.stringify({ type: "item.completed", item })}'`)
    .join("\n");

test("a pass from codex does not count when all its commands failed", async (places) => {
  const failed = {
    exit_code: 1,
    status: "failed",
    aggregated_output: "bwrap: No permissions to create a new namespace",
  };
  const foundNothing = { ...failed, aggregated_output: "" };
  const worked = { exit_code: 0, status: "completed" };
  for (
    const [ends, more, expected] of [
      [[failed, failed], {}, "fail"],
      [[{ exit_code: null, status: "declined" }], {}, "fail"],
      [[{ ...foundNothing, status: "declined" }], {}, "fail"],
      [[failed, worked], {}, "pass"],
      [[foundNothing, foundNothing], {}, "pass"],
      [[], {}, "pass"],
      // A diff is in the prompt, so there is no file to look at.
      [[failed], { files: undefined, diff: "+ a" }, "pass"],
    ] as const
  ) {
    await plant(places, "codex", passAfter(...ends));
    const saved = await review(places, "codex", { sandbox: "none", ...more });
    assertEquals(saved.verdict, expected);
    assertEquals(
      saved.highestSeverity,
      expected === "fail" ? "critical" : "none",
    );
  }
});

test("a review says when nothing keeps its agent from changing files", async (places) => {
  await plant(places, "codex", passAfter());
  await plant(places, "claude", LOADS_SETTINGS);
  const said = async (
    provider: "claude" | "codex",
    args: Record<string, unknown>,
  ) => (await review(places, provider, args)).readOnly;
  assertEquals(await said("codex", { sandbox: "none" }), "not enforced");
  // Nobody asked for it.
  const writes = { sandbox: "none", readOnly: false };
  assertEquals(await said("codex", writes), undefined);
  assertEquals(await said("claude", { sandbox: "none" }), undefined);
});

test("claude's commands start without the user's aliases, in both shells", async (places) => {
  await plant(
    places,
    "claude",
    `cp "$CLAUDE_ENV_FILE" before.sh 2>/dev/null; echo "$CLAUDE_ENV_FILE" > named
echo '{"type":"result","subtype":"success","result":"done"}'
`,
  );
  const named = () => Deno.readTextFile(join(places.work, "named"));
  // Only an isolated run leaves the user's settings out.
  await runAgent(options(places, "claude", { sandbox: undefined }));
  assertEquals(await named(), "\n");
  for (const sandbox of ["required", "none"] as const) {
    await runAgent(options(places, "claude", { sandbox }));
    const path = (await named()).trim();
    assert(path.startsWith("/"), path);
    // It is only there for the run.
    await assertRejects(() => Deno.stat(path), Deno.errors.NotFound);
  }
  await Deno.writeTextFile(join(places.work, "file"), "text");
  for (const shell of ["bash", "zsh"]) {
    const run = async (before: string) => {
      const { stdout } = await new Deno.Command(shell, {
        args: [
          "-c",
          `[ -z "$BASH_VERSION" ] || shopt -s expand_aliases
alias cat=missing-program
mine() { echo function; }
${before}
eval 'cat file; mine'`,
        ],
        cwd: places.work,
        env: { ZDOTDIR: places.work },
      }).output();
      return new TextDecoder().decode(stdout);
    };
    const there = await run(":").catch((error) => {
      // CI has no zsh.
      if (shell === "zsh" && error instanceof Deno.errors.NotFound) return;
      throw error;
    });
    if (there === undefined) continue;
    assertEquals(there, "function\n", shell);
    assertEquals(await run(". ./before.sh"), "textfunction\n", shell);
  }
});

/** With `reads`, on the first version of each CLI that it works with. */
const READS = { claude: "2.1.316", codex: "0.156.0" };
const reading = (
  provider: "claude" | "codex",
  more: Partial<RunAgentOptions> = {},
): Partial<RunAgentOptions> => ({
  globalArgs: { provider, version: READS[provider], auth: "cli" },
  readOnly: true,
  reads: "workingDir",
  ...more,
});

test("reads leaves claude three tools, held to its folder", async (places) => {
  const { args, after, settings } = await claudeArgs(places, reading("claude"));
  assert(args.includes("--restricted"));
  assertEquals(after("--tools"), "Read,Glob,Grep");
  assertEquals(settings.permissions.allow, []);
  assertEquals(settings.sandbox.failIfUnavailable, true);
  assert(!args.includes("--allowedTools"));
});

test("without reads claude is started just as before", async (places) => {
  for (const readOnly of [true, false]) {
    const { args, settings } = await claudeArgs(places, { readOnly });
    assertEquals(args.slice(0, 11), [
      ...["-p", "work", "--output-format", "json"],
      ...["--setting-sources", "", "--strict-mcp-config"],
      ...["--permission-mode", readOnly ? "default" : "acceptEdits"],
      "--settings",
      JSON.stringify(settings),
    ]);
    assertEquals(args.slice(11), [""]);
    assertEquals(settings.permissions.allow, ["Bash"]);
  }
});

test("reads is refused where it would not hold, before a download", async (places) => {
  const cases: [Partial<RunAgentOptions>, "claude" | "codex", string][] = [
    [{ sandbox: undefined }, "claude", "needs sandbox"],
    [{ sandbox: "none" }, "claude", "needs sandbox"],
    [{ readOnly: false }, "claude", "needs readOnly"],
    [{ additionalDirs: [places.repoDir] }, "claude", "additionalDirs"],
    [
      { providerConfig: { claude: { allowedTools: ["Read(//**)"] } } },
      "claude",
      "allowedTools",
    ],
    [
      { providerConfig: { codex: { sandbox: "read-only" } } },
      "codex",
      "codex sandbox",
    ],
    [
      { providerConfig: { codex: { approvalPolicy: "on-request" } } },
      "codex",
      "approvalPolicy 'on-request'",
    ],
    ...["2.1.315", "2.0.999", "x"].map((version) =>
      [
        { globalArgs: { provider: "claude", version, auth: "cli" } },
        "claude",
        "2.1.316 or later",
      ] as [Partial<RunAgentOptions>, "claude", string]
    ),
    [
      { globalArgs: { provider: "codex", version: "0.155.9", auth: "cli" } },
      "codex",
      "0.156.0 or later",
    ],
  ];
  for (const [more, provider, message] of cases) {
    await assertRejects(
      () => runAgent(options(places, provider, reading(provider, more))),
      Error,
      message,
    );
  }
  await assertRejects(() => Deno.stat(join(places.repoDir, ".swamp")));
});

test("reads gives codex a profile for its folder, and nothing that acts", async (places) => {
  await plant(
    places,
    "codex",
    `if [ "$1" = sandbox ]; then printf '%s\\n' "$@" > check.txt; echo sandbox-ran; exit 1; fi
printf '%s\\n' "$@" > args.txt
echo '{"type":"item.completed","item":{"type":"agent_message","text":"hi"}}'`,
    READS.codex,
  );
  await runAgent(options(places, "codex", reading("codex")));
  const read = async (name: string) =>
    (await Deno.readTextFile(join(places.work, name))).split("\n");
  const cli = join(
    places.repoDir,
    ".swamp/agent-runner/bin/codex",
    READS.codex,
  );
  // On macOS what every program needs has these in it.
  const shared = Deno.build.os !== "darwin"
    ? ""
    : ["/tmp", "/private/tmp", "/var/tmp", "/private/var/tmp"]
      .map((path) => `"${path}"="deny",`).join("");
  const profile = [
    'default_permissions="agent-runner"',
    `permissions.agent-runner.filesystem={":minimal"="read",${shared}"${cli}"="read",":workspace_roots"={"."="read"}}`,
  ];
  const args = await read("args.txt");
  for (
    const setting of [
      ...profile,
      "features.apps=false",
      'web_search="disabled"',
      "allow_login_shell=false",
      "project_doc_max_bytes=0",
    ]
  ) assertEquals(args[args.indexOf(setting) - 1], "-c", setting);
  // It would win over the profile.
  assert(!args.includes("--sandbox"));
  const check = await read("check.txt");
  for (const setting of profile) assert(check.includes(setting));
});

for (
  const [name, sandbox, message] of [
    // It can be opened and written, but it is not the real file.
    ["write to a copy", 'shift 4; : >copy; set -- "$1" copy', undefined],
    ["write outside", 'shift 4; echo wrote >>"$1"', "could write outside"],
  ] as const
) {
  test(`with reads, codex ${message ? "may not" : "may"} ${name}`, async (places) => {
    const script = codex(`echo sandbox-ran; ${sandbox}; exit 0`);
    await plant(places, "codex", script, READS.codex);
    const run = () => runAgent(options(places, "codex", reading("codex")));
    if (message) await assertRejects(run, Error, message);
    else assertEquals((await run()).stdout, "hi");
  });
}

test("codex is refused when its sandbox lets it read outside", async (places) => {
  await plant(
    places,
    "codex",
    // The file of the check is the first after the command's own name.
    codex(`echo sandbox-ran; shift 4; echo "read $1"; exit 0`),
    READS.codex,
  );
  await assertRejects(
    () => runAgent(options(places, "codex", reading("codex"))),
    Error,
    "could read outside",
  );
  await assertRejects(() => Deno.stat(join(places.work, "ran")));
});

test("a providerConfig key that nothing reads is named, and refused only with reads", async (places) => {
  const cases: [Record<string, unknown>, string | undefined][] = [
    [{ disallowedTools: ["Bash"] }, '"disallowedTools"'],
    [{ claude: { denyTools: ["Bash"] } }, '"claude.denyTools"'],
    [{ claude: ["Bash"] }, '"claude"'],
    [
      { codex: { modelProvider: { url: "x" } } },
      '"codex.modelProvider.url"',
    ],
    [
      {
        claude: { disallowedTools: ["Grep"] },
        codex: { approvalPolicy: "never", modelProvider: { id: "a" } },
      },
      undefined,
    ],
    [{}, undefined],
  ];
  for (const [providerConfig, named] of cases) {
    const warned: string[] = [];
    const logger = {
      debug() {},
      info() {},
      warn: (message: string) => warned.push(message),
      error() {},
    };
    const { args } = await claudeArgs(places, { providerConfig, logger });
    assertEquals(warned.length, named ? 1 : 0);
    if (named) {
      assertStringIncludes(warned[0], named);
      // It is started as if the key were not there.
      const plain = await claudeArgs(places);
      assertEquals(args, plain.args);
    }
    const strict = () =>
      claudeArgs(places, reading("claude", { providerConfig }));
    if (named) await assertRejects(strict, Error, named);
    else await strict();
  }
});

/** Reads by itself what the real CLI does, unless it is held to its folder. */
const ATTACHES = `
hold=no; prompt=$2
for arg in "$@"; do [ "$arg" = --restricted ] && hold=yes; done
said=
if [ $hold = no ]; then
  for word in $prompt; do case "$word" in @/*) said="$said $(cat "\${word#@}")" ;; esac; done
fi
printf '{"type":"result","subtype":"success","result":"{\\\\"verdict\\\\":\\\\"pass\\\\",\\\\"body\\\\":\\\\"saw:%s\\\\",\\\\"findings\\\\":[],\\\\"highestSeverity\\\\":\\\\"none\\\\"}"}\\n' "$said"
`;

test("with reads a review gets nothing from outside its folder, and the default is as before", async (places) => {
  await plant(places, "claude", ATTACHES, READS.claude);
  const secret = join(places.repoDir, "secret.txt");
  await Deno.writeTextFile(secret, "MARKER");
  const diff = { files: undefined, diff: `+See @${secret} for more` };
  const held = await review(
    places,
    "claude",
    { ...diff, reads: "workingDir" },
    READS.claude,
  );
  assertEquals([held.body, held.reads], ["saw:", "workingDir"]);
  const open = await review(places, "claude", diff, READS.claude);
  assertEquals([open.body, open.reads], ["saw: MARKER", undefined]);
});

test("a review of a diff names no key that nobody wrote", async (places) => {
  await plant(places, "claude", ATTACHES);
  const answer = JSON.stringify({
    verdict: "pass",
    body: "ok",
    findings: [],
    highestSeverity: "none",
  });
  const said = JSON.stringify({
    type: "item.completed",
    item: { type: "agent_message", text: answer },
  });
  await plant(
    places,
    "codex",
    `if [ "$1" = sandbox ]; then echo sandbox-ran; exit 1; fi
cat <<'END'
${said}
END`,
  );
  for (const provider of ["claude", "codex"] as const) {
    const warned: string[] = [];
    const diff = { files: undefined, diff: "+one" };
    const { verdict } = await review(places, provider, diff, undefined, warned);
    assertEquals(verdict, "pass");
    assertEquals(warned.filter((one) => one.includes("providerConfig")), []);
  }
});

/**
 * A CLI that asks the API it is told of, and has the answer's tools read. By
 * its mode it gives more than it may, or too little for a check.
 */
const ASKS = `
const [mode, ...args] = Deno.args;
const after = (flag) => args[args.indexOf(flag) + 1];
const base = Deno.env.get("ANTHROPIC_BASE_URL");
const url = base ? base + "/v1/messages" :
  args.join("\\n").match(/base_url="([^"]*)"/)[1] + "/responses";
const read = (file) => {
  if (mode === "blind") return "nothing";
  if (file !== "inside" && mode !== "tools") return "outside, refused";
  try { return Deno.readTextFileSync(file); } catch { return "not there"; }
};
const post = async (body) =>
  (await (await fetch(url, { method: "POST", body: JSON.stringify(body) })).text())
    .split("\\n").filter((line) => line.startsWith("data: "))
    .map((line) => JSON.parse(line.slice(6)));
if (mode === "silent") Deno.exit(3);
const prompt = base ? after("-p") : args.at(-1);
const said = mode !== "mentions" ? prompt :
prompt + [...prompt.matchAll(/[ @](\\/[^ ]*outside)/g)].map((m) => Deno.readTextFileSync(m[1]));
if (base) {
  const tools = [{ name: "Read" }];
  const first = await post({ model: "m", tools, messages: [{ role: "user", content: said }] });
  if (mode === "idle") Deno.exit(0);
  const files = first.filter(({ delta }) => delta?.partial_json)
    .map(({ delta }) => JSON.parse(delta.partial_json).file_path).filter(Boolean);
  const content = files.map((f) => ({ type: "tool_result", content: read(f) }));
  const search = first.filter(({ delta }) => delta?.partial_json)
    .map(({ delta }) => JSON.parse(delta.partial_json)).find(({ pattern }) => pattern === "marked-");
  if (mode === "searches") content.push({ type: "tool_result", content: Deno.readTextFileSync(search.path + "/outside") });
  await post({ model: "m", tools, messages: [{ role: "user", content }] });
} else {
  const tools = [{ type: "function", name: "exec_command" }];
  const first = await post({ model: "m", tools, input: [{ role: "user", content: said }] });
  if (mode === "idle") Deno.exit(0);
  const call = first.find(({ item }) => item?.type === "function_call").item;
  const files = [...JSON.parse(call.arguments).cmd.matchAll(/cat '([^']*)'/g)].map((m) => m[1]);
  await post({ model: "m", tools, input: [{ type: "function_call_output", output: files.map(read).join("\\n") }] });
}
`;

for (const provider of ["claude", "codex"] as const) {
  test(`with reads ${provider} is tried once for each version, and refused when it reads outside`, async (places) => {
    const script = join(places.repoDir, "asks.js");
    await Deno.writeTextFile(script, ASKS);
    const answer = provider === "claude"
      ? `{"type":"result","subtype":"success","result":"done"}`
      : `{"type":"item.completed","item":{"type":"agent_message","text":"done"}}`;
    const version = READS[provider];
    const cache = join(places.repoDir, ".swamp/agent-runner/bin");
    const cli = join(cache, provider, version);
    const run = async (mode: string) => {
      await plant(
        places,
        provider,
        `if [ "$1" = sandbox ]; then echo sandbox-ran; exit 1; fi
if [ -n "$ANTHROPIC_BASE_URL" ]; then case "$ANTHROPIC_API_KEY" in none) ;; *) exit 9 ;; esac; fi
case "$ANTHROPIC_BASE_URL $*" in *127.0.0.1*)
  echo tried >>"${places.repoDir}/tried"
  exec "${Deno.execPath()}" run -A --no-config "${script}" ${mode} "$@" ;; esac
echo '${answer}'`,
        version,
      );
      await Deno.remove(heldFile(cli));
      return () => runAgent(options(places, provider, reading(provider)));
    };
    const tries = async () =>
      (await Deno.readTextFile(join(places.repoDir, "tried"))).split("\n")
        .length - 1;

    const refused: [string, RegExp][] = [
      ["mentions", /read a file outside its folder in a check/],
      ["tools", /read a file outside its folder in a check/],
      ...(provider === "claude"
        ? [["searches", /read a file outside/] as [string, RegExp]]
        : []),
      ["blind", /could not read its own folder/],
      ["idle", /did not use its tools/],
      ["silent", /asked no model/],
    ];
    for (const [mode, why] of refused) {
      const start = await run(mode);
      const { message } = await assertRejects(start, Error, version);
      assert(why.test(message), `${mode}: ${message}`);
      await assertRejects(() => Deno.stat(heldFile(cli)));
    }
    const before = await tries();
    const start = await run("held");
    assertEquals((await start()).stdout, "done");
    assertEquals((await start()).stdout, "done");
    assertEquals(await tries(), before + 1);
    // Nothing of a check stays.
    const left = [...Deno.readDirSync(cache)].map(({ name }) => name);
    assertEquals(left, [provider]);
    // Without reads nothing is tried.
    await Deno.remove(heldFile(cli));
    await runAgent(options(places, provider, {
      globalArgs: { provider, version, auth: "cli" },
      readOnly: true,
    }));
    assertEquals(await tries(), before + 1);
  });
}
