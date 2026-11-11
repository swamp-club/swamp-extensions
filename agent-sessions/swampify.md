# Swampify

Swampify is a second way into swamp for someone who already has Claude Code or
Codex history. Their own agent assesses those sessions, offers three to five
repeated chores worth automating, builds the one the user picks, and reports
what that chore cost raw against what it costs with swamp. Swamp hosts no model:
the mining is deterministic, and every judgement call is made by the user's own
agent.

This document defines the two data contracts every Swampify piece shares
(swamp-club#4606): a **candidate set** and a **comparison**. They live in
`extensions/models/_lib/contract/swampify.ts`. Unlike the agent session record,
which core owns and this extension copies, these contracts are owned by this
extension, and core copies them.

## The journey

1. **Start.** `swamp start` offers "Start from your past sessions" beside the
   typed task when it finds `~/.claude/projects` or `~/.codex/sessions`. It says
   what will be read, for how long a window, and where results go.
2. **Import and mine.** The agent runs `import` (session records, as today),
   then `assess`, which reads the transcripts and writes one candidate set. No
   model is involved.
3. **Understand.** For the top candidates, the agent opens a few example
   sessions each, merges candidates that are the same chore, and checks the
   registry for a type that fits.
4. **Offer.** The agent shows three to five options, each with its evidence, in
   the terminal and on the dashboard's Swampify panel. The user picks one.
5. **Swamp it.** The getting-started flow finds or creates a behavior or
   workflow, validates it, and runs it once.
6. **Compare.** `compare` writes one comparison for that candidate: what the
   chore cost raw, what the swamp run cost, and when the build pays back.
7. **Graduate.** The agent offers the next candidate, and later re-runs `import`
   and `compare` so the forward figures fill in.

Steps 2 and 6 write the two contracts below. `assess`, `compare`, the Swampify
skill, the `swamp start` option and the core panel each have their own issue.

## Rules both contracts follow

They follow the agent session record's conventions (core's
`design/surfaces/agent-sessions.md`):

- **Strict.** Every object refuses a field it does not name.
- **Bounded.** Every string and list has a cap (`SWAMPIFY_LIMITS`). Counts
  always carry true totals; only the sample lists are capped.
- **Versioned.** `schemaVersion` is in every item. A new field, even an optional
  one, is a new version.
- **A reader that never throws.** `readSwampifyCandidateSet` and
  `readSwampifyComparison` return the item or a skip:

  | Reason    | When                                                    | Note tells the viewer to            |
  | --------- | ------------------------------------------------------- | ----------------------------------- |
  | `newer`   | the version is above what this module reads             | upgrade swamp and the extension     |
  | `older`   | a version this module no longer reads                   | run the assessment or compare again |
  | `invalid` | no integer `schemaVersion`, or content fails the schema | report the bad item                 |

  A note names field paths, never values, except the integer `schemaVersion`.
  Both readers use one exported version gate, `readVersionedGate`. The
  candidate-set reader counts every list on the raw content before it parses
  anything, so an oversized set costs only those counts.
- **Tags for lists.** Each item carries `generatedAt` and a compact `summary` as
  tags, so a list never loads a body.

Times are ISO 8601 UTC (`toISOString()`). Durations are milliseconds. Tokens are
the primary unit; any money figure is optional and an estimate.

## Candidate set (`SwampifyCandidateSet` v1)

One data item per behavior, named `swampify-candidates`, with the `type` tag
`swampify-candidates`. Re-running `assess` writes a new version of the same
item.

| Field             | Meaning                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------- |
| `schemaVersion`   | `1`                                                                                                 |
| `generatedAt`     | when the assessment ran                                                                             |
| `importerVersion` | the extension version that wrote it                                                                 |
| `window`          | `since` and `until`: the transcripts' time window                                                   |
| `scope`           | `harnesses` read (slugs, as in session records), `all`, `include` and `exclude` paths (home as `~`) |
| `candidates`      | at most 100, ranked by `assess`                                                                     |

Each candidate:

