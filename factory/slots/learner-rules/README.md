# @swamp/factory/learner-rules

Counts how often work that a checker or decider let through went bad later, and
proposes what a person should look at. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the learner slot (`learner@1`).

A proposal reads like this:

> acme: the checker "security" passed 41 items, and 6 of them went bad

It comes with the names of the 6 items. The learner asks no AI, and it changes
no rule, setting or prompt: a person decides what to do.

## Start

Your factory must keep what became of its work:
[the outcome ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outcome/README.md)
has a watch to copy, which ends with `settle`. For items whose names begin with
`acme-`:

```sh
swamp extension pull @swamp/factory/learner-rules
swamp behavior create @swamp/factory/learner-rules acme-learner \
  --global-arg items=acme
swamp behavior run acme-learner open
swamp behavior run acme-learner learn --input run=first
swamp data get acme-learner learned-first
```

With few items that is an empty list of `proposals`. `settled` says how many
items it looked at.

## Methods

Arguments in brackets are optional.

| Method  | Arguments       | What it does                                                                                                |
| ------- | --------------- | ----------------------------------------------------------------------------------------------------------- |
| `open`  | none            | Saves the settings it was created with. Safe to run again.                                                  |
| `learn` | `run`, [`days`] | Looks at items whose watch ended in the last `days`, 90 without it. Saves what it found as `learned-<run>`. |
| `repin` | `settings`      | Changes the settings. What was proposed stays.                                                              |
| `show`  | none            | Lists every proposal so far with its numbers. Saved as `view-main`.                                         |

## Settings

| Setting     | Means                                                                       | Without it                         |
| ----------- | --------------------------------------------------------------------------- | ---------------------------------- |
| `items`     | What the names of the items to learn from start with, such as `acme`.       | Refused                            |
| `proposals` | What the names of the items for its proposals start with. Not like `items`. | `tuning`                           |
| `bad`       | The kinds of report that say that work went bad.                            | `reverted`, `reopened`, `recurred` |
| `minItems`  | It proposes nothing about fewer items than this.                            | 20                                 |
| `minBad`    | The same for how many of them went bad.                                     | 3                                  |
| `minShare`  | The same for their share. 0.1 is one in ten.                                | 0.1                                |
| `most`      | How many proposals one run hands on, the highest share first.               | 3                                  |

**The three limits are guesses.** No factory has run with them for long. When
the proposals are not worth your time, raise them.

## What it counts

| Count        | Of                                                   | Bad when                       |
| ------------ | ---------------------------------------------------- | ------------------------------ |
| `passed`     | The items that a checker passed.                     | The item went bad.             |
| `answered`   | The items for which a decider's answer stood.        | The item went bad.             |
| `overridden` | The items for which a decider answered the question. | An override chose another one. |

- **Only items whose watch has ended count.** Reverts come early and good news
  late, so before that every share would look too high. Ones with a report that
  are still watched are listed as `waiting`. When an item went out more than
  once, the last version of each kind has to be through its watch.
- **An item counts once,** also when it was reverted, repaired and sent out
  again. It is bad for a checker when a version that this checker passed went
  bad.
- **A new version or model is counted apart,** where the checker or decider says
  which one it is. Changed settings are not seen.
- **What could not be read is no pass.** The item is left out of that count and
  listed as `unread`.
- **A decider that asks for a person** is not counted for that answer.
- **What a person passed by hand** is counted together, without names.

## What it writes

`learned-<run>` has the `proposals` that no item was opened for, each with its
`item`, `title` and `record`. `leftOver` has the titles of those beyond `most`.
The next run hands them on.

`proposal-<item>` has the `details` of one:

| Field          | Means                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `count`        | `passed`, `answered` or `overridden`.                                                                 |
| `name`         | The verifier or the question, and for an answer its `outcome`.                                        |
| `who`          | The checker or decider with its type, version and model. `<item>` in its name stands for each item's. |
| `items`, `bad` | How many items it counted, and how many of them went bad. `share` is the one by the other.            |
| `badItems`     | The names of the bad ones, by what was reported.                                                      |
| `ofAll`        | The same for all items of that time, to compare with.                                                 |

