# @swamp/agent-sessions

Imports what coding agents did in this repo as agent session records: the
data the dashboard's Agent sessions page reads. The record is swamp's agent
session record, version 2. It also assesses those sessions for Swampify: the
`assess` method mines the transcripts for repeated chores worth automating
and writes one candidate set, and the `swampify` skill turns one of them into
a behavior or workflow (see [Assess](#assess), [Swampify](#swampify) and
`swampify.md`).

For agents it does not read yet (pi, Amp, Windsurf, Devin), the `probe`
method describes their history without its content, to share privately with
the swamp team (see [Probe](#probe)).

Session records never hold prompts. The candidate set does keep short,
redacted excerpts of the prompts that repeat, as evidence.

**Preview.** The records and the page are new and may change between
versions. A new version of this extension re-imports every session, so a
change reaches records already written.

## Getting started

The extension ships a skill, `agent-sessions`, that walks an agent through
the first import: it asks whether to import this repo only, a few named
repos, or every repo on the machine, runs the import and opens the page. Ask
your agent to "import my agent sessions". By hand:

```bash
swamp extension pull @swamp/agent-sessions
swamp behavior create @swamp/agent-sessions sessions
swamp behavior run sessions import
swamp dashboard
```

`swamp dashboard` opens this repo's dashboard in the browser. **Agent
sessions** appears in its sidebar once the repo has session records you can
read. The page is marked Preview.

To find what is worth automating instead, ask your agent "what should I
automate?": the second skill, `swampify`, takes it from there (see
[Swampify](#swampify)).

## Who can see the records

Records stay on this machine, in this repo's swamp data, like any other
behavior's data. The import sends nothing anywhere. If the repo's data is
shared (a shared datastore, or `swamp serve` with team members), anyone who
can read this behavior's data can read every session it imported, whoever's
agent ran it: access is per behavior, not per person. The same holds for the
candidate set `assess` writes, which also holds short, redacted excerpts of
repeated prompts, and for the Swampify offer, which holds names, reasons and
outlines your agent wrote.

## Assess

The `assess` method reads Claude Code's transcripts and Codex's rollouts on
this machine, in a window (all history on disk unless `since` says
otherwise) and the same scope `import` takes, and writes one data item,
`swampify-candidates`: the repeated chores worth automating, ranked. It calls
no model. The same transcripts and registry list give the same set and the
same candidate ids. The Swampify skill runs `import`, then `assess`, then has
your agent read a few example sessions for the top candidates and offer three
to five.

```bash
swamp behavior run sessions assess --input all=true
swamp behavior run sessions assess --input since=2026-10-01 \
  --input 'exclude:json=["~/src/client-repo"]'
```

**What it reads.** Unlike `import`, it reads transcript text: prompts,
replies and tool calls, with their output, for the sessions in scope. With
`all` that is every session on the machine in the window, those whose
folder is gone or is not a git repo included; nothing is written into those
folders.

**What it stores.** Per candidate: counts (occurrences, sessions, working
directories), first and last seen, the cost of one occurrence as ranges
(tokens, weighted tokens, tool calls, active time), its score and rank, the
failure rate, up to 50 session ids,
and up to 5 excerpts of at most 300 characters each: the first line of a
repeated prompt, or a repeated call's stored text. Directory names are not
stored, only how many. Excerpts and labels go through the call-text
redaction below plus rules for prose: JWTs, PEM private keys, cloud keys
without a keyword, other long high-entropy strings, IP addresses, signed URL
query strings and secrets written as "password is …". Text the harness
injects is never excerpted, nor is a prompt holding a paste; a paste's
normalised first line, redacted, can still be its candidate's label. Session records are unchanged:
they still hold no prompts.

**Where it goes.** Like any repo data, the candidate set stays in this
repo's swamp data unless you sync it to a datastore or serve it with
`swamp serve`; that is your choice.

**The one network call.** To spot a program a registry extension covers by
name (`git`, `curl`), `assess` fetches the registry's public extension list
from `https://swamp-club.com/api/v1/extensions/search` (or `SWAMP_CLUB_URL`),
without credentials: nothing about you or your sessions is sent. The list is
cached in this repo for a day. When the registry cannot be reached, a cached
list is used if there is one, else only installed extensions count, and the
run's log says so.

**What counts.**

| Kind | A repeat of |
| ---- | ----------- |
| `prompt-repeat` | The same prompt in interactive sessions, normalised: lower case, with URLs, paths, ids, issue refs and numbers as placeholders, its first 100 characters. An occurrence is the prompt and the turns that answer it. |
| `headless-job` | The same, in headless sessions (`claude -p`, `codex exec`), ranked in their own list. |
| `call-sequence` | Two to five consecutive, distinct calls: a shell program and its subcommand, a skill or an MCP tool. Reads, searches, edits, read-only programs, help lookups (`help`, `--help`) and inline scripts make no step; `swamp model` counts as `swamp behavior`. The same steps in another order are the same chore and one candidate. |
| `covered-cli` | A program run directly that an installed or registry extension covers by name. |

Short go-aheads ("yes", "approve and go") and numbered answers to the
agent's questions continue the turn before them; they never start a chore.
Built-in commands (`/clear`), messages between agents, interruptions and
continuation summaries are left out.

A call's cost is its share of its turn's tokens, since tokens are counted
per turn, not per call. A candidate needs at least 3 sessions. The score is
occurrences × the median weighted tokens per occurrence (input, output and
cache writes, plus a tenth of cache reads) × (1 + failure rate) × log2(1 +
sessions). A sequence made only of swamp's own commands and skills is how you
already work through swamp, not a chore outside it, so its score is weighted
by 0.1. Interactive and headless candidates are ranked apart and
interleaved, two interactive to one headless, up to 100. Fewer than 3
candidates is a thin set: it is still written, and the log says so. The log
names counts only, never excerpt text. It also ends `on disk back to
YYYY-MM-DD`: the earliest last activity of any session in scope, whatever
`since` was, so a thin set can be widened to everything on disk.

| Argument | Default | Meaning |
| -------- | ------- | ------- |
| `since` | none: all history | Sessions active on or after this date or ISO 8601 time. Left out, every session on disk is read, and the window starts at the oldest one. |
| `all` | `false` | Every session on the machine, with or without a repo. |
| `repos`, `exclude`, `worktreeGlobs`, `projectsDir`, `codexDir` | as for `import` | The same scope, so one scope serves both methods. An `exclude` path also leaves out sessions with no repo below it. |

## Probe

The import and the assessment read Claude Code and Codex only. For any other
agent, the `probe` method describes where and how it keeps its history,
never what it says, so you can send that description to the swamp team and
support can be added (see [Agent support](#agent-support)).

```bash
swamp behavior run sessions probe                          # built-in roots
swamp behavior run sessions probe --input root=~/elsewhere # any other root
```

For each root it finds, it writes one `agent-sessions-probe-<agent>` data
item and `agent-sessions-probe-<agent>.md` in the workspace root, holding:

- **Layout.** File counts, extensions and size, the date range, and each
  file's path as a pattern: ids, dates and timestamps replaced
  (`<cwd>/<timestamp>_<uuid>.jsonl`), a folder named for a working
  directory as `<cwd>`, and every other name as `<name>` unless it repeats
  under 3 or more different folders (`<uuid>/chats/…`). Deep paths collapse
  their folders (`~/<12 dirs>/<file>.java`).
- **Format.** JSONL, JSON, SQLite (tables, columns and declared types),
  Markdown, text or binary, read from each file's content. For records,
  every key path with its types, how often it appears and in how many
  sessions; strings as shape (timestamp, uuid, path, URL, free text …) and
  length bucket; numbers as a range.
- **Kept tokens.** A short token with no spaces (an event type, a role, a
  model name) is kept verbatim only where it repeats as structure: at the
  same key path in 3 or more sessions (5 rows when a SQLite table has no
  session column), on a path with at most 20 distinct values. A token that
  names the user or host, or that appears as a folder in any path, is never
  kept. A key is kept when it is identifier-shaped and repeats in 3 or more
  sessions; an object with many keys is a map, shown as `*`. Versions are
  kept wherever a version key holds one.
- **Samples.** Up to 3 records per record type from different sessions, and
  one turn in file order. Every string goes through the extension's prose
  redaction (secrets, tokens, emails, heredoc bodies, home), then paths, URLs
  and file names become their shape, the login and host become `<user>`,
  and free text is cut to its first 60 characters with its length noted.
  Keys, numbers, timestamps and kept tokens stay whole.
- **Binary formats.** Layout and size only, saying samples need the format
  first.

The Markdown is capped at 100 KB: the turn goes first, then samples, then the
rarest key paths, then the extension list, SQLite tables and layout patterns. Before anything is
written, the probe refuses to write any string longer than a cut sample. It
never opens credentials or settings (`secrets.json`, `user_token`,
`settings.json` …), a symlink to one or out of the root (a linked folder
included), memories and rules folders, or Codeium's code index
(`.codeium/database`). Every root is checked before anything is written, and a write that
fails removes the files this run wrote. A SQLite file is read up to 8 MB of
rows; a cell over 256 KB is known only by its size.

`probe` reads only: it calls no model and sends nothing anywhere. It reads up
to 60 files per root, spread from oldest to newest, at most 8 MB of each.
A Markdown file already in the workspace may hold your edits, so it is never
replaced unless you pass `replace=true`.

Review the file before sharing it: the `agent-sessions` skill goes through it
with you. Then share it privately and directly with the swamp team; don't
attach it to a Lab issue or post it in a public thread, since issues are
public, and don't commit it.

| Argument | Default | Meaning |
| -------- | ------- | ------- |
| `root` | the built-in roots | Probe this folder, or one database file, instead. |
| `replace` | `false` | Overwrite `agent-sessions-probe-<agent>.md` files already in the workspace. |

## Agent support

Read today: Claude Code (`~/.claude/projects`) and Codex
(`~/.codex/sessions`). For four more agents, this is where they keep history
and in what format, as of November 2026. These are the probe's built-in
roots.

| Agent | Where | Format | How sure |
| ----- | ----- | ------ | -------- |
| pi | `~/.pi/agent/sessions/--<cwd>--/<timestamp>_<uuid>.jsonl` on every OS; `PI_CODING_AGENT_SESSION_DIR`, or `PI_CODING_AGENT_DIR/sessions`, moves it | JSONL. The first line is a header (`type: "session"`, `version`, `id`, `cwd`); every other line has `type`, `id`, `parentId` and `timestamp`, so entries form a tree. `message` entries carry a role (user, assistant, toolResult …) and, for replies, provider, model and usage. The agent's own version is not recorded, only the format's. | Confirmed from source |
| Amp | `$XDG_DATA_HOME/amp`, else `~/.local/share/amp` (also on macOS and Windows); threads in `threads/T-<uuid>.json` | One JSON document per thread: `v`, `id`, `created`, `title`, `messages[]` (role, content blocks of text, thinking, tool_use and tool_result, usage) and `env.initial.platform.clientVersion`. Threads live on Amp's servers; the local copy may be a partial cache, and `amp threads export` writes a thread whole. | Data folder from the CLI binary; threads from community readers |
| Windsurf (now Devin Desktop) | `~/.codeium/windsurf/cascade/<uuid>.pb` (Windows: `%USERPROFILE%\.codeium\windsurf\cascade`) | Encrypted protobuf, one file per conversation, capped and pruned: unreadable without the key. With a transcript hook set up, `~/.windsurf/transcripts/<id>.jsonl` holds readable JSONL steps (at most 100 files). Devin Desktop keeps local sessions in SQLite at `~/.local/share/devin/cli/sessions.db` (or `DEVIN_SESSIONS_DIR`). | Encryption: high (the language server and Amp's importer agree). Transcripts: Devin's hook docs. Devin database: path only, schema unknown |
| Codeium (IDE plugins) | No history folder of its own known: the plugins run Windsurf's language server, whose Cascade store is the one above. `~/.codeium/database` is the code index, not history | — | Inferred from the language server; low |

Not history, and never probed: Amp's `secrets.json`, `session.json` and
`history.jsonl` (typed prompts; no agent's `history.jsonl` is opened),
`~/.codeium/user_token`, Windsurf's `memories/` and rules, and MCP
configuration (`mcp_config.json`, `mcp.json`).

Sources:

- pi: [pi-mono](https://github.com/badlogic/pi-mono)
  `packages/coding-agent` (`src/config.ts`, `src/core/session-manager.ts`,
  `docs/session-format.md`), commit c1d4b0ac.
- Amp: strings of the `@ampcode/cli` binary; the
  [sidecar Amp adapter](https://pkg.go.dev/github.com/marcus/sidecar/internal/adapter/amp)
  and [lore-cli's Amp watcher](https://docs.rs/crate/lore-cli/latest/source/src/capture/watchers/amp.rs).
- Windsurf and Codeium: strings of the
  [Codeium language server](https://github.com/Exafunction/codeium/releases)
  1.48.2 and the [Codeium extension](https://open-vsx.org/extension/Codeium/codeium);
  [Devin Desktop's hook docs](https://docs.devin.ai/de/desktop/cascade/hooks).

## Swampify

Ask your agent "what should I automate?" (or "swampify my sessions") in a
swamp repo that has this extension. The `swampify` skill:

1. says what is read and stored, and asks for the window (30 days
   suggested; 180, 365 days or all history work too) and the scope (every
   session, minus any you name). A `swamp start` kick-off brief carries both:
   `Window: last N days` or `Window: all history`, which runs `assess` with
   no `since`;
2. runs `import` and `assess`;
3. asks which harness (Claude Code or Codex) and which model read example
   sessions, says how many (at most 3 for each of the top 10 candidates), and
   runs the `@swamp/agent-sessions/swampify-understand` workflow;
4. offers three to five chores with their measured cost, and records your
   pick;
5. hands the pick to the getting-started flow (a behavior) or the workflow
   guide (a workflow), which builds it, validates it and runs it once, asks
   you whether the output is right, and records what was built only after you
   say it is;
6. runs `compare` and shows raw against swamp, as ranges, with the build cost
   and the break-even;
7. asks whether to wire it into your agents and where the chore happens. On a
   yes it makes the targets inputs (repos, accounts, clusters) instead of the
   first run's scratch values, runs it once from one of your repos with
   `--repo-dir`, and offers a short rule with the exact command for your
   `CLAUDE.md` (Claude Code) or `AGENTS.md` (Codex), global or per repo. It
   reads each file first and writes only the files you name, only on a yes;
8. offers the next option. On a later visit, when the chore is still done by
   hand more often than through swamp since the build, it revisits the wiring
   first.

`swamp start` reaches the skill too, and then the pick happens on the Swampify
page. Its "Start from your past sessions" kick-off brief carries the window and
scope, so the skill skips its two questions; it stops once the offer is
written, names the options and sends you to the page to review and pick (it
picks in the terminal only if you ask). The page's Swampify! button hands a
build brief to a fresh agent session, so each build's cost is measured alone:
the skill follows the brief's steps from the pick, shows the comparison, asks
the one wiring question and sends you back to the page for the next pick
instead of offering it. A brief
may carry the page's address (`- Swampify page: <url>`); without one the skill
says to open swamp start, or `swamp dashboard`, then Swampify. Asked directly, the skill
keeps the whole flow in the terminal and mentions the page once. The skill tells them
apart by fixed lines core writes (the kick-off marker
`<!-- swampify kick-off v1 -->`, or the brief's `pick --input optionId=`
command), never by wording. A start brief with neither belongs to
getting-started.

**The reading.** The workflow runs one reader per candidate, one after another,
through `@swamp/agent-runner` (a dependency of this extension) on the CLI and
model you chose, signed in with your own login. A reader is read-only and
leaves no session file behind. A claude reader may only use Read, Grep and
Glob, with the transcript folders as its extra directories; a codex reader
runs in codex's read-only sandbox, which can read any file you can. Each
answers with a short structured verdict in its own words,
never transcript text. The first run downloads that CLI version into the
repo's `.swamp/` once.

**The offer.** Three methods write one `swampify-offer` item, core's Swampify
offer contract:

| Method | What it records |
| ------ | --------------- |
| `offer` | One to five options (name, why, what it becomes, an optional registry type and outline, the candidate ids it stands for) and the candidates set aside with a reason. It refuses candidate ids the stored candidate set does not hold. |
| `pick` | The option you picked (`optionId`), or `decline=true`. |
| `built` | The behavior or workflow the pick became (`kind`, `name`). |

The offer stores what your agent wrote about the candidates, bounded, never
transcript text, plus which harness and model read them and how many
sessions.

**The comparison.** `compare` writes `swampify-comparison-<option id>`, core's
comparison v3, for a built option. It reads records only, calls no model and
re-reads no transcripts:

| Figure | Where it comes from |
| ------ | ------------------- |
| Build cost | The session record holding the `built` call, from the `pick` call to the `built` call: each turn's share of the calls in between (a turn's tokens over its calls), the subagents they started, and the time between. Later sessions that fixed the target (edited its definition, re-created it, or ran `built` again) are added, and the comparison says how many sessions the build took. |
| History | Past occurrences of the option's candidates, summed; one lying inside another's turns counts once. Per occurrence, two ranges: `chore` (its own calls' share of their turns) up to `wholeTurns` (the whole turns that held it). Occurrences with no calls are counted and reported, not ranged as zero. |
| Swamp runs | The target's first finished run, and its latest successful run when that is another, from swamp's own run records: wall-clock, outcome and the model tokens of its `@swamp/agent-runner` steps, nested workflows included; a step whose usage was not recorded is reported, not read as zero. |
| Forward | Since the build: occurrences still done by hand (from the newest `assess`) and agent calls that ran the target (from session records). |
| Break-even | Build cost over the saving per occurrence against the latest run (else the first), in weighted tokens, rounded up: `low` against whole turns, `high` against the chore, `null` when it never pays back. |

```bash
swamp behavior run swampify compare
swamp behavior run swampify compare --input optionId=0123456789abcdef
```

When no session record holds the build yet (`compare` run in the same session
as `built`), it first imports the sessions changed since the pick, in the
candidate set's scope, from the transcript roots and worktree globs
`projectsDir`, `codexDir` and `worktreeGlobs` name (pass the same ones `import`
takes, else the defaults). It refuses,
writing no comparison, when even then no
record holds the build (`built` ran outside an agent session) or the target has
not finished a run. An import that fails partway still counts what it wrote:
if that holds the build, the comparison goes on with a warning naming the
failure. A candidate set it cannot read is a refusal saying to run `assess`
again. The first comparison
fixes the build, history and swamp run; later runs refresh only the forward
figures, so run `import`, `assess` and `compare` again now and then. A dollar
estimate appears only with a price table (`prices`, US dollars per million
tokens of each kind), and is labelled an estimate.

`assess` keeps the per-occurrence figures this needs in one more item,
`swampify-occurrences`: for each candidate in the set, and for the offer's
options' candidates even below the set's threshold, each occurrence's time,
session id, turn span and both costs. Numbers and ids only, never text;
swamp core does not read it. Up to 200 occurrences are kept per candidate,
newest first, with the true count.

## What it imports

The `import` method reads Claude Code's own transcripts and Codex's rollouts
on this machine, so nothing needs installing or hooking up. It writes one
`session` data item per session and one per subagent, named
`agent-session-claude-code_<id>` or `agent-session-codex_<id>`. Each record
holds:

- the session's turns, with tokens per turn (input, output, cache read, cache
  write), counted once per model reply;
- every tool call: tool, canonical kind, start, end, success, exit code where
  a failed shell call states one, and its target text. A call that never got
  a result (interrupted, or still running) is not counted as a success;
- whether a person steered it (`interactive`) or automation did (`headless`,
  for example `claude -p` or `codex exec`).

Every call is labelled, and each record carries findings (below).

### Codex

Codex (0.165 and later) writes one rollout per session under
`CODEX_HOME/sessions/YYYY/MM/DD/`, `~/.codex/sessions` by default. Its model
runs shell through `exec`, a tool whose input is a script that calls
`exec_command`, `apply_patch` and others, so the record holds what the
script did rather than the script:

- each command it ran is a shell call (`exec_command`), with its exit code
  when it failed; a command killed after its turn was interrupted is a
  failed call in that turn;
- each file an `apply_patch` touched is a call of its own (`apply_patch`), a
  new file a write and any other an edit, so a patch over a definition and a
  source file gives one bypass and one neutral call;
- `exec`, and the `wait` that resumes it, are not calls;
- the collaboration tools are calls with no target: `spawn_agent` a
  subagent call, `followup_task`, `send_message`, `wait_agent` and the rest
  other calls.

Only commands Codex ran are imported: one it declined to run leaves nothing
to read. A turn runs from the prompt to its end or interruption. Tokens are
counted once per model response; Codex counts cached tokens inside its input
tokens, so the record's `input` is the uncached part, as it is for Claude
Code, and `output` includes reasoning tokens.

## Labels

Each call is labelled `swamp` (it used swamp), `bypass` (it did a job swamp
could have done, around it) or `neutral` (neither), with a category and the
rule that decided it. Rules only, no model. They read the call's raw input,
heredoc bodies included, before redaction; the first that matches wins. A
category or rule keeps only a program's plain file name and swamp's
subcommand words, never a path, a flag's value or an assignment:

| Rule | Label | Category |
| ---- | ----- | -------- |
| A shell write (`cat >`, `sed -i`, `tee`, a redirect, a script writing a file) to a swamp-managed path: `models/`, `workflows/`, `vaults/`, `grants/`, `.swamp.yaml` (not an extension's own `extensions/models/`). Wins over a swamp call in the same command | bypass | hand-edited definition |
| Any shell segment whose program is `swamp` | swamp | `swamp <command>` |
| Any other shell write | neutral | user code (shell write) |
| Reading `.swamp/data`, `.swamp/outputs` or `.swamp/logs` directly | bypass | read swamp state directly |
| Running a program an installed extension covers; read-only git subcommands (`status`, `log`, `diff`, `show`, …) are not | bypass | `git — covered by @swamp/git` |
| Reading `.swamp/pulled-extensions` with read-only programs | neutral | read extension source |
| Any other program that is not read-only | bypass | `other CLI: <program>` |
| Read-only programs (`ls`, `cat`, `grep`, `jq`, …) and other git | neutral | read-only shell, git |
| An edit or write to a swamp-managed path, or under `.swamp/` | bypass | hand-edited definition |
| An edit or write under `extensions/`, or elsewhere | neutral | extension authoring, user code |
| A Read of `.swamp/data`; of `.swamp/pulled-extensions` | bypass; neutral | read swamp state directly; read extension source |
| Skills, searches, web, MCP, subagents and other tools | neutral | the tool |

**Coverage** comes from the extensions installed in the session's repo, read
from the lockfile swamp writes when it pulls one: `upstream_extensions.json`
in the repo's models directory, `extensions/models` unless `.swamp.yaml`
sets `modelsDir`. A worktree with no lockfile of its own reads its main
checkout's, since the lockfile is not committed by default. No manifest
says which program an extension wraps, so the extension's name stands in:
its name after the scope, without a `-runner` or `-cli` suffix.
`@swamp/git` covers `git`, `@swamp/deno-runner` covers `deno`.

## Findings

Each record gets findings from its own calls, so a subagent's findings are
about that subagent and its calls are never counted in its parent's. Each
names where to tune: a skill, a rule or swamp.

| Finding | Severity |
| ------- | -------- |
| The same definition hand-edited 3 or more times, with the calls that failed between the first and last edit | high when any failed between, else medium |
| Failed calls less than 3 minutes apart | medium for 2, high for 3 or more |
| Running a program an installed extension covers, one finding per program | medium |
| 3 or more reads of pulled extension source (a docs or skill gap) | medium |

### Never stored

In session records: prompts, replies, reasoning, tool output, file contents, a subagent's brief
and description, search queries or patterns, Codex's `exec` scripts and the
messages its agents send each other, and the OpenAI account ids its rollouts
carry. A call keeps only its target,
from an allowlist per tool: the shell command, the file path, the skill name,
the fetched URL, or a search's path. Any other tool keeps no text.

The target is redacted before it is written, and a skill, tool or program name
before it goes into a call's category or rule:

| Rule | Example |
| ---- | ------- |
| Paths in the session's repo become relative to its root (the worktree's top directory) | `/home/a/repo/models/x.yaml` → `models/x.yaml` |
| Home becomes `~` | `/home/a/notes` → `~/notes` |
| The harness's scratch folders and both harnesses' transcript roots are masked | `$SCRATCH`, `$HARNESS_LOGS/…` |
| Git SHAs (40 hex in a git command, after `@`/`#`, in a `/commit/` URL) and `sha256:` digests are shortened; any other 40-hex, 64-hex or longer hex value is redacted | first 10 characters |
| `token=`, `secret=`, `password=`, `passphrase=`, `pass=`, `credentials=`, `cred=`, `auth=`, `key=`, `sig=`, `signature=` and upper-case `PAT=` values, quoted or not (`DB_PASSWORD="two words"`, a signed URL's `X-Goog-Signature=`), and a quoted value with spaces around the equals sign (`apiKey = 'x'`) | `token=‹redacted›` |
| Authorization headers and bearer tokens | `Authorization: Bearer ‹redacted›` |
| Secret flags, quoted or not, and flags ending in a secret's name (`--client-secret x`, `--db-password 'x'`) | `--password ‹redacted›` |
| Headers named for a secret (`X-Api-Key: x`, `PRIVATE-TOKEN: x`, `X-Auth: x`), and cookies (`Cookie: a=1; b=2`, `curl -b x`) | `X-Api-Key: ‹redacted›` |
| Secret-named fields in a JSON body, plain or with escaped quotes (`{"password":"x"}`) | `{"password":"‹redacted›"}` |
| `-u` credentials (for `curl`, a bare token too), passwords in URLs, `-p` passwords for mysql, `docker login` and `sshpass`, `redis-cli -a`, here-strings (`<<< x`) | `curl -u ‹redacted›` |
| What `echo` or `printf` pipes into `sudo -S`, `chpasswd`, `passwd --stdin`, `--password-stdin` or `--with-token` | `echo ‹redacted› \| sudo -S ls` |
| One-time codes in URLs: `code=` and `otp=`, and `t=` on a reset, verify, confirm, invite, activate or sign-in path | `https://x/reset?t=‹redacted›` |
| Slack and Discord webhook URLs | `https://hooks.slack.com/services/‹redacted›` |
| Positional secrets: `configure set <secret-name> x`, `config set …:_authToken x`, `gh secret set NAME --body x`, `htpasswd -b file user x`, every `k=v` of `vault kv put` / `vault write` | `aws configure set aws_secret_access_key ‹redacted›` |
| Known token shapes: GitHub (`ghp_`, `github_pat_`), Anthropic and OpenAI (`sk-ant-`, `sk-`), Slack (`xox?-`), AWS (`AKIA`, `ASIA`), GitLab (`glpat-`), Stripe (`sk_live_`, `rk_live_`, `sk_test_`), Google (`AIza`, `ya29.`), Hugging Face (`hf_`), npm (`npm_`), PyPI (`pypi-`), Shopify (`shpat_`), Docker (`dckr_pat_`), SendGrid (`SG.`), and JWTs | `‹redacted›` |
| Inline PEM private keys | `‹redacted›` |
| Emails in any script, including domains that start with a digit (`bob@3m.com`), non-ASCII addresses, punctuation inside the name (`mary.o'neil@`), quoted names (`"jane doe"@`), and an at sign written escaped, encoded or fullwidth (`\@`, `%40`, `%2540`, `&#64;`, `\u0040`, `＠`); logins at an IP address in the same shapes (`user@` and an IPv4 address, or a bracketed IP literal) | `‹email›` |
| Heredoc bodies, empty or left unterminated too | `<<EOF … EOF` |
| Quoted free text in a shell command: `git commit`/`git tag` `-m` and `--message`; `gh` `--body`, `--title` and `--notes`; `python -c`, `node -e`/`--eval`/`-p`, `deno eval`, `ruby -e`, `perl -e`; every quoted argument of `echo` and `printf`. A quote left open drops the rest of the command. The commands of `sh -c` are kept | `git commit -m ‹text, 27 chars›` |

A versioned specifier such as `zod@4.6.7` or `jsr:@std/path@1.1.4` is not an
email, and is kept: an address's domain must end in letters. A version that
does end in letters, such as `foo@1.0.0-rc.alpha`, is masked. A login at a
host name with no domain (`deploy@prod-db`) is not an email, and is kept.

### What a call's text can still contain

Redaction masks the shapes above; it does not understand every command. A
call's text can still hold:

- the rest of a command line: program names, flags, paths outside home,
  unquoted words, and secrets in a shape the rules above don't know;
- an MCP tool's name, which names its server (`mcp__acme-db__query`);
- a fetched URL with its path and any query parameter not named like a
  secret;
- for Codex, a subagent's task path (`/root/git/models`), which the model
  chose and can describe the task.

Read a few records before sharing a repo's data more widely.

Text over 1000 characters is cut and the call is marked `truncated`.
Redaction reads at most the first 4000 characters of a target (heredocs are
stripped from the first 16000), so a call holding a huge inline blob cannot
slow the import down. A short word the cut splits is dropped, so no partial
token is kept.

A session longer than the record allows (2,000 calls in one turn, 20,000 in
a session, 5,000 turns) keeps what fits; the import warns how many calls it
left out.

### Subagents

Each subagent, nested ones included, is its own record at full detail. It
names its parent session and its subagent type, and copies the parent's
`interactive` or `headless`. The call that started it points at it through
`subagentSessionId`.

A Codex subagent has a rollout of its own, which names the thread that
spawned it; its record's id is its thread id and its `agentId` its task path
(`/root/git/models`). Its rollout starts with a copy of its parent's
history, which is skipped, so only the subagent's own calls are in it.

## Which sessions

Each session's repo is found from the working directory its transcript
records (for Codex, the one the session started in; a later `cd` is not
followed), and Codex's subagents go with the session that spawned them:

1. **The directory exists.** Git names its top directory and its main
   repo, so a worktree counts as the repo it was made from. The repo is
   known by its `origin` remote, normalized (`git@example.com:acme/demo.git`
   and `https://example.com/acme/demo` are both `example.com/acme/demo`;
   credentials in a URL are dropped), so two clones of one remote are one
   repo. A repo with no remote is known by its main checkout's path, home as
   `~`; outside home that is an absolute path.
2. **The directory is gone** (a removed worktree). It counts when it matches
   one of `worktreeGlobs` for a repo already found and the session ran on one
   of that repo's branches. `worktreeGlobs` is empty by default: name where
   your worktrees live, such as `~/worktrees/*/<repo>`, where `<repo>` is a
   repo's directory name. Two repos can share a
   directory name, so the branch is what tells them apart; `main` and
   `master` prove nothing and never count, and a branch two such repos both
   have leaves the session unplaced (repos the import has seen sessions of
   count, including ones it skipped reading).
3. **Otherwise** (not a git folder, a repo that is gone) the session is
   skipped, and the import reports how many were.

Git runs once per distinct directory. By default the import takes the
sessions of the repo it runs in: the repo, a directory below it (one since
deleted too), or any of its worktrees. Without git on PATH it takes the
sessions at or below the repo's path, and says so. When the swamp repo is a folder inside a larger git repo,
only sessions in that folder (in any worktree) count. A swamp repo that is
not a git repo takes the sessions at or below its path. A git repo nested in
the swamp repo is its own repo and is not taken.

- `repos` adds other repos, by path. Each is matched the same way, and its
  records land in the repo the import runs in.
- `all` takes every session on the machine whose repo can be found.
- `exclude` leaves repos out, by path or remote URL. Excluding one clone
  leaves out every clone of its remote. Excluding the repo the import runs in
  is an error.

> **What `all` does.** It puts every project's commands and paths, personal
> and client repos included, into this one repo's data, where anyone who can
> read that data can read them. Use `exclude` for repos that must stay out,
> and think twice before importing with `all` into a repo whose data is
> shared.

Each record names its repo in `repo` (also in its `summary` tag) and in a
`repo` tag, so a list can filter by repo. Two swamp repos in different
folders of one git repo share one name.

Sessions not imported are never read beyond the first lines that name their
directory and branch. The import remembers each transcript, by a hash of
its path, with its size and modification time and hashes of its repo's name
and main checkout, so the next import does not read it again, even with
different `repos`, `all` or `exclude`. No path or repo name is stored in
plain text, though the hashes are unsalted: someone holding the data can
test a guessed repo name. A repo known by its path (no remote) is not
remembered, so once it gains a remote it is read again under its new name. A
session placed by its branch, or not placed at all, is not remembered, so a
later fetch or clone can place it. A run that imports fewer repos than an
earlier one leaves the others' records and import state alone.

## Re-importing

Run `import` as often as you like. A session whose transcript and subagent
files have the same size and modification time as at the last import, by the
same importer version, with the same extensions installed in its repo, is
skipped and writes nothing. Pulling or removing an extension relabels that
repo's sessions on the next import. A changed one is
rewritten under the same name, and swamp keeps one version of it. A new
version of this extension re-imports every session, so a fix reaches records
already written. A redaction fix also reaches records import cannot rewrite
from a transcript: once per change to the redaction rules, the import applies
the current rules to every stored session record written under older ones
(each carries the version in its `redaction` tag), whether its transcript is
gone or it was imported on another machine. A record it cannot read is left
as it was, with a warning naming it. A rewritten record's earlier version
stays in this repo's data until `swamp data gc` runs, so run it after the
first import on a new version. It runs even when no transcripts are found
at all; the import then fails saying so, or, if it redacted any stored
records, warns instead. A record that changes while being redacted is left
for the next import. A host with no data queries
skips this step with a warning. A session that does not fit the record is reported once and
tried again only when its files or the extension change; one whose files
could not be read is tried again on the next import. When a subagent's
transcript is gone, or it is placed under a different parent, the record its
old id left behind is removed. A session that could not be written is tried
again next import; the others keep their place. When a session's transcript
is gone, its records stay, redacted as above, but the import stops tracking
it. A resumed Codex
session adds to its rollout, so the next import rewrites it with the new
turns.

Several machines can import into one shared datastore. Each machine keeps its
own record of what it has imported, `import-index-<key>`. The key is a hash of
swamp's install id (the `userId` in swamp's `identity.json`, or the hostname
when there is none) and the transcript folders, so the stored name holds
neither. An import tracks and prunes only its own machine's entries, and
switching between machines rewrites nothing that has not changed. The first
import under a new key (after upgrading, or after changing `projectsDir`,
`codexDir` or the install id) starts from the `import-index` that every
machine used to share, or from nothing when there is none, and leaves it as
it was. The record under the old key stays in the datastore; it is small, and
nothing removes it. Two
machines that share a copied swamp config folder, or with no install id, the
same hostname and the same folders, share one record and can still prune each
other's entries.

Claude Code deletes old transcripts after a while, so the import is the
lasting copy. Records are kept until removed.

Use one `@swamp/agent-sessions` behavior per repo: each one keeps its own
copy of every session it imports.

## Usage

```bash
swamp behavior create @swamp/agent-sessions sessions
swamp behavior run sessions import
swamp behavior run sessions import --input 'repos:json=["~/src/other"]'
swamp behavior run sessions import --input all=true \
  --input 'exclude:json=["~/src/client-repo"]'
```

| Argument | Default | Meaning |
| -------- | ------- | ------- |
| `since` | none | Only sessions whose transcript, rollout or any subagent's changed on or after this date: `2026-10-01` (local midnight) or an ISO 8601 time. A session started earlier but active since is imported. |
| `projectsDir` | `CLAUDE_CONFIG_DIR/projects`, else `~/.claude/projects` | Where Claude Code keeps transcripts. |
| `codexDir` | `CODEX_HOME/sessions`, else `~/.codex/sessions` | Where Codex keeps rollouts. The import needs only one of the two to exist. |
| `worktreeGlobs` | `[]` | Where your worktrees live, such as `~/worktrees/*/<repo>`, so sessions whose worktree was removed can still be placed. `<repo>` is a repo's directory name; a match counts only on one of that repo's branches. |
| `repos` | `[]` | Other repos whose sessions to import too, as paths (`~` and paths relative to this repo work). One that is not there or not a git repo is reported and left out. |
| `all` | `false` | Import every session whose repo can be found, every project's (see above). |
| `exclude` | `[]` | Repos to leave out, as paths or remote URLs. |

`projectsDir` and `codexDir` may hold symlinks to transcripts, rollouts or
whole folders; they are followed, and a link whose target is gone is skipped.
A symlinked Claude Code transcript has its subagents looked up next to the
link, not next to the file it points to, so link the whole project folder to
keep them. A Claude Code session found at more than one path (a hard link,
a symlink, a copied folder) is read once: from the largest copy, then the
one with its session folder beside it, so its subagents are found, then the
newest. Transcripts are read line by line, so there is no limit on a
file's size; a single line over 256 MiB is skipped as unreadable.

When you are logged in to swamp-club, each record carries your swamp-club
user id and username, taken once per import from `swamp auth whoami`.
Logged out, or with a collective API key, records carry no identity. If
`whoami` does not answer (offline, slow), a session keeps the identity its
last import recorded; one imported for the first time is written without
one and attributed by the next import that reaches `whoami`.

## Where it runs

The import and the assessment read files on the machine they run on. They
must run where the transcripts are. Under `swamp serve --remote-only` a method runs on a worker,
which has no transcripts, and the import fails with an error that names the
host and the paths it looked in. More than one machine can import into the same
datastore; see [Re-importing](#re-importing).

## Subprocesses

The import runs two programs, each with fixed arguments and no shell:

- `git`, read-only (`--version`, `rev-parse`, `config --get`,
  `for-each-ref`), once per distinct directory, to find a session's repo,
  its main checkout, its remote and its branches. It never prompts for
  credentials, takes no optional locks, and is stopped after 10 seconds.
- swamp itself, `swamp auth whoami --json --no-telemetry`, once per import,
  for the identity records carry.

## The contract copies

`extensions/models/_lib/contract/swampify.ts` is a copy of swamp's
`src/domain/agent_sessions/swampify.ts` (candidate set v2, offer v1,
comparison v3, and `swampifyBuildBrief`, which the brief tests render) and
its six generated JSON Schemas, from swamp commit 537e03d18. It differs only in its zod import specifier. `swampify_test.ts`
fails when the copy and the JSON Schemas disagree; copy all seven again when
swamp's contract changes.

`extensions/models/_lib/contract/` also holds a copy of swamp's
`src/domain/agent_sessions/session_record.ts` and its two generated JSON
Schemas, from swamp commit f40c05e37. Swamp owns the contract. When it
changes, copy all three again; `session_record_test.ts` fails when the copy
and the JSON Schemas disagree. The copy differs from swamp's in its zod
import specifier and one `swamp-quality-ignore credentials-sensitive-field`
comment above `TokenUsageSchema` (token counts, not secrets); keep both when
re-copying.
