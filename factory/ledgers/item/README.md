# @swamp/factory/item

The thing moving through a factory: an issue, an incident, a request. Every
factory you build on swamp starts with it. It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md).

The item has no states of its own. Your process attaches a lifecycle to it, and
the lifecycle's gates read the notes that ledgers write onto the item. Until a
process applies to an item, every method that changes it is refused, so an item
your `select` missed cannot run unguarded.

## Start

Paste this in a swamp repository. It writes the smallest process there is, for
every item named `acme-...`, and opens the item `acme-42`:

```sh
swamp extension pull @swamp/factory/item
mkdir -p extensions/models
cat > extensions/models/acme_process.ts <<'EOF'
const states = ["new", "open"];

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    transitions: {
      open: { from: ["new"], to: "open" },
      // Ledgers and people need these four. Only a state that waits for an
      // approval leaves `advance` out.
      note: { from: states },
      link: { from: states },
      set_field: { from: states },
      advance: { from: states },
    },
  },
};
EOF
swamp behavior create @swamp/factory/item acme-42
swamp behavior run acme-42 open --input title="Fix the login page"
swamp behavior run acme-42 summary
```

The Starts of the other parts go on from here: each uses this item, or opens one
of its own with this process. The process has one step and no gates. For a real
one, copy the
[process in the factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory)
over the same file.

Use swamp 20261224.003533.0 or later. Before the fix for
[swamp-club#6370](https://swamp-club.com/lab/6370), a run killed while it used
an item for the first time could leave a name that no run accepts.

## Methods

Arguments in brackets are optional.

| Method      | Arguments                                      | What it does                                                                                                                                                               |
| ----------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`      | `title`, [`source`], [`createdBy`], [`fields`] | Starts the item. It is the first transition of your process. `source` is `{ slot, ref, url }`: the system it came from, its name there and, if you like, a link.           |
| `advance`   | `kind`, `digest`, [`newRound`]                 | Makes a version current. A new digest starts a new round and voids that kind's notes. The same one changes nothing, unless `newRound` is `true`: then it is judged afresh. |
| `note`      | `source`, `subject`, [`summary`], [`judgedAt`] | Stores a ledger's summary. Only the item's own ledgers can call it: `source` is the ledger's name. It refuses a subject that is not current.                               |
| `link`      | `rel`, `to`, [`url`], [`by`]                   | Links the item to something else. `rel` says how, such as `duplicate_of`.                                                                                                  |
| `set_field` | `name`, [`value`]                              | Sets one of your fields. Leave `value` out to remove it.                                                                                                                   |
| `show`      | none                                           | Reads everything: state, fields, links, current subjects and notes. Saved as `view-main`.                                                                                  |
| `summary`   | none                                           | Reads the short form: title, state, current subjects and what each note says. Saved as `summary-main`.                                                                     |
| `repin`     | none                                           | Takes `noteSources` and `leases` again from the item's settings. Your process normally leaves it out: see [Your own ledgers](#your-own-ledgers).                           |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified. `createdBy`
has the same form: who asked for the item, when that is not who runs `open`.

Your process must let `note`, `link`, `set_field` and `advance` run in every
state, but for `advance` in one that waits for an
[approval](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md#in-your-process).

## Settings

| Setting        | Means                                                                                                                       | Without it                   |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `fieldsSchema` | The shape of your own fields, as a JSON Schema with a `version`. `open` and `set_field` refuse fields that do not match it. | Any fields are taken         |
| `noteSources`  | Your own ledger types, in lowercase. See below.                                                                             | Only the kit's ledgers count |
| `leases`       | The leases the item may hold, by name. See below.                                                                           | It can hold none             |

They are the item's `globalArguments`:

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
`@swamp/factory/decision`, `@swamp/factory/plan`, `@swamp/factory/signals`,
`@swamp/factory/outputs`, `@swamp/factory/outcome`, `@swamp/factory/approval`
and `@swamp/factory/attestation` always count. List your own ledger types in
`noteSources`, in lowercase, as swamp shows them:

```yaml
globalArguments:
  noteSources: ["@local/review"]
```

A ledger can write only its own note, so `acme-42`'s review ledger must be named
`acme-42-review`. Anything else is refused with `note_source_refused`: a person,
an agent, a workflow step, a type you did not list, or a ledger writing as
another.

A lease is named after what it is for, not after the item, so list the ones the
item may hold by name:

```yaml
globalArguments:
  leases: ["lease-acme-42"]
```

It takes their notes only from `@swamp/factory/lease`, and from no other lease.

The names `findings`, `evidence`, `decision`, `plan`, `signals`, `outputs`,
`outcome`, `approval`, `attestation`, `lease` and any that start with `lease-`
belong to the kit, so another type cannot write under them even if you list it.
To use a ledger of your own in place of one of them, give it another name and
have your gates read that note. `signals` and `outputs` became the kit's in
2026.12.24.1, `outcome` in 2026.12.30.5, `approval` in 2026.12.30.6 and
`attestation` in 2026.12.31.1: from then on, a ledger of your own with such a
name is refused until you rename it.

**An attestation covers more than its own subject,** so `advance` also voids it
when anything it covers gets a new version.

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

## What it writes

| Record                 | Holds                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `item-main`            | `title`, `source`, `createdBy`, `openedAt` and `fields`.                                                                          |
| `links-main`           | What the item is linked to.                                                                                                       |
| `subject-<kind>`       | The current version of a kind, its round and, in `at`, when that round started. Whatever was said of it was found out after that. |
| `note-<ledger>-<kind>` | One ledger's summary, for your gates. See below.                                                                                  |

### What a gate reads

A note is stored as `note-<ledger>-<subject kind>`, such as
`note-findings-plan`:

| Field                       | Means                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| `current`                   | False once the item has moved on from the subject.                                                |
| `summary`                   | What the ledger says. Missing while the ledger is writing, and once the note is void.             |
| `judgedAt`                  | How old the judgements behind the summary are. Null until everything required has been judged.    |
| `source`, `kind`, `subject` | Which ledger wrote it, and about what.                                                            |
| `round`, `createdAt`        | The subject's round, and when this note was written. Never use `createdAt` to ask for fresh work. |

## Limits

- **Someone who can run a ledger can still make claims there.** Under
  `swamp serve`, grant people your workflows and not the item or its ledgers.
  The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#know-the-rules)
  says more.
- **Swamp does not run transitions on a remote worker.** Run the steps that move
  an item where the repository is.
- **On an S3 or GCS datastore, let one `swamp serve` open items.** With more
  than one clone doing so, two can open the same item apart from each other
  ([swamp-club#6381](https://swamp-club.com/lab/6381)).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
