# @swamp/git

Git repository operations with structured output for swamp workflows. Wraps the
git CLI and returns typed data (file lists, commit objects, status entries)
instead of raw text, making git operations composable in workflows and
queryable through `swamp data`.

Designed for CI automation: change detection via diff, dirty-tree checks via
status, bot commits and branch management for automated PRs. Every operation
that currently lives as inline bash in CI workflow YAML can become a typed,
testable model method call.

## Installation

```bash
swamp extension pull @swamp/git
```

## Usage

### Create a Model Instance

Point the model at the repo you want to operate on:

```bash
swamp model create @swamp/git repo \
  --global-arg repoPath=/path/to/repo
```

For automation that commits and pushes, set the author identity:

```bash
swamp model create @swamp/git repo \
  --global-arg repoPath=/path/to/repo \
  --global-arg authorName="forgejo-actions[bot]" \
  --global-arg authorEmail="forgejo-actions[bot]@git.swamp-club.com"
```

### Detect Changed Files (CI Change Detection)

The most common CI pattern — find which files changed in a PR:

```bash
# Three-way diff between PR base and head (same as actions/checkout + git diff)
swamp model method run repo diff \
  --input base=$BASE_SHA \
  --input head=$HEAD_SHA \
  --input nameOnly=true \
  --input threeWay=true \
  --json
```

Filter to specific paths (replaces `git diff | grep`):

```bash
# Only manifest files (replaces: git diff --name-only HEAD~1 HEAD -- '*/manifest.yaml')
swamp model method run repo diff \
  --input base=HEAD~1 \
  --input nameOnly=true \
  --input 'paths:json=["*/manifest.yaml"]' \
  --input diffFilter=d \
  --json
```

### Review Working-Tree Changes (Pre-commit Review)

Diff the working tree against a base ref, including staged, unstaged, and
untracked non-ignored files. Read-only — makes no index, worktree, or network
mutations.

```bash
# Full working-tree diff against HEAD (tracked + untracked)
swamp model method run repo worktree_diff --json

# Name-only file list for change detection
swamp model method run repo worktree_diff \
  --input nameOnly=true \
  --json

# Diff against a specific base ref
swamp model method run repo worktree_diff \
  --input base=HEAD~3 \
  --json

# Filter to specific paths
swamp model method run repo worktree_diff \
  --input nameOnly=true \
  --input 'paths:json=["src/", "lib/"]' \
  --json
```

### Check Working Tree Status

```bash
# Working tree status (replaces: git status --porcelain)
swamp model method run repo status --json

# Filter to specific paths (replaces: git status --porcelain -- '*/deno.json')
swamp model method run repo status \
  --input 'paths:json=["*/deno.json"]' \
  --json
```

### Look Up a Remote Ref (Pre-commit Base Check)

```bash
# Get the current SHA of refs/heads/main on origin
swamp model method run repo remote_ref \
  --input ref=refs/heads/main \
  --json

# Shorthand ref (git ls-remote resolves it)
swamp model method run repo remote_ref \
  --input ref=main \
  --json

# Check a different remote
swamp model method run repo remote_ref \
  --input remote=upstream \
  --input ref=refs/heads/main \
  --json
```

### Check Upstream / Push State

```bash
# Is the current branch pushed and synced with its upstream?
swamp model method run repo upstream_state --json

# Check a specific branch
swamp model method run repo upstream_state \
  --input branch=main \
  --json

# Query for unpushed branches across models
swamp data query repo 'tags.pushed == "false"'
```

### Query Commit History

```bash
# Last 5 commits
swamp model method run repo log --input maxCount=5 --json

# History scoped to a directory (for regression detection)
swamp model method run repo log \
  --input 'paths:json=["codegen/aws/"]' \
  --input maxCount=10 \
  --json
```

### Commit and Push (Bot Automation)

The complete bot-commit cycle — replaces the 10-line bash block in CI:

```bash
# Create a branch
swamp model method run repo branch \
  --input name=automated/regenerate-models \
  --input create=true \
  --json

# Stage all changes and commit
swamp model method run repo commit \
  --input "message=chore: regenerate models (2026-08-05)" \
  --input addAll=true \
  --json

# Force-push to the automation branch
swamp model method run repo push \
  --input branch=automated/regenerate-models \
  --input force=true \
  --json
```

### Commit at a Specific Date (History Reconstruction)

When commit time is data — importing from another VCS, replaying an event log,
reconstructing history — set the dates explicitly instead of taking wall clock:

