# Swampify

Swampify is a second way into swamp for someone who already has Claude Code or
Codex history. Their own agent assesses those sessions, offers a few repeated
chores worth automating, builds the one the user picks, and reports what that
chore cost raw against what it costs with swamp. Swamp hosts no model: the
mining is deterministic, and every judgement call is made by the user's own
agent.

This document covers what this extension does for Swampify. The data contracts
(candidate set v2, offer v1, comparison v3), their rules, ids and tags are swamp
core's: see core's `design/surfaces/swampify.md`. This extension keeps an
unchanged copy of core's `src/domain/agent_sessions/swampify.ts` in
`extensions/models/_lib/contract/`, with core's six JSON Schemas beside it, and
`swampify_test.ts` fails when they disagree.

## What this extension writes

| Item          | Written by                                 | Data name                         |
| ------------- | ------------------------------------------ | --------------------------------- |
| candidate set | `assess` (swamp-club#4621)                 | `swampify-candidates`             |
| offer         | `offer`, `pick`, `built` (swamp-club#4642) | `swampify-offer`                  |
| comparison    | `compare` (swamp-club#4706)                | `swampify-comparison-<option id>` |

The `swampify` skill drives them: it runs `import` and `assess`, has readers
judge the top candidates, writes the offer, records the pick and hands it to
getting-started.

## What is read and what is stored

`assess` reads, on the machine that holds them, Claude Code transcripts and
Codex rollouts in the chosen window and scope: prompts, replies, tool calls and
their output. The readers then open up to 3 example sessions for each of up to
10 candidates.

- **Session records stay prompt-free**, as swamp-club#4156 decided.
- **A candidate set keeps short excerpts**: up to 5 per candidate, each at most
  300 characters, redacted as below.
- **An offer keeps what the user's agent wrote**: names, one-line reasons and
  outlines, bounded, never transcript text; and which harness and model read the
  sessions, and how many.
- **Counts, costs and ids** are stored for every candidate. Directory names are
  not, only how many.

Where the data then goes is the user's choice, as for any repo data: kept local,
synced to a datastore, or served with `swamp serve`.

## How `assess` builds a set

`assess` (swamp-club#4621) reuses the importer end to end: its discovery,
placement and scope selection, and its parsers, which keep each turn's prompt
text and working directory only when `assess` asks. With `all`, sessions whose
folder is gone or is not a git repo are read too, placed by their working
directory; an `exclude` path leaves out the ones below it.

- **Prompts.** Text the harness injects is dropped: built-in commands
  (`/clear`), messages between agents, notifications, interruptions,
  continuation summaries, and Codex's instruction and environment blocks. A
  skill run as a slash command keys as `/name args`. A pasted prompt keys on its
  inner text; a prompt holding a paste anywhere is never excerpted, though its
  redacted key can be the label. A go-ahead (at most 5 words, all from a fixed
  set: "yes", "go ahead", "approve and go") continues the turn before it, as
  does a prompt whose every line is a numbered answer when the session has a
  turn before it. A go-ahead that opens a session starts nothing. Any other
  prompt starts a unit, which runs over the turns that answer it.
- **Keys.** A prompt's key is its first line with words in it, lower case, with
  URLs, emails, paths, ids, long tokens, issue refs and numbers as placeholders,
  at most 100 characters. A sequence's key is its steps joined with newlines; a
  covered CLI's is the program.
- **Steps.** A shell segment that does something is `program subcommand`
  (read-only programs, `cd`, git's read-only subcommands, shell set-up and
  inline interpreter scripts make none); a skill is `skill <name>`, an MCP tool
  `mcp <server>.<tool>`. Reads, searches, edits, web fetches, subagents and help
  lookups (a `help` subcommand or a `--help` word, for any program) make no
  step. swamp's subcommand aliases are one step: `swamp model` and
  `swamp behaviour` are `swamp behavior`. Equal neighbouring steps fold into
  one.
- **Cost.** A prompt unit costs its turns, plus every subagent its calls started
  (their calls, tokens and failures, not their time). A call-led occurrence
  costs its calls' share of their turns' tokens (the turn's tokens over its
  calls), its own calls, and the time from its first call to its last.
- **Rank.** A candidate needs at least 3 sessions. Its `score` is occurrences ×
  the median weighted tokens per occurrence (input + output + cache writes + 0.1
  × cache reads) × (1 + failure rate) × log2(1 + sessions), × 0.1 for a call
  sequence whose every step is swamp's own (`swamp <subcommand>`, or the skill
  `swamp`, `swamp-*` or `swamp:*`); a sequence mixing swamp with anything else
  is not weighted. Before the threshold and scoring, call sequences of one
  invocation with the same set of steps in different orders merge into one
  candidate: an occurrence whose steps overlap one already counted in the same
  session counts once, sessions and directories are the union, and the order
  seen most often (then the lower key) gives the steps, label and id. In
  `swampify-occurrences` the merged id carries the whole family; another
  order's id, which an older offer may name, keeps only its own. Interactive and
  headless candidates are ranked apart, then interleaved two to one. A call
  sequence a better-ranked one stands for (all its steps in a row, or all but
  one overlapping) and seen at least 80% as often is dropped. Ranges use the
  lower median, so each is a value that occurred. Each candidate stores its
  `score`, its `rank` (its 1-based position after interleaving and pruning) and
  the range of its weighted tokens, computed with the contract's
  `swampifyWeightedTokens`, so the stored figures are exactly what ranked.
- **Window.** `since` is the argument; without it every session on disk is
  read and the window starts at the oldest session read. Occurrences before it
  are left out. `until` is the newest activity read, so the same
  transcripts give the same content apart from `generatedAt`.
- **Evidence.** Session refs and excerpts come from the latest sessions, one
  excerpt each. A label is the key, or the steps joined with arrows, or
  `<program> run directly`, passed through the same redaction as excerpts, so a
  prompt-led label shows the normalised key only as it reads redacted.
- **Thin.** A set with fewer than 3 candidates is thin; the summary tag's `thin`
  says so. The set is written either way, and the log says when it is thin.
- **Registry.** The programs extensions cover by name come from installed
  extensions and from the registry's public list (`/api/v1/extensions/search`,
  every page, no credentials, 10 seconds at most), cached in repo data as
  `registry-index` for a day. Offline, a stale cache is used, else installed
  extensions only, and the log says which; the set has no field for it in v1.

## The offer methods

`offer` reads the newest `swampify-candidates` on the same behavior and refuses
to write when it is missing, cannot be read (a v1 set reads as `older`: run
`assess` again), or does not hold a candidate id the offer names. Core's schema
cannot see across items, so this is where the link is checked. It derives each
option's id with `swampifyOptionId`, links `candidateSet.generatedAt`, counts
the candidates read, and writes the offer in state `offered`.

`pick` moves the stored offer to `picked` (an option id) or `declined`; `built`
moves a picked offer to `built` with its target, keeping `pickedAt`. A built
offer can be picked again, which is how the skill takes the next option when
asked directly (after a `swamp start` brief, the next pick is on the page); the
earlier state stays in the item's version history. Every write goes back through
`readSwampifyOffer`, so nothing the contract refuses is stored, and its tags
come from `swampifyOfferTags`.

## Briefs from swamp start

Core writes every start brief under `<!-- swamp start brief v1 -->` with no kind
field, so the skill tells the two Swampify briefs apart by fixed lines, never by
wording. `_lib/swampify/brief.ts` holds the rule as code, and `brief_test.ts`
checks it against core's own `swampifyBuildBrief` and `swampifyBuildTask` output
and the kick-off lines, and checks that SKILL.md quotes the same lines.

- **Kick-off** (`swamp start`, swamp-club#4705): the line
  `<!-- swampify kick-off v1 -->`, then `Window: last N days`,
  `Scope: every session on this machine`, and `Excluded paths:` with `none` or a
  fenced json list. The skill takes the window and exclusions and starts at the
  disclosure, skipping its questions. Core's kick-off test pins the same lines.
- **Build** (the Swampify page, swamp-club#4643): the line
  `swamp behavior run <b> pick --input optionId=<16 hex>`, which core writes in
  both the brief file and the start task. The skill follows the brief's steps,
  then goes to `compared`, `adopted` and `graduated`.
- Anything else under the header belongs to getting-started.

Either Swampify brief may carry the Swampify page's address on the running start
server (swamp-club#4713): the last line of the brief's `# Context`, outside the
kick-off text, `- Swampify page: <origin>/dashboard/w/<workspace>/swampify`.
`readSwampifyPageLink` returns the URL when the line holds one address in that
shape and nothing else (no query, so never a token, and no fragment), and null
otherwise. The origin is not checked: it is the address the user's browser
reached the start server at. The link lasts as long as that server and opens
without a token only in the browser that has the start page open; the skill's
fallback line covers both. `brief_test.ts` pins the prefix and shape, as core's
`SWAMPIFY_PAGE_LINE_PREFIX` tests do.

The skill uses it to send the pick to the page (swamp-club#4714). After a
kick-off it stops at `offered`, naming the options and printing the link (or,
with none, swamp start or `swamp dashboard`, then Swampify), and picks in the
terminal only when asked. After a build brief, `compared` goes on to `adopted`,
whose closing lines ask one wiring question and point back to the page, and
`graduated` offers no next option, so each build runs in its own session and
`compare` measures it alone. Asked directly, the terminal flow
stays, with one mention of the page. The cases in
`.claude/skills/swampify/evals/state_routing_evals.json` check these routes:
`state_routing_evals_test.ts` checks each case's brief without a model, and
`scripts/swampify_routing_evals.ts` runs them through `claude -p` locally.

## Wiring a build into everyday use

A built and measured target is still used nowhere: the user's agents work in
their own repos, not in the Swampify workspace (swamp-club#4807). The skill's
`adopted` state, between `compared` and `graduated`, asks one question (wire it
into your agents, and where does the chore happen), seeded with up to three repo
names from the session records of the option's candidates (`sessionRefs`, then
each record's `repo`, a repo name rather than a path). On a yes it makes the
targets still written into the definition inputs, takes out first-run setup
(scratch paths, demo identities), runs the target once from one of the user's
repos with `--repo-dir`, and offers a short rule with the exact command for
`CLAUDE.md` or `AGENTS.md`, global or per repo: it reads each file first, shows
the section, writes only the files named and only on a yes, prints the text
instead for a symlinked or read-only file, and leaves the attribution trailer
as a placeholder. A change to the definition re-runs `compare`, since fixes are
build cost. `handoff.md` makes a target that varies an input from the start.
On a later visit, more occurrences by hand than through swamp since the build
(`forward.raw` against `forward.swamp`) send the skill back to the wiring
before another option. Adoption is the skill's own state: nothing records it,
and core's offer states are unchanged. The routing evals cover the question,
a yes, a skip, both later-visit outcomes and a multi-target build; `scripts/`
has unit tests for the runner's reply checks.

## How `compare` measures

`compare` reads the offer, `swampify-occurrences`, session records and swamp's
run records. It calls no model. It reads transcripts only through the importer,
when no record holds the build yet (see Build cost).

- **Per-occurrence figures.** A candidate set holds one cost range per candidate
  and no occurrence times, so `assess` also writes `swampify-occurrences` (this
  extension's own item; core does not read it). For every candidate in the set,
  and the offer's options' candidates even below the 3-session threshold, it
  keeps each occurrence's time, session ref, first and last turn, and two costs.
  `chore`: a call-led occurrence's cost as ranked, or, for a prompt unit, its
  turns that made calls, timed by the time its calls cover (overlapping parallel
  calls count once). `wholeTurns`: every token, call and subagent of the turns
  it sits in, timed from the first turn's start to the last turn's end. A stored
  chore is capped at its whole turns, metric by metric. Up to 200 per candidate,
  newest first, with the true count. A prompt unit's chore takes all of its
  acting turns' tokens and calls, because for a prompt the user typed the whole
  answer is the chore; so when every turn made calls, its chore and whole-turn
  tokens and calls match, and break-even's `low` and `high` match too. That is
  by design (swamp-club#4755), not a lost attribution. A prompt answered with
  no calls has a chore of zero.
- **Build cost.** Among top-level session records, the call
  `swamp behavior run <b> built … name=<target>` nearest the offer's `builtAt`
  marks the build session; a `built` call that passes no inline `name=` (an
  input file, JSON input) counts only when none names the target. Sessions are
  read when active since two days before the offer (a session's start plus its
  wall time), so a long-lived or resumed session is still found, for the build
  and for forward runs. The span runs from the last `pick … optionId=<option>`
  call before it (else the offer's pick time, so a resumed session's earlier
  work is left out) to the end of the `built` call, measured in calls, not whole
  turns: a Claude Code turn runs from a prompt to its reply, so one turn can
  hold the whole build and much else. Each turn it touches counts at its share
  of the calls inside the span (the turn's tokens over its calls), plus the
  subagents those calls started, however deep (their time runs inside the
  parent's); active time is the span's time inside its turns. No such record,
  and no earlier comparison to carry the build from (swamp-club#6086): the
  skill runs `compare` right after `built`, before that session is imported,
  so `compare` imports the sessions changed since the earlier of the pick and
  the candidate set, with the importer `import` uses, in the scope the offer's
  candidate set records (else the newest set's, else this repo's), from the
  transcript roots and worktree globs `compare` is given (`projectsDir`,
  `codexDir`, `worktreeGlobs`, as `import` takes them; else `import`'s
  defaults). It reads the records it wrote back by
  name, not through a query, and looks again. Still none: `built` ran outside
  an agent session, and `compare` refuses. A failed import is a warning naming
  the error, then the same refusal.
- **Fixes** (swamp-club#4755, `fixes.ts`). A call fixes the target when it
  edits or writes its definition file (`workflows/workflow-<name>.yaml`, or
  `models/<type>/<name>.yaml`, matched on whole path segments), runs
  `swamp workflow create|edit <name>` or `swamp behavior|model create <type>
  <name>` / `edit <name>`, or runs `built` for the target again; a call whose
  subagent did so counts too. Extension source is never matched. A fix runs
  from a session's first fixing call after the build to its last, and on to the
  first run of the target after that, priced like the build span. A fix later
  in the build session extends the build span; a fix in another top-level
  session of the same repo adds a session. There is no end date, so a much
  later change for a new reason counts as build cost too. `build.sessions`
  counts the distinct sessions. Runs of the target inside a fix are build
  cost, not forward use.
- **History.** Occurrences of the option's candidates before `builtAt`, from the
  `swampify-occurrences` version written with the offer's candidate set (else
  the newest, with a warning), leaving out any in the build session during the
  span. Occurrences that attributed no calls are counted in `occurrences`,
  reported as `noCallOccurrences` and left out of the ranges; with no measured
  occurrence left, history counts only those. Within a session, an occurrence
  lying inside another candidate's turns
  is the same work and counts once; the wider is kept. A wider occurrence stands
  for at most one of each other candidate's, and a candidate's own occurrences
  all count, even several in one turn. Occurrences dropped past the cap are the
  oldest, so they count toward history, without that check (an option merging
  overlapping candidates can count one twice). When every kept occurrence is
  after the build, history shows 0, since the contract needs figures for any it
  counts, and the log says how many older ones could not be measured. Ranges use
  the lower median.
- **Swamp runs.** The target's first finished run since the pick (an older run
  of a reused name is not it), and its latest successful run when that is
  another run, read with the swamp CLI from inside the method
  (`model output search` for a behavior, `workflow history search` for a
  workflow): start, wall-clock and outcome (cancelled counts as failed). Model
  tokens come from the results the run's `@swamp/agent-runner` steps wrote
  (`runResult`, `reviewResult`), read with one data query by run id: a nested
  workflow's runs (found by `parentRun` among the runs that started inside the
  run's time) count toward the run that started them. Each result's `usage`
  gives its tokens; a result with no usage, or none of its counts, is an
  unrecorded step, so `unrecordedSteps` says the tokens are a floor. An
  agent-runner behavior's own method run counts the results it wrote inside
  its time. A behavior that calls a model API itself records nothing swamp can
  see, so it shows no model steps. No finished run: `compare` refuses.
- **Forward.** Since `builtAt`: by hand, the option's occurrences in the newest
  `swampify-occurrences`, chore view (one with no calls is not counted apart
  here: the contract reports those for history only); through swamp, agent
  calls (swamp as the command word, never quoted text) outside the build span
  and its fixes that run the target
  (`behavior run`, the `model run`, `method run` and name-first
  `model <name> method run` aliases, `workflow run`; quotes honoured), each
  costed at its share of its turn and its own duration. Runs outside an agent
  session are not counted.
- **Break-even.** In weighted tokens (`swampifyWeightedTokens`): saving = the
  raw median per occurrence minus the swamp run's (the latest run when there is
  one, else the first); `low` = ceil(build ÷ saving)
  against the whole-turn median, `high` against the chore's; a side is `null`
  when its saving is not above zero, and both are when there is no history.
  Since the chore never exceeds its whole turns, `low <= high`, and `low` null
  means `high` is too.
- **Later runs.** Every comparison measures the build (with any new fix), both
  runs and the forward figures again, and history whenever the
  `swampify-occurrences` version written with the offer's candidate set is still
  there. A v3 comparison of the same target and build time fills in what the
  records no longer hold: history when that version is gone, the build when its
  session record is gone, the runs when swamp's run records are. Break-even is
  then recomputed from history's weighted medians; with those gone it is kept
  when the build and the run it is against are unchanged, and otherwise
  estimated from the stored per-kind medians, with a warning. A v2 comparison
  is measured again. An option the offer has moved past is compared from its
  earlier comparison.
- **Money.** `estimatedUsd` only with a `prices` table supplied to the method.

## The reading workflow

`@swamp/agent-sessions/swampify-understand` takes the readings the skill built
(a candidate id and a prompt each), the `@swamp/agent-runner` behavior to read
with, the model the user chose and the transcript folders. One `forEach` step,
one after another, calls `agent-runner`'s `run` per reading (they share one
behavior, which swamp locks while a method runs):

- `readOnly`, with claude's tools limited to Read, Grep and Glob, and the
  transcript folders as its only extra directories; a codex reader has only
  codex's read-only sandbox, which can read any file the user can;
- `persistSession: false`, so a claude reader leaves no transcript for the next
  `assess` to mine as a headless job (codex runs ephemeral anyway);
- `outputSchema`: the verdict schema in `_lib/swampify/verdict.ts`, bounded by
  the contract's limits, with every field required and nullable where it may be
  absent, as codex's strict output needs. `verdict_test.ts` fails when the
  workflow's copy drifts.

A verdict says whether the candidate is a chore, whether it is low value,
whether it merges into another candidate, and, for a chore, a name, a reason,
what it becomes, a registry type and an outline. The skill maps verdicts onto
offer options and considered candidates.
