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

import { dirname, join } from "jsr:@std/path@1.1.4";
import { z } from "npm:zod@4.6.7";
import { temporaryAround } from "./factory_slot/own_folder.ts";
import { type Ending, EndingSchema } from "./factory_slot/worker.ts";
import { parts, Repository } from "./git.ts";
import { folded, inScope } from "./scope.ts";

const LINK = "120000";
const REPOSITORY = "160000";
/** Where the worker keeps things in git, for good. */
const REFS = "refs/factory";

/** What is at a path: its mode and git's id for it, or neither. */
interface State {
  readonly mode: string;
  readonly id: string;
}

export interface Change {
  readonly path: string;
  readonly from?: State;
  readonly to?: State;
}

/** A commit the worker made, and what it kept about it. */
export interface Kept {
  readonly commit: string;
  readonly about: Record<string, unknown>;
}

const some = (paths: readonly string[]) =>
  paths.slice(0, 5).map((path) => `"${path}"`).join(", ") +
  (paths.length > 5 ? ` and ${paths.length - 5} more` : "");

const same = (a?: State, b?: State) => a?.id === b?.id && a?.mode === b?.mode;

const lstat = (path: string) =>
  Deno.lstat(path).catch((error) => {
    // A file where a folder would have to be: nothing is at the path either.
    if (
      error instanceof Deno.errors.NotFound ||
      error instanceof Deno.errors.NotADirectory
    ) return undefined;
    throw error;
  });

/** The folders above a path, nearest the top first. */
const above = (path: string): string[] =>
  path.split("/").slice(0, -1).map((_, i, all) =>
    all.slice(0, i + 1).join("/")
  );

/** Whether a folder above a path is a link, so the path is not in `dir`. */
async function isBehindLink(dir: string, path: string): Promise<boolean> {
  for (const folder of above(path)) {
    if ((await lstat(join(dir, folder)))?.isSymlink) return true;
  }
  return false;
}

/** Refuses a folder that a sandbox leaves open to every agent. */
export async function requireNotTemporary(dir: string): Promise<void> {
  const folder = await temporaryAround(dir);
  if (folder === undefined) return;
  throw new Error(
    `The workspace "${dir}" is in the temporary folder "${folder}", where every sandbox lets an agent write`,
  );
}

/**
 * The folder checkers read. No agent works in it: it only ever moves from one
 * commit to the next.
 */
export class Checkout {
  private constructor(readonly repository: Repository) {}

  /** `place` is where git's own folders go, when not in the user's cache. */
  static async open(dir: string, place?: string): Promise<Checkout> {
    return new Checkout(await Repository.open(dir, place));
  }

  get dir(): string {
    return this.repository.dir;
  }

  async head(): Promise<string> {
    const out = await this.repository.run(["rev-parse", "--verify", "HEAD"]);
    return out.trim();
  }

  async requireClean(): Promise<void> {
    const changed = await this.repository.changed();
    if (changed.length > 0) {
      throw new Error(
        `The workspace has changes that nobody committed: ${some(changed)}`,
      );
    }
  }

  /** The item's first commit here, kept when it is seen for the first time. */
  async base(item: string): Promise<string> {
    const ref = `${REFS}/base/${item}`;
    const known = await this.#at(ref);
    if (known) return known;
    const head = await this.head();
    await this.repository.run(["update-ref", ref, head, ""]);
    return head;
  }