**Every item backs a proposal about the same thing once.** After a proposal its
count starts again, also when a person declined it. So the next run does not
repeat it, and it comes back once enough new items say the same. Older items
that it has not counted are new to it too, so a larger `days` can bring one
back. A learner that you delete and make again has forgotten everything.

It repeats no reason of a revert and no other text by strangers. An item with a
checker, decider or answer whose name could be such a text is `unread`: one with
line breaks or unusual signs, or a space in the `id`, `model` or `version`.

## Open an item for each proposal

Each proposal becomes an item in a small factory of its own. Its process waits
for a person:

```ts
// extensions/models/tuning_process.ts
import { z } from "npm:zod@4.6.7";

const states = ["new", "proposed", "accepted", "declined"];

const decide = (description: string) => ({
  description,
  arguments: z.object({}),
  execute: (_args: unknown, context: { lifecycle?: { state: string } }) => {
    if (!context.lifecycle) throw new Error("No process applies to this item");
    return Promise.resolve({ dataHandles: [] });
  },
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "tuning-*" },
  methods: [{
    tuning_accept: decide("Something will be changed because of this"),
    tuning_decline: decide("Nothing will be changed because of this"),
  }],
  lifecycle: {
    states,
    final: ["accepted", "declined"],
    transitions: {
      open: { from: ["new"], to: "proposed" },
      note: { from: states },
      link: { from: states },
      set_field: { from: states },
      advance: { from: states },
      tuning_accept: { from: ["proposed"], to: "accepted" },
      tuning_decline: { from: ["proposed"], to: "declined" },
    },
  },
};
```

This workflow opens the items. Make it with `swamp workflow create acme-learn`,
and put this below its `description`:

```yaml
# acme-learn
trigger:
  schedule: "0 8 * * 1"
jobs:
  - name: learn
    steps:
      - name: learn
        task:
          type: behavior
          behavior: acme-learner
          methodName: learn
          inputs:
            run: ${{ run.id }}
  - name: open
    dependsOn:
      - job: learn
        condition: { type: succeeded }
    steps:
      - name: open-${{ self.proposal.item }}
        forEach:
          item: proposal
          in: ${{ data.latest("acme-learner", "learned-" + run.id).attributes.proposals }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/item"
          behaviorName: ${{ self.proposal.item }}
          methodName: open
          inputs:
            title: ${{ self.proposal.title }}
            source:
              slot: acme-learner
              ref: ${{ self.proposal.record }}
```

`swamp serve` runs it every Monday at 8. Without a server, let cron run
`swamp workflow run acme-learn`.

The item's `source.ref` names the record with the numbers. Look at it, and then
say what comes of it:

```sh
swamp data get acme-learner proposal-tuning-1f0c9a2b7d3e-1
swamp behavior run tuning-1f0c9a2b7d3e-1 tuning_accept
```

`tuning_accept` changes nothing by itself. Change the rule, the checker or its
prompt as you always do.

A run that was killed loses nothing: the next one hands on every proposal that
has no item. One whose item you delete comes back for the same reason, so
decline it instead.

When the kill came while an item was being opened, the next run fails and says
that the item has a lost transition: swamp can't know how far it got. If
`swamp data query 'modelName == "<item>" && name == "item-main"'` finds the
record, it was opened: run `swamp behavior lifecycle set <item> proposed`. If
there is none, set `new`, and the next run opens it.

## Limits

- **It does not say why.** A checker that passed bad work stood beside it, and
  another one may be to blame. Compare its share with `ofAll`.
- **It cannot tell whether a gate is too strict.** Work that was stopped has no
  outcome.
- **It knows only what was reported.** A revert that nobody recorded counts as
  good work. A new version that has no outcome yet is not seen, so its item
  counts by the versions before.
- **Ratings do not count,** unless you name `rating` in `bad`. Then each of them
  does, good ones too.
- **`acme` also takes in `acme-web-7`.** Give factories names that do not begin
  alike.
- **Anyone who may run the outcome ledger can write what is not so.** Let no
  gate open because of what a learner says.
- **Items in clones that share no datastore** are not seen.
