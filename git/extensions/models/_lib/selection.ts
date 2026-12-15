/**
 * Building blocks for inspect_selected, commit_selected and verify_selected.
 *
 * A selected scope is staged into an isolated index (GIT_INDEX_FILE) seeded
 * from HEAD, never into the repository's own index, so whatever the user has
 * already staged outside the scope is left exactly as it was. Every git call
 * that names scope paths runs with GIT_LITERAL_PATHSPECS=1, so a selected path
 * is a file or directory name, never a glob or `:(magic)` pathspec.
 */

import { execGit } from "./runner.ts";
import type { ScopeChange, ScopeEntry } from "./schemas.ts";

/** Mode git uses for a gitlink: a nested repository or submodule pointer. */
export const GITLINK_MODE = "160000";

const EMPTY_BLOB: Record<ObjectFormat, string> = {
  sha1: "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391",
  sha256: "473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
};

export type ObjectFormat = "sha1" | "sha256";

export function zeroOid(format: ObjectFormat): string {
  return "0".repeat(format === "sha256" ? 64 : 40);
}

export function isZeroOid(oid: string): boolean {
  return /^0+$/.test(oid);
}

export interface GitCall {
  cwd: string;
  signal?: AbortSignal;
  env?: Record<string, string>;
}

/** Runs git and returns stdout, throwing with git's stderr on a non-zero exit. */
export async function git(argv: string[], call: GitCall): Promise<string> {
  const result = await execGit(argv, {
    cwd: call.cwd,
    signal: call.signal,
    env: call.env,
  });
  if (result.exitCode !== 0) {
    throw new Error(
      `git ${
        subcommand(argv)
      } failed (exit ${result.exitCode}): ${result.stderr.trim()}`,
    );
  }
  return result.stdout;
}

/** The git subcommand in argv, skipping leading options such as `-c k=v`. */
function subcommand(argv: readonly string[]): string {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "-c" || argv[i] === "-C") {
      i++;
      continue;
    }
    if (!argv[i].startsWith("-")) return argv[i];
  }
  return argv[0] ?? "";
}

// ---------------------------------------------------------------------------
// Paths and scope membership
// ---------------------------------------------------------------------------

/** `./a//b/` → `a/b`; `.` (the whole repository) → `""`. */
export function normaliseScopePath(path: string): string {
  return path.replaceAll("\\", "/").split("/")
    .filter((s) => s !== "" && s !== ".")
    .join("/");
}

/**
 * True when a repository-relative path is one of the selected paths or lies
 * under a selected directory — the same matching git applies to a literal
 * pathspec.
 */
