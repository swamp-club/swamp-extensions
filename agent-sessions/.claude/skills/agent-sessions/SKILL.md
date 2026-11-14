---
name: agent-sessions
description: >
  Set up @swamp/agent-sessions and import what coding agents (Claude Code,
  Codex) did in this repo, then open the dashboard's Agent sessions page.
  Asks which sessions to import: this repo only, a few named repos, or every
  repo on the machine. Also probes an agent it does not read yet (pi, Amp,
  Codeium, Windsurf) and reviews the result with the user before they share
  it privately. Use when the user wants to see, import, track or review their
  agent sessions, what their agents did, which calls bypassed swamp, or to get
  started with agent observation; or uses another agent and asks for support.
  Triggers on "import my sessions", "agent sessions", "set up agent sessions",
  "what did my agents do", "show my Claude Code sessions", "import Codex
  sessions", "can swamp read my pi sessions?", "I use Amp", "probe my Windsurf
  history". To find repeated chores worth automating, use the swampify skill
  instead.
---

# Agent sessions: first import

If the user's agent is not Claude Code or Codex, skip to
[Probe another agent](#probe-another-agent).

Walk the user through one import and open the page. Run each command yourself,
in the swamp repo the user is in, on the machine where their agent transcripts
are (not a `swamp serve --remote-only` worker).

## 1. Say what it does

Before asking anything, tell the user in a few lines:

- It reads Claude Code's transcripts (`~/.claude/projects`) and Codex's rollouts
  (`~/.codex/sessions`) on this machine. Nothing is installed or hooked, and
  nothing leaves the machine: records go into this repo's swamp data.
- It never stores prompts, replies, reasoning, tool output or file contents. For
  each tool call it keeps the tool, timing, success, and one target: the command
  line, path, skill name or URL.
- That target is redacted: paths become relative, home becomes `~`, known secret
  shapes and emails are masked, heredoc bodies are dropped, and quoted free text
  (commit messages, PR bodies, `python -c` code, what `echo` writes) keeps only
  its length.
- Anyone who can read this repo's swamp data can read the records.
- The import never reads prompts into records. The separate `assess` method
  (Swampify) does read transcript text, and keeps short, redacted excerpts of
  repeated prompts in a candidate set; this walkthrough does not run it. If the
  user asks what to automate from their sessions, use the `swampify` skill.

## 2. Ask which sessions to import

Ask one question, with these three choices:

1. **This repo only** (the default, recommended): sessions that ran in this
   repo, a directory below it, or any of its worktrees.
2. **This repo and a few others**: ask for the other repos' paths. Their
   sessions are stored in this repo's data too.
3. **Every repo on this machine**: say plainly what this does before they pick
   it. Every project's commands and paths, personal and client repos included,
   land in this repo's data, readable by anyone who can read it. If they choose
   it, ask whether any repos must stay out, by path or remote URL.

Don't ask about anything else. The other inputs (`since`, `projectsDir`,
`codexDir`, `worktreeGlobs`) have working defaults; see the extension's README
if the user asks.

## 3. Create the behavior

Check whether the repo already has one:

```bash
swamp behavior list --json
```

If a behavior of type `@swamp/agent-sessions` exists, use its name. Use one per
repo: each keeps its own copy of every session it imports. Otherwise create it:

```bash
swamp behavior create @swamp/agent-sessions sessions
```

## 4. Run the import

Use the choice from step 2:

```bash
# 1. This repo only
swamp behavior run sessions import

# 2. Also other repos (paths; ~ and paths relative to this repo work)
swamp behavior run sessions import --input 'repos:json=["~/src/api","../web"]'

# 3. Every repo, leaving some out
swamp behavior run sessions import --input all=true \
  --input 'exclude:json=["~/src/client-repo"]'
```

The import ends with a line such as:

```text
Imported 42 of 42 sessions (7 subagents); 0 unchanged, 0 skipped
```

Tell the user those counts and any warnings it printed. If it says sessions were
skipped because their repo could not be found, those ran in directories that are
gone or not git repos; that is expected.

If it fails because no transcripts were found, it names the paths it looked in.
Claude Code keeps them in `CLAUDE_CONFIG_DIR/projects` when that is set, and
Codex in `CODEX_HOME/sessions`; pass `projectsDir` or `codexDir` only if the
user keeps them somewhere else.

If it imported 0 sessions, the user has no agent sessions for the repos they
picked yet. Say so and stop.

## 5. Open the page

```bash
swamp dashboard
```

It opens this repo's dashboard in the browser, with no `swamp serve` needed, and
keeps running until stopped, so start it in the background or ask the user to
run it. Over ssh, or with no browser, add `--no-browser` and give the user the
URL it prints. **Agent sessions** appears in the sidebar once the repo has
session records the viewer can read; the page is marked **Preview**, since what
it shows may change.

Tell the user they can run step 4's command again at any time: unchanged
sessions are skipped, and new or resumed ones are added.

## Probe another agent

The import reads only Claude Code and Codex. For any other agent (pi, Amp,
Codeium, Windsurf, Devin or one not named here), the `probe` method describes
where and how it keeps history, never what it says, so the swamp team can add
support.

1. Say what it does: it reads that agent's history on this machine and writes
   `agent-sessions-probe-<agent>.md` in this workspace, with file layout,
   formats, key paths, value shapes and a few samples. Paths, ids and names
   become their shape, secrets and emails are masked, and free text is cut to
   its first 60 characters. It calls no model and sends nothing anywhere.
2. Create the behavior as in step 3, then run it:

   ```bash
   swamp behavior run sessions probe                        # built-in roots
   swamp behavior run sessions probe --input root=~/path    # anywhere else
   ```

   It prints which roots it found and the files it wrote. If it found none, ask
   where the agent keeps history and pass `root`. If it refuses because a file
   already exists, that file may hold the user's edits: ask before re-running
   with `--input replace=true`.
3. Go through each file with the user, structure first: layout, formats, key
   paths and kept tokens. Then the samples: point out every string longer than a
   few words, and any name, path or id that survived. Let the user delete or
   edit anything; they can also edit the file themselves. Their edited file is
   the one that counts. Ask them to confirm it is final.
4. Say plainly: share the file privately and directly with the swamp team. Don't
   attach it to a Lab issue or post it in a public thread: issues are public.
   Don't commit it to the repo either.
