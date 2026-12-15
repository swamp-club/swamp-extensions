import { z } from "npm:zod@4.6.7";
import {
  AmendArgsSchema,
  AmendResultSchema,
  BranchArgsSchema,
  BranchResultSchema,
  CheckoutResultSchema,
  CherryPickArgsSchema,
  CherryPickResultSchema,
  CloneArgsSchema,
  CloneResultSchema,
  CommitArgsSchema,
  CommitResultSchema,
  CommitSelectedArgsSchema,
  ConfigArgsSchema,
  ConfigResultSchema,
  DiffArgsSchema,
  DiffResultSchema,
  EnsureCheckoutArgsSchema,
  EnsureWorktreeArgsSchema,
  FetchArgsSchema,
  FetchResultSchema,
  GlobalArgsSchema,
  InspectSelectedArgsSchema,
  IsAncestorArgsSchema,
  IsAncestorResultSchema,
  LogArgsSchema,
  LogResultSchema,
  PullArgsSchema,
  PullResultSchema,
  PushArgsSchema,
  PushResultSchema,
  RemoteRefArgsSchema,
  RemoteRefResultSchema,
  RemoveWorktreeArgsSchema,
  RemoveWorktreeResultSchema,
  SelectedCommitResultSchema,
  SelectedCommitVerificationSchema,
  SelectionSnapshotSchema,
  StatusArgsSchema,
  StatusResultSchema,
  UpstreamStateArgsSchema,
  UpstreamStateResultSchema,
  VerifySelectedArgsSchema,
  VerifyWorktreeArgsSchema,
  WorktreeDiffArgsSchema,
  WorktreeDiffResultSchema,
  WorktreeResultSchema,
  WorktreeVerificationSchema,
} from "./_lib/schemas.ts";
import {
  runAmend,
  runBranch,
  runCherryPick,
  runClone,
  runCommit,
  runCommitSelected,
  runConfig,
  runDiff,
  runEnsureCheckout,
  runEnsureWorktree,
  runFetch,
  runInspectSelected,
  runIsAncestor,
  runLog,
  runPull,
  runPush,
  runRemoteRef,
  runRemoveWorktree,
  runStatus,
  runUpstreamState,
  runVerifySelected,
  runVerifyWorktree,
  runWorktreeDiff,
} from "./_lib/operations.ts";
import { checkGitAvailable, checkRepoInitialized } from "./_lib/checks.ts";
import type { GitContext } from "./_lib/types.ts";

/**
 * Git repository operations — structured CLI wrapper for CI automation.
 *
 * @module
 */

