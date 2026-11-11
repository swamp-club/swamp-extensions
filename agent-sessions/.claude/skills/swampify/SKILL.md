---
name: swampify
description: >
  Find the repeated chores in the user's past Claude Code and Codex sessions
  and turn one into a swamp behavior or workflow. Runs @swamp/agent-sessions'
  import and assess, has a cheaper model the user picks read a few example
  sessions of the top candidates, offers three to five options with their
  measured cost, records the pick, and hands it to getting-started to build
  and run once. Use when the user asks what to automate from their history,
  or when a swamp start brief has kind assess. Triggers on "what should I
  automate?", "what should I swamp?", "swampify my sessions", "find repeated
  work in my Claude sessions", "what do I keep doing by hand", "automate my
  repeated chores", "start from my past sessions".
---

# Swampify: from past sessions to one automated chore

A checklist. Each state gates the next: do not move on until its **Verify**
passes. Run every command yourself and name it to the user, so they can repeat
it. The first import walkthrough is the `agent-sessions` skill; this skill does
not replace it.

```
disclosed → assessed → understood → offered → option_picked → [compared] → graduated
```

`compared` comes with the later `compare` method. Skip it for now.

## Rules

- Never paste transcript text into the conversation beyond the redacted excerpts
  the candidate set already holds, and never write it to a file.
- Summarise from the candidate set and the readers' verdicts. Do not re-mine
  anything or open transcripts yourself, except in the fallback in
  [references/reading.md](references/reading.md).
- Tokens are the unit. If you show money, call it an estimate.
- The user's agent makes every judgement; swamp hosts no model.

## Before starting

**Where you are.** Run `swamp behavior search --json`. If it fails because this
is not a swamp repo, stop and say: `swamp start` sets up a workspace (or
`swamp workspace create swampify`); pull `@swamp/agent-sessions` there, open
your agent in it, and ask again. Do not create a workspace yourself.

**Brief entry.** If you were named a `tasks/` file whose first line is exactly
`<!-- swamp start brief v1 -->` and whose header has `kind: assess`, take its
window and scope, confirm them back in one line, and go straight to
`disclosed`'s disclosure (skip its two questions). Any other brief belongs to
getting-started.

**The behavior.** Among the search results, find behaviors of type
`@swamp/agent-sessions`. Use the one there is; with several, use `swampify` if
it exists, else ask which. With none:

```bash
swamp extension pull @swamp/agent-sessions   # only if the type is missing
swamp behavior create @swamp/agent-sessions swampify
```

One behavior per repo: a second one keeps a second copy of every session. Below,
`<b>` is its name.

## State 1: disclosed

**Action.** Before anything is read, say in a few lines:

- `assess` reads transcript text on this machine: prompts, replies and tool
  calls, from `~/.claude/projects` and `~/.codex/sessions`.
- It stores counts, costs and up to five short, redacted excerpts per candidate
  in this repo's swamp data. Session records stay prompt-free.
- Readers on a model they choose then open up to three example sessions per
  candidate and return only short verdicts in their own words.
- Where the repo's data goes after that (kept local, a datastore, `swamp serve`)
  is their choice.

Then ask two things: the window (default the last 30 days) and the scope
(default every session on this machine; name any repos or paths to leave out).

**Verify.** The user agreed, with a window and scope.

## State 2: assessed

**Action.** Run both with the same scope, adding `since` when the window is not
the default:

```bash
swamp behavior run <b> import --input all=true \
  --input 'exclude:json=["~/src/client-repo"]'
swamp behavior run <b> assess --input all=true \
  --input 'exclude:json=["~/src/client-repo"]'
swamp data query 'modelName == "<b>" && name == "swampify-candidates"' \
  --select content --json
```

Read the newest version. Its `schemaVersion` must be 2; an older one means
`assess` did not run, so run it again.

- **Empty set:** say plainly that nothing repeats often enough, and offer to
  start from a typed task with the `swamp-getting-started` skill. Stop.
- **Thin set** (fewer than 3 candidates): say so, and offer to widen the window
  up to Claude Code's retention (`cleanupPeriodDays` in
  `~/.claude/settings.json`, 30 days when unset). Re-run `assess` with the new
  `since`, or go on with what there is.

**Verify.** A v2 candidate set with at least one candidate.

## State 3: understood

**Action.** Follow [references/reading.md](references/reading.md):

1. Ask which harness reads (Claude or Codex, whichever the user wants to use)
   and which model; suggest a cheaper one, such as Sonnet on Claude. A Claude
   reader is limited to Read, Grep and Glob; a Codex reader runs in Codex's
   read-only sandbox, which can read any file the user can. Say so.
2. Take the first 10 candidates in set order (it already mixes interactive and
   headless) and say how many sessions that means, at most 3 each. Ask to go
   ahead.
3. Set up the reader, run the `@swamp/agent-sessions/swampify-understand`
   workflow, and collect one verdict per candidate.

**Verify.** A verdict for each candidate read, or the candidate counted as
unread.

## State 4: offered

**Action.** From the verdicts, build three to five options (fewer if fewer
survive) and write the offer, as [references/reading.md](references/reading.md)
shows:

```bash
swamp behavior run <b> offer --input-file offer.yaml
```

Then show each option:

- its name and what it becomes (a behavior or a workflow, and the registry type
  if one fits);
- how often: occurrences, sessions, first and last seen;
- per occurrence, from the candidate set: median weighted tokens, tool calls and
  failure rate;
- one or two of the candidate's redacted excerpts as evidence.

Ask the user to pick one, or none.

**Verify.** The offer method succeeded and the user answered.

## State 5: option_picked

**Action.** Record the answer:

```bash
swamp behavior run <b> pick --input optionId=<option id>
swamp behavior run <b> pick --input decline=true   # picked none: stop here
```

Then hand off as [references/handoff.md](references/handoff.md) says: a behavior
goes to `swamp-getting-started` through a task brief, and a workflow goes to the
`swamp` skill's workflow guide. Either way it is built, validated, run once and
inspected.

**Verify.** The build ran once and succeeded, and the output was shown.

## State 6: graduated

**Action.** Record what was built, then offer the next option from the same
offer, or stop:

```bash
swamp behavior run <b> built --input kind=behavior --input name=<name>
```

To take the next option, run `pick` with its id and go back to State 5.
Re-running `assess` later keeps candidate ids, so the options still make sense.
Summarise what was built and the commands that rebuild the assessment.

**Verify.** The offer reads `built`, and the user chose the next option or
stopped.
