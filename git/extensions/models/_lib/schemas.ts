import { z } from "npm:zod@4.6.7";

// ---------------------------------------------------------------------------
// Global arguments
// ---------------------------------------------------------------------------

export const GlobalArgsSchema = z.object({
  repoPath: z.string().default(".")
    .describe("Path to the git repository"),
  remote: z.string().default("origin").refine(
    (v) => !v.startsWith("-"),
    { message: "must not start with a dash (interpreted as a git flag)" },
  )
    .describe("Default remote name"),
  authorName: z.string().optional()
    .describe("Commit author name (applied via git -c flags)"),
  authorEmail: z.string().optional()
    .describe("Commit author email (applied via git -c flags)"),
});

export type GlobalArgs = z.infer<typeof GlobalArgsSchema>;

// ---------------------------------------------------------------------------
// Shared refinements
// ---------------------------------------------------------------------------

const safeRef = z.string().refine(
  (v) => !v.startsWith("-"),
  { message: "must not start with a dash (interpreted as a git flag)" },
);

const safeRefOptional = z.string().optional().refine(
  (v) => v === undefined || !v.startsWith("-"),
  { message: "must not start with a dash (interpreted as a git flag)" },
);

/**
 * A git-parseable date string.
 *
 * Deliberately thin: git is the authoritative validator and rejects anything it
 * cannot parse with `fatal: invalid date format: <value>` and a non-zero exit.
 * Re-implementing its parser here would only narrow what callers can express —
 * git accepts ISO 8601, RFC 2822, `@<epoch> <tz>`, and relative forms like
 * "2 hours ago". What we do reject is input that would corrupt the environment
 * block a date is passed through: empty values and embedded control characters,
 * where a newline could smuggle a second assignment.
 */
const gitDate = z.string().optional().refine(
  (v) => v === undefined || v.trim().length > 0,
  { message: "must not be empty" },
).refine(
  (v) => v === undefined || !/[\n\r\0]/.test(v),
  {
    message:
      "must not contain control characters (newline, carriage return, or null)",
  },
);

// ---------------------------------------------------------------------------
// Method argument schemas
// ---------------------------------------------------------------------------

export const CloneArgsSchema = z.object({
  url: z.string().min(1)
    .describe("Repository URL to clone"),
  path: z.string().optional()
    .describe("Destination path (defaults to repo name)"),
  depth: z.number().int().min(0).optional()
    .describe("Clone depth (0 = full history, omit for default)"),
  branch: safeRefOptional
    .describe("Branch to checkout after clone"),
  token: z.string().optional().meta({ sensitive: true })
    .describe("Auth token for authenticated HTTPS clone"),
});

export type CloneArgs = z.infer<typeof CloneArgsSchema>;

export const EnsureCheckoutArgsSchema = z.object({
  url: z.string().min(1)
    .describe("Repository URL to check out"),
  path: z.string().min(1)
    .describe(
      "Destination path; cloned when absent or empty, updated when it is already a checkout of the same repository",
    ),
  ref: safeRefOptional
    .describe(
      "Branch to check out (defaults to the remote's default branch). Tags and SHAs are not supported.",
    ),
  depth: z.number().int().min(0).optional()
    .describe(
      "Clone depth (0 = full history, omit for default). On update, only applied when the checkout is already shallow.",
    ),
  reset: z.boolean().default(false)
    .describe(
      "Force the checkout to match the remote branch: checkout --force -B <ref> and clean -fd. Discards local changes; ignored files are kept.",
    ),
  branch: safeRefOptional
    .describe(
      "Working branch to create or move to HEAD with checkout -B (re-running is a no-op)",
    ),
  token: z.string().optional().meta({ sensitive: true })
    .describe(
      "Auth token for an https:// URL, sent as a per-invocation header scoped to the URL's host and never written to .git/config",
    ),
});

export type EnsureCheckoutArgs = z.infer<typeof EnsureCheckoutArgsSchema>;

