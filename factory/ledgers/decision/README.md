# @swamp/factory/decision

What was decided about something, by which rule, AI or person, how sure it was,
and why. Use it when your factory chooses by itself: what to automate, which
lane, how urgent. It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

You ask questions with fixed answers. Deciders answer them, and your process
gates on the outcome. When nobody can decide, the outcome is `needs_person` and
the gate stays shut. Asking again until somebody says yes does not help.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-decision`:

```sh
swamp extension pull @swamp/factory/decision
swamp behavior create @swamp/factory/decision acme-42-decision
swamp behavior run acme-42-decision open --input 'settings:json={
  "questions": {"plan": {"safe_to_automate": {
    "outcomes": ["yes", "no"],
    "deciders": ["@swamp/factory/decider-rules"]}}},
  "overrideWhen": "actor.initiatedBy in [\"user:sam\"]"}'
swamp behavior run acme-42 advance --input kind=plan --input digest=v1
```

Then have a decider answer, such as
[`@swamp/factory/decider-rules`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/decider-rules/README.md),
or decide yourself with `override`.

It needs `@swamp/factory/item` 2026.12.23.3, `@swamp/factory/decider-rules`
2026.12.23.4 and `@swamp/factory/decider-method` 2026.12.23.3, or later. An
older item refuses its note, and it refuses an older decider's answers, so the
gate stays shut. Answers recorded before this ledger was 2026.12.23.4 are shown
but do not count: ask those questions again. Overrides still count.

## Methods

Arguments in brackets are optional.

| Method     | Arguments                                          | What it does                                                                                                                                  |
| ---------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`     | `settings`                                         | Gives the ledger its settings. Safe to run again with the ones it has.                                                                        |
| `record`   | `subject`, `question`, `receipt`                   | A decider's answer. The ledger reads it from the run the receipt names: `{ behavior, name, version }`, the latest without a `version`.        |
| `override` | `subject`, `question`, `outcome`, `reason`, [`by`] | Decides a question instead of the deciders, when `overrideWhen` allows it.                                                                    |
| `outcome`  | `subject`, `question`                              | Reads where one question stands. See [In a workflow](#in-a-workflow). Read it from your step's outputs, never from the latest `outcome-main`. |
| `summary`  | `subject`                                          | Writes the note again, after something failed.                                                                                                |
| `repin`    | `settings`                                         | Changes the settings and judges every saved answer by the new ones.                                                                           |
| `show`     | none                                               | Reads every subject with each answer and override. Saved as `view-main`.                                                                      |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified.

## Settings

| Setting        | Means                                                                                     | Without it                                                 |
| -------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `questions`    | For each kind of subject, the questions that need an answer. `{}` means nothing is asked. | `open` is refused. So is `record` for a kind it leaves out |
| `overrideWhen` | A CEL rule for who may override. See [Overrides](#overrides).                             | **Nobody can**                                             |

```yaml
questions:
  plan:
    safe_to_automate:
      outcomes: ["yes", "no"]
      deciders: ["@swamp/factory/decider-rules"]
    lane:
      outcomes: [fast, careful]
      deciders: ["@acme/lane-ai"]
      minConfidence: 0.9
overrideWhen: 'actor.initiatedBy in ["user:sam", "user:ann"]'
```

A question has:

| Setting         | Means                                                                                                                      | Without it                       |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `outcomes`      | What the answer can be. `needs_person` is always possible, so it cannot be listed.                                         | Refused                          |
| `deciders`      | Whose answers count, as below. Any other answer is kept but does not count.                                                | Refused, and so is an empty list |
| `minConfidence` | How sure an AI must be, from 0 to 1. Rules are not asked for one.                                                          | No AI's answer is enough         |
| `precedence`    | `true` when `deciders` is listed highest first and the first with an answer decides. See [below](#rules-first-then-an-ai). | All who were asked must agree    |
| `ranked`        | `true` when `outcomes` is listed highest first, so that a rule can cap the deciders below it.                              | Caps are refused                 |

**A question for a person alone** still names a decider, since the list cannot
be empty. Name one you never run: the question stays open until somebody uses
`override`.

### Name the decider, not only its type

An entry of `deciders` is a behavior type, or a type and a name:

```yaml
deciders:
  - { type: "@swamp/factory/decider-method", name: triage }
```

With a name only the item's own `<item>-triage` counts. With a type alone any
behavior of that type does, also one that somebody created a minute ago with
settings of their own. So name it whenever a gate relies on the answer, and most
of all for `@swamp/factory/decider-method`, whose settings say what it asks and
how sure it is.

## How the outcome comes about

1. **An override stands** until the subject changes, whatever deciders say.
2. **Not answering is not an answer.** That is an error, a timeout, output the
   decider cannot read, or a rule that needs an input or a note that is not
   there. The question stays in `missing`, and you can ask again. Coming to
   `needs_person` is an answer: the AI said so, or no rule holds.
3. **Everybody you asked must answer.** One that was asked about this version
   and never answered keeps the question in `missing`, since it might have
   disagreed. One you did not ask is not waited for, unless the question has
   `precedence` and that one comes first.
4. **An AI cannot be asked until it agrees.** All its answers about a version
   count: different outcomes come to `needs_person`, and of the same outcome the
   lowest confidence counts. Under `minConfidence`, or without a confidence,
   that is `needs_person` too.
5. **A rule's latest answer stands,** since the same facts give the same answer.
   But when callers gave it different `inputs` and it came out differently, that
   is `needs_person`: somebody may be choosing the inputs.
6. **Deciders that disagree** make it `needs_person`, in whatever order they
   answered. So a second decider is not a fallback for the first. For that, ask
   a second question when the first comes to `needs_person`. With `precedence`
   the first one with an answer decides instead.

A `repin` of a decider does not clear what it said before. To decide again, move
to a new version, or start a new round on the same one with
`advance --input newRound:json=true`.

### When a decider is replaced or renamed

A decider is the behavior itself, not its name. When you delete or rename one
and create another with its name, what the old one said can still hold a
question back, but no longer decides it:

- **The question is open until the new one with that name has answered.** For an
  AI whose type alone is listed, any other AI of that type can answer instead.
- **What the old AI said still counts.** If the new one answers differently, or
  the old one was not sure enough, the outcome is `needs_person`. So replacing
  an AI is no way to ask until it agrees.
- **What old rules said no longer counts** once the new ones have answered, nor
  do their caps. With only the type listed, anybody who can delete and create
  rules can change the answer like this, so
  [name your deciders](#name-the-decider-not-only-its-type).
- **A decider that you rename is still the same one.** Ask it again under its
  new name, and list that name if the question names its deciders.

The gate reads the note, so it changes when the ledger next runs. Run `summary`
after you replace a decider, or start a new round.

**When the ledger cannot tell** whether a decider is still the one that
answered, its questions are open, and `why` says so. That is when the decider
was deleted or renamed and nobody has its name, when this checkout does not know
it, or when the method runs with the rights of whoever asked. There:

- `override` and `repin` judge every question about the version again, so those
  that a decider had settled become open too. Overrides stand.
- Nothing is lost. Run `summary` where the decider can be looked up, and what it
  said counts again.
- If the decider is gone for good, ask the one there is now in a new round, or
  override.

An answer from before 2026.12.30.3 does not say which behavior gave it. If swamp
no longer keeps that run, it counts like one of a replaced decider, so ask
again.

Everything an AI answered is kept. Of a rule's answers to the same `inputs`, and
of the runs that did not answer, the last one is, with `times` for how many
there were. The `inputs` a caller gave are under `receipt`. They are saved in
the clear, so keep secrets out of them.

There is no setting that turns "could not decide" into an answer.

## Rules first, then an AI

With nobody watching, a rule and an AI that disagree cannot always wait for a
person. Set `precedence`, and list the deciders highest first, each with its
type and name. Here an alert joins the incident it belongs to whatever the AI
says, and a label limits how urgent the AI can call it:

```yaml
# acme-7-decision
questions:
  alert:
    action:
      outcomes: [attach, new, ignore]
      precedence: true
      deciders:
        - { type: "@swamp/factory/decider-rules", name: rules }
        - { type: "@swamp/factory/decider-method", name: ai }
      minConfidence: 0.8
    priority:
      outcomes: [p1, p2, p3]
      ranked: true
      precedence: true
      deciders:
        - { type: "@swamp/factory/decider-rules", name: rules }
        - { type: "@swamp/factory/decider-method", name: ai }
      minConfidence: 0.8
```

```yaml
# acme-7-rules
questions:
  action:
    - name: known_incident
      outcome: attach
      when:
        incident: { check: '"incident" in item.fields' }
caps:
  priority:
    - name: label_p2
      atMost: p2
      when:
        label:
          check: '"max_priority" in item.fields && "p2" in item.fields.max_priority'
    - name: label_p3
      atMost: p3
      when:
        label:
          check: '"max_priority" in item.fields && "p3" in item.fields.max_priority'
```

From the top, what a decider comes to:

| The decider            | Then                                                                                                                               |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| has an answer          | It decides. Those below it are kept, but do not count, also when they did not answer.                                              |
| has no rule that holds | The next one decides, within the caps that hold.                                                                                   |
| asks for a person      | `needs_person`. So does an AI that is not sure enough.                                                                             |
| did not answer         | The question stays in `missing`: it might have had an answer. The same when it had no rule that holds, and broke when asked again. |
| was not asked          | The same, so an AI that is quicker than your rules decides nothing.                                                                |

- **Precedence is not a fallback.** An AI below another one is not heard when
  the first is unsure or away. Only a rule decider that tried all its rules, and
  found none that holds, leaves the question to the next one.
- **Test that a field is there first,** as above. A rule that reads one that is
  not there cannot be evaluated, which is not answering, and the alert waits for
  a person.
- **A cap only lowers, and the strictest one stands.** `p1` becomes `p2`, `p3`
  stays. It is applied last, so it makes nothing of an answer that is unsure,
  contradicts itself or is missing.
- **A cap limits the deciders below it, not a rule's own outcome.** A rule that
  answers `p1` gives `p1`, whatever caps stand beside it. When the label must
  limit that rule too, say so in its `when`.
- **A person's override is not capped.** `overrideWhen` can refuse one.
- **Keep the facts in the item's fields,** not in `inputs`. When different
  `inputs` change what a rule decider says, or its caps, that is `needs_person`.

The note and `outcome` show what a rule changed: `capped` has the AI's own
answer and the cap, and `overruled` what a lower decider said instead. `show`
has every answer as it was given.

A stage asks the rules every time, which costs nothing, and the AI only while
the question is open. So an alert your rules settle costs no AI call, and does
not wait for an AI that is down:

```yaml
# the stage
inputs:
  properties:
    item: { type: string }
    subject: { type: string }
    question: { type: string }
  required: [item, subject, question]
jobs:
  - name: decide
    steps:
      - name: rules
        # Never skipped. With a guard, swamp can continue it after a crash.
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-rules
          methodName: decide
          inputs:
            question: ${{ inputs.question }}
            subject: ${{ inputs.subject }}
      - name: asked
        dependsOn:
          - step: rules
            condition: { type: succeeded }
        task:
          type: behavior
          behavior: ${{ inputs.item }}-decision
          methodName: outcome
          inputs:
            question: ${{ inputs.question }}
            subject: ${{ inputs.subject }}
      - name: ai
        dependsOn:
          - step: asked
            condition: { type: succeeded }
        # Skipped when the rules decided, or the AI answered already.
        guard: >-
          ${{ steps.asked.outputs.source != 'none' ||
          steps.asked.outputs.by.exists(b, b.id == inputs.item + '-ai') }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-ai
          methodName: decide
          inputs:
            question: ${{ inputs.question }}
            subject: ${{ inputs.subject }}
      - name: read
        dependsOn:
          - step: ai
            condition:
              type: or
              conditions: [{ type: succeeded }, { type: skipped }]
        task:
          type: behavior
          behavior: ${{ inputs.item }}-decision
          methodName: outcome
          inputs:
            question: ${{ inputs.question }}
            subject: ${{ inputs.subject }}
```

Route on `steps.read.outputs.outcome`, and send `needs_person` to a person.
**Never read it with `data.latest`:** the latest `outcome-main` may be the
answer another run got, about another question or subject. A method that called
`outcome` reads the version its call returned. The gate is the same as without
precedence: it names the outcome it needs.

This needs `@swamp/factory/decider-rules` 2026.12.23.5 or later. An older one
does not say that no rule holds, so its question comes to `needs_person`. The
other way round is safe too: an older ledger refuses `precedence` and `ranked`
at `open`, and takes a run with caps for one that asks for a person.

### Your own rule decider

One you write passes a question on with `details.noRule: true` in its run
record, with `answered: true` and the outcome `needs_person`. Beside it
`details.atMost: [{ rule, outcome }]` has its caps. Only a decider whose `by` is
a rule can do either. The ledger refuses a cap it cannot apply, such as one for
a question that is not `ranked`.

## Overrides

`overrideWhen` can read `actor`, `question`, `outcome` (the new one), `current`
(what those who answered so far come to, or null when nobody did) and `subject`.
`current` goes by the deciders' names: it stays the same when one is
[replaced](#when-a-decider-is-replaced-or-renamed), until somebody answers. It
is to decisions what `acceptWhen` is to findings, and factories often set the
two alike:

```yaml
# findings: only these two accept a finding.
acceptWhen: 'actor.initiatedBy in ["user:sam", "user:ann"]'
# decision: they override, and only Ann sends something to the fast lane.
overrideWhen: >-
  actor.initiatedBy in ["user:sam", "user:ann"] &&
  (outcome != "fast" || actor.initiatedBy == "user:ann")
```

**Name people by `actor.initiatedBy`.** That is who signed in, as swamp recorded
it. `actor.id` and `actor.kind` are what the caller says, so an agent can claim
to be a person. Without `initiatedBy` such a rule refuses.

Swamp cannot tell an agent that uses your sign-in from you. Give agents their
own, and limit who can run `override`.

An override keeps a copy of what it took the place of: the outcome, who gave it,
the confidence and the run. That is how you later learn where your deciders are
wrong.

**A decider can route work, but it does not approve for a person.** If your
rules let a gate open on a decision alone, the entry still says that a rule or
an AI made it.

## In a workflow

A stage can be started twice, or tried again after a crash. So first read
whether the question was answered, and ask only if it was not:

```yaml
inputs:
  properties:
    item: { type: string }
    subject: { type: string }
  required: [item, subject]
jobs:
  - name: triage
    steps:
      - name: asked
        task:
          type: behavior
          behavior: ${{ inputs.item }}-decision
          methodName: outcome
          inputs:
            question: safe_to_automate
            subject: ${{ inputs.subject }}
      - name: ask
        dependsOn:
          - step: asked
            condition: { type: succeeded }
        # Skipped when somebody answered already.
        guard: >-
          ${{ steps.asked.outputs.source != 'none' ||
          steps.asked.outputs.by.exists(b, b.id == inputs.item + '-rules') }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-rules
          methodName: decide
          inputs:
            question: safe_to_automate
            subject: ${{ inputs.subject }}
            inputs: { lines: 120 }
      - name: read
        dependsOn:
          - step: ask
            condition:
              type: or
              conditions: [{ type: succeeded }, { type: skipped }]
        task:
          type: behavior
          behavior: ${{ inputs.item }}-decision
          methodName: outcome
          inputs:
            question: safe_to_automate
            subject: ${{ inputs.subject }}
```

Skip each decider that is in `by` already, or an AI is asked again because
another decider was away, or because nobody can tell here
[who answered](#when-a-decider-is-replaced-or-renamed). Use `attempts` to stop
asking one that never answers.

`outcome` gives:

| Field            | Means                                                                |
| ---------------- | -------------------------------------------------------------------- |
| `outcome`, `why` | What it comes to. `needs_person` while the question is open.         |
| `source`         | `decider`, `override`, or `none` while the question is open.         |
| `by`             | Who answered so far, or who overrode them. Not who was replaced.     |
| `blockers`       | What stood in the way of another outcome.                            |
| `attempts`       | How often the deciders that count were asked.                        |
| `unanswered`     | Each decider whose last run did not answer: `by`, `reason` and `at`. |
| `capped`         | The cap that lowered the answer, as in the note, or null.            |
| `overruled`      | What deciders lower in precedence said instead.                      |

A later step uses `steps.read.outputs.outcome`. Keep the condition in your
process's gate as well: the gate is what holds, however the item is moved.

## What it writes

Each subject's answers and overrides are kept, and `show` lists them, with why a
question is still `open`. `outcome` saves what it answered as `outcome-main`.

### What a gate reads

`note-decision-<kind>` on the item has this `summary`:

| Field        | Means                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| `outcomes`   | The outcome of each question somebody answered: `{ safe_to_automate: "yes" }`.                        |
| `missing`    | The questions still open: nobody was asked, somebody who was asked did not answer, or was replaced.   |
| `decidedAt`  | When each was decided, for people to read: when the decider last answered, or the override was made.  |
| `overridden` | The questions an override decided.                                                                    |
| `attempts`   | How often the deciders that count were asked, by question.                                            |
| `capped`     | The answers a cap lowered, by question: `from`, `to`, the `rule`, and `by`, its decider.              |
| `overruled`  | What deciders lower in precedence said instead, by question: a list of `by` and `outcome`.            |
| `restsOn`    | The answers or the override behind each outcome, by question: when each was recorded, and its record. |

Always name the outcome you need. `D` is `self.data["note-decision-plan"]`:

```
D != null && D.attributes.current && "summary" in D.attributes &&
"safe_to_automate" in D.attributes.summary.outcomes &&
D.attributes.summary.outcomes["safe_to_automate"] == "yes"
```

`!= "no"` would open the gate on `needs_person`, and `missing` only says who has
answered, not what.

**Do not ask how old a decision is.** It holds for its version, and `current`
says that this still is the version. A gate that also compared `decidedAt` with
`lifecycle.since` would refuse an item that stalled and was put back to work,
although its answer is still good. For a new decision on the same content, start
a new round.

A decision rests on what was known when it was made. A finding that arrives
later does not reopen it, so have the gate read the findings note as well.

## Limits

- **Naming who may override needs sign-in.** Let people override through
  `swamp serve` with sign-in on. Somebody using the repository locally has no
  such limit.
- **On a remote worker** the methods work, but swamp does not say there who
  started the run, so entries are by `unknown`. See
  [what works on one](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
