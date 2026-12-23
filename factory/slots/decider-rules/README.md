# @swamp/factory/decider-rules

Answers a question about a plan, a commit or anything else with your own rules:
is this safe to automate, which lane, how urgent. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the decider slot (`decider@1`).

The answer goes to the item's decision ledger, and your process gates on it.
Swap it for another decider and neither the ledger nor the gate changes.

## Start

With an item `acme-42` and its decision ledger open, asking `safe_to_automate`:

```sh
swamp extension pull @swamp/factory/decider-rules
swamp behavior create @swamp/factory/decider-rules acme-42-rules \
  --global-arg 'questions:json={"safe_to_automate": [
    {"name": "small", "outcome": "yes", "when": {
      "lines": {"check": "inputs.lines <= 500", "value": "inputs.lines"}}}]}'
swamp behavior run acme-42-rules decide --input question=safe_to_automate \
  --input subject=plan:acme-42@v1#1 --input 'inputs:json={"lines": 120}'
```

List `@swamp/factory/decider-rules` in the question's `deciders` in the ledger's
settings, or its answers do not count.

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

## When it asks for a person

The outcome is `needs_person` when:

- no rule holds, or the one that does has `needs_person` as its `outcome`;
- a condition cannot be evaluated, such as one that reads an input nobody gave.
  Rules after it are not tried, since that one might have held. Guard what can
  be missing: `"area" in item.fields && item.fields.area == "docs"`;
- there are no rules for the question;
- the item could not be read, or the ledger did not take the answer.

## Methods

| Method   | What it does                                                                          |
| -------- | ------------------------------------------------------------------------------------- |
| `open`   | Decides nothing and saves nothing. It lets a workflow create the decider by its type. |
| `decide` | Answers a `question` about a `subject` and records it, with the rule that decided.    |

## Know before you use it

- **The ledger knows which type of decider answered, not which rules.** Whoever
  can run behaviors can run this one by its type with other rules. Limit who
  can, as the factory README describes.
- **`inputs` are saved** with the run, so keep secrets out of them.
