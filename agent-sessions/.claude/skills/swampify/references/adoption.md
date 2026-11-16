# Wiring a build into everyday use

A target that is built and measured is still used nowhere. The user's agents
work in their own repos, not in this workspace, and do the chore by hand until
an instruction tells them otherwise. This is how the `adopted` state wires the
one target just built. It never picks or builds another option.

## Where the chore happens

Seed the question from the option's sessions. The offer names the option's
`candidateIds`; each candidate in the newest candidate set lists `sessionRefs`
(`harness`, `sessionId`). Read each session's record and take its `repo`:

```bash
swamp data get <b> agent-session-<harness>_<sessionId> --json
```

Name at most three distinct repos, the most frequent first. A missing record, or
one with no repo, adds nothing; with none at all, ask without the parenthesis. A
record's `repo` names a repo, not a path on disk, so the user still says where
it lives. Never quote anything else from a record.

## Targets as inputs

When the user names more than one target (repos, accounts, clusters, projects),
the target must not be written into the definition:

1. Read the definition. Any target still fixed in `globalArguments` (a repo
   path, an account, a cluster) becomes a behavior input, for example
   `repoPath: ${{ inputs.repoPath }}`. A workflow takes it as a workflow input
   and passes it to its steps.
2. Take out first-run setup: scratch paths, demo identities (a placeholder
   author name or email), sample values used only to get a first run through.
3. Validate the definition.

With one target, an input is still the default; a fixed value is fine only when
the user asks for it, and then it is their target, never the scratch one from
the first run.

## Run it once from outside the workspace

The agents call the target from their own repos, so check that path:

```bash
cd <one of the user's targets>
swamp behavior run <name> <method> --repo-dir <this workspace's absolute path> \
  --input repoPath=<that target's path>
```

`--repo-dir` points swamp at this workspace from anywhere; setting
`SWAMP_REPO_DIR` to the workspace path does the same for a whole shell. Prefer a
method that reads. Before a method that writes to the user's real target (a
commit, a push, a deploy), say what it will change and ask first. If the run
fails, fix it here and run again.

After any change to the definition, run `compare` again and say that the build
cost and break-even moved: the fix and the run that checked it are build cost,
not forward use.

## Tell the agents

Offer a short rule for the instruction files the agents read: `CLAUDE.md` for
Claude Code and `AGENTS.md` for Codex. Suggest global files
(`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`) when the chore spans repos, and
the repo's own file when it lives in one. The user chooses which files, if any.

The rule, filled in:

````markdown
## <Chore name>

Don't <chore> by hand. Run the swamp behavior from the repo you are in:

```bash
swamp behavior run <name> <method> --repo-dir <workspace absolute path> \
  --input repoPath=<this repo's path>
```
````

When the command carries text the agent writes, such as a commit message, end
that text with the literal placeholder `<your attribution trailer>`. Never write
a harness's own trailer into the rule: each agent fills in its own.

**Safety, every time:**

- Touch only the files the user names. Never create or edit other instruction
  files, and never this workspace's own unless named.
- Read each file first. Show the exact section you would append, or the exact
  edit if a section for this target is already there.
- Write only after an explicit yes for that file. Leave the rest of the file as
  it was.
- If the file is a symlink or cannot be written (a home-manager or dotfiles
  link, for example), do not follow it: print the section for the user to add
  themselves.
- No transcript text goes into any file.

To enforce the rule, the user can add a Claude Code `PreToolUse` hook that
blocks doing the chore by hand. Mention it in one sentence; never set it up.

## Later visits

When `compared`'s later visit finds more occurrences by hand than through swamp
since the build, revisit this: check that each rule the user accepted is still
in its file, and ask whether the chore now happens somewhere the inputs and
rules do not cover. Then go on as before.
