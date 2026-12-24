# @swamp/factory/item

The thing moving through a factory: an issue, an incident, a request. It is one
of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

The item has no states of its own. Your process attaches a lifecycle to it, and
the lifecycle's gates read the notes that ledgers write onto the item. Until a
process applies to an item, every method that changes it is refused, so an item
your `select` missed cannot run unguarded.

## Start

```sh
swamp extension pull @swamp/factory/item
swamp behavior create @swamp/factory/item acme-42
swamp behavior run acme-42 open --input title="Fix the login page"
```

`acme-42` needs a process that selects it. The factory README has one to copy.

Use swamp 20261224.003533.0 or later. Before the fix for
[swamp-club#6370](https://swamp-club.com/lab/6370), a run killed while it used
an item for the first time could leave a name that no run accepts.

## Methods

| Method      | What it does                                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`      | Starts the item: `title`, and optionally `source` (`slot`, `ref`, `url`), `createdBy` and `fields`. It is the first transition of your process. |
| `advance`   | Makes a version current: `kind` and `digest`. A new digest starts a new round and voids that kind's notes. The same one changes nothing.        |
| `note`      | Stores a ledger's summary. Only the item's own ledgers can call it. It refuses a subject that is not current.                                   |
| `link`      | Links the item to something else: `rel` (such as `duplicate_of`), `to` and optionally `url`.                                                    |
| `set_field` | Sets one of your fields: `name` and `value`. Leave `value` out to remove it.                                                                    |
| `show`      | Reads everything: state, fields, links, current subjects and notes. Saved as `view-main`.                                                       |
| `summary`   | Reads the short form: title, state, current subjects and what each note says. Saved as `summary-main`.                                          |

`repin` is one more, and your process normally leaves it out: see
[Your own ledgers](#your-own-ledgers).

Your process must let `note`, `link`, `set_field` and `advance` run in every
state. `advance` with `newRound: true` asks for something to be judged afresh.
`subject-<kind>` keeps the current version and, in `at`, when its round started.
Whatever was said of it was found out after that.

Someone who can run a ledger can still make claims there. Under `swamp serve`,
grant people your workflows and not the item or its ledgers. The factory README
says more.

## Settings

`fieldsSchema` is the shape of your own fields, as a JSON Schema with a
`version`. `open` and `set_field` refuse fields that do not match it.

```yaml
globalArguments:
  fieldsSchema:
    version: "1"
    schema:
      type: object
      properties:
        lane: { type: string, enum: [fast, careful] }
      required: [lane]
```

### Your own ledgers

Gates believe what notes say, so the item takes them only from its ledgers. The
kit's `@swamp/factory/findings`, `@swamp/factory/evidence`,
`@swamp/factory/decision`, `@swamp/factory/plan`, `@swamp/factory/signals` and
`@swamp/factory/outputs` always count. List your own ledger types in
`noteSources`, in lowercase, as swamp shows them:

```yaml
globalArguments:
  noteSources: ["@local/approval"]
```

A ledger can write only its own note, so `acme-42`'s approval ledger must be
named `acme-42-approval`. Anything else is refused with `note_source_refused`: a
person, an agent, a workflow step, a type you did not list, or a ledger writing
as another.

A lease is named after what it is for, not after the item, so list the ones the
item may hold by name:

```yaml
globalArguments:
  leases: ["lease-acme-42"]
```

It takes their notes only from `@swamp/factory/lease`, and from no other lease.

The names `findings`, `evidence`, `decision`, `plan`, `signals`, `outputs`,
`lease` and any that start with `lease-` belong to the kit, so another type
cannot write under them even if you list it. To use a ledger of your own in
place of one of them, give it another name and have your gates read that note.
`signals` and `outputs` became the kit's in 2026.12.24.1: from then on, a ledger
of your own with either name is refused until you rename it.

**A note stops counting once the item no longer takes notes from its ledger,**
because `repin` dropped the type or lease, a new version of the item reserves
the name, or the ledger is gone and the item does not know who wrote the note.
The next write to the item of any kind voids it. Until then every transition is
refused, timers too, with `does not count any more` and the note's name. If an
item is stuck on that, run `summary` on one of its ledgers:

```sh
swamp behavior run acme-42-findings summary --input 'subject=plan:acme-42@...#1'
```

The item's own `summary` only reads, so it does not help. The transition is
refused by a pre-flight check, so an operator who runs one with `--skip-checks`
goes without this protection. Swamp does not run transitions on a remote worker,
where there are no such checks.

The item saves both lists when it is opened, or at its next `advance` if it has
none yet. Changing its settings afterwards does nothing until `repin` runs,
which takes them from the settings as they are then. Swamp refuses `repin`
unless your process has a transition for it. Leave it out to keep them fixed;
`swamp type describe` then points out that `repin` has no transition, which is
what you want. If you allow it, whoever can run the item by its type can bring
lists of their own. `show` returns every type and lease in force.

**Before you change `noteSources` for new items, think of the open ones.** The
signals ledger brings the item's settings each time it takes in an event, and
the one of an open item refuses another list with `already_open`. Keep the old
list until those items are done, or `repin` their signals ledgers.

## What a gate reads

A note is stored as `note-<ledger>-<subject kind>`, such as
`note-findings-plan`:

| Field                       | Means                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| `current`                   | False once the item has moved on from the subject.                                                |
| `summary`                   | What the ledger says. Missing while the ledger is writing, and once the note is void.             |
| `judgedAt`                  | How old the judgements behind the summary are. Null until everything required has been judged.    |
| `source`, `kind`, `subject` | Which ledger wrote it, and about what.                                                            |
| `round`, `createdAt`        | The subject's round, and when this note was written. Never use `createdAt` to ask for fresh work. |
