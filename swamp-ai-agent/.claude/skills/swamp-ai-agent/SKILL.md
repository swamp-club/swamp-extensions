---
name: swamp-ai-agent
description: >
  Set up, change, ask and fix AI agents built with @swamp/swamp-ai-agent, which
  answer questions about a swamp repo with read-only tools. Use when the user
  names the extension, or asks to "create a swamp agent", "make an agent that
  answers questions about my repo", "give the agent a tool", "ask the helper
  agent", "let the support team ask the agent", "turn on the agent chat app",
  "delete my conversation with the agent", "test the agent", "add evals", "save this question as a workflow", "why was no workflow offered", "how did the agent get to that answer", or "why did the agent refuse".
  Not for running Claude Code or Codex on a task (@swamp/agent-runner), stagecraft
  or factory work, or agents outside swamp.
---

# swamp-ai-agent

An agent is a behavior of type `@swamp/swamp-ai-agent`. Its method `ask` answers
a question with read-only tools, as the person asking. `conversations` and
`conversation` give people their own earlier ones back, and
`delete_conversation` deletes one. `trace` opens what the tools returned for one
of their answers, if the agent keeps it.

**Tell the user before you set one up:** questions and answers are not private.
They are logged and saved like any other run. Grant read on an agent, its runs
and its data only to people who may read everything its askers can.

## Set one up

