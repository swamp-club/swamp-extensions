# @swamp/agent-runner

Run AI coding agents with structured, machine-readable output for CI
integration. Manages agent CLI binaries (download, cache, verify), resolves API
tokens from environment variables or vaults, and returns verdicts that CI
pipelines can gate on — without coupling to any specific git forge.

Provider-agnostic: each agent backend (Claude Code CLI, OpenAI Codex CLI) is a
pluggable provider with its own binary management and CLI flag translation. The
common interface is prompt in, structured result out. Adding a new provider
means implementing one interface — no changes to the runner, auth, or model
code.

It is also the agent behind parts of a
[swamp factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md):
[`checker-lens`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/checker-lens/README.md)
reviews with it, and
[`decider-method`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/decider-method/README.md#a-coding-agent-agent-runner)
can ask it questions.

## Start

On a machine where `claude` is signed in:

```bash
swamp extension pull @swamp/agent-runner
swamp behavior create @swamp/agent-runner reviewer \
  --global-arg provider=claude --global-arg version=2.1.358 \
  --global-arg auth=cli
swamp behavior run reviewer run --input prompt="Say what this folder is for."
```

The answer is the `output` of the record it prints, a `runResult`.

**Use `run` without `sandbox` only in a folder you trust.** Claude then loads
the settings of that folder and of the user, as it does when you start it there
yourself. Hooks and MCP servers in them are programs, and Claude starts them on
your machine, outside any sandbox, even when the agent may only read. With
[`sandbox=required`](#run-unattended-sandbox-and-limits) none of them load.
`review` never loads them, and Codex never does.

## Settings

| Setting        | Means                                                                                         | Without it                             |
| -------------- | --------------------------------------------------------------------------------------------- | -------------------------------------- |
| `version`      | The version of the CLI to install and use.                                                    | Refused                                |
| `provider`     | `claude` or `codex`.                                                                          | `claude`                               |
| `auth`         | `apiKey` passes an API key; `cli` uses the CLI's [own sign-in](#using-the-clis-stored-login). | `apiKey`                               |
| `apiKey`       | The key, as a vault reference.                                                                | The variable below                     |
| `apiKeyEnvVar` | The variable that holds the key.                                                              | `ANTHROPIC_API_KEY` or `CODEX_API_KEY` |
| `defaultModel` | The model, unless a call names one.                                                           | The CLI's own                          |

## Authentication

Each provider reads its API key from a standard environment variable — no
configuration needed:

| Provider | Environment Variable |
| -------- | -------------------- |
| `claude` | `ANTHROPIC_API_KEY`  |
| `codex`  | `CODEX_API_KEY`      |

Set the env var in your shell or CI secrets and the extension picks it up
automatically. Nothing to configure in global arguments.

For production deployments where you want secrets managed centrally, reference a
swamp vault instead:

```bash
swamp model create @swamp/agent-runner reviewer \
  --global-arg provider=claude \
  --global-arg version=2.1.358 \
  --global-arg 'apiKey=${{ vault.get("my-vault", "anthropic-api-key") }}'
```

If you need to use a non-standard env var name (e.g. your CI injects the key as
`MY_CLAUDE_KEY`), set `apiKeyEnvVar` in global arguments to override:

```bash
swamp model create @swamp/agent-runner reviewer \
  --global-arg provider=claude \
  --global-arg version=2.1.358 \
  --global-arg apiKeyEnvVar=MY_CLAUDE_KEY
```

### Using the CLI's stored login

By default (`auth=apiKey`) an API key is required. For interactive or
human-gated use on a machine where you have already logged in with the provider
CLI (`claude` or `codex login`), set `auth=cli` to use that stored login
instead:

```bash
swamp model create @swamp/agent-runner reviewer \
  --global-arg provider=claude \
  --global-arg version=2.1.358 \
  --global-arg auth=cli
```

Under `auth=cli` no API key is resolved and the provider's key variable
(`ANTHROPIC_API_KEY` or `CODEX_API_KEY`) is left out of the agent's environment
entirely, since any set key takes precedence over the stored login. The agent
must run as the same user that logged in. Claude reads its login from
`~/.claude` and Codex from `~/.codex`. When `CLAUDE_CONFIG_DIR` or `CODEX_HOME`
is set where swamp runs, it is passed to the agent, which then uses that
directory instead: its settings and the login stored for it. A run started from
a shell or session that sets one of them inherits it. `auth=cli` cannot be
combined with `apiKey` or `apiKeyEnvVar`. Use API keys for CI.

For Codex, `auth=cli` is also how a custom model provider authenticates with its
own token command; see [Custom model provider](#custom-model-provider).

## Usage

### Create a Model Instance

```bash
swamp model create @swamp/agent-runner reviewer \
  --global-arg provider=claude \
  --global-arg version=2.1.358 \
  --global-arg defaultModel=claude-sonnet-4-6
```

For Codex:

```bash
swamp model create @swamp/agent-runner codex-reviewer \
  --global-arg provider=codex \
  --global-arg version=0.146.0
```

### Run a Code Review

Write a review prompt (e.g. `prompts/review.md`):

```markdown
You are a code reviewer. Review the changed files for:

1. Security vulnerabilities
2. Logic errors and off-by-one bugs
3. Missing error handling
4. Use of `any` type

Categorize findings as critical, high, medium, or low severity.
```

Run the review:

```bash
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/auth.ts","src/config.ts"]' \
  --json
```

With provider-specific tool permissions:

```bash
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/auth.ts"]' \
  --input model=claude-opus-4-6 \
  --input 'providerConfig:json={
    "claude": {
      "allowedTools": ["Read", "Grep", "Bash(git diff:*)", "Bash(git log:*)"],
      "disallowedTools": ["Write", "Edit"]
    }
  }' \
  --json
```

#### What a review runs in

What you review may have been written by somebody you do not know, so `review`
runs the agent only in its CLI's sandbox. It refuses, and saves no result, on a
machine where the sandbox does not work:

- **Claude** needs Claude Code 2.1.223 or later. An `allowedTools` that names an
  editing tool is refused.
- **On Linux,** Claude needs `bubblewrap` and `socat`, and Codex needs the
  kernel to allow user namespaces.
- **On Windows** there is no such sandbox, so `review` is refused there unless
  you pass `sandbox=none`, described below.

The agent loads no settings of the user or the project: no hooks, MCP servers,
skills or `apiKeyHelper`. Do not count on a `CLAUDE.md` either, and put what the
reviewer has to know in the prompt file. To sign in, use `auth=cli`, or an API
key as in [Authentication](#authentication).

**What the reviewer can read:** what the user it runs as can, and not only the
files under review. Those can hold text meant to steer it, so for changes from
people you do not know, add [`reads=workingDir`](#keep-an-agent-to-its-folder).
It is not the default, since it takes the agent's shell away and needs newer
CLIs, and that would stop reviews that work today.

Many containers lack what the sandbox needs. Install it if you can. If you
cannot, pass `sandbox=none`:

```bash
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/auth.ts"]' \
  --input sandbox=none \
  --json
```

**With `none` the container is the only wall.** The agent can change and run
anything in the container. Review a throwaway checkout, never the one your
pipeline goes on to build or deploy. The agent can also reach the container's
network and secrets, so never use `none` on your own machine.

- **With Codex, `readOnly` is not enforced,** and the result says so:
  `readOnly: "not enforced"`.
- **With Claude,** `readOnly` still turns off its editing tools, but a command
  that you allow in `allowedTools` can do anything.

The settings of the user and the project are left out all the same. The result
says `sandboxed: false`, and `sandboxed: true` after any other review.

With Codex, a `pass` does not count when every command the agent ran has failed,
since it then could not look at the files. The result is a `fail` with one
critical finding that says so. Claude does not report failed commands, so there
is no such check for it.

### Override the Model Per-Invocation

The model is a variable — override it on any call without changing the instance
configuration:

```bash
# Fast review with Haiku
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/main.ts"]' \
  --input model=claude-haiku-4-5 \
  --json

# Deep review with Opus
swamp model method run reviewer review \
  --input promptFile=prompts/adversarial.md \
  --input 'files:json=["src/main.ts"]' \
  --input model=claude-opus-4-6 \
  --json
```

### Set the Effort Per-Invocation

`run` and `review` also take an `effort` argument next to `model`: one of `low`,
`medium`, `high`, `xhigh` or `max`. It is a top-level argument rather than
provider config, so it carries over when a caller switches provider:

| Provider | Passed as                           |
| -------- | ----------------------------------- |
| `claude` | `--effort <level>`                  |
| `codex`  | `-c model_reasoning_effort=<level>` |

```bash
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/main.ts"]' \
  --input model=claude-haiku-4-5 \
  --input effort=low \
  --json
```

When `effort` is omitted, no flag is sent and the CLI's own default applies.
When it is set, the result records it as an `effort` field and an `effort` tag.
Whether a level is accepted depends on the model, and the CLI reports a level
the model doesn't support. A pinned `version` older than the CLI's effort
support fails when `effort` is set.

### Run an Arbitrary Prompt

```bash
swamp model method run reviewer run \
  --input prompt="Explain the authentication flow in this codebase" \
  --json
```

### Run in Another Directory

`run` and `review` take an optional `workingDir`: the directory the agent runs
in, such as a per-work-item git worktree. `additionalDirs` gives the agent
access to more directories (`--add-dir`). A relative path in either is resolved
against the swamp repo, and each must exist or the method fails before anything
is downloaded or run.

```bash
swamp model method run reviewer run \
  --input prompt="Implement the plan in PLAN.md" \
  --input workingDir=worktrees/item-42 \
  --input readOnly=false \
  --input 'additionalDirs:json=["/shared/specs"]' \
  --json
```

The agent CLI is still cached in the swamp repo (see
[Binary Management](#binary-management)), so the working directory is never left
with a `.swamp/` directory, and the CLI is downloaded once rather than once per
worktree. For `review`, `promptFile` is read from the swamp repo, while the
agent reads the `files` relative to `workingDir`. Without `workingDir`, the
agent runs in the swamp repo as before.

### Resume a Session

With the claude provider, `run` takes an optional `resumeSessionId` to continue
an earlier session (`--resume`) instead of starting from a fresh context, for
example after a run stopped on a usage limit. Pass the `sessionId` from that
run's `runResult`:

```bash
swamp model method run reviewer run \
  --input prompt="Continue where you left off" \
  --input resumeSessionId=ddd38c40-9c35-4615-9e54-ed2616359d50 \
  --input workingDir=worktrees/item-42 \
  --json
```

claude finds a session by the directory it ran in, so resume with the same
`workingDir` as the original run; `runResult` records it as `workingDir`. The
codex provider can't resume (it runs with `--ephemeral` and saves no session),
so `resumeSessionId` with codex fails before anything runs.

### Structured Answers and Leaving No Session

`run` takes an optional `outputSchema`, a JSON Schema the agent's final answer
must match. claude gets it as `--json-schema` and codex as `--output-schema`
(through a temporary file removed after the run), and `runResult.output` is then
the answer as JSON text. `persistSession: false` adds claude's
`--no-session-persistence`, so the run leaves no transcript in
`~/.claude/projects` (or `projects` under `CLAUDE_CONFIG_DIR` when that is set,
which is also where `resumeSessionId` finds a session); codex already runs with
`--ephemeral`, so it keeps none either way.

```bash
swamp model method run reader run \
  --input prompt="Read the session and answer" \
  --input-file reading.yaml   # outputSchema: {...}, persistSession: false
```

### Run Unattended: Sandbox and Limits

An agent that changes files with nobody watching needs a sandbox and a limit.
`run` takes three optional arguments for that:

```bash
swamp model method run coder run \
  --input prompt="Implement the plan in PLAN.md" \
  --input workingDir=/srv/work/item-42 \
  --input readOnly=false \
  --input sandbox=required \
  --input maxCostUsd:json=5 \
  --input timeLimitMinutes:json=30 \
  --json
```

| Argument           | claude                                      | codex                             |
| ------------------ | ------------------------------------------- | --------------------------------- |
| `sandbox=required` | Its sandbox, which it must be able to start | Its sandbox, checked before a run |
| `maxCostUsd`       | `--max-budget-usd`                          | Refused: codex has no such limit  |
| `timeLimitMinutes` | Yes                                         | Yes                               |

**`sandbox=required`** refuses the run, and saves no result, when the sandbox
does not work on this machine. In it the agent can write only in `workingDir`,
`additionalDirs` and temporary folders, or in none of those folders with
`readOnly`. Git's own folder is closed as well, so the agent cannot commit, move
a branch or plant a hook. In a linked worktree that includes the repository's
shared git folder. Commands have no network access.

- claude needs Claude Code 2.1.223 or later. It runs without the settings and
  MCP servers of the user and the project, and `allowedTools` cannot name its
  editing tools, since such a rule would let them write anywhere. The aliases of
  the user's shell do not reach its commands, but functions from the shell
  startup file do: Claude Code gives it both, and its own `rg`, `grep` and
  `find` are functions.
- For codex a harmless command runs in the sandbox first, without a model. It
  must not be able to write outside the folder or to git's folder.
  `danger-full-access` is refused.
- On Linux claude needs `bubblewrap` and `socat`, and codex needs the kernel to
  allow user namespaces, which many containers do not. Windows is not supported.

**A run that reached a limit** is saved with `stoppedBy`, `cost` or `time`, and
a tag of the same name. It is never a `capacityStop`. claude checks its cost
between calls, so a run can pass `maxCostUsd` by a little. After a time limit
the result usually has no `usage`, since the CLIs report it at the end; that
cost is unknown, not zero. The time does not include downloading the CLI.

What it does not do:

- **It does not limit reading.** An agent can read what its user can, unless you
  [keep it to its folder](#keep-an-agent-to-its-folder).
- **It does not protect a repository inside the workspace.** The git folders
  that are closed are those `workingDir` and `additionalDirs` belong to, not
  that of another repository in a subfolder.
- **Temporary folders stay writable.** Do not put a workspace in one: another
  agent's run could write to it.

### Keep an Agent to its Folder

An agent that reads text from somebody else can be talked into repeating what
else it can read, such as a key under the user's home folder. `reads=workingDir`
keeps it from reading anything outside `workingDir`. `run` and `review` both
take it:

```bash
swamp model method run reviewer review \
  --input promptFile=prompts/review.md \
  --input 'files:json=["src/auth.ts"]' \
  --input workingDir=/srv/work/item-42 \
  --input reads=workingDir \
  --json
```

The result then says `reads: workingDir`. Without the argument nothing changes.

- **Claude** must be 2.1.316 or later. It gets `Read`, `Glob` and `Grep`, and no
  shell or other tool, so it cannot run `git diff`: put the diff in the prompt,
  or in `diff`.
- **Codex** must be 0.156.0 or later. It keeps its shell, which can then read
  only this folder, the CLI's own and what every program needs, such as `/usr`
  and `/etc`. The apps connected to its account, the web and other agents are
  off, and it reads no `AGENTS.md` of the project. Before each run a harmless
  command shows that it cannot read or write outside.
- **Each version is tried once** on a machine before its first run: the CLI is
  started with marked files outside its folder, and is refused if it reads one.
  That takes about a second. No model is called, and it costs nothing.
- **It is refused** without `sandbox=required` or with `readOnly=false`, and
  together with `additionalDirs`, Claude's `allowedTools`, Codex's `sandbox` or
  an `approvalPolicy` other than `never`. So is a key in `providerConfig` that
  nothing reads.
- **What is in the folder can still be read and repeated.** Choose one without
  secrets. Without `workingDir` it is the swamp repository, with its `.swamp`.

### When the Parent Ends, so Does the Agent

On macOS and Linux an agent ends, with everything it started, when the process
that runs it does: after Ctrl-C, and also when the command, `swamp serve` or a
remote worker is killed. A small shell script around the agent sees to that, for
every `run` and `review`. With `sandbox=required` or `timeLimitMinutes`, what
the agent left running is ended when it finishes, too.

Two things can still outlive it: a process that detached itself completely from
the agent, and anything at all when that script is killed at the same moment as
its parent. A sandbox still holds for those.

### Use in CI (Forgejo / GitHub Actions)

A runner on Linux needs what the sandbox needs: see
[what a review runs in](#what-a-review-runs-in).

Set `ANTHROPIC_API_KEY` (or `CODEX_API_KEY`) as a CI secret. The extension reads
it automatically — no global argument configuration for auth.

The extension replaces manual Claude CLI invocation in CI. Instead of 80+ lines
of shell per review job:

```yaml
# Before: manual shell
- run: |
    curl -fsSL -o claude "https://downloads.claude.ai/..."
    sha256sum -c - ...
    PROMPT="$(cat .forgejo/prompts/review.md)..."
    ./claude -p "$PROMPT" --model claude-sonnet-4-6 ...
    if [ -f review-failed ]; then exit 1; fi
```

The extension handles binary management, prompt construction, and structured
output:

```yaml
# After: swamp model method
- run: |
    RESULT=$(swamp model method run reviewer review \
      --input promptFile=.forgejo/prompts/review.md \
      --input "files:json=$(git diff --name-only origin/main...HEAD | jq -R . | jq -s .)" \
      --json)

    # Post the review body as a PR comment
    echo "$RESULT" | jq -r '.body' > review-body.md

    # A usage or rate limit stopped the review: retry later
    if [ "$(echo "$RESULT" | jq -r '.capacityStop // false')" = "true" ]; then
      echo "::warning::Review stopped on a usage limit"
      exit 1
    fi

    # Gate the merge on the verdict
    VERDICT=$(echo "$RESULT" | jq -r '.verdict')
    if [ "$VERDICT" = "fail" ]; then
      echo "::error::Review failed"
      exit 1
    fi
```

## Review Output

The `review` method writes a `reviewResult` resource with this structure:

```json
{
  "verdict": "fail",
  "body": "## Code Review\n\n### Blocking Issues\n1. SQL injection in auth.ts:42",
  "findings": [
    {
      "severity": "critical",
      "file": "src/auth.ts",
      "line": 42,
      "description": "User input passed directly to SQL query",
      "example": "login('admin; DROP TABLE users--')",
      "suggestion": "Use parameterized queries"
    }
  ],
  "highestSeverity": "critical",
  "sandboxed": true
}
```

Each result is tagged with `verdict`, `highestSeverity`, `provider`, `model`,
and (when set) `effort` for querying:

```bash
# Find all failed reviews
swamp data query reviewer 'tags.verdict == "fail"'
```

When the agent CLI reports token usage, the result also carries a `usage`
object; see [Run Output](#run-output).

A review that stopped on a usage limit, rate limit or overloaded API before it
finished is recorded with `capacityStop: true` and a `capacityStop` tag, with
`verdict` `fail`, `highestSeverity` `none` and no findings, rather than as a
failed review with a critical finding. The verdict stays `fail` so an unfinished
review never passes a gate. Check `capacityStop` to retry later instead of
treating the change as broken; see [Capacity Stops](#capacity-stops).

## Run Output

The `run` method writes a `runResult` resource:

```json
{
  "output": "The authentication flow starts in src/auth.ts ...",
  "exitCode": 0,
  "sessionId": "ddd38c40-9c35-4615-9e54-ed2616359d50",
  "workingDir": "/home/me/repo",
  "usage": {
    "model": "claude-sonnet-4-6",
    "inputTokens": 12,
    "outputTokens": 840,
    "cacheReadTokens": 11693,
    "cacheWriteTokens": 12687,
    "costUsd": 0.0421,
    "numTurns": 3,
    "durationMs": 18234,
    "durationApiMs": 17010,
    "byModel": {
      "claude-sonnet-4-6": {
        "inputTokens": 12,
        "outputTokens": 840,
        "cacheReadTokens": 11693,
        "cacheWriteTokens": 12687,
        "costUsd": 0.0421
      }
    }
  }
}
```

`output` is the agent's reply text. The claude provider runs the CLI with
`--output-format json` and takes `output` from the result's `result` field,
without the trailing newline text output used to end with. The codex provider
runs `codex exec --json` and takes `output` from its final message.

`sessionId` is the session id the CLI reported: claude's `session_id`, or the
codex thread id (codex runs with `--ephemeral`, so its session is not saved). It
is on both `runResult` and `reviewResult`, and absent when the CLI reported
none.

`workingDir` is the absolute directory the agent ran in (the swamp repo unless
`workingDir` was passed). Use it to [resume a session](#resume-a-session).

`stoppedBy` (`cost` or `time`) and `sandboxed` are there only when a limit ended
the run, and when it required its sandbox. See
[Run Unattended](#run-unattended-sandbox-and-limits).

The JSON output needs Claude Code 1.0.37 or later (the oldest release the
extension can download) and Codex 0.122.0 or later (the oldest that accepts the
`--ignore-user-config` and `--ignore-rules` flags the extension already passes).

`usage` records what the CLI reported, on both `runResult` and `reviewResult`:

- `inputTokens` counts input that was not read from the cache, for both
  providers (codex's own count includes cached input; it is subtracted).
- For claude, `model` is the model that produced the most output tokens, and
  `byModel` breaks the totals down per model. Codex doesn't report which model
  it ran, so for codex `model` is the model the run asked for (the `model`
  argument or `defaultModel`) and is absent when neither was set; codex has no
  `byModel`.
- `costUsd` is claude only, and is the CLI's own estimate: codex reports no
  price, and an older claude CLI may price a newer model wrongly.
  `reasoningOutputTokens` is codex only.
- Each field is present only when the CLI reported it, so an older CLI version
  may give a partial `usage` (claude before the per-model breakdown has no
  `model` or `byModel`). When the CLI reports no usage at all, or its output
  can't be read, `usage` is absent and `output` is the CLI's raw output; the run
  never fails because of it.

The `agent.run` tracing span carries the session id as
`agent_runner.session_id`, and every `usage` field except `byModel` as
`agent_runner.usage.<field>` (`model`, `input_tokens`, `output_tokens`,
`cache_read_tokens`, `cache_write_tokens`, `reasoning_output_tokens`,
`cost_usd`, `num_turns`, `duration_ms`, `duration_api_ms`).

### Capacity Stops

When a run stops because the account or the API is out of capacity, rather than
because the work failed, `runResult` and `reviewResult` carry
`capacityStop: true` and a `capacityStop` tag. A workflow can select those runs
and retry them later:

```bash
swamp data query reviewer 'tags.capacityStop == "true"'
```

A run counts as a capacity stop when it errored and the CLI reported a
subscription usage limit, an API rate limit (HTTP 429) or an overloaded API
(HTTP 529): from claude's error result (`is_error` with `api_error_status` or
the message), from codex's failed-turn and error events, or from stderr on a
non-zero exit. A successful run is never flagged, even when its reply mentions
rate limits. Detection reads the CLI's wording, so a limit worded in a way it
doesn't recognize is recorded as an ordinary failure, as before.

## Providers

| Provider | CLI          | Env Var             | Permission Model                   |
| -------- | ------------ | ------------------- | ---------------------------------- |
| `claude` | Claude Code  | `ANTHROPIC_API_KEY` | `allowedTools` / `disallowedTools` |
| `codex`  | OpenAI Codex | `CODEX_API_KEY`     | `sandbox` / `approvalPolicy`       |

### Claude Provider Config

```json
{
  "claude": {
    "allowedTools": ["Read", "Grep", "Bash(git diff:*)"],
    "disallowedTools": ["Write", "Edit"]
  }
}
```

Put each setting under its provider's name. A key that nothing reads, such as
`disallowedTools` next to `claude`, holds the agent to nothing. The log then
names it and the run goes on, and with `reads=workingDir` it is refused.

### Codex Provider Config

```json
{
  "codex": {
    "sandbox": "read-only",
    "approvalPolicy": "never"
  }
}
```

Codex `sandbox` options: `read-only`, `workspace-write`, `danger-full-access`.
Defaults to `read-only` when the review has `readOnly: true`. `approvalPolicy`
(`untrusted`, `on-request`, `never`; default `never`) is sent as
`-c approval_policy=<policy>`.

Codex runs are hermetic: the extension passes `--ephemeral`,
`--ignore-user-config` and `--ignore-rules`, so the host's
`~/.codex/config.toml`, execpolicy rules and session history cannot change what
a CI run does. Everything the run needs comes from the model's arguments and
provider config.

#### Custom model provider

To send Codex through an OpenAI-compatible gateway (a self-hosted proxy or
router), set `modelProvider`. The extension passes it to Codex as
`-c model_provider=...` and `-c model_providers.<id>.*` overrides, which work
alongside `--ignore-user-config`:

```json
{
  "codex": {
    "modelProvider": {
      "id": "gateway",
      "name": "Internal gateway",
      "baseUrl": "https://gateway.example.com/v1",
      "wireApi": "responses",
      "authCommand": "/usr/local/bin/gateway-token",
      "authArgs": ["--audience", "codex"]
    }
  }
}
```

| Field         | Required | Description                                                                          |
| ------------- | -------- | ------------------------------------------------------------------------------------ |
| `id`          | yes      | Provider id: letters, digits, `_` and `-`; not `openai`, `oss`, `ollama`, `lmstudio` |
| `name`        | no       | Display name (defaults to `id`)                                                      |
| `baseUrl`     | yes      | `http` or `https` base URL of the OpenAI-compatible API                              |
| `wireApi`     | no       | `responses` or `chat` (the CLI's default if unset)                                   |
| `authCommand` | no       | Command Codex runs to get a bearer token; requires `auth=cli`                        |
| `authArgs`    | no       | Arguments for `authCommand`                                                          |

How the gateway is authenticated depends on `auth` and `authCommand`:

| `auth`   | `authCommand` | Gateway credential                                                        |
| -------- | ------------- | ------------------------------------------------------------------------- |
| `cli`    | set           | Codex runs the command and sends its output as the bearer token           |
| `apiKey` | unset         | The resolved API key (env var or vault), sent via `env_key=CODEX_API_KEY` |
| `cli`    | unset         | None — for a gateway that needs no auth                                   |
| `apiKey` | set           | Rejected: set `auth=cli`, since the command supplies the credential       |

Codex's stored login (`codex login`) only authenticates OpenAI's own provider;
it is never sent to a custom gateway.

Under `auth=apiKey` the gateway receives whatever key is resolved, and by
default that is `CODEX_API_KEY`. If that variable holds an OpenAI key, the
gateway gets the OpenAI key. Give the gateway its own variable with
`apiKeyEnvVar` (or a vault `apiKey`), and prefer an `https` `baseUrl`.

The token command runs with the agent's filtered environment (`PATH`, `HOME`,
locale and the other forwarded variables only), so it must find its own
credentials, for example in a file under `HOME`. `authCommand` and `authArgs`
are passed on the Codex command line, where other users on the host can see them
in the process list, and are stored as plain provider config. Never put a token
in `authArgs`; have the command fetch it.

The `authCommand` and `authArgs` keys need a Codex CLI version that supports
`model_providers.<id>.auth`; pin a recent `version` when using them.

## Binary Management

The extension downloads and caches agent CLI binaries automatically. On first
run, it fetches the binary for the configured `version` and platform and caches
it under `.swamp/agent-runner/bin/<provider>/<version>/` in the swamp repo.
Subsequent runs use the cache. The cache stays in the swamp repo when
`workingDir` points the agent at another directory.

- **Claude** downloads the single `claude` binary (`claude.exe` on Windows) and
  verifies it against the SHA-256 checksum in the release's `manifest.json`. If
  a release has no manifest entry for the platform, verification is skipped with
  a warning.
- **Codex** downloads the platform package from npm
  (`@openai/codex@<version>-<platform>`) and compares it with the SHA-512
  checksum that npm publishes for it. When they differ, or npm has none, the run
  fails and nothing is installed. The package is then unpacked in process and
  kept whole, so the sandbox helpers and `rg` that ship next to the binary stay
  available. Its folder is named by platform and checksum. A copy from before
  2026.12.25.1, in `<version>/vendor/`, was never compared: it is not used, and
  can be removed.

A download that receives no data for 30 seconds, waiting for the server's answer
included, is stopped. Claude's download is tried again, up to three attempts;
Codex's is not, so a stall fails the run with a clear error instead of hanging
it.

No manual binary management is needed — just set the `version` in global
arguments.

## Supported Platforms

| Platform      | Claude | Codex |
| ------------- | ------ | ----- |
| Linux x64     | yes    | yes   |
| Linux ARM64   | yes    | yes   |
| macOS x64     | yes    | yes   |
| macOS ARM64   | yes    | yes   |
| Windows x64   | yes    | yes   |
| Windows ARM64 | yes    | yes   |

The registry has no Windows ARM64 platform, so `manifest.yaml` declares
`windows-x86_64` only. The extension still detects Windows ARM64 at run time and
downloads the ARM64 builds of both agents.

On Windows only `run` without `sandbox` works, and `review` with `sandbox=none`:
see [what a review runs in](#what-a-review-runs-in). The `claude` provider needs
[Git for Windows](https://git-scm.com/downloads/win) there, since Claude Code
runs its shell tool through Git Bash. If Git Bash is not on `PATH`, set
`CLAUDE_CODE_GIT_BASH_PATH`; the extension forwards it to the agent.

## Methods

| Method   | What it does                                                                  |
| -------- | ----------------------------------------------------------------------------- |
| `review` | Reviews files or a diff, and saves a `reviewResult`: a verdict with findings. |
| `run`    | Runs any prompt, and saves a `runResult`: the answer.                         |

| Argument           | Of              | Means                                                                                                 |
| ------------------ | --------------- | ----------------------------------------------------------------------------------------------------- |
| `files`            | `review`        | The files to review, relative to `workingDir`. Required without `diff`.                               |
| `diff`             | `review`        | A diff to review as it is, without exploring the repository. Required without `files`.                |
| `promptFile`       | `review`        | What to look for: the path of a file in the swamp repository.                                         |
| `profile`          | `review`        | The name of a `reviewProfile` to take the prompt, model and permissions from. The arguments here win. |
| `model`            | `review`, `run` | The model for this call.                                                                              |
| `effort`           | `review`, `run` | `low`, `medium`, `high`, `xhigh` or `max`. Without it, the CLI's default.                             |
| `readOnly`         | `review`, `run` | Whether the agent may only read. `true` for `run` without it.                                         |
| `workingDir`       | `review`, `run` | Where the agent runs. The swamp repository without it.                                                |
| `additionalDirs`   | `review`, `run` | More folders the agent may use. Relative ones are resolved against the swamp repository.              |
| `providerConfig`   | `review`, `run` | Settings of the provider: see [Providers](#providers).                                                |
| `prompt`           | `run`           | What to do. Required.                                                                                 |
| `outputSchema`     | `run`           | A JSON Schema the answer must match.                                                                  |
| `resumeSessionId`  | `run`           | Claude only: the session to continue.                                                                 |
| `persistSession`   | `run`           | `false` keeps no session file.                                                                        |
| `sandbox`          | `run`           | `required` refuses to run without the CLI's sandbox.                                                  |
| `sandbox`          | `review`        | `required`, also without it, or `none`: see [what a review runs in](#what-a-review-runs-in).          |
| `reads`            | `review`, `run` | `workingDir` [keeps the agent to its folder](#keep-an-agent-to-its-folder).                           |
| `maxCostUsd`       | `run`           | Claude only: stop at this cost.                                                                       |
| `timeLimitMinutes` | `run`           | Stop after this many minutes.                                                                         |

## Resources

| Resource        | Description                                                      |
| --------------- | ---------------------------------------------------------------- |
| `reviewProfile` | Reusable review configuration (prompt, model, permissions)       |
| `reviewResult`  | Structured output from a review (verdict, findings, body, usage) |
| `runResult`     | Output from an arbitrary prompt execution, with token usage      |

## License

AGPL-3.0 with Swamp Exception — see LICENSE.txt for details.
