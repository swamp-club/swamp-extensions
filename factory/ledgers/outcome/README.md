# @swamp/factory/outcome

What became of finished work: it was reverted, reopened, came back, was rated,
or nothing was reported. Use it to learn whose yes was wrong. It is a ledger,
one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

A report can come weeks after an item is done. Beside the first one, the ledger
keeps a copy of the checks and decisions that had let the work through.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-outcome`:

```sh
swamp extension pull @swamp/factory/outcome
swamp behavior create @swamp/factory/outcome acme-42-outcome
swamp behavior run acme-42-outcome open \
  --input 'settings:json={"requiredOutcomes":{"commit":["settled"]}}'
swamp behavior run acme-42 advance --input kind=commit --input digest=4b1d0a
swamp behavior run acme-42-outcome record \
  --input subject=commit:acme-42@4b1d0a#1 \
  --input kind=reverted --input ref=9f2c1e --input 'reason=Sign-in was broken'
swamp behavior run acme-42-outcome show
```

The answer has the report under `entries` and the copy under `letThrough`.

## Methods

Arguments in brackets are optional.

| Method    | Arguments                                              | What it does                                                                            |
| --------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `open`    | `settings`                                             | Gives the ledger its settings. Safe to run again with the ones it has.                  |
| `record`  | `subject`, `kind`, `ref`, [`reason`], [`data`], [`by`] | Keeps one report. The same one again changes nothing.                                   |
| `settle`  | `subject`                                              | Says that the watch over the subject has ended. Safe to run again.                      |
| `summary` | `subject`                                              | Writes the note again, after something failed.                                          |
| `repin`   | `settings`                                             | Changes the settings and judges everything by the new ones.                             |
| `show`    | none                                                   | Reads every subject with its reports and what had let it through. Saved as `view-main`. |

**`kind`** is `reverted`, `reopened`, `recurred`, `rating`, or your own.

**`ref`** says what the report is about: the reverting commit, a ticket, a
survey. Two reports with the same subject, `kind` and `ref` are one, and the
first stays as it is. So a webhook that is delivered twice counts once.

**A `rating`** also goes by who gave it: one with a new `ref` replaces that
person's last. One whose `ref` that person has used before changes nothing, so
give each rating its own, such as the id of the survey's answer. Say who with
`by` when swamp cannot tell, as in a workflow that a webhook starts. Without it
such a rating is refused.

**`by`** is who the entry comes from, as the caller says: `kind` (`person`,
`agent` or `rule`), `id`, and optionally `model` and `version`. Without it,
swamp says who ran the method. What a caller says is never marked as verified.

Every report needs the item's current subject. An item that is done keeps its
last one, so `record` still takes a revert months later.

## Settings

| Setting            | Means                                                                                                  | Without it                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `requiredOutcomes` | What each kind of subject needs: `settled`, or kinds of report. An empty list means nothing is needed. | `open` is refused. So is `record` for a kind of subject it leaves out |
| `dataSchema`       | The shape of every report's `data`, as a JSON Schema with a `version`.                                 | Any `data`                                                            |
| `kindSchemas`      | The same for one kind of report, by its name.                                                          | `dataSchema` for all                                                  |

## What it writes

### What a gate reads

`note-outcome-<kind>` on the item has this `summary`:

| Field             | Means                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `missing`         | What `requiredOutcomes` still asks for.                                                        |
| `settled`         | Whether the watch has ended.                                                                   |
| `nothingReported` | True when the watch has ended and there is no report of any kind. A later report turns it off. |
| `kinds`           | What was reported, by kind: the `count`, and `at`, the time of the newest.                     |

Let no gate open because an outcome is good. Whoever may run `record` can say
anything, and nothing here is proof.

### What had let it through

The first `record` or `settle` for a subject copies this once, into a record
named `let-through-...`. It never changes after that, not even when you swap a
checker or `repin`. So record nothing before the work is out, and make the first
call where swamp can look the item and its ledgers up: in a checkout that knows
them, and not in a method that runs with the rights of whoever asked. What is
under `unread` stays there for good.

| Field       | Holds                                                                                                     |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| `findings`  | Each checker's verdict, and how many findings it had by what became of them.                              |
| `decisions` | What stood for each question, which of them a person had overridden, and each answer with its confidence. |
| `evidence`  | Which evidence there was, and whether a swamp run made it.                                                |
| `others`    | Which other ledgers had a note on the item.                                                               |
| `unread`    | What could not be copied, and why.                                                                        |

With each comes who said it, and the behavior, record and version it came from.

It holds no titles, reasons or other text, since strangers may have written some
of it. To read those, look in the item's own ledgers.

`unread` says why something is not there. No such fault stops a report:

| Why             | Means                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `missing`       | The ledger has no entry about that subject, or is gone.                                            |
| `pending`       | That ledger had not finished writing its note.                                                     |
| `damaged`       | It could not be understood.                                                                        |
| `failed`        | Reading it failed.                                                                                 |
| `unknown_owner` | Swamp could not tell whether the records are this item's or those of an earlier one with its name. |

### Across all items

This lists the ledgers that have a revert:

```sh
swamp data query 'modelType == "@swamp/factory/outcome" && name.startsWith("judged-") && attributes.entries.exists(e, e.kind == "reverted")' \
  --select modelName --limit 1000
