# @swamp/factory/evidence

Facts about what happened to an item: a check ran, a pull request was opened, a
deploy finished. Use it when a gate must know that something really happened. It
is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

It keeps "the checks never ran" apart from "the checks ran clean", which look
the same if you only count problems.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-evidence`:

```sh
swamp extension pull @swamp/factory/evidence
swamp behavior create @swamp/factory/evidence acme-42-evidence
swamp behavior run acme-42-evidence open \
  --input 'settings:json={"requiredEvidence":{"commit":["pr"]}}'
swamp behavior run acme-42 advance --input kind=commit --input digest=4b1d0a
swamp behavior run acme-42-evidence record \
  --input subject=commit:acme-42@4b1d0a#1 --input kind=pr --input name=7
```

The note on the item now says that no evidence is missing for this commit.

## Methods

Arguments in brackets are optional.

| Method    | Arguments                                                    | What it does                                                                                                                                               |
| --------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`    | `settings`                                                   | Gives the ledger its settings. Safe to run again with the ones it has.                                                                                     |
| `record`  | `subject`, `kind`, [`name`], [`data`] or [`receipt`], [`by`] | A fact about a subject, in place of the last of its `kind` and `name`. `data` is what you say about it; a `receipt` points at the swamp run that shows it. |
| `has`     | `subject`, `kind`, [`name`], [`ran`], [`type`], [`checker`]  | Reads whether there is such evidence. Read it from your step's outputs, as below.                                                                          |
| `summary` | `subject`                                                    | Writes the note again, after something failed.                                                                                                             |
| `repin`   | `settings`                                                   | Changes the settings and judges everything by the new ones.                                                                                                |
| `show`    | none                                                         | Reads every subject with its evidence and what it still needs. Saved as `view-main`.                                                                       |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified.

A workflow that asks `has` in a step named `asked` goes by
`steps.asked.outputs.has`. **Never read it with `data.latest`:** the latest
`has-main` may be the answer another run got, about something else. A method
that called `has` reads the version its call returned.

## Settings

| Setting            | Means                                                                   | Without it                                                 |
| ------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------- |
| `requiredEvidence` | What each kind of subject needs. An empty list means nothing is needed. | `open` is refused. So is `record` for a kind it leaves out |
| `dataSchema`       | The shape of every entry's `data`, as a JSON Schema with a `version`.   | Any `data`                                                 |
| `kindSchemas`      | The same for one kind of evidence, by its name.                         | `dataSchema` for all                                       |

An entry of `requiredEvidence` is a kind of evidence, or says more about it:

```yaml
requiredEvidence:
  commit:
    - pr
    - { kind: check_run, name: tests, type: "@acme/tests", checker: tests }
```

### Proof that something ran

Anyone allowed to run `record` can claim a check passed. To show that swamp ran
it, give a `receipt` instead of `data`: the behavior that ran, the name of the
record it saved and, as checkers do, its `version`. Without a version the latest
one is read. The ledger reads that record itself, copies its data and marks the
entry `ran`. Recording an older run after a newer one changes nothing. A
requirement with `ran: true` accepts nothing else.

**Set `type` wherever proof matters.** Then only a run of that behavior type
counts, and `ran` is implied. Without it, any behavior that lets its caller
choose what it saves could write a record that looks like proof.

**Set `checker` as well** to accept one behavior only: `<item>-<checker>`, such
as `acme-42-tests`. With a type alone, any behavior of that type counts, also
one somebody else made.

The record must say what it is evidence of, and match what you ask to record:

```json
{
  "subject": "commit:acme-42@4b1d0a#1",
  "evidence": { "kind": "check_run", "name": "tests" },
  "exitCode": 0
}
```

`ran` shows that a swamp behavior saved the record. It does not show that the
behavior is honest, so also limit who can add behaviors and run them. The entry
keeps the behavior's type, the record's version and the workflow run, for anyone
who wants to look.

`verified` is a separate question: whether swamp knows who wrote the entry.

## What it writes

### What a gate reads

`note-evidence-<kind>` on the item has this `summary`:

| Field     | Means                                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `missing` | What is still needed, as `<kind>` or `<kind>:<name>`, and what it must come from: `check_run:tests (type @acme/tests, checker tests)`. |
| `kinds`   | What there is, by the same names: `at` (when it happened), `verified` and `ran`.                                                       |

`kinds` leaves out what cannot count: evidence your settings ask for by its kind
and name, but which comes from another type or checker, or is only a claim where
a run is asked for. If your settings ask for a kind without a name, that goes
for everything of that kind. `show` lists it all.

A gate checks `size(...summary.missing) == 0`. Evidence says that something
happened, not that it went well: a failed test run is evidence too. Gate on
`@swamp/factory/findings` for the verdict.

## Limits

- **It takes a claim as a claim.** Without `type` or `ran` in your settings, an
  entry that somebody typed in counts as much as a run.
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
