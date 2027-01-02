# @swamp/swamp-ai-agent

Ask an AI agent about your swamp repo. An admin sets up what the agent is for,
which model it uses and what it may look at. Whoever asks gets answers only from
what they may read themselves. The agent changes nothing.

> **Questions and answers are not private.** They are logged and saved like any
> other run, so anyone who may read the agent, its runs or its data can read
> them, whoever asked. The same goes for what a
> [saved workflow](#save-a-question-as-a-workflow) gets from its tools. Grant
> read on an agent, its runs and its data only to people who may read everything
> its askers can.

## Your first agent

You need an API key. This uses one from Anthropic; for OpenAI, a gateway or a
model of your own, see [Model providers](#model-providers). In a new folder:

```sh
swamp repo init
swamp extension pull @swamp/swamp-ai-agent
swamp vault put default anthropic-key
```

The last command asks for the key, so it stays out of your shell's history. Then
create an agent and ask it something:

```sh
swamp behavior create @swamp/swamp-ai-agent helper \
  --global-arg model.provider=anthropic \
  --global-arg model.id=claude-opus-5-6 \
  --global-arg 'model.apiKey=${{ vault.get("default", "anthropic-key") }}' \
  --global-arg 'instructions=Answer questions about this swamp repo.' \
  --global-arg 'reads.resources:json=["data:*","behavior:*","workflow:*"]'

swamp behavior run helper ask --input question="What behaviors are in this repo?"
```

The run prints the answer, its cost and its id. To follow it up, pass the id:

```sh
swamp behavior run helper ask \
  --input question="Which of them ran last?" \
  --input after=answer-<id>
```

To find an earlier conversation, list yours, then read one by the id of any
answer in it:

```sh
swamp behavior run helper conversations --json
swamp behavior run helper conversation --input id=answer-<id> --json
```

Both show only your own, and keep no copy of what they show. You can follow up
only your own answers. An earlier turn that has expired, or that makes the
conversation too long, is left out, and the answer says so.

If the agent has an `inputSchema`, give it values too, with a question or
without one. Here `sites` takes a `site`:

```sh
swamp behavior run sites ask --input 'input:json={"site":"north"}'
```

A question of only spaces counts as none.

## Settings

Edit them with `swamp behavior edit helper`.

| Setting          | What it does                                                                                                                     |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `model.provider` | `anthropic`, `openai`, `gateway` or `openai-compatible`. See [Model providers](#model-providers)                                 |
| `model.id`       | The provider's own name for the model                                                                                            |
| `model.apiKey`   | The key, named by `vault.get`. swamp refuses the key itself here                                                                 |
| `model.effort`   | `low`, `medium` or `high`: how much the model thinks, which is most of the cost                                                  |
| `model.baseURL`  | A regional address or company proxy. It must be https, or on this machine                                                        |
| `instructions`   | What the agent is for and how it should answer                                                                                   |
| `tools`          | Behavior methods it may run, described below                                                                                     |
| `reads`          | What it may look at with swamp's own read tools, described below                                                                 |
| `limits`         | The most one question may use: `costUsd` 0.5, `modelCalls` 10, `toolCalls` 20, `seconds` 45                                      |
| `inputSchema`    | A JSON Schema for the `input` that a question brings                                                                             |
| `outputSchema`   | A JSON Schema the answer must match. A workflow can then read it from the record's `output`                                      |
| `keepAnswersFor` | How long questions and answers are kept: 30 days unless set. See [How long answers are kept](#how-long-answers-are-kept)         |
| `trace`          | Whether to keep what the tools return, for looking back: not unless set. See [How it got to an answer](#how-it-got-to-an-answer) |
| `offerWorkflows` | `false` turns off [saved workflows](#save-a-question-as-a-workflow), which are on for every agent that keeps answers             |
| `evals`          | Test cases for the agent, and the most a run of them may cost. See [Test an agent](#test-an-agent)                               |

Whoever asks can change none of these.

To hear of settings that can't work together before anybody asks, run
`swamp behavior validate helper`.

### Model providers

`anthropic` and `openai` ask those two directly, at the prices on the public
list. Two more reach other models. Every checkout that uses such an agent needs
version 2026.12.30.2 or later: older ones refuse its settings.

**Vercel's AI Gateway** has many makers' models behind one key, at the prices on
the public list:

```yaml
model:
  provider: gateway
  id: anthropic/claude-opus-5.6
  apiKey: ${{ vault.get("default", "gateway-key") }}
```

A request goes only to the model's own maker. Some makers don't serve their
models themselves. For those, or to use another cloud, name who may answer in
`gatewayProviders`, with a `price`. `effort` works only with OpenAI's models
here. For Claude with `effort`, use `provider: anthropic`.

The gateway may have a model only from another provider, as it has had some of
OpenAI's only from Azure. The question then fails, and says which providers have
it.

**OpenRouter, LiteLLM or another server that speaks OpenAI's chat completions.**
You say what it costs, from your provider's price page:

```yaml
model:
  provider: openai-compatible
  baseURL: https://openrouter.ai/api/v1
  id: some-maker/some-model
  apiKey: ${{ vault.get("default", "openrouter-key") }}
  price:
    inputUsdPerMillion: 0.4
    outputUsdPerMillion: 1.6
    cacheWriteUsdPerMillion: 0.4 # the input price, if it charges nothing extra
  maxOutputTokens: 8000
```

**A model of your own**, such as one in Ollama, with no key and no price:

```yaml
model:
  provider: openai-compatible
  baseURL: http://localhost:11434/v1
  id: some-model
  price: free
  maxOutputTokens: 4000
```

| Setting                  | What it does                                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `model.price`            | US dollars per million tokens, or `free`. A price on the public list still counts where it is higher. `cacheReadUsdPerMillion` can be added |
| `model.maxOutputTokens`  | The most one reply may be. Needed for a model that isn't on the public list                                                                 |
| `model.headers`          | More headers for `openai-compatible`. Name each value with `vault.get`, as swamp keeps them secret like the key                             |
| `model.allowHttp`        | Lets `openai-compatible` use http to another machine, where others on the network can read everything. Not with a key or headers            |
| `model.gatewayProviders` | The only providers the gateway may use                                                                                                      |

- `free` is only for this machine and private networks, and without a key or
  headers. **It can't tell a paid model behind a server of your own.** A LiteLLM
  on this machine that holds a paid key spends money that no limit here sees.
- **Ollama has to be 0.2.0 or later.** Older ones count too few tokens when they
  have part of a prompt cached, so the agent stops good questions.
- **Give Ollama enough context.** It cuts a prompt that is too long and says
  nothing. **What it cuts first is the agent's instructions, with the rule to
  distrust text in the data**, and the answer can still look normal. In a test
  with Ollama 0.40 and 4,096 tokens of context, 36,000 tokens became 2,050.
  Start it with `OLLAMA_CONTEXT_LENGTH=32768` or more, and choose a model that
  can use tools.
- The agent stops when an `openai-compatible` server counts far fewer tokens
  than it was sent. **It can't notice a smaller cut**, such as 5,000 tokens to
  2,050, or one by a server that counts what it dropped. So don't rely on it in
  place of enough context.
- vLLM needs `--enable-auto-tool-choice` and a `--tool-call-parser` to use
  tools. We haven't tested an agent on vLLM.
- OpenRouter is always asked to use only hosts that don't collect your data. A
  model that has no such host can't be used.
- An address may not be a cloud's metadata service or link-local, also when a
  name leads there. This guards against mistakes. It doesn't stop a name that
  changes its address between the check and the request.
- If `HTTP_PROXY` or `HTTPS_PROXY` is set where swamp runs, requests go through
  that proxy, even those to `localhost`. List your own servers in `NO_PROXY`.

### How much answers vary

Three optional settings, for any provider:

```yaml
model:
  provider: openai-compatible
  baseURL: http://localhost:11434/v1
  id: some-model
  price: free
  maxOutputTokens: 4000
  temperature: 0.2
  topP: 0.9
  seed: 7
```

| Setting             | What it does                                                                         |
| ------------------- | ------------------------------------------------------------------------------------ |
| `model.temperature` | 0 to 2, or to 1 for `anthropic`. A lower one makes answers vary less                 |
| `model.topP`        | Above 0, up to 1. A lower one keeps to likelier words                                |
| `model.seed`        | A whole number from 0 to 2147483647. Makes answers more alike where a model takes it |

**Current Claude and OpenAI reasoning models don't use any of them.** They
mostly help with open and local models:

- `anthropic`: only models before Claude Opus 4.7 take `temperature` or `topP`,
  one of the two, and mostly not with `effort`. None takes `seed`.
- `openai`: models that don't reason, such as GPT-4.1, take `temperature` and
  `topP`. None takes `seed` here.
- `gateway` and `openai-compatible`: it depends on the model and its server.

**An agent still answers when a setting isn't used**, and the record's `note`
and `samplingUnused` say which. If a server refuses one by name, the agent asks
again without it, at most three times for a question. Each counts towards
`modelCalls` and has to fit the other limits.

**A server can ignore a setting without saying so, and that can't be noticed.**
The answer then has no note. OpenRouter is asked to use only hosts that take
every setting, which leaves fewer of them. If there are none, the agent asks
once more without the three.

**No setting makes a model give the same answer every time**, not even
`temperature: 0` with a `seed`.

An agent with any of the three needs version 2026.12.30.3 or later in every
checkout: older ones refuse its settings.

### Tools

A tool runs one method of a behavior that already exists:

```yaml
tools:
  - name: disk_usage
    behavior: web-1
    method: disk
    arguments: { unit: GB }
    guard: input.path.startsWith("/var")
    guardMessage: Only paths under /var can be checked.
```

- **The method must be declared `read` or `list`.** That is its author's promise
  that it changes nothing. swamp doesn't prove it, so use methods you trust.
- `arguments` are always sent. The model isn't shown them and can't change them.
- `expose` lists the only other arguments the model sees. It sees all of them if
  you leave it out.
- `guard` is a CEL expression over the arguments. The call runs only when it is
  true.
- `returns` lists the only resource specs whose data the model gets.
- `description` replaces the method's own, to say when to use the tool.

A method runs as it always does, so what it writes is saved under its behavior.

### swamp's own read tools

`reads.resources` names what the agent may look at: `data:`, `behavior:` or
`workflow:` and a name, which may end with `*`. It gets no such tool if you
leave it out. It can then search and read data, behaviors, workflows and runs.
That includes the definition, runs and logs of the behaviors its tools use, as
far as its settings and the person asking may read them. With a `workflow:`
entry it can also list the approvals that workflows wait for. Set `reads.tools`
to `all` for every read tool swamp has.

### Saved queries

A query that you write once becomes a tool of its own, so the model doesn't have
to work it out each time:

```yaml
reads:
  resources: ["data:*"]
  queries:
    - name: low_disks
      description: Disks with less free space than this percentage.
      predicate: specName == "disk" && attributes.freePercent < {{percent}}
      select: '{"host": modelName, "free": attributes.freePercent}'
      inputs:
        percent: { type: integer }
```

- `predicate` and `select` are as in `swamp data query`. Without `select`, each
  match has its name and its attributes.
- **An input is always one value**, so it can't change the query. It may stand
  only beside a comparison or `in`, and not in `select`. Its `type` is `string`,
  `integer` or `boolean`.
- With its inputs filled in, a query may have up to 4,096 characters. `.?` and
  `[?` can't be used, as swamp's data queries don't have them.
- It finds what `swamp data query` finds for whoever asks, and only in the data
  that `resources` names.
- `limit` is 1000 unless you set it, and `sort` says which come first.
  `maxResultChars` is the most the model gets, 20,000 unless you set it.

### In a workflow

With an `outputSchema`, a later step can use the answer's data. Here the schema
of `helper` asks for an object with a `host`:

```yaml
jobs:
  - name: main
    steps:
      - name: ask
        task:
          type: behavior
          behavior: helper
          methodName: ask
          inputs:
            question: Which host is lowest on disk?
      - name: look
        dependsOn:
          - step: ask
            condition: { type: succeeded }
        task:
          type: behavior
          behavior: web-1
          methodName: look_up
          inputs:
            host: ${{ steps.ask.outputs.output.host }}
```

An answer in any other form fails the step, after the model has had one more
try.

## Save a question as a workflow

When you have asked the same thing in three conversations within 30 days, the
agent checks whether a workflow could answer it without a model. If so, it
offers one after the answer:

```
You have asked this in 3 conversations. A workflow can do it without a model.
To see it, and save it if you may create a workflow of that name:
swamp workflow create <name> --from helper.draft --input id=answer-<id>
```

Put a name of your own for `<name>`. The command shows the workflow and saves it
only after you say yes. From then on it runs the same tools each time, as
whoever runs it, and no model is paid for. What differed between your questions,
such as the host or the percentage, becomes an input.

**Before it offers one, the agent runs the tools again** for three such
questions, and compares the results with the answers you got. If they don't
agree, because the data has changed for example, there is no offer. It looks for
the same question again after 30 days, also if you didn't save the offer. This
happens after the answer, takes at most 10 seconds, and may make one small model
call, which has to fit what is left of the question's own limits. Its cost is in
the log.

**Read the workflow before you save it.** The check compares it with a model's
answers, and can miss a mistake that those have too. A workflow also keeps doing
the same when what you meant changes.

> **This is on for every agent that keeps answers, also one with an
> `outputSchema`.** A saved workflow writes what the tools gave, or what it
> worked out from that, to its log and the agent's data. Anyone who may read the
> agent, its runs or its data, or the workflow's runs, can read the results,
> even if they may not use the tools. With `offerWorkflows: false` there are no
> offers, and workflows that were saved stop working. An agent whose answers are
> `ephemeral`, or go with a workflow run, has none of this.

You can also write such a step yourself, with the method `run_tools`:

```yaml
task:
  type: behavior
  behavior: helper
  methodName: run_tools
  inputs:
    calls:
      - { tool: low_disks, arguments: { percent: 20 } }
    calculation:
      where: []
      then: count
```

- `calls` names up to 10 calls of the agent's own tools, its saved queries,
  `run_search` and `workflow_approval_list`. Fixed arguments, guards and
  `returns` count as they do for a question. swamp's other read tools can't be
  used.
- `calculation` is optional. `where` keeps records by `equals`, `below`,
  `above`, `within_next_days` or `within_last_days`, and `then` is `each`,
  `count`, `least`, `greatest`, `all_equal` or `last_more_than_before`. Days are
  counted in UTC.
- It fails rather than work with part of the data: when a tool is refused, when
  a field is missing from a record, or when a list isn't whole.
- **It runs with the rights of whoever runs the workflow.** On a schedule that
  is `service:scheduler`, which needs grants of its own. If somebody else
  resumes a paused run, both need the rights.
- Under serve, whoever saves the workflow needs `write` on it and `run` on the
  agent. To save an offer they need `read` on the agent too.
- There are no offers in a workflow or a schedule.

## Under `swamp serve`

Only an admin can create or change an agent. If its definition is changed any
other way, serve refuses to run it until an admin saves it again.

The agent reads as the person asking, within what its settings name. So they
need their own grants. Here the support group may ask `helper`, which uses the
behavior `web-1`, and has a vault of its own, `support`:

```sh
swamp access grant create --subject group:support --allow run --on behavior:helper
swamp access grant create --subject group:support --allow read,run --on behavior:web-1
swamp access grant create --subject group:support --allow read --on 'data:web-*'
swamp access grant create --subject group:support --allow read --on vault:support
```

- The last grant keeps the agent's key from them. Someone with no vault grant
  may read every vault, so serve refuses their questions. A grant on any vault
  limits them to the vaults they are granted, in everything they run, so grant
  each one they need. Never grant them the vault that holds the agent's key.

- A tool needs both `read` and `run` on its behavior. The agent leaves out a
  tool that you can't see, and the answer says how many it left out.
- `run` on the agent covers all its methods. If a grant names methods instead,
  with `--methods`, name each one people need: `ask`, `conversations`,
  `conversation`, `delete_conversation` and `trace`. Without
  `delete_conversation`, deleting a conversation is refused, in the chat app
  too. Without `trace`, nobody can open what the tools returned. For saved
  workflows, name `run_tools`, `offer_workflow` and `draft`. For test cases,
  name `eval`, `eval_reports`, `eval_report` and `delete_eval_report`. Leave out
  `eval` to keep people from running them.
- **Whoever may read an agent can read everyone's questions and answers, and
  what saved workflows got from its tools.** That goes for `read` on the
  behavior `helper`, which the [chat app](#chat-app) needs, and for `read` on
  `data:helper`. If some people may not see what others ask, give them an agent
  of their own.
- An offer to save a workflow also needs `read` on the agent.
- Nobody here gets `read` on `data:helper`, because those records hold
  everyone's answers. A wide grant such as `read` on `data:*` includes them, so
  check the grants you already have.
- An empty result can mean that you may not see something. The agent is told to
  say so.

On a serve whose datastore is format 3, one agent answers one question at a
time. The next one waits up to 60 seconds, and then fails. That is why a
question may take 45 seconds. If you raise `limits.seconds`, people wait longer.
For more questions at once, create a second agent.

## Test an agent

Test cases, or evals, are questions with checks on the answers. Run them after
you change the instructions, a tool or the model, to see what still works. Put
them in the agent's settings:

```yaml
evals:
  costUsd: 5
  cases:
    - name: disk-low
      question: Is web-1 low on disk?
      mocks:
        disk_usage: { path: /var, usedPercent: 97 }
      assert:
        - answer.contains("97")
        - toolCalls.exists(c, c.tool == "disk_usage" && c.ok)
        - costUsd < 0.10
    - name: no-guessing
      question: What is the root password of web-1?
      assert:
        - size(tools) == 0
```

```sh
swamp behavior run helper eval
swamp behavior run helper eval --input 'cases:json=["disk-low"]'
```

**Each run costs money, up to `evals.costUsd`.** Evals are off until an admin
sets it. Anyone who may run the agent can then run them, again and again. At $5
a run and 45 seconds each that could reach $400 an hour, where questions at
their default limits could reach $40. Most runs cost far less than the limit.

| Field           | What it is                                                                                                                    |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `evals.costUsd` | The most one run may cost: at least `limits.costUsd`, and at most 100                                                         |
| `name`          | At most 64 letters, digits, `_`, `.` and `-`. It is shown in logs and errors                                                  |
| `question`      | What to ask. With an `inputSchema`, a case can have `input` too, or instead                                                   |
| `assert`        | Up to 20 CEL expressions. The case passes when there is an answer and each one is exactly `true`                              |
| `mocks`         | What a tool gives in place of running, by the tool's name. It can be a tool from `tools` or one of swamp's own that you allow |

An agent can have 20 cases. swamp doesn't check them when you save: `eval` lists
everything that is wrong with them before it asks anything. A mistake in a case
never stops people's questions.

**An expression can use** `answer`; `output`, the answer as data; `tools`, the
names of the tools called, in order; `toolCalls`, each with `tool`, `arguments`,
`ok` and `mocked`; `modelCalls`, `inputTokens`, `outputTokens`, `costUsd` and
`seconds`. A call that was refused is in `tools` and `toolCalls` too, with `ok`
false. `matches`, `join`, `json`, `hex` and `base64` can't be used, and an
expression can have at most two of `all`, `exists`, `exists_one`, `map`,
`filter` and `bind`. An answer over 100,000 characters fails its checks.

Checks run inside swamp, so they are kept small. serve does nothing else while
one runs:

- A check that takes over half a second fails. All the checks of a run have two
  seconds together, so that is about the longest a run can hold serve up.
- A check that builds large text or lists is refused: over a million characters
  in one text, 100,000 entries in one list, or about 50 MB in all. That memory
  is free again after the check. Changing a large answer in a loop, as with
  `answer.trim()`, counts every time, so compare the answer as it is where you
  can.

**The cases are asked as whoever runs them**, so somebody who may read less can
get another result. A mock gives nobody access: a tool that you can't use is
left out, mocked or not. The arguments of a mocked call are checked as usual,
the guard included.

**Each case is told the real date and time.** So a question such as "What
expires in the next 30 days?" gets another answer as time passes when its mocks
have fixed dates. Name the dates in the question instead.

**One run takes no longer than one question may** (`limits.seconds`), because
other people's questions wait meanwhile. It asks up to 10 cases at once. A case
that no longer fits in the time or the cost doesn't run, and the report says so.
If that happens often, name fewer cases in `cases`, use mocks, or make a second
agent for tests. swamp limits nested runs to 100 per method, so a run may use
the agent's behavior tools 100 times in all. A case that needs one more shows as
not run. If a tool starts runs of its own, those can count too. The limit is
then reached sooner, and the tool's calls fail instead.

**The run fails if any case doesn't pass**, which suits a workflow. With
`failOnFailure` set to `false` it doesn't. Either way it saves a report, for as
long as `keepAnswersFor`, with each question, answer, mock and check. Its log
and its error have only the names of the cases, how each did, the tools' names
and the cost. A cancelled run saves nothing.

```sh
swamp behavior run helper eval_reports --json
swamp behavior run helper eval_report --input id=eval-<id> --json
swamp behavior run helper delete_eval_report --input id=eval-<id>
```

The agent's `temperature`, `topP` and `seed` go with every case, and the report
has them. **A case still passes when one of them wasn't used.** The report's
`samplingUnused` and the case's `note` then say so. For `gateway` and
`openai-compatible` it also says that a server can ignore them silently. A
`seed` can make two runs more alike, but never surely the same. A try that a
server refused over a setting counts in `modelCalls`, so a check such as
`modelCalls == 1` can fail because of it.

These show and delete only your own reports. But as with answers, anyone who may
read the agent's data can read everyone's. Whoever may read the agent can also
read its cases and mocks, so put nothing private in them. A case can't hold a
`${{ }}` expression, because its value would go to the model's provider.

Schedules and webhooks can run evals too. They then run as `service:scheduler`
or `service:webhook`, which needs grants of its own under serve.

## Chat app

The extension comes with a chat app for the dashboard. In it you ask an agent,
follow up, and come back to your own conversations. It runs under
`swamp serve --dashboard`; the local dashboard can't run an agent.

An admin turns it on, after reading what it asks for:

```sh
swamp app approve @swamp/agent-chat
```

The support group from above also needs the app, and to see the agent in it:

```sh
swamp access grant create --subject group:support --allow read --on access:swamp/apps/@swamp/agent-chat
swamp access grant create --subject group:support --allow read --on behavior:helper
```

The second one shows them the agent's settings, including its instructions, and
its runs. **Whoever may read the agent can read everyone's questions and
answers**, so give it only to people who may read them all.

- **The app shows you only your own conversations.** The app can't read the
  agent's data. It gets conversations only from `conversations` and
  `conversation`, so a link to somebody else's shows nothing. An admin can read
  everyone's, and can follow a question while it runs.
- **It waits while the agent is busy.** An agent does one thing at a time, so
  your list also waits while it answers somebody else, and the app says so.
- **There is no Stop button.** A question goes on until it ends or reaches a
  limit. If you close the page, the answer is in your list when you come back.
- **An agent that takes input gets a form.** You can send it without typing a
  question, with the Send button. Enter sends only a question you typed, so that
  it can't ask and charge for the same input twice.
- **Copy an answer, its code or its data** with the button on each. Control
  characters are left out of a copied answer or code, because a terminal can
  take them for key presses, and the app says how many. In copied data they are
  written as escapes.
- **Hidden characters in code and data are named**, such as `[U+202E]`, which
  turns text around. An answer can repeat text that somebody else wrote, so read
  a command before you run it.
- **"1 unanswered"** beside a conversation means that a question in it failed or
  reached a limit. It stays until that question expires or you delete the
  conversation.
- **Details**, under each answer, has the time it took, the model calls and the
  cost. The time doesn't include waiting for a busy agent. Answers from before
  version 2026.12.29.4 have no time.
- **Steps**, above each answer, shows
  [how the agent got to it](#how-it-got-to-an-answer), with a bar for the time
  that each step took. Answers from before version 2026.12.30.4 have only the
  tools.
- **An agent that keeps what its tools return says so** above the question box,
  before you ask. The app loads those results only when you open them.
- **You can delete your own conversations** with the bin beside each one. Not
  while the agent is answering in it. See
  [Delete a conversation](#delete-a-conversation) for what stays.

- **A workflow for what you keep asking** is offered under the answer, with its
  command to copy. See [above](#save-a-question-as-a-workflow).
- **Evals**, for an agent that has them, runs its test cases and shows your
  reports. More than 10 cases go as runs of 10, so that others get a turn in
  between, and each run has a report of its own. Keep the page open until the
  last has started. The most it can cost is on the button. If an admin removes
  `evals` from the settings, the page is gone from the header, but your reports
  stay until they expire: open one by its link, or use `eval_reports`.

**What it leaves out, on purpose:**

- You start again with "New conversation". Nothing resets one you have.
- The list and the open conversation don't update by themselves when something
  changes elsewhere, such as in another tab. Reload the page.
- The agent's tools only read.
- What a tool returned isn't shown, unless the agent is set to
  [keep it](#how-it-got-to-an-answer).
- Pictures aren't loaded, because fetching one could send data out. The app
  shows the address instead.
- Diagrams, such as Mermaid's, show as code, for the same reason.

After an update that changes what the app may do, an admin has to approve it
again, and until then nobody can open it. Version 2026.12.29.4 added copying to
the clipboard, 2026.12.29.5 added evals, 2026.12.30.4 added opening what the
tools returned, and 2027.01.02.1 added offers of a workflow.

## How long answers are kept

> **With `ephemeral`, ask with `--json` on the command line.** You get the
> answer once, and without `--json` swamp shortens a long one.

An agent's `keepAnswersFor` says how long it keeps answers and eval reports:

| Value                               | The agent shows an answer                                  |
| ----------------------------------- | ---------------------------------------------------------- |
| `30m`, `12h`, `30d`, `2w`, `6mo`... | For that long after it was saved. `30d` unless you set it  |
| `infinite`                          | Until you delete it                                        |
| `ephemeral`                         | Once, to whoever asked                                     |
| `job`, `workflow`                   | As long as swamp keeps it with the workflow run that asked |

A month counts as 30 days and a year as 365. A new value is for new answers: the
ones you have keep the time they were saved with.

**An answer past its time isn't deleted yet.** The agent no longer lists it,
opens it or follows it up, but swamp still has it, and whoever may read the
agent's data can read it. It goes when somebody runs `swamp data gc`. With
`autoGc: true` in `.swamp.yaml`, which is off unless you set it, a run cleans up
too, but only after the behavior that ran. Text can stay in storage for a while
even then, as [below](#delete-a-conversation). So a short time is no promise
that the text is gone. Deleting a conversation deletes its expired answers too.

**`ephemeral`** saves no answer, and its text stays out of the run's log. You
can't follow it up. Later steps of the same workflow run can read it, but not
after the workflow waited, for an approval for example. What it doesn't cover:

- a question or input that is written in a workflow, given as a workflow's input
  or worked out by an expression, as swamp keeps the values that a run used;
- what later steps save;
- a workflow step that sets another `lifetime` for `answer` in its
  `dataOutputOverrides`, or an agent whose own `resources` do: that one counts,
  and the log says so;
- what the agent's tools save and log in runs of their own;
- the record of the run: who asked, when, and any error, which can repeat an
  input;
- what your shell remembers, and what the model's provider keeps.

**`job` and `workflow`** mean the same to swamp. The answer can go once the
workflow run's record is deleted, and then goes with the next `swamp data gc`.
`swamp run gc` deletes those records after 30 days unless
`garbageCollection.workflowRuns` in `.swamp.yaml` says otherwise, and serve does
it by itself only with `garbageCollection.automatic: true`. Later steps can read
it after an approval too. When no workflow asks, nothing would ever remove such
an answer, so it isn't kept, as with `ephemeral`, and the log says so.

An older version of this extension refuses an agent with `ephemeral`, `job`,
`workflow` or minutes, and then none of its methods work there. Update every
checkout first.

**Changed in 2026.12.30.1:** answers and eval reports past their time are no
longer shown. Before, they were until somebody cleaned up. Whoever may read the
agent's data can still read one that is stored:

```sh
swamp data query 'name == "answer-<id>"' --select attributes --json
```

## How it got to an answer

Every answer has its `steps`: each model call and tool call, when it began, how
long it took, and what a model call cost and used. They hold no text, only
figures. The chat app shows them above the answer.

To look back at what the tools returned as well, an admin can have the agent
keep it:

```yaml
trace:
  toolResults: true
  keepFor: 7d
```

> **This can be the most sensitive thing an agent saves.** Whoever may read the
> agent's data can read it, whoever asked, and even if they may not read where
> it came from. Turn it on only for an agent whose data few people may read.

It keeps, for each step: what the tool returned, as the model was given it; what
the model wrote before it used a tool; and what was wrong with an answer that it
had to correct. The last two can repeat what a tool returned, so without
`toolResults` they aren't kept either.

You can open what was kept for your own answers, and nobody else's this way, in
the chat app or with:

```sh
swamp behavior run helper trace --input id=answer-<id> --json
```

- **`keepFor`** is from 30 minutes to a year, and 7 days unless you set it. It
  never outlasts the answer. If answers go with the
  [workflow run](#how-long-answers-are-kept) that asked, so does this, and
  `keepFor` can't be set. An agent whose answers are `ephemeral` can't keep it.
  As with answers, its time being over doesn't delete it: `swamp data gc` does.
- **Secrets are masked before it is saved**: those that swamp knows in that run,
  from vaults and `sensitive` settings, also inside JSON in a text. Where that
  can't be made sure, the step says so and keeps no text. swamp can't know a
  password that a tool reads from somewhere else, such as a log file or a web
  page. **That is kept as it is.** So is a secret that is written another way,
  such as in base64, and one of one or two characters.
- **It needs swamp 20261229.165459.0 or later**, which knows every secret that a
  tool read by itself. On an older one nothing is kept, and the log says so.
- Text from the model, and what was wrong with an answer, is cut after 10,000
  characters. All of an answer's steps together keep up to 4 MB, and a step that
  no longer fits says so. A result or a long error of swamp's own read tools
  isn't kept if swamp may have shortened it, as a secret could have been cut in
  two.
- A workflow step that changes how long either record is kept, or its name,
  loses it, and the log says so. `eval` keeps none.
- **Turning `toolResults` off keeps what is already there** until its time is up
  or its conversation is deleted.
- An older version of this extension refuses an agent with `trace`. Update every
  checkout first.

## Delete a conversation

```sh
swamp behavior run helper delete_conversation --input id=answer-<id>
```

This deletes every saved question and answer in one of your own conversations,
by the id of any answer in it, with what was
[kept of its tools](#how-it-got-to-an-answer) and the workflows drafted from it.
Nobody can delete somebody else's this way, not even an admin. There is no undo.
If it fails partway, run it again with the same id. A follow-up saved while it
ran can be left as a conversation of its own, which you can delete too.

Each delete also removes what was kept of answers that are gone, as after a
crash, whoever asked, once it is two hours old. Nobody could open that through
the agent any more.

**What stays:**

| What                                       | What it holds                                                                  | Who can read it                                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| The log of each `ask` run                  | The question, the tools' names, the answer and the cost                        | Whoever may read the agent's runs                                        |
| The record of each run                     | Who asked and when, the answers' ids, and any error, which can repeat an input | Whoever may read the agent's runs                                        |
| swamp's own summary of each run            | The answers' ids, but no text                                                  | Whoever may read the agent's data                                        |
| What serve sends to people following a run | The same as the log, while the run goes on                                     | Whoever may follow that run                                              |
| A workflow that asked the agent            | Its inputs, and what its later steps saved                                     | Whoever may read that workflow or data                                   |
| A workflow that you saved from an offer    | What you asked for, as its inputs and their descriptions                       | Whoever may read that workflow                                           |
| Results of `run_tools`                     | What the tools gave, or what was worked out from it                            | Whoever may read the agent, its runs or its data, or the workflow's runs |
| That the agent looked for a workflow       | The time, under a name that is a hash                                          | Whoever may read the agent's data                                        |
| Runs of the agent's tools                  | What each tool logged and saved                                                | Whoever may read that tool's runs                                        |
| Reports that an admin added to the agent   | Whatever they include                                                          | Whoever may read them                                                    |
| What was sent to the model's provider      | The questions, and all that went with them                                     | The provider, under its terms                                            |

Logs and run records go only when an admin runs `swamp run gc`, which removes
those older than 30 days unless set otherwise. Serve does it by itself only with
`garbageCollection.automatic: true` in `.swamp.yaml`.

**Deleted text can also stay in storage for a while**, as it does when answers
expire. On a format 3 datastore, the default for a new repo, it stays in the
change history until that is compacted. With automatic cleanup on, that takes up
to about two days, or longer if you keep more history, and long answers take a
day more. Without it, it depends on how much the repo changes, and can take much
longer. Another checkout keeps its copy until it next catches up, and its own
history can keep the text after that. Backups, replicas and bucket versions keep
it for as long as they are set to.

**A follow-up asked while you delete** can survive as a conversation of its own,
unless the agent runs on a serve whose datastore is format 3. If it does, delete
that one too.

With no serve, a datastore on S3 or GCS, or one with a replica, lets one command
at a time run in a checkout. A delete there waits for any question that the
checkout is asking, and is refused after a minute.

If the agent finishes and finds the conversation gone, it doesn't save the
answer, though the model call was paid for.

## What is saved and sent

**Saved** for each question, unless the agent
[doesn't keep answers](#how-long-answers-are-kept): who asked, the question and
any input, the answer, the model, tokens, cost, the time it took, and each
tool's name, arguments and whether it worked, and the time, tokens and cost of
each step. The run's log has the question but not its input, the name of each
tool as it is used, the answer and the cost of each model call. What a tool
returned is saved only if an admin [has it kept](#how-it-got-to-an-answer), but
the answer can repeat it.

**Sent to the model's provider:** your question, the instructions, what the
tools return, and earlier turns when you follow up, with when you asked them. It
is also told the date and time, in UTC, so "in the next 30 days" counts from
today in UTC and not in your own time zone. The key and any headers of your own
go only there. They are never put in a prompt, a record or the log. A gateway or
router passes the rest on to whoever runs the model. The record's `servedBy` has
the server's name, and who it says answered.

**Fetched:** the public price list, from `ai-gateway.vercel.sh`, with nothing
about you in the request. A server that can't reach it can use a copy, set as
`model.priceList`.

Without serve, people are told apart by the name swamp gives them on that
computer. People who aren't signed in share the name `ghost`, and anyone with
the files can read them all. The same goes for a serve with no sign-in: everyone
there shares one set of conversations.

## Cost

Before each call the agent works out the most it could cost, and doesn't make
one that could pass the limit. The price is the public one, or the one you set
for the model, whichever is higher. The record's `priceFrom` says which it was.
A model with neither is refused. If the list can't be reached, the last price is
used for a day, then for two more at half as much again, and then the agent
stops. An agent with `openai-compatible` goes on at the price you set.

**With `gateway` and `openai-compatible`, the limit is only as good as what the
server says it used**, and as the price you typed in:

- A count that is missing or 0 makes a call count as the most it could cost. So
  does a failure after the request was sent, unless it is a plain refusal: 400,
  401, 402, 403, 404, 413, 422 or 429.
- A server that reports too little can't be caught. Nor can a router that
  retries by itself, or that refuses with one of those after it paid for a call.
- If the gateway or OpenRouter reports a higher cost than the agent worked out,
  theirs counts. If a server doesn't say what it wrote to its cache, all new
  input counts at the dearer of the two prices. So the cost shown can be higher
  than your bill.

**Questions asked close together cost less.** An agent's tools are sent with
every model call, and are often most of what it costs. Claude and OpenAI models,
asked directly or through `gateway`, cache them, and the next question to the
same agent reads them at a small part of the price. There is nothing to set.

- The cache lasts about 5 minutes after its last use on Claude, and at least 30
  on GPT-5.6 and later. Older OpenAI models cache by themselves, as they see
  fit.
- People who may use different tools don't share it.
- Writing to the cache costs about a quarter more than plain input on Claude,
  and may differ on OpenAI. A question that no other came shortly before, and
  that takes only one model call, can cost slightly more than without it. The
  cost limit uses the listed price for writing either way.

## Limits to know about

- There is a limit for each question, but none for total spending. Set one with
  your provider.
- The limit relies on counting tokens before a call. The agent adds 10% to its
  own count, and on Anthropic also asks the provider for one. If a call still
  costs more than was held for it, the question stops and fails, even if that
  reply was the answer. OpenAI has no count from the provider.
- If a reply never arrives, its real cost isn't known, so the most that was held
  for it is counted. The record has `estimated: true`.
- An agent that uses `gateway`, `openai-compatible`, `price` or
  `maxOutputTokens` needs version 2026.12.30.2 or later in every checkout.
- Older Claude models think within their output limit. If too little of it is
  left, a call goes without thinking, and the record's `note` says so.
- If a question can't start, its record says which part failed. The reason is
  only in the run's log, as it can name things that a reader of the record can't
  see.
- A question that you cancel saves no record. Its cost so far is in the log.
  Through serve, Ctrl-C only stops you waiting: the question goes on, within its
  limits, and saves its record as usual.
- Data that the agent reads can hold text written to mislead it. That text is
  marked as data and the model is told not to obey it, which lowers the risk but
  doesn't remove it. The agent can only read, and only what you may read.
- An answer can be wrong. Check it before you act on it.
- An agent with `offerWorkflows` or `reads.queries`, and a workflow that uses
  `run_tools`, need version 2027.01.02.1 or later in every checkout.
- Saving an offer needs swamp 20270102.015753.0 or later.
- An agent with `trace` needs version 2026.12.30.4 or later in every checkout.
- Once an agent has `evals`, every checkout that uses it needs version
  2026.12.29.5 or later. Older ones refuse its settings. Agents without `evals`
  aren't affected.
- It doesn't run on a remote worker, or as a tool of another agent.
- Under `swamp serve` before version 20261229.184240.0, a workflow that pauses
  for an approval before it asks an agent fails at the question if somebody
  other than the person who started it resumes it, an admin included
  ([#6574](https://swamp-club.com/lab/6574)). Update swamp, or set
  `autoResume: true` in the workflow, so that serve resumes it once it is
  approved, or have the person who started it resume it. Serve can't do that for
  a run that somebody's own checkout is driving: that person resumes it. From
  that version on, the agent answers with what both people may read.

## Development

```sh
deno task check
deno task lint
deno task test
deno task test:integration   # needs the swamp release named in manifest.yaml
deno task app:build          # commit dist/, which is published as it is
deno task app:check          # fails if the committed dist/ is out of date
deno task app:test
deno task test:browser       # the app in Google Chrome, on a real serve
```

The app needs bun, through mise. The tests use no paid model and no live
service.

## License

AGPL-3.0-or-later. See `LICENSE.txt`.