```bash
swamp model method run repo commit \
  --input "message=import: 2001 changeset" \
  --input addAll=true \
  --input authorDate="2001-02-03T04:05:06+00:00" \
  --json
```

Any format git accepts works: ISO 8601, RFC 2822, `@<epoch> <tz>`, or relative
forms like `"2 hours ago"`. Git validates the value and fails the method with
`invalid date format` if it cannot parse it.

**`authorDate` sets both dates by default.** This is deliberate.
`git commit --date` sets only the author date, leaving a real wall-clock
committer timestamp on every object — invisible in default `git log` output and
surprising whenever something finally surfaces it. To make the two differ, set
`committerDate` explicitly:

```bash
swamp model method run repo commit \
  --input "message=applied later than authored" \
  --input authorDate="2001-02-03T04:05:06+00:00" \
  --input committerDate="2011-12-13T14:15:16+00:00" \
  --json
```

`amend` takes the same two inputs and preserves the original commit's author
name and email while rewriting its dates:

```bash
swamp model method run repo amend \
  --input keepMessage=true \
  --input authorDate="2001-02-03T04:05:06+00:00" \
  --json
```

Both methods report the resulting `authorDate` and `committerDate` in their
result data, which is the only place the committer date is visible — the `log`
method reports author dates only.

### Commit an Explicit Scope (Preserve Unrelated Staging)

`commit` stages the paths you give it and then commits the **whole index**, so
anything already staged goes into the commit too. When other work is in flight
in the same checkout, use the three selected-scope methods instead. They commit
exactly the working-tree content under the paths you name, and leave every
staged and unstaged change outside them where it was.

```bash
# 1. Record the scope: what would be committed, and the state of everything else
swamp model method run repo inspect_selected \
  --input 'paths:json=["src/feature", "docs/feature.md"]' \
  --input scope=feature \
  --json

# 2. Commit exactly that scope
swamp model method run repo commit_selected \
  --input scope=feature \
  --input "message=feat: add the feature" \
  --json

# 3. Prove it: parent, tree, nothing outside the scope, unrelated work intact
swamp model method run repo verify_selected --input scope=feature --json
```

`paths` are files or directories relative to the repository root, taken
literally (no globs). Additions, edits and deletions under them are all part of
the scope. `inspect_selected` saves a `selectionSnapshot` under the `scope` name
(default `default`), and the other two methods read it back by that name. Give
concurrent workflows that share a model instance different scope names.

How `commit_selected` decides:

| Situation                                                                                              | Result                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| The selected files changed since `inspect_selected`                                                    | Refused as stale; run `inspect_selected` again                                                                                            |
| HEAD already holds the inspected content of the scope (a re-run, or someone else committed it)         | `noop` receipt naming the commit that holds it; no commit is written, and a re-run of a commit whose index update failed finishes that update |
| HEAD moved, or staged changes outside the scope changed                                                | Refused as stale                                                                                                                          |
| A selected path has staged content that differs from both HEAD and the working tree                    | Refused, because committing would discard that staged version; pass `allowPartiallyStaged=true` to commit the working-tree content anyway |
| A merge, rebase, cherry-pick or revert is in progress, the index has conflicts, or `index.lock` exists | Refused                                                                                                                                   |
| Otherwise                                                                                              | `committed` receipt (`selectedCommitResult`)                                                                                              |

The commit is built in a separate index file inside the git directory, seeded
from HEAD. That file is named `swamp-selected-index-<uuid>`, and one left behind
by a killed process is safe to delete. HEAD is moved with a compare-and-swap, so
a HEAD that changes during the commit is refused, not overwritten. Afterwards
the repository's own index is updated for the scope's paths only, so they do not
show as staged changes that undo the commit. If that update fails (another git
process holds `index.lock`, say), HEAD has already moved: re-run
`commit_selected` with the same scope and it finishes the update.

Entries marked skip-worktree or assume-unchanged in the index keep their index
version, as with `git commit -a`: a hidden local edit is never committed, and
the flags survive the commit.

**Hooks do not run.** The commit is written with `git commit-tree`, so
`pre-commit` and `commit-msg` hooks are skipped. Hooks that stash and re-stage
files would change the very index this method exists to protect. If a hook
enforces something (a sign-off, a message format), put it in the message
yourself or check it in a separate workflow step.

**Signing follows `commit.gpgSign`.** `git commit-tree` ignores that setting on
its own, so `commit_selected` reads it and asks for a signature when it is
`true`, using your usual `user.signingKey`, `gpg.format` and `gpg.program`. A
signing failure fails the method before HEAD moves.