export function inScope(path: string, scope: readonly string[]): boolean {
  for (const raw of scope) {
    const p = normaliseScopePath(raw);
    if (p === "" || path === p || path.startsWith(`${p}/`)) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Parsers for NUL-delimited git output
// ---------------------------------------------------------------------------

export interface IndexEntry extends ScopeEntry {
  stage: number;
}

/**
 * `git ls-files -v --stage -z`: each record carries a one-letter tag before
 * the mode. A lowercase tag means assume-unchanged, `S` (or `s`) means
 * skip-worktree.
 */
export function parseFlaggedIndexEntries(raw: string): IndexEntry[] {
  const flagged: IndexEntry[] = [];
  for (const record of raw.split("\0")) {
    if (record === "") continue;
    const tag = record[0];
    if (record[1] !== " ") {
      throw new Error(`unexpected ls-files record: ${JSON.stringify(record)}`);
    }
    if (tag !== "S" && tag === tag.toUpperCase()) continue;
    flagged.push(...parseLsFilesStage(record.slice(2)));
  }
  return flagged;
}

/** `git ls-files --stage -z`: `<mode> <oid> <stage>\t<path>\0`. */
export function parseLsFilesStage(raw: string): IndexEntry[] {
  const entries: IndexEntry[] = [];
  for (const record of raw.split("\0")) {
    if (record === "") continue;
    const tab = record.indexOf("\t");
    if (tab === -1) {
      throw new Error(`unexpected ls-files record: ${JSON.stringify(record)}`);
    }
    const [mode, oid, stage] = record.slice(0, tab).split(" ");
    if (!mode || !oid || stage === undefined) {
      throw new Error(`unexpected ls-files record: ${JSON.stringify(record)}`);
    }
    entries.push({
      mode,
      oid,
      stage: Number(stage),
      path: record.slice(tab + 1),
    });
  }
  return entries;
}

/**
 * `git diff-tree -r -z --raw --no-renames <a> <b>`:
 * `:<oldmode> <newmode> <oldoid> <newoid> <status>\0<path>\0`.
 */
export function parseRawDiff(raw: string): ScopeChange[] {
  const fields = raw.split("\0");
  const changes: ScopeChange[] = [];
  for (let i = 0; i < fields.length; i++) {
    const header = fields[i];
    if (header === "") continue;
    if (!header.startsWith(":")) {
      throw new Error(`unexpected raw diff record: ${JSON.stringify(header)}`);
    }
    const [oldMode, newMode, oldOid, newOid, status] = header.slice(1).split(
      " ",
    );
    const path = fields[++i];
    if (path === undefined || !["A", "M", "D", "T"].includes(status)) {
      throw new Error(`unexpected raw diff record: ${JSON.stringify(header)}`);
    }
    changes.push({
      path,
      status: status as ScopeChange["status"],
      oldMode,
      newMode,
      oldOid,
      newOid,
    });
  }
  return changes;
}

export interface StatusRecord {
  /** The record as git printed it, the original path of a rename included. */
  line: string;
  path: string;
  /** True when the working-tree side differs from the index or is untracked. */
  worktreeDirty: boolean;
}

/**
 * `git status --porcelain=v2 -z --untracked-files=all`. Ordinary (`1`),
 * rename/copy (`2`, followed by a NUL and the original path), unmerged (`u`),
 * untracked (`?`) and ignored (`!`) records. Paths may contain spaces, so each
 * record is split into a fixed number of fields and the rest is the path.
 */
export function parsePorcelainV2(raw: string): StatusRecord[] {
  const fields = raw.split("\0");
  const records: StatusRecord[] = [];
  const pathAfter = (record: string, count: number): string => {
    let index = 0;
    for (let n = 0; n < count; n++) {
      index = record.indexOf(" ", index) + 1;
      if (index === 0) {
        throw new Error(`unexpected status record: ${JSON.stringify(record)}`);
      }
    }
    return record.slice(index);
  };
  for (let i = 0; i < fields.length; i++) {
    const record = fields[i];
    if (record === "") continue;
    const kind = record[0];
    if (kind === "1") {
      records.push({
        line: record,
        path: pathAfter(record, 8),
        worktreeDirty: record[3] !== ".",
      });
    } else if (kind === "2") {
      const original = fields[++i] ?? "";
      records.push({
        line: `${record}\0${original}`,
        path: pathAfter(record, 9),
        worktreeDirty: record[3] !== ".",
      });
    } else if (kind === "u") {
      records.push({
        line: record,
        path: pathAfter(record, 10),
        worktreeDirty: true,
      });
    } else if (kind === "?" || kind === "!") {
      records.push({
        line: record,
        path: record.slice(2),
        worktreeDirty: true,
      });
    } else {
      throw new Error(`unexpected status record: ${JSON.stringify(record)}`);
    }
  }
  return records;
}

// ---------------------------------------------------------------------------
// Digests
// ---------------------------------------------------------------------------

async function sha256Hex(data: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    data as Uint8Array<ArrayBuffer>,
  );
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function sha256OfLines(lines: string[]): Promise<string> {
  return sha256Hex(new TextEncoder().encode(lines.join("\0")));
}

function byPath<T extends { path: string }>(a: T, b: T): number {
  return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
}

/**
 * sha256 over the sorted `mode oid path` triples. The same triples come out of
 * an index and out of a tree, so the content a scope would commit and the
 * content a commit holds compare directly.
 */
export function canonicalScopeDigest(
  entries: readonly ScopeEntry[],
): Promise<string> {
  return sha256OfLines(
    [...entries].sort(byPath).map((e) => `${e.mode} ${e.oid} ${e.path}`),
  );
}

// ---------------------------------------------------------------------------
// Repository facts
// ---------------------------------------------------------------------------

export interface RepoFacts {
  root: string;
  objectFormat: ObjectFormat;
  /** HEAD, or the all-zero id when the current branch has no commit yet. */
  head: string;
}

export async function readRepoFacts(
  repoPath: string,
  signal?: AbortSignal,
): Promise<RepoFacts> {
  const root = (await git(["rev-parse", "--show-toplevel"], {
    cwd: repoPath,
    signal,
  })).trim();
  if (root === "") {
    throw new Error(`${repoPath} has no working tree (bare repository?)`);
  }
  const format = (await git(["rev-parse", "--show-object-format"], {
    cwd: root,
    signal,
  })).trim();
  const objectFormat: ObjectFormat = format === "sha256" ? "sha256" : "sha1";
  const head = await execGit(["rev-parse", "--verify", "-q", "HEAD"], {
    cwd: root,
    signal,
  });
  return {
    root,
    objectFormat,
    head: head.exitCode === 0 ? head.stdout.trim() : zeroOid(objectFormat),
  };
}

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.lstat(path);
    return true;
  } catch (error) {
    // NotADirectory: a parent segment is a file, so the path cannot exist.
    if (
      error instanceof Deno.errors.NotFound ||
      error instanceof Deno.errors.NotADirectory
    ) {
      return false;
    }
    throw error;
  }
}