export const DiffArgsSchema = z.object({
  base: safeRef
    .describe("Base ref (SHA, branch, tag, HEAD~1, etc.)"),
  head: safeRef.default("HEAD")
    .describe("Head ref"),
  nameOnly: z.boolean().default(false)
    .describe("Only return changed file paths"),
  diffFilter: z.string().optional()
    .describe("Diff filter flags (e.g. 'd' to exclude deleted files)"),
  paths: z.array(z.string()).optional()
    .describe("Path filters (git pathspecs after --)"),
  stat: z.boolean().default(false)
    .describe("Show diffstat summary instead of patch"),
  threeWay: z.boolean().default(false)
    .describe("Use three-dot (merge-base) diff syntax"),
});

export type DiffArgs = z.infer<typeof DiffArgsSchema>;

export const StatusArgsSchema = z.object({
  paths: z.array(z.string()).optional()
    .describe("Filter status to specific paths"),
});

export type StatusArgs = z.infer<typeof StatusArgsSchema>;

export const LogArgsSchema = z.object({
  paths: z.array(z.string()).optional()
    .describe("Scope log to specific directories or files"),
  maxCount: z.number().int().positive().optional()
    .describe("Maximum number of commits to return"),
  format: z.string().optional()
    .describe("Custom --format string (disables structured parsing)"),
});

export type LogArgs = z.infer<typeof LogArgsSchema>;

export const CommitArgsSchema = z.object({
  message: z.string().min(1)
    .describe("Commit message"),
  paths: z.array(z.string()).optional()
    .describe("Specific paths to stage before committing"),
  addAll: z.boolean().default(false)
    .describe("Run git add -A before committing"),
  authorDate: gitDate
    .describe(
      "Author date (any git-parseable format). Also sets the committer date unless committerDate is given explicitly",
    ),
  committerDate: gitDate
    .describe(
      "Committer date (any git-parseable format). Defaults to authorDate when that is set",
    ),
});

export type CommitArgs = z.infer<typeof CommitArgsSchema>;

export const AmendArgsSchema = z.object({
  message: z.string().min(1).optional()
    .describe("New commit message (omit to keep existing message)"),
  paths: z.array(z.string()).optional()
    .describe("Additional paths to stage before amending"),
  addAll: z.boolean().default(false)
    .describe("Run git add -A before amending"),
  keepMessage: z.boolean().default(false)
    .describe("Keep the existing commit message (--no-edit)"),
  authorDate: gitDate
    .describe(
      "Author date (any git-parseable format). Also sets the committer date unless committerDate is given explicitly. The original author name and email are preserved",
    ),
  committerDate: gitDate
    .describe(
      "Committer date (any git-parseable format). Defaults to authorDate when that is set",
    ),
}).refine(
  (v) => v.message !== undefined || v.keepMessage,
  {
    message:
      "either message or keepMessage must be provided — amend needs a message source",
  },
).refine(
  (v) => !(v.message !== undefined && v.keepMessage),
  {
    message:
      "message and keepMessage are mutually exclusive — provide one or the other",
  },
);

export type AmendArgs = z.infer<typeof AmendArgsSchema>;

export const PushArgsSchema = z.object({
  remote: safeRefOptional
    .describe("Remote name (defaults to global remote)"),
  branch: safeRef
    .describe("Branch to push"),
  force: z.boolean().default(false)
    .describe("Force push (--force)"),
  forceWithLease: z.boolean().default(false)
    .describe(
      "Force push with lease check (--force-with-lease) — refuses when the remote moved since the last fetch",
    ),
  setUpstream: z.boolean().default(false)
    .describe("Set upstream tracking (-u)"),
}).refine(
  (v) => !(v.force && v.forceWithLease),
  {
    message:
      "force and forceWithLease are mutually exclusive — use one or the other",
  },
);

export type PushArgs = z.infer<typeof PushArgsSchema>;

export const BranchArgsSchema = z.object({
  name: safeRefOptional
    .describe("Branch name to create or switch to"),
  create: z.boolean().default(false)
    .describe("Create a new branch"),
  orphan: z.boolean().default(false)
    .describe(
      "Create an orphan branch with no parent history (requires create: true)",
    ),
  startPoint: safeRefOptional
    .describe("Base ref for new branch creation"),
  force: z.boolean().default(false)
    .describe(
      "With create: use checkout -B so an existing branch is reset to the start point instead of failing (re-runnable)",
    ),
  list: z.boolean().default(false)
    .describe("List all local branches"),
}).refine(
  (v) => !v.orphan || v.create,
  {
    message: "orphan requires create to be true",
  },
).refine(
  (v) => !(v.orphan && v.startPoint),
  {
    message:
      "orphan and startPoint are mutually exclusive — orphan branches have no parent",
  },
).refine(
  (v) => !v.force || v.create,
  {
    message: "force requires create to be true",
  },
).refine(
  (v) => !(v.orphan && v.force),
  {
    message:
      "orphan and force are mutually exclusive — git has no -B form of --orphan",
  },
);