**Nested repositories.** A path that is a nested repository or lies inside one
is refused, and so is a selected directory that contains one. Commit a nested
repository with its own model instance whose `repoPath` points at it:

```bash
swamp model create @swamp/git vendored-lib
swamp model edit vendored-lib   # globalArguments.repoPath: ./vendor/lib
swamp model method run vendored-lib inspect_selected --input 'paths:json=["src"]'
swamp model method run vendored-lib commit_selected --input "message=lib: update"
```

`verify_selected` passes when HEAD is the commit or a descendant of it.
`headIsCommit` in its result tells you which. It fails, listing every mismatch,
when the commit's parent or tree differs from the receipt, when the commit
changes a path outside the scope or does not hold the inspected content, when
the index differs from the commit inside the scope, or when staged or unstaged
work outside the scope changed after the commit. That last check compares against
the state recorded when the commit was made, and a no-op re-run keeps that
record, so run `verify_selected` right after `commit_selected`: unrelated work
committed or staged later fails it. It checks against the commit receipt, so
inspecting the same scope again for the next change does not affect it.

To prove that unrelated work survived, the three methods hash every dirty or
untracked, non-ignored file outside the scope. A large untracked directory that
is not ignored makes them slower.

### Get and Set Config

```bash
# Read a config value
swamp model method run repo config --input key=user.name --json

# Set a config value (local scope by default)
swamp model method run repo config \
  --input key=user.name \
  --input value="Bot" \
  --json
```

### Clone a Repository

```bash
# Shallow clone (like actions/checkout with fetch-depth: 2)
swamp model method run repo clone \
  --input url=https://github.com/org/repo.git \
  --input depth=2 \
  --json

# Full clone with auth token
swamp model method run repo clone \
  --input url=https://git.example.com/org/repo \
  --input depth=0 \
  --input token=$BOT_TOKEN \
  --json
```

`clone` fails when the destination already exists. For a workflow that runs
more than once against the same path, use `ensure_checkout`.

### Ensure a Checkout (Idempotent Clone-or-Update)

`ensure_checkout` makes sure a checkout of a repository is at a path, whatever
state the path is in, so a re-runnable workflow needs no workspace-clearing
step:

```bash
swamp model method run repo ensure_checkout \
  --input url=https://github.com/org/repo.git \
  --input path=workspace/repo \
  --input ref=main \
  --input reset=true \
  --input branch=automation/regen \
  --input token=$BOT_TOKEN \
  --json
```

| What is at `path` | What happens |
| ----------------- | ------------ |
| Nothing, or an empty directory | Clones (honouring `depth` and `ref`) → `cloned` |
| A checkout of the same repository | Fetches with `--prune`. With `reset`, also `checkout --force -B <ref> <remote>/<ref>` and `clean -fd` → `updated` if HEAD moved, else `reused` |
| A checkout of a different repository | Refuses, leaving the files untouched |
| A non-empty directory that is not a checkout, or a directory inside another checkout | Refuses |
| A file, or a symlink whose target does not exist | Refuses |

- **Same repository** means the same host and repository path, however the URL
  is spelled — `https://github.com/org/repo`, `git@github.com:org/repo.git`,
  and `ssh://git@github.com/org/repo` all match. The host is part of the
  comparison, so an SSH host alias or a mirror on another host is treated as a
  different repository. Local-path remotes compare exactly: case matters and
  `repo` is not `repo.git`. On Windows, local paths compare as the filesystem
  does — `C:/repos/x`, `C:\repos\x`, and `c:/Repos/X` are the same remote.
- **`ref`** must be a branch (tags and SHAs are refused before anything is
  cloned). When omitted, the remote's default branch is used. Switching `ref`
  in a single-branch (shallow) clone adds the branch to the remote's fetch
  refspec so the checked-out branch tracks its upstream.
- **`reset`** is off by default. With it off, the existing checkout is fetched
  but HEAD and the working tree are left alone — if HEAD is not on `ref` (or on
  the requested `branch`), a warning says so. With it on, local changes and
  untracked files are discarded (`clean -fd`). Ignored files (build output,
  dependency caches) are kept, and so are untracked directories that are
  themselves git repositories.
