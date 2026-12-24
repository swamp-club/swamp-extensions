# @swamp/factory/signals

What came in for an item from outside: its events, the signals they are about,
and whether each is firing or resolved. It is one of the parts for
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

## Methods

An item's ledger is named after it: `<item>-signals`. The source's README has a
[workflow to copy](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md#the-workflow)
that calls the first two.

| Method    | What it does                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------- |
| `prepare` | Saves nothing. Run it before `open`, so that a kill during its first run leaves nothing of yours behind.  |
| `open`    | Saves the settings. The same ones again change nothing.                                                   |
| `record`  | Takes in what a `receipt` names: a record of the source, at one version. Opens the item if it isn't open. |
| `summary` | Writes the note again for the current `subject`.                                                          |
| `show`    | Reads every signal and the newest events, up to 500. Saved as `view-main`.                                |
| `repin`   | Changes the settings.                                                                                     |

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

- `source`: the one source whose events count. Receipts from others are refused.
- `item`: the item's settings, as in the
  [item's README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#settings).
  This ledger opens the item with them, also one that somebody created before.
  So name every ledger type of your own in `noteSources` here. The ledger adds
  its own type, without which the item would take no note from it.

## What a gate reads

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