| Field                                    | Meaning                                                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                     | 32 hex digits from `swampifyCandidateId` (see Ids)                                                                                                      |
| `kind`                                   | `prompt-repeat`, `call-sequence`, `covered-cli` or `headless-job`                                                                                       |
| `invocation`                             | `interactive` or `headless`                                                                                                                             |
| `label`                                  | a deterministic name, at most 200 characters                                                                                                            |
| `occurrences`, `sessions`, `directories` | totals; `directories` counts the distinct working directories the occurrences ran in, which can exceed `sessions`, since a session can change directory |
| `firstSeen`, `lastSeen`                  | the first and last occurrence                                                                                                                           |
| `perOccurrence`                          | cost of one occurrence as ranges (`min`, `median`, `max`): tokens (input, output, cache read, cache write), tool calls, active ms                       |
| `failureRate`                            | the share of occurrences with a failed call, 0 to 1                                                                                                     |
| `sessionRefs`                            | at most 50 sessions it was seen in, each `{ harness, sessionId }` as its session record names it                                                        |
| `steps`                                  | `call-sequence` only: 2 to 8 normalised steps of at most 200 characters                                                                                 |
| `program`                                | `covered-cli` only: the program, at most 200 characters                                                                                                 |
| `excerpts`                               | at most 5 pieces of evidence: `source` (`prompt` or `call`), the session, `text` of at most 300 characters, `truncated` when cut                        |

What a candidate's cost covers depends on its kind. For a prompt-led candidate
(`prompt-repeat`, `headless-job`), an occurrence is the prompt and the turns
that answer it. For `call-sequence` and `covered-cli`, it is the calls, priced
by the turns that made them, because tokens are counted per turn, not per call.

## Comparison (`SwampifyComparison` v1)

One data item per candidate that was swamped, named
`swampify-comparison-<candidate id>` (`swampifyComparisonDataName`), with the
`type` tag `swampify-comparison`.

| Field                                             | Meaning                                                                                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `schemaVersion`, `generatedAt`, `importerVersion` | as in the candidate set                                                                                                                       |
| `candidateId`                                     | the candidate it measures                                                                                                                     |
| `target`                                          | `kind` (`behavior` or `workflow`) and its `name`                                                                                              |
| `build`                                           | `tokens` and `activeMs` of the session that built it                                                                                          |
| `history`                                         | past `occurrences`, and `perOccurrence` as two cost ranges: `chore` (its own calls only) and `wholeTurns` (the whole turns that contained it) |
| `swampRun`                                        | `wallMs`, model `tokens` (zero for a behavior run) and `outcome` (`succeeded` or `failed`)                                                    |
| `forward`                                         | `since`, then `raw` and `swamp`: occurrences still done raw, and through the behavior or workflow, each with its cost range                   |
| `breakEven`                                       | occurrences that recover the build cost: `low` against whole turns, `high` against the chore's own calls; `null` when it never pays back      |
| `estimatedUsd`                                    | optional: `build`, `historyPerOccurrence` (`chore` and `wholeTurns` ranges) and `swampRun`, from a price table the writer supplies            |

Replaying a past occurrence is out of scope for v1.

## Rules the JSON Schema cannot express

The checked-in JSON Schemas carry shapes and bounds. These rules are checked
only by the Zod schemas, so an item that passes the JSON Schema can still be
skipped as `invalid`:

- every range has `min <= median <= max`;
- `window.since <= window.until` and `firstSeen <= lastSeen`;
- `steps` are set on a `call-sequence` and only there; `program` on a
  `covered-cli` and only there;
- a `prompt-repeat` is `interactive` and a `headless-job` is `headless` (a
  repeated headless prompt is a headless job);
- there are no more session refs than sessions, and no more sessions than
  occurrences;
- candidate ids are unique within a set, and `scope.harnesses` has no
  duplicates;
- `scope.include` is empty when `scope.all` is set;
- in a comparison, a `perOccurrence` cost is present exactly when its
  occurrences are above zero;