- **A checkout with no commits** — left by cloning a then-empty remote, or by a
  clone killed after it configured the remote — is recovered by a run with
  `reset: true`. Without `reset`, the run fails and says so. A clone killed
  before it configured the remote leaves a `.git` with no remote; that is
  refused and the directory has to be removed by hand. (An interrupted clone
  that git exits cleanly from, such as on Ctrl-C, removes the directory
  itself.)
- **`depth`** applies to the clone. On an update it is only applied when the
  checkout is already shallow, so it never truncates a full clone.
- **`branch`** creates or moves a working branch to HEAD with `checkout -B`, so
  re-running is a no-op instead of a "branch already exists" failure.
- **`token`** (https URLs only) is sent as a per-run `Authorization` header
  scoped to the URL's host. It never appears in the process arguments or in
  `.git/config`, so a rotated token works on every run. If an existing
  checkout's remote URL has credentials embedded, they are removed. If the
  checkout's `.git/config` already sets an `http.<url>.extraHeader` for the
  same host (some CI checkout tools leave one), git sends both headers —
  remove that setting when switching to `token`.

The `checkoutResult` resource carries `path` (absolute), `url` (credentials
scrubbed), `ref`, `branch`, `sha` (HEAD after the run), and `action`
(`cloned` / `updated` / `reused`).

### Prepare a Worktree per Work Item

`ensure_worktree` gives each work item its own worktree and branch, and is
safe to re-run — a retry, or a rework pass, gets back the same worktree with
its changes intact:

```bash
swamp model method run repo ensure_worktree \
  --input path=.worktrees/item-42 \
  --input branch=work/item-42 \
  --input base=main \
  --input root=.worktrees \
  --json
```

`base` is fetched from the model's `remote` every run, and must name exactly
one thing: a full commit SHA, `refs/heads/<name>`, `refs/tags/<name>`
(annotated tags resolve to the commit they tag), or a bare name, which means
`refs/heads/<name>` — `main` never matches `feature/main`. The fetch writes
only a private temporary ref, deleted afterwards: not `FETCH_HEAD` and not the
remote-tracking branch. That keeps concurrent calls for different work items
against one repository from contending.

| What is at `path` | What happens |
| ----------------- | ------------ |
| Nothing, or an empty directory; `branch` does not exist | Creates `branch` at the fetched base and a worktree for it → `created` |
| Nothing, or an empty directory; `branch` exists and is not checked out | Adds a worktree for the existing branch, keeping its commits → `attached` |
| This branch's registered worktree | Left exactly as it is — no reset, checkout, or clean; uncommitted changes survive and `dirty` reports them → `reused` |
| This branch's registered worktree, directory deleted | Re-adds it → `attached` (refused if the worktree is locked) |
| Another branch's worktree, or a detached one | Refuses |
| This branch's worktree mid-rebase, -merge, -cherry-pick, or -revert | Refuses — finish or abort it first |
| Anything else (a file, a populated directory, a dangling symlink) | Refuses |

It also refuses, before touching anything:

- a `path` outside `root`, when `root` is given;
- the primary checkout, anything inside the git directory, a path that
  contains a registered worktree, or a path inside another worktree (a path
  inside the primary checkout is allowed — the primary's `git status` then
  lists it as untracked unless it is ignored);
- a `branch` checked out in a different worktree;
- a `branch` with no history in common with the base;
- with `expectedBaseCommit`, a `baseCommit` that differs — the base moved
  since it was approved, or a reused branch is on another lineage;
- with `requireCleanPrimary`, a primary checkout with changes (worktrees
  nested inside it do not count).

Relative `path` and `root` resolve against the current directory, and every
path is compared symlink-resolved (macOS `/tmp` is `/private/tmp`). A `..`
segment in `path` or `root` is refused. On Windows, `path` and `root` may use a
drive letter (`C:/repos/work/item-42`), backslashes, or no drive (`/repos/...`,
resolved against the current drive); paths compare case-insensitively, and the
paths in results use backslashes. `branch` is a branch name
(`work/item-42`), not a ref — `refs/heads/...` is refused.

The `worktreeResult` resource carries `subjectRoot` (the canonical worktree
path), `primaryRoot`, `branch`, `remote`, `baseRef`, `baseRefCommit` (what the
base pointed at when fetched), `baseCommit`, `head`, `dirty`, and `action`.
`baseCommit` is the merge-base of the worktree's HEAD and `baseRefCommit`: on
creation it is the base itself, and it stays put when the base moves on during
rework, so `worktree_diff --input base=<baseCommit>` run in the worktree shows
only the work item's changes.

Needs git 2.31 or later.

### Verify a Worktree