export type BranchArgs = z.infer<typeof BranchArgsSchema>;

export const PullArgsSchema = z.object({
  remote: safeRefOptional
    .describe("Remote name (defaults to global remote)"),
  branch: safeRefOptional
    .describe("Branch to pull"),
  rebase: z.boolean().default(false)
    .describe("Rebase local commits on top of upstream (--rebase)"),
  ffOnly: z.boolean().default(false)
    .describe("Only fast-forward, fail if not possible (--ff-only)"),
});

export type PullArgs = z.infer<typeof PullArgsSchema>;

export const FetchArgsSchema = z.object({
  remote: safeRefOptional
    .describe("Remote name (defaults to global remote)"),
  tags: z.boolean().default(false)
    .describe("Fetch all tags from the remote (--tags)"),
  prune: z.boolean().default(false)
    .describe("Remove remote-tracking refs that no longer exist (--prune)"),
  depth: z.number().int().min(0).optional()
    .describe("Limit fetch to specified depth"),
});

export type FetchArgs = z.infer<typeof FetchArgsSchema>;

export const CherryPickArgsSchema = z.object({
  commits: z.array(safeRef).optional()
    .describe("Commit SHAs to cherry-pick (in order)"),
  noCommit: z.boolean().default(false)
    .describe("Apply changes without committing (--no-commit)"),
  abort: z.boolean().default(false)
    .describe("Abort an in-progress cherry-pick (--abort)"),
});

export type CherryPickArgs = z.infer<typeof CherryPickArgsSchema>;

export const ConfigArgsSchema = z.object({
  key: z.string().min(1).refine(
    (v) => !v.startsWith("-"),
    { message: "must not start with a dash (interpreted as a git flag)" },
  )
    .describe("Config key (e.g. user.name, user.email)"),
  value: z.string().optional().refine(
    (v) => v === undefined || !v.startsWith("-"),
    { message: "must not start with a dash (interpreted as a git flag)" },
  )
    .describe("Value to set (omit to read current value)"),
  scope: z.enum(["local", "global"]).default("local")
    .describe("Config scope for set operations"),
});

export type ConfigArgs = z.infer<typeof ConfigArgsSchema>;

// ---------------------------------------------------------------------------
// Resource schemas
// ---------------------------------------------------------------------------

export const CloneResultSchema = z.object({
  path: z.string(),
  url: z.string(),
  depth: z.number().int().optional(),
  branch: z.string().optional(),
});

export const CheckoutResultSchema = z.object({
  path: z.string()
    .describe("Absolute, symlink-resolved path of the checkout"),
  url: z.string()
    .describe("Repository URL with credentials scrubbed"),
  ref: z.string()
    .describe("Resolved target branch"),
  branch: z.string().optional()
    .describe("Working branch, when one was requested"),
  sha: z.string()
    .describe(
      "HEAD after the operation — with reset off, wherever HEAD already was",
    ),
  action: z.enum(["cloned", "updated", "reused"])
    .describe(
      "cloned: freshly cloned; updated: reset moved HEAD; reused: existing checkout, HEAD unchanged",
    ),
});

export const DiffResultSchema = z.object({
  files: z.array(z.string()),
  raw: z.string(),
  count: z.number().int(),
  base: z.string(),
  head: z.string(),
});

export const StatusEntrySchema = z.object({
  path: z.string(),
  status: z.string(),
});

export const StatusResultSchema = z.object({
  entries: z.array(StatusEntrySchema),
  clean: z.boolean(),
  count: z.number().int(),
  raw: z.string(),
});

export const CommitEntrySchema = z.object({
  sha: z.string(),
  author: z.string(),
  date: z.string(),
  message: z.string(),
});

