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

## Methods

| Method      | What it does                                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`      | Starts the item: `title`, and optionally `source` (`slot`, `ref`, `url`), `createdBy` and `fields`. It is the first transition of your process. |
| `advance`   | Makes a version current: `kind` and `digest`. A new digest starts a new round and voids that kind's notes. The same one changes nothing.        |
| `note`      | Stores a ledger's summary. Ledgers call it; people and workflows do not. It refuses a subject that is not current.                              |
| `link`      | Links the item to something else: `rel` (such as `duplicate_of`), `to` and optionally `url`.                                                    |
| `set_field` | Sets one of your fields: `name` and `value`. Leave `value` out to remove it.                                                                    |
| `show`      | Reads everything: state, fields, links, current subjects and notes. Saved as `view-main`.                                                       |
| `summary`   | Reads the short form: title, state, current subjects and what each note says. Saved as `summary-main`.                                          |

Your process must let `note`, `link`, `set_field` and `advance` run in every
state. `advance` with `newRound: true` asks for something to be judged afresh.

**Anyone who can run the item can write a note by hand,** and a gate would
believe it, because swamp cannot yet tell the item that a ledger is calling.
Under `swamp serve`, grant people your workflows and not the item. The factory
README says more.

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
