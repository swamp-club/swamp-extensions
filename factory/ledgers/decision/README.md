# @swamp/factory/decision

What was decided about something, by which rule, AI or person, how sure it was,
and why. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

You ask questions with fixed answers: is this safe to automate, which lane, how
urgent. Deciders answer them, and your process gates on the outcome. When nobody
can decide, the outcome is `needs_person` and the gate stays shut.

## Start

Each item has its own ledger, named `<item>-decision`:

```sh
swamp extension pull @swamp/factory/decision
swamp behavior create @swamp/factory/decision acme-42-decision
swamp behavior run acme-42-decision open --input 'settings:json={
  "questions": {"plan": {"safe_to_automate": {
    "outcomes": ["yes", "no"],
    "deciders": ["@swamp/factory/decider-rules"]}}},
  "overrideWhen": "actor.kind != \"agent\""}'
swamp behavior run acme-42 advance --input kind=plan --input digest=v1
```

Then have a decider answer, such as
[`@swamp/factory/decider-rules`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/decider-rules/README.md),
or decide yourself with `override`.

It needs `@swamp/factory/item` 2026.12.23.3 or later. An older item refuses its
note, and the gate stays shut.

## Methods

| Method     | What it does                                                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `open`     | Gives the ledger its settings. Safe to run again with the ones it has.                                                        |
| `record`   | A decider's answer to a `question` about a `subject`. It takes only a `receipt`: the ledger reads the answer from that run.   |
| `override` | Decides a `question` instead of the deciders, with an `outcome` and a `reason`, when `overrideWhen` allows it.                |
| `outcome`  | Reads where one question stands: `outcome`, `why`, `source`, `by` and `blockers`. Saved as `outcome-main`, for your workflow. |
| `summary`  | Writes the note again, after something failed.                                                                                |
| `repin`    | Changes the settings and judges every saved answer by the new ones.                                                           |
| `show`     | Reads every subject with each answer and override. Saved as `view-main`.                                                      |

## Settings

`questions` lists, for each kind of subject, the questions that need an answer.
A kind it leaves out is refused; `{}` means nothing is asked.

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
overrideWhen: 'actor.kind != "agent"'
```

| Setting         | Means                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| `outcomes`      | What the answer can be. `needs_person` is always possible, so it cannot be listed.                     |
| `deciders`      | Whose answers count, as below. Any other answer is kept but does not count.                            |
| `minConfidence` | How sure an AI must be, from 0 to 1. Without it no AI's answer is enough. Rules are not asked for one. |
| `overrideWhen`  | A CEL rule for who may override. Without it nobody can.                                                |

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
2. **An AI that is not sure enough** counts as `needs_person`. What it said is
   kept, with its confidence.
3. **One answer per decider.** Asking a decider again replaces its answer.
4. **Deciders that disagree** make it `needs_person`, in whatever order they
   answered. So a second decider is not a fallback for the first. For that, ask
   a second question when the first comes to `needs_person`.
5. **Nobody asked** leaves the question in `missing`.

There is no setting that turns "could not decide" into an answer.

## Overrides

`overrideWhen` can read `actor`, `question`, `outcome` (the new one), `current`
(null when there is none) and `subject`. It is to decisions what `acceptWhen` is
to findings, and factories often set the two alike:

```yaml
# findings: only people accept a finding.
acceptWhen: 'actor.kind != "agent"'
# decision: only people override, and only ops sends something to the fast lane.
overrideWhen: 'actor.kind != "agent" && (outcome != "fast" || actor.id == "ops")'
```

`actor.kind` is what the caller says it is unless `actor.verified` is true, so
limit who can run `override` too.

An override keeps a copy of what it took the place of: the outcome, who gave it,
the confidence and the run. That is how you later learn where your deciders are
wrong.

**A decider can route work, but it does not approve for a person.** If your
rules let a gate open on a decision alone, the entry still says that a rule or
an AI made it.

## What a gate reads

`note-decision-<kind>` on the item has this `summary`:

| Field        | Means                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------- |
| `outcomes`   | The outcome of each question somebody answered: `{ safe_to_automate: "yes" }`.              |
| `missing`    | The questions nobody whose answer counts was asked.                                         |
| `decidedAt`  | When each was decided. For a decider that is when it ran, for an override when it was made. |
| `overridden` | The questions an override decided.                                                          |

Always name the outcome you need. `D` is `self.data["note-decision-plan"]`:

```
D != null && D.attributes.current && "summary" in D.attributes &&
"safe_to_automate" in D.attributes.summary.outcomes &&
D.attributes.summary.outcomes["safe_to_automate"] == "yes"
```

`!= "no"` would open the gate on `needs_person`. So would testing only that
`missing` is empty: it says that somebody was asked, not what came of it.

A decision rests on what was known when it was made. A finding that arrives
later does not reopen it, so have the gate read the findings note as well.

For a decision made since the item came to its state, add, with `S` for
`D.attributes.summary`:

```
"safe_to_automate" in S.decidedAt && (lifecycle.since == null ||
S.decidedAt["safe_to_automate"] > lifecycle.since)
```

## In a workflow

Ask, then read what to do next:

```yaml
- name: read
  task:
    type: behavior
    behavior: acme-42-decision
    methodName: outcome
    inputs: { question: safe_to_automate, subject: "plan:acme-42@v1#1" }
```

A later step uses `steps.read.outputs.outcome`. Keep the condition in your
process's gate as well: the gate is what holds, however the item is moved.
