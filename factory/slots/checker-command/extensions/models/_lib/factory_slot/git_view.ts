// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import { FactoryError } from "../factory/errors.ts";
import { ownFolder } from "./own_folder.ts";

const text = new TextDecoder();
const REPOSITORY = "160000";

/** Git's folder for one call, by the name that `ask` gives it. */
const FOLDER =
  /^git-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** No git call lasts this long, so an older folder is of one that was killed. */
const LEFT_MS = 24 * 60 * 60_000;

/** The kit's folder in the user's cache, or a refusal without one. */
export async function requireOwnFolder(): Promise<string> {
  const own = await ownFolder();
  if (own) return own;
  throw new FactoryError(
    "not_allowed",
    "There is no folder that only this user can write to. Set HOME or XDG_CACHE_HOME to one that is not in a temporary folder",
  );
}

/** Removes git's folders that a killed process left, and nothing else. */
export async function removeLeft(place: string): Promise<void> {
  for await (const { name, isDirectory } of Deno.readDir(place)) {
    if (!isDirectory || !FOLDER.test(name)) continue;
    const dir = join(place, name);
    try {
      const { mtime } = await Deno.lstat(dir);
      if (!mtime || Date.now() - mtime.getTime() < LEFT_MS) continue;
      await Deno.remove(dir, { recursive: true });
    } catch {
      // Another process was faster, or it stays for the next time.
    }
  }
}

/** The kit's folder, without what killed processes left in it. */
async function cleanOwnFolder(): Promise<string> {
  const own = await requireOwnFolder();
  await removeLeft(own);
  return own;
}

/** Of a repository's own settings, the ones that count. None names a program. */
const PLAIN = [
  "core.filemode",
  "core.ignorecase",
  "core.symlinks",
  "core.precomposeunicode",
  "core.autocrlf",
  "core.eol",
];
/** The same for files: what git ignores, and attributes of files. */
const FILES = ["core.excludesfile", "core.attributesfile"];

export interface GitOptions {
  readonly cwd: string;
  readonly env?: Readonly<Record<string, string>>;
  readonly input?: string;
  /** Exit codes that are answers rather than failures. */
  readonly allow?: readonly number[];
  /** Also reads the git settings of this user and this machine. */
  readonly machine?: boolean;
}

