# Reading the top candidates

Reading example sessions is the expensive step, so it runs on a model the user
picks, in their own harness, through the shipped
`@swamp/agent-sessions/swampify-understand` workflow. Each reader returns one
verdict and never transcript text.

## Caps

- At most **10 candidates**: the first 10 in the candidate set's order. The set
  already ranks sequences made only of swamp commands low, since the user
  already works through swamp there. If any still fall in the first 10, read
  every other candidate in the first 20 first, and fill the batch with the
  swamp-only ones only after those.
- At most **3 sessions** each: the first 3 of the candidate's `sessionRefs`,
  which are the latest.
- Tell the user the total (candidates × up to 3) before anything runs.

## 1. Set up the reader

The reader is a `@swamp/agent-runner` behavior on the harness the user chose.
`@swamp/agent-sessions` depends on it; pull it if its type is missing:

```bash
swamp behavior type search agent-runner --json
swamp extension pull @swamp/agent-runner   # only if not found
```

Check the CLI is installed and signed in, and read its version:

| Harness | Signed in            | Version                         | provider |
| ------- | -------------------- | ------------------------------- | -------- |
| Claude  | `claude auth status` | `claude --version` (first word) | `claude` |
| Codex   | `codex login status` | `codex --version` (last word)   | `codex`  |

If it is not signed in, ask the user to sign in, then check again. Create the
reader once, pinned to that version, using the CLI's own login:

```bash
swamp behavior create @swamp/agent-runner swampify-reader \
  --global-arg provider=claude --global-arg version=2.1.318 \
  --global-arg auth=cli
```

If `swampify-reader` exists with another provider or version, update it with
`swamp behavior edit` rather than creating a second one. The first run downloads
that CLI version into the repo's `.swamp/` once.

## 2. Build one prompt per candidate

Fill this template for each candidate. Everything in it comes from the candidate
set, which is already redacted:

```text
You are reading a user's past coding-agent sessions to judge one repeated
chore. Read only the session files named below, with Read, Grep and Glob.
Never quote prompts, replies or file contents in your answer: use your own
words.

Candidate <id>: <kind>, <invocation>, label "<label>".
<steps: the steps joined with " → ", for a call-sequence>
<program: "<program> run directly", for a covered-cli>
Seen <occurrences> times in <sessions> sessions, <firstSeen> to <lastSeen>.

Sessions to read (find each file by its session id):
- <harness> <sessionId>
  (claude-code: <claude dir>/*/<sessionId>.jsonl;
   codex: <codex dir>/**/rollout-*-<sessionId>.jsonl)

Other candidates, in case this is the same chore as one of them:
- <id>: <label>
...

Decide:
1. isChore: is this a task the user repeats and could hand to automation, or
   a conversational reply that happens to repeat?
2. lowValue: is it too small or rare to be worth a behavior or workflow?
3. mergeInto: is it the same chore as one of the other candidates?
4. If it is a chore: a plain name, one line on why it is worth automating,
   whether it becomes a behavior (one action) or a workflow (several steps),
   a registry type that fits if you know one, and an outline of its steps.

Answer with the verdict JSON only.
```

`<claude dir>` is `CLAUDE_CONFIG_DIR/projects` when that is set, else
`~/.claude/projects`; `<codex dir>` is `CODEX_HOME/sessions`, else
`~/.codex/sessions`. Write them as absolute paths. For a registry type, you may
run `swamp extension search <keywords> --json` first and name the matches in the
prompt.

## 3. Run the workflow

Write the inputs to a file outside the repo's tracked files (a temp file), then
run:

```yaml
reader: swampify-reader
model: sonnet
transcriptDirs: [/home/me/.claude/projects, /home/me/.codex/sessions]
readings:
  - candidateId: <id>
    prompt: <the filled template>
```

```bash
swamp workflow run @swamp/agent-sessions/swampify-understand \
  --input-file readings.yaml --json
```

It runs the readers one after another; each is read-only and leaves no session
file behind. A claude reader may only use Read, Grep and Glob; a codex reader
runs in codex's read-only sandbox, which can read any file the user can, so say
so when the user picks Codex. Then collect the verdicts by the run id the output
prints:

```bash
swamp data query 'workflowRunId == "<run id>" && stepName.startsWith("verdict")' \
  --select 'content.output' --json
```

Each result is one verdict as JSON text. A step that failed, or an answer that
does not parse, leaves that candidate unread: retry it once alone, then leave it
out of the offer. If a step stopped on a usage limit (`capacityStop`), tell the
user and offer to retry later.

## 4. From verdicts to an offer

| Verdict                                  | Goes in the offer as                          |
| ---------------------------------------- | --------------------------------------------- |
| `isChore` false                          | `considered`, reason `not-a-chore`            |
| `mergeInto` names another read candidate | `considered`, reason `merged`, `into` that id |
| `lowValue` true                          | `considered`, reason `low-value`              |
| otherwise, with a name, why and becomes  | an option                                     |

Each candidate appears exactly once across all options and `considered`. Readers
judge one candidate each, so they can disagree: when `mergeInto` names a
candidate whose own verdict says it is not a chore, or that was not read, ignore
the merge and place the candidate by the rest of its verdict.

- **Merging into an offered chore:** list the merged candidate in that option's
  `candidateIds`, after its target. Do not also list it in `considered`.
- **Merging into a chore that is not offered:** put it in `considered` as
  `merged`, with `into` naming the target, which must itself be offered or
  considered and not merged.

Keep the best three to five options by the candidate set's order; the rest go in
`considered` as `low-value`. A candidate counted unread goes in neither list.

```yaml
harness: claude-code # or codex
model: sonnet # the model the user chose
sessions: 24 # the sum of the verdicts' sessionsRead
options:
  - name: Ship a release
    why: Done the same way in many sessions, with many tool calls each time
    becomes: workflow
    registryType: "@swamp/git" # omit when none
    outline: [run the checks, tag the release, publish]
    candidateIds: [<id>, <id merged into it>]
considered:
  - { candidateId: <id>, reason: not-a-chore }
  - { candidateId: <id>, reason: low-value }
```

```bash
swamp behavior run <b> offer --input-file offer.yaml --json
```

The method refuses candidate ids that are not in the stored candidate set and
anything the contract refuses; read its error, fix the file, and run it again.
Its output carries each option's id for `pick`.

## Fallback: no reader

If the chosen CLI is missing or cannot sign in, or the user does not want a
second CLI downloaded, read in this conversation with the same caps: open the
same sessions, form the same verdicts, and never repeat transcript text to the
user. Record `harness` as the harness you run in and `model` as your own model.