`verify_worktree` checks an existing worktree without changing anything — no
fetch, no ref updates, and `status` runs without refreshing the index:

```bash
swamp model method run repo verify_worktree \
  --input path=.worktrees/item-42 \
  --input branch=work/item-42 \
  --input expectedBaseCommit=<baseCommit from ensure_worktree> \
  --input root=.worktrees \
  --input expectedUrl=https://github.com/org/repo.git \
  --json
```

It fails unless `path` is a registered secondary worktree of `repoPath` whose
directory exists, and fails listing every mismatch at once, each with the
expected and found value, when:

- the worktree does not share `repoPath`'s git directory;
- it is on a different branch, or detached;
- a rebase, merge, cherry-pick, or revert is in progress;
- `expectedBaseCommit` is not present locally, or is not an ancestor of HEAD;
- `path` is outside `root`, or overlaps another worktree;
- the remote does not point at `expectedUrl` (compared by host and path, as in
  `ensure_checkout`).

Uncommitted changes are reported in `dirty`, never treated as a failure. A
passing run writes a `worktreeVerification` resource with the roots, branch,
HEAD, base commit, `dirty`, and `verifiedAt`.

### Create a Branch Idempotently

`branch` with `create: true` fails when the branch exists. Add `force: true`
to use `checkout -B` instead, which resets an existing branch to the start
point; `created` in the result is `true` only when the branch was new:

```bash
swamp model method run repo branch \
  --input name=automation/regen \
  --input create=true \
  --input force=true \
  --json
```

## CI Replacement Examples

### Before: Inline Bash Change Detection

```yaml
# 15 lines of bash in ci-extensions.yml
- run: |
    CHANGED=$(git diff --name-only "${BASE_SHA}...${HEAD_SHA}")
    check_path() {
      local name=$1; shift; local found=false
      for pattern in "$@"; do
        if echo "$CHANGED" | grep -q "^${pattern}"; then found=true; break; fi
      done
      echo "${name}=${found}" >> $GITHUB_OUTPUT
    }
    check_path agent-runner "agent-runner/"
    check_path ssh "ssh/"
```

### After: Structured Diff

```yaml
- run: |
    RESULT=$(swamp model method run repo diff \
      --input base=$BASE_SHA \
      --input head=$HEAD_SHA \
      --input nameOnly=true \
      --input threeWay=true \
      --json)

    # Files are a JSON array — no grep/sed needed
    FILES=$(echo "$RESULT" | jq -r '.dataArtifacts[0].attributes.files[]')
    echo "agent-runner=$(echo "$FILES" | grep -q '^agent-runner/' && echo true || echo false)" >> $GITHUB_OUTPUT
```

### Before: Bot Commit-and-Push (regenerate-models.yml)

```yaml
# 10 lines of bash
- run: |
    git config user.name "forgejo-actions[bot]"
    git config user.email "forgejo-actions[bot]@git.swamp-club.com"
    git checkout -b "$BRANCH"
    git add -A
    git commit -m "${TITLE} ($DATE)"
    git push --force origin "$BRANCH"
```

### After: Three Method Calls

```yaml
- run: |
    swamp model method run repo branch --input name=$BRANCH --input create=true --json
    swamp model method run repo commit --input "message=${TITLE} ($DATE)" --input addAll=true --json
    swamp model method run repo push --input branch=$BRANCH --input force=true --json
```

## Structured Output

Every method writes a typed resource. The data is queryable via `swamp data`:

```bash
# Get the latest diff result
swamp data get repo diff --json

# Query status history for dirty states
swamp data query repo 'tags.clean == "false"'
```

### Diff Result

```json
{
  "files": ["src/main.ts", "src/lib.ts"],
  "raw": "src/main.ts\nsrc/lib.ts\n",
  "count": 2,
  "base": "HEAD~1",
  "head": "HEAD"
}
```

### Status Result

```json
{
  "entries": [
    { "status": "M", "path": "src/main.ts" },
    { "status": "??", "path": "new-file.ts" }
  ],
  "clean": false,
  "count": 2,
  "raw": " M src/main.ts\n?? new-file.ts\n"
}
```

### Log Result

```json
{
  "commits": [
    {
      "sha": "abc1234def5678...",
      "author": "Alice",
      "date": "2026-08-05T10:00:00+00:00",
      "message": "fix: resolve auth race condition"
    }
  ],
  "count": 1
}
```

### Commit Result

```json
{
  "sha": "abc1234def5678...",
  "message": "chore: regenerate models"
}
```