- `breakEven.low <= breakEven.high`, and `high` is `null` when `low` is;
- in `history.perOccurrence`, and in `estimatedUsd.historyPerOccurrence`, each
  `chore` statistic (min, median, max) is at most the same `wholeTurns` one,
  since a chore's calls are part of their turns;
- `estimatedUsd.historyPerOccurrence` needs history occurrences;
- in a candidate set's summary tag, the interactive and headless counts, and the
  counts per kind, each add up to `candidates`; `prompt-repeat` is at most
  `interactive` and `headless-job` at most `headless`; and harnesses have no
  duplicates;
- in a comparison's summary tag, `breakEven` follows the comparison's rule.

## Ids

`swampifyCandidateId(kind, invocation, key)` is the first 32 hex digits of
SHA-256 over `[kind, invocation, key]` as JSON. `assess` defines `key` per kind:
the normalised prompt prefix for `prompt-repeat` and `headless-job`, the joined
steps for `call-sequence`, the program for `covered-cli`.

- **A re-run keeps ids.** The same kind, invocation and key give the same id
  however the window or importer version changes. A comparison stays linked to
  its candidate across assessments.
- **What changes an id:** a different kind, invocation or key, or a change to
  how `assess` normalises a key. Such a change orphans the comparisons keyed on
  old ids, so it is called out in the release.
- **Redaction never changes an id.** The key is hashed before redaction. It
  is stored only as the candidate's label, after redaction.
- **The hash can be guessed against.** A key holds raw prompt text. For a known
  prompt template carrying a low-entropy secret (a short password, a PIN),
  someone holding the id can test guesses offline. `assess` therefore normalises
  volatile parts (numbers, paths, tokens) out of a key before hashing it, which
  also makes runs that differ only there one candidate.

## Tags

The output spec sets the `type` tag. The rest come from
`swampifyCandidateSetTags(set)` and `swampifyComparisonTags(comparison)`, so
they cannot drift from the body:

| Item          | Tag           | Value                                                                                               |
| ------------- | ------------- | --------------------------------------------------------------------------------------------------- |
| both          | `generatedAt` | the body's `generatedAt` as `toISOString()` writes it                                               |
| candidate set | `summary`     | `since`, `until`, `harnesses`, `candidates`, `interactive`, `headless`, counts per kind             |
| comparison    | `candidateId` | the candidate id                                                                                    |
| comparison    | `summary`     | `candidateId`, `target`, `outcome`, `historyOccurrences`, `forwardRaw`, `forwardSwamp`, `breakEven` |

A candidate set's summary holds counts only, no labels or excerpts. Its
interactive and headless counts, and its counts per kind, each add up to
`candidates`, and its harnesses follow the scope's rules (at least one, no
duplicates). Each summary has its own versioned schema, and
`readSwampifyCandidateSetSummary` and `readSwampifyComparisonSummary` return
`undefined`, never throw, for a tag that is over 4096 characters, is not JSON,
or does not match. Tags are self-reported: a reader always validates the body
when it opens one.

## What is read and what is stored

`assess` reads, on the machine that holds them, Claude Code transcripts and
Codex rollouts in the chosen window and scope: prompts, replies, tool calls and
their output.

What is stored differs by item:

- **Session records stay prompt-free**, as swamp-club#4156 decided. Nothing here
  changes them.
- **A candidate set keeps short excerpts.** Up to 5 per candidate, each at most
  300 characters, from prompts that repeat or from session records' call text.
  `assess` redacts them. Call text comes from the session record and is already
  redacted. Prompt text goes through the importer's redaction plus rules for
  prose, which `assess` adds with its issue: JWTs, PEM private-key blocks, cloud
  secret keys without a keyword, other long high-entropy strings, IP addresses,
  signed URL query strings, and secrets written as "password is …". Prompts that
  start with harness wrappers (skill preambles, pasted-content blocks, messages
  between agents) are not excerpted.
- **Counts, costs and ids** are stored for every candidate. Directory names are
  not, only how many.