async function gitPath(
  root: string,
  name: string,
  signal?: AbortSignal,
): Promise<string> {
  return (await git(
    ["rev-parse", "--path-format=absolute", "--git-path", name],
    { cwd: root, signal },
  )).trim();
}

/**
 * Refuses to build a commit while git is in the middle of another operation:
 * a commit made now would drop the merge parent or interleave with a rebase.
 * Also refuses while another git process holds the index lock.
 */
export async function assertNoOperationInProgress(
  root: string,
  signal?: AbortSignal,
): Promise<void> {
  const markers: [string, string][] = [
    ["MERGE_HEAD", "a merge"],
    ["CHERRY_PICK_HEAD", "a cherry-pick"],
    ["REVERT_HEAD", "a revert"],
    ["rebase-merge", "a rebase"],
    ["rebase-apply", "a rebase or am"],
  ];
  for (const [name, what] of markers) {
    if (await exists(await gitPath(root, name, signal))) {
      throw new Error(
        `${what} is in progress in ${root}; finish or abort it before committing a selected scope`,
      );
    }
  }
  const index = await gitPath(root, "index", signal);
  if (await exists(`${index}.lock`)) {
    throw new Error(
      `${index}.lock exists: another git process is using the index`,
    );
  }
}

/**
 * Refuses selected paths that are, or lie inside, a nested repository. git add
 * on a path inside an untracked nested repository exits 0 and stages nothing,
 * which would make a scope look already committed. A path that is exactly a
 * submodule HEAD already records (a gitlink) is allowed, so a submodule pointer
 * can still be committed.
 */