## Global Arguments

| Argument      | Default  | Description |
| ------------- | -------- | ----------- |
| `repoPath`    | `.`      | Path to the git repository to operate on |
| `remote`      | `origin` | Default remote name for push operations |
| `authorName`  | —        | Commit author name (applied via `git -c user.name=` flags) |
| `authorEmail` | —        | Commit author email (applied via `git -c user.email=` flags) |

## Methods

| Method   | Description |
| -------- | ----------- |
| `clone`  | Clone a repository with configurable depth, branch, and auth token |
| `ensure_checkout` | Idempotent clone-or-update: clone when absent, fetch and optionally force-reset a checkout of the same repository, refuse anything else |
| `diff`   | Show changes between refs — name-only file lists, stat summaries, or full diffs |
| `worktree_diff` | Read-only working-tree diff — staged, unstaged, and untracked changes vs a base ref |
| `status` | Working tree status with structured entries and clean/dirty flag |
| `remote_ref` | Look up the SHA of a named ref on a remote via git ls-remote (read-only) |
| `upstream_state` | Tracking-branch state: configured upstream, tracking-ref availability, ahead/behind counts, pushed/synced flags |
| `log`    | Commit history with structured entries (SHA, author, date, message) |
| `commit` | Stage files and create a commit, optionally at a chosen author/committer date |
| `amend`  | Amend the most recent commit — rewrite message, staged content, and/or dates, recording old and new SHA |
| `push`   | Push commits to a remote (with optional force or force-with-lease) |
| `pull`   | Pull changes from a remote |
| `fetch`  | Fetch refs from a remote with optional tag and prune support |
| `cherry_pick` | Cherry-pick commits or abort an in-progress cherry-pick |
| `branch` | Create, switch, or list branches (`force` makes create re-runnable) |
| `config` | Get or set git configuration values |
| `is_ancestor` | Check if one commit is an ancestor of another (read-only) |
| `ensure_worktree` | Idempotently prepare one worktree and branch per work item from an exact base, refusing unrelated or overlapping paths and keeping in-progress rework |
| `verify_worktree` | Read-only, fail-closed check of a worktree against branch, base lineage, root, and remote |
| `remove_worktree` | Safely remove a registered clean secondary worktree |

## Resources

| Resource       | Description |
| -------------- | ----------- |
| `cloneResult`  | Clone path, URL, depth, branch |
| `checkoutResult` | Checkout path, scrubbed URL, ref, working branch, HEAD SHA, action (`cloned` / `updated` / `reused`) |
| `diffResult`   | Changed files array, raw diff, count, base/head refs |
| `worktreeDiffResult` | Changed tracked files, untracked files, combined raw diff, count, base ref |
| `statusResult` | Status entries with path and status code, clean flag, count |
| `remoteRefResult` | Remote name, resolved ref, and SHA from git ls-remote |
| `upstreamStateResult` | Branch, upstream, configuredUpstream, trackingRefAvailable, ahead/behind counts (nullable), pushed/synced flags (nullable) |
| `logResult`    | Structured commit entries (SHA, author, date, message) |
| `commitResult` | Commit SHA, message, author date, committer date |
| `amendResult`  | Old SHA, new SHA, message, author date, committer date of the amended commit |
| `pushResult`   | Remote, branch, forced flag, forceWithLease flag |
| `pullResult`   | Remote, branch, already-up-to-date flag |
| `fetchResult`  | Remote, tags, pruned flag |
| `cherryPickResult` | Applied commits, conflict status, conflicting files |
| `branchResult` | Current branch, branch list, creation status |
| `configResult` | Config key and value |
| `isAncestorResult` | Ancestor, descendant, isAncestor flag |
| `worktreeResult` | Primary and worktree roots, branch, remote, base ref, base ref commit, base commit, HEAD, dirty flag, action (`created` / `attached` / `reused`) |
| `worktreeVerification` | Primary and worktree roots, branch, HEAD, base commit, dirty flag, verifiedAt |
| `removeWorktreeResult` | Worktree path, removed/alreadyAbsent flags, reason |

## Pre-flight Checks

| Check              | Applies To | Description |
| ------------------ | ---------- | ----------- |
| `git-available`    | all 20 methods | Verifies `git` binary is on PATH |
| `repo-initialized` | all except `clone`, `ensure_checkout`, and `remote_ref` | Verifies `repoPath` is inside a git work tree |

## License

AGPL-3.0 with Swamp Exception — see LICENSE.txt for details.