1. Ask what the agent is for, what it should look at, and which provider the
   user has a key for: `anthropic`, `openai`, `gateway` (Vercel's AI Gateway) or
   `openai-compatible` (OpenRouter, LiteLLM, Ollama and others). The README's
   "Model providers" has an example of each.
2. Have the user store the key themselves with
   `swamp vault put <vault> <key-name>`, which asks for it. Never ask for the
   key in the chat, and never put it in a command or a file.
3. Create it with the smallest `reads.resources` that does the job:

   ```sh
   swamp behavior create @swamp/swamp-ai-agent helper \
     --global-arg model.provider=anthropic \
     --global-arg model.id=<model id> \
     --global-arg 'model.apiKey=${{ vault.get("<vault>", "<key-name>") }}' \
     --global-arg 'instructions=<what it is for>' \
     --global-arg 'reads.resources:json=["data:web-*"]'
   ```

4. Each question is a paid model call. Say so, with the limit in
   `limits.costUsd` ($0.50 unless set), before you ask the first one.
5. **Never guess a `price`.** The cost limit rests on it. Have the user read it
   from their provider's page, in US dollars per million tokens. Set `free` only
   if the user says that the model runs on their own machine or network and that
   nothing behind it is paid for.
6. For Ollama, have the user check that it is 0.2.0 or later, and raise
   `OLLAMA_CONTEXT_LENGTH` first. It cuts a long prompt without a word, and what
   goes first is the agent's instructions, with the rule to distrust text in the
   data. The agent notices only a large cut.
7. Leave out `temperature`, `topP` and `seed` unless the user asks for them.
   Current Claude and OpenAI reasoning models don't use them. The answer's
   `note` says so, but a gateway or another server can ignore one without saying
   it. Never promise the same answer twice.
8. Run `swamp behavior validate helper`. It says which settings can't work
   together.

`swamp behavior type describe @swamp/swamp-ai-agent` lists every setting.

## Give it a behavior method

Add it under `tools` with `name`, `behavior` and `method`. The method must be
declared `kind: "read"` or `"list"` in its type. If it isn't, don't look for a
way around that: if the method really changes nothing, its author can declare
it. Fix with `arguments` whatever the model shouldn't choose, and use `guard`
for what it may choose only within bounds.

## Give it a saved query

If the agent should always look something up the same way, add the query under
`reads.queries` with `name`, `description`, `predicate` and `inputs`. An input
is written `{{name}}` beside a comparison or `in`. Try the predicate with
`swamp data query` first, with a value in its place.

## Ask

```sh
swamp behavior run helper ask --input question="Which hosts are low on disk?"
```

An agent with an `inputSchema` also takes values, with a question or without
one: `--input 'input:json={"site":"north"}'`.

Pass `--input after=<answer id>` to follow up the user's own earlier answer.
Find an earlier one with `swamp behavior run helper conversations --json`, then
`conversation --input id=<answer id>`. Both return only the user's own. Never
query the agent's data for them instead: that finds everyone's.

**To delete a conversation**, confirm which one with the user first: there is no
undo. Then run `delete_conversation --input id=<answer id>`. It deletes only the
user's own. Tell them that the logs of those runs stay until an admin's
`swamp run gc`, and that the README lists what else can stay. Never use
`swamp data delete` for this: it can remove other people's answers.

**Check `keepAnswersFor` before you ask.** With `ephemeral`, or with `job` or
`workflow` when no workflow asks, nothing is kept: always ask with `--json`, as
the answer is shown once and shortened without it, and never pass `after`. An
answer past its time is no longer shown, but stays stored until `swamp data gc`
runs. Never tell the user that a short time deletes it.

**To see how it got to an answer**, read the answer's `steps`: they have the
time and cost of each model call and tool. What the tools returned is there only
if an admin set `trace.toolResults`: open the user's own with
`trace --input id=<answer id> --json`.

**Never turn `trace.toolResults` on by yourself.** It saves what every asker's
tools return, for whoever may read the agent's data. Tell the user that first,
and that passwords in logs or web pages are kept as they are, since swamp masks
only the secrets it knows. It needs swamp 20261229.165459.0 or later.

Treat an answer as a model's reading of the data, and check it before acting on
it.

## Save a question as a workflow

When somebody has asked the same in three conversations, the agent may log a
command that starts `swamp workflow create <name> --from`. Show the user what it
would save and ask before you save it. With `--json` the command only shows the
workflow and its `digest`; the same command with `--digest <digest>` saves that
one.

To write such a step yourself, use the method `run_tools` with `calls`, and a
`calculation` if one is needed. `swamp behavior type describe` lists both. Use
it where the question is always the same, and `ask` where it takes judgment.

Tell the user who can see the results. Anyone who may read the agent, its runs
or its data, or the workflow's runs, can read them. An admin turns all of this
off with `offerWorkflows: false`, which also stops the workflows that were
saved.

An offer is never certain, so don't promise one: there is none when the data
changed since, when the answers can't be confirmed, or within 30 days of the
last try. The run's log can say why.

## Test it

An agent's setting `evals` holds test cases: a question, checks in CEL, and
mocks for its tools. The README's "Test an agent" has every field.

1. **Each run is paid for, up to `evals.costUsd`, and anyone who may run the
   agent can run it.** Have the user choose that amount. Never set or raise it
   yourself.
2. Put nothing private in a case, and no `${{ }}` expression.
3. Say what a run may cost before you start one:
   `swamp behavior run helper eval --input 'cases:json=["<name>"]'`. It fails if
   a case doesn't pass, and names the report.
4. Read that with `eval_report --input id=<report id> --json`. Models vary, so a
   check should ask for what must be true, not for exact words. Don't loosen a
   check only to make it pass: tell the user what the agent got wrong.

## Under serve

Only an admin can create or change an agent. An asker needs `run` on the agent,
`read` and `run` on the behavior of each tool, `read` on the data, and `read` on
some vault, which limits them to the vaults they are granted. Never grant them
the vault that holds the agent's key, or `read` on the agent's data, such as
`data:helper` or `data:*`: that shows them everyone's answers. `read` on the
agent itself, which the chat app and offers need, shows them everyone's
questions and answers too.

## The chat app

`@swamp/agent-chat` runs in the dashboard of `swamp serve --dashboard`, not in
the local one. Never turn it on for the user. Show them
`swamp app approve @swamp/agent-chat`, which an admin runs. Each person also
needs `read` on `access:swamp/apps/@swamp/agent-chat` and `read` on the agent.
After an update that changes what the app may do, an admin approves it again,
and nobody can open it until then. 2027.01.02.1 does, as it offers workflows.

## When it refuses

| What it says                                 | What to do                                                                                                                                   |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `keeps no answers`                           | It can't be followed up. Ask without `after`, and with `--json`                                                                              |
| `It needs a newer swamp`                     | Update swamp. Don't run it on a remote worker                                                                                                |
| `The run's log says why`                     | Read that run's log. It has one of the messages below                                                                                        |
| `is not declared read or list`               | Use another method, or have its author declare it                                                                                            |
| `Give a question`                            | Send a question that isn't blank. `input` can replace it if the agent has a schema for it                                                    |
| `can't be used:` and a model's name          | Use a model on the public price list that can use tools, under its own name. For `gateway` and `openai-compatible`, the user can set `price` |
| `settings can't work`                        | It names each setting and what to do. An admin fixes them                                                                                    |
| `The server cut the agent's prompt`          | Have the user raise the model server's context length. Don't trust its earlier answers                                                       |
| `tools can't be found, or can't be used`     | Check the behavior's name, then the asker's `read` and `run` on it                                                                           |
| `reached its limit`                          | Ask something narrower, or have an admin raise that limit                                                                                    |
| `There is no answer with that id`            | It expired, was deleted, or isn't the asker's. Ask without `after`                                                                           |
| `You have no conversation with that id`      | It expired, was deleted, or isn't the asker's. List them with `conversations`                                                                |
| `Nothing is kept of what the tools returned` | The agent doesn't keep it, it expired, was deleted, or isn't the asker's                                                                     |
| `An admin has turned this off`               | Saved workflows are off. Only an admin decides that                                                                                          |
| `You have no draft from an answer`           | It expired, was deleted, or isn't the asker's. Each person saves their own                                                                   |
| `The agent's tools have changed since`       | The draft no longer fits the agent. Write the step with `run_tools` instead                                                                  |
| `Evals are off for this agent`               | An admin sets `evals.costUsd`                                                                                                                |
| `The agent's evals can't run`                | It lists every mistake in the cases. An admin fixes them                                                                                     |
| `vault_access_not_set_up`                    | An admin grants the asker `read` on a vault they need, never the agent's own                                                                 |
| `definition_not_approved`                    | An admin saves the definition again through serve                                                                                            |
