# stagecraft reference

The detail behind the [README](README.md): the factory definition format, the
methods of each model type, the studio's controls, metrics and every tracker
adapter. An agent with the stagecraft skill (`.claude/skills/stagecraft/`) runs
these for you; this page is for when you want to know exactly what it does. Why
it works this way is in [DESIGN.md](DESIGN.md).

## Contents

- [The model types](#the-model-types)
- [The factory definition format](#the-factory-definition-format)
- [Stage fields](#stage-fields)
- [Loops](#loops)
- [Example factory definitions](#example-factory-definitions)
- [Saved scenarios](#saved-scenarios)
- [Running it](#running-it)
- [Moving work items onto an edited definition](#moving-work-items-onto-an-edited-definition)
- [The studio](#the-studio)
- [Summary and metrics](#summary-and-metrics)
- [Built-in tracker](#built-in-tracker)
- [Linear](#linear)
- [Publishing after each write](#publishing-after-each-write)
- [When a work item finishes: onEnter](#when-a-work-item-finishes-onenter)
- [Driving work items unattended](#driving-work-items-unattended)
- [Start from a ticket](#start-from-a-ticket)
- [Tracker workflows](#tracker-workflows)
- [Moving work to another tracker](#moving-work-to-another-tracker)
- [A tracker written as a separate extension](#a-tracker-written-as-a-separate-extension)
- [swamp-club Lab (swamp-club team only)](#swamp-club-lab-swamp-club-team-only)

## The model types

- **factory**: a model of type `@swamp/stagecraft/factory`, created once and
  named, for example `team`. You run `validate` on it, start work items on it,
  ask it with `waiting` which of them wait on a person, with `driver_turn`
  which of them wait on a driver, with `stale_pins` which of them are
  pinned to an older definition than its current one, and with
  `check_products` which of them have lost a product reference.
- **factory definition**: the YAML document of a factory's stages, work,
  transitions and gates. It lives in the factory's own model definition,
  `models/@swamp/stagecraft/factory/<factory>.yaml`, under
  `globalArguments.definition`, beside the factory's `tracker`, its optional
  `publish` (`after-write` or `manual`:
  [Publishing after each write](#publishing-after-each-write)) and its saved
  `scenarios`. swamp checks it against the factory type's schema, `validate`
  checks it in full, and a work item pins a copy of it when it starts. In code
  and data it is `definition`.
- **work item**: one piece of work moving through a factory, a model of type
  `@swamp/stagecraft/work-item` named by a key: its ticket's id (`team-1`,
  `abc-12`), which the tracker's `claim` gives, or a name chosen by hand.
- **publisher**: a model of type `@swamp/stagecraft/publisher`, in front of a
  tracker written as a separate extension; a factory for that tracker binds to
  it ([A tracker written as a separate extension](#a-tracker-written-as-a-separate-extension)).

## The factory definition format

A factory definition is **checked** by the factory's `validate` method, and
every problem is reported with its path. The schema check runs again whenever a
work item starts on it; the graph analysis (below) runs only in `validate`.
Editing a factory with `swamp behavior edit` does not check it: swamp only applies
a lenient version of a model's schema, so the full check is stagecraft's own.

A definition names its format with `schemaVersion`. When a stagecraft release
changes the format, a definition at an older version is **upgraded**, never
refused: work items read it upgraded, the factory's `validate` writes the
upgrade into its file (keeping the file's comments), and work items already
running keep the copy they pinned and go on. A definition at a newer version
than the installed stagecraft reads is refused with "needs a newer
@swamp/stagecraft".

A work item's run record is versioned the same way: an older record reads as
the current form, and the next write stores it. So an older stagecraft refuses
definitions and run records a newer one has written. Remote workers, and anyone
sharing a datastore, upgrade `@swamp/stagecraft` together.

A factory definition is ported from software-factory's definition schema:
stages, work, artifacts, evidence, transitions and gates. Three things change:

- **Payload schemas are standard JSON Schema, draft 2020-12**, with standard
  meaning. Two stricter rules apply when a factory definition is checked:
  unknown keywords and unknown `format` names are rejected, so a typo is an
  error, not a silent no-op. References must be local (`#/...` or `#anchor`),
  and nothing is fetched.
- **Runtime values are bare CEL**, in `work.let`, `cel` gates and a
  `human-approval` gate's `when` (the gate applies only while it is true). Never
  use `${{ }}`, swamp's own expression syntax: a factory definition rejects
  `${{` anywhere. The definition lives in the factory's `globalArguments`, where
  swamp evaluates every `${{ }}` before each method runs, so a prompt cannot
  contain a literal `${{` (a GitHub Actions snippet, say). See DESIGN.md, "Where
  a factory definition lives".
- **Text fields refer to let values as `{{name}}`**: `systemPrompt`, `command`,
  and a call's target (`workflow.name`, `behavior.behaviorIdOrName`). A placeholder
  holds a let name, never an expression, and an undeclared name is an error when
  the factory definition is checked. `{{` around anything that is not a bare
  name (`{{ .Values.x }}`, `{{#each}}`) is literal text, and `\{{` is a literal
  `{{`. At dispatch, a null or missing value fails the stage rather than
  rendering blank. See [DESIGN.md](DESIGN.md) for why.
- **A prompt or a skill may be a file**, new in stagecraft:
  `systemPrompt`, `command` and `constraints`, and each entry of `skills`, take
  `{ file: <path> }` in place of text, a path relative to the swamp repository.
  Nothing else may sit beside `file`. The file's text is used byte for byte
  (a leading byte-order mark aside), so a file and the same text written inline
  pin the same definition and digest, and its `{{name}}` placeholders and any
  `${{` are checked as they are inline. A skill read from a file is sent to its
  subagent as instructions (`Follow these instructions (from <path>):`), where
  a named skill is sent by name; the packet's `skills` lists the path. A plain
  string is never an include, even one that looks like a path. `validate` and
  `start` read every file and name the stage, field and path of each they
  cannot use: missing, not a regular file, empty or only whitespace, not UTF-8
  text, larger than 256 KB, or outside the repository (an absolute path, a
  `..` segment, a symlink that leaves it) or under `.git` or `.swamp`. The
  pinned copy holds the texts, and beside it each value's file and digest
  (`sources`) and how the files were read (`includes`); `status` names a file
  that has changed since the pin, where the repository can be read. The
  factory's `snapshot` record holds the texts for work items started on an
  enrolled worker, which has no repository; see
  [Included files on workers](#included-files-on-workers). An older
  @swamp/stagecraft refuses a definition that uses `{ file }` (swamp's check
  says the field expected a string); 2026.11.20.5 is the first that reads it.
- **A workflow or behavior call sends what its `passAsInputs` lists**: the named
  let values, under their own names and with their types kept, beside its
  literal `inputs`. A let value not listed is never sent, since swamp refuses a
  method input the method does not declare. A name may not be both a
  literal input and passed. The stage's rendered `systemPrompt` is never sent
  to the call: it is in the dispatch packet for the driver, as instructions for
  running the call and recording its result. Interactive and dispatch stages
  hand every let value to the agent as data. Until schemaVersion 2 these were
  `work.bindings`, all sent; an older definition is upgraded on read to the
  same inputs, and its call target, plain text in v1, is escaped so it is
  called as written.
- **A behavior call's target is `behaviorIdOrName`.** A swamp workflow step still
  spells the same target `modelIdOrName`, under `type: model_method`, so change
  the key when moving a call between a stage and a workflow step. Until
  schemaVersion 5 a stage wrote `mode: method` with a
  `method` block and `modelIdOrName`; an older definition is upgraded on read,
  and those names in a current definition are refused.
- **A stage may inject a product some routes leave unrecorded**, by also naming
  it in `work.context.optional`, which only takes names `inject` lists. A
  dispatch reads the optional products that were recorded and names the rest,
  in the packet's `notRecorded` and in each subagent's prompt, so the work goes
  on without them. A required product that is missing still stops a subagent.
- **A call's target may come from run data**:
  `behaviorIdOrName:
  "agent-{{workItem}}"`. Each value in it must be a non-empty
  string, and the filled target must be a name swamp would create (its
  model-name or workflow-name rule, mirrored in `_lib/engine/swamp_names.ts`),
  or the dispatch fails and records nothing. The filled target is in the packet
  and recorded on the dispatch; the studio shows the template. A literal target
  is left as written, since it may name an older model, and `validate` warns
  when it breaks swamp's rule.
- **References are checked when the factory definition is checked.** This covers
  transition targets, gate references, `reviews` links and injected context, and
  every problem is reported with its path. A name is one kind: an artifact and
  evidence may not share it, since `context.inject` names a product alone. A CEL
  macro or `cel.bind` may not bind a variable named after the CEL vocabulary
  (`item`, `stage`, `artifacts`, `evidence`, `validations`). A fixed product
  name in CEL (`artifacts.plan`, `evidence["ci"]`, `"plan" in artifacts`,
  `has(...)`) must name a declared product of that kind.
- **The factory definition is analysed as a graph** by `validate`. Errors are
  stages that cannot be reached, stages with no way to a terminal stage,
  transitions whose gates can never pass (such as `evidence-recorded` on
  evidence another stage records). They fail `validate`. Warnings are logged:
  exits that can pass together with no person choosing, loops whose only way out
  is a global transition such as `abandon`, loops bounded only by the default
  cycle limit, products that some path to a stage does not produce (except
  context from an earlier pass: a product injected from the stage's own loop;
  and an inject declared `optional` that some path produces),
  including products a let value, `cel` gate or approval's `when` reads without
  testing for them with `has()`, transitions only a cycle override opens, a
  stage whose own cycle limit runs out before the limits of the exits into it,
  a literal call target swamp would not create today, and a workflow or
  behavior stage whose result schema refuses what the drive workflow records
  (`status` and `runId` only). Each finding gives its path,
  the stage it is judged from, and a trace of stages from the initial stage. See
  [DESIGN.md](DESIGN.md), "Graph validation".
- **A factory definition names the kind of tracker it is written for**,
  `tracker: { kind: builtin | linear }` (the built-in tracker when absent), new
  in stagecraft. The factory names the tracker instance (its `tracker` global
  argument), which keeps the tracker's own settings; `validate` and `start`
  refuse an instance of another type than the kind needs, and `start` pins the
  binding in the run record. See [DESIGN.md](DESIGN.md), "The seam".
- **A stage may name a tracker status key**, `tracker: { status: <key> }`, new
  in stagecraft. When a work item enters the stage, the publisher moves its
  ticket to the status the tracker adapter's `statuses` argument maps that key
  to. A stage without one leaves the ticket's status alone. See
  [DESIGN.md](DESIGN.md), "The publisher".
- **A stage may list tracker entries**, `tracker.entries`, new in stagecraft:
  which of its journal events become structured entries in the ticket's history.
  Each has a trigger (`on: enter`, `on: dispatch` for the stage's first dispatch
  in a cycle, `on: { record: <product> }`, `on: { approve: <gate id> }` or
  `on: { transition: <name> }` for leaving the stage by it), a `step`, `emoji`
  and `summary` (whose `{{field}}` placeholders are fields of the recorded
  payload; `{{$cycle}}`, `{{$version}}`, `{{$version.<product>}}` and, on
  dispatch, `{{$input.<name>}}` come from the event, and
  `{{count findings severity=critical}}` counts a list's items), and optionally
  `match` (payload fields that must hold a value), `cycle` (`first` or `later`),
  `status` (the status key labelling it, defaulting to the stage's), `verbose`,
  `setsType` (a payload field holding the ticket type to set first) and `linkPr`
  (a payload field holding a pull request url to link on the ticket first, where
  the tracker links pull requests). Two entries on one trigger must be told
  apart by `cycle` or `match`. To a tracker that keeps entries, a factory
  definition that declares any is published as entries instead of comments.

## Stage fields

<!-- stage-fields:begin. Generated by deno task build:reference from definition_schema.ts; edit the descriptions there, not here. -->

Every field a stage may hold, with its default when left out. The studio's Inspect panel shows the same descriptions when you click a field's name.

### Identity

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `id` | yes |  | The stage's name, unique in the definition. Exits and max-cycles gates refer to it. |
| `description` | no |  | What the stage is for, for the definition's authors. Shown in the studio; never sent to whoever does the work. |
| `initial` | no | `false` | Work items start here. Exactly one stage is initial. |
| `terminal` | no | `false` | The work item ends here: the stage has no exits, and global transitions don't apply. At least one stage is terminal. |

### Work

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `work` | no |  | What is done in the stage and who does it. Absent: nothing is done; a person or an exit moves the work item on. |
| `work.mode` | yes |  | Who does the work. interactive: an agent with a person in the session. dispatch: a fresh agent with a packet, alone. workflow: a swamp workflow runs. behavior: a swamp behavior's method runs. One of `interactive`, `dispatch`, `workflow`, `behavior`. |
| `work.description` | no |  | What the work is and why, for the definition's authors. Shown in the studio; never sent to whoever does the work. |
| `work.skills` | no |  | Skills whoever does the work follows: a name, which the agent finds where its skills are installed, or { file: <path> }, a skill read from a repo file and sent as instructions. A dispatch stage runs one subagent per skill, or one reviewer when none are listed. |
| `work.skills[].file` | yes |  | The repo file the skill is read from, as { file: <path> } names it. |
| `work.skills[].text` | yes |  | The file's text, filled in when a work item starts; never written by hand. |
| `work.context` | no |  | The products handed to whoever does the work. Absent: none are injected. |
| `work.context.inject` | no |  | Artifacts and evidence handed to whoever does the work. A required one that is missing stops the work. |
| `work.context.optional` | no |  | The injected products a route to this stage may leave unrecorded. The work is told which are absent instead of failing. Only names inject lists. |
| `work.workflow` | no |  | The swamp workflow a workflow stage runs. Required in `workflow` stages; refused in others. |
| `work.workflow.name` | yes |  | The swamp workflow to run. May use {{name}} placeholders for let values. |
| `work.workflow.inputs` | no |  | Literal inputs sent with the call, beside the let values passAsInputs lists. A name may not be both. |
| `work.workflow.passAsInputs` | no |  | The let values sent as inputs, under their own names and with their types kept. A let value not listed is never sent. |
| `work.behavior` | no |  | The swamp behavior method a behavior stage runs. Required in `behavior` stages; refused in others. |
| `work.behavior.behaviorIdOrName` | yes |  | The swamp behavior to call, by id or name. May use {{name}} placeholders for let values. |
| `work.behavior.methodName` | yes |  | The behavior's method to run. |
| `work.behavior.inputs` | no |  | Literal inputs sent with the call, beside the let values passAsInputs lists. A name may not be both. |
| `work.behavior.passAsInputs` | no |  | The let values sent as inputs, under their own names and with their types kept. A let value not listed is never sent. |
| `work.let` | no |  | Named values resolved from run data at dispatch, each a CEL expression. They fill {{name}} placeholders; interactive and dispatch stages hand them all to the agent, and a call sends the ones passAsInputs lists. |
| `work.inputsSchema` | no |  | A JSON Schema the call's merged inputs must satisfy before it runs. Absent: the inputs are not checked here. Only in `workflow` and `behavior` stages. |
| `work.resultEvidence` | no |  | The evidence that records the stage's run outcome: its status and run id, unless an evidence entry of the same name gives another schema. Exits usually gate on it. |
| `onEnter` | no |  | A workflow or behavior method stagecraft runs once when a work item enters this terminal stage, by any path, global transitions included. It runs after the finish is saved, its outcome is journaled, and run_on_enter runs it again until it succeeds. Terminal stages only. |
| `onEnter.description` | no |  | What the call is for, for the definition's authors. Shown in the studio. |
| `onEnter.workflow` | no |  | The swamp workflow to run. Give this or behavior. |
| `onEnter.workflow.name` | yes |  | The swamp workflow to run. May use {{name}} placeholders for let values. |
| `onEnter.workflow.inputs` | no |  | Literal inputs sent with the call, beside the let values passAsInputs lists. A name may not be both. |
| `onEnter.workflow.passAsInputs` | no |  | The let values sent as inputs, under their own names and with their types kept. A let value not listed is never sent. |
| `onEnter.behavior` | no |  | The swamp behavior method to run. Give this or workflow. |
| `onEnter.behavior.behaviorIdOrName` | yes |  | The swamp behavior to call, by id or name. May use {{name}} placeholders for let values. |
| `onEnter.behavior.methodName` | yes |  | The behavior's method to run. |
| `onEnter.behavior.inputs` | no |  | Literal inputs sent with the call, beside the let values passAsInputs lists. A name may not be both. |
| `onEnter.behavior.passAsInputs` | no |  | The let values sent as inputs, under their own names and with their types kept. A let value not listed is never sent. |
| `onEnter.let` | no |  | Named values resolved from run data when the call runs, each a CEL expression. They fill {{name}} placeholders in the call's target, and the call sends the ones passAsInputs lists. |
| `onEnter.inputsSchema` | no |  | A JSON Schema the call's merged inputs must satisfy before it runs. Declaring _stagecraft in it sends the work item, ticket, stage, tracker status and idempotency key. |

### Prompts

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `work.systemPrompt` | no |  | Prose for whoever does the work: the role and how to approach it. May use {{name}} placeholders for let values. Or { file: <path> }: a repo file whose text is read in when a work item starts. |
| `work.command` | no |  | What to do now, for whoever does the work. May use {{name}} placeholders for let values. Or { file: <path> }: a repo file whose text is read in when a work item starts. |
| `work.constraints` | no |  | Rules whoever does the work must keep to, sent with the prompt and command. Or { file: <path> }: a repo file whose text is read in when a work item starts. |

### Products

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `artifacts` | no |  | Documents the stage records, such as a plan or a review, each with a payload schema. |
| `evidence` | no |  | Facts the stage records, such as a run's outcome or a person's feedback, that exits gate on. |

### Exits

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `transitions` | no |  | The stage's exits: where a work item can go next, and the gates that must pass first. |

### Limits

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `maxCycles` | no | `5` | How many times a work item may enter the stage before the next entry parks it for a person. Never unlimited. |
| `maxDispatchesPerCycle` | no | `2` | Dispatches allowed per entry into the stage: one run and one retry by default. The next one parks the work item for a person. |
| `maxInterruptionsPerCycle` | no | `3` | Interrupted dispatches allowed per entry. They don't count as dispatches, but past this many the next dispatch parks the work item for a person too. |

### On the ticket

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `tracker` | no |  | How the work item's ticket shows the stage. Absent: the stage doesn't change the ticket. |
| `tracker.status` | no |  | The status key the ticket moves to when a work item enters the stage; the tracker maps it to its own status. Absent: the ticket's status is left alone. |
| `tracker.entries` | no |  | The stage's events that become entries in the ticket's history. A definition that declares any is published as entries, not comments. |
| `tracker.duplicate` | no |  | The approval that marks the ticket a duplicate of a primary ticket, and closes it. |
| `tracker.duplicate.on` | yes |  | The approval that marks the ticket a duplicate. |
| `tracker.duplicate.on.approve` | yes |  | The human-approval gate id whose approval marks the duplicate. |
| `tracker.duplicate.record` | yes |  | The product that names the primary ticket. |
| `tracker.duplicate.field` | yes |  | The product's top-level payload field holding the primary's stable id. |

### Each artifact

An entry of a stage's `artifacts`.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `name` | yes |  | The artifact's name, unique among the definition's artifacts and evidence. |
| `description` | no |  | What the product is, for the definition's authors. Shown in the studio. |
| `kind` | no |  | findings: the artifact is a list of review findings, with the built-in findings contract, which findings gates read. The only value is `findings`. |
| `reviews` | no |  | The artifact this one reviews. Recording it pins that artifact's version, for artifact-fresh gates. |
| `schema` | no |  | The JSON Schema its payload must satisfy. Required unless kind is findings. |

### Each evidence entry

An entry of a stage's `evidence`.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `name` | yes |  | The evidence's name, unique among the definition's artifacts and evidence. |
| `description` | no |  | What the product is, for the definition's authors. Shown in the studio. |
| `schema` | no |  | The JSON Schema its payload must satisfy. Required, except on the entry that restates the stage's resultEvidence, which otherwise uses the built-in outcome contract. |
| `recordedBy` | no | the stage's work | person: a person records it, such as their feedback, so the work is not asked for it. Absent: the stage's work records it. The only value is `person`. |

### Each exit

An entry of a stage's `transitions`, or of the definition's `globalTransitions`.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `name` | yes |  | The exit's name, which advance takes and tracker entries refer to. |
| `to` | yes |  | The stage the exit leads to. |
| `description` | no |  | When and why to take the exit, for the definition's authors. Shown in the studio. |
| `manual` | no | `false` | Wait for a person to say go even when every gate passes. |
| `maxCycles` | no | no limit of its own | How many times a work item may take this exit before the next time parks it for a person, such as one review's send-backs. The stage it leads to keeps its own maxCycles, which counts every way in; both apply. Not on a global transition. Absent: only the stage's limit applies. |
| `gates` | no |  | Conditions that must all pass before the exit opens. Absent: the exit is open as soon as it is tried. |

### Gates

An entry of an exit's `gates`. Every gate has these fields; what `config` holds depends on the `type`.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `type` | yes |  | The kind of gate, which decides what its config holds. One of `artifact-exists`, `artifact-fresh`, `findings-clear`, `findings-open`, `human-approval`, `evidence-recorded`, `cooldown`, `max-cycles`, `cel`. |
| `description` | no |  | Why the gate is there, for the definition's authors. Shown in the studio; never sent to whoever does the work. |
| `config` | yes |  | The gate's settings, which depend on its type. |

#### `artifact-exists`

Passes once the artifact has been recorded at least once.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.artifact` | yes |  | The artifact that must have been recorded, in any stage or cycle. |

#### `artifact-fresh`

Passes when a review artifact was recorded against the current version of the artifact it reviews.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.artifact` | yes |  | The review artifact that must be current. It declares reviews, and must have been recorded against the latest version of the artifact it reviews. |
| `config.recordedThisCycle` | no | `false` | Also require the artifact to have been recorded in this entry into the stage, not an earlier one. |

#### `findings-clear`

Passes when the findings artifact has no unresolved finding at a blocking severity.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.artifact` | yes |  | The findings artifact (kind: findings) to read. |
| `config.blocking` | yes |  | The severities that keep the gate closed. An unresolved finding at any other severity is ignored. One of `critical`, `high`, `medium`, `low`. |

#### `findings-open`

The mirror of findings-clear: passes while the findings artifact has an unresolved finding at a blocking severity, for a rework exit.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.artifact` | yes |  | The findings artifact (kind: findings) to read. |
| `config.blocking` | yes |  | The severities that open the gate. An unresolved finding at any other severity is ignored. One of `critical`, `high`, `medium`, `low`. |

#### `human-approval`

A person's decision: passes once enough people approve.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.id` | yes |  | The approval's name: a person approves it by this id, and tracker entries and duplicates refer to it. |
| `config.minApprovals` | no | `1` | How many people must approve before the gate passes. |
| `config.when` | no |  | A CEL condition over run data. While it is false the gate passes and no one is asked. Absent: a person is always asked. |

#### `evidence-recorded`

Passes once the evidence is recorded and its payload holds the required values.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.name` | yes |  | The evidence that must have been recorded. |
| `config.requireField` | no |  | Field paths to the exact values the evidence payload must hold, such as status: succeeded. Absent: any payload passes. |
| `config.match` | no |  | Field paths to JSON Schema fragments the payload's value there must satisfy, for checks an exact value can't express. |
| `config.message` | no |  | Shown, with the detail, when a field's value does not qualify. |

#### `cooldown`

Passes once enough time has gone by since a product was recorded.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.afterEvidence` | no |  | The evidence whose latest record starts the wait. Give this or afterArtifact, not both. |
| `config.afterArtifact` | no |  | The artifact whose latest record starts the wait. Give this or afterEvidence, not both. |
| `config.seconds` | yes |  | How long to wait after that record before the gate passes. |

#### `max-cycles`

Passes while a stage has been entered fewer times than a limit, or, inverted, once it has reached it.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.stage` | yes |  | The stage whose entries are counted. |
| `config.limit` | yes |  | The gate passes while that stage has been entered fewer times than this. |
| `config.invert` | no | `false` | Pass at the limit or past it instead, for the route taken once the loop has run out. |

#### `cel`

Passes while a CEL condition over run data is true.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `config.expr` | yes |  | A CEL condition over run data; the gate passes while it is true. |
| `config.message` | no |  | Shown when the condition is false. Absent: the expression itself is shown. |

### Each tracker entry

An entry of a stage's `tracker.entries`.

| Field | Required | Default | Description |
| ----- | -------- | ------- | ----------- |
| `on` | yes |  | The event that writes the entry: enter (entering the stage, including starting in it), dispatch (the stage's first dispatch in a cycle), or record, approve or transition with a name. |
| `on.record` | yes |  | A product the stage declares: the entry is written when it is recorded. |
| `on.approve` | yes |  | A human-approval gate id on the stage's exits: the entry is written when a person approves it. |
| `on.transition` | yes |  | An exit: the entry is written when the work item leaves the stage by it. |
| `match` | no |  | Top-level payload fields the recorded product must hold, by equality, for the entry to be written. |
| `cycle` | no | every cycle | first: only in the stage's first cycle. later: only in a cycle after it. One of `first`, `later`. |
| `step` | yes |  | The entry's step in the ticket's history, such as classified. |
| `emoji` | yes |  | The emoji shown beside the entry. |
| `summary` | yes |  | The entry's text. {{field}} is a field of the recorded payload; {{$cycle}}, {{$version}} and {{$input.<name>}} come from the event, and {{count ...}} counts a list's items. |
| `status` | no | the stage's status | The status key that labels the entry. |
| `verbose` | no | `false` | Show the entry only in the ticket's verbose history. |
| `setsType` | no |  | A payload field holding the ticket type to set before the entry is written. |
| `linkPr` | no |  | A payload field holding a pull request url to link on the ticket before the entry, where the tracker links pull requests. |

<!-- stage-fields:end -->

## Loops

A factory definition is a directed graph that contains cycles. It is
deliberately not a DAG: rework, re-checking and revision are loops back to
earlier stages, and every loop is bounded. The swamp workflows that do a stage's
work are acyclic, which is why parallel work belongs there (#2699). Looping
happens between stages; concurrency happens inside one.

A loop is an ordinary transition back, and each re-entry into a stage is a new
cycle of it. The controls:

- **Per-cycle evidence.** Gates count only what the current pass recorded, and
  an approval is voided when what it approved changes.
- **A reason to loop.** Rework exits are gated on data (an open blocking
  finding); manual ways back need a person.
- **The cycle limit** (`maxCycles`, default 5) and cycle overrides, which
  accumulate until a reset.
- **Exit limits** (`maxCycles` on a transition), which count only that way
  back, so two reviews sending work to the same stage each have their own
  number of send-backs. Both the exit's limit and the entered stage's apply. A
  person reopens a closed exit with a cycle override naming it
  (`grant_override` with `kind=cycle` and `transition=<exit>`). Counts are by
  the stage and the exit's name in this era: a repin keeps them, an exit
  renamed by a repin starts fresh, and a reset starts them all afresh.
- **The dispatch cap** (`maxDispatchesPerCycle`, default 2) and dispatch
  overrides, against a runaway loop within one pass. A dispatch refused at the
  cap parks the work item until a person grants an override; the park is
  journaled, measured as a wait and published to the ticket.
- **The interruption cap** (`maxInterruptionsPerCycle`, default 3). A dispatch
  closed as `interrupted` (a restart killed its work) does not count against the
  dispatch cap, but past this many the next dispatch is refused as a suspected
  restart loop and parks the same way. A dispatch override lifts both caps by
  one, so an entry takes at most
  `maxDispatchesPerCycle +
  maxInterruptionsPerCycle` dispatches before a
  person is asked.
- **Routing on the loop count** with a `max-cycles` gate, such as escalating
  after a number of passes. The gate only routes: it counts entries into a
  stage, and no override changes what it reads.
- **Escape hatches.** Global transitions are exempt from cycle limits, and a
  reset starts a new era.
- **Design-time checks** in `validate`'s graph analysis, and **measurement** of
  rework in the per-item metrics.

See [DESIGN.md](DESIGN.md), "Loops and their controls", for each control with an
example.

## Example factory definitions

stagecraft ships no factory definition of its own. The skill carries examples to
write into a factory and change, under
`.claude/skills/stagecraft/references/examples/`, so they reach every agent the
skill is installed for. Each holds a `definition:` block and a `scenarios:`
block, the part of a factory's `globalArguments` the agent writes in beside its
`tracker`. Each definition's description says what it is for and what to change
first, and each example passes the factory type's schema and `validate` with its
saved scenarios (`extensions/models/engine/examples_test.ts`):

- `minimal.yaml`: one stage of work, then done.
- `respect-dependencies.yaml`: work starts once what the ticket is blocked by is
  finished, or a person says to go on; when it ends, done or abandoned, its
  onEnter call releases the tickets it blocks.
- `starter.yaml`: a general change, from plan through plan review, implement,
  verify and code review to release.
- `content-review.yaml`: a piece of writing, from draft through an editorial
  review and a person's approval to published.
- `incident-review.yaml`: an incident, from timeline through analysis, review
  and a person's sign-off on the action items to published.
- `openapi-models.yaml`: an API's OpenAPI spec, or a slice of it, mapped to
  swamp models, implemented as an extension, checked, reviewed, optionally tried
  against the live API, and released.
- `build-and-deploy.yaml`: a merged change, packaged and deployed; see
  [A build that carries several merges](#a-build-that-carries-several-merges).
  To check that a rebased or squashed land carries what was reviewed, see
  [A land that was rebased or squashed](#a-land-that-was-rebased-or-squashed).
- `build-swamp-extension.yaml`, below.

`build-swamp-extension.yaml` takes a change to a swamp extension from plan to
release:

```
plan → plan-review → implement → check → code-review → release → done
```

- **People decide at four points:** approving the plan, waiving the quality
  score, releasing, and abandoning the work.
- **Manual ways back:** a person can always send the work back by hand (`revise`
  after either review, `recheck` for a flaky check). So declining an approval
  never leaves `abandon` as the only way out. `revise` after the plan review
  needs the person's feedback, recorded as `plan-feedback` evidence, and the
  next plan is handed it with the last plan and its review.
- **Quality waiver:** `check` normally needs `swamp extension quality` to pass.
  An extension with no manifest yet can't be scored, so a person can waive the
  score instead.
- **Two release routes:** `swamp extension push`, or a pull request that CI
  publishes when it merges. A pull-request release must record its verification
  attestation id and its merge commit. A registry push must publish the version
  recorded in `change-summary`.
- **Commit binding:** the checks and the release must name the commit recorded
  in `change-summary`, which is the commit that was reviewed. The commit that
  landed, after a merge, squash or rebase, is recorded separately, as
  `mergeCommit`. `starter.yaml` and `openapi-models.yaml` bind their release
  the same way, with an optional `mergeCommit`.

This is the tier 1 factory definition and stagecraft's own process.

`build-swamp-extension.yaml` and `starter.yaml` name a status key on their
stages, using the built-in tracker's default statuses: the planning stages are
`open`, the work through release is `in_progress`, `done` is `shipped`, and
`abandoned` is `closed`. The built-in tracker takes them as they are; a Linear
instance maps them to its team's names.

### A build that carries several merges

When several merges land in a row and the first leaves main unbuildable until a
later fix lands, the only honest build is a later commit that contains all of
them. `build-and-deploy.yaml` accepts such a build at its `package` exit, with
gates that already exist:

```yaml
- type: cel
  config:
    expr: >-
      artifacts["image"].payload.builtFrom == "own" ?
      artifacts["image"].payload.commit == evidence["merge"].payload.mergeCommit :
      evidence["merge"].payload.mergeCommit in artifacts["image"].payload.carries
- type: human-approval
  config:
    id: descendant-build
    when: >-
      "image" in artifacts && artifacts["image"].payload.builtFrom == "descendant"
```

- **Who checks ancestry:** the stage's work runs
  `git merge-base --is-ancestor <merge commit> <build commit>` and lists the
  merge in `carries` only when it exits 0. stagecraft runs no git: the engine
  may run where there is no checkout of the code (a remote worker, a
  datastore-only repository), so the person who approves is the check that
  counts.
- **Who approved:** the approval, with its note, is in the work item's journal
  and summary under the approver's principal. Recording a different image
  afterwards makes it stale, and a person approves the new build.
- **One build, several work items:** record the same image, and later the same
  deploy result, on each work item the build carries, with one approval each.
- **Work items already waiting:** an edit reaches new work items only. One
  pinned to the old definition reaches the new gate through `repin`, where it
  stands, on a person's word
  ([Moving work items onto an edited definition](#moving-work-items-onto-an-edited-definition)).

### A land that was rebased or squashed

A release stage can check that the commit that landed carries what was
reviewed, even when the branch was rebased or squashed first. The check
compares two lists of changes: the reviewed branch's own changes, and the
changes the land put on main. Each entry is a changed path with its new mode
and new blob, so equal lists mean the same content landed.

Each list needs the right starting point:

- **The landed side starts at main's tip just before the land (`preLand`).**
  For a squash or a merge commit, that is the landed commit's first parent. For
  a rebase that keeps several commits, it is the tip the branch was rebased
  onto. Record it when the land happens, because it can't be worked out later.
- **The reviewed side starts where the branch left main:**
  `git merge-base <reviewed> <preLand>`. Don't use the reviewed commit's own
  parent. On a branch of several commits, that parent is the branch's own
  earlier commit, so the list holds only the last commit's changes and never
  matches a squash of all of them.
- **Only the new side is compared.** A squash makes a file that an earlier
  commit added and a later one changed show as added on the landed side and as
  changed on the reviewed side. Its old mode and blob differ, but what landed is
  the same.

The stage's work makes each list with git, sorted by path:

```
git diff --raw --no-renames --no-abbrev <from> <to> |
  awk -F'\t' '{split($1, a, " "); print $2 " " a[2] " " a[4]}' | LC_ALL=C sort
```

`<from> <to>` is `<merge-base> <reviewed>` for `reviewedChanges`, and
`<preLand> <landed>` for `landedChanges`. A deleted path has a zero mode and
blob on both sides, and `--no-renames` writes a rename as a delete and an add
on both sides, so both still compare. A fast-forward, where the landed commit
is the reviewed one, gives two equal lists and needs nothing extra.

The release stage records the lists as evidence, and a person approves only
when they differ:

```yaml
evidence:
  - name: land-check
    schema:
      type: object
      required: [reviewed, preLand, landed, reviewedChanges, landedChanges]
      properties:
        reviewed: { type: string, pattern: "^[0-9a-f]{40}$" }
        preLand: { type: string, pattern: "^[0-9a-f]{40}$" }
        landed: { type: string, pattern: "^[0-9a-f]{40}$" }
        reviewedChanges: { type: array, items: { type: string } }
        landedChanges: { type: array, items: { type: string } }
transitions:
  - name: released
    to: done
    gates:
      - type: evidence-recorded
        config: { name: land-check }
      - type: human-approval
        config:
          id: land-differs
          when: >-
            "land-check" in evidence &&
            evidence["land-check"].payload.reviewedChanges !=
            evidence["land-check"].payload.landedChanges
```

- **When the lists differ:** often the land is still right. A typical case is
  main having changed a file the branch also changed, so the landed blob holds
  both changes. A person reads the two lists and approves, or sends the work
  back. The approval, with its note, goes in the journal under the approver's
  principal.
- **Who runs git:** the stage's work. stagecraft runs no git (see
  [A build that carries several merges](#a-build-that-carries-several-merges)),
  so the lists are the agent's word. When they differ, the person who approves
  is the check that counts.
- **Binding to the review:** add a `cel` gate holding `reviewed` to the commit
  your definition records as reviewed, as the release gates in
  `build-swamp-extension.yaml` do with `change-summary`'s commit.
- **Work items already waiting:** as with any edit, a work item pinned to the
  old definition reaches the new gate through `repin`.

## Saved scenarios

A saved scenario is a known path through a factory, written down so a change to
the factory definition that breaks it fails `validate`. A factory keeps them in
its model definition, as the `scenarios` list under `globalArguments`, beside
its `definition`; no two share a name. swamp checks their shape before every
factory method. `validate` runs every one on the real engine, in process against
an in-memory store, and fails naming each step that did not do what its scenario
said, as `scenarios.<index> (<name>) step <n> (<label>): <message>`. An agent
writes them (the skill's `references/scenarios.md`); nothing else creates them.
One entry:

```yaml
scenario: plan-waits-for-approval
description: A reviewed plan waits for a person's approval, then goes on to implement.
externalRefs: { builtin: "ext-12" }
steps:
  - record: { artifact: plan }
    payload:
      summary: Add list
      steps: [{ description: Add list, files: [x.ts] }]
      testingStrategy: Unit tests
      versionBump: { needed: true, reason: New method }
  - move: submit
  - record: { artifact: plan-review }
    payload: { findings: [] }
  - move: approve
    expect: { refused: "awaiting approval 'plan-approval'" }
  - wait: 1800
    note: The person reads the plan and the review
  - approve: plan-approval
  - move: approve
  - expect: { stage: implement }
```

(for a factory `team` whose definition is `build-swamp-extension.yaml`).

One engine call per step:

- `record: { artifact: <name> }` or `record: { evidence: <name> }`, with
  `payload`: record a product.
- `approve: <gate id>`, `decline: <gate id>`: a person's decision.
- `move: <transition>`: take a transition; `manual: true` is a person's go for a
  manual one.
- `override: { stage, note }`: a person grants one more entry into a stage past
  its cycle limit.
- `wait: <seconds>`: time passes on the scenario's clock.
- `expect: { stage: <stage> }`, as a step of its own: the work item must be at
  that stage.

Any step but a wait can carry `expect: { refused: "<text>" }`: the step must be
refused, and the reason must contain the text (`""` accepts any refusal). That
pins gate messages. A step can also carry a `note`.

The clock moves one second per engine reading, plus each `wait`. Records and
automatic moves are an agent's; approvals, declines, overrides and manual moves
are a person's. See [DESIGN.md](DESIGN.md), "Saved scenarios".

## Running it

In a swamp repo with stagecraft pulled:

```bash
swamp extension pull @swamp/stagecraft

# The tracker work items publish to: the built-in one, with no external
# tracker (see "Built-in tracker" below).
swamp behavior create @swamp/stagecraft/tracker board \
  --global-arg prefix=team --json

# A factory, bound to its tracker. Then write a definition into it: the
# definition: and scenarios: blocks of one of the skill's examples, under
# globalArguments: in models/@swamp/stagecraft/factory/team.yaml.
# That file is the one copy of the definition; edit it there.
swamp behavior create @swamp/stagecraft/factory team \
  --global-arg tracker=board --json
swamp behavior validate team                        # swamp's own schema check
swamp behavior run team validate       # that, the graph, scenarios
# A ticket for the work, on the factory's tracker; the built-in tracker
# numbers it with its prefix: team-1.
swamp behavior run board create --input 'title=Add a list method' \
  --input 'body=Add a list method to the extension.' --input type=feature
# Claims the ticket and starts its work item, named by the ticket's id
# (team-1) and tied to the ticket, in one run. The title is kept in its run
# record: status, the summary and the studio show it beside the key.
swamp workflow run @swamp/stagecraft/start-from-ticket --input tracker=board \
  --input issue=team-1 --input factory=team
swamp behavior run @swamp/stagecraft/work-item status team-1
```

`start` also takes any unused name chosen by hand, for work with no ticket; it
warns that nothing will be published to the factory's tracker until the work
item is given a ticket. `title` is optional: a work item started without one shows its key where a title
would be. A work item with no ticket shows in the studio like any other: its
card is on the Board, with no ticket id, and its work-item page opens on
**Now**, with a **Ticket** tab that says it names no ticket. To have a ticket
behind a key you choose, file a built-in ticket under that id instead (see
"Built-in tracker").

`status` prints the stage and cycle; the `expectedStage`, `expectedCycle` and
`expectedEra` every write must pass back; each exit's readiness, with its
failures and the ids of its human-approval gates (`[human: plan-approval]`, or
`[approval not required now: regression-review]` for a conditional approval
whose `when` is false); the stage's work mode and dispatch count; and any
payload rejections. `dispatch` prints the whole dispatch packet, including the
products the stage must record and each one's schema; for a dispatch stage it
prints one ready-to-send prompt per subagent instead of the rendered prompt,
with result files under `resultDir` (a new temporary directory when omitted).
Writes are `record_artifact`, `record_evidence`, `dispatch`, `record_usage`,
`record_outcome`, `record_checkpoint`, `approve`, `decline`, `grant_override`,
`advance`, `reset`, `repin`, `retarget`, `rebind`, `hold` and `release`. Pass `--literal-inputs` on every write that
carries text (a payload, note, reason or title): without it swamp evaluates a
`${{ }}` in the text. A payload swamp did not store as received (it redacted a
secret a vault expression resolved to) is refused and not recorded; its stored
version is left unreferenced. That read-back catches only a redacted secret: any
other expression in text given without `--literal-inputs` is evaluated before
the method runs and recorded with no error, so `--literal-inputs` is what keeps
text from being evaluated. Only evidence declared `recordedBy: person` takes
`onBehalfOf`; any other product write naming a person is refused. `onBehalfOf`
is stored trimmed and lowercased, and the summary reads entries written before
the same way, so `Sam` and `sam` are one person. A person's decision written
without it (`approve`, `decline`, `grant_override`, `reset`, `repin`,
`retarget`, `rebind`, `hold`, `release`, a manual or global `advance`, or
evidence recorded by a person)
succeeds, and its output adds `no onBehalfOf: the journal names only <caller>`.
A decline's reason in `status` and `stage`, the studio's journal and tracker
notices name the person first, with the caller's principal as `via` (see
`publish` under [Linear](#linear)); the approval count still goes by
principal. Any other
refused write fails with its reason and writes nothing. Every
method but `start`, reads included, refuses a key with no work item: `no work
item '<key>' in this repository (<path>)`, with how to reach another repository
(`--repo-dir`) and the keys here that look like it, such as the qualified
key `claim` gave. It never suggests `start`, which would begin a second
work item, unless a ticket in this repository has claimed the key: then it
says so and points at the start command `claim` printed. A payload that breaks
its schema also fails, but is kept on the work item as retry feedback, before
the stored check, so only swamp's own redaction protects a secret in it. A write
that succeeds ends its output with the status that follows it, so no separate
`status` call is needed after one. By default that is the short status: each
exit with its tags and `ready` or `not ready`, the reasons that say more than
"not recorded yet" or "awaiting approval", one `needs:` line naming what is
still missing (a global exit's approval aside: its own line names it), the
rejections and tracker lines, a `next:` line (dispatch, record what the open
dispatch owes, advance on the one exit neither manual, global nor human-gated,
or a person decides) and how to get every reason. Every write takes `detail` (`short`, the default, or `full`):
`full` prints the block `status` prints, and a dispatch's whole packet indented
where `short` prints it on one line. Every dispatch prompt prints in full and
unchanged in both. A write's records are not printed (their resource specs are
`display: false`); read them with `swamp data query`. Run methods without
`--log`: swamp prints a method's output without it, and twice with it.

### What the current stage expects

`stage` is a read, like `status`: it takes no lock and writes nothing, and it
works with `--server` against a serve. It says what the work item's current
stage expects, so a driver never reads the pinned factory definition out of the
data store:

```sh
swamp behavior run @swamp/stagecraft/work-item stage team-1
swamp behavior run @swamp/stagecraft/work-item stage team-1 --input detail=full
```

- **The work**: its mode, skills and subagents, the workflow or behavior a call
  runs, and the dispatch count against the cap. Open dispatches, a park at the
  cap and a packet that cannot be built show as in `status`.
- **The prompt**: with no dispatch open, rendered as `dispatch` would send it,
  from the same packet `dispatch` builds; with one open, as that dispatch
  recorded it when it was sent, since products recorded since could change a
  prompt rendered now. A dispatch stage's subagent prompts add where to read and
  write, which only `dispatch` knows: `stage` prints the prompt they start
  with, and, once dispatched, the result path each subagent was given and,
  under `detail=full`, each subagent's prompt exactly as the open dispatch sent
  it, between the lines `dispatch` printed it with. That is the way to read a
  dispatch again: each `dispatch` is a new attempt, counted against the cap. A
  prompt the definition reads from a file (`systemPrompt: { file: ... }`) is
  the text pinned at start, filled as dispatch fills it, and `stage` names the
  file (`from prompts/plan.md`); a file edited since does not change it. The
  full form names the file of a command, constraints or skill read from one.
- **Each product** the stage declares (its artifacts, its evidence, a
  person's included, and its `resultEvidence`): who records it (a person, a
  subagent's result file you record, you, or you from a call's result), its
  contract (its schema, the built-in findings contract, both, or the built-in
  outcome contract), its payload's fields, and the version the run indexes,
  the one gates and reads judge, with whether it was recorded in this entry
  into the stage. A pending rejection shows beside it.
- **Each exit**, with every gate it checks marked met or not met, a
  conditional approval whose `when` is false as `not required now`, and a
  closed cycle limit.
- **next**: the same next step a write's short status prints.

Short, the default, prints a line per product and per exit: the prompt's length
and where it came from, not its text, and each product's top-level fields by
name and type, `*` marking a required one. `detail=full` adds the prompt as
written, the command and constraints, the call's inputs, let values and the
reads of injected products, every field nested with its description and
constraints, each gate's config and reason, and the definition's description
of each gate type and of `recordedBy: person`. A terminal work item prints
where it ended and `next: the work item is terminal; run summary`, or, while
its stage's onEnter call has not succeeded, its `onEnter:` line and `next`
naming `run_on_enter`. The view is
logged beside the text, under `stage`, for `--json`.

### The next step as data

The `next:` line is the propulsion rule's answer: the driver's own step, if
there is one, then every decision open to a person. The same answer is data, so
a workflow can branch on it without naming a factory's stages or transitions:
the `next:` line is rendered from it, so the two never disagree, and it says
nothing the line does not. `status --json` carries it as `next`, and `stage
--json` as `nextStep`; both still write nothing. The `next` method writes it as
the work item's `next` record:

```bash
swamp behavior run @swamp/stagecraft/work-item next team-1 --json
```

`next` is a read: it takes no lock and writes no run record, and it writes the
`next` record only when the answer differs from the latest one, so a driver
woken every minute writes nothing while nothing changes. A workflow step reads
it with `data.latest("team-1", "next").attributes`.

With `--input driverId=<id>` it writes that driver's own copy instead, the
record `next-<id>` (under its own `driver-next` spec), and leaves the shared
`next` record alone. A driver that acts on the answer reads its own copy, so a
`next` a person or another driver runs between two of its steps cannot change
what it acts on; the shipped drive workflows do this. The id may be anything
swamp takes in a data name: no `..`, `/`, `\` or null byte. Read it with
`data.latest("team-1", "next-" + inputs.driverId).attributes`.

```json
{
  "workItem": "team-1",
  "status": "active",
  "stage": "build",
  "cycle": 1,
  "expected": { "expectedStage": "build", "expectedCycle": 1, "expectedEra": "e-1" },
  "kind": "dispatch",
  "transition": null,
  "mode": "workflow",
  "call": { "workflow": "build-it", "behavior": null, "method": null, "inputs": { "ref": "abc1234" } },
  "resultEvidence": "build-run",
  "resultRefused": null,
  "openDispatch": null,
  "owed": [],
  "person": [{ "kind": "exit", "name": "abandon", "manual": true, "global": false }],
  "waitsOn": [],
  "hold": null,
  "problems": [],
  "text": "dispatch; or a person decides: exit abandon (manual)"
}
```

| `kind`            | The step                                                                                         | Whose    |
| ----------------- | ------------------------------------------------------------------------------------------------ | -------- |
| `advance`         | Advance on `transition`: the one ready exit that is neither manual, global nor human-gated       | driver   |
| `dispatch`        | Dispatch the stage's owed work; `call` is the call a workflow or behavior stage would send       | driver   |
| `finish-dispatch` | Finish `openDispatch`, recording what `owed` names; `call` is the call that dispatch recorded    | driver   |
| `fix-dispatch`    | The packet cannot be built: `problems` says why                                                  | driver   |
| `on-enter`        | A finished work item's onEnter call has not succeeded: run `run_on_enter`                        | driver   |
| `person`          | Only a person can go on: `person` lists every decision                                           | a person |
| `wait`            | No exit is ready and nobody can act now: `waitsOn` names what the exits wait on                  | nobody   |
| `held`            | A person holds the work item: `hold` says who, since when and why                                | a person |
| `terminal`        | The work item has finished                                                                       | nobody   |

`person` is filled beside a driver's kind too: the decisions a person may take
instead. Each is `{ "kind": "exit", "name", "manual", "global" }`, or
`approval`, `evidence` or `cycle-override` (named by the stage at its limit)
with a `name`, or `dispatch-override` named `dispatches` or `interruptions`
after the cap the park is at. `call` is null unless the stage is a workflow or
behavior stage and the step is `dispatch` or `finish-dispatch`;
`resultEvidence` is the stage's, or null. `resultRefused` is set when that
evidence has a schema of its own that refuses what the drive workflow records
(`{ "status": "succeeded" | "failed", "runId": <run id> }`), and says why;
otherwise null, and absent on a record an earlier version wrote. The answer
itself is unchanged: a person or agent may still dispatch the stage and record
a payload the schema takes. The record is a copy as of when it was written: the run record stays the authority, and every write made from it
passes its `expected` triple, so a stale copy can only make a write refused.

### Dispatches, outcomes and checkpoints

A dispatch is open until it has an outcome, set once. A product write closes
it as `succeeded`, in the same commit, when it leaves every product one of the
stage's exits needs from the work recorded since the dispatch opened (an exit
whose needs another exit's include and exceed does not count; with no exit
gating on the work's products, every one of them), and, when it sent
subagents, every product their prompts named. The dispatch is the one the
write names by `dispatchId`, or, when it names none, the stage's only open one.
`record_usage` never closes a dispatch. With two dispatches open, or one open
at the cap, `status` and `stage` say how to close one nobody will finish:

| Method / input                             | What it does                                                                                                                                                                  |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dispatch` `driverId=<id>`                 | Records who is doing the work (the actor is empty on remote workers). Optional.                                                                                               |
| `dispatch` `supersedes=<dispatch id>`      | Replaces an open dispatch of this stage and cycle, closing it as `interrupted`. Closed even when this dispatch is then refused at a cap.                                      |
| `dispatch` `exclusive=true`                | Refused, writing nothing, while another dispatch of this stage and cycle is open (the one `supersedes` names aside). Judged under the work item's lock, so of two drivers that read `dispatch` at once only one records it. |
| `record_outcome` `dispatchId` `outcome`    | `succeeded`, `failed` or `interrupted` (optional `reason`), named by id like `record_usage`. Interrupted ones count against `maxInterruptionsPerCycle`, not the dispatch cap, so closing an abandoned one frees its slot and lifts a park at the cap. Refused once the dispatch has an outcome. |
| `record_checkpoint` `dispatchId` `payload` | Saves a JSON object for an open dispatch, as often as the work likes. Only the latest dispatch of its stage and cycle takes one. Keep it small: point at large state.         |
| `open_dispatches` `driverId`               | A read, no lock: the open dispatches of the current stage and cycle, optionally one driver's.                                                                                 |

The dispatch packet carries `workItem`, `dispatchId` (the id this dispatch gets)
and `resume`: the latest checkpoint an earlier dispatch of the same stage and
cycle wrote, or null. A dispatch recorded between reading the run and
dispatching makes the packet stale, and `dispatch` refuses it with
`stale: dispatch N was recorded after this packet was built`.

A workflow or behavior stage gets those three as one input, `_stagecraft`, when
its `inputsSchema` declares that property and no literal input or passed let
value supplies it. A declaration that lists `inject` under its `properties`
also gets each injected product's record and the version the run accepted. Its
shape, with `inject`:

```json
{
  "workItem": "<key>",
  "dispatchId": 3,
  "resume": {
    "fromDispatch": 2,
    "version": 1,
    "digest": "sha256:...",
    "read": "swamp data query 'modelName == \"<key>\" && name == \"checkpoint-d2\" && version == 1' --select content --single --json"
  },
  "inject": {
    "plan": {
      "record": "artifact-plan",
      "version": 2,
      "read": "swamp data query 'modelName == \"<key>\" && name == \"artifact-plan\" && version == 2' --select content --single --json"
    }
  }
}
```

`resume` is `null` when there is no checkpoint. Without the declaration nothing
is added, because swamp refuses an input the method does not declare.

Read an injected product at the version `inject` names, never the latest: the
latest stored version can be one the run never accepted (a write refused because
swamp changed it on save, or one written before a crash). A workflow step reads
it with `data.version`:

```yaml
summary: ${{ data.version(inputs._stagecraft.workItem, inputs._stagecraft.inject.plan.record, inputs._stagecraft.inject.plan.version).attributes.summary }}
```

A behavior method runs the `read` command, or queries with the same predicate. A
required inject with no record in this era (on a first pass through its loop, or
after a reset) is absent from `inject`. `inject` is opt-in because the workflow
or method may declare `_stagecraft` strictly in its own inputs, where an added
property would be refused: list it in the stage's declaration and in the
workflow's or method's. A dispatch is refused as stale when an injected product
was recorded again after its packet was built; read the status and dispatch
again.

### Usage

A dispatch's token usage is recorded whenever the harness reports it: on its
product write when it is already in, and with `record_usage` when it arrives
later. A product write needs no usage; record the product as soon as its result
is in. On the product write, `record_artifact` or `record_evidence` takes
`dispatchId` and `usage` together (`dispatchId` alone is refused), which commit
with the product or not at all. `usage` is JSON: one object for a dispatch that sent one prompt or
none, or a list with one object per subagent, each naming its `subagent` (1 to
the number of prompts the dispatch printed). Each object takes `totalTokens`, or
`inputTokens` and `outputTokens` (or all three), and optionally
`cacheReadTokens` and `cacheWriteTokens` (together or not at all), `toolUses`,
`durationMs` and `model`. `inputTokens` is the input that was not cached, so
with the cache pair and `outputTokens` it makes up every token the provider
counted; `totalTokens`, when left out, is the parts given added up. The dispatch must belong to the current stage and
cycle. A payload its schema rejects records no usage; a refused usage writes no
product.

`record_usage` takes the same figures as inputs (`dispatchId`, `subagent`,
`totalTokens`, ...) for any dispatch, with no expectation: usage that arrived
after the product was recorded, even once the dispatch is closed and the work
item has moved on, or a dispatch that records no product. A dispatch that sent two or more prompts takes one record per
subagent, each naming it: a record with no `subagent` is refused. Each subagent,
and each dispatch with no subagents, takes usage once.

A dispatch's usage is its subagents' added up: tokens and tool uses summed,
duration the longest (they run side by side), the input/output split and the
cache pair each only when every subagent gave them. It is complete once every subagent has reported, and
partial until then. The summary and metrics count partial dispatches apart
(`dispatchesPartial`, `dispatchesPartialClosed`, `subagentsReported`,
`subagentsExpected`). A partial dispatch reads `partial: r of n subagents
reported, usage still to come`, open or closed: a closed one's missing reports
may still be recorded. `dispatchesPartialClosed` counts the partial dispatches
that are closed; `dispatchesPartialEnded`, its first name, holds the same count
for queries written against it. A dispatch recorded before usage was kept per subagent
has one record and counts as complete.

### Holding a work item

A person can hold a work item where it is, for a reason only the factory's
people know: it waits for a team decision, another ticket, or a local run. A
hold is the person's record, not a stage or a gate: it changes no stage, cycle,
gate, product or dispatch, and stagecraft gives the reason no meaning of its
own.

```bash
swamp behavior run @swamp/stagecraft/work-item hold team-4 \
  --input reason="waiting on the team's API decision" \
  --input onBehalfOf=sam --literal-inputs
swamp behavior run @swamp/stagecraft/work-item release team-4 \
  --input onBehalfOf=sam
```

While the hold stands:

- `dispatch` (a superseding one included), `advance` and `reset` are refused,
  naming who held it, since when and why, and saying to run `release` first. A
  held work item at its dispatch cap is refused for the hold and is not parked.
- Record writes (`record_artifact`, `record_evidence`, `record_outcome`,
  `record_checkpoint`, `record_usage`), `approve`, `decline` and
  `grant_override` still go through, so a dispatch already running when the hold
  lands can close, and a person can still decide a gate.
- `status` and `stage` print `HELD by <who> since <when>: <reason>` under the
  first line, and their `hold` field is `{ "reason", "since", "by" }` (null when
  not held). The next step says the work item is held and a person runs
  `release`: a driver treats a held work item as settled and leaves it.
- The factory's `waiting` method leaves it out and counts it, and the studio's
  Board hides it until **Show held** is ticked
  ([What is waiting on a person](#what-is-waiting-on-a-person),
  [The studio](#the-studio)).
- A tracker that publishes comments gets one on the hold and one on the release
  ([Publishing after each write](#publishing-after-each-write)). The ticket's
  status does not move.

`reason` is one line of at most 500 characters, kept trimmed; anyone who can
read the ticket can read it. `hold` on a held work item replaces the reason; the
same reason again writes nothing. `release` on a work item that is not held
writes nothing. Both take `expectedStage`, `expectedCycle` and `expectedEra`
(all three, or none: a hold moves nothing, so it needs no fresh status).
`onBehalfOf` is optional, as on `approve`, and anyone who can run the work
item's methods may hold or release it, the person who held it or not. Only an
active work item can be held. A hold survives `retarget` and `rebind`. Both
are ordinary method runs, so an enrolled worker that can run the work item's
methods can hold and release it without edit rights on its definition.

The hold is kept in the journal as `held` and `released` events: the latest one
decides. Wait metrics do not know about holds: a held work item at a human gate
still counts as waiting on a person there.

### Repairing a lost product reference

The run record indexes the payload version of each artifact and evidence; a
payload version it does not reference is ignored. Before swamp 20261208.220638.0,
a v2 datastore could let another clone reuse a run record version number,
so a run record version could be replaced by one that never saw a product
write. The payload (`artifact-<name>` or `evidence-<name>`) is still stored,
but the run no longer points at it, and a gate says the product `has not been
recorded`. `swamp datastore sync` cannot help: the datastore is consistent; the
run record is not.

The factory's `check_products` read lists every active work item whose run
record and payloads disagree, and writes the list as the factory's
`product-check` record (five versions are kept):

```bash
swamp behavior run team check_products --json
```

```
1 active work item(s) checked; 1 diverge from their payloads:
team-4, at stage 'plan' cycle 1:
  artifact 'plan' version 3 is referenced by nothing in the run: repairable, as recorded in stage 'plan' cycle 1 at 2026-12-08T14:02:11.418Z
  repair: swamp behavior run @swamp/stagecraft/work-item repair_products 'team-4', then again with --input apply=true
```

It reports three things, per work item:

- **referenced by nothing**: a payload record's latest version that nothing in
  the run references (its products index, any `recorded` or `repaired`
  journal event in any era, any approval's products) and that is newer than
  the version the run indexes. `repair_products` can restore these.
- **no such payload version**: a version the run indexes that cannot be read.
- **digest differs**: a version the run indexes whose stored payload has
  another digest than the one indexed.

Only the first is repaired; the other two are reported for a person to look
into. `check_products` is a read: it takes no lock, runs no work-item method,
and writes only its record. `status`, `stage` and `waiting` do not look at
payload records, so they stay as fast as before.

The work item's `repair_products` method is a dry run unless given
`apply=true`: it lists what it finds and what it would do, and writes nothing.
With `apply=true` it re-references every repairable payload in one new run
record version, with a `repaired` journal event per product. A second run finds
nothing and writes nothing.

```bash
swamp behavior run @swamp/stagecraft/work-item repair_products team-4
swamp behavior run @swamp/stagecraft/work-item repair_products team-4 \
  --input apply=true --input onBehalfOf=sam
```

A payload is repairable when all of these hold, and otherwise the dry run says
which does not:

- swamp stored it (its `createdAt`) after the current era began: a repair
  never brings back a product from before a `reset`.
- The stage the journal says the work item was in at that moment declares the
  product, and the payload passes that stage's schema. The re-referenced
  product takes that stage and cycle, and `createdAt` as its time.
- It is not older than the version the run indexes now.

The lost write's journal event is gone with it, so there is no recorded digest
to compare: the reference takes the stored payload's own digest. A review
artifact (`reviews:`) takes its subject's current version only when that
version was recorded before the review was stored; otherwise it takes none,
and `artifact-fresh` asks for the review to be recorded again. A payload
stored at the very moment of an advance belongs to the stage entered then; a
clone with a slow clock can make that the wrong one, so read the stage the dry
run names before applying.

A write refused because swamp changed the payload as it stored it (`was not
stored as received`, a vault expression's secret redacted) also leaves a
payload version nothing references, and the check lists it the same way. That
payload holds the redacted text: do not repair it; record the product again
with `--literal-inputs`, which also clears it from the check.

`kind`, `name` and `version` narrow a repair to one product (`version` with
`name`). `expectedStage`, `expectedCycle` and `expectedEra` are optional (all
three, or none), as on `hold`. A repair is maintenance, not a decision: it may
make a gate such as `artifact-exists` pass, but it does not advance, close a
dispatch or touch approvals; `onBehalfOf` is optional and kept on the event. It
goes through while the work item is held, and is refused on a finished one. A
tracker that publishes comments gets one naming the repaired product
([Publishing after each write](#publishing-after-each-write)).

A run record holding a `repaired` event cannot be read by a stagecraft older
than the release that added it, as with every new journal event.

### What is waiting on a person

One call on the factory lists every work item of it a person must act on:

```bash
swamp behavior run team waiting --json
```

It lists the work items the studio's Board marks **waiting on a person** or
**parked**, worked out by the same code, so the two never disagree:

- **waiting on a person**: an exit only a person can open, as the run's
  `awaiting` events record it. A pending approval counts only when every other
  gate of its exit passes; one in a cooldown counts from when the cooldown
  lifts; one declined and waiting on rework does not count until a product is
  recorded after the decline; a conditional approval whose `when` is false does
  not count. A manual exit counts as a decision when the agent has no way out of
  its own.
- **parked**: at the dispatch cap, or at the interruption cap, until a person
  grants a dispatch override; or at an exit whose gates all pass but whose
  target stage is at its cycle limit, or whose own `maxCycles` is used up,
  until a person grants a cycle override for the stage or the exit.

Finished work items are left out. A work item a person holds
([Holding a work item](#holding-a-work-item)) is left out too, and counted in
`heldHidden`; `--input includeHeld=true` lists it, with its `hold`. There is no
approver on a gate, so the list is of what waits on any person, not on whoever
asks.

The answer is the factory's `waiting` record, which the `--json` output carries
under `dataArtifacts` (the log shows it in words), and which
`swamp data query 'modelName == "team" && name == "waiting"' --select content --single --json`
reads back later:

```json
{
  "factory": "team",
  "asOf": "2026-11-12T10:00:00.000Z",
  "recheckBy": null,
  "items": [
    {
      "key": "team-4",
      "title": "Add a board view",
      "trackerRef": null,
      "stage": "review",
      "cycle": 1,
      "waiting": {
        "since": "2026-11-12T09:12:30.000Z",
        "exits": [
          {
            "transition": "ship",
            "to": "done",
            "manual": false,
            "gateIds": ["ship-approval"]
          }
        ]
      },
      "parked": []
    }
  ],
  "heldHidden": 0,
  "problems": []
}
```

`since` is when the earliest of the held exits became held. A park is
`{ "kind": "dispatch-cap", "count", "limit", "granted" }`, with
`"interruptions": { "count", "limit" }` when the interruption cap refused, or
`{ "kind": "cycle-limit", "transition", "to", "count", "limit", "granted" }`.
`problems` names each work item whose records could not be read or whose parks
could not be worked out: it may be waiting too. A held work item listed with
`includeHeld` carries `"hold": { "reason", "since", "by" }`.

The record is a copy at `asOf`. A cooldown can lift with nothing written, so
`recheckBy` is when the next one lifts on an exit a person will then hold; past
it, the record is not current, so run `waiting` again. Null means no lift is
ahead.

`waiting` reads with two data queries however many work items the factory has
(their run records and their pinned definitions). When an exit with gates is
closed by a cycle limit, a few more queries read the products those gates need,
for every such work item at once. It runs no work-item method and writes
only the factory's `waiting` record (five versions are kept). It is a read, so
it takes no lock: work items are written as usual while it runs. It works
against a remote serve too, with `--server <url>`, reading the serve's work
items with your login and writing the record there.

### What is waiting on a driver

`driver_turn` is the other half of `waiting`: the work items of a factory whose
next step is the driver's (`advance`, `dispatch`, `finish-dispatch`,
`fix-dispatch` or `on-enter`, by the rule above), so a sweep finds the work no
driver has picked up:

```bash
swamp behavior run team driver_turn --input driverId=sweep-team --json
```

It writes the factory's `driver-turn` record (five versions kept), as `waiting`
writes `waiting`, and like it is a read with no lock, two data queries for the
run records and their pinned definitions, and a batch of payload reads for the
products the gates judge:

```json
{
  "factory": "team",
  "asOf": "2026-12-11T10:00:00.000Z",
  "recheckBy": null,
  "items": [
    {
      "key": "team-7",
      "title": "Add a board view",
      "stage": "build",
      "cycle": 1,
      "kind": "dispatch",
      "mode": "workflow",
      "transition": null,
      "openDispatch": null,
      "resultRefused": null,
      "drivable": true,
      "since": "2026-12-11T09:58:12.000Z",
      "next": "dispatch"
    }
  ],
  "heldHidden": 0,
  "problems": []
}
```

`since` is when the step became the driver's: the open dispatch's start for
`finish-dispatch`; otherwise the work item's last change in its current era, or
a cooldown's lift after it on the exit to advance on. `drivable` says whether
the shipped drive workflow, run with the `driverId` given, takes the step: an
advance, a finished stage's onEnter call, a workflow or behavior stage's
dispatch, or a dispatch that driverId left open (drive supersedes only its
own). Without `driverId`, a `finish-dispatch` is never `drivable`. An interactive or
dispatch stage's work is an agent's, and a packet that cannot be built is a
person's or the definition's to fix, so those are listed with `drivable:
false`. So is a workflow or behavior stage whose result schema refuses what
drive records: `resultRefused` says why, and the log line ends with it. A held
work item is left out and counted in `heldHidden`. `recheckBy` is the next
cooldown lift on an active, unheld work item's exits: the list can change then
with nothing written. A finished work item is judged from its run record alone:
it is listed only while its onEnter call has not succeeded. A step that is a person's is never listed here; it
is `waiting`'s.

## Moving work items onto an edited definition

A work item pins its factory's definition when it starts, so an edit to the
factory (a gate, a cap, an exit, a prompt, an included file) reaches new work
items only. `repin` moves one work item onto the factory's current definition
where it stands: same era, stage and cycle, with every product, approval,
dispatch and override it recorded kept. The new definition's gates, caps and
exits apply from the next write. `reset` with `repin=true` is still the way to
start a work item over on the new definition.

Run it on a person's word, with `onBehalfOf`, and look first with
`dryRun=true`, which writes nothing to the work item:

```bash
swamp behavior run team-1 repin --input dryRun=true \
  --input expectedStage=review --input expectedCycle=2 \
  --input expectedEra=<era> --json
```

```
dry run: repin would move stage 'review' cycle 2 from definition sha256:3f1c9a0b2e44 to sha256:9d02be71c5aa
  review: exit 'rework' changed: gates changed
  exits that open: rework
  approvals that still count: ship-approval
```

The preview names the stages added and removed; on the current stage, each
cap, the work mode or work, each exit (added, removed, its target, manual or
gates changed), the declared products and onEnter that differ; the exits that
open or close with the change, and the exits only a person can open before and
after, when those differ; the approvals given in this stage entry that a gate
of the same id still reads, and those no gate reads any more; products recorded
here that the stage no longer declares (kept, read by no gate); and any cap the
entry already meets under the new definition, so its next dispatch or entry
needs an override. Without `dryRun` the same lines print, then the repin, then the
status under the new definition.

`repin` refuses, and writes nothing, when:

- the work item has finished (`reset` with `repin=true` takes it up again);
- the current stage is not in the new definition (the refusal names the stages
  it has), or is terminal there;
- a dispatch of the current stage entry is still open: record its products, or
  close it with `record_outcome`, then repin;
- a product recorded in the current stage entry fails the new definition's
  schema (each is named, with its errors). Products from earlier stages are not
  checked: they cannot be recorded again where the work item stands.

A held work item ([hold](#holding-a-work-item)) is repinned like any other, and
stays held: a repin moves nothing, as a hold moves nothing, so it is not one of
the writes a hold refuses. The preview names the hold, and `stale_pins` marks
the item `held by <person>; a repin keeps the hold`. Release it as before for
the work item to move on under the new rules.

A dry run that would be refused prints its preview and fails the same way. On
the definition it already follows, it says so and writes nothing; so it does
when the pinned copy, upgraded to the current definition format, is the
factory's definition, since a format change alone changes no rule.

A repin writes the new pinned copy first and commits the run record last, under
the new definition, so an interrupted repin leaves an unused copy, never a
mismatch, and the exits a person holds are noted again under the new gates. Its
journal event, `repinned`, records the copy it left (`from`: digest and pinned
version) and the one it adopted (`to`), with who ran it and for whom. The
summary and the studio's journal show it, and the work item's ticket gets one
comment saying it now follows the current definition. The stage is not entered
again: no onEnter runs, and the next publish sets the ticket status the new
definition maps the stage to. Events still unpublished at the repin are worded
from the new definition when they publish, as after a repinning `reset`.
Included files' texts move with the definition, read as a repinning `reset`
reads them (on a worker, `snapshotVersion` or the serve's refresh: see
[Included files on workers](#included-files-on-workers)). Every runtime that
reads the work item (a worker, the studio, a serve) must run a stagecraft that
knows the `repinned` event, this release or later, before a repin.

`status` (not a write's status after it) says when the factory's current
definition differs from the pinned one, where the repository can be read: `the factory's definition has changed
since this work item pinned it (now <digest>): repin adopts it where the item
stands, on a person's word; dryRun=true first shows what changes`.

### Many work items at once

The factory's `stale_pins` read lists every active work item pinned to an
older definition than its current one, where each stands, and whether `repin`
would refuse it, from the run record alone (it opens no product payload). It
writes the list as the factory's `stale-pins` record:

```bash
swamp behavior run team stale_pins --json
```

The shipped `@swamp/stagecraft/repin` workflow repins each work item that list
says would move, one at a time, then runs `stale_pins` again, so the record
names what is left and why. A work item `repin` itself refuses (a product the
new schemas refuse) fails its step without stopping the rest. `onBehalfOf` is
required; `dryRun=true` prints each preview and moves none, and an item that
would be refused fails its step there too:

```bash
swamp workflow run @swamp/stagecraft/repin --input factory=team \
  --input onBehalfOf=sam --input dryRun=true --json
swamp workflow run @swamp/stagecraft/repin --input factory=team \
  --input onBehalfOf=sam --json
```

`stale_pins` is a read: it takes no lock, runs no work-item method, and writes
only the factory's `stale-pins` record (five versions are kept).

## The studio

The studio is a local page for looking at the factories in a repo, reloaded as
their model definitions change. It is read-only. Edits come from the agent, and
the page shows them as the agent saves.

- **Design** draws a factory's definition: one row per tracker status, stages in
  flow order, each exit a port with pips for its gates (gold where a person
  decides), and every forward edge, loop back and global exit. The page runs
  stagecraft's own schema check and graph analysis on the definition, as
  `validate` does, every time the file changes. Select a stage, an exit or a
  gate to inspect it; select a finding to walk its trace on the graph and
  underline its path in the source. Stages that changed since you last looked
  are marked until you select them.
- **Inspect** shows a selected stage as every field the definition allows for
  its work mode, grouped: its value, or its default marked as the default, and
  whether it is required. Click a field's name for a box, beside the panel,
  saying what it does; click a long value, such as a prompt or a JSON Schema,
  for the whole value, a schema listed as its fields (a findings artifact with
  no schema shows the built-in findings contract). A prompt field whose value
  is a repo file's path, and each skill, opens that file; a skill is looked for
  in the repo at `skills/<name>/SKILL.md`, at the root or under a dot folder
  such as `.agents` or `.claude`. Prompts, skills and markdown files show
  rendered, with **Source** for the exact text. A product's card lists what
  reads it, grouped by stage (injects, gates, let values, reviews, ticket
  entries); a stage's resultEvidence shows among its products; and a
  stage's injected and let inputs say which stages record them; each named
  stage or exit is a link. The stage's findings head the panel. The box has
  **Copy reference** for the field's path and **Show in source**. **Describe
  every field**
  shows every description at once. Fields the mode refuses are named in one
  line, and fields left out with no default fold behind one line per group. The
  field names are one tab stop: Up and Down move between them, Right and Left
  move along a row's buttons, Enter opens the box and Escape closes it. The descriptions are the ones
  in [Stage fields](#stage-fields).
- **Copy reference** on any stage, exit, gate or finding copies one line to
  paste to the agent, naming the model definition file and the path in it, such
  as
  `models/@swamp/stagecraft/factory/team.yaml globalArguments.definition.stages.2.transitions.0 (exit submit: plan → review)`.
- **Keyboard:** the graph is one tab stop. Arrows move between stages, Enter
  steps into a stage's exits, Enter on an exit follows it to the next stage, →
  steps into an exit's gates, Esc steps back out, and `c` copies a reference.
- **Simulate** plays the factory's saved scenarios (`globalArguments.scenarios`
  in the same file) on the real engine in the browser, and plays them again
  every time the file changes, with a pass or fail for each and the steps that
  did not go as expected. Step through the frames to see the stage, its exits as
  `status` reports them (READY, PERSON or BLOCKED, with the engine's messages),
  the journal and the metrics. From any frame, **walk from here**: take an exit,
  approve or decline, override a cycle limit, wait, or record a payload a saved
  scenario uses, and the engine goes on from there. **Copy as scenario** gives
  the walk as one entry for `globalArguments.scenarios`, to paste to the agent,
  which saves it. Space plays, ← and → step.
- **Board** lists every work item started on the factory, in a column for its
  stage, in the order Design draws the stages; a work item in a stage the
  current definition no longer has gets a column of its own at the end. Finished
  stages show a count, and **Show finished** lists their work items. Each card
  shows the title (else the key), then the key on one line (in full on hover and
  focus) and the ticket's display id when it is not the key itself (the built-in
  tracker's ticket id is the key). A display id that is the key in another case
  (`SREMON-2131` for `sremon-2131`, Linear's `ABC-12` for `abc-12`) is shown in
  the key's place, once. The card also shows the time in the stage, the cycle
  when above 1, and, in words and colour: **waiting on a person** (the exits a
  person holds, as the run's `awaiting` events record them, and for how long),
  **parked** at
  the dispatch cap or by a cycle limit (an exit whose gates all pass but whose
  target stage is at its limit, or whose own limit is used up, so only a cycle
  override lets it through), and
  **stale pin** (pinned to another definition than the file's current one).
  A work item a person holds is hidden until **Show held** is ticked, and the
  count says how many are held; its card then reads **HELD by** the person, for
  how long, and the reason, with a dashed grey edge that outranks the other
  states. Its work-item page says so too.
  The factory's `waiting` method lists the same waiting and parked work items
  without the studio
  ([What is waiting on a person](#what-is-waiting-on-a-person)). Filters keep
  any of those, and search matches the key or title. A column shows
  50 cards, then **Show more**. On a first look at a factory's Board the cards
  show at once and a cycle-limit park gated on the work's products fills in
  after ("whether a cycle limit parks it is still being worked out" until then),
  so a remote serve's paced reads do not hold the Board back. The cards move as
  work items change: while a
  board is open, `serve` reads each of its work items' run record versions every
  3 seconds and tells the page when one is written, added or removed.
  **Keyboard:** each column is one tab stop; ↑ and ↓ move between its cards, ←
  and → to the next column's, Home and End to the first and last, and Enter
  opens the work item.
- **Not started**, before the first stage, lists the open tickets on the
  factory's tracker that no work item has taken yet (built-in tracker only for
  now): those in the tracker's first status (`open` by default), oldest first,
  each with its display id, title, type, how long since it was filed, and its
  relations in words ("blocked by ts-2 · parent of ts-3"). A ticket whose last
  work item finished, and which is open again, names that work item.
  **Show claimed** adds a **Claimed** column: tickets `claim` reserved a key for
  whose `start` has not run. Search matches a ticket's display id or title; the
  work-item filters leave the ticket columns empty. Every factory bound to the
  same tracker shows the same tickets. Opening a card goes to the ticket's page
  (`/f/<factory>/ticket/<id>`): the ticket as the **Ticket** tab shows it, with
  its related tickets linked, and the `swamp workflow run
  @swamp/stagecraft/start-from-ticket` command for this factory, with **Copy**. The columns
  read what the tracker recorded, never the tracker, and update as tickets are
  filed, claimed and started.
- **Work item** (`/w/<key>`, from a Board card or the bar's **go to work item**
  box, which takes a key) draws one work item on the definition it pinned, which
  may be older than the file's; a notice says so. A copy pinned at an older
  `schemaVersion` is compared upgraded, so a format change alone does not make
  it older. Stages it entered show how many times (this era), the current stage
  glows, exits it took are solid with how often, and stages it never entered are
  dimmed. **Now** shows where it waits, from the code `status` prints from: a
  person's decision and which gates, evidence a person records, the stage's
  dispatch, parked at the dispatch cap, each exit's readiness with the engine's
  own reasons, and how long it has been in the stage entry. **Timeline** is the
  journal (products, approvals and declines with the person, moves, overrides,
  dispatches, resets); ↑ and ↓ move through it, and Enter selects the entry's
  stage on the graph. **Metrics** is Simulate's, on the real run. **Ticket**,
  which a work item with a ticket opens on, shows the ticket as its tracker last
  recorded it: title, status, labels or type, assignees, created and updated
  times, its description (markdown, drawn safely: no markup or script in it
  runs), and its comments and lifecycle entries oldest first, each labelled a
  person's comment, one stagecraft posted, or an entry. Its relations (parent,
  blocked by, duplicate, related) link to the work item on the other ticket, in
  any factory, and an external ticket links out to its tracker, such as Linear.
  It is read from the tracker's records with no network call, and says when its
  copy was recorded: run the tracker's `fetch_issue` for a newer one, then
  **Refresh**. A work item with no ticket, or one the tracker has no record of
  yet, says so. **Scenario** shows this era of the run as one entry for
  `globalArguments.scenarios`, with the payloads it recorded, replays it on the
  pinned definition to say whether it ends where the run is, and notes what a
  scenario cannot carry (dispatches, dispatch overrides, retargets, an earlier
  era). It is made again when the journal grows, and says when it was made from
  a newer read of the run than the page shows. **Copy reference** gives the work
  item, its stage and the `status` command to paste to the agent. The page reads
  the work item again when it changes.
- **Addresses:** each view has its own path: `/f/<factory>/design`,
  `/f/<factory>/simulate`, `/f/<factory>/board`, and `/w/<key>` for one work
  item. `/` opens the last factory you looked at. Back and forward move between
  views. The bar's Design, Simulate and Board are links: the one shown is marked
  (a work item's page marks Board, under a "Board › key" breadcrumb), and the
  browser tab's title says where you are.

```bash
# Once per repo.
swamp behavior create @swamp/stagecraft/studio studio --json
# Logs the URL, such as http://127.0.0.1:38813/, and runs until Ctrl-C.
swamp behavior run studio serve
swamp behavior run studio serve --input port=8123   # a fixed port
```

The server listens on 127.0.0.1 only, answers only requests addressed to it from
its own page, and serves nothing but the page, each factory's model definition
file, at the path swamp's definition repository gives, the repo's studio theme
([Studio theme](#studio-theme)), and what the Board needs
of its work items, which it reads with swamp's data query
(`GET /api/work-items?factory=<name>`, `GET /api/work-items/<key>` for one, and
`GET /api/work-items/<key>/ticket` for its ticket), so it works whatever
datastore holds them. `serve` holds the studio's lock while it runs, so a second
`serve` of the same studio waits; it never takes a factory's lock. With
`server`, it shows a remote serve's factories instead; see "Reading a factory
on a remote serve" below. See [DESIGN.md](DESIGN.md), "The studio server".

### The studio in the swamp dashboard

The studio is also a swamp app, `@swamp/stagecraft-studio`
(`extensions/apps/studio` in this extension), and `serve` hosts the same
page: the same views, look and theme. Turn the app on once per repo, with
`swamp app approve @swamp/stagecraft-studio` or Enable on the dashboard's
Manage apps page, then open it from the dashboard's Apps. On a deployed
`swamp serve`, an operator approves it once, and each viewer needs `read` on
`access:swamp/apps/@swamp/stagecraft-studio`.

It asks for (`app.yaml`, platform 1.8):

| Capability     | For                                                                                          |
| -------------- | -------------------------------------------------------------------------------------------- |
| `data:read`    | work items, tickets and claims (`data.query`), and swamp's change feed                       |
| `catalog:read` | the factories and the models they name, such as their trackers (`model.search`, `model.get`) |
| `files:read`   | the files below: the definition file, the files it names, the theme                          |

Its `files:` patterns are `models/@swamp/stagecraft/factory/**/*.yaml`,
`skills/*/SKILL.md`, `.*/skills/*/SKILL.md`, `**/*.md`, `**/*.css` and
`**/*.woff2`: by file type, since a prompt file, a skill and a theme can be
anywhere in the repo. That is wider than `serve`'s own routes, which read
only files a definition names. swamp never serves an app `.git`, any `.swamp`
name, the root's `vaults/` or secret-looking files (`.env`, keys,
certificates), and refuses a path that leaves the repo. Under serve, reading
repo files also needs `read` on `access:swamp/repo-files`.

- **A factory with no readable file** (a definition kept in a datastore under
  managed config, or a viewer without the repo-files grant) shows its
  definition as swamp holds it, rebuilt from `model.get`, under a path that
  starts `(no file: swamp's model definition)`, and the built-in look.
- **Live updates.** On a deployed serve the page hears of data changes as they
  happen; the local dashboard has no change feed, so it reads every 3
  seconds. Definition files and the theme are read again every 5 seconds
  while the page is visible, each only when it changed.
- **Copy.** The dashboard does not yet let apps write the clipboard, so
  **Copy reference** and **Copy as scenario** open the text selected, for
  Ctrl+C (⌘C on a Mac). `serve` copies directly.
- **Theme.** The repo theme is the `theme` of the first studio model, by
  name, that sets one ("Studio theme"); `serve` uses its own instance's.
- **Light or dark** follows the dashboard; the studio's own switch is hidden
  there. Choices such as the factory picked last are not remembered between
  visits in the dashboard.

`serve` hosts the same page: it answers the page's app requests
(`POST /request`) from the method context, with the same file rules. Since
`serve` has no sign-in, it answers less than the dashboard grant allows: only
stagecraft's own models and records (and the trackers factories name), and of
the repo's files only the factory definitions, skills, `.css` and `.woff2`
files, and the prompt files a factory names, not every `.md` file.

### Serving the studio through a reverse proxy

To open the studio from another machine, put a reverse proxy or tunnel in front
of it and tell `serve` the origin it is published at:

```bash
swamp behavior run studio serve --input port=8123 \
  --input publicOrigin=https://studio.example.com
```

`publicOrigin` is a bare origin: scheme and host, any port, lower case, nothing
after it. An internationalized host is given in its punycode form
(`https://xn--bcher-kva.example`, not `https://bücher.example`); `serve` names
the form it wants when it refuses a value. With it, the studio also answers requests whose `Host` is that host
(a tunnel or proxy that forwards the public `Host`, such as a Cloudflare Tunnel
public hostname pointed at `http://127.0.0.1:8123`, or Traefik with
`passHostHeader: true`), and requests whose `Origin` is exactly that origin (a
proxy that rewrites `Host` to `127.0.0.1:8123`, such as Traefik with
`passHostHeader: false`). The forwarded `Host` must match the origin's host
exactly. `X-Forwarded-Host` is not read. Every other host and origin is still
refused, so a hostile name for 127.0.0.1 (DNS rebinding) and other sites' pages
are kept out as before.

The studio has no authentication. It changes nothing, but anyone who can reach
the public origin can read every factory definition and work item, and the
prompt files, skills and theme they name, so `serve`
logs a warning when `publicOrigin` is set. Put access control in the proxy
(Cloudflare Access, or Traefik basic or forward auth).

An `http://` origin works too, such as a LAN address you open from a phone, but
everything between the browser and the proxy then travels unencrypted, so put
https in front of the studio anywhere beyond a network you trust.

### Serving the studio under a path

By default the studio is served at the root of its host. To publish it under a
path on a host that serves other things, such as
`https://tools.example.com/_stagecraft`, give `serve` that path as `basePath`:

```bash
swamp behavior run studio serve --input port=8123 \
  --input publicOrigin=https://tools.example.com \
  --input basePath=/_stagecraft
```

`basePath` starts with a slash and has no trailing slash; its segments are
letters, digits, `.`, `_`, `~` and `-`. Its first segment may not be one the
studio routes itself (`api`, `assets`, `f`, `w`, `favicon.ico`). The page asks for its files, API calls
and event stream under it, and its addresses carry it, so links, reloads and
bookmarks stay under the prefix. The studio answers each request with or without
the prefix, so the proxy may strip it (Caddy `handle_path`) or pass it through
(Caddy `handle`, Traefik without a `StripPrefix` middleware). With Caddy:

```
tools.example.com {
  handle_path /_stagecraft/* {
    reverse_proxy 127.0.0.1:8123
  }
}
```

Leave `basePath` out to serve at `/` as before. It can be given with `server`
too.

### Reading a factory on a remote serve

To see the factories and work items of a deployed `swamp serve` from your own
machine, run the studio in any local swamp repo and give it the serve's URL:

```bash
swamp behavior run studio serve --input server=wss://swamp.example.com
```

`server` is a ws, wss, http or https URL with no credentials in it. The studio
then shows that serve's factories, not this repo's, and reads them with swamp's
own read commands (`swamp behavior search`, `swamp behavior get` and
`swamp data query`, each with `--server`), so every read carries your login and
your grants on that serve. swamp finds the credentials as it does for any
`--server` call: your stored login, `SWAMP_SERVER_TOKEN` or
`SWAMP_SERVER_TOKEN_FILE`, `SWAMP_CA_CERT` and `SWAMP_SERVE_EXTRA_HEADERS`. If
the first read fails (a wrong URL, no login, no grant), `serve` stops before it
listens and says why.

It only reads: it runs no method on the serve, writes nothing there and takes
no factory's lock. It reads only while a studio page is open, each read a
swamp command: the page asks every 15 seconds (serve names that pace in the
page), so a change on the serve shows within that, not at once. With no page
open it reads nothing; opening one reads at once. A failed read keeps
what was read last. The Source tab shows each factory's definition as the
serve holds it, rebuilt, not its file, and the files a definition names are
not read; the theme is this repo's. On a deployed serve, the studio app
(below) reads directly, with no pacing.

Each swamp command opens a connection to the serve, and serve allows 50 a
minute from one address, shared by everyone behind the same NAT. So the studio
runs one command at a time and starts at most 20 in any minute; a read over
that waits. If the serve rate-limits it anyway, the studio starts no command for
60 seconds, the page shows the last read with a message saying when it reads
again, and once the serve answers, the page reads what it could not. The definition comes from `swamp behavior get`
as data, so the page shows YAML written from it: the server file's comments and
layout are not shown, and the source is named `<factory> on <server>`.

`server` cannot be combined with `publicOrigin`: the studio reads with your
identity, so it answers on 127.0.0.1 only and is never published through a
proxy.

### Studio theme

A repository can give its studio one theme, so the studio shows your brand's
colours, fonts and shapes instead of swamp's. Everyone who opens that studio
sees it; each viewer still switches between light, dark and the system's
scheme. The theme is a CSS file in the repo, named by the studio's `theme`
argument:

```yaml
# models/@swamp/stagecraft/studio/studio.yaml
globalArguments:
  theme: studio/theme.css
```

The path is relative to the repo, ends in `.css`, and may not leave the repo.
The stagecraft skill installs a complete example to copy or point at,
`.claude/skills/stagecraft/references/examples/studio-theme.css`: warm paper in
light, slate in dark, a blue accent, the system font, rounded filled buttons and
underlined tabs.

**What a theme file may hold.** The studio reads it with a strict parser of its
own and accepts only:

- a `:root { … }` block, and `:root[data-theme="light"] { … }` and
  `:root[data-theme="dark"] { … }` blocks, of the theme tokens listed below
  (`--accent: #2457c5;`). A colour may be given once for both modes, as
  `light-dark(<light>, <dark>)` in `:root`, or in a mode's block. A mode the
  theme leaves out keeps the built-in value.
- `@font-face` rules for woff2 files in the repo (see Fonts).
- comments.

Anything else is dropped and reported with its line: other selectors and
properties, `@import`, `@media` and other at-rules, `url()` outside
`@font-face`, `calc()`, `!important`, backslash escapes, and any value of the
wrong kind or out of bounds. The page never gets your file as written: the
studio writes its own stylesheet from the values it accepted
(`/assets/theme.css`), so a theme cannot restyle an element, load anything from
another site, or get past the studio's Content-Security-Policy, which stays
`default-src 'self'`.

**Values by kind.**

| Kind | Takes |
| --- | --- |
| colour | `#rgb`, `#rrggbb` (and with alpha), `rgb()`, `hsl()`, `oklch()`, `transparent`, `var(--<colour token>)`, `color-mix(in srgb, <colour> [<n>%], <colour> [<n>%])`, and `light-dark(<colour>, <colour>)` in `:root` |
| length | `px` or `rem`, from 0 to the token's bound; `999px` makes pills |
| number | a plain number within the token's bounds; a `-tracking` token multiplies the built-in letter spacing, so `0` removes it |
| weight | 100 to 900 in hundreds, `normal` or `bold` |
| case | `uppercase`, `none`, `lowercase` or `capitalize` |
| font | a list of family names: a bundled face (Chakra Petch, JetBrains Mono, Orbitron), a generic family (`system-ui`, `sans-serif`, `serif`, `monospace`, `ui-sans-serif`, `ui-serif`, `ui-monospace`, `ui-rounded`, `cursive`), or a family the theme's own `@font-face` declares |
| font-role | `var(--font-display)`, `var(--font-body)` or `var(--font-mono)` |
| shadow | `none`, or up to two of `[inset] <x> <y> [<blur> [<spread>]] <colour>`, lengths in px from -40 to 40 |

**Fonts.** A theme names its own faces with `@font-face`:

```css
@font-face {
  font-family: "Brand Sans";
  src: url("fonts/brand-sans.woff2") format("woff2");
  font-weight: 100 900; /* a variable font's range, or one weight */
  font-style: normal;
}
:root {
  --font-body: "Brand Sans", system-ui;
}
```

The `url()` is a path relative to the theme file, to a woff2 file (checked by
its signature, not its name) in the repo, outside `.git` and `.swamp`, of at
most 2 MB; a theme reads at most 16 faces. The studio serves each from its own
origin, as `/assets/theme-fonts/<n>.woff2`, under a face name of its own, so a
theme cannot replace a bundled face. Every font token keeps the role's built-in
stack after the theme's names, so a face whose file is missing or refused falls
back to the built-in one, and the report says why.

**When something is wrong.** A theme never breaks the page. Each ignored
declaration, rule or font keeps its built-in value, and the rest applies; a
missing, unreadable or oversized theme file (over 64 KB) leaves the built-in
look. The studio reports what it ignored and why:

- `serve` logs it when it starts and whenever the theme changes;
- the page shows a **Theme: N notes** button beside the light/dark switch, only
  when there is something to say; a click lists the notes;
- `swamp behavior run studio check_theme` gives the same report without serving,
  for an agent writing a theme;
- `GET /api/theme` answers it as JSON.

The studio watches the theme file and its fonts while it serves: an edit shows
on open pages without restarting `serve`.

**Contrast.** Colours that carry meaning are measured against what they sit on
(WCAG 2 AA) in both modes: text and each role's ink on the panel, raised panel
and canvas at 4.5:1; each role's line colour and control borders at 3:1, and
the journal's ticks at 3:1 on the Simulate dock they sit on; button, tab and
input text on their fills, plain and picked, at 4.5:1, with a translucent fill
measured over what is behind it. A pair is measured only when the theme changes
one of its colours, and a pair below its ratio is a warning, never a refusal. A
selected tab with no underline and no fill of its own (`--tab-indicator: 0`,
`--tab-on-fill: transparent`) is reported too, since it would differ by colour
alone. The built-in palette meets every pair; a theme that sets the ticks or the
dock is warned about them.

**Through a proxy or a remote serve.** The theme's stylesheet and fonts are
served beside the page, so they work at `publicOrigin` and under `basePath`. A
studio reading a remote serve with `server` uses the theme of the studio you
run, from your repo; nothing is read from the remote serve for it.

**Finding the right token.** Open the studio, inspect an element in your
browser's developer tools, and look at the custom properties it uses: the names
are the theme tokens. Change them live there, then copy the values into your
theme file.

The tokens, with their built-in light and dark values:

<!-- theme-tokens:begin. Generated by deno task build:reference from studio_theme_tokens.ts and studio.css; edit them, not here. -->

#### Surfaces and text

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--ground` | colour | `#eef1ec` | `#030705` | The page behind everything |
| `--canvas` | colour | `#f7f9f5` | `#050b08` | The graph's canvas and code blocks |
| `--panel` | colour | `#ffffff` | `#08110c` | Panels, columns and buttons |
| `--panel-2` | colour | `#edf2ec` | `#0c1811` | Cards and raised rows on a panel |
| `--rule` | colour | `#d3ddd5` | `#17281f` | Light dividers |
| `--rule-2` | colour | `#a9bcae` | `#244034` | Card and chip borders |
| `--text` | colour | `#0e1c14` | `#e4eee8` | Body text |
| `--text-2` | colour | `#24352b` | `#cbd8d0` | Secondary text |
| `--muted` | colour | `#46594d` | `#a2b5aa` | Quiet text: unselected tabs, hints |
| `--faint` | colour | `#56695d` | `#7d9487` | The quietest text: tags, counts |
| `--hi` | colour | `#0e1c14` | `#fff` | Emphasis brighter than text |
| `--on-accent` | colour | `#ffffff` | `#021013` | Text on a filled accent |
| `--control` | colour | `#76897c` | `#4f6b5c` | A control's only edge: input and button borders (3:1) |
| `--bar-1` | colour | `#ffffff` | `#0a150f` | The header bar's top |
| `--bar-2` | colour | `#f2f5f0` | `#060d09` | The header bar's bottom |
| `--dock-1` | colour | `#f7f9f5` | `#07100b` | The docked panel's top |
| `--dock-2` | colour | `#eef1ec` | `#040906` | The docked panel's bottom |
| `--brand` | colour | `#e0408e` | `#f062a8` | The wordmark's first word |
| `--brand-2` | colour | `#0899b8` | `#22d3ee` | The wordmark's second word |

#### Meaning

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--accent` | colour | `#199e00` | `#39ff14` | The choice in effect (view, tab, toggle): borders, strokes and glows (3:1) |
| `--accent-ink` | colour | `#1b7a0c` | `#39ff14` | The choice in effect (view, tab, toggle): text (4.5:1) |
| `--accent-2` | colour | `#166a09` | `#2fd10f` | A progress bar's darker stop |
| `--highlight` | colour | `#0d96aa` | `#22d3ee` | Focus, hover, selection, links, changes: borders, strokes and glows (3:1) |
| `--highlight-ink` | colour | `#0a6f80` | `#22d3ee` | Focus, hover, selection, links, changes: text (4.5:1) |
| `--success` | colour | `#199e00` | `#39ff14` | A good state: ready, passed, all clear: borders, strokes and glows (3:1) |
| `--success-ink` | colour | `#1b7a0c` | `#39ff14` | A good state: ready, passed, all clear: text (4.5:1) |
| `--warning` | colour | `#dc6505` | `#fb923c` | Warnings, stale notes, parked cards: borders, strokes and glows (3:1) |
| `--warning-ink` | colour | `#b04a0c` | `#fb923c` | Warnings, stale notes, parked cards: text (4.5:1) |
| `--danger` | colour | `#f64646` | `#f87171` | Errors, blocked exits, refusals: borders, strokes and glows (3:1) |
| `--danger-ink` | colour | `#bb2424` | `#f87171` | Errors, blocked exits, refusals: text (4.5:1) |
| `--danger-text` | colour | `#9a1c1c` | `#fbc4c4` | Text in an error box |
| `--person` | colour | `#af7f03` | `#fbbf24` | Where a person decides: human gates, waits: borders, strokes and glows (3:1) |
| `--person-ink` | colour | `#8a5a00` | `#fbbf24` | Where a person decides: human gates, waits: text (4.5:1) |
| `--person-wash` | colour | `#fbf3df` | `#120e04` | The background of a person's notice |
| `--person-text` | colour | `#6e4800` | `#f5d98a` | Text on the person wash |
| `--loop` | colour | `#ed4598` | `#f062a8` | Loops back, overrides, stale pins: borders, strokes and glows (3:1) |
| `--loop-ink` | colour | `#b3226b` | `#f062a8` | Loops back, overrides, stale pins: text (4.5:1) |

#### Work modes

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--mode-interactive` | colour | `#0d96aa` | `#22d3ee` | Interactive stages: borders, strokes and glows (3:1) |
| `--mode-interactive-ink` | colour | `#0a6f80` | `#22d3ee` | Interactive stages: text (4.5:1) |
| `--mode-dispatch` | colour | `#ed4598` | `#f062a8` | Dispatch stages: borders, strokes and glows (3:1) |
| `--mode-dispatch-ink` | colour | `#b3226b` | `#f062a8` | Dispatch stages: text (4.5:1) |
| `--mode-workflow` | colour | `#199e00` | `#39ff14` | Workflow stages: borders, strokes and glows (3:1) |
| `--mode-workflow-ink` | colour | `#1b7a0c` | `#39ff14` | Workflow stages: text (4.5:1) |
| `--mode-behavior` | colour | `#61920c` | `#bef264` | Behavior stages: borders, strokes and glows (3:1) |
| `--mode-behavior-ink` | colour | `#4a7310` | `#bef264` | Behavior stages: text (4.5:1) |
| `--default-tag` | colour | `#61920c` | `#bef264` | The DEFAULT tag on a field: borders, strokes and glows (3:1) |
| `--default-tag-ink` | colour | `#4a7310` | `#bef264` | The DEFAULT tag on a field: text (4.5:1) |

#### Journal ticks

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--tick` | colour | `#56695d` | `#7d9487` | A plain journal tick |
| `--tick-record` | colour | `#3d91a0` | `#1d7180` | A recorded product |
| `--tick-override` | colour | `#a97f21` | `#8a6a14` | An override |
| `--tick-move` | colour | `#42974a` | `#1f7a2a` | A move between stages |
| `--tick-wait` | colour | `#7a8880` | `#5a6a62` | A wait |
| `--tick-refused` | colour | `#d46262` | `#b93939` | A refused move |

#### Effects

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--glow` | number (0 to 1) | `.7` | `1` | How far glows spread: 0 for none, 1 for full |

#### Fonts

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--font-display` | font | `"Orbitron", "Chakra Petch", ui-sans-serif, sans-serif` | same | Headings, tabs and the wordmark |
| `--font-body` | font | `"Chakra Petch", ui-sans-serif, system-ui, sans-serif` | same | Body text |
| `--font-mono` | font | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | same | Code, data, keys and buttons |

#### Shape

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--radius` | length (0 to 32px) | `0px` | same | Corners of panels, cards, columns and floating boxes |
| `--control-radius` | length (0 to 999px) | `0px` | same | Corners of buttons, inputs, switches and tabs (999px: pill) |
| `--chip-radius` | length (0 to 999px) | `0px` | same | Corners of chips, tags and badges (999px: pill; Board badges, which wrap, round at most 6px) |
| `--control-border-width` | length (0 to 3px) | `1px` | same | The border of buttons, inputs and switches |
| `--panel-shadow` | shadow | `none` | same | Cards and columns: none is flat |

#### Headings and labels

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--heading-font` | font-role | `var(--font-display)` | same | Section headings' font: var(--font-display), body or mono |
| `--heading-case` | case | `uppercase` | same | Section headings: uppercase, none, lowercase or capitalize |
| `--heading-tracking` | number (0 to 3) | `1` | same | Section headings' letter spacing, times the built-in |
| `--label-case` | case | `uppercase` | same | Small labels (field tags, journal kinds, facts) |
| `--label-tracking` | number (0 to 3) | `1` | same | Small labels' letter spacing, times the built-in |

#### Tabs

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--tab-font` | font-role | `var(--font-display)` | same | Tabs and the view switch: var(--font-display), body or mono |
| `--tab-weight` | weight | `700` | same | Tab labels' weight |
| `--tab-case` | case | `uppercase` | same | Tab labels: uppercase, none, lowercase or capitalize |
| `--tab-tracking` | number (0 to 3) | `1` | same | Tab labels' letter spacing, times the built-in |
| `--tab-text` | colour | `var(--muted)` | same | An unselected tab's text |
| `--tab-on-text` | colour | `var(--accent-ink)` | same | The selected tab's text |
| `--tab-on-fill` | colour | `transparent` | same | The selected tab's fill |
| `--tab-indicator` | length (0 to 4px) | `2px` | same | The selected tab's underline: 0 for none |
| `--tab-indicator-color` | colour | `var(--accent)` | same | The selected tab's underline |

#### Buttons and switches

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--button-font` | font-role | `var(--font-mono)` | same | Buttons' font: var(--font-mono), body or display |
| `--button-weight` | weight | `400` | same | Buttons' weight |
| `--button-case` | case | `none` | same | Buttons: none, uppercase, lowercase or capitalize |
| `--button-fill` | colour | `var(--panel)` | same | A button's fill |
| `--button-fill-2` | colour | `var(--panel-2)` | same | A row button's fill (actions, scenarios, the factory list) |
| `--button-text` | colour | `var(--text)` | same | A button's text |
| `--button-border` | colour | `var(--control)` | same | A button's border |
| `--button-shadow` | shadow | `none` | same | Buttons: none is flat |
| `--button-hover-border` | colour | `var(--highlight)` | same | A button's border under the pointer |
| `--button-hover-text` | colour | `var(--highlight-ink)` | same | A button's text under the pointer |
| `--button-on-fill` | colour | `color-mix(in srgb, var(--accent) 8%, transparent)` | same | A pressed button's or picked option's fill |
| `--button-on-text` | colour | `var(--accent-ink)` | same | A pressed button's or picked option's text |
| `--button-on-border` | colour | `var(--accent)` | same | A pressed button's border |

#### Inputs

| Token | Kind | Light | Dark | What it styles |
| --- | --- | --- | --- | --- |
| `--input-fill` | colour | `var(--panel)` | same | A text field's fill |
| `--input-text` | colour | `var(--text)` | same | A text field's text |
| `--input-border` | colour | `var(--control)` | same | A text field's border |

<!-- theme-tokens:end -->

## Included files on workers

A work item started in a workflow step placed on an enrolled worker cannot read
the files its factory includes: the worker's directory is an empty dispatch
directory. It reads their texts from the factory's `snapshot` record, which
holds, for the definition as written then (its digest), each included file's
path, digest and text. The record is written only when the files or the
definition differ from the latest one, by the factory's `validate`, its
`snapshot` method (the shipped `@swamp/stagecraft/snapshot` workflow runs it)
and every `start`, `repin` or repinning `reset` in the repository. A worker's
`start` (and a `repin` or repinning `reset`):

- with `snapshotVersion` (an integer input), pins that snapshot, verified, when
  it is the factory's latest and was taken for its current definition; an older
  version is refused, naming the latest. A step before the start, with no
  placement (so on the serve), runs the snapshot workflow and passes
  `${{ data.latest(<factory>, "snapshot").version }}`.
- else, when the worker host sets `SWAMP_SERVE_URL`, runs the snapshot workflow
  on that serve first (a child swamp, as a write's publish does, at most 60
  seconds), then pins the snapshot, verified.
- else, or when that refresh fails (a serve that needs a token refuses a step's
  call), pins the latest snapshot taken for the current definition, unverified,
  with why. The start's output says so, and so do `status` and the studio's
  work-item page.

A snapshot taken for another version of the definition, or none, is refused:
run `validate` where the repository is. Measured on swamp 20261119 with a local
serve and an enrolled worker, a worker start that refreshes through the serve
takes about a second; the refresh itself about 0.4 s on a v2 or a v3 datastore.

## Summary and metrics

`summary` is a read that prints the work item's timeline, per era, and its
metrics as markdown. The `@swamp/stagecraft/work-item-summary` report runs after
it and stores the same markdown, with the metrics and timeline as JSON:

```bash
swamp behavior run @swamp/stagecraft/work-item summary <key>
swamp report get @swamp/stagecraft/work-item-summary --model <key>
```

Every write also stores a `metrics` record on the work item: time in each stage
and cycle, rework (re-entries, review rounds, declines, rejected payloads),
waits at human stops (including a park at the dispatch cap, ended by a dispatch
override), dispatches and retries (an interrupted dispatch is not a retry) with
how each ended, overrides, and token usage, marked attested, with partial
dispatches counted apart. It is computed from
the run record alone and names the journal version it was computed from. A
dashboard reads every work item's metrics in one query:

```bash
swamp data query 'modelType == "@swamp/stagecraft/work-item" && name == "metrics"' --json
```

If a metrics write failed, or the work item has not committed since metrics were
introduced, `rebuild_metrics` rewrites the record from the run:

```bash
swamp behavior run @swamp/stagecraft/work-item rebuild_metrics <key>
```

See [DESIGN.md](DESIGN.md), "Summary and metrics", for how each metric is
derived.

### The metrics record

The `metrics` record is a contract you can build on: a swamp app, a report, a
workflow or a spreadsheet can read it without reading stagecraft's code. The
tables below describe every field.

**Compatibility.** `schemaVersion` names the record's shape. Within one schema
version, fields are only added: none is renamed, removed or given a new
meaning. A change that would do any of those bumps `schemaVersion`. So a
consumer should:

- check `schemaVersion` and refuse a version it does not know;
- ignore fields it does not know, since a later release may add some;
- read a field that is absent as not known, never as zero. A record written
  before a field was added has no such field until the work item's next write,
  or until `rebuild_metrics` rewrites it.

**Usage per visit.** Each stage visit (one entry into a stage; a rework re-entry
is a new visit with the next `cycle`) carries the usage of the dispatches made
in it. A dispatch keeps the visit it was made in, so usage recorded later with
`record_usage`, after the work item moved on, is counted on that visit. The
summary of each era, and of the whole work item, adds up the same dispatches,
so its usage is the sum of its visits'.

**Tokens, not prices.** Stagecraft records tokens only. `inputTokens` is input
that was not cached; `cacheReadTokens` is input read from the provider's prompt
cache and `cacheWriteTokens` input written to it; with `outputTokens` the four
are every token the provider counted, which is what a price table charges for.
Bring your own rates.

**Zero, or not reported.** A usage sum is always a number, `0` when nothing was
reported, and comes with a count of the dispatches it covers. The cache figures
cover `dispatchesWithCache` of `dispatchesWithUsage`: all of them is complete,
fewer is partial, and `0` means not known (the harness gave no cache figures),
not that nothing was cached. The input/output split works the same way with
`dispatchesWithSplit`. Per model, `recordsWithSplit` and `recordsWithCache`
count usage records (one per subagent), not dispatches.

**Reading it.** Every work item's latest record, in one query:

```bash
swamp data query 'modelType == "@swamp/stagecraft/work-item" && name == "metrics"' --json
```

A swamp app granted `data:read` sends the same predicate with `data.query`;
each result's `attributes` is the record:

```ts
const reply = await request("data.query", {
  predicate: 'modelType == "@swamp/stagecraft/work-item" && ' +
    'name == "metrics" && isLatest',
  limit: 200,
});
```

A workflow step or a report reads one work item's record with CEL, as
`data.latest("<key>", "metrics").attributes`, for example
`data.latest("<key>", "metrics").attributes.summary.usage.totalTokens`.

<!-- metrics-fields:begin. Generated by deno task build:reference from metrics_schema.ts; edit the descriptions there, not here. -->

#### The record

A work item's metrics record.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `schemaVersion` | always `1` | The record's schema version. Fields are only added within one version; a breaking change bumps it. |
| `key` | text | The work item's key. |
| `externalRefs` | map of name to text | Tracker ids, as on the work item. |
| `factory` | text | The factory the work item started in. |
| `definition` | object | The factory definition the work item is pinned to. |
| `definition.digest` | text | The pinned definition's content digest. |
| `definition.version` | whole number, optional | The version of the pinned copy; absent on older work items. |
| `status` | one of `active`, `terminal` | The work item's status. |
| `stage` | text | The current stage. |
| `journalVersion` | whole number | The length of the journal these metrics were computed from. |
| `startedAt` | time (ISO 8601 text) | When the work item started. |
| `endedAt` | time (ISO 8601 text) or null | When it reached a terminal stage; null while active. |
| `durationMs` | whole number or null | Start to end; null while active. |
| `eras` | list of [each era](#each-era) | Every era, in order. |
| `summary` | [a summary](#a-summary) | Every era together. |

#### Each era

One era: from the start or a reset until the next.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `era` | text | The era's id. A reset starts a new era. |
| `startedAt` | time (ISO 8601 text) | When the era began: the start, or a reset. |
| `endedAt` | time (ISO 8601 text) or null | When it reached a terminal stage or was reset; null while running. |
| `endedBy` | one of `terminal`, `reset` or null | How the era ended; null while running. |
| `durationMs` | whole number or null | The era's length; null while running. |
| `visits` | list of [each stage visit](#each-stage-visit) | Every stage visit in the era, in order. |
| `waits` | list of [each wait](#each-wait) | Every wait in the era: finished ones in the order they ended, then those still running in the order they began. |
| `dispatches` | list of object | Dispatches per stage entry that had any. |
| `dispatches[].stage` | text | The stage. |
| `dispatches[].cycle` | whole number | The stage's cycle. |
| `dispatches[].dispatches` | whole number | Dispatches in the stage entry. |
| `dispatches[].retries` | whole number | Those after the first, not counting interrupted ones. |
| `dispatches[].outcomes` | [dispatch outcomes](#dispatch-outcomes) | How dispatches ended. |
| `overrides` | list of object | Overrides granted in the era, in order. |
| `overrides[].kind` | one of `cycle`, `dispatch` | The override's kind. |
| `overrides[].stage` | text | The stage it was granted for. |
| `overrides[].transition` | text, optional | For a cycle override on an exit with its own maxCycles: the exit of the stage. Absent: the grant is for entering the stage. |
| `overrides[].at` | time (ISO 8601 text) | When it was granted. |
| `summary` | [a summary](#a-summary) | Counts and times over an era, or over the whole work item. |

#### Each stage visit

One entry into a stage.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `stage` | text | The stage entered. |
| `cycle` | whole number | Which entry into the stage this is in the era, from 1. A rework re-entry is a new visit with the next cycle. |
| `enteredAt` | time (ISO 8601 text) | When the work item entered the stage. |
| `leftAt` | time (ISO 8601 text) or null | When it left; null while the stage is current, and for a terminal stage. |
| `durationMs` | whole number or null | Time in the visit; null while it is running, and for a terminal stage. |
| `leftBy` | text or null | The transition taken out, or `reset`. |
| `terminal` | true or false | Whether the stage is terminal. |
| `usage` | [a usage block](#a-usage-block) | Usage of the dispatches made in this visit (same era, stage and cycle). Usage recorded after the work item left, with record_usage, is counted here too: a dispatch keeps the visit it was made in. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |

#### Each wait

A period in which work was held only by a person.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `kind` | one of `exit`, `dispatch-override` | `exit`: an exit of the stage held only by a person; `dispatch-override`: the stage's next dispatch parked at its dispatch cap until a person grants a dispatch override. |
| `stage` | text | The stage the work item waited in. |
| `cycle` | whole number | The stage's cycle. |
| `transition` | text or null | The exit waited on; null for a dispatch-override wait. |
| `manual` | true or false | Whether the exit is manual. |
| `gateIds` | list of text | The exit's human-approval gates pending. |
| `from` | time (ISO 8601 text) | When the wait began. |
| `until` | time (ISO 8601 text) or null | When it ended; null while still waiting. |
| `durationMs` | whole number or null | The wait's length; null while still waiting. |
| `endedBy` | one of `approved`, `declined`, `overridden`, `advanced`, `reset`, `cleared` or null | `approved` / `declined`: a decision on one of its gates released it; `overridden`: a dispatch override released a parked dispatch; `advanced`: the work item moved on; `reset`: a reset ended it; `cleared`: the exit stopped needing a person for another reason; null: still waiting. |

#### A summary

Counts and times over an era, or over the whole work item.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `stages` | map of name to [stage totals](#stage-totals) | Totals per stage, keyed by stage name. |
| `rework` | object | Rework. |
| `rework.reentries` | whole number | Entries into a stage after its first, in the era. |
| `rework.reviewRounds` | map of name to object | Per artifact the factory definition declares with `reviews`, keyed by its name. |
| `rework.reviewRounds.<name>.reviews` | text | The artifact it reviews. |
| `rework.reviewRounds.<name>.rounds` | whole number | Versions recorded of the reviewing artifact. |
| `rework.declines` | whole number | Human-approval declines. |
| `rework.rejections` | whole number | Payloads refused by their schema. |
| `waits` | object | Waits on a person. |
| `waits.count` | whole number | Waits, per exit. |
| `waits.open` | whole number | Waits still running. |
| `waits.timeMs` | whole number | Time covered by finished waits; waits at once count once. |
| `dispatches` | object | Dispatches. |
| `dispatches.count` | whole number | Dispatches. |
| `dispatches.retries` | whole number | Dispatches after the first in a stage entry, not counting interrupted ones. |
| `dispatchOutcomes` | [dispatch outcomes](#dispatch-outcomes) | How dispatches ended. |
| `overrides` | object | Overrides granted. |
| `overrides.cycle` | whole number | Cycle overrides granted, for entering a stage or for an exit's own limit. |
| `overrides.dispatch` | whole number | Dispatch overrides granted. |
| `usage` | [a usage block](#a-usage-block) | Token usage over a set of dispatches. Stagecraft records tokens only, never prices. |

#### A usage block

Token usage over a set of dispatches. Stagecraft records tokens only, never prices.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `totalTokens` | whole number | Tokens over every dispatch with usage: each dispatch's totalTokens when reported, else every part it reported added up (input, output, cache read, cache write). |
| `inputTokens` | whole number | Uncached input tokens, over the dispatches counted in dispatchesWithSplit. |
| `outputTokens` | whole number | Output tokens, over the dispatches counted in dispatchesWithSplit. |
| `dispatchesWithSplit` | whole number | Dispatches that reported inputTokens and outputTokens (for a dispatch with subagents: every subagent did). |
| `cacheReadTokens` | whole number | Input tokens read from the provider's prompt cache, over the dispatches counted in dispatchesWithCache. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `cacheWriteTokens` | whole number | Input tokens written to the provider's prompt cache, over the dispatches counted in dispatchesWithCache. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `dispatchesWithCache` | whole number | Dispatches that reported cacheReadTokens and cacheWriteTokens (for a dispatch with subagents: every subagent did). Cache figures are complete when this equals dispatchesWithUsage, partial when it is less, and not known when it is 0. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `toolUses` | whole number | Tool uses, over the dispatches that reported them. |
| `durationMs` | whole number | Reported duration, over the dispatches that reported it. A dispatch's duration is its longest subagent's, since its subagents run side by side. |
| `byModel` | map of name to [usage on one model](#usage-on-one-model) | Usage per model, keyed by the model name each record gave, or `unknown`. |
| `dispatchesWithUsage` | whole number | Dispatches with any usage recorded. |
| `dispatchesPartial` | whole number | Of dispatchesWithUsage, those where some subagents have not reported yet: their figures are in the totals but are not final. |
| `dispatchesPartialEnded` | whole number | The same count as dispatchesPartialClosed, under its first name, kept for queries written against it. |
| `dispatchesPartialClosed` | whole number | Of dispatchesPartial, those that are closed (an outcome is recorded). Their missing reports may still come, since a driver records the product first and usage when it arrives. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `subagentsReported` | whole number | Over the partial dispatches: the subagents that have reported. |
| `subagentsExpected` | whole number | Over the partial dispatches: the subagents those dispatches sent. |
| `dispatchesWithoutUsage` | whole number | Dispatches with no usage recorded. |
| `withoutUsageByMode` | map of name to whole number | Dispatches without usage by their stage's work mode. An interactive dispatch normally has none: nothing reports the driver's own tokens. |
| `attested` | always `true` | Always true: usage is reported by whoever did the work, not measured. |

#### Usage on one model

Usage on one model.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `totalTokens` | whole number | Tokens on this model: each record's totalTokens when reported, else every part it reported added up (input, output, cache read, cache write). |
| `inputTokens` | whole number | Uncached input tokens, over the records counted in recordsWithSplit. |
| `outputTokens` | whole number | Output tokens, over the records counted in recordsWithSplit. |
| `cacheReadTokens` | whole number | Input tokens read from the provider's prompt cache, over the records counted in recordsWithCache. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `cacheWriteTokens` | whole number | Input tokens written to the provider's prompt cache, over the records counted in recordsWithCache. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `dispatches` | whole number | Dispatches that used this model. A dispatch whose subagents ran on several models counts once for each. |
| `records` | whole number | Usage records on this model: one per subagent that reported, or one for a dispatch with a single record. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `recordsWithSplit` | whole number | Of records, those that reported inputTokens and outputTokens. Counts records, not dispatches. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |
| `recordsWithCache` | whole number | Of records, those that reported cacheReadTokens and cacheWriteTokens. Counts records, not dispatches. Added in stagecraft 2026.12.09.1: a record written before then has no such field, which means not known, never zero. |

#### Dispatch outcomes

How dispatches ended.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `succeeded` | whole number | Dispatches closed as succeeded. |
| `failed` | whole number | Dispatches closed as failed. |
| `interrupted` | whole number | Dispatches closed as interrupted (abandoned, or superseded). |
| `open` | whole number | Dispatches with no outcome yet, in the stage entry the work item is in now. |
| `none` | whole number | Dispatches with no outcome in a stage entry the work item has left, which never will have one. |

#### Stage totals

One stage's totals.

| Field | Type | Description |
| ----- | ---- | ----------- |
| `visits` | whole number | Entries into the stage. |
| `reentries` | whole number | Entries after the first. |
| `timeMs` | whole number | Time in finished visits. |
| `open` | true or false | Whether a visit is still running (never for a terminal stage). |

<!-- metrics-fields:end -->

## Built-in tracker

`@swamp/stagecraft/tracker` keeps tickets in swamp data, for a project with no
external tracker. It makes no network call, unless a [peer](#relations-to-another-tracker)
is a swamp serve. Keep one instance per project. See [DESIGN.md](DESIGN.md), "The
built-in tracker".

```bash
swamp behavior create @swamp/stagecraft/tracker board --json
# In the printed definition file, set globalArguments:
#   prefix: cue                 # ticket ids are cue-1, cue-2, ...; default: the instance's name, cut to 12
#   statuses: [open, in_progress, shipped, closed]   # the default
#   types: [bug, feature, security]                  # the default
swamp behavior run board create --input title="Board shortcuts" \
  --input body="Keys for the board." --input type=feature
swamp behavior run board claim --input issue=cue-1 \
  --input factory=team
swamp behavior run board publish --input workItem=<key>
```

Ticket ids are `<prefix>-<n>`: `prefix` is lowercase letters, digits and `-`, at
most 12 characters, and `n` is counted per prefix in the tracker's own data (a
`counter-<prefix>` record). A new counter starts above the highest number any
ticket or work item with that prefix already has, so a recreated tracker never
reuses an id; a name one of its own tickets or any model already has is passed
over. Two built-in trackers with one prefix can still both file the same id, and
`claim` then qualifies the second work item's key. The counter is unique within
one swamp repository's data: clones with separate data can each file `cue-5`.
Changing the prefix affects only new tickets. A ticket's `issue-<id>` record is
the ticket itself. A new ticket starts in the first status, and a ticket may
move between any two statuses; `statuses` keys are also the status names, so a
factory definition's status keys name them directly. It keeps lifecycle entries
and the ticket type, so `publish` writes entries for a factory definition that
declares them, and `set_type` sets a type by hand. A ticket has assignees, swamp
usernames: `publish` assigns your stored login's user when it delivers the work
item's start. `prefix`, `statuses` and `types` are the instance's own settings:
a factory definition names only the kind of tracker (`builtin` unless it says
otherwise), and a factory names the instance with `--global-arg
tracker=board`.

Every tracker relates tickets the same way, by stable id:

```bash
swamp behavior run board relate --input issue=<parent> \
  --input type=parent_of --input to=<child>
swamp behavior run board unrelate --input issue=<parent> \
  --input type=parent_of --input to=<child>
```

`type` is `parent_of` (`issue` is the parent), `blocked_by` (`issue` waits on
`to`), `related_to` or `duplicate_of` (`to` is the canonical). Relating again,
or removing what is absent, writes nothing, and `workItem` with `journalVersion`
makes either idempotent through the ledger. Every tracker refuses the same
relations: a second parent, a parent cycle, a second canonical, a duplicate of a
duplicate, and a duplicate that has duplicates of its own. `fetch_issue` reports
a ticket's relations, each with its direction; `related_to` is read with one
too. The built-in tracker keeps them on both tickets.

### Relations to another tracker

On the built-in tracker, `to` may name a ticket in another tracker as
`<tracker>:<id>`, for `blocked_by` and `related_to`:

```bash
swamp behavior run ops-tracker relate --input issue=ops-18 \
  --input type=blocked_by --input to=devswamp:devswamp-25
swamp behavior run ops-tracker unrelate --input issue=ops-18 \
  --input type=blocked_by --input to=devswamp:devswamp-25
```

The relation is kept on this ticket only, since the other tracker may not be
writable from here: the other ticket shows nothing, unless you run `relate` there
too. It is recorded whether or not the other tracker can be read. When it can, the
relation is kept under the ticket's stable id; when not, it is kept as written,
with a warning that prints the `unrelate` to run if it was a typo. `unrelate` never
contacts the other tracker. `parent_of` and `duplicate_of` are refused, because
their rules need both tickets. Built-in ids and swamp model names cannot contain a
`:`, so a local id is never read as a reference. Other trackers keep to their own
tickets.

`<tracker>` is the other tracker's instance name. One in this repository needs no
configuration. Any other is a **peer**, named in this instance's `peers`, which is
read at `relate` and `fetch_issue` and at nothing else, so `claim` and `publish`
never contact one. A peer's name is the tracker's instance name there, unless its
`instance` says otherwise, so two peers can both be called `board` there. A peer
named the same as this instance is that peer: only a bare id is then a local ticket:

```yaml
globalArguments:
  peers:
    devswamp: { repo: /work/devswamp } # another repository on this machine
    platform: # a swamp serve
      server: wss://swamp.example.com
      token: ${{ vault.get(secrets, platform-swamp-token) }}
```

- **`repo`** is an absolute path, so it reads as unresolved on a machine or remote
  worker that does not have it. It grants nothing the user running swamp cannot
  already read.
- **`server`** is a `ws`, `wss`, `http` or `https` URL, read with `swamp data query
  --server`. **`token`** is optional, and comes from a vault: use it wherever no one
  is logged in, such as workers and CI. Without it, swamp's stored login for that
  URL is used (`swamp auth server-login`). A token is sent only over TLS or to this
  machine. A token that can read a server's data can read all of it, so give this
  one its own token. Serve allows 50 connections a minute per address, and a
  `fetch_issue` makes one per external relation, or two when the first does not find
  the ticket by name.
- A peer's URL comes from a definition, so its swamp is given none of your serve
  settings from the environment. It keeps only your swamp account and where swamp
  keeps its files; every other `SWAMP_` variable is left out.

`fetch_issue` and the `fetch-issue` workflow write what the ticket's relations are
known to be to a `relations-<id>` record, beside the ticket, for every relation,
local and external. A ticket that has never had a relation gets no record:

```bash
swamp data query 'modelName == "ops-tracker" && name == "relations-ops-18"' \
  --select content --single --json
```

```json
{
  "issue": "ops-18",
  "checkedAt": "2026-11-05T12:00:00.000Z",
  "relations": [
    {
      "type": "blocked_by",
      "direction": "outgoing",
      "issue": "devswamp:devswamp-25",
      "display": "devswamp:devswamp-25",
      "external": true,
      "state": "resolved",
      "status": "in_progress"
    }
  ]
}
```

An `unresolved` entry has a `reason` instead of a `status`, and a `detail`:
`no_peer`, `unreachable`, `auth`, `rate_limited`, `not_found`, `timeout`,
`bad_answer` or `unsupported_runtime`. A peer that is a snapshot of another tracker,
such as Linear, adds `fetchedAt`, when that snapshot was taken. A relation to a
deleted ticket stays `not_found` until someone runs `unrelate`. The record is a last
read: run `fetch-issue` again before acting on it. Reads stop after 10 seconds each
and 30 seconds a call, since the tracker's lock is held meanwhile.

**stagecraft applies no rule of its own to a relation.** `claim` and `publish` do
the same whatever a ticket is blocked by, and the record reports each status by
name without saying whether it means finished. Whether a blocker stops work is the
factory's to decide, in its stages, and what happens to the tickets a ticket
blocks when its work ends is the factory's too, in its terminal stages' onEnter
calls: see
[`respect-dependencies.yaml`](.claude/skills/stagecraft/references/examples/respect-dependencies.yaml).

To mark a duplicate, which also closes it (Linear closes a duplicate itself):

```bash
swamp behavior run board mark_duplicate --input issue=<duplicate> \
  --input primary=<primary>
```

`mark_duplicate` moves no work. A duplicate takes none: `claim` refuses it,
naming the primary, and `publish` refuses a work item still at work on it until
a driver moves the work, by `retarget` onto the primary or the definition's
duplicate exit. A stage's `tracker.duplicate` (`on: { approve: <gate> }`,
`record`, `field`) has `publish` do the same marking when that human-approval
gate is approved, with the primary's stable id read from the recorded product's
field. See [DESIGN.md](DESIGN.md), "Duplicates".

### Filing a ticket under an id you choose

`create` takes an optional `id`, for a ticket that matches one somewhere else,
such as a Jira ticket:

```bash
swamp behavior run board create --input id=SREMON-2131 \
  --input title="Alert on queue depth" --input body="..." --input type=feature
swamp behavior run board claim --input issue=SREMON-2131 \
  --input factory=team
```

The ticket shows the id as written (`SREMON-2131`) in `claim`, `fetch_issue`
and the studio. Its stable id and its work item's key are the id lowercased
(`sremon-2131`), and any case finds the ticket. The id is letters, digits, `-`
and `_`, starts with a letter or digit, has a letter, and is at most 64
characters. `create` refuses an id that a ticket on any tracker or a work item
already has, and one in the tracker's own `<prefix>-<n>` form, which the counter
numbers. The counter is neither read nor moved, so the tracker's next numbered
ticket is unaffected.

The id is a label, not a link. The built-in tracker never reads, updates or
links to the other system's ticket, and nothing keeps their status, comments or
title in step. If stagecraft later gets a tracker for that system, its `claim`
of `SREMON-2131` finds the key `sremon-2131` taken by the built-in ticket's
work item, so it qualifies the new key (`sremon-2131-<instance>`), and a work
item never moves from one tracker to another.

## Linear

`@swamp/stagecraft/linear` connects a Linear workspace. Keep one instance per
workspace; its API key comes from a vault. See [DESIGN.md](DESIGN.md),
"Trackers".

```bash
swamp vault create local_encryption secrets
swamp vault put secrets linear-token          # prompts for the key
swamp behavior create @swamp/stagecraft/linear linear --json
# In the printed definition file, set globalArguments:
#   apiToken: ${{ vault.get(secrets, linear-token) }}
#   statuses: { open: Todo, in_progress: In Progress, shipped: Done, closed: Canceled }
#   teamId: <the team create files issues in>
#   prefix: abc                 # the team's short name; keys are ABC-12 as-is: abc-12
#   types: { bug: Bug, feature: Feature }
swamp behavior run linear fetch_issue --input issue=ABC-1
swamp behavior run linear create --input title="A new issue" \
  --input body="What and why." --input type=bug
swamp behavior run linear publish --input workItem=<key>
swamp behavior run linear assign --input issue=<UUID>
```

The API key needs write access, and may be limited to the teams the factory
files in. `teamId` is the team's UUID, not its key (ENG). A new issue starts in
the team's default status, often Backlog, until `publish` moves it.

`fetch_issue` prints the issue's UUID and the `externalRefs` to start a work
item with, and records the issue's assignee. `comment` and `set_status` take the
UUID; given `workItem` and `journalVersion`, a repeat of the same pair writes
nothing to Linear. `create` files an issue in the `teamId` team. Linear has no
issue type, so `types` maps each type to a label name, matched exactly among the
team's and the workspace's labels; an unmapped type, or a label the team cannot
use, is refused. `relate` and `unrelate` (see "Built-in tracker") take UUIDs:
`parent_of` sets the child's parent, `blocked_by` is Linear's blocks read the
other way, and Linear may move an issue marked a duplicate to its own Duplicate
status, which swamp does not undo; Linear moves it back out when the relation is
removed. Up to 250 relations of each kind are read per issue.

`publish` assigns the issue to the API key's owner when it delivers the work
item's start: every Linear write acts as that user, and no swamp login maps to a
Linear user. A Linear issue has one assignee, so a person already assigned is
replaced, and the log names them. It tries once, and if it cannot it warns and
goes on. `assign` assigns by hand, to the key's owner or, with
`--input user=<Linear user id>`, to someone else; assigning the one already
assigned writes nothing.

`publish` replays a work item's journal to the issue its `externalRefs` name (to
a tracker that keeps lifecycle entries, with a factory definition that declares
them, it writes those instead of comments): a comment for each event a person
needs (the start, each stage entered, approvals, waits at a human stop, a park
at the dispatch cap and the dispatch override that ends it, resets, a hold and
its release, the finish), and the status when the stage's status key changes. A
hold's comment carries its reason in code formatting, unless the reason has a
backtick or a double quote: then it says the reason is in the work item's
status. A hold is not a lifecycle entry, so a definition that publishes entries
does not send it. An approval, decline, dispatch override, hold or release
names who made it: the person given as `onBehalfOf`, as given
and in code formatting, with the caller's principal after it when there is one
(``**team-12**: `sam` (via user:poller) approved `ship-approval` in
**review**.``); the principal alone when no person was named; and `an
unidentified caller` when neither is known. `onBehalfOf` is not verified, and a
name that could break the comment (over 64 characters, or with a backtick, a
double quote, or a control, separator or invisible character) reads `a person
named by the caller` instead. Every work-item write runs
it (see [Publishing after each write](#publishing-after-each-write)); it
delivers only what is new, and after a failure a re-run picks up where it
stopped. It is the only writer of a work item's ticket status, and it runs only
on the tracker instance the work item's factory was bound to at start. The work
item's `status` reads that instance's publish cursor, with no network call, and
says `tracker '<instance>' behind by N event(s)` while `publish` has events to
deliver. A status move the tracker refuses (a key missing from the instance's
`statuses` argument, say) fails the publish but does not hold back later events:
they are still delivered, the next publish retries only the move, and `status`
says `tracker '<instance>' could not move the ticket to '<key>'` and why until
it lands.

## Publishing after each write

A work-item write that records journal events (every write but `status`,
`summary`, `rebuild_metrics` and `open_dispatches`) publishes them before it
prints its status, on each tracker instance with events waiting: the one the
work item is bound to and any a rebind left that it still owes events. For a
tracker stagecraft ships (the built-in tracker, Linear) it runs that
instance's `publish` in its own process, through swamp's `runModel`, with
`quiet`, so the tracker's own log lines stay out of the write's output, and
with `timeLimit: 30` and `requestTimeout: 10`: the publish takes at most 30 s,
each request to the tracker at most 10 s. Every tracker stagecraft ships takes
those two `publish` arguments, in seconds: past `timeLimit` the request in
flight is cut off and publish fails, keeping what it delivered;
`requestTimeout` replaces each request's own 30 s. The built-in tracker makes no
request and ignores them. Run by hand, `publish` has neither. For a tracker written as
a separate extension it runs `@swamp/stagecraft/publish-work-item` with the
swamp binary running the method, on the method's repository. A write that records events and is then refused (a dispatch
parked at the dispatch cap, a payload rejected and kept as retry feedback)
publishes them before the refusal. The write's output has one line for each
publish, after the write's own line:

- `published to tracker '<instance>'`;
- `publish to tracker '<instance>' failed: <reason>`, with the status's
  `behind by` or `could not move the ticket` line after it;
- `publish to tracker '<instance>' did not finish in 30s; ...`: a publish
  through `runModel` ran past its 30 s, and the request in flight was cut off;
  the next publish carries on from what it delivered. A tracker that does not
  answer at all costs one request's 10 s and prints the failed line instead;
- `publish to tracker '<instance>' did not finish in 90s; ...`: the
  publish-work-item run (a tracker written as a separate extension, or a write
  on a worker) ran past its bound (above swamp's 60 s lock timeout) and was
  stopped, and the next publish carries on from what it delivered;
- `not published to tracker '<instance>': <reason>`: it could not run.

A publish that fails, runs past its bound or cannot run never fails the write,
which is recorded before it starts. The logged structured status carries the
same as `publish` (`instance`, `outcome`, `reason`). A work item with no ticket
on its tracker, or with nothing waiting, runs no publish and prints no line.

The factory's `publish` argument turns it off: `manual` leaves every publish to
you, and `after-write`, the default, is the same as leaving it out.

```bash
swamp behavior create @swamp/stagecraft/factory team \
  --global-arg tracker=board --global-arg publish=manual --json
```

A repository on a v3 datastore (`format: 3`) takes one writing process at a
time, so nothing else can write while the write runs. A tracker stagecraft ships
publishes in the write's own process there, as everywhere. A tracker written as
a separate extension publishes through the serve `SWAMP_SERVE_URL` names, when
it is set (the serve takes the publish itself); with no `SWAMP_SERVE_URL`, it
publishes in the write's own process too, through the publisher's `publish`
method, bounded the same way (30 s, 10 s a call). swamp refuses that for a
tracker installed from the registry in another collective (swamp #4997): the
write says it did not publish and why, and you run publish after it. A tracker
in the repository's own extensions, or added with `swamp extension source add`,
publishes.

On an enrolled worker (a workflow step placed there) the method has no
repository, so it publishes through the serve `SWAMP_SERVE_URL` names. A step
sees the worker process's environment, so set it on the worker host: the serve
passes its other variables to each dispatch but not its `SWAMP_` ones. swamp
gives a step none of the worker's credentials, so against a serve that needs a
token (`--auth-mode token` or `oauth`) the publish fails authentication and the
write says so. Without `SWAMP_SERVE_URL` the write says it did not publish. In
either case the write is recorded, and a workflow that places work-item writes
on workers publishes with an unplaced step after them, which runs on the serve:

```yaml
  - name: publish
    dependsOn: [{ job: writes, condition: { type: completed } }]
    labels: {}
    steps:
      - name: publish
        task:
          type: workflow
          workflowIdOrName: "@swamp/stagecraft/publish"
          inputs: { tracker: board, workItem: "${{ inputs.key }}" }
```

## When a work item finishes: onEnter

A terminal stage may declare `onEnter`: a swamp workflow or behavior method that
stagecraft runs once when a work item enters the stage, by whichever path it
takes, a global transition such as `abandon` included. It is how a factory does
its own cleanup when work ends, such as releasing the tickets this one blocks;
stagecraft applies no rule of its own about what that cleanup is.

```yaml
- id: abandoned
  terminal: true
  tracker: { status: closed }
  onEnter:
    workflow: { name: clear-dependents }
    inputsSchema:
      type: object
      properties:
        _stagecraft: { type: object }
```

`onEnter` takes one of `workflow` or `behavior`, with the same `inputs`,
`passAsInputs`, `let` and `inputsSchema` as a stage's work call; its `let`
values are CEL over the same run data, such as
`item.externalRefs["builtin"]`. Only terminal stages take it: a stage that is
not terminal does its on-entry work as its own work. When the `inputsSchema`
declares `_stagecraft`, the call gets:

| Field            | What it holds                                                          |
| ---------------- | ---------------------------------------------------------------------- |
| `workItem`       | The work item's key                                                    |
| `factory`        | Its factory                                                            |
| `stage`, `cycle` | The terminal stage and the entry into it                               |
| `transition`     | The transition that entered it (`abandon`, `finish`)                   |
| `trackerStatus`  | The stage's `tracker.status` key, or null                              |
| `ticket`         | `{ tracker, kind, ref }`: the tracker instance and the ticket, or null |
| `idempotencyKey` | `<workItem>:<era>:<stage>:<cycle>`, the same on every retry            |

**When it runs.** After the advance that enters the stage is committed and
published, in the same `advance` call, so the ticket already shows the new
status. The finish never waits on the call: a call that fails, runs past its
bound or cannot run leaves the work item finished. The advance prints a line
for it, after its publish lines:

- `onEnter: ran <workflow name | behavior name method>`;
- `onEnter: <target> failed: <reason>; run run_on_enter to try again`;
- `onEnter: <target> did not finish (...)`: past 30 s for a behavior in the
  write's process, 90 s for a child swamp, as a publish is bounded;
- `onEnter: <target> did not run: <reason>`, naming what runs it.

Each attempt is journaled as an `on_enter` event (`succeeded`, `failed`,
`timed_out` or `not_run`, with its reason). The ticket gets nothing for it.

**Where it runs**, by the same routes as a publish. A behavior method runs in
the write's own process through `runModel`, on v2 and v3 and through a serve; a
behavior pulled from another collective's extension, which swamp will not run
that way (swamp #4997), runs in a child swamp instead. A workflow runs in a
child swamp process on the repository (v2), or through the serve
`SWAMP_SERVE_URL` names (v3, enrolled workers). A local v3 repository with no
serve has one writer, the write itself, so a workflow call does not run there,
and neither call runs on a worker with no `SWAMP_SERVE_URL`: the advance says
so and names `@swamp/stagecraft/run-on-enter`, which runs the call at top
level, and which a workflow that places writes on workers runs as an unplaced
step after them:

```bash
swamp workflow run @swamp/stagecraft/run-on-enter --input workItem=team-7
```

**Until it succeeds.** `status` and `stage` print an `onEnter:` line for a
terminal stage that declares one: `succeeded`, or what the last attempt came to
and `run run_on_enter`; their next step names `run_on_enter` instead of
`summary`. The studio's timeline shows each attempt.

```bash
swamp behavior run @swamp/stagecraft/work-item run_on_enter team-7
```

`run_on_enter` runs the call again for the stage entry the work item is in,
with the same `idempotencyKey`, and journals how it went. Once it has
succeeded, `run_on_enter` runs nothing and says so, so running it twice is
safe; a reset that brings the work item back to the stage is a new entry, with
a new key, and runs it again. Delivery is at least once: a crash after the call
succeeded but before its outcome was journaled, or two `run_on_enter` at once,
can run it twice, so a call that must not repeat uses `idempotencyKey` to tell.
`run_on_enter prepare=true` writes the due call to the work item's
`on-enter-call` record and runs nothing, and `record=succeeded|failed` with
`key` journals a call run elsewhere: the run-on-enter workflow's two halves.

The serve and every enrolled worker must run a stagecraft that knows the
`on_enter` event: an older one cannot read a work item that has one. See
`respect-dependencies.yaml` among the examples, with its
`workflows/clear-dependents.yaml`, for a factory that releases the tickets an
ended one blocks.

## Driving work items unattended

A swamp workflow on swamp serve drives work items with no session: serve wakes
it on a schedule (it never runs a schedule twice at once, and claims each fire
once across instances) or on a signed webhook, and stagecraft's repeat-safe
writes, its dispatch caps and its human gates keep it in bounds. The shipped
`@swamp/stagecraft/drive` workflow is the wake-one-work-item call:

```bash
swamp workflow run @swamp/stagecraft/drive --input workItem=team-7 \
  --input driverId=sweep-team
```

It runs `next --input driverId=<its driverId>` and acts on that driver's own
record, `next-<driverId>`; drive-call reads the same one. Neither reads nor
writes the shared `next` record, so a person or another driver running `next`
meanwhile changes nothing they act on, and `status` and `stage --json`, which
compute the answer live, are unaffected; nor does drive keep the shared record
current any more, so a reader of `data.latest(item, "next")` runs `next`
itself. Because the `driverId` names a record, one with `..`, `/` or `\` is
refused: drive fails at its first step, naming the rule (2026.12.11.1 took
any id; change such an id, and close a dispatch left open under the old one
with `record_outcome`). Then, by the record's `kind`:

- **advance**: advances on `transition`, passing the record's `expected` triple.
- **dispatch**, on a workflow or behavior stage: dispatches with `driverId` and
  `exclusive=true`, then runs `@swamp/stagecraft/drive-call`.
- **finish-dispatch**, when the open dispatch's `driverId` is its own: one
  driverId runs once at a time, so its open dispatch is one a run left behind
  when it died. It dispatches again with `supersedes=<id>`, which closes the dead
  one as `interrupted` (counted against `maxInterruptionsPerCycle`, so a restart
  loop parks), then runs drive-call.
- **on-enter**: runs `@swamp/stagecraft/run-on-enter`.
- Anything else writes nothing: a person's step, `wait`, a held or finished work
  item, a packet that cannot be built, an interactive or dispatch stage's
  dispatch (an agent's), and another driver's open dispatch. Nor does a
  workflow or behavior stage whose result schema refuses what drive-call
  records (the record's `resultRefused` says why): drive would run the call
  and then fail to record it. `driver_turn` lists such a stage as not
  drivable, and the factory's `validate` warns about it. A dispatch an
  earlier version left open on such a stage stays open: close it with
  `record_outcome`.

drive-call runs the call the open dispatch recorded, as a top-level step of its
own run: a workflow stage's workflow with its inputs, or a behavior stage's
method on its behavior. It is a workflow of its own because swamp reads a
step's method name when its workflow starts, and drive-call starts after drive
has dispatched. Then it records the stage's `resultEvidence` with the built-in
outcome contract's fields, `status` (`succeeded` or `failed`, by whether the
call's step succeeded) and `runId`, closes the dispatch with `record_outcome`
when that record left it open, runs `next` again, and advances when the answer
is the driver's `advance`. `runId` is drive-call's own run: the call's run for
a behavior, and the run that started a workflow, whose nested run id a parent
workflow cannot read yet. A stage whose `resultEvidence`
declares its own schema must accept a payload of just those two fields, or
drive leaves the stage alone (above). A failed call is recorded,
and the exits decide what comes next; drive itself fails only when one of its
own writes is refused. Finally drive runs `next` once more, so its record says
where the work item stands. At most one dispatch per run: a sweep takes the
next stage on its next fire.

Woken again with nothing changed, drive writes nothing to the work item, its
`next-<driverId>` record included. A driver's first wake after the work item
moved under another driver writes its own record once, to catch up. Run it from a schedule over `driver_turn`, as the
skill's example `workflows/sweep.yaml` does:

```yaml
trigger:
  schedule: "0 * * * * *"
jobs:
  - name: list
    steps:
      - name: list
        task:
          type: model_method
          modelIdOrName: team
          methodName: driver_turn
          inputs: { driverId: sweep-team }
  - name: drive
    dependsOn: [{ job: list, condition: { type: succeeded } }]
    steps:
      - name: drive
        forEach:
          item: it
          in: ${{ data.latest("team", "driver-turn").attributes.items.filter(i, i.drivable) }}
        allowFailure: true
        task:
          type: workflow
          workflowIdOrName: "@swamp/stagecraft/drive"
          inputs: { workItem: "${{ self.it.key }}", driverId: sweep-team }
```

or from a webhook that names the work item, such as CI finishing. Give each
trigger its own `driverId`: drive takes an open dispatch under its own id for
dead, so two triggers sharing one could supersede each other's live work. That
is also what a webhook delivered twice does, since both deliveries share the
trigger's id: the second may take the first's open dispatch for dead and
supersede it. The worst case is bounded: the call runs twice, the first
dispatch closes as `interrupted` (counted against
`maxInterruptionsPerCycle`), and nothing takes a wrong step, since every write
passes the `expected` triple. The two deliveries also share the driver's
record, so an advance one of them would take can be left for the next wake. stagecraft does not detect duplicates (it would
need a liveness signal it does not have); drop repeated deliveries at the
webhook if a call must not run twice. Two drives of different driverIds woken
at once on one work item dispatch once; the other is refused
(`exclusive: dispatch <id> ... is open`) and writes nothing. It works on v2
and v3 datastores, and as a local `swamp workflow run` as well as on serve: on
a local v3 datastore the workflow is the one writer, and every call runs as one
of its steps. Dispatch (subagent) and interactive stages are an agent's: drive
leaves them to one, and a behavior stage that calls `@swamp/agent-runner` is
how a factory runs agent work with no session.

## Start from a ticket

`@swamp/stagecraft/start-from-ticket` starts a work item from a ticket in one
run: it claims the ticket, then starts the key the claim reserved, tied to the
ticket and with its title:

```bash
swamp workflow run @swamp/stagecraft/start-from-ticket --input tracker=board \
  --input issue=ext-12 --input factory=team
```

Its claim is the claim workflow's, under the same run, and its last step runs
the work item's `start` by type and key, so swamp creates the work item. When
the ticket's work item is at work already, that step is skipped and the claim
names the key and stage; a refused claim fails the run at its check and starts
nothing. Run again after a failure, it starts the same reservation.

A plain `start` of a key a ticket has claimed on the factory's tracker takes the
ticket from the claim when given no `externalRefs`, and says so
(`ticket ext-12 from its claim on tracker 'board'`). Refs that name another
ticket on that tracker are refused, naming the claim, and so is a factory other
than the one the key was claimed under. So the start command `claim` prints, and
a start typed by hand, both tie the work item to its ticket. A start that would
leave the work item with no ticket on the factory's tracker warns that nothing
will be published there.

Every tracker adapter has `claim`, which reserves the key and makes sure the
same ticket never starts two work items at once:

```bash
swamp behavior run board claim --input issue=ext-12 \
  --input factory=team
```

With no work item for the ticket, `claim` reserves a key, the ticket's id as a
key: `ext-12` for a built-in ticket, `abc-12` for Linear's `ABC-12`, and the
instance's `prefix` before a number-only id (`ops-2711` for `#2711`). A later
work item on the same ticket adds a number (`abc-12-2`). When another work item
already has the name, or another ticket in the repository
has reserved it, which happens when two trackers share a prefix or a key
was started by hand, the tracker instance's name qualifies it (`abc-12-linear`,
then `abc-12-linear-2`); if that is taken too, `claim` refuses and says to give
one tracker another prefix. A work item that never started does not count: the
empty instance swamp makes when a method runs under a key before it is claimed
leaves the key free. `claim` records the key in the adapter's ticket index
(`ticket-<stable id>`), and prints the work-item `start` command to run, with
the ticket's `externalRefs` and title. The record is written before the work
item starts, so if anything fails in between, `claim` again hands back the same
key and command. If the reserved factory no longer loads, claiming with another
factory moves the reservation to it under the same key. Once the work item has
started, `claim` names it and its stage. Once it has finished, the ticket can
claim a new one; the record keeps the earlier keys. A work item `retarget` moved
to another ticket counts as finished here, and the retarget's publish moves the
index to the new ticket. So does a work item a rebind moved to another
tracker ([Moving work to another tracker](#moving-work-to-another-tracker)). `factory` is needed only when a new key is
reserved. `--input dryRun=true` reports the ticket's work item, or that it has
none, and writes nothing. `claim` never writes to the tracker, and a refused
claim writes nothing. A repeat claim refreshes only the ticket's snapshot, not
the index record, so read the key with
`swamp data query 'modelName == "board" && name == "ticket-ext-12"' --select content --single --json`.
See [DESIGN.md](DESIGN.md), "Start from a ticket".

A work item started without its ticket is given it by `retarget`, finished or
not: `externalRefs` naming the ticket on the factory's tracker, with its other
refs kept. A finished work item takes only that, its first ticket on its
tracker, never a move from one ticket to another. The retarget's publish sends
the ticket the whole journal, as if the work item had started with it: a note
that it was linked late, every event, and the status of the stage it is in. It
also points the ticket's index record at the work item, so a later `claim` of
the ticket sees it (and, once it has finished, reserves a new key).

## Tracker workflows

stagecraft ships workflows that drive any tracker the same way, the trackers it
ships and one written as a separate extension alike. Each takes the instance a
factory is bound to as `tracker` (a tracker stagecraft ships, or a publisher):

| Workflow                         | Inputs                                                    | Does what                    |
| -------------------------------- | --------------------------------------------------------- | ---------------------------- |
| `@swamp/stagecraft/publish`      | `workItem` (optional)                                     | `publish-work-item` for that work item, or for each with events waiting |
| `@swamp/stagecraft/publish-work-item` | `workItem`                                           | the tracker's `publish`      |
| `@swamp/stagecraft/start-from-ticket` | `issue`, `factory`                                   | `claim`, then the work item's `start` ([above](#start-from-a-ticket)) |
| `@swamp/stagecraft/claim`        | `issue`, `factory` (optional), `dryRun` (optional)        | `claim`                      |
| `@swamp/stagecraft/create`       | `title`, `body` (optional), `type`                        | `create`                     |
| `@swamp/stagecraft/fetch-issue`  | `issue`                                                   | `fetch_issue`                |
| `@swamp/stagecraft/mark-duplicate` | `issue`, `primary`                                      | `mark_duplicate`             |
| `@swamp/stagecraft/rebind`       | `workItem`, `issue`, `reason`, the expectations, `onBehalfOf` (optional) | moves a work item to this tracker ([below](#moving-work-to-another-tracker)) |
| `@swamp/stagecraft/adopt`        | `workItem`, `issue`                                       | rebind's first step          |
| `@swamp/stagecraft/conformance`  | `statusNames`, `createType`, `missing`, and per capability `entryStatus`, `entryTypes`, `user` | checks the tracker contract |

```bash
swamp workflow run @swamp/stagecraft/publish --input tracker=board \
  --input workItem=cue-1
```

`publish` with no `workItem` lists, by key, every work item with events waiting
on the instance: those bound to it, and those a rebind moved off it that still
owe it events. It runs `publish-work-item` for each in turn; one that fails does
not stop the rest, and a last step fails the run naming each work item still
behind. The exception is a tracker that does not answer: once a work item's
publish fails with an `upstream` failure (a timeout, a refused or dropped
connection, a 5xx, a reply that cannot be read), `auth` or `rate_limited`, the
sweep skips the work items after it rather than wait out the same timeout for
each, and fails with `tracker '<instance>' did not answer (<reason>), so the
sweep stopped after <key>. Not delivered: <keys>.` After an `auth` failure it
says `refused its credentials` instead of `did not answer`, and after a
`rate_limited` one `is rate limiting requests`. The skipped work items are
untouched; run publish again once the cause is fixed. A ticket the tracker
cannot find (`not_found`) or a request it refuses (`invalid`) fails only that
work item. An `upstream` failure on a single ticket (a 500 for that issue)
also stops the sweep; the rest stay behind for the next one. With a `workItem`, it refuses one bound to another tracker or with no
ticket on this one, as the tracker's `publish` does. Each work item's run prints
its own rounds, so a sweep over many work items prints a long log.

Every other run is rounds. In each, the instance's `round` method records the
answers to the last round's tracker calls and plans the next; the tracker's `operate` then
makes each write, in order and each only after the one before succeeded, and
the read the round needs. A workflow cannot loop, so its rounds are written out
to a bound (12 for publish, 100 for conformance), and a last step fails the run
with the reason if it stopped (a tracker error, a refused work item) or did not
finish; run it again and it carries on from what was delivered. Its writes are
those of the method it stands for, in the same order. Every tracker model, and
the publisher, has `round`; every tracker model has `describe` and `operate`.
The publisher also has `publish`: the same run in its own process, calling the
tracker's `operate` through `runModel`, which a write runs on a v3 datastore
with no serve. To publish by hand, run the workflow.
See [DESIGN.md](DESIGN.md), "Planned rounds".

## Moving work to another tracker

A work item stays on the tracker its factory was bound to when it started: a
later change to the factory's binding moves only new work. To move work in
flight as well (a team moving from the built-in tracker to Linear, or to a
tracker written as a separate extension, such as built-in tickets that mirrored
Jira ones), first move the factory: change its definition's `tracker.kind` and
its `tracker` argument to the new instance, and run `validate`. Then rebind each
work item:

```bash
swamp workflow run @swamp/stagecraft/rebind --input tracker=linear \
  --input workItem=ops-1 --input issue=ABC-12 \
  --input reason="the team moved to Linear" \
  --input expectedStage=review --input expectedCycle=1 --input expectedEra=<era>
```

`issue` is the ticket on the new tracker, by stable id or display id; the
expectations are the ones `status` prints. The workflow runs four steps, each
only after the one before succeeded, except that the new ticket is published
whether or not the old one was:

1. `adopt` (`@swamp/stagecraft/adopt`) reads the ticket and points its ticket
   index record at the work item, marked as adopting, before the work item names
   it. A `claim` of the ticket from then on is refused, naming the rebind under
   way, so no second work item starts there. It is refused for a ticket another
   work item has (reserved, active or adopted), a duplicate ticket, a finished
   work item, and a work item already on that tracker.
2. The work item's `rebind` replaces the tracker it is pinned to and its
   `externalRefs` together, in one `rebound` journal event. It is refused unless
   the factory is bound to the named tracker and that tracker passes the check
   `validate` makes; also for a finished work item, stale expectations, the
   tracker it is already on, refs with no stable id for the new tracker, and an
   empty reason. The pinned factory definition stays, so the stages do not
   change.
3. `publish` on the old tracker sends the old ticket what it had not been sent,
   moves its status only as far as the stage the work item was in, and leaves a
   note naming the new tracker and ticket. Nothing after the rebind reaches it.
4. `publish` on the new tracker leaves a note naming the old tracker and ticket
   and the stage, then every later event, and sets the current stage's status.
   The ticket's history starts at the rebind; earlier entries stay on the old
   ticket. It also drops the adopting mark from the ticket index.

From then on, publish the work item on the new tracker. `publish` on the old one
still runs, and reports it up to date once the old ticket has its note. `claim`
on the old ticket counts the work item as moved, as after a retarget, and claim
on the new one names it. `status` counts the new tracker's lag from the rebind,
and names the old tracker too until its ticket has the note. If the `rebind` step
is refused (stale expectations, say), run the workflow again with fresh ones. If
a publish step failed, run the workflow again: once the move is made, `adopt`
and `rebind` write nothing and both publishes run. A ticket adopted for a rebind
that finished elsewhere (another ticket, a third tracker) or never landed before
the work item finished is free to claim. Every
tracker takes notes as comments, so any tracker, built-in, shipped or written as
a separate extension, can be rebound to or from. A rebind across kinds does not
change a factory definition that reads `item.externalRefs` under a fixed kind
(a duplicate gate's CEL, say): that definition is the team's to update. See
[DESIGN.md](DESIGN.md), "Rebinding".

## A tracker written as a separate extension

A tracker for a system stagecraft does not ship (Jira, GitHub Issues, an
in-house system) can be its own extension, sharing no code with stagecraft: a
model with two methods, `describe` (what the tracker is: its name, the contract
version it meets, its capabilities) and `operate` (one operation, its answer
written as a record). [TRACKERS.md](TRACKERS.md), shipped with stagecraft, is
the guide, with every operation's request and result; `examples/notes-tracker`
in stagecraft's repository is a working example.

stagecraft reaches it through `@swamp/stagecraft/publisher`, which keeps the
delivery ledger, the publish cursor, the ticket index and ticket snapshots:

```bash
swamp behavior create @acme/notes-tracker notes --json
swamp behavior run notes describe
swamp behavior create @swamp/stagecraft/publisher notes-pub \
  --global-arg tracker=notes --json
# In the printed definition file, set globalArguments:
#   statuses: { in_progress: doing, shipped: done }   # status keys to the tracker's names
#   prefix: n                  # leads a number-only ticket id in a key; default: the instance's name
```

A factory definition for it names the tracker by the name it described itself
by, `tracker: { kind: notes }` (any lowercase name not taken by a tracker stagecraft
ships), and the factory binds to the publisher:
`--global-arg tracker=notes-pub`. `validate` and `start` refuse the binding
unless the instance is a publisher whose tracker described itself under that
name and the contract version this stagecraft speaks (1). Then every tracker
workflow takes `--input tracker=notes-pub`.

`@swamp/stagecraft/conformance` checks a tracker against the contract through
its `operate`: the same checks stagecraft's own trackers pass, one call at a
time. It files and changes tickets, so run it against a tracker kept for
testing.

## swamp-club Lab (swamp-club team only)

The swamp-club Lab tracker is for the swamp-club team's own repositories. It
drives swamp-club Lab issues and needs a swamp-club team account, so it is not
an option for anyone else: use the built-in tracker or Linear. It is not in the
published `@swamp/stagecraft` package; the swamp-club team runs it from this
repository's source.

`@swamp/stagecraft/swamp-club` connects a swamp-club server, for the swamp-club
team. It uses the same key as swamp and issue-lifecycle: the `apiKey` global
argument if set, otherwise `SWAMP_API_KEY`, otherwise your `swamp auth login`
(whose key is only ever sent to the server you logged in to). Status moves past
open or closed, assignment, attestations, lifecycle entries, the type and the
team check need an admin key. A Lab issue's id is only a number, so a work item
claimed from it is keyed with the instance's `prefix` global argument (default:
the instance's name): `lab-2631`. See [DESIGN.md](DESIGN.md), "The swamp-club
Lab adapter".

```bash
# swamp-club team only
swamp behavior create @swamp/stagecraft/swamp-club lab --json
swamp behavior run lab fetch_issue --input issue=2631
swamp behavior run lab create --input title="A new issue" \
  --input body="What and why." --input type=bug
swamp behavior run lab set_status --input issue=2631 --input status=triaged
swamp behavior run lab assign --input issue=2631
swamp behavior run lab post_attestation \
  --input attestation="$(cat /tmp/attestation-<SHA>.json)"
swamp behavior run lab set_type --input issue=2631 --input type=bug
swamp behavior run lab team_member --input issue=2631
swamp behavior run lab thank_author --input issue=2631
```

For the swamp-club team: `publish` assigns the issue to your stored login's user
when it delivers the work item's start, so you need not run `assign`; it tries
once, and if it cannot (no login, a login for another server) it warns and goes
on. `assign` is for assigning someone else, or by hand. `assign` without
`username` assigns your stored login's user, and only on the server that login
is for. It drops, and names, any assignee no longer on swamp-club's team, since
swamp-club refuses the whole list otherwise. `comment` posts a ripple. Statuses
only move forward, one step at a time, which `set_status` walks for you; moving
back is refused. `publish` works as it does for Linear (above), and skips a
status move the issue cannot make, such as back to `triaged` after a reset,
rather than failing. For a factory definition that declares tracker entries it
writes lifecycle entries instead of ripples, and the type (`setsType`) and the
pull request (`linkPr`, the issue's `githubPrUrl` and `githubPrNumber`, a later
one replacing it) an entry reads just before it; it is the only writer of a work
item's status, type and pull request link. `claim` refuses an issue that
issue-lifecycle drives in the repository (an instance `issue-<N>`), even a
finished one. `post_attestation` posts an attestation built elsewhere
(`deno task build-attestation`), and posting the same one again for a commit
writes nothing. `create` files an issue of type feature, bug or security
(platform needs an admin key) and records it from swamp-club's reply.
`fetch_issue` records the issue's body, type, author and ripples too. `set_type`
sets the type by hand. `team_member` says whether the issue's author is on
swamp-club's team, failing rather than guessing when a lookup fails. `relate`
and `unrelate` (see "Built-in tracker") take issue numbers; `blocked_by` needs
an admin key, as do relations on another user's issues, and `duplicate_of`
leaves the issue's status alone. `thank_author` posts issue-lifecycle's
thank-you ripple to an author outside the team and skips a team member; a failed
lookup posts nothing, and `force=true` skips only the team check. `assign` also
records issue-lifecycle's `assigned` entry, best effort.
