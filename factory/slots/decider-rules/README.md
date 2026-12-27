# @swamp/factory/decider-rules

Answers a question about a plan, a commit or anything else with your own rules:
is this safe to automate, which lane, how urgent. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the decider slot (`decider@1`).

The answer goes to the item's decision ledger, and your process gates on it.
Swap it for another decider and neither the ledger nor the gate changes.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
and then its decision ledger from
[the decision ledger's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/decision/README.md#start),
which asks `safe_to_automate`:

```sh
swamp extension pull @swamp/factory/decider-rules
swamp behavior create @swamp/factory/decider-rules acme-42-rules \
  --global-arg 'questions:json={"safe_to_automate": [
    {"name": "small", "outcome": "yes", "when": {
      "lines": {"check": "inputs.lines <= 500", "value": "inputs.lines"}}}]}'
swamp behavior run acme-42-rules open
swamp behavior run acme-42-rules decide --input question=safe_to_automate \
  --input subject=plan:acme-42@v1#1 --input 'inputs:json={"lines": 120}'
```

The note `note-decision-plan` on the item now says `yes`.

List it in the question's `deciders` in the ledger's settings, or its answers do
not count. Give its name as well as its type, or any decider of the type counts:

```yaml
deciders: [{ type: "@swamp/factory/decider-rules", name: rules }]
```

The name needs `@swamp/factory/decision` 2026.12.23.2 or later.

## Settings

| Setting     | Means                                                                           | Without it             |
| ----------- | ------------------------------------------------------------------------------- | ---------------------- |
| `questions` | The rules for each question, in order. See [Rules](#rules).                     | Refused; `{}` for none |
| `caps`      | For each question, limits on what later deciders may answer. See [Caps](#caps). | No limits              |

## Rules

`questions` has a list of rules for each question. They are tried in order, and
the first one whose conditions are all true decides:

```yaml
questions:
  safe_to_automate:
    - name: risky_area
      outcome: "no"
      when:
        area: { check: 'item.fields.area == "billing"' }
    - name: small_and_clean
      outcome: "yes"
      when:
        lines: { check: "inputs.lines <= 500", value: inputs.lines }
        clean:
          check: "notes.findings.blocking == 0"
          value: notes.findings.blocking
        all_reported:
          check: "notes.findings.missingVerifiers == 0"
          value: notes.findings.missingVerifiers
        all_ran:
          check: "notes.findings.errored == 0"
          value: notes.findings.errored
```

A rule without `when` always holds, so put it last. `check` is a CEL expression
and can read:

| Name      | Is                                                                                                                |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| `subject` | What the question is about: `kind`, `id`, `digest`, `round`.                                                      |
| `item`    | The item's `title` and your `fields`.                                                                             |
| `notes`   | What each ledger says about exactly this version, by ledger: `notes.findings`. Decisions themselves are left out. |
| `inputs`  | What the caller passed to `decide`. The ledger does not check it, so gate on notes where proof matters.           |

`value` is the path to what the condition looks at. When a condition is false
the answer names it as a blocker with that value, so a person can see how far
off it was.

## Caps

A cap limits what the deciders after this one may answer, instead of answering
itself. The question needs `ranked` and `precedence` in the
[decision ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/decision/README.md#rules-first-then-an-ai),
with this decider listed before the AI:

```yaml
questions: {}
caps:
  priority:
    - name: label_p2
      atMost: p2
      when:
        label:
          check: '"max_priority" in item.fields && "p2" in item.fields.max_priority'
```

- **They count only when no rule holds.** When a rule decides, its outcome is
  what you gave it, and no cap changes that.
- **All that hold are passed on,** and the ledger applies the strictest.
- **One that cannot be evaluated** means this decider did not answer, so test
  that a field is there first.

The run record has them under `details.atMost`, and `details.noRule` says that
no rule holds. A ledger older than 2026.12.23.5 takes such a run for one that
asks for a person.

## When it asks for a person

**It answers `needs_person`** when no rule holds, or the one that does has
`needs_person` as its `outcome`. With `precedence` in the ledger they differ:
when no rule holds the next decider answers, and a rule that asks for a person
gets one.

**It does not answer** when:

- a condition cannot be evaluated, such as one that reads an input nobody gave
  or a note no ledger has written yet. Rules after it are not tried, since that
  one might have held;
- there are no rules or caps for the question;
- the item could not be read, or the ledger did not take the answer.

Its run record then has `answered: false`, and the ledger keeps the question
open, so ask again when the input or the note is there. A condition that tests
first, such as `"lines" in inputs && inputs.lines <= 500`, is false instead.
Then maybe no rule holds, and that is an answer.

The latest answer replaces the one before. But if callers gave different
`inputs` for one version and it came out differently, the ledger asks for a
person.

## Methods

Arguments in brackets are optional.

| Method   | Arguments                         | What it does                                                                                                                                                                                         |
| -------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`   | none                              | Saves the settings it was created with, and decides nothing. Safe to run again with the same ones.                                                                                                   |
| `decide` | `question`, `subject`, [`inputs`] | Answers a question about a subject and records it, with the rule that decided. `inputs` are values your rules read. `subject` is `<kind>:<item>@<digest>#<round>`, as the item's `summary` gives it. |
| `repin`  | `settings`                        | Changes the rules, with all of the new settings. What was decided before stays, until it is asked again.                                                                                             |

## Its settings stay put

`open` saves the settings, and `decide` uses only the saved ones. Someone who
runs it by its type with other settings changes nothing. If nobody opened it,
the first `decide` saves them, so open it before anything else can run it.

- **`already_open`** means it has other settings than yours. Never carry on from
  there: let the stage fail, and have a person find out who set them. If it says
  "after a repin", somebody changed them since they were first saved.
- **`repin`** is the only way to change them, with all of the new `settings`. A
  stage that still opens it with the old ones then stops, so
  [change the stage too](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#after-a-repin).
  Editing the behavior's file does nothing once they are saved. Each run record
  names the settings version, under `details`, unless the item could not be
  read.
- **Secrets:** a vault reference in a setting
  [is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).
  A rule cannot use a secret: what it is compared with is saved in the clear.

### Who may run it

With sign-in on under `swamp serve`, give whoever only asks a grant for `decide`
alone, and keep `open` and `repin` for the factory's owner:

```sh
swamp access grant create --subject user:sam --allow run \
  --on behavior:acme-42-rules --methods decide
```

That one line covers the whole `decide`, also what it calls. Because it names
the behavior and not its type, it does not let them run the decider by its type
either.

- **They work through `--server`.** Without a deny, someone using the repository
  locally has no such limit. A deny with `--methods` blocks that person's local
  runs of every method of the behavior, and an allow with `--methods` does not
  give them back.
- **With `--steps-require-explicit-grant`** on the server, they also need `run`
  for `record` on `acme-42-decision`, and for `note` and `show` on `acme-42`.

## Know before you use it

- **An answer proves your rules were used** only when the ledger allows this
  decider by name and you opened it first. With a type alone, it proves the
  type.
- **`inputs` are saved** with the run and in the ledger, in the clear, so keep
  secrets out of them. One whose name ends like a secret's, such as `token` or
  `api_key`, is refused. Only names are checked.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
