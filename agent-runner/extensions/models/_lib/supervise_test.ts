import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import { detectPlatform } from "./platform.ts";
import { runSupervised, type SupervisedOptions } from "./supervise.ts";

const ignore = Deno.build.os === "windows";

async function inTempDir(fn: (dir: string) => Promise<void>): Promise<void> {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    await fn(dir);
  } finally {
    // Whatever a failed test left running stops by itself; see WRITER.
    await Deno.remove(dir, { recursive: true });
  }
}

const test = (name: string, fn: (dir: string) => Promise<void>) =>
  Deno.test({ name: `supervise: ${name}`, ignore, fn: () => inTempDir(fn) });

const env = { PATH: "/usr/bin:/bin" };

function options(
  cwd: string,
  args: string[],
  more: Partial<SupervisedOptions> = {},
): SupervisedOptions {
  return {
    args,
    cwd,
    env,
    platform: detectPlatform(),
    signal: new AbortController().signal,
    endLeftovers: false,
    ...more,
  };
}

/** Adds to a file for at most twenty seconds. */
const WRITER = `
i=0
while [ $i -lt 200 ]; do printf x >>"$1"; sleep 0.1; i=$((i + 1)); done
`;

/** Writes itself, and so do a child, a grandchild and one in its own session. */
const FAMILY = `
sh writer.sh child &
sh -c 'sh writer.sh grandchild & wait' &
perl -MPOSIX -e 'POSIX::setsid(); exec @ARGV' sh writer.sh session &
sh writer.sh agent
`;
const FAMILY_FILES = ["agent", "child", "grandchild", "session"];

async function plant(dir: string): Promise<void> {
  await Deno.writeTextFile(join(dir, "writer.sh"), WRITER);
  await Deno.writeTextFile(join(dir, "family.sh"), FAMILY);
}

const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function size(path: string): Promise<number> {
  try {
    return (await Deno.stat(path)).size;
  } catch {
    return 0;
  }
}

async function allWriting(dir: string, files = FAMILY_FILES): Promise<void> {
  for (let i = 0; i < 200; i++) {
    const sizes = await Promise.all(files.map((f) => size(join(dir, f))));
    if (sizes.every((bytes) => bytes > 0)) return;
    await sleep(50);
  }
  throw new Error("The stand-in never started");
}

/** Which of the files still grow, after a moment to end. */
async function stillWriting(dir: string, files = FAMILY_FILES) {
  await sleep(1500);
  const before = await Promise.all(files.map((f) => size(join(dir, f))));
  await sleep(700);
  const after = await Promise.all(files.map((f) => size(join(dir, f))));
  return files.filter((_, i) => after[i] !== before[i]);
}

test("output, exit code, arguments and folder come through", async (dir) => {
  const script = `
pwd
for a in "$@"; do printf '[%s]' "$a"; done
printf 'to stderr' >&2
cat
exit 7`;
  const { code, stdout, stderr, timedOut } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", script, "sh", "a b", "", "$HOME", "-x"]),
  );
  assertEquals(
    { code, stdout, stderr, timedOut },
    {
      code: 7,
      stdout: `${dir}\n[a b][][$HOME][-x]`,
      stderr: "to stderr",
      timedOut: false,
    },
  );
});

test("the environment is the one it was given", async (dir) => {
  const names = (text: string) =>
    text.split("\n").map((line) => line.split("=")[0])
      // A shell sets these for what it runs; they say nothing new.
      .filter((name) => name !== "" && name !== "_" && name !== "PWD").sort();
  const { stdout } = await runSupervised(
    "/usr/bin/env",
    options(dir, [], { env: { ...env, HOME: "/h", ANTHROPIC_API_KEY: "k" } }),
  );
  assertEquals(names(stdout), ["ANTHROPIC_API_KEY", "HOME", "PATH"]);
});

test("large output is complete", async (dir) => {
  const { stdout } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", "head -c 5000000 /dev/zero | tr '\\0' é"], {
      endLeftovers: true,
    }),
  );
  assertEquals(new TextEncoder().encode(stdout).length >= 5_000_000, true);
});

test("signals work as usual in what it runs", async (dir) => {
  const { code, stdout } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", "sh -c 'kill -INT $$; echo ignored'; kill -TERM $$"]),
  );
  assertEquals({ code, stdout }, { code: 143, stdout: "" });
});

test("a command that is killed adds nothing to its output", async (dir) => {
  const { code, stdout, stderr } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", "echo last >&2; kill -KILL $$"]),
  );
  assertEquals({ code, stdout, stderr }, {
    code: 137,
    stdout: "",
    stderr: "last\n",
  });
});