export const LogResultSchema = z.object({
  commits: z.array(CommitEntrySchema),
  count: z.number().int(),
  raw: z.string().optional(),
});

export const CommitResultSchema = z.object({
  sha: z.string(),
  message: z.string(),
  authorDate: z.string(),
  committerDate: z.string(),
});

export const AmendResultSchema = z.object({
  oldSha: z.string(),
  newSha: z.string(),
  message: z.string(),
  authorDate: z.string(),
  committerDate: z.string(),
});

export const PushResultSchema = z.object({
  remote: z.string(),
  branch: z.string(),
  forced: z.boolean(),
  forceWithLease: z.boolean(),
});

export const BranchResultSchema = z.object({
  current: z.string().optional(),
  branches: z.array(z.string()).optional(),
  created: z.boolean().optional(),
  orphan: z.boolean().optional(),
});

export const PullResultSchema = z.object({
  remote: z.string(),
  branch: z.string().optional(),
  alreadyUpToDate: z.boolean(),
  raw: z.string(),
});

export const FetchResultSchema = z.object({
  remote: z.string(),
  tags: z.boolean(),
  pruned: z.boolean(),
  raw: z.string(),
});

export const CherryPickResultSchema = z.object({
  commits: z.array(z.string()),
  conflict: z.boolean(),
  conflictFiles: z.array(z.string()).optional(),
  aborted: z.boolean().optional(),
  raw: z.string(),
});

export const ConfigResultSchema = z.object({
  key: z.string(),
  value: z.string(),
});

// ---------------------------------------------------------------------------
// remote_ref
// ---------------------------------------------------------------------------

export const RemoteRefArgsSchema = z.object({
  remote: safeRefOptional
    .describe("Remote name (defaults to global remote)"),
  ref: safeRef
    .describe(
      "Ref to look up (e.g. 'refs/heads/main', 'main', 'v1.0.0'). Fully-qualified refs avoid ambiguity.",
    ),
});

export type RemoteRefArgs = z.infer<typeof RemoteRefArgsSchema>;

export const RemoteRefResultSchema = z.object({
  remote: z.string(),
  ref: z.string(),
  sha: z.string(),
});

// ---------------------------------------------------------------------------
// is_ancestor
// ---------------------------------------------------------------------------

export const IsAncestorArgsSchema = z.object({
  ancestor: safeRef
    .describe("Ref to test as ancestor (SHA, branch, tag)"),
  descendant: safeRef
    .describe("Ref to test as descendant (SHA, branch, tag)"),
});

export type IsAncestorArgs = z.infer<typeof IsAncestorArgsSchema>;

export const IsAncestorResultSchema = z.object({
  ancestor: z.string(),
  descendant: z.string(),
  isAncestor: z.boolean(),
});

// ---------------------------------------------------------------------------
// remove_worktree
// ---------------------------------------------------------------------------

export const RemoveWorktreeArgsSchema = z.object({
  path: z.string().min(1).refine(
    (v) => !v.startsWith("-"),
    { message: "must not start with a dash (interpreted as a git flag)" },
  )
    .describe("Path of the worktree to remove"),
});

export type RemoveWorktreeArgs = z.infer<typeof RemoveWorktreeArgsSchema>;

export const RemoveWorktreeResultSchema = z.object({
  path: z.string(),
  removed: z.boolean(),
  alreadyAbsent: z.boolean(),
  reason: z.string(),
});

// ---------------------------------------------------------------------------
// ensure_worktree / verify_worktree
// ---------------------------------------------------------------------------

// `..` is refused rather than resolved: collapsing it before symlinks are
// resolved can name a different directory than the kernel would.
const worktreePath = z.string().min(1).refine(
  (v) => !v.startsWith("-"),
  { message: "must not start with a dash (interpreted as a git flag)" },
).refine(
  // Either separator: on Windows a\..\b is the same path as a/../b.
  (v) => !v.split(/[\\/]/).includes(".."),
  { message: "must not contain a '..' segment" },
);

const worktreeRef = z.string().min(1).refine(
  (v) => !v.startsWith("-"),
  { message: "must not start with a dash (interpreted as a git flag)" },
);

