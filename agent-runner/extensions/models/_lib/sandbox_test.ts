import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { dirname, join } from "jsr:@std/path@1.1.4";
import { gitDirs } from "./git_dirs.ts";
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
  await plant(places, "claude", CLAUDE);
  const given = options(places, "claude", more);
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