/** No GIT_ variable, which could point git elsewhere, and none of swamp's. */
export function environment(
  machine: boolean,
  inherited = Deno.env.toObject(),
): Record<string, string> {
  const own = Object.entries(inherited).filter(([name]) =>
    !name.startsWith("GIT_") && !name.startsWith("SWAMP_")
  );
  return {
    ...Object.fromEntries(own),
    ...(machine
      ? {}
      : { GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" }),
    GIT_TERMINAL_PROMPT: "0",
    GIT_LITERAL_PATHSPECS: "1",
    // A commit is what its digest says, and nothing is fetched to look at it.
    GIT_NO_REPLACE_OBJECTS: "1",
    GIT_NO_LAZY_FETCH: "1",
  };
}

/**
 * Runs git without hooks, and gives back what it wrote. In a repository that an
 * agent or a check can write to, use a `GitView`.
 */
export async function git(
  args: readonly string[],
  { cwd, env, input, allow = [], machine = false }: GitOptions,
): Promise<{ code: number; out: string }> {
  const settings = [
    "core.hooksPath=/dev/null",
    "core.fsmonitor=false",
    "core.quotePath=false",
    "advice.addEmbeddedRepo=false",
    "commit.gpgSign=false",
    ...(machine ? [] : ["core.autocrlf=false"]),
  ];
  const child = new Deno.Command("git", {
    args: [
      "--no-optional-locks",
      ...settings.flatMap((one) => ["-c", one]),
      ...args,
    ],
    cwd,
    env: { ...environment(machine), ...env },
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

const missing = (error: unknown): undefined => {
  if (
    error instanceof Deno.errors.NotFound ||
    error instanceof Deno.errors.NotADirectory
  ) return undefined;
  throw error;
};

const isThere = async (path: string): Promise<boolean> =>
  await Deno.lstat(path).catch(missing) !== undefined;

/** Reads a repository's plain settings as text, so no other file counts. */
async function plainSettings(commonDir: string): Promise<Map<string, string>> {
  const file = join(commonDir, "config");
  if (!await isThere(file)) return new Map();
  const { out } = await git(
    ["config", "--file", file, "--no-includes", "--null", "--list"],
    { cwd: "/" },
  );
  return new Map(
    parts(out).map((entry) => {
      const [name, ...value] = entry.split("\n");
      return [name, value.join("\n")];
    }),
  );
}

function ownConfig(settings: ReadonlyMap<string, string>): string {
  const format = settings.get("extensions.objectformat") ?? "sha1";
  const storage = settings.get("extensions.refstorage") ?? "files";
  if (!/^sha(1|256)$/.test(format) || storage !== "files") {
    throw new Error(
      `The factory cannot work with this repository's format: its objects are "${format}" and its refs "${storage}", and it knows sha1 and sha256, and files`,
    );
  }
  const plain = PLAIN.flatMap((name) => {
    const value = settings.get(name);
    return value !== undefined && /^[a-z0-9]+$/i.test(value)
      ? [`\t${name.slice("core.".length)} = ${value}`]
      : [];
  });
  const files = FILES.flatMap((name) => {
    const value = settings.get(name);
    return value && !value.includes("\n")
      ? [
        `\t${name.slice("core.".length)} = "${
          value.replace(/["\\]/g, "\\$&")
        }"`,
      ]
      : [];
  });
  return [
    "[core]",
    "\trepositoryformatversion = 1",
    "\tbare = false",
    ...plain,
    ...files,
    "[extensions]",
    `\tobjectformat = ${format}\n`,
  ].join("\n");
}

export interface ViewOptions {
  /** The folder with the files, when not the repository's own. */
  readonly files?: string;
  readonly index?: string;
  readonly input?: string;
  readonly allow?: readonly number[];
  readonly env?: Readonly<Record<string, string>>;
}

export interface Changed {
  readonly path: string;
  readonly untracked: boolean;
}

/**
 * A repository as git sees it without the settings in it, which can name
 * programs that git runs. Each call gives git a folder of its own with fixed
 * settings, and in it only the repository's objects, refs, index and files.
 *
 * It can write objects, and make or move refs. What git changes in a file of its
 * folder is lost: HEAD when it names no branch, packed refs, so also removing a
 * ref, and a split index.
 */
export class GitView {
  private constructor(
    /** The top folder, with every link in its path resolved. */
    readonly dir: string,
    readonly gitDir: string,
    readonly commonDir: string,
    readonly objectFormat: string,
    private readonly config: string,
    private readonly machine: boolean,
    /** Where git's folders go: nowhere an agent's sandbox can write. */
    private readonly place: string,
    private readonly env: Readonly<Record<string, string>>,
  ) {}

  /**
   * Opens the repository a folder is in. Git's folders go in `place`, or else in
   * the user's cache. `env` is what git gets besides this process's own
   * environment.
   */
  static async open(
    dir: string,
    { machine = false, place, env = {} }: {
      machine?: boolean;
      place?: string;
      env?: Readonly<Record<string, string>>;
    } = {},
  ): Promise<GitView> {
    const cwd = await Deno.realPath(dir);
    // This only looks for the folders, and runs nothing.
    const { out } = await git(
      [
        "rev-parse",
        "--show-toplevel",
        "--absolute-git-dir",
        "--git-common-dir",
      ],
      { cwd, machine, env },
    );
    const [top, gitDir, common] = out.trimEnd().split("\n");
    const commonDir = await Deno.realPath(
      common.startsWith("/") ? common : join(cwd, common),
    );
    const settings = await plainSettings(commonDir);
    const real = await Deno.realPath(gitDir);
    return new GitView(
      await Deno.realPath(top),
      real,
      commonDir,
      settings.get("extensions.objectformat") ?? "sha1",
      ownConfig(settings),
      machine,
      place ?? await cleanOwnFolder(),
      env,
    );
  }

  async #make(folder: string): Promise<void> {
    const { gitDir, commonDir } = this;
    await Deno.writeTextFile(join(folder, "config"), this.config);
    await Deno.copyFile(join(gitDir, "HEAD"), join(folder, "HEAD"));
    await Deno.mkdir(join(folder, "logs"));
    const links = [
      ...["refs", "packed-refs", "shallow", "info", "logs/refs"].map((name) =>
        [name, join(commonDir, name)] as const
      ),
      ["logs/HEAD", join(gitDir, "logs/HEAD")] as const,
    ];
    for await (const { name } of Deno.readDir(gitDir)) {
      if (name.startsWith("sharedindex.")) {
        links.push([name, join(gitDir, name)]);
      }
    }
    for (const [name, target] of links) {
      if (await isThere(target)) await Deno.symlink(target, join(folder, name));
    }
  }

  /** Runs git on the repository, with these files and this index. */
  async ask(
    args: readonly string[],
    { files = this.dir, index, env, ...options }: ViewOptions = {},
  ): Promise<{ code: number; out: string }> {
    const folder = join(this.place, `git-${crypto.randomUUID()}`);
    await Deno.mkdir(folder, { mode: 0o700 });
    try {
      await this.#make(folder);
      return await git(args, {
        ...options,
        machine: this.machine,
        cwd: files,
        env: {
          ...this.env,
          ...env,
          GIT_DIR: folder,
          GIT_WORK_TREE: files,
          GIT_INDEX_FILE: index ?? join(this.gitDir, "index"),
          GIT_OBJECT_DIRECTORY: join(this.commonDir, "objects"),
        },
      });
    } finally {
      // What git answered counts, also when the folder cannot be removed.
      await Deno.remove(folder, { recursive: true }).catch(() => {});
    }
  }

  /** The same, for what cannot fail as an answer. */
  async run(args: readonly string[], options?: ViewOptions): Promise<string> {
    return (await this.ask(args, options)).out;
  }

  /**
   * What differs from the commit it is at. A submodule that is checked out
   * counts when anything in it does, and git's settings in it do not.
   */
  async changed(
    untracked: "all" | "normal" = "normal",
  ): Promise<Changed[]> {
    const entries = parts(
      await this.run([
        ...["status", "--porcelain", "-z", "--no-renames"],
        ...[`--untracked-files=${untracked}`, "--ignore-submodules=dirty"],
      ]),
    );
    const changed = entries.map((entry) => ({
      path: entry.slice(3),
      untracked: entry.startsWith("??"),
    }));
    const known = new Set(changed.map(({ path }) => path));
    for (const entry of parts(await this.run(["ls-files", "--stage", "-z"]))) {
      const path = entry.slice(entry.indexOf("\t") + 1);
      if (!entry.startsWith(`${REPOSITORY} `) || known.has(path)) continue;
      const dir = join(this.dir, path);
      if (!await isThere(join(dir, ".git"))) continue;
      const inner = await GitView.open(dir, {
        machine: this.machine,
        place: this.place,
        env: this.env,
      })
        .catch(() => undefined);
      // One that is no repository of its own cannot be vouched for.
      if (inner?.dir !== dir || (await inner.changed()).length > 0) {
        changed.push({ path, untracked: false });
      }
    }
    return changed;
  }
}