// A plain branch name: refs/heads/x would become refs/heads/refs/heads/x.
const worktreeBranch = worktreeRef.refine(
  (v) => !v.startsWith("refs/"),
  { message: "must be a branch name, not a ref (drop the refs/heads/ prefix)" },
);

/** A full commit id: 40 hex (SHA-1) or 64 hex (SHA-256 repositories). */
const commitSha = z.string().regex(
  /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/,
  { message: "must be a full lowercase commit SHA" },
);

export const EnsureWorktreeArgsSchema = z.object({
  path: worktreePath
    .describe(
      "Worktree path; created when absent or empty, reused when it is already this branch's worktree. Relative paths resolve against the current directory.",
    ),
  branch: worktreeBranch
    .describe(
      "Work-item branch: created from the base when it does not exist, attached when it exists and is not checked out elsewhere",
    ),
  base: worktreeRef
    .describe(
      "Exact base fetched from the remote: a full commit SHA, refs/heads/<name>, refs/tags/<name>, or a bare name meaning refs/heads/<name>",
    ),
  root: worktreePath.optional()
    .describe("Bounded worktree root; path must be strictly inside it"),
  expectedBaseCommit: commitSha.optional()
    .describe(
      "Fail unless the worktree's baseCommit (merge-base of its HEAD and the fetched base) equals this SHA",
    ),
  requireCleanPrimary: z.boolean().default(false)
    .describe(
      "Refuse when the primary checkout has changes; registered worktrees nested inside it do not count",
    ),
});

export type EnsureWorktreeArgs = z.infer<typeof EnsureWorktreeArgsSchema>;

export const WorktreeResultSchema = z.object({
  primaryRoot: z.string()
    .describe("Canonical path of the primary checkout (or bare repository)"),
  subjectRoot: z.string()
    .describe("Canonical (absolute, symlink-resolved) worktree path"),
  branch: z.string(),
  remote: z.string(),
  baseRef: z.string()
    .describe("Fully-qualified ref, or the SHA, that was fetched"),
  baseRefCommit: z.string()
    .describe("Commit the base pointed to on the remote at fetch time"),
  baseCommit: z.string()
    .describe(
      "Merge-base of the worktree HEAD and baseRefCommit — equal to baseRefCommit on creation, stable across rework after the base moves",
    ),
  head: z.string(),
  action: z.enum(["created", "attached", "reused"])
    .describe(
      "created: new branch and worktree; attached: existing branch checked out into a new or re-added worktree; reused: existing worktree left untouched",
    ),
  dirty: z.boolean()
    .describe("Whether the worktree has uncommitted or untracked changes"),
});

export const VerifyWorktreeArgsSchema = z.object({
  path: worktreePath
    .describe("Worktree path to verify"),
  branch: worktreeBranch
    .describe("Branch the worktree must be on"),
  expectedBaseCommit: commitSha
    .describe("Commit that must be present locally and an ancestor of HEAD"),
  root: worktreePath.optional()
    .describe("Bounded worktree root; path must be strictly inside it"),
  expectedUrl: z.string().min(1).optional()
    .describe(
      "Repository URL the remote must point at, compared host-and-path so https, ssh, and scp spellings match",
    ),
});

export type VerifyWorktreeArgs = z.infer<typeof VerifyWorktreeArgsSchema>;

export const WorktreeVerificationSchema = z.object({
  primaryRoot: z.string(),
  subjectRoot: z.string(),
  branch: z.string(),
  head: z.string(),
  baseCommit: z.string(),
  dirty: z.boolean(),
  verifiedAt: z.string()
    .describe("ISO 8601 time the verification ran"),
});

// ---------------------------------------------------------------------------
// upstream_state
// ---------------------------------------------------------------------------

export const UpstreamStateArgsSchema = z.object({
  branch: safeRefOptional
    .describe("Branch to check (defaults to current HEAD branch)"),
});

export type UpstreamStateArgs = z.infer<typeof UpstreamStateArgsSchema>;

