# Swampify

Swampify is a second way into swamp for someone who already has Claude Code or
Codex history. Their own agent assesses those sessions, offers a few repeated
chores worth automating, builds the one the user picks, and reports what that
chore cost raw against what it costs with swamp. Swamp hosts no model: the
mining is deterministic, and every judgement call is made by the user's own
agent.

This document covers what this extension does for Swampify. The data contracts
(candidate set v2, offer v1, comparison v2), their rules, ids and tags are swamp
core's: see core's `design/surfaces/swampify.md`. This extension keeps an
unchanged copy of core's `src/domain/agent_sessions/swampify.ts` in
`extensions/models/_lib/contract/`, with core's six JSON Schemas beside it, and
`swampify_test.ts` fails when they disagree.

## What this extension writes

| Item          | Written by                                 | Data name                         |
| ------------- | ------------------------------------------ | --------------------------------- |
| candidate set | `assess` (swamp-club#4621)                 | `swampify-candidates`             |
| offer         | `offer`, `pick`, `built` (swamp-club#4642) | `swampify-offer`                  |
| comparison    | `compare` (a later issue)                  | `swampify-comparison-<option id>` |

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
  `mcp <server>.<tool>`. Reads, searches, edits, web fetches and subagents make
  no step. Equal neighbouring steps fold into one.
- **Cost.** A prompt unit costs its turns, plus every subagent its calls started
  (their calls, tokens and failures, not their time). A call-led occurrence
  costs its calls' share of their turns' tokens (the turn's tokens over its
  calls), its own calls, and the time from its first call to its last.
- **Rank.** A candidate needs at least 3 sessions. Its `score` is occurrences ×
  the median weighted tokens per occurrence (input + output + cache writes + 0.1
  × cache reads) × (1 + failure rate) × log2(1 + sessions). Interactive and
  headless candidates are ranked apart, then interleaved two to one. A call
  sequence a better-ranked one stands for (all its steps in a row, or all but
  one overlapping) and seen at least 80% as often is dropped. Ranges use the
  lower median, so each is a value that occurred. Each candidate stores its
  `score`, its `rank` (its 1-based position after interleaving and pruning) and
  the range of its weighted tokens, computed with the contract's
  `swampifyWeightedTokens`, so the stored figures are exactly what ranked.
- **Window.** `since` is the argument, else 30 days before the run. Occurrences
  before it are left out. `until` is the newest activity read, so the same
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
offer can be picked again, which is how the skill takes the next option; the
earlier state stays in the item's version history. Every write goes back through
`readSwampifyOffer`, so nothing the contract refuses is stored, and its tags
come from `swampifyOfferTags`.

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
