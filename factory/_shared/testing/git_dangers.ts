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

import { join } from "@std/path";
import { git } from "../slot_lib/git_view.ts";

/** A git setting that names a program, and a plain git call that runs it. */
export interface Danger {
  readonly name: string;
  /** Puts it in a repository's git folder. */
  set(gitDir: string, program: string): Promise<void>;
  /** What makes plain git run it there, in a repository with `tracked.txt`. */
  readonly runs: readonly string[];
  readonly input?: string;
  /** What the repository needs first for that. */
  prepare?(cwd: string): Promise<void>;
}

const append = (file: string, content: string) =>
  Deno.writeTextFile(file, content, { append: true, create: true });

/** One or more settings, written as they are in git's own file. */
const setting =
  (text: (program: string, gitDir: string) => string) =>
  (gitDir: string, program: string) =>
    append(join(gitDir, "config"), `${text(program, gitDir)}\n`);

/** Has the filter or diff driver "x" work on every file. */
const everyFile = async (gitDir: string) => {
  await Deno.mkdir(join(gitDir, "info"), { recursive: true });
  await Deno.writeTextFile(
    join(gitDir, "info/attributes"),
    "* filter=x diff=x\n",
  );
};

const filtered =
  (text: (program: string, gitDir: string) => string) =>
  async (gitDir: string, program: string) => {
    await everyFile(gitDir);
    await setting(text)(gitDir, program);
  };

const FILTER = (program: string) => `[filter "x"]\n\tclean = ${program}`;
const included = async (gitDir: string, program: string) => {
  await everyFile(gitDir);
  await Deno.writeTextFile(join(gitDir, "more"), FILTER(program));
};
/** Names a driver in an attributes file that the settings name. */
const byFile =
  (attribute: string, text: (program: string) => string) =>
  async (gitDir: string, program: string) => {
    const file = join(gitDir, "attributes");
    await Deno.writeTextFile(file, `* ${attribute}\n`);
    await setting(() => `[core]\n\tattributesFile = ${file}\n${text(program)}`)(
      gitDir,
      program,
    );
  };

/** Makes two commits that change the same line, for git to merge. */
async function twoSides(cwd: string): Promise<void> {
  const run = async (args: string[], input?: string) =>
    (await git(args, { cwd, input })).out.trim();
  for (const side of ["left", "right"]) {
    const blob = await run(
      ["hash-object", "-w", "--no-filters", "--stdin"],
      `${side}\n`,
    );
    const tree = await run(["mktree"], `100644 blob ${blob}\ttracked.txt\n`);
    const commit = await run([
      ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
      ...["commit-tree", tree, "-p", "HEAD", "-m", side],
    ]);
    await run(["update-ref", `refs/tests/${side}`, commit]);
  }
}

const STATUS = ["status", "--porcelain"];
const COMMIT = [
  ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
  ...["commit", "--allow-empty"],
];

