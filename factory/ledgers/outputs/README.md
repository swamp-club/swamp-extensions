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

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-outputs`. This one is to show the item's title and
state in a message:

```sh
swamp extension pull @swamp/factory/outputs
swamp behavior create @swamp/factory/outputs acme-42-outputs
swamp behavior run acme-42-outputs open --input 'settings:json={"purposes":{
  "incident_message": {
    "output": {"type": "@swamp/factory/output-http", "name": "discord"},
    "content": {"title": "item.title", "state": "item.state"}}}}'
swamp behavior run acme-42-outputs render
swamp behavior run acme-42 summary
```

The note on the item says `behind`: there is something to show, and nothing has
shown it yet. That is the job of an output, as in
[output-http's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#start).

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

| Setting       | Means                                                                                            | Without it                                   |
| ------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `purposes`    | What to show, by name.                                                                           | Nothing is shown                             |
| `markerScope` | A word that goes into [the marker](#the-marker) of new objects. Set it in a copy of a datastore. | The ids tell factories apart, but not a copy |

Each purpose has:

| Part      | Means                                                                                                                                             | Without it            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `output`  | The one behavior that may deliver it: its `type` and `name`. The ledger tells no other what to send, and believes no other that says it was sent. | Refused               |
| `content` | CEL over `item` and `notes`, by name. It is saved in the clear, so no secrets.                                                                    | Refused               |
| `when`    | Nothing new is rendered while this is false. It doesn't take back what was sent.                                                                  | It is always rendered |

A vault reference in a setting
[is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).

`item` has `name`, `title`, `state`, `fields` and `links`. `notes` has the
summary of each note that counts now, named after the ledger and the kind with
underscores: `notes.findings_commit`. This ledger's own notes aren't there.

Nobody can hand it content. Whoever runs `render` only makes it look again.

## Methods

An item's ledger is named after it: `<item>-outputs`. The output's README has
[workflows to copy](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#the-workflows)
that call the first three.

Arguments in brackets are optional.

| Method      | Arguments                                                                   | What it does                                                                                                                                                                   |
| ----------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `prepare`   | none                                                                        | Saves nothing. Run it before `open`, so that a kill during its first run leaves nothing of yours behind.                                                                       |
| `open`      | `settings`                                                                  | Saves the settings. The same ones again change nothing.                                                                                                                        |
| `render`    | none                                                                        | Works out what each purpose should show now. What didn't change is left alone.                                                                                                 |
| `retry`     | `purpose`, [`id`], [`looked`]                                               | Delivers a purpose again: one that is stuck, or one that somebody changed by hand. `id` is the object to use from now on, and `looked` says that you looked and there is none. |
| `summary`   | `subject`                                                                   | Writes the note again for the current `subject`.                                                                                                                               |
| `show`      | none                                                                        | Reads everything. Saved as `view-main`.                                                                                                                                        |
| `repin`     | `settings`                                                                  | Changes the settings. New content comes with the next `render`.                                                                                                                |
| `begin`     | `purpose`, `budgetSeconds`                                                  | For the output only: starts an attempt, if one is due.                                                                                                                         |
| `record`    | `purpose`, `number`, `outcome`, [`id`], [`unsure`], [`reason`], [`retryAt`] | For the output only: says how the attempt went.                                                                                                                                |
| `inspect`   | `purpose`                                                                   | For the output only: says what a delivered object should show.                                                                                                                 |
| `inspected` | `purpose`, `revision`, `found`, [`reason`], [`restore`]                     | For the output only: saves what it found there, as `reconciled-<purpose>`.                                                                                                     |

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

It must let the item take `note` and `advance` in every state, also in a final
one, or the last change is never shown. Only a state that waits for an approval
leaves `advance` out: see [below](#a-state-that-waits-for-an-approval). This one
starts the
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

A process that has triggers for its stages, as in the factory README, takes
these beside them, for each of its states but `new`.

If content depends on a ledger's note, such as how many alerts are firing, run
the workflow after that ledger has recorded, too.

### A state that waits for an approval

It leaves `advance` out, so that nobody changes what people are asked about.
From 2026.12.31.1 on, `render` works there as long as it makes the same content
as before. So run the workflow
[once before the item moves there](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md#in-your-process),
and show nothing that changes during the wait, such as how many have answered. A
render that makes something else is refused until the item leaves that state.

## The marker

Each object has a marker, a short text that says whose it is. It is made from
the id that swamp gave the item, the ledger's name, the purpose and how many
objects there were before. Every clone of a factory makes the same one, and
another factory a different one, also when its items have the same names.

- **A copy of a datastore,** such as a test factory made from production, has
  the same ids. So have two factories from one git repository, for items whose
  behavior is a file in it. Before the copy delivers anything, set
  `markerScope: test` in the settings of its outputs ledgers, with `repin` in
  those that are open. The objects its items already had are still the
  original's: the copy knows their ids and would edit them. So give a copy with
  such items another target.
- **Changing `markerScope`** changes nothing about the objects there are. Do it
  while no delivery is under way: an attempt that was cut off before is not
  found by its old marker.
- **Delete an item's ledgers with it.** A recreated item with its old outputs
  ledger edits the old item's messages.
- **Objects from before 2026.12.28.1** keep the marker they have, and are
  updated as before. An attempt that was cut off just before you upgraded is not
  found by its old marker, which could be another factory's, so there can then
  be a second object.
- **Upgrade every clone** that shares a datastore. Until then two of them can
  make different markers, and after a crash one doesn't find what the other
  made.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