  async #at(ref: string): Promise<string | undefined> {
    const { code, out } = await this.repository.ask(
      ["rev-parse", "--verify", "--quiet", ref],
      { allow: [1] },
    );
    return code === 0 ? out.trim() : undefined;
  }

  /** What a commit or tree holds, of everything or at some paths. */
  async #entries(tree: string, ...paths: string[]) {
    const out = await this.repository.run([
      ...["ls-tree", "-r", "-t", "-z", "--full-tree", tree, "--"],
      ...paths,
    ]);
    return new Map<string, State>(
      parts(out).map((entry) => {
        const [mode, , id] = entry.slice(0, entry.indexOf("\t")).split(" ");
        return [entry.slice(entry.indexOf("\t") + 1), { mode, id }];
      }),
    );
  }

  /**
   * Refuses a commit in which something setup reads is no longer what it was
   * before the item's first agent. Setup runs without a sandbox.
   */
  async requireInputs(
    base: string,
    head: string,
    inputs: readonly string[],
  ): Promise<void> {
    if (inputs.length === 0) return;
    const names = inputs.map((input) => input.replace(/\/$/, ""));
    const wanted = [
      ...new Set(names.flatMap((name) => [...above(name), name])),
    ];
    const [before, now] = [
      await this.#entries(base, ...wanted),
      await this.#entries(head, ...wanted),
    ];
    const refuse = (name: string, why: string) =>
      new Error(
        `Setup did not run: "${name}", which it reads, ${why}. Somebody must look at it first`,
      );
    for (const [i, name] of names.entries()) {
      const [was, is] = [before.get(name), now.get(name)];
      if (is && (is.mode === "040000") !== inputs[i].endsWith("/")) {
        throw refuse(
          name,
          'is not what setupInputs says: only a folder ends with "/"',
        );
      }
      if (!same(was, is)) {
        throw refuse(
          name,
          "is not what it was before the item's first attempt",
        );
      }
      const link = [...above(name), ...now.keys()].find((path) =>
        now.get(path)?.mode === LINK &&
        (`${name}/`.startsWith(`${path}/`) || path.startsWith(`${name}/`))
      );
      if (link) throw refuse(name, `goes through the link "${link}"`);
    }
  }

  /**
   * The tree of a folder's files, as they are at this moment. `git add --all`
   * would do the same, but it runs git in every submodule, with its settings.
   */
  async snapshot(files: string, index: string, from: string): Promise<string> {
    const { repository } = this;
    const at = { files, index };
    await repository.run(["read-tree", from], { index });
    // What is gone goes first: a folder may be where a file was, or a link.
    const differ = parts(
      await repository.run(
        ["ls-files", "-z", "--stage", "--modified", "--deleted"],
        at,
      ),
    );
    const gone = new Set<string>();
    for (const entry of differ) {
      const path = entry.slice(entry.indexOf("\t") + 1);
      const found = await isBehindLink(files, path)
        ? undefined
        : await lstat(join(files, path));
      const isSubmodule = entry.startsWith(`${REPOSITORY} `);
      if (!found || (found.isDirectory && !isSubmodule)) gone.add(path);
    }
    const update = async (how: string, paths: Iterable<string>) => {
      const input = [...paths].map((path) => `${path}\0`).join("");
      if (input === "") return;
      await repository.run(["update-index", "--add", how, "-z", "--stdin"], {
        ...at,
        input,
      });
    };
    await update("--force-remove", gone);
    const there = new Set(parts(
      await repository.run(
        ["ls-files", "-z", "--others", "--modified", "--exclude-standard"],
        at,
      ),
    ));
    const nested = [...there].filter((path) => path.endsWith("/"));
    if (nested.length > 0) {
      throw new Error(`It made another git repository: ${some(nested)}`);
    }
    // Of a submodule git only needs the commit, and may not look inside.
    const submodules = new Set(
      parts(await repository.run(["ls-files", "-z", "--stage"], at))
        .filter((entry) => entry.startsWith(`${REPOSITORY} `))
        .map((entry) => entry.slice(entry.indexOf("\t") + 1)),
    );
    const [modules, plain] = [true, false].map((is) =>
      [...there].filter((path) => submodules.has(path) === is)
    );
    await update("--replace", modules);
    if (plain.length > 0) {
      // Where the disk ignores case, this names a file's folders as the index
      // does, and update-index would add a second folder.
      await repository.run(
        ["add", "--force", "--pathspec-from-file=-", "--pathspec-file-nul"],
        { ...at, input: plain.map((path) => `${path}\0`).join("") },
      );
    }
    return (await repository.run(["write-tree"], { index })).trim();
  }

  async changes(from: string, to: string): Promise<Change[]> {
    const out = parts(
      await this.repository.run(
        ["diff-tree", "-r", "-z", "--no-renames", from, to],
      ),
    );
    const changes: Change[] = [];
    for (let i = 0; i < out.length; i += 2) {
      const [oldMode, mode, oldId, id] = out[i].slice(1).split(" ");
      changes.push({
        path: out[i + 1],
        ...(/^0+$/.test(oldId) ? {} : { from: { mode: oldMode, id: oldId } }),
        ...(/^0+$/.test(id) ? {} : { to: { mode, id } }),
      });
    }
    return changes;
  }

  /** Refuses anything an agent may not have changed, and says what it did. */
  async requireAllowed(
    from: string,
    to: string,
    scope: readonly string[],
  ): Promise<Change[]> {
    const changes = await this.changes(from, to);
    if (changes.length === 0) throw new Error("It changed nothing");
    const paths = changes.map(({ path }) => path);
    const outside = paths.filter((path) => !inScope(scope, path));
    if (outside.length > 0) {
      throw new Error(`It changed files outside its scope: ${some(outside)}`);
    }
    // deno-lint-ignore no-control-regex
    const odd = paths.filter((path) => /[\x00-\x1f\x7f]/.test(path));
    if (odd.length > 0) {
      throw new Error(`It used control characters in a name: ${some(odd)}`);
    }
    const nested = changes.filter(({ to, from }) =>
      to?.mode === REPOSITORY || from?.mode === REPOSITORY
    );
    if (nested.length > 0) {
      throw new Error(
        `It made or changed another git repository: ${
          some(nested.map(({ path }) => path))
        }`,
      );
    }
    // Where the disk ignores case, two such names are one file.
    const all = (paths: Iterable<string>) =>
      new Set([...paths].flatMap((path) => [...above(path), path]));
    const mine = all(paths);
    const spelled = new Map([...mine].map((path) => [folded(path), path]));
    for (const path of [...mine, ...all((await this.#entries(to)).keys())]) {
      const other = spelled.get(folded(path));
      if (other !== undefined && other !== path) {
        throw new Error(
          `It made names that differ only in case: "${other}" and "${path}"`,
        );
      }
    }
    await this.#requireInside(from, to, changes);
    return changes;
  }

  /** Refuses a change after which a link leads out, where it did not before. */
  async #requireInside(
    from: string,
    to: string,
    changes: readonly Change[],
  ): Promise<void> {
    const changed = changes.some(({ from, to }) =>
      from?.mode === LINK || to?.mode === LINK
    );
    if (!changed) return;
    const [before, after] = [await this.#links(from), await this.#links(to)];
    const out = [...after.keys()].filter((path) =>
      leadsOut(after, path) &&
      !(before.get(path) === after.get(path) && leadsOut(before, path))
    );
    if (out.length > 0) {
      throw new Error(`It made a link that leads out: ${some(out)}`);
    }
  }

  async #links(tree: string): Promise<Map<string, string>> {
    const links = new Map<string, string>();
    for (const [path, { mode, id }] of await this.#entries(tree)) {
      if (mode !== LINK) continue;
      links.set(path, await this.repository.run(["cat-file", "blob", id]));
    }
    return links;
  }

  /** Makes a commit that nothing points to yet. */
  async commit(
    tree: string,
    parent: string,
    message: string,
    author: string,
  ): Promise<string> {
    const env = Object.fromEntries(
      ["AUTHOR", "COMMITTER"].flatMap((who) => [
        [`GIT_${who}_NAME`, author],
        [`GIT_${who}_EMAIL`, "worker@factory.invalid"],
      ]),
    );
    const out = await this.repository.run(
      ["commit-tree", tree, "-p", parent, "-F", "-"],
      { env, input: message },
    );
    return out.trim();
  }

  async #blob(value: unknown): Promise<string> {
    const id = await this.repository.run(
      ["hash-object", "-w", "--no-filters", "--stdin"],
      { input: JSON.stringify(value) },
    );
    return id.trim();
  }

  async #read(ref: string): Promise<string> {
    return await this.repository.run(["cat-file", "blob", ref]);
  }

  /** The number of the last attempt that was started under a name, or 0. */
  async started(name: string): Promise<number> {
    const ref = `${REFS}/started/${name}`;
    if (!await this.#at(ref)) return 0;
    const count = Number(await this.#read(ref));
    if (Number.isSafeInteger(count) && count > 0) return count;
    throw new Error(`"${ref}" in the workspace does not hold a number`);
  }

  /** Counts an attempt here, where a run that is killed cannot lose it. */
  async start(name: string, attempt: number): Promise<void> {
    await this.repository.run(
      ["update-ref", `${REFS}/started/${name}`, await this.#blob(attempt)],
    );
  }

  /** How attempts ended that made no commit, as far as their worker saw it. */
  async endings(name: string): Promise<Ending[]> {
    const ref = `${REFS}/ended/${name}`;
    if (!await this.#at(ref)) return [];
    try {
      return z.array(EndingSchema).parse(JSON.parse(await this.#read(ref)));
    } catch {
      // Without them an attempt counts as cut off, which is never too little.
      return [];
    }
  }

  /** Keeps how one ended here, since swamp may never hear of it. */
  async ended(name: string, ending: Ending): Promise<void> {
    const others = (await this.endings(name)).filter(({ attempt }) =>
      attempt !== ending.attempt
    );
    await this.repository.run([
      "update-ref",
      `${REFS}/ended/${name}`,
      await this.#blob([...others, ending]),
    ]);
  }

  /**
   * Keeps a commit under a name of its own, with what is known about it, both
   * or neither. From here on no crash can lose it.
   */
  async keep(
    name: string,
    commit: string,
    about: Record<string, unknown>,
    repairs?: string,
  ): Promise<void> {
    const blob = await this.#blob(about);
    const work = `${REFS}/work/${name}`;
    await this.repository.run(["update-ref", "--stdin"], {
      input: [
        "start",
        // Fails when another commit was kept meanwhile.
        ...(repairs
          ? [
            `update ${work} ${commit} ${repairs}`,
            `update ${REFS}/about/${name} ${blob}`,
          ]
          : [
            `create ${work} ${commit}`,
            `create ${REFS}/about/${name} ${blob}`,
          ]),
        "commit\n",
      ].join("\n"),
    });
  }

  async kept(name: string): Promise<Kept | undefined> {
    const commit = await this.#at(`${REFS}/work/${name}`);
    if (!commit) return undefined;
    const about = await this.#read(`${REFS}/about/${name}`);
    return { commit, about: JSON.parse(about) };
  }

  /** A commit's only parent, and its message. */
  async describe(commit: string): Promise<{ parent: string; message: string }> {
    const out = await this.repository.run(
      ["log", "-1", "--no-show-signature", "--format=%P%x00%B", commit],
    );
    const [parent, message] = out.split("\0");
    return { parent, message };
  }

  /** What is at these paths now: as git would store it, and as it is. */
  async #now(paths: readonly string[]): Promise<Map<string, State[]>> {
    const { repository, dir } = this;
    const states = new Map<string, State[]>();
    const files: { path: string; mode: string }[] = [];
    for (const path of paths) {
      const found = await lstat(join(dir, path));
      if (found?.isFile) {
        const mode = (found.mode ?? 0) & 0o100 ? "100755" : "100644";
        files.push({ path, mode });
      } else if (found?.isSymlink) {
        const id = await repository.run(
          ["hash-object", "--no-filters", "--stdin"],
          { input: await Deno.readLink(join(dir, path)) },
        );
        states.set(path, [{ mode: LINK, id: id.trim() }]);
      } else if (found && !found.isDirectory) {
        states.set(path, [{ mode: "other", id: "other" }]);
      } else states.set(path, []);
    }
    const input = files.map(({ path }) => `${path}\n`).join("");
    const hash = async (...how: string[]) =>
      (await repository.run(["hash-object", ...how, "--stdin-paths"], {
        input,
      })).split("\n");
    if (files.length > 0) {
      const [stored, raw] = [await hash(), await hash("--no-filters")];
      files.forEach(({ path, mode }, i) =>
        states.set(path, [{ mode, id: stored[i] }, { mode, id: raw[i] }])
      );
    }
    return states;
  }

  /**
   * Moves the checkout from one commit to the next, or goes on with a move
   * that was cut off. First it looks at every file. One that is neither as in
   * the old commit nor as in the new one was changed by somebody, and so was
   * any other changed file. Then nothing is touched. Each file is made in
   * `staging`, on the same disk, and renamed, so it is always whole.
   */
  async moveTo(from: string, to: string, staging: string): Promise<void> {
    const { dir, repository } = this;
    const head = await this.head();
    if (head !== from && head !== to) {
      throw new Error(
        `The workspace is at ${head}, which is neither ${from} nor ${to}: somebody moved it`,
      );
    }
    const changes = await this.changes(from, to);
    const byPath = new Map(changes.map((change) => [change.path, change]));
    const now = await this.#now([...byPath.keys()]);
    const isAt = (path: string, state?: State) => {
      const found = now.get(path) ?? [];
      return state ? found.some((one) => same(one, state)) : found.length === 0;
    };
    const theirs = (await this.repository.changed()).filter((path) =>
      !byPath.has(path)
    );
    for (const { path, from, to } of changes) {
      if (!isAt(path, from) && !isAt(path, to)) theirs.push(path);
      theirs.push(...await this.#inTheWay(path, byPath));
    }
    if (theirs.length > 0) {
      throw new Error(
        `Somebody changed the workspace, so it was left as it is: ${
          some([...new Set(theirs)].sort())
        }`,
      );
    }
    const index = join(repository.gitDir, `factory-${crypto.randomUUID()}`);
    try {
      await repository.run(["read-tree", to], { index });
      const left = changes.filter(({ path, to }) => !isAt(path, to));
      const added = left.filter(({ to }) => to);
      if (added.length > 0) {
        await repository.run(
          ["checkout-index", "-z", "--stdin", `--prefix=${staging}/`],
          { index, input: added.map(({ path }) => `${path}\0`).join("") },
        );
      }
      for (const { path } of left.filter(({ to }) => !to)) {
        await Deno.remove(join(dir, path));
      }
      for (const { path } of changes.filter(({ to }) => !to)) {
        await this.#prune(path);
      }
      for (const { path } of added) {
        await Deno.mkdir(dirname(join(dir, path)), { recursive: true });
        await Deno.rename(join(staging, path), join(dir, path));
      }
      await repository.run(["update-index", "-q", "--refresh"], {
        index,
        allow: [1],
      });
      await Deno.rename(index, join(repository.gitDir, "index"));
    } finally {
      await Deno.remove(index).catch(() => {});
    }
    if (head !== to) {
      await repository.moveHead(from, to);
    }
    await this.requireClean();
  }

  /** Links above a path, and files in a folder that a file is to replace. */
  async #inTheWay(
    path: string,
    changes: ReadonlyMap<string, Change>,
  ): Promise<string[]> {
    const { dir } = this;
    const goes = (at: string) => {
      const change = changes.get(at);
      return change !== undefined && !change.to;
    };
    if (!changes.get(path)?.to) return [];
    const found: string[] = [];
    for (const folder of above(path)) {
      const at = await lstat(join(dir, folder));
      if (at && !at.isDirectory && !goes(folder)) found.push(folder);
    }
    const inside = async (folder: string): Promise<void> => {
      for await (
        const { name, isDirectory } of Deno.readDir(join(dir, folder))
      ) {
        const at = `${folder}/${name}`;
        if (isDirectory) await inside(at);
        else if (!goes(at)) found.push(at);
      }
    };
    if ((await lstat(join(dir, path)))?.isDirectory) await inside(path);
    return found;
  }

  /** Removes the folders above a removed file that are now empty. */
  async #prune(path: string): Promise<void> {
    for (const folder of above(path).reverse()) {
      try {
        if (!(await Deno.lstat(join(this.dir, folder))).isDirectory) return;
        await Deno.remove(join(this.dir, folder));
      } catch (error) {
        if (!(error instanceof Deno.errors.NotFound)) return;
      }
    }
  }
}

/** Whether a link, followed through the others, leaves the repository. */
function leadsOut(links: ReadonlyMap<string, string>, path: string): boolean {
  let left = path.split("/");
  const at: string[] = [];
  for (let followed = 0; left.length > 0;) {
    const [name, ...rest] = left;
    left = rest;
    if (name === "" || name === ".") continue;
    if (name === "..") {
      if (at.pop() === undefined) return true;
      continue;
    }
    if (at.length === 0 && folded(name) === ".git") return true;
    const target = links.get([...at, name].join("/"));
    if (target === undefined) {
      at.push(name);
      continue;
    }
    if (target.startsWith("/") || ++followed > 40) return true;
    left = [...target.split("/"), ...left];
  }
  return false;
}