export const DANGERS: readonly Danger[] = [
  { name: "filter clean", set: filtered(FILTER), runs: STATUS },
  {
    name: "filter process",
    set: filtered((program) => `[filter "x"]\n\tprocess = ${program}`),
    runs: STATUS,
  },
  {
    name: "filter smudge",
    set: filtered((program) => `[filter "x"]\n\tsmudge = ${program}`),
    runs: ["checkout-index", "--force", "--all"],
  },
  {
    name: "a filter in an included file",
    set: async (gitDir, program) => {
      await included(gitDir, program);
      await setting(() => "[include]\n\tpath = more")(gitDir, program);
    },
    runs: STATUS,
  },
  {
    name: "a filter in a file included on a condition",
    set: async (gitDir, program) => {
      await included(gitDir, program);
      await setting(() => '[includeIf "gitdir:**"]\n\tpath = more')(
        gitDir,
        program,
      );
    },
    runs: STATUS,
  },
  {
    name: "a filter in the worktree's settings",
    set: async (gitDir, program) => {
      await everyFile(gitDir);
      await setting(() => "[extensions]\n\tworktreeConfig = true")(
        gitDir,
        program,
      );
      await Deno.writeTextFile(
        join(gitDir, "config.worktree"),
        FILTER(program),
      );
    },
    runs: STATUS,
  },
  {
    name: "a filter by another attributes file",
    set: byFile("filter=x", FILTER),
    runs: STATUS,
  },
  {
    name: "a diff driver by another attributes file",
    set: byFile("diff=x", (program) => `[diff "x"]\n\tcommand = ${program}`),
    runs: ["diff"],
  },
  {
    name: "a diff's textconv by another attributes file",
    set: byFile("diff=x", (program) => `[diff "x"]\n\ttextconv = ${program}`),
    runs: ["diff"],
  },
  {
    name: "a merge driver by another attributes file",
    set: byFile("merge=x", (program) => `[merge "x"]\n\tdriver = ${program}`),
    prepare: twoSides,
    runs: ["merge-tree", "--write-tree", "refs/tests/left", "refs/tests/right"],
  },
  {
    name: "fsmonitor",
    set: setting((program) => `[core]\n\tfsmonitor = ${program}`),
    runs: STATUS,
  },
  {
    name: "a folder of hooks",
    set: async (gitDir, program) => {
      await Deno.mkdir(join(gitDir, "mine"));
      await hooks(join(gitDir, "mine"), program);
      await setting((_, gitDir) => `[core]\n\thooksPath = ${gitDir}/mine`)(
        gitDir,
        program,
      );
    },
    runs: ["update-ref", "refs/tests/one", "HEAD"],
  },
  {
    name: "hooks",
    set: async (gitDir, program) => {
      await Deno.mkdir(join(gitDir, "hooks"), { recursive: true });
      await hooks(join(gitDir, "hooks"), program);
    },
    runs: ["update-ref", "refs/tests/one", "HEAD"],
  },
  {
    name: "diff external",
    set: setting((program) => `[diff]\n\texternal = ${program}`),
    runs: ["diff"],
  },
  {
    name: "diff textconv",
    set: filtered((program) => `[diff "x"]\n\ttextconv = ${program}`),
    runs: ["diff"],
  },
  {
    name: "editor",
    set: setting((program) => `[core]\n\teditor = ${program}`),
    runs: COMMIT,
  },
  {
    name: "gpg program",
    set: setting((program) =>
      `[commit]\n\tgpgSign = true\n[gpg]\n\tprogram = ${program}`
    ),
    runs: [...COMMIT, "-m", "one"],
  },
  {
    name: "ssh command",
    set: setting((program) => `[core]\n\tsshCommand = ${program}`),
    runs: ["ls-remote", "ssh://git.invalid/one"],
  },
  {
    name: "credential helper",
    set: setting((program) => `[credential]\n\thelper = ${program}`),
    runs: ["credential", "fill"],
    input: "protocol=https\nhost=git.invalid\n\n",
  },
  {
    name: "askPass",
    set: setting((program) => `[core]\n\taskPass = ${program}`),
    runs: ["credential", "fill"],
    input: "protocol=https\nhost=git.invalid\n\n",
  },
  {
    name: "the remote of an object that is missing",
    set: setting((program, gitDir) =>
      [
        "[core]\n\trepositoryformatversion = 1",
        "[extensions]\n\tpartialClone = far",
        `[remote "far"]\n\tpromisor = true\n\turl = ${gitDir}`,
        `\tuploadpack = ${program}`,
      ].join("\n")
    ),
    runs: ["cat-file", "-p", "1".repeat(40)],
  },
];

async function hooks(folder: string, program: string): Promise<void> {
  for (
    const name of [
      "reference-transaction",
      "post-index-change",
      "post-checkout",
      "pre-commit",
    ]
  ) await Deno.copyFile(program, join(folder, name));
}

/** A program that leaves a sign that it ran, and nothing else. */
export async function trap(
  folder: string,
): Promise<{ program: string; sprung(): Promise<boolean> }> {
  const program = join(folder, "program");
  const sign = join(folder, "ran");
  await Deno.writeTextFile(program, `#!/bin/sh\necho >>'${sign}'\nexit 1\n`, {
    mode: 0o755,
  });
  return {
    program,
    async sprung() {
      const ran = await Deno.stat(sign).then(() => true, () => false);
      if (ran) await Deno.remove(sign);
      return ran;
    },
  };
}

/** Changes a file so that only what it holds tells, not its size. */
export async function editQuietly(path: string): Promise<void> {
  const held = await Deno.readTextFile(path);
  await Deno.writeTextFile(path, held.toUpperCase());
  await Deno.utime(path, 1, 1);
}

/** Has plain git, with nothing turned off, do what runs the setting. */
export async function springs(cwd: string, danger: Danger): Promise<void> {
  await danger.prepare?.(cwd);
  const child = new Deno.Command("git", {
    args: [...danger.runs],
    cwd,
    clearEnv: true,
    env: {
      PATH: Deno.env.get("PATH") ?? "",
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
      GIT_TERMINAL_PROMPT: "0",
      TERM: "xterm",
    },
    stdin: "piped",
    stdout: "null",
    stderr: "null",
  }).spawn();
  const writer = child.stdin.getWriter();
  await writer.write(new TextEncoder().encode(danger.input ?? ""))
    .then(() => writer.close()).catch(() => {});
  await child.status;
}

/** Makes a repository with one commit, of `tracked.txt` and what is there. */
export async function repositoryIn(
  dir: string,
  ...init: string[]
): Promise<string> {
  await Deno.mkdir(dir, { recursive: true });
  const run = (...args: string[]) => git(args, { cwd: dir });
  await run("init", "--quiet", "--template=", "--initial-branch=main", ...init);
  await Deno.writeTextFile(join(dir, "tracked.txt"), "one\n");
  await run("add", ".");
  await run(
    ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
    ...["commit", "--quiet", "-m", "one"],
  );
  return (await run("rev-parse", "HEAD")).out.trim();
}
