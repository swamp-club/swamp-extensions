---
name: swampify
description: >
  Find the repeated chores in the user's past Claude Code and Codex sessions
  and turn one into a swamp behavior or workflow. Runs @swamp/agent-sessions'
  import and assess, has a cheaper model the user picks read a few example
  sessions of the top candidates, offers three to five options with their
  measured cost, records the pick, has it built and run once, compares raw
  against swamp, then helps wire it into the user's agents and repos. Use when the user asks what to automate from their
  history, or is handed a Swampify start brief: a kick-off ("start from your
  past sessions") or a build brief picked on the Swampify page. A start brief
  for a typed task belongs to swamp-getting-started. Triggers on "what should I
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
disclosed → assessed → understood → offered → option_picked → compared → adopted → graduated
```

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
`<!-- swamp start brief v1 -->`, tell which brief it is by its fixed lines,
never by its wording:

- **Build brief**: a line holding
  `swamp behavior run <b> pick --input optionId=<option id>`. `<b>` is the
  behavior. Follow the brief's own steps: run that pick, build as
  [references/handoff.md](references/handoff.md) says, run it once, confirm the
  output with the user as `option_picked` says, and only then run the brief's
  `built` command. Where the brief says to confirm the target, ask handoff.md's
  target question instead: only about a real choice, never by default. Then go
  to `compared`, `adopted` and `graduated`, even though the brief's last step
  names `graduated`.
- **Kick-off brief**: a line exactly `<!-- swampify kick-off v1 -->`, then
  `Window: last N days` or `Window: all history`,
  `Scope: every session on this machine`, and `Excluded paths:` followed by
  `none` or a fenced json list. Set up the behavior as the brief says. Unless it
  is an in-page kick-off (below), the start page already gave the disclosure, so
  restate it in this one line, with the brief's window and scope, and wait for
  the user to agree; skip `disclosed`'s full disclosure and its two questions:

  ```text
  As the start page said: assess reads prompts, replies and tool calls from <the last N days | all history> of every session on this machine<, leaving out …>, keeps only counts, costs and short redacted excerpts here, and readers on a model you choose open up to three example sessions per candidate. Go ahead?
  ```

  For `last N days`, `since` is today minus N days (YYYY-MM-DD); for
  `all history`, run `assess` with no `since` at all. `exclude` is the list
  exactly as written.
- **In-page kick-off**: a kick-off whose first line after `Excluded paths:`
  (after `none`, or after its json block's closing fence) is exactly
  `Run: in the swamp start page, with the user's consent`, in a session whose
  first message, from `swamp start`, also ends
  `You run in the swamp start page, with the user's consent.` Either line
  missing, or the brief's line anywhere else, and it is a plain kick-off. Say
  nothing about recognising an in-page kick-off, setting it up or reading its
  rules; only a step that fails and cannot be recovered is said, in one line.
  Set up the behavior as the brief says, then read
  [references/in-page.md](references/in-page.md) and follow it for the whole
  run: it replaces the disclosure, the reader questions and how each state ends.
- **Marker, but unreadable lines**: say which line could not be read, and ask
  `disclosed`'s two questions as usual.
- **Neither**: the brief has no Swampify content and belongs to getting-started.
  Hand it over.

Either Swampify brief may carry the page link: a line `- Swampify page: <url>`
whose URL reads `http(s)://<host>/dashboard/w/<workspace>/swampify`. Keep that
URL as written. Any other text on the line, or no line, means no link.

**Where the run started** decides how `offered`, `compared` and `graduated` end:
a **kick-off**, a **build brief**, or **asked directly** (no brief). It holds
for the whole conversation; if unsure, re-read the brief file named at the
start.

**Pointing to the page.** The page's Swampify! button starts each build in a
fresh agent session, so `compare` measures each build alone. Send the user there
with one directive line, as the last thing you print:

- with a link: `Next: <what to do> on the Swampify page: <url>` (add
  `If it doesn't load: open swamp start, or swamp dashboard, then Swampify.` on
  its own line);
- with none:
  `Next: open swamp start, or swamp dashboard, then Swampify, and
  <what to do>.`

**Coming back.** If the offer reads `built`, or a `swampify-comparison-*` item
exists, go to `compared` and follow its later-visit step.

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

Then ask two things: the window (suggest the last 30 days; 180 or 365 days, or
all history, also work) and the scope (default every session on this machine;
name any repos or paths to leave out).

If the user names an agent this skill does not read (pi, Amp, Codeium, Windsurf
or another), say only Claude Code and Codex are read today, and offer the
`agent-sessions` skill's probe: it describes that agent's history without its
content, for the user to review and share privately with the swamp team so
support can be added. Then go on with Claude Code and Codex, or stop.

**Verify.** The user agreed, with a window and scope.

## State 2: assessed

**Action.** Run both with the same scope. Add `since` for a window of N days
(`--input since=YYYY-MM-DD`); leave it out for all history, which reads every
session on disk:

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
- **Thin set** (fewer than 3 candidates): say so. If the window had a `since`,
  offer to widen it to what is on disk: `assess` ends its summary line with
  `on disk back to YYYY-MM-DD`, the oldest session in scope. Re-run `assess`
  with no `since`, or go on with what there is.

**Verify.** A v2 candidate set with at least one candidate.

## State 3: understood

**Action.** Follow [references/reading.md](references/reading.md):

1. Ask which harness reads (Claude or Codex, whichever the user wants to use)
   and which model; suggest a cheaper one, such as Sonnet on Claude. A Claude
   reader is limited to Read, Grep and Glob; a Codex reader runs in Codex's
   read-only sandbox, which can read any file the user can. Say so.
2. Take the first 10 candidates in set order (it already mixes interactive and
   headless), preferring chores outside swamp over swamp-only sequences as
   [references/reading.md](references/reading.md) says, and say how many
   sessions that means, at most 3 each. Ask to go ahead, however long the
   window.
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

**After a kick-off**, print only this, then stop:

```text
Offer ready: <n> options: <name>, <name>, ….
Next: review and pick on the Swampify page: <url>
```

with the page line as in Pointing to the page. Nothing else: no option details,
no set-aside candidates, no reader counts, no question. Pick in the terminal
only when the user asks to: they ask to pick or see the options here, or name an
option. A plain "ok" or "thanks" is not asking; stay stopped. When they ask,
show the options as below and go to `option_picked`.

**Asked directly, or the user asked to pick here,** show each option:

- its name and what it becomes (a behavior or a workflow, and the registry type
  if one fits);
- how often: occurrences, sessions, first and last seen;
- per occurrence, from the candidate set: median weighted tokens, tool calls and
  failure rate;
- one or two of the candidate's redacted excerpts as evidence.

Ask the user to pick one, or none. Asked directly, add once that they can also
review and pick on the Swampify page (`swamp dashboard`, then Swampify).

**Verify.** The offer method succeeded, and the user answered or (after a
kick-off) was pointed to the page.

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

After the first successful run, show the user its output and ask:

```text
Is this output what you wanted? Say yes, or what's wrong.
```

Record what was built only after they say yes:

```bash
swamp behavior run <b> built --input kind=behavior --input name=<name>
```

If they say it is wrong, fix it in this session, run it again, show the new
output and ask again. Do not run `built` for output the user has not accepted,
even when a build brief lists `built` as its next step.

**Verify.** The build ran and succeeded, the user said its output is right, and
the offer reads `built`.

## State 6: compared

**Action.** Measure the built option, raw against swamp:

```bash
swamp behavior run <b> compare
swamp data query 'modelName == "<b>" && tags.type == "swampify-comparison"' \
  --select content --json
```

`compare` takes the option the offer last recorded as built; pass
`--input optionId=<id>` for an earlier one. Run it right after `built`, with no
separate `import`: when the build session is not imported yet, `compare` imports
it itself. If it refuses, do what it says: run the target once when it has no
finished run. When it finds no build session even after importing, `built` ran
outside an agent session and there is no build cost to measure; say so and go on
to `adopted`. Show the comparison as
[references/compare.md](references/compare.md) says: raw against swamp as
ranges, never as one number, with the build cost and the break-even always
shown. After a kick-off or a build brief, go straight on to `adopted` in the
same reply. Asked directly, then name the Swampify page, where the comparison
shows under Built (`swamp dashboard`, then Swampify).

**Later visit.** Re-run `import` and `assess` with the scope the candidate set
records, then `compare`, so the forward figures fill in. Then read
`forward.raw.occurrences` (done by hand since `forward.since`) against
`forward.swamp.occurrences` (done through the target). When more were done by
hand, say both counts and the date, then go to `adopted` to revisit the wiring
before suggesting another option. When they are equal (both 0 right after a
build) or more went through swamp, say nothing about wiring and go on.

**Verify.** The comparison reads back with `schemaVersion` 3 and was shown.

## State 7: adopted

The build is not used anywhere yet: the user's agents run in their own repos,
not in this workspace, and keep doing the chore by hand until told otherwise.
This state wires the target just built into their flow, and only that target.

**After a kick-off or a build brief,** end the reply under the comparison with
only these lines, then stop:

```text
Built: <name>, a swamp <behavior|workflow>. Refresh the figures later with import, assess and compare.
Wire it into your agents? Say where this chore happens (seen in <repo>, <repo>), or skip.
Next: pick the next option on the Swampify page: <url>
```

with the page line as in Pointing to the page. The repos in the parenthesis come
from the option's sessions, as [references/adoption.md](references/adoption.md)
says; with none, leave the parenthesis out.

**Asked directly, or on a later visit,** ask only the question line.

When the user names where the chore happens, wire it as
[references/adoption.md](references/adoption.md) says: make the targets still
written into the definition `inputs`, take out first-run setup, run it once from
one of the user's targets with `--repo-dir`, and offer the rule for their
`CLAUDE.md` or `AGENTS.md`, writing only on a yes. Never `pick` here, and never
start another build. When they say skip, or answer nothing about it, change
nothing and go to `graduated`.

**Verify.** The question was asked; when the user named where, the definition
takes its targets as inputs, the run from outside the workspace succeeded, and
each rule file was written only on a yes.

## State 8: graduated

**After a kick-off or a build brief,** `adopted`'s lines already ended the
reply. When the user then wires it or skips, end that reply with only a line
saying what was wired (if anything), then the directive line again:

```text
Next: pick the next option on the Swampify page: <url>
```

with the page line as in Pointing to the page; the comparison also shows there
under Built. Do not offer the next option in this session, even though a build
brief's last step names this state.

**Asked directly,** summarise what was built and wired, and the commands that
refresh the comparison (`import`, `assess`, `compare`); that refresh can itself
become a swamp workflow. Offer the next option from the same offer, or stop. To
take it, run `pick` with its id and go back to State 5. Re-running `assess`
later keeps candidate ids, so the options and their comparisons still make
sense.

**Verify.** After a kick-off or a build brief, the reply ended with the
directive line; asked directly, the user chose the next option or stopped.