export const UpstreamStateResultSchema = z.object({
  branch: z.string(),
  hasUpstream: z.boolean()
    .describe(
      "True when the branch has a configured upstream (remote + merge ref), even if the tracking ref is not locally available",
    ),
  upstream: z.string()
    .describe(
      "Upstream tracking ref (e.g. origin/main) when trackingRefAvailable is true, otherwise empty string",
    ),
  configuredUpstream: z.string()
    .describe(
      "Configured upstream from branch.<name>.remote + branch.<name>.merge (e.g. origin/feature), or empty string when no upstream is configured",
    ),
  trackingRefAvailable: z.boolean()
    .describe(
      "Whether the remote-tracking ref exists locally (git rev-parse @{u} resolved). When false, ahead/behind/pushed/synced are defaults (0/false) — check this field first.",
    ),
  ahead: z.number().int(),
  behind: z.number().int(),
  pushed: z.boolean(),
  synced: z.boolean(),
});

// ---------------------------------------------------------------------------
// worktree_diff
// ---------------------------------------------------------------------------

export const WorktreeDiffArgsSchema = z.object({
  base: safeRef.default("HEAD")
    .describe("Base ref to compare against (SHA, branch, tag, HEAD~1, etc.)"),
  nameOnly: z.boolean().default(false)
    .describe("Only return changed file paths"),
  stat: z.boolean().default(false)
    .describe("Show diffstat summary instead of patch"),
  paths: z.array(z.string()).optional()
    .describe("Path filters (git pathspecs after --)"),
});

export type WorktreeDiffArgs = z.infer<typeof WorktreeDiffArgsSchema>;

export const WorktreeDiffResultSchema = z.object({
  files: z.array(z.string()),
  untrackedFiles: z.array(z.string()),
  raw: z.string(),
  count: z.number().int(),
  base: z.string(),
});

// ---------------------------------------------------------------------------
// inspect_selected / commit_selected / verify_selected
// ---------------------------------------------------------------------------

/**
 * A repository-relative path in a selected scope. It is passed to git as a
 * literal pathspec (GIT_LITERAL_PATHSPECS=1), so glob and `:(magic)` forms are
 * plain names. Absolute paths and `..` are refused rather than resolved: a scope
 * names paths in this repository and nothing else.
 */
const selectedPath = z.string().min(1).refine(
  (v) => !/[\n\r\0]/.test(v),
  { message: "must not contain control characters" },
).refine(
  (v) => !v.startsWith("/") && !v.startsWith("\\") && !/^[A-Za-z]:/.test(v),
  { message: "must be relative to the repository root" },
).refine(
  (v) => !v.split(/[\\/]/).includes(".."),
  { message: "must not contain a '..' segment" },
).refine(
  (v) => !v.split(/[\\/]/).some((s) => s.toLowerCase() === ".git"),
  { message: "must not name .git or anything inside it" },
);

/**
 * The scope name becomes part of data names (selection-<scope>,
 * selected-commit-<scope>), which may not contain '/', '\', '..' or NUL.
 */
const selectionScope = z.string().regex(
  /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/,
  {
    message:
      "must be 1-64 characters: letters, digits, '_', '.', '-', starting with a letter or digit",
  },
).refine((v) => !v.includes(".."), { message: "must not contain '..'" });

export const InspectSelectedArgsSchema = z.object({
  paths: z.array(selectedPath).min(1)
    .describe(
      "Repository-relative files or directories that make up the scope (literal, not globs). Additions, edits and deletions under them are all included",
    ),
  scope: selectionScope.default("default")
    .describe(
      "Name of the scope; commit_selected and verify_selected read the snapshot back by this name",
    ),
});

export type InspectSelectedArgs = z.infer<typeof InspectSelectedArgsSchema>;

export const CommitSelectedArgsSchema = z.object({
  scope: selectionScope.default("default")
    .describe("Scope recorded by inspect_selected"),
  message: z.string().min(1)
    .describe("Commit message"),
  authorDate: gitDate
    .describe(
      "Author date (any git-parseable format). Also sets the committer date unless committerDate is given explicitly",
    ),
  committerDate: gitDate
    .describe(
      "Committer date (any git-parseable format). Defaults to authorDate when that is set",
    ),
  allowPartiallyStaged: z.boolean().default(false)
    .describe(
      "Commit even when a selected path has staged content that differs from both HEAD and the working tree; that staged version is replaced by the committed one",
    ),
});

export type CommitSelectedArgs = z.infer<typeof CommitSelectedArgsSchema>;