test("a binary that is not there is an exit code", async (dir) => {
  const { code } = await runSupervised(join(dir, "none"), options(dir, []));
  assertEquals(code, 127);
});

/** Runs the family under a parent of its own, which can then be killed. */
async function withParent(
  dir: string,
  end: (parent: Deno.ChildProcess) => Promise<void> | void,
): Promise<string[]> {
  await plant(dir);
  const module = new URL("./supervise.ts", import.meta.url).href;
  const given = options(dir, ["family.sh"]);
  await Deno.writeTextFile(
    join(dir, "parent.ts"),
    `import { runSupervised } from ${JSON.stringify(module)};
await runSupervised("/bin/sh", {
  ...${JSON.stringify(given)},
  signal: new AbortController().signal,
});`,
  );
  const parent = new Deno.Command(Deno.execPath(), {
    args: [
      "run",
      "--no-config",
      "--allow-run",
      "--allow-read",
      join(dir, "parent.ts"),
    ],
    stdin: "null",
    stdout: "null",
    stderr: "null",
  }).spawn();
  try {
    await allWriting(dir);
    await end(parent);
  } finally {
    try {
      parent.kill("SIGKILL");
    } catch {
      // It has ended
    }
  }
  await parent.status;
  return await stillWriting(dir);
}

test("a killed parent takes everything with it", async (dir) => {
  assertEquals(await withParent(dir, (p) => p.kill("SIGKILL")), []);
});

test("so does Ctrl-C", async (dir) => {
  assertEquals(await withParent(dir, (p) => p.kill("SIGINT")), []);
});

test("and a stop signal to the supervisor just before", async (dir) => {
  const left = await withParent(dir, async (parent) => {
    // swamp stops a remote worker's process group, then the worker itself.
    const { stdout } = await new Deno.Command("/bin/sh", {
      args: [
        "-c",
        `if [ -r /proc/self/stat ]; then
  for s in /proc/[0-9]*/stat; do
    { read -r l <"$s"; } 2>/dev/null || continue
    p=\${l%% *}; set -- "$1" \${l##*) }; [ "$3" = "$1" ] && echo "$p"
  done
else pgrep -P "$1"; fi`,
        "sh",
        String(parent.pid),
      ],
    }).output();
    const pids = new TextDecoder().decode(stdout).trim().split("\n");
    assert(pids[0] !== "", "The parent has no child");
    for (const pid of pids) Deno.kill(Number(pid), "SIGTERM");
    parent.kill("SIGKILL");
  });
  assertEquals(left, []);
});

test("an abort ends everything", async (dir) => {
  await plant(dir);
  const abort = new AbortController();
  const run = runSupervised(
    "/bin/sh",
    options(dir, ["family.sh"], { signal: abort.signal }),
  );
  await allWriting(dir);
  abort.abort();
  const { code, timedOut } = await run;
  assert(code !== 0);
  assertEquals(timedOut, false);
  assertEquals(await stillWriting(dir), []);
  await assertRejects(() =>
    runSupervised("/bin/sh", options(dir, [], { signal: abort.signal }))
  );
});

test("the time limit ends everything and keeps the output", async (dir) => {
  await plant(dir);
  const { code, stdout, timedOut } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", "echo so far; . ./family.sh"], {
      timeLimitMs: 1500,
      endLeftovers: true,
    }),
  );
  assert(code !== 0);
  assertEquals({ stdout, timedOut }, { stdout: "so far\n", timedOut: true });
  assertEquals(await stillWriting(dir), []);
});

test("what a command leaves running is ended only on request", async (dir) => {
  await plant(dir);
  const leaves = "sh writer.sh child >/dev/null 2>&1 & sleep 0.5; echo done";
  for (
    const [endLeftovers, left] of [[true, []], [false, ["child"]]] as const
  ) {
    const { code, stdout } = await runSupervised(
      "/bin/sh",
      options(dir, ["-c", leaves], { endLeftovers }),
    );
    assertEquals({ code, stdout }, { code: 0, stdout: "done\n" });
    assertEquals(await stillWriting(dir, ["child"]), [...left]);
  }
});

test("a detached process cannot hold up the result", async (dir) => {
  const detach =
    "perl -MPOSIX -e 'exit if fork; POSIX::setsid(); exit if fork; sleep 15'; echo done";
  const started = Date.now();
  const { code, stdout } = await runSupervised(
    "/bin/sh",
    options(dir, ["-c", detach], { endLeftovers: true }),
  );
  assertEquals({ code, stdout }, { code: 0, stdout: "done\n" });
  assert(Date.now() - started < 10_000);
});