export async function assertNoNestedRepositories(
  root: string,
  paths: readonly string[],
  headGitlinks: ReadonlySet<string>,
): Promise<void> {
  for (const raw of paths) {
    const segments = normaliseScopePath(raw).split("/").filter((s) => s);
    for (let i = 1; i <= segments.length; i++) {
      const dir = segments.slice(0, i).join("/");
      if (!(await exists(`${root}/${dir}/.git`))) continue;
      if (i === segments.length && headGitlinks.has(dir)) break;
      throw new Error(
        i === segments.length
          ? `${raw} is a nested repository; commit it with a separate @swamp/git instance whose repoPath is ${root}/${dir}`
          : `${raw} is inside the nested repository ${dir}; commit it with a separate @swamp/git instance whose repoPath is ${root}/${dir}`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Isolated index
// ---------------------------------------------------------------------------

export interface IsolatedIndex {
  /** Environment for every git call that should use the isolated index. */
  env: Record<string, string>;
  /** The tree the index was seeded with: HEAD's tree, or the empty tree. */
  baseTree: string;
  call: GitCall;
}

/**
 * Runs `fn` against a fresh index file inside the git directory, seeded from
 * `treeish` (or empty when it is the all-zero id), and removes the file after.
 * The repository's own index is never opened for writing.
 */
export async function withIsolatedIndex<T>(
  root: string,
  treeish: string,
  signal: AbortSignal | undefined,
  fn: (index: IsolatedIndex) => Promise<T>,
): Promise<T> {
  const file = await gitPath(
    root,
    `swamp-selected-index-${crypto.randomUUID()}`,
    signal,
  );
  const env = { GIT_INDEX_FILE: file, GIT_LITERAL_PATHSPECS: "1" };
  const call: GitCall = { cwd: root, signal, env };
  try {
    if (isZeroOid(treeish)) {
      await git(["read-tree", "--empty"], call);
    } else {
      await git(["read-tree", treeish], call);
    }
    const baseTree = (await git(["write-tree"], call)).trim();
    return await fn({ env, baseTree, call });
  } finally {
    // Best effort: throwing here would replace the error that brought us
    // here. A leftover swamp-selected-index-* file is inert and safe to delete.
    for (const leftover of [file, `${file}.lock`]) {
      await Deno.remove(leftover).catch(() => {});
    }
  }
}

/** Index entries under the selected paths, stage 0 only. */
async function scopeEntriesOf(
  index: IsolatedIndex,
  paths: readonly string[],
): Promise<ScopeEntry[]> {
  const raw = await git(
    ["ls-files", "--stage", "-z", "--full-name", "--", ...paths],
    index.call,
  );
  return parseLsFilesStage(raw).map(({ mode, oid, path }) => ({
    mode,
    oid,
    path,
  })).sort(byPath);
}

/** The entries a commit or tree holds under the selected paths. */
export async function readTreeScope(
  root: string,
  treeish: string,
  paths: readonly string[],
  signal?: AbortSignal,
): Promise<{ entries: ScopeEntry[]; digest: string }> {
  const entries = await withIsolatedIndex(
    root,
    treeish,
    signal,
    (index) => scopeEntriesOf(index, paths),
  );
  return { entries, digest: await canonicalScopeDigest(entries) };
}

export interface Selection {
  /** HEAD's entries under the scope. */
  headEntries: ScopeEntry[];
  headDigest: string;
  /** The working tree's entries under the scope — what would be committed. */
  scopeEntries: ScopeEntry[];
  scopeDigest: string;
  changes: ScopeChange[];
  baseTree: string;
  targetTree: string;
}

/**
 * Stages the selected paths' working-tree content into an isolated index
 * seeded from `head`, and reports what HEAD holds there, what the working tree
 * holds there, and the tree a commit would get. When `whileStaged` is given it
 * runs with the populated isolated index, so a caller can commit exactly the
 * tree that was measured.
 */
export interface ReadSelectionOptions<T> {
  signal?: AbortSignal;
  /**
   * Refuse selected paths that match nothing in HEAD or the working tree.
   * inspect_selected sets it, because such a path is a mistake there. A commit
   * leaves it off: a deletion the scope already committed is in neither, and a
   * re-run must reach the no-op decision instead of failing.
   */
  requireMatch?: boolean;
  /**
   * Runs with the populated isolated index, so a caller can commit exactly the
   * tree that was measured.
   */
  whileStaged?: (index: IsolatedIndex, selection: Selection) => Promise<T>;
}

export async function readSelection<T = void>(
  root: string,
  head: string,
  paths: readonly string[],
  opts: ReadSelectionOptions<T> = {},
): Promise<{ selection: Selection; result?: T }> {
  const { signal, requireMatch = false, whileStaged } = opts;
  return await withIsolatedIndex(root, head, signal, async (index) => {
    const headEntries = await scopeEntriesOf(index, paths);
    await assertNoNestedRepositories(
      root,
      paths,
      new Set(
        headEntries.filter((e) => e.mode === GITLINK_MODE).map((e) => e.path),
      ),
    );

    // git add refuses a pathspec that matches nothing, so a path that is in
    // neither HEAD nor the working tree is left out of it. It has nothing to
    // stage: a deletion the scope already holds, or a mistake requireMatch
    // reports below.
    const addable: string[] = [];
    for (const p of paths) {
      if (
        headEntries.some((e) => inScope(e.path, [p])) ||
        await exists(`${root}/${normaliseScopePath(p)}`)
      ) {
        addable.push(p);
      }
    }
    if (addable.length > 0) {
      const add = await execGit(["add", "-A", "--", ...addable], {
        cwd: root,
        signal,
        env: index.env,
      });
      if (add.exitCode !== 0) {
        throw new Error(
          `could not stage the selected paths (git add exit ${add.exitCode}): ${add.stderr.trim()}`,
        );
      }
    }

    // git add on the isolated index cannot see the real index's
    // skip-worktree and assume-unchanged bits, so it would stage working-tree
    // content git commit leaves out (a hidden local edit, or a sparse path
    // missing on disk). Those entries keep the real index's version, as a
    // normal commit would.
    const flagged = parseFlaggedIndexEntries(
      await git(["ls-files", "-v", "--stage", "-z", "--full-name"], {
        cwd: root,
        signal,
      }),
    ).filter((e) => e.stage === 0 && inScope(e.path, paths));
    for (let i = 0; i < flagged.length; i += HASH_BATCH) {
      const batch = flagged.slice(i, i + HASH_BATCH);
      await git(
        [
          "update-index",
          "--add",
          ...batch.flatMap((e) => [
            "--cacheinfo",
            `${e.mode},${e.oid},${e.path}`,
          ]),
        ],
        index.call,
      );
    }

    const scopeEntries = await scopeEntriesOf(index, paths);
    const headLinks = new Set(
      headEntries.filter((e) => e.mode === GITLINK_MODE).map((e) => e.path),
    );
    const newLinks = scopeEntries.filter((e) =>
      e.mode === GITLINK_MODE && !headLinks.has(e.path)
    );
    if (newLinks.length > 0) {
      throw new Error(
        `the scope contains nested repositories (${
          newLinks.map((e) => e.path).join(", ")
        }); select paths outside them and commit each with a separate @swamp/git instance`,
      );
    }

    const unmatched = paths.filter((p) =>
      !headEntries.some((e) => inScope(e.path, [p])) &&
      !scopeEntries.some((e) => inScope(e.path, [p]))
    );
    if (requireMatch && unmatched.length > 0) {
      throw new Error(
        `selected paths match nothing in HEAD or the working tree: ${
          unmatched.join(", ")
        }`,
      );
    }

    const targetTree = (await git(["write-tree"], index.call)).trim();
    const changes = parseRawDiff(
      await git(
        [
          "diff-tree",
          "-r",
          "-z",
          "--raw",
          "--no-renames",
          index.baseTree,
          targetTree,
        ],
        { cwd: root, signal },
      ),
    );
    const selection: Selection = {
      headEntries,
      headDigest: await canonicalScopeDigest(headEntries),
      scopeEntries,
      scopeDigest: await canonicalScopeDigest(scopeEntries),
      changes,
      baseTree: index.baseTree,
      targetTree,
    };
    const result = whileStaged
      ? await whileStaged(index, selection)
      : undefined;
    return { selection, result };
  });
}

// ---------------------------------------------------------------------------
// The repository's own index and working tree, outside the scope
// ---------------------------------------------------------------------------

export interface Baseline {
  /** Real-index entries under the scope (stage 0). */
  scopeIndexEntries: ScopeEntry[];
  unrelatedIndexDigest: string;
  unrelatedWorktreeDigest: string;
  unrelatedStaged: string[];
  partiallyStaged: string[];
}

/**
 * Reads the repository's own index and working tree — never writing either —
 * and digests everything outside the scope. Refuses an index with unmerged
 * entries: a scope cannot be committed on top of an unresolved conflict.
 */
export async function readBaseline(
  root: string,
  objectFormat: ObjectFormat,
  paths: readonly string[],
  selection: Pick<Selection, "headEntries" | "scopeEntries" | "baseTree">,
  signal?: AbortSignal,
): Promise<Baseline> {
  // GIT_LITERAL_PATHSPECS is not needed: no path is passed to these calls.
  const call: GitCall = { cwd: root, signal };

  const index = parseLsFilesStage(
    await git(["ls-files", "--stage", "-z", "--full-name"], call),
  );
  const unmerged = [
    ...new Set(index.filter((e) => e.stage !== 0).map((e) => e.path)),
  ];
  if (unmerged.length > 0) {
    throw new Error(
      `the index has unresolved conflicts: ${unmerged.join(", ")}`,
    );
  }
  const unrelatedIndex = index.filter((e) => !inScope(e.path, paths));
  const scopeIndexEntries = index
    .filter((e) => inScope(e.path, paths))
    .map(({ mode, oid, path }) => ({ mode, oid, path }));

  const staged = (await git(
    ["diff-index", "--cached", "--name-only", "-z", selection.baseTree],
    call,
  )).split("\0").filter((p) => p !== "");
  const unrelatedStaged = staged.filter((p) => !inScope(p, paths)).sort();

  const status = parsePorcelainV2(
    await git(
      [
        // Without it, status may take index.lock to write refreshed stat data
        // back to the index: these methods must not write it, and must not
        // make a concurrent git command fail on the lock.
        "--no-optional-locks",
        "status",
        "--porcelain=v2",
        "-z",
        "--untracked-files=all",
        "--ignore-submodules=none",
        // One record per path, so a staged rename across the scope boundary
        // does not turn into a different out-of-scope record after the commit.
        "--no-renames",
        // status.showStash would add a "# stash N" header line.
        "--no-show-stash",
      ],
      call,
    ),
  ).filter((r) => !inScope(r.path, paths)).sort(byPath);
  const hashes = await contentHashes(
    root,
    status.filter((r) => r.worktreeDirty).map((r) => r.path),
    signal,
  );
  const worktreeLines: string[] = [];
  for (const record of status) {
    worktreeLines.push(record.line);
    if (record.worktreeDirty) worktreeLines.push(hashes.get(record.path)!);
  }

  // A selected path is partially staged when the index holds a third version,
  // neither HEAD's nor the working tree's — including no entry at all, as
  // `git rm --cached` leaves. Committing the scope replaces it.
  const key = (e: ScopeEntry | undefined) => e ? `${e.mode} ${e.oid}` : "";
  const headBy = new Map(selection.headEntries.map((e) => [e.path, e]));
  const treeBy = new Map(selection.scopeEntries.map((e) => [e.path, e]));
  const indexBy = new Map(scopeIndexEntries.map((e) => [e.path, e]));
  const candidates = new Set([
    ...headBy.keys(),
    ...treeBy.keys(),
    ...indexBy.keys(),
  ]);
  const partiallyStaged = [...candidates].filter((path) => {
    const entry = indexBy.get(path);
    const staged = key(entry);
    if (staged === key(headBy.get(path))) return false;
    if (staged === key(treeBy.get(path))) return false;
    // `git add -N` records an empty blob for a new file; it is a marker,
    // not staged content.
    return !(entry?.oid === EMPTY_BLOB[objectFormat] && !headBy.has(path));
  }).sort();

  return {
    scopeIndexEntries,
    unrelatedIndexDigest: await sha256OfLines(
      unrelatedIndex.map((e) => `${e.mode} ${e.oid} ${e.stage} ${e.path}`),
    ),
    unrelatedWorktreeDigest: await sha256OfLines(worktreeLines),
    unrelatedStaged,
    partiallyStaged,
  };
}

/** How many files one `git hash-object` call hashes, to bound argv length. */
const HASH_BATCH = 100;

/**
 * A content marker per repository-relative path: a regular file's blob id
 * (raw bytes, no filters), a symlink's target, or `directory` / `absent`.
 * Files are hashed by git, which streams them, so a large untracked file is
 * never read into memory here.
 */
async function contentHashes(
  root: string,
  paths: readonly string[],
  signal?: AbortSignal,
): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const files: string[] = [];
  for (const path of paths) {
    const full = `${root}/${path}`;
    let info: Deno.FileInfo;
    try {
      info = await Deno.lstat(full);
    } catch (error) {
      if (
        error instanceof Deno.errors.NotFound ||
        error instanceof Deno.errors.NotADirectory
      ) {
        out.set(path, "absent");
        continue;
      }
      throw error;
    }
    if (info.isSymlink) out.set(path, `link ${await Deno.readLink(full)}`);
    else if (info.isDirectory) out.set(path, "directory");
    else files.push(path);
  }
  for (let i = 0; i < files.length; i += HASH_BATCH) {
    const batch = files.slice(i, i + HASH_BATCH);
    const oids = (await git(
      ["hash-object", "--no-filters", "--", ...batch],
      { cwd: root, signal },
    )).split("\n").filter((l) => l !== "");
    if (oids.length !== batch.length) {
      throw new Error(
        `git hash-object returned ${oids.length} ids for ${batch.length} files`,
      );
    }
    batch.forEach((path, n) => out.set(path, `file ${oids[n]}`));
  }
  return out;
}