```

The ledger's `show` then says what each checker and decider had said.

## Watch an item before it is done

Your process can wait for two weeks after the work is out. This changes the
process from the
[factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory).
`watching` has only a timer. `settling` is a short stage that says the watch has
ended.

In `extensions/models/acme_process.ts`:

```diff
   "building",
+  "watching",
+  "settling",
   "needs_attention",
```

```diff
-export const workingStates = ["planning", "building"];
+export const workingStates = ["planning", "building", "settling"];
```

```diff
+const outcome = 'self.data["note-outcome-commit"]';
+const isSettled = [
+  `${outcome} != null`,
+  `${outcome}.attributes.current`,
+  `"summary" in ${outcome}.attributes`,
+  `size(${outcome}.attributes.summary.missing) == 0`,
+].join(" && ");
+
 const requires = (message: string, ...all: string[]) => ({
```

```diff
-      acme_ship: { from: ["building"], to: "done" },
+      acme_ship: { from: ["building"], to: "watching" },
+      acme_watched: {
+        from: ["watching"],
+        to: "settling",
+        requires: {
+          when: '${{ !("since" in args) || args.since == lifecycle.since }}',
+        },
+      },
+      acme_settled: {
+        from: ["settling"],
+        to: "done",
+        requires: {
+          when: "${{ " + isSettled + " }}",
+          message: "The outcome is not settled.",
+        },
+      },
+      // Not acme_resume, which would do the work again. An item that stalled
+      // before anybody approved its plan cannot go this way.
+      acme_settle_again: {
+        from: ["needs_attention"],
+        to: "settling",
+        ...requires("The plan has no approval.", planIsApproved),
+      },
```

```diff
-    timers: workingStates.map((state) => ({
-      in: state,
-      after: "2h",
-      run: "acme_stalled",
-    })),
+    timers: [
+      { in: "watching", after: "14d", run: "acme_watched" },
+      ...workingStates.map((state) => ({
+        in: state,
+        after: "2h",
+        run: "acme_stalled",
+      })),
+    ],
```

The plan's approval is asked for again where a person puts an item back to
settling. See
[the approval ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md#in-your-process).

Give the timer of `watching` no `maxLate`. With one, a pass that comes too late
leaves the item there for good.

In `extensions/models/acme_stages.ts`:

```diff
     acme_ship: stage("It is out"),
+    acme_watched: stage("The watch is over"),
+    acme_settled: stage("What became of it is known"),
+    acme_settle_again: stage("A person looked at it, and the work is out"),
```

The workflow `acme-settling` is
[the lease README's stage](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#one-run-per-stage)
with `settling` in place of `building`. Its step `work` is this task, and its
step `move` runs `acme_settled`:

```yaml
task:
  type: behavior
  behavior: ${{ inputs.item }}-outcome
  methodName: settle
  inputs:
    subject: ${{ data.latest(inputs.item, 'subject-commit').attributes.subject }}
```

Create and `open` the item's outcome ledger, and `advance` its commit, before
`acme_ship`. Without them `settling` fails and a person has to look.

The timers fire in `swamp serve`. Without a server,
[`@swamp/factory/heal`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md)
moves the item on at its first pass after the two weeks.

### Report a revert

Nothing here looks for reverts. A person, or the workflow of a webhook, reports
them, with this task:

```yaml
task:
  type: behavior
  behavior: ${{ inputs.item }}-outcome
  methodName: record
  inputs:
    subject: ${{ data.latest(inputs.item, 'subject-commit').attributes.subject }}
    kind: reverted
    ref: ${{ inputs.commit }}
    reason: ${{ inputs.reason }}
```

A revert does not move the item. It is kept while the item is watched, and after
it is done.

## Limits

- **It knows only what it is told.** `nothingReported` does not say that the
  work held up, only that nobody said otherwise.
- **`reason` and `data` are what the sender wrote.** `show` has them under
  `untrusted`, and the note leaves them out. Give them to no AI as instructions.
- **The copy is of the moment of the first report,** so it has what the ledgers
  said then.
- **Upgrade `@swamp/factory/item` with it.** One from before 2026.12.30.5
  refuses this ledger's notes.
- **On a remote worker** swamp does not say who started the run, so entries are
  by `unknown`. See
  [what works on one](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
