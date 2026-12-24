# @swamp/factory/outputs

What an item shows outside, such as a message in a chat or a ticket, and whether
it does. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

What your factory decided comes first and never waits. The item moves, this
ledger works out what should be shown, and an **output**, such as
[`@swamp/factory/output-http`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md),
makes it so. If that fails the item goes on, and the output tries again.

- A **purpose** is one thing to show, such as `incident_message`. Lowercase
  letters, digits and underscores.
- Its **content** is what it should say, worked out from the item.
- Its **object** is what is there: that message, by its id.

## Settings

```yaml
purposes:
  incident_message:
    output: { type: "@swamp/factory/output-http", name: discord }
    content:
      title: item.title
      state: item.state
      firing: '"signals_event" in notes ? notes.signals_event.firing : 0'
    when: item.state != "new"
```

- `output`: the one behavior that may deliver it. The ledger tells no other what
  to send, and believes no other that says it was sent.
- `content`: CEL over `item` and `notes`, by name. It is saved in the clear, so
  no secrets.
- `when`: nothing new is rendered while this is false. It doesn't take back what
  was sent.

`item` has `name`, `title`, `state`, `fields` and `links`. `notes` has the
summary of each note that counts now, named after the ledger and the kind with
underscores: `notes.findings_commit`. This ledger's own notes aren't there.

Nobody can hand it content. Whoever runs `render` only makes it look again.

## Methods

An item's ledger is named after it: `<item>-outputs`. The output's README has
[workflows to copy](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#the-workflows)
that call the first three.

| Method                 | What it does                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| `prepare`              | Saves nothing. Run it before `open`, so that a kill during its first run leaves nothing of yours behind. |
| `open`                 | Saves the settings. The same ones again change nothing.                                                  |
| `render`               | Works out what each purpose should show now. What didn't change is left alone.                           |
| `begin`, `record`      | For the output only: start an attempt, and say how it went.                                              |
| `inspect`, `inspected` | For the output only: compare what is there. The report is saved as `reconciled-<purpose>`.               |
| `retry`                | Delivers a `purpose` again: one that is stuck, or one that somebody changed by hand.                     |
| `summary`              | Writes the note again for the current `subject`.                                                         |
| `show`                 | Reads everything. Saved as `view-main`.                                                                  |
| `repin`                | Changes the settings. New content comes with the next `render`.                                          |

## The note

`note-outputs-out_<purpose>` has this `summary`:

| Field               | Means                                                                     |
| ------------------- | ------------------------------------------------------------------------- |
| `state`             | `delivered`, `behind` or `stuck`.                                         |
| `purpose`, `output` | What it is about, and which behavior delivers it.                         |
| `id`                | The object's id outside, or null when there is none yet.                  |
| `deliveredAt`       | When it last said what it should.                                         |
| `behindSince`       | Since when it does not.                                                   |
| `attempts`          | How many there have been in all.                                          |
| `nextAt`            | Not tried before this.                                                    |
| `reason`            | Why the last one failed.                                                  |
| `unsure`            | An attempt was cut off, and may have made an object nobody has the id of. |

- **`behind`** looks after itself: it is tried again after 1, 2, 4 minutes and
  so on, up to an hour, or when the target said to.
- **`stuck`** needs a person. The target refused it, ten tries failed, an
  expression gives no value for this item, or it can't be told whether an object
  was made. Tell somebody, with the `reason`.

Don't gate a stage on `delivered` unless the work really has to wait for it. A
chat that is down would then stop your factory.

## When it is stuck

Put right what `reason` says, then:

```sh
swamp behavior run alert-1-outputs retry --input purpose=incident_message
```

If the reason says that there may be an object, look for it first. Give its id
with `--input id=...`, or say that there is none with
`--input looked:json=true`.

New content also makes a stuck purpose try again, unless there are
[two objects](#two-objects).

If swamp says that no behavior definition is named after the ledger, a kill came
during its very first run. `swamp data prune` clears that. It deletes the data
of every behavior that no longer exists, for good, so look at
`swamp data prune --dry-run` first. Nothing was sent by then, and the next run
of the workflow makes the ledger again.

### Two objects

An attempt can report after its time, for example when the machine was asleep.
By then it was given up: you may have run `retry`, or another attempt began. The
ledger then never decides by itself. The purpose is `stuck`, and `reason` names
every id it knows. New content does not change that.

Look at the target and keep one object at most. Then give its id to `retry`. If
no id is known and there is no object, use `looked`.

Two late reports change nothing. One is sure that it made no object. The other
made the one the ledger already knows.

So a second object is rare, and not impossible: a request that was already on
its way cannot be called back.

## Your process

It must let the item take `advance` and `note` in every state, also in a final
one, or the last change is never shown. This one starts the
[workflow](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#the-workflows)
`outputs` whenever an item enters a state:

```ts
// extensions/models/incident_process.ts
import { z } from "npm:zod@4.6.7";

const states = ["new", "open", "closed"];

const method = (description: string) => ({
  description,
  arguments: z.object({}),
  execute: () => Promise.resolve({ dataHandles: [] }),
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "incident-*" },
  lifecycle: {
    states,
    initial: "new",
    final: [],
    transitions: {
      open: { from: ["new"], to: "open" },
      incident_close: { from: ["open"], to: "closed" },
      incident_reopen: { from: ["closed"], to: "open" },
      ...Object.fromEntries(
        ["note", "link", "set_field", "advance"].map((
          m,
        ) => [m, { from: states }]),
      ),
    },
    triggers: ["open", "closed"].map((state) => ({
      on: { transition: { to: state } },
      signal: {
        workflow: "outputs",
        key: "item-changed",
        scope: "${{ self.name }}",
        payload: { item: "${{ self.name }}" },
      },
    })),
  },
  methods: [{
    incident_close: method("Close the incident"),
    incident_reopen: method("Open it again"),
  }],
};
```

This needs `@swamp/factory/item` 2026.12.24.1 or later, which takes notes from
this ledger by itself. An older item takes them only if it is created with
`noteSources: ["@swamp/factory/outputs"]`.

If content depends on a ledger's note, such as how many alerts are firing, run
the workflow after that ledger has recorded, too.