export const VerifySelectedArgsSchema = z.object({
  scope: selectionScope.default("default")
    .describe("Scope committed by commit_selected"),
});

export type VerifySelectedArgs = z.infer<typeof VerifySelectedArgsSchema>;

const scopeEntry = z.object({
  mode: z.string(),
  oid: z.string(),
  path: z.string(),
});

export type ScopeEntry = z.infer<typeof scopeEntry>;

const scopeChange = z.object({
  path: z.string(),
  status: z.enum(["A", "M", "D", "T"]),
  oldMode: z.string(),
  newMode: z.string(),
  oldOid: z.string(),
  newOid: z.string(),
});

export type ScopeChange = z.infer<typeof scopeChange>;

/**
 * A full SHA-1 or SHA-256 object id. Ids read back from a stored snapshot or
 * receipt are passed to git as arguments, so anything else (an option such as
 * `--output=<file>`, say) is refused before it gets there.
 */
const objectId = z.string().regex(
  /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/,
  "must be a full hexadecimal object id",
);

export const SelectionSnapshotSchema = z.object({
  repoRoot: z.string()
    .describe("Canonical top-level directory of the repository"),
  scope: z.string(),
  objectFormat: z.enum(["sha1", "sha256"]),
  head: objectId
    .describe("HEAD at inspection; the all-zero id when the branch is unborn"),
  // Re-validated when read back: these paths go to git and the filesystem.
  paths: z.array(selectedPath).min(1),
  changes: z.array(scopeChange)
    .describe("How the selected working-tree content differs from HEAD"),
  scopeEntries: z.array(scopeEntry)
    .describe("Every entry the scope would commit (mode, object id, path)"),
  scopeDigest: z.string()
    .describe("sha256 over the sorted scope entries"),
  targetTree: objectId
    .describe("Tree of HEAD with the scope applied"),
  scopeIndexDigest: z.string()
    .describe("sha256 over the index's own entries under the scope"),
  partiallyStaged: z.array(z.string())
    .describe(
      "Selected paths whose staged content differs from both HEAD and the working tree",
    ),
  unrelatedStaged: z.array(z.string())
    .describe("Staged paths outside the scope, left untouched"),
  unrelatedIndexDigest: z.string()
    .describe("sha256 over the index entries outside the scope"),
  unrelatedWorktreeDigest: z.string()
    .describe(
      "sha256 over the status and content of dirty or untracked files outside the scope",
    ),
  empty: z.boolean()
    .describe("True when the scope already matches HEAD"),
  inspectedAt: z.string(),
});

export type SelectionSnapshot = z.infer<typeof SelectionSnapshotSchema>;

export const SelectedCommitResultSchema = z.object({
  scope: z.string(),
  repoRoot: z.string()
    .describe("Canonical top-level directory of the repository"),
  inspectedHead: objectId
    .describe(
      "HEAD when the scope was inspected; the all-zero id for an unborn branch",
    ),
  status: z.enum(["committed", "noop"])
    .describe(
      "committed: this run wrote a new commit; noop: the scope was already committed",
    ),
  ownCommit: z.boolean()
    .describe(
      "True when sha was made by commit_selected for this scope, so its parent and scope-only diff are checked by verify_selected",
    ),
  sha: objectId
    .describe("The commit that holds the scope"),
  parent: objectId.or(z.literal(""))
    .describe("First parent of sha; empty for a root commit"),
  tree: objectId,
  paths: z.array(selectedPath).min(1),
  scopeDigest: z.string(),
  message: z.string(),
  authorDate: z.string(),
  committerDate: z.string(),
  unrelatedIndexDigest: z.string(),
  unrelatedWorktreeDigest: z.string(),
  committedAt: z.string()
    .describe("When the commit holding the scope was recorded"),
});

export type SelectedCommitResult = z.infer<typeof SelectedCommitResultSchema>;

export const SelectedCommitVerificationSchema = z.object({
  scope: z.string(),
  sha: z.string(),
  parent: z.string(),
  tree: z.string(),
  head: z.string(),
  headIsCommit: z.boolean()
    .describe("True when HEAD is the commit itself, not a descendant"),
  checks: z.array(z.object({ name: z.string(), passed: z.boolean() })),
  verifiedAt: z.string(),
});
