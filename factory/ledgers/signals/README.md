# @swamp/factory/signals

What came in for an item from outside: its events, the signals they are about,
and whether each is firing or resolved. Use it when alerts or other webhooks
start your factory's items. It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

A source, such as
[`@swamp/factory/source-payload`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md),
turns a webhook into events and says which item each belongs to. This ledger
records them there. It opens the item for the first one, and writes a note for
your gates and deciders.

- An **event** is one thing that happened: a disk alert started firing.
- A **signal** is what events are about: that disk alert, `firing` or
  `resolved`.

## Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start)
and the source `alerts` from
[source-payload's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md#start),
which took in one alert. That alert is for the item `acme-0c3769faff4d4c79-1`:
the name comes from the alert's id, so it is the same for you. Pulling the
source brought this extension too.

```sh
swamp behavior create @swamp/factory/signals acme-0c3769faff4d4c79-1-signals
swamp behavior run acme-0c3769faff4d4c79-1-signals open \
  --input 'settings:json={"source":{"type":"@swamp/factory/source-payload","name":"alerts"}}'
swamp behavior run acme-0c3769faff4d4c79-1-signals record \
  --input 'receipt:json={"behavior":"alerts","name":"intake-acme-0c3769faff4d4c79-1","version":1}'
swamp behavior run acme-0c3769faff4d4c79-1 summary
```

`record` opened the item, and its note says that one signal is firing. In a
factory a workflow does all this for each webhook: see
[the one to copy](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md#the-workflow).

## Methods

An item's ledger is named after it: `<item>-signals`. The source's README has a
[workflow to copy](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md#the-workflow)
that calls the first three for you.

Every argument is required.

| Method    | Arguments  | What it does                                                                                                                                      |
| --------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prepare` | none       | Saves nothing. Run it before `open`, so that a kill during its first run leaves nothing of yours behind.                                          |
| `open`    | `settings` | Saves the settings. The same ones again change nothing.                                                                                           |
| `record`  | `receipt`  | Takes in what the receipt names: a record of the source, as `{ behavior, name, version }`. All three are needed. Opens the item if it isn't open. |
| `summary` | `subject`  | Writes the note again for the current `subject`.                                                                                                  |
| `show`    | none       | Reads every signal and the newest events, up to 500. Saved as `view-main`.                                                                        |
| `repin`   | `settings` | Changes the settings. What was recorded stays.                                                                                                    |

A record of the source holds everything it knows of the item. So `record` makes
good whatever an earlier run failed to hand on, and an old record, or the same
one again, changes nothing: no note is touched and no decider is asked again.

A new event makes the item's `event` subject a new version, which voids what was
decided about the last one. If a payload has several for one item, that happens
once, for the newest.

## Settings

```yaml
source: { type: "@swamp/factory/source-payload", name: grafana }
item:
  noteSources: ["@local/approval"]
```

| Setting  | Means                                                                                                                                                                                                                                                                                                                                                                        | Without it                                    |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `source` | The one source whose events count: its `type` and `name`. Receipts from others are refused.                                                                                                                                                                                                                                                                                  | `open` is refused                             |
| `item`   | The item's settings, as in the [item's README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#settings). This ledger opens the item with them, also one that somebody created before. So name every ledger type of your own in `noteSources` here. The ledger adds its own type, without which the item would take no note from it. | The item gets none but this ledger's own type |

## What it writes

`state-main` has the signals and the newest events, and `reported-main` the last
event the item was told of.

### What a gate reads

`note-signals-event` has this `summary`:

| Field                   | Means                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `firing`, `resolved`    | How many signals are in each status.                                                            |
| `allResolved`           | Nothing is firing.                                                                              |
| `reopened`              | The newest event fired after everything had resolved.                                           |
| `event`                 | The newest event: `id`, `signal`, `status`, `at`, `isNewSignal`, `late` and `byHand`.           |
| `signals`, `more`       | The 50 signals last heard of, with `status` and `at`, and how many more there are.              |
| `count`                 | How many events there have been.                                                                |
| `missed`                | How many of them the ledger never got: a source keeps the newest 50 in full. No status is lost. |
| `firstSeen`, `lastSeen` | When the first and the newest arrived.                                                          |
| `untrusted`             | What the sender wrote in the newest event: `title`, `url` and `fields`. `cut`: not all of it.   |

An id is made from what the sender sent, so treat it as the sender's text too.
The item's `title` is the first event's.

### A process to copy

The ledger never moves the item. Your process does, with gates such as these:

```ts
// extensions/models/alert_process.ts
import { z } from "npm:zod@4.6.7";

const states = ["new", "open", "resolved"];

const note = 'self.data["note-signals-event"]';
const summary = `${note}.attributes.summary`;
const says = (what: string) =>
  "${{ " +
  [
    `${note} != null`,
    `${note}.attributes.current`,
    `"summary" in ${note}.attributes`,
    what,
  ].join(" && ") + " }}";

const method = (description: string) => ({
  description,
  arguments: z.object({}),
  execute: () => Promise.resolve({ dataHandles: [] }),
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "alert-*" },
  lifecycle: {
    states,
    initial: "new",
    final: [],
    transitions: {
      open: { from: ["new"], to: "open" },
      alert_resolve: {
        from: ["open"],
        to: "resolved",
        requires: {
          when: says(`${summary}.allResolved`),
          message: "Something is still firing.",
        },
      },
      alert_reopen: {
        from: ["resolved"],
        to: "open",
        requires: {
          when: says(`!${summary}.allResolved`),
          message: "Nothing is firing.",
        },
      },
      ...Object.fromEntries(
        ["note", "link", "set_field", "advance"].map((
          m,
        ) => [m, { from: states }]),
      ),
    },
  },
  methods: [{
    alert_resolve: method("Close the item once nothing is firing"),
    alert_reopen: method("Open it again"),
  }],
};
```

Don't make `resolved` a final state: within the source's window the item can
fire again. These are only the gates. A whole process also has stages that work
and a way out when one stalls, as in the
[factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md).

## Limits

- **On an S3 or GCS datastore, let one `swamp serve` take in events.** With more
  than one clone doing so, two can open the same item apart from each other
  ([swamp-club#6381](https://swamp-club.com/lab/6381)).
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