/** Git model — clone, ensure_checkout, diff, worktree_diff, status, log, commit, inspect_selected, commit_selected, verify_selected, amend, push, pull, fetch, cherry_pick, branch, config, remote_ref, upstream_state, is_ancestor, ensure_worktree, verify_worktree, remove_worktree. */
export const model = {
  type: "@swamp/git",
  version: "2026.12.15.1",

  globalArguments: GlobalArgsSchema,

  upgrades: [
    {
      toVersion: "2026.08.07.1",
      description:
        "Add pull, fetch, and cherry_pick methods. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.13.1",
      description:
        "Add upstream_state method for tracking-branch state. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.17.1",
      description:
        "Fix upstream_state for sparse-fetch repos: add trackingRefAvailable and configuredUpstream fields. hasUpstream now reflects configured upstream, not just local tracking ref availability.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.18.1",
      description:
        "Thread AbortSignal from model context to Git subprocesses. Cancelling a Swamp operation now terminates in-flight git commands. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.18.2",
      description:
        "Sanitize '/' in branch names used as data names for branch and push methods. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.20.1",
      description:
        "Add amend method for rewriting the most recent commit. Add forceWithLease to push for safer force-pushes. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.25.1",
      description:
        "Add remote_ref method for read-only remote ref SHA lookup via git ls-remote. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.28.1",
      description:
        "Add is_ancestor method for read-only ancestry checks, orphan branch creation via branch method, and remove_worktree method for safe worktree cleanup. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.08.30.1",
      description:
        "Add worktree_diff method for read-only working-tree diff including staged, unstaged, and untracked files. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.09.15.1",
      description:
        "Add authorDate and committerDate inputs to commit and amend. Setting authorDate alone also sets the committer date, so a reconstructed commit does not keep a wall-clock committer timestamp. commitResult and amendResult now report the resulting authorDate and committerDate. Annotated tags carry a committer timestamp too and will need the same treatment if a tag method is added. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.09.26.1",
      description:
        "Add ensure_checkout: an idempotent clone-or-update that clones when the path is absent or empty, fetches (and with reset, force-resets) when it is a checkout of the same repository, and refuses a different repository or a non-checkout directory. New checkoutResult resource. Add force to branch so create is re-runnable via checkout -B. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.09.28.1",
      description:
        "Add ensure_worktree: fetch an exact base ref and create or safely reuse one verified worktree and branch per work item, refusing unrelated or overlapping paths and preserving in-progress rework. New worktreeResult resource. Add verify_worktree: a read-only, fail-closed check of an existing worktree against branch, base lineage, root, and remote. New worktreeVerification resource. remove_worktree now compares symlink-resolved paths, so a path through a symlink (macOS /tmp) is removed instead of reported already absent. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
    {
      toVersion: "2026.12.15.1",
      description:
        "Add inspect_selected, commit_selected and verify_selected: commit an explicit working-tree scope through an isolated index while every staged and unstaged change outside the scope is left untouched. inspect_selected records a selectionSnapshot per scope name; commit_selected rejects a stale snapshot, writes the commit with a compare-and-swap HEAD update, returns a no-op receipt for an already committed scope, and records a selectedCommitResult; verify_selected checks the commit's parent, tree and scope-only diff and that unrelated work is preserved, recording selectedCommitVerification. commit_selected does not run commit hooks. No globalArguments changes.",
      upgradeAttributes: (
        old: Record<string, unknown>,
      ): Record<string, unknown> => old,
    },
  ],

  resources: {
    cloneResult: {
      description: "Result of a git clone operation",
      schema: CloneResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    checkoutResult: {
      description:
        "Result of ensure_checkout: path, scrubbed url, ref, working branch, HEAD sha, and whether the checkout was cloned, updated, or reused",
      schema: CheckoutResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    worktreeResult: {
      description:
        "Result of ensure_worktree: primary and worktree roots, branch, base ref and commits, HEAD, dirty flag, and whether the worktree was created, attached, or reused",
      schema: WorktreeResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    worktreeVerification: {
      description:
        "Result of a passing verify_worktree: roots, branch, HEAD, verified base commit, dirty flag, and verification time",
      schema: WorktreeVerificationSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    diffResult: {
      description:
        "Changed files and raw diff output from a git diff operation",
      schema: DiffResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 10,
    },
    statusResult: {
      description:
        "Working tree status: structured entries, clean/dirty flag, count",
      schema: StatusResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 10,
    },
    logResult: {
      description: "Commit history with structured entries",
      schema: LogResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 10,
    },
    commitResult: {
      description: "Result of a git commit: SHA and message",
      schema: CommitResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 10,
    },
    selectionSnapshot: {
      description:
        "Snapshot from inspect_selected: HEAD, the scope's entries and digest, target tree, partially staged paths, and digests of staged and unstaged work outside the scope",
      schema: SelectionSnapshotSchema,
      // Read back by later commit_selected and verify_selected runs, so it
      // must outlive the invocation that wrote it.
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
    selectedCommitResult: {
      description:
        "Receipt from commit_selected: committed or noop, the commit that holds the scope, its parent and tree, and the unrelated-work digests at commit time",
      schema: SelectedCommitResultSchema,
      // Read back by verify_selected and by a re-run's no-op receipt.
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
    selectedCommitVerification: {
      description:
        "Result of a passing verify_selected: the commit, its parent and tree, HEAD, and the checks that ran",
      schema: SelectedCommitVerificationSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 50,
    },
    amendResult: {
      description:
        "Result of a git commit --amend: old SHA, new SHA, and message",
      schema: AmendResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 10,
    },
    pushResult: {
      description: "Result of a git push operation",
      schema: PushResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    branchResult: {
      description:
        "Branch operation result: current branch, list, or creation status",
      schema: BranchResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    configResult: {
      description: "Git config get/set result",
      schema: ConfigResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    pullResult: {
      description: "Result of a git pull operation",
      schema: PullResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    fetchResult: {
      description: "Result of a git fetch operation",
      schema: FetchResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    cherryPickResult: {
      description:
        "Cherry-pick result: applied commits, conflict status, and conflicting files",
      schema: CherryPickResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    remoteRefResult: {
      description:
        "Remote ref lookup result: remote name, resolved ref, and SHA",
      schema: RemoteRefResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    isAncestorResult: {
      description:
        "Ancestry check result: ancestor, descendant, and boolean isAncestor flag",
      schema: IsAncestorResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    removeWorktreeResult: {
      description:
        "Worktree removal result: path, removed/alreadyAbsent flags, and reason",
      schema: RemoveWorktreeResultSchema,
      lifetime: "ephemeral" as const,
      garbageCollection: 5,
    },
    upstreamStateResult: {
      description:
        "Tracking-branch state: branch, upstream, configuredUpstream, trackingRefAvailable, ahead/behind counts (nullable), pushed/synced flags (nullable)",
      schema: UpstreamStateResultSchema,
      lifetime: "ephemeral" as const,
      // Higher than peers (5–10) per issue #1634: "how long has this been
      // unpushed" needs history that ephemeral/10 destroys.
      garbageCollection: 50,
    },
    worktreeDiffResult: {
      description:
        "Working-tree diff: tracked changes (staged + unstaged) plus untracked non-ignored files, with reviewable patch output",
      schema: WorktreeDiffResultSchema,
      lifetime: "ephemeral" as const,
      // Higher GC to preserve reviewed evidence at manual approval gates.
      garbageCollection: 50,
    },
  },

  checks: {
    "git-available": {
      description: "Verify git binary is available on PATH",
      labels: ["prerequisite"],
      appliesTo: [
        "clone",
        "ensure_checkout",
        "diff",
        "worktree_diff",
        "status",
        "log",
        "commit",
        "inspect_selected",
        "commit_selected",
        "verify_selected",
        "amend",
        "push",
        "pull",
        "fetch",
        "cherry_pick",
        "branch",
        "config",
        "remote_ref",
        "upstream_state",
        "is_ancestor",
        "ensure_worktree",
        "verify_worktree",
        "remove_worktree",
      ],
      execute: checkGitAvailable,
    },
    "repo-initialized": {
      description: "Verify the working directory is a git repository",
      labels: ["prerequisite"],
      appliesTo: [
        "diff",
        "worktree_diff",
        "status",
        "log",
        "commit",
        "inspect_selected",
        "commit_selected",
        "verify_selected",
        "amend",
        "push",
        "pull",
        "fetch",
        "cherry_pick",
        "branch",
        "config",
        "upstream_state",
        "is_ancestor",
        "ensure_worktree",
        "verify_worktree",
        "remove_worktree",
      ],
      execute: checkRepoInitialized,
    },
  },

  methods: {
    clone: {
      description: "Clone a git repository",
      arguments: CloneArgsSchema,
      execute: (args: z.input<typeof CloneArgsSchema>, ctx: GitContext) =>
        runClone(CloneArgsSchema.parse(args), ctx),
    },
    ensure_checkout: {
      description:
        "Idempotently make sure a checkout of a repository exists at a path: clone when absent, fetch (and optionally force-reset) when it is already a checkout of the same repository, refuse otherwise",
      arguments: EnsureCheckoutArgsSchema,
      execute: (
        args: z.input<typeof EnsureCheckoutArgsSchema>,
        ctx: GitContext,
      ) => runEnsureCheckout(EnsureCheckoutArgsSchema.parse(args), ctx),
    },
    ensure_worktree: {
      description:
        "Idempotently prepare one worktree and branch per work item: fetch an exact base ref, create or safely reuse a verified worktree, refuse unrelated or overlapping paths, and preserve in-progress rework",
      arguments: EnsureWorktreeArgsSchema,
      execute: (
        args: z.input<typeof EnsureWorktreeArgsSchema>,
        ctx: GitContext,
      ) => runEnsureWorktree(EnsureWorktreeArgsSchema.parse(args), ctx),
    },
    verify_worktree: {
      description:
        "Read-only, fail-closed check that an existing worktree matches the expected branch, base lineage, root, and remote — never resets or discards work",
      arguments: VerifyWorktreeArgsSchema,
      execute: (
        args: z.input<typeof VerifyWorktreeArgsSchema>,
        ctx: GitContext,
      ) => runVerifyWorktree(VerifyWorktreeArgsSchema.parse(args), ctx),
    },
    diff: {
      description:
        "Show changes between refs with optional name-only and path filtering",
      arguments: DiffArgsSchema,
      execute: (args: z.input<typeof DiffArgsSchema>, ctx: GitContext) =>
        runDiff(DiffArgsSchema.parse(args), ctx),
    },
    worktree_diff: {
      description:
        "Read-only working-tree diff: compare a base ref against the working tree including staged, unstaged, and untracked non-ignored files",
      arguments: WorktreeDiffArgsSchema,
      execute: (
        args: z.input<typeof WorktreeDiffArgsSchema>,
        ctx: GitContext,
      ) => runWorktreeDiff(WorktreeDiffArgsSchema.parse(args), ctx),
    },
    status: {
      description: "Show working tree status with structured output",
      arguments: StatusArgsSchema,
      execute: (args: z.input<typeof StatusArgsSchema>, ctx: GitContext) =>
        runStatus(StatusArgsSchema.parse(args), ctx),
    },
    log: {
      description: "Show commit history with structured entries",
      arguments: LogArgsSchema,
      execute: (args: z.input<typeof LogArgsSchema>, ctx: GitContext) =>
        runLog(LogArgsSchema.parse(args), ctx),
    },
    commit: {
      description: "Stage files and create a commit",
      arguments: CommitArgsSchema,
      execute: (args: z.input<typeof CommitArgsSchema>, ctx: GitContext) =>
        runCommit(CommitArgsSchema.parse(args), ctx),
    },
    inspect_selected: {
      description:
        "Record a snapshot of an explicit working-tree scope (additions, edits, deletions under the given paths) and of the staged and unstaged work outside it. Read-only for HEAD, the index and the working tree",
      arguments: InspectSelectedArgsSchema,
      execute: (
        args: z.input<typeof InspectSelectedArgsSchema>,
        ctx: GitContext,
      ) => runInspectSelected(InspectSelectedArgsSchema.parse(args), ctx),
    },
    commit_selected: {
      description:
        "Commit only the scope recorded by inspect_selected, through an isolated index, leaving staged and unstaged work outside it untouched. Refuses a stale snapshot; returns a no-op receipt when the scope is already committed. Writes the commit with git commit-tree, so pre-commit and commit-msg hooks do not run",
      arguments: CommitSelectedArgsSchema,
      execute: (
        args: z.input<typeof CommitSelectedArgsSchema>,
        ctx: GitContext,
      ) => runCommitSelected(CommitSelectedArgsSchema.parse(args), ctx),
    },
    verify_selected: {
      description:
        "Read-only, fail-closed check of a commit_selected result: parent, tree, scope-only diff, content, reachability from HEAD, and that staged and unstaged work outside the scope is preserved",
      arguments: VerifySelectedArgsSchema,
      execute: (
        args: z.input<typeof VerifySelectedArgsSchema>,
        ctx: GitContext,
      ) => runVerifySelected(VerifySelectedArgsSchema.parse(args), ctx),
    },
    amend: {
      description:
        "Amend the most recent commit — rewrite message and/or staged content",
      arguments: AmendArgsSchema,
      execute: (args: z.input<typeof AmendArgsSchema>, ctx: GitContext) =>
        runAmend(AmendArgsSchema.parse(args), ctx),
    },
    push: {
      description:
        "Push commits to a remote with optional force or force-with-lease",
      arguments: PushArgsSchema,
      execute: (args: z.input<typeof PushArgsSchema>, ctx: GitContext) =>
        runPush(PushArgsSchema.parse(args), ctx),
    },
    branch: {
      description: "Create, switch, or list branches",
      arguments: BranchArgsSchema,
      execute: (args: z.input<typeof BranchArgsSchema>, ctx: GitContext) =>
        runBranch(BranchArgsSchema.parse(args), ctx),
    },
    pull: {
      description: "Pull changes from a remote into the current branch",
      arguments: PullArgsSchema,
      execute: (args: z.input<typeof PullArgsSchema>, ctx: GitContext) =>
        runPull(PullArgsSchema.parse(args), ctx),
    },
    fetch: {
      description:
        "Fetch refs from a remote with optional tag and prune support",
      arguments: FetchArgsSchema,
      execute: (args: z.input<typeof FetchArgsSchema>, ctx: GitContext) =>
        runFetch(FetchArgsSchema.parse(args), ctx),
    },
    cherry_pick: {
      description:
        "Cherry-pick commits onto the current branch, or abort an in-progress cherry-pick",
      arguments: CherryPickArgsSchema,
      execute: (
        args: z.input<typeof CherryPickArgsSchema>,
        ctx: GitContext,
      ) => runCherryPick(CherryPickArgsSchema.parse(args), ctx),
    },
    config: {
      description: "Get or set git configuration values",
      arguments: ConfigArgsSchema,
      execute: (args: z.input<typeof ConfigArgsSchema>, ctx: GitContext) =>
        runConfig(ConfigArgsSchema.parse(args), ctx),
    },
    remote_ref: {
      description:
        "Look up the SHA of a named ref on a remote via git ls-remote (read-only, no worktree mutation)",
      arguments: RemoteRefArgsSchema,
      execute: (
        args: z.input<typeof RemoteRefArgsSchema>,
        ctx: GitContext,
      ) => runRemoteRef(RemoteRefArgsSchema.parse(args), ctx),
    },
    upstream_state: {
      description:
        "Report tracking-branch state: ahead/behind counts, pushed/synced flags",
      arguments: UpstreamStateArgsSchema,
      execute: (
        args: z.input<typeof UpstreamStateArgsSchema>,
        ctx: GitContext,
      ) => runUpstreamState(UpstreamStateArgsSchema.parse(args), ctx),
    },
    is_ancestor: {
      description:
        "Check if one commit is an ancestor of another via git merge-base --is-ancestor (read-only)",
      arguments: IsAncestorArgsSchema,
      execute: (
        args: z.input<typeof IsAncestorArgsSchema>,
        ctx: GitContext,
      ) => runIsAncestor(IsAncestorArgsSchema.parse(args), ctx),
    },
    remove_worktree: {
      description:
        "Safely remove a registered clean secondary worktree — refuses the primary checkout and dirty worktrees, idempotent when already absent",
      arguments: RemoveWorktreeArgsSchema,
      execute: (
        args: z.input<typeof RemoveWorktreeArgsSchema>,
        ctx: GitContext,
      ) => runRemoveWorktree(RemoveWorktreeArgsSchema.parse(args), ctx),
    },
  },
};
