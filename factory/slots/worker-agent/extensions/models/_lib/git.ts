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

import { join } from "jsr:@std/path@1.1.4";

const text = new TextDecoder();

/** Nobody's git settings but the repository's own, and no GIT_ variable. */
function environment(): Record<string, string> {
  const own = Object.entries(Deno.env.toObject()).filter(([name]) =>
    !name.startsWith("GIT_") && !name.startsWith("SWAMP_")
  );
  return {
    ...Object.fromEntries(own),
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_TERMINAL_PROMPT: "0",
    GIT_LITERAL_PATHSPECS: "1",
  };
}

export interface GitOptions {
  readonly cwd: string;
  readonly env?: Record<string, string>;
  readonly input?: string;
  /** Exit codes that are answers rather than failures. */
  readonly allow?: readonly number[];
}

/** Runs git without hooks, and gives back what it wrote. */
export async function git(
  args: readonly string[],
  { cwd, env, input, allow = [] }: GitOptions,
): Promise<{ code: number; out: string }> {
  const child = new Deno.Command("git", {
    args: [
      "--no-optional-locks",
      ...["-c", "core.hooksPath=/dev/null"],
      ...["-c", "core.fsmonitor=false"],
      ...["-c", "core.quotePath=false"],
      ...["-c", "core.autocrlf=false"],
      ...["-c", "advice.addEmbeddedRepo=false"],
      ...["-c", "commit.gpgSign=false"],
      ...args,
    ],
    cwd,
    env: { ...environment(), ...env },
    clearEnv: true,
    stdin: input === undefined ? "null" : "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  const output = child.output();
  if (input !== undefined) {
    const writer = child.stdin.getWriter();
    try {
      await writer.write(new TextEncoder().encode(input));
      await writer.close();
    } catch {
      // It ended early; its exit code says why.
    }
  }
  const { code, stdout, stderr } = await output;
  if (code !== 0 && !allow.includes(code)) {
    const name = args.find((arg, i) =>
      !arg.startsWith("-") && args[i - 1] !== "-c"
    );
    throw new Error(
      `git ${name} failed: ${
        text.decode(stderr).trim() || `exit code ${code}`
      }`,
    );
  }
  return { code, out: text.decode(stdout) };
}

/** Splits what git wrote with -z. */
export const parts = (out: string): string[] => out.split("\0").slice(0, -1);

/** A repository's folder, seen with any folder as its files. */
export class Repository {
  private constructor(
    /** The checkout, with every link in its path resolved. */
    readonly dir: string,
    readonly gitDir: string,
    private readonly options: readonly string[],
  ) {}

  /** Opens the repository whose top folder this is. */
  static async open(dir: string): Promise<Repository> {
    const real = await Deno.realPath(dir);
    const { out } = await git(
      ["rev-parse", "--absolute-git-dir", "--show-toplevel"],
      { cwd: real },
    );
    const [gitDir, top] = out.trimEnd().split("\n");
    if (await Deno.realPath(top) !== real) {
      throw new Error(`"${dir}" is not the top folder of a git repository`);
    }
    // Filters such as those for large files run programs, and a clone has none.
    const names = await git(
      ["config", "-z", "--name-only", "--get-regexp", "^filter\\."],
      { cwd: real, allow: [1] },
    );
    const filters = new Set(
      parts(names.out).map((name) => name.split(".").slice(0, -1).join(".")),
    );
    for (const name of filters) {
      if (name.includes("=")) {
        throw new Error(`The git setting "${name}" cannot be turned off`);
      }
    }
    return new Repository(
      real,
      await Deno.realPath(gitDir),
      [...filters].flatMap((name) => [
        ...["-c", `${name}.clean=`, "-c", `${name}.smudge=`],
        ...["-c", `${name}.process=`, "-c", `${name}.required=false`],
      ]),
    );
  }

  /** Runs git on the repository, with these files and this index. */
  async run(
    args: readonly string[],
    { files = this.dir, index, ...options }: {
      files?: string;
      index?: string;
      input?: string;
      allow?: readonly number[];
      env?: Record<string, string>;
    } = {},
  ): Promise<string> {
    return (await this.ask(args, { files, index, ...options })).out;
  }

  /** The same, with the exit code. */
  ask(
    args: readonly string[],
    { files = this.dir, index, env, ...options }: {
      files?: string;
      index?: string;
      input?: string;
      allow?: readonly number[];
      env?: Record<string, string>;
    } = {},
  ): Promise<{ code: number; out: string }> {
    return git([...this.options, ...args], {
      ...options,
      cwd: files,
      env: {
        ...env,
        GIT_DIR: this.gitDir,
        GIT_WORK_TREE: files,
        GIT_INDEX_FILE: index ?? join(this.gitDir, "index"),
      },
    });
  }

  /**
   * A clone of a commit in a new folder, with no way back to this one. It reads
   * this one's objects where they are. The links git makes to them by default
   * would let whoever writes in the clone rewrite them here.
   */
  async clone(commit: string, into: string): Promise<void> {
    const cwd = this.dir;
    await git(
      [
        "clone",
        "--quiet",
        "--shared",
        "--no-checkout",
        "--template=",
        cwd,
        into,
      ],
      { cwd },
    );
    const inside = { cwd: into };
    await git(
      [...this.options, "checkout", "--quiet", "--detach", commit],
      inside,
    );
    await git(["remote", "remove", "origin"], inside);
  }
}