The README and the manifest description split the promise: records stay
prompt-free, and the candidate set keeps redacted excerpts as evidence, and they
say so.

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
  skill run as a slash command keys as `/name args`. A pasted prompt keys on
  its inner text; a prompt holding a paste anywhere is never excerpted,
  though its redacted key can be the label. A go-ahead (at most 5 words, all from
  a fixed set: "yes", "go ahead", "approve and go") continues the turn before
  it, as does a prompt whose every line is a numbered answer when the session
  has a turn before it. A go-ahead that opens a session starts nothing. Any
  other prompt starts a unit, which runs over the turns that answer it.
- **Keys.** A prompt's key is its first line with words in it, lower case,
  with URLs, emails, paths, ids, long tokens, issue refs and numbers as
  placeholders, at most 100 characters. A sequence's key is its steps joined
  with newlines; a covered CLI's is the program.
- **Steps.** A shell segment that does something is `program subcommand`
  (read-only programs, `cd`, git's read-only subcommands, shell set-up and
  inline interpreter scripts make none); a skill is `skill <name>`, an MCP
  tool `mcp <server>.<tool>`. Reads, searches, edits, web fetches and
  subagents make no step. Equal neighbouring steps fold into one.
- **Cost.** A prompt unit costs its turns, plus every subagent its calls
  started (their calls, tokens and failures, not their time). A call-led
  occurrence costs its calls' share of their turns' tokens (the turn's tokens
  over its calls), its own calls, and the time from its first call to its
  last.
- **Rank.** A candidate needs at least 3 sessions. Its score is occurrences ×
  the median weighted tokens per occurrence (input + output + cache writes +
  0.1 × cache reads) × (1 + failure rate) × log2(1 + sessions). Interactive
  and headless candidates are ranked apart, then interleaved two to one. A
  call sequence a better-ranked one stands for (all its steps in a row, or
  all but one overlapping) and seen at least 80% as often is dropped. Ranges
  use the lower median, so each is a value that occurred.
- **Window.** `since` is the argument, else 30 days before the run.
  Occurrences before it are left out. `until` is the newest activity read, so
  the same transcripts give the same content apart from `generatedAt`.
- **Evidence.** Session refs and excerpts come from the latest sessions, one
  excerpt each. A label is the key, or the steps joined with arrows, or
  `<program> run directly`, passed through the same redaction as excerpts, so
  a prompt-led label shows the normalised key only as it reads redacted.
- **Thin.** A set with fewer than 3 candidates is thin; the summary tag's
  `candidates` count says so, since every candidate clears the minimum. The
  set is written either way, and the log says when it is thin.
- **Registry.** The programs extensions cover by name come from installed
  extensions and from the registry's public list
  (`/api/v1/extensions/search`, every page, no credentials, 10 seconds at
  most), cached in repo data as `registry-index` for a day. Offline, a stale
  cache is used, else installed extensions only, and the log says which; the
  set has no field for it in v1.

## How core reads v1

The JSON Schemas are generated from the Zod schemas and checked in beside the
module: `swampify-candidate-set.schema.json`,
`swampify-candidate-set-summary.schema.json`, `swampify-comparison.schema.json`
and `swampify-comparison-summary.schema.json`. `deno task swampify-schema`
regenerates them, and `swampify_test.ts` fails when any of them drifts.

The contract lives in this extension for now. When the dashboard's Swampify
panel lands, core keeps a copy of `swampify.ts`, unchanged except the zod import
specifier, and of the four JSON Schemas, with a test that fails when they
disagree. This mirrors how this extension copies the session record today. The
module imports nothing but zod and uses no Deno or Node APIs, so the dashboard
can bundle it.

The panel lists items with `data.query`, the type tag predicates
(`SWAMPIFY_CANDIDATES_QUERY_PREDICATE`, `SWAMPIFY_COMPARISON_QUERY_PREDICATE`,
or `swampifyComparisonPredicate(id)` for one candidate) and
`SWAMPIFY_LIST_SELECT`, which reads only names and tags. It opens the candidate
set and a comparison with `data.get` and the readers, shows a skipped item's
note and never its content, and computes nothing, the same rule the findings
follow.
