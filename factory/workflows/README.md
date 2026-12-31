# @swamp/factory/workflows

Workflows for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp. Use them as they are, or copy one and change it.

- [`drive`](#drive) takes an item through its stages, without `swamp serve`.
- [`heal`](#heal) starts the items again that got stuck, without `swamp serve`.
- [`verify`](#verify) runs your checks on one version of something.

## drive

Takes one item as far as it goes: it starts the workflow of the item's stage,
then that of the next one, until a person is needed. Run it by hand, from your
agent, from cron or in CI:

```sh
swamp workflow run @swamp/factory/drive --input item=acme-42 --input next=acme_next
swamp data get acme-42 view-next
```

| Input    | Means                                                                              |
| -------- | ---------------------------------------------------------------------------------- |
| `item`   | The item's behavior name                                                           |
| `next`   | The method of your process that says what comes next. Its name must end in `_next` |
| `stages` | How many stages or overdue timers to run at most, from 1 to 8. Without it, 8       |

You need two things in your factory:

- **The `next` method.** The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory)
  has it, to copy. It reads the triggers and timers that your process declares.
- **Stages that `claim`,** with the inputs `item` and `id`, as the
  [lease README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#one-run-per-stage)
  shows. Without it, two runs at once do a stage's work twice. It needs
  `@swamp/factory/lease` 2026.12.28.1 or later.

  `id` is what your `next` answers as `id`, so that a stage never takes a new
  item for an older one of the same name. It needs `@swamp/factory/lease`
  2026.12.30.2 or later. A stage without that input is started too, unless its
  inputs say `additionalProperties: false`: add `id` there.

`view-next` on the item says how it ended, in `action`:

| `action`   | Means                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| `wait`     | Nothing is to be done in this `state`: it waits for a person                                                  |
| `ended`    | The item is done                                                                                              |
| `stopped`  | The item is still in the state whose stage was started: it failed, waits for something, or another run has it |
| `workflow` | As many as `stages` were done, and there is more: run it again                                                |
| `method`   | The same, and a timer is overdue                                                                              |

The run fails when a stage did.

- **Timers fire on the next run,** before the stage they watch. So they are late
  by up to the time between two runs. A trigger with a `schedule` does not fire
  here: give that work to cron too.
- **For all items at once,** name them in a workflow of your own:

  ```yaml
  inputs:
    properties:
      items: { type: array, items: { type: string } }
    required: [items]
  jobs:
    - name: all
      steps:
        - name: drive-${{ self.item }}
          forEach: { item: item, in: "${{ inputs.items }}" }
          allowFailure: true
          task:
            type: workflow
            workflowIdOrName: "@swamp/factory/drive"
            inputs: { item: "${{ self.item }}", next: acme_next }
  ```

- **Under `swamp serve`, a grant for this workflow is a grant to move items.**
  By default it covers every step: what the `next` method answers, which are the
  stages, and the methods of timers that are overdue. The rules of your process
  still hold for each. Start serve with `--steps-require-explicit-grant` to
  judge every step by what the person may do, or give the grant only to those
  who may move items. And let a method whose name ends in `_next` only answer.
- **After a crash, run it again.** The stage that was cut off starts anew, on
  the same computer at once. `swamp run doctor --fix` clears the killed runs
  from the list. A run of `drive` through `swamp serve` is not continued by
  itself, but the stage it was in is.
- **Ctrl-C is not a crash.** The stage fails, and its last steps still run. If
  one of them reports a failed stage, the item goes where that sends it, such as
  `needs_attention`.
- **When two runs find the same timer overdue,** one of them fires it, and the
  other fails with exit code 1 and changes nothing. Cron may send you a mail
  about that.
- **While a `swamp serve` runs on this datastore, add `--server <url>`,** to
  this and to every step that you run by hand. Without it swamp refuses, and
  changes nothing.
- **Checkouts that share a datastore can start the same stage at the same
  moment:** one does the work at a time. This needs swamp 20261229.183410.0 or
  later in every checkout. With an older one, both could do it
  ([swamp-club#6563](https://swamp-club.com/lab/6563)).
- **On an S3 or GCS datastore** nobody else can write while a stage's long step
  runs, in any clone. And what a run did reaches the others only when it ends,
  so the work of one that was killed can be done again in another clone: all of
  its stages. With `stages: 1` it is one stage at most. Run it more often then,
  or until `view-next` says something else than `workflow` or `method`. A team
  is better off with a server.

  ```sh
  swamp workflow run @swamp/factory/drive \
    --input item=acme-42 --input next=acme_next --input stages=1
  ```

## heal

Finds the items that nothing moves on, and drives each of them by one stage. It
is for a factory without `swamp serve`: a stage that never started, one whose
run was killed, and a timer that is overdue. Let cron run it:

```sh
*/30 * * * * cd /path/to/repo && swamp workflow run @swamp/factory/heal --input prefix=acme- --input next=acme_next
```

| Input     | Means                                                                          | Without it |
| --------- | ------------------------------------------------------------------------------ | ---------- |
| `prefix`  | What the names of your items begin with. All of them have the same process.    | Refused    |
| `next`    | The method of your process that says what comes next, as for [`drive`](#drive) | Refused    |
| `quiet`   | For how many minutes an item has been in its state before it counts as stuck   | 20         |
| `most`    | How many items to drive in one pass                                            | 10         |
| `minutes` | Longer than any one stage takes. See below, at "one pass at a time"            | 120        |

It needs what [`drive`](#drive) needs, `@swamp/factory/lease` 2026.12.29.2 or
later, and a `next` method that answers `working`. If yours is older, copy it
from the
[factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory)
again. `heal` says so before it drives anything.

**The run fails when a person should look,** so cron can tell you. The end of
its output says what to do. `swamp data get healer-acme report-main` has it all:

| Output      | Means                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `moved`     | They left their state                                                                             |
| `still`     | They are where they were: another run has the stage, or it waits for something                    |
| `failed`    | Their drive failed, with the `run` to look at. The next pass tries again, up to `maxClaims` times |
| `missed`    | They could not be tried at all, as when the pass itself had trouble. The next pass does it        |
| `lost`      | Their last move was cut off, and only a person can say where they are. They are not driven        |
| `moving`    | Their move began less than two minutes ago and is not recorded yet                                |
| `unknown`   | This checkout does not know them. See the datastore below                                         |
| `dismissed` | A person [dismissed](#items-that-no-checkout-knows) them. They are not driven                     |
| `left`      | How many more were due than `most`                                                                |

- **It never works beside another run.** The stage's
  [`claim`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#one-run-per-stage)
  decides whether anything starts. So an item that somebody works on is left
  alone, however long it has been in its state.
- **A stage is not started for ever.** After `maxClaims` the stage sends its
  item to a person, and `heal` leaves it there.
- **An item that lost its move** comes up in every pass until a person
  [repairs it](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#an-item-that-lost-a-move).
- **None is forgotten.** The one that was tried longest ago goes first, so those
  that fail each time do not keep the others waiting.
- **One pass at a time.** One that starts beside another does nothing. When a
  pass was killed on this computer, the next one takes over at once. On another
  computer nobody can tell, so there it waits until `minutes` have passed
  without a sign.
- **A stage that ends well and moves nothing is started again in every pass.**
  If it gives its claim back with `counts: false`, as when it looks whether
  something has arrived, that goes on for ever. So let such a stage cost little.
- **It does not see** an item that waits for a person, nor a trigger with a
  `schedule`.
- **With a datastore that you share, run it in one checkout only.** What a
  killed run did there has not reached the others, so they do that stage again.
  It must be a checkout that knows the items: the one that opened them, or any
  one after `swamp datastore config migrate`.
- **A pass costs little when nothing is stuck.** On a laptop, with a local
  datastore, one took about 1 second, and about 2 with 1000 items in the
  repository. Each item that it drives adds about 1 second to what its stage
  takes. On an S3 or GCS datastore every pass also uploads its records.
- **Not needed under `swamp serve`,** which
  [recovers by itself](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#choose-how-it-runs)
  when every step of your stages has a guard. With `--server <url>` a pass works
  there too, and the server's own start of a stage and that of `heal` still do
  its work once.

### Items that no checkout knows

When the clone that opened an item was deleted, no checkout can drive it. While
others are due, a pass only lists it in `unknown`. When none of the due items is
known, the pass fails. If somebody still has the clone, run
`swamp datastore config migrate` there. If nobody needs the items any more,
dismiss them. The failed pass ends with the command:

```sh
swamp behavior run healer-acme dismiss \
  --input 'items:json=["4f1c…"]' --input reason="Opened in a clone that is gone"
```

It needs `@swamp/factory/lease` 2026.12.30.3 or later.

- **The passes leave them and still list them** in `dismissed`.
- **An item comes back by itself** when it moves, when it loses a move, or when
  this checkout knows it again.
- **To take them all back yourself,** run
  `swamp data delete healer-acme dismissed-main --force`. The next pass names
  them again.
- **An item is dismissed as it is when you run the command.** If it moved after
  the pass named it, it is dismissed in its new state.
- **Finished items may be in the command too.** When this checkout knows none of
  the items, nothing tells it which states are the last ones.
- **It takes 50 items at once.** With more, run `heal` again for the others.
- **It refuses an item that this checkout knows,** and a method that runs with
  the rights of whoever asked, as nobody can look items up there.
- **Who, when and why is kept.** `swamp data get healer-acme dismissal-<id>`
  shows it.

## verify

Runs your checkers on the current version of something, side by side, and leaves
the result on the item for a gate to read.

### Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
and then the checker `acme-45-tests` from
[checker-command's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/checker-command/README.md#start),
which also opens the item `acme-45` and its two ledgers:

```sh
swamp extension pull @swamp/factory/workflows
swamp workflow run @swamp/factory/verify \
  --input item=acme-45 --input kind=commit \
  --input 'checkers:json=["acme-45-tests"]'
```

### Inputs

It needs `@swamp/factory/findings` 2026.12.24.1 or later.

| Input           | Means                                                                                      | Without it            |
| --------------- | ------------------------------------------------------------------------------------------ | --------------------- |
| `item`          | The item's behavior name. Its ledgers are `<item>-findings` and `<item>-evidence`.         | Refused               |
| `kind`          | What to check: `plan`, `commit` or your own. The item's current version of it is used.     | Refused               |
| `checkers`      | The behavior names of the checkers: anything with a `check` method that keeps `checker@1`. | Refused               |
| `repairWith`    | A worker that fixes what blocks: `acme-45-worker`. See [Repair](#repair).                  | Nothing is repaired   |
| `since`         | When the item entered its state. See [After a crash](#after-a-crash).                      | All checkers run      |
| `lease`, `turn` | The stage's claim. See [After a crash](#after-a-crash).                                    | No claim is asked for |

**The run succeeding does not mean the checks passed.** It means they were
recorded. Your process decides by reading the item's notes.

Name each kind you check in the settings of both ledgers, with `plan: []` for
none. A ledger refuses answers about a kind it leaves out, so the gate stays
shut.

- **A checker that crashes** does not stop the others or fail the run. Its
  verifier stays missing, so the gate stays shut.
- **A checker that dies without a word** leaves its earlier answer about the
  same version standing. If a stage needs a new one each time, have its gate
  compare `verifiedAt`; the factory README shows how.
- **Both ledgers write their notes at the end,** whatever happened before.

### After a crash

**`swamp serve` goes on with a run by itself,** also after a normal stop, such
as a deploy. Every step is safe to run again, and the check that was cut off is
done anew. Without serve, start verify again, let its stage do that, or use
`swamp workflow recover @swamp/factory/verify` and then the `resume` it names.
Upgrade when no run is cut off: swamp does not continue one that an older
version started.

**With `since`, a check that had finished is not done again.** A checker is
skipped when it said `pass` or `fail` about this same version since then, with
the settings it has now. That matters for an AI review, which costs something. A
stage that begins with
[`claim`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#one-run-per-stage)
gives it so:

```yaml
- name: verify
  dependsOn:
    - { step: claim, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: workflow
    workflowIdOrName: "@swamp/factory/verify"
    inputs:
      item: ${{ inputs.item }}
      kind: commit
      checkers: ["${{ inputs.item }}-tests"]
      since: ${{ steps.claim.outputs.entered }}
      lease: lease-${{ inputs.item }}-stage-building
      turn: ${{ steps.claim.outputs.turn }}
```

**With `lease` and `turn`, verify repairs nothing once its stage has lost the
claim.** It asks right before each repair. Give both to verify in every stage
that claims: after a stop of serve, swamp goes on with verify before the stage,
and by then another run may have the stage.

- **It needs** `@swamp/factory/findings` 2026.12.28.1 and `@swamp/factory/lease`
  2026.12.28.1 or later. With older findings all checkers run, as without it.
  Upgrade `findings` and `evidence` to 2026.12.30.2 together: beside an older
  one every checker runs again. So does each that answered before the upgrade,
  once.
- **A check that could not run, runs again.** So does every one once the item
  has left the state and come back, and after a repair.
- **A review that was cut off before its answer was saved** is paid for again.
- **A review can be repeated once more** if serve is stopped during it and
  another run asks for the stage before it is done. Both answers are about the
  same version. Without `lease`, a crash of serve can do the same.

### How it ended

The last step, `result`, says what the checkers you gave it came to:

| `result`    | Means                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `pass`      | They passed, and nothing they found blocks.                                                                                       |
| `fail`      | They all ran, and one of them failed or found something that blocks.                                                              |
| `attention` | A person should look: one crashed, could not run, or is required and skipped; or there was nothing to run; or repair had to stop. |

`why` says it in words. A stage that runs verify as a step chooses from it:

```yaml
- name: verify
  task:
    type: workflow
    workflowIdOrName: "@swamp/factory/verify"
    inputs:
      item: ${{ inputs.item }}
      kind: commit
      checkers: ["${{ inputs.item }}-tests"]
- name: rework
  dependsOn:
    - step: verify
      condition: { type: succeeded }
  # A guard says when to skip.
  guard: ${{ steps.verify.outputs.result.result != 'fail' }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}
    methodName: acme_rework
```

It covers only those checkers. The gate reads everything on the item, so a
`pass` here does not promise that it opens: a check from another stage may still
block. Keep the rule itself in your process.

### Repair

With `repairWith: <item>-worker`, what these checkers found is repaired and they
all check again, for at most three rounds. A round runs only when they come to
`fail`, by the table above: when one crashed or could not run, that is not for a
worker to fix. Each checker runs once when all is clean.

**Repair only in a stage whose own checkers cover its whole gate.** A repair
makes a new version, and nothing recorded about the old one counts for it. In a
later stage `verify` could pass while the gate waits for checks that will never
run on the new version. Such a stage sends the item back instead. Keep a check
against the plan in the stage that repairs, since a repair can make a test pass
by removing it.

- **A repair that fails does not fail the run.** Its step shows as failed, the
  next round tries again, and `result` says `fail`. So read `result`, and not
  only whether the run succeeded.
- **A usage limit ends the repairs.** `result` is `attention`, and `why` has the
  agent's message.
- **So does a used-up budget, and the third round.** `result` stays `fail`, and
  `why` says which of them it was.
- **A `repairWith` that cannot repair stops everything before a checker runs.**
  `result` is `attention`, and `why` says
  `repairWith names no worker: <the name>; nothing was checked`.
- **On a remote worker,** give the step that runs `verify` its labels and
  `writes: true`. The checks and repairs then run there. All other steps only
  read and write notes, and stay on the orchestrator, so a slow connection does
  not slow them down.

[`worker-agent`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/worker-agent/README.md#repair)
can repair a commit. For anything else, give a behavior two methods:

- `work` takes a `subject`, fixes what the findings ledger's `blockers` lists
  for it, and calls the item's `advance` for the new version. If it makes none,
  the same version is checked again.
- `state` takes an optional `subject`, and answers with `repairs: true` and
  `stop`: why no other attempt should start just now for that subject, or `""`.
  It may add `exhausted`: why there cannot be another one at all, or `""`. Both
  end the rounds. `stop` makes the result `attention`, and `exhausted` leaves it
  `fail`.

A worker of your own passes `assertRepairConformance` (`repair@1`), in
[`factory/_shared/testing/`](https://github.com/swamp-club/swamp-extensions/tree/main/factory/_shared/testing)
of the kit's repository. No extension brings it along, so copy it from there.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
