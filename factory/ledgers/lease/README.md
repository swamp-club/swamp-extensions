# @swamp/factory/lease

Exclusive use of something shared, such as the workspace a worker writes in or a
staging environment. Use it when two items must never use the same thing at
once. It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

One holder has it at a time. When the holder crashes, the lease runs out and the
next one to ask gets it.

## Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
There is one lease per shared thing, named `lease-<resource>`, and an item says
when it is opened which leases it may hold. So this opens an item of its own,
`acme-43`, and takes the lease for its plan:

```sh
swamp extension pull @swamp/factory/lease
swamp behavior create @swamp/factory/item acme-43 \
  --global-arg 'leases:json=["lease-acme-43"]'
swamp behavior run acme-43 open --input title="Add a login page"
swamp behavior run acme-43 advance --input kind=plan --input digest=v1
swamp behavior create @swamp/factory/lease lease-acme-43
swamp behavior run lease-acme-43 open \
  --input 'settings:json={"workspace":{"path":"work/acme-43"},"term":60}'
swamp behavior run lease-acme-43 acquire --input subject=plan:acme-43@v1#1
```

An item that is open already refuses the lease with "not in the item's leases".
Change `leases` in its settings and run its `repin`, which your process must
list.

It needs `@swamp/factory/item` 2026.12.23.6 or later. An older one refuses its
note, so nothing can be acquired.

## Methods

Arguments in brackets are optional.

| Method    | Arguments                                    | What it does                                                                                                                                                                                                       |
| --------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `open`    | `settings`, [`by`]                           | Gives the lease its settings. Safe to run again with the ones it has.                                                                                                                                              |
| `acquire` | `subject`, [`by`], [`stage`]                 | Takes the lease for a subject that is current on its item, and returns its `turn` and `workspace`. Refused while anybody holds it.                                                                                 |
| `renew`   | `subject`, `turn`                            | Keeps it for another term.                                                                                                                                                                                         |
| `release` | `subject`, `turn`                            | Gives it back. Doing it twice is fine.                                                                                                                                                                             |
| `claim`   | `item`, [`id`], `state`, [`minutes`], [`by`] | Claims an item's stage, so that its work runs once. Answers `won`, and never fails because somebody else has it. Fails for an item that [lost a move](#an-item-that-lost-a-move). See [below](#one-run-per-stage). |
| `break`   | `reason`, [`by`]                             | Takes it from its holder, when `breakWhen` allows it. The reason is kept.                                                                                                                                          |
| `repin`   | `settings`, [`by`]                           | Changes the settings. Whoever holds the lease keeps the time they have.                                                                                                                                            |
| `show`    | none                                         | Reads who holds it, its settings and its last turns, with how each ended. Saved as `view-main`.                                                                                                                    |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified.

Every holder gets a higher `turn`. **Whoever lost the lease can do nothing with
it:** `renew` and `release` with an old turn are refused with `lease_lost`. So a
worker renews before it does something that cannot be undone, such as a commit,
and stops when that is refused.

`renew` is also refused when the item has moved on, for example to a new plan. A
lease that ran out can still be renewed while nobody else took it, so a run that
swamp continues after a crash goes on with the lease it had.

`release` does not say when somebody broke the lease in the meantime. `renew`
does, and `show` has the reason.

## Settings

| Setting     | Means                                                                             | Without it          |
| ----------- | --------------------------------------------------------------------------------- | ------------------- |
| `workspace` | `{ path, worker }`: the folder it is for and, if it is on one, the remote worker. | It is for no folder |
| `term`      | Minutes a lease lasts from the last `acquire` or `renew`.                         | `10`                |
| `maxHold`   | Minutes one holder may keep it in all.                                            | `240`               |
| `maxClaims` | How often a stage may be claimed for one entry into its state.                    | `3`                 |
| `breakWhen` | A rule for who may break it. Reads `actor` and `holder`.                          | **Nobody can**      |

**Set `term` longer than your longest attempt,** unless your worker renews while
it works. When a stage is started again after the lease ran out, it takes the
lease over and starts a second attempt in the same folder, beside the first.

**A stuck lease frees itself, so you may never need `breakWhen`.** Breaking one
lets somebody else into the workspace while the first may still be working. If
your team wants it, name who may, by their sign-in:

```yaml
breakWhen: 'actor.initiatedBy in ["user:sam", "user:ann"]'
```

`actor.kind` and `actor.id` are only what the caller says, so an agent can claim
to be a person. Swamp cannot tell an agent that uses your sign-in from you, so
give agents their own.

### The workspace

The path's last folder must be the lease's own name without `lease-`:
`lease-acme-42` can have `work/acme-42` and no other lease can. That way two
leases never have the same path. A path on a remote worker starts with `/`.

The lease never opens the folder or makes it. It also cannot see that two paths
overlap, as `work` and `work/acme-42` do, or that one is a link to another. Give
each item a folder of its own, beside each other.

Leave `workspace` out for anything else that only one may use, such as
`lease-staging`.

## One run per stage

A stage can be started by `swamp serve`, by `@swamp/factory/drive`, by cron and
by a person, and two of them may do it at the same moment. A guard on the item's
state does not stop the second one: it has looked before the first one is done.
So let every stage begin with `claim`, on a lease of its own that is named after
the item and the state. It needs no `open` and nothing in the item's `leases`.

Runs that start the same stage at the same moment share its lease, also from
several checkouts of one datastore. This needs swamp 20261229.183410.0 or later
in every checkout. With an older one, both could do the work
([swamp-club#6563](https://swamp-club.com/lab/6563)).

Give the stage's workflow two inputs, the item's name and its id:

```yaml
# In the stage's workflow
inputs:
  properties:
    item: { type: string }
    id: { type: string, default: "" }
  required: [item]
```

`drive` and the trigger in the
[factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory)
send both. Begin with these steps:

```yaml
- name: claim
  labels: {}
  guard: ${{ false }}
  task:
    type: behavior
    behaviorType: "@swamp/factory/lease"
    behaviorName: lease-${{ inputs.item }}-stage-building
    methodName: claim
    inputs:
      item: ${{ inputs.item }}
      id: ${{ inputs.id }}
      state: building
      # Longer than this stage can take.
      minutes: 60
- name: stuck
  dependsOn:
    - { step: claim, condition: { type: succeeded } }
  guard: ${{ !steps.claim.outputs.exhausted }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}
    methodName: acme_stalled
    inputs: { state: building }
- name: work
  dependsOn:
    - { step: claim, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  # ...
```

Give this guard to every step that works or moves the item. After a crash
`swamp serve` continues a run by itself, from the step that was cut off, and
does not run `claim` again. By then another run may have the stage. `keep`
tells: when the process that had this run's claim is surely gone, it takes the
claim over for the new one. Otherwise nothing more is worked on.

Guard plain steps this way. Before a `forEach` step, put a plain step that runs
`keep`, and let the loop go by its answer. That answer is not asked for again
when swamp continues the run in the middle of the loop, so use a loop only for
what may be done twice, such as checks.

**Put the steps that work in the stage itself,** and let it call no workflow but
[`@swamp/factory/verify`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#after-a-crash),
with its `lease` and `turn`. When serve is stopped or crashes, swamp can go on
with a workflow that a stage called while another run has the stage, and the
work of your own workflow is then done twice, even at the same time.

The one exception is
[`outputs`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#the-workflows),
to ask people in a chat before the item waits for them. Its ledger has each
attempt on record before anything is sent, so what was delivered is not sent
again, however many runs there are. Keep the guards on its steps, or a stage
that was in it when serve was stopped does not go on by itself.

Let every stage end with these two, whatever became of the steps before, so name
each of its last steps in the first `dependsOn`. The first sends an item that
has not moved to a person, and the second gives the claim back:

```yaml
- name: failed
  dependsOn:
    - { step: move, condition: { type: always } }
  guard: >-
    ${{ model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps[?'claim'].outputs.turn.orValue(0)}).lost || data.lifecycleState(inputs.item) != 'building' }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}
    methodName: acme_stalled
    inputs: { state: building }
- name: end
  labels: {}
  dependsOn:
    - { step: failed, condition: { type: always } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps[?'claim'].outputs.turn.orValue(0)}).mine }}
  task:
    type: behavior
    behavior: lease-${{ inputs.item }}-stage-building
    methodName: release
    inputs:
      subject: ${{ steps.claim.outputs.subject }}
      turn: ${{ steps.claim.outputs.turn }}
```

Keep them all in one job, since they read each other's answers. A stage that is
cancelled goes to a person too.

**Leave `failed` out for a stage that may be tried again,** and let `end` wait
for the stage's last steps itself. The item then stays where it is, and each
`drive` starts the stage again, up to `maxClaims` times before a person has to
look. Under `swamp serve` nothing starts it again by itself.

`claim` answers with:

| Output      | Means                                                                            |
| ----------- | -------------------------------------------------------------------------------- |
| `won`       | This run has the stage. False when the item left the state, or another run does. |
| `why`       | In words: who has it, or what was taken over.                                    |
| `tookOver`  | The turn that was still held, and why it no longer counts. Only then.            |
| `exhausted` | `maxClaims` is used up. A person should look, so move the item, as above.        |
| `turn`      | The claim's own turn, for `acquire` and `release`.                               |
| `subject`   | What the claim is for, for `release`.                                            |
| `entered`   | When the item entered the state, for `verify`'s `since`.                         |

`keep` answers with:

| Output    | Means                                                                                     |
| --------- | ----------------------------------------------------------------------------------------- |
| `mayWork` | This run has the claim and may go on.                                                     |
| `mine`    | It has the claim, also when `maxClaims` leaves no other start. It may only end the stage. |
| `lost`    | Somebody else has the stage, or the item left the state. Do nothing.                      |
| `why`     | In words.                                                                                 |

None of them is true when nobody can tell whether the process that had the claim
still runs, as when another computer or a new container goes on with the run,
however long ago it was. So nothing is worked on, and `failed` sends the item to
a person, rather than have two runs at the same work.

A claim is for one entry into the state. When the item comes back later, that is
a new one, with `maxClaims` anew. While a run of the earlier one still goes on,
the new one waits for it.

- **After a crash the next run has it at once,** when it is on the same computer
  and sees that the process is gone. On another computer, in another container
  or after a restart nobody can tell, so there it waits for `minutes` to pass.
- **Give `minutes`,** and more than the stage can take. Without it the lease's
  `term` counts, 10 minutes. A run on another computer starts a stage that takes
  longer a second time, and clocks that differ shift that moment.
- **A process that still runs keeps its claim until `maxHold`,** or `minutes`
  when that is later. Under `swamp serve` that is the server, so without the
  `end` step a stage that failed or was cancelled there keeps it that long.
- **Every claim counts towards `maxClaims`,** and so does each time that `keep`
  takes one over after a crash, so that cron does not start a stage that fails
  for ever. Only one that ended well and leaves its item where it is, as when it
  looks whether something has arrived, may give it back with `counts: false`.
- **Do the work so that it can be repeated.** A run can be killed after its work
  and before the item moves. `worker-agent` finds the commit and does not start
  its agent again, and `output-http` with `find` does not send again. Give
  [`verify`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#after-a-crash)
  `since: ${{ steps.claim.outputs.entered }}`, and a finished review is not paid
  for twice. Your own steps need the same.
- **A command that outlives its killed run is not seen.** The kit's own agents
  end with the run that started them.
- **Clones that share a datastore** see what a finished run has pushed. A clone
  that was killed before that has told nobody, and another one does the work
  again. So on a shared datastore run paid stages under `swamp serve`, or with
  one `drive` at a time, with `stages: 1`.
- **Claim in a workflow.** Run by hand, `claim` ends at once, and to the next
  one its process is gone.

Give `acquire` the claim as well. The workspace that a killed run left held is
then taken over with its stage, and otherwise only after `term`:

```yaml
methodName: acquire
inputs:
  subject: ${{ steps.look.outputs.subjects.plan }}
  stage:
    lease: lease-${{ inputs.item }}-stage-building
    turn: ${{ steps.claim.outputs.turn }}
```

This is not done for a `workspace` on a remote worker, where an agent may
outlive the run that started it, nor when the earlier claim only ran out. Nor
does it reach another stage: when a run is killed after its item has moved and
before it gave the workspace back, the next stage waits for the workspace's
`term`.

Give the workspace back only while the claim is this run's, with the guard of
`end`. A run that went on elsewhere would otherwise free the folder while the
first one may still be in it:

```yaml
- name: release
  dependsOn:
    - { step: acquire, condition: { type: succeeded } }
    - { step: work, condition: { type: completed } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps[?'claim'].outputs.turn.orValue(0)}).mine }}
  # ...
```

### An item whose name was used before

When an item is renamed and a new one gets its old name, swamp gives the records
of both under that name. `claim` uses only those of the item that has the name
now, which it looks up.

Two cases are refused, before any work:

- **The stage was started for another item.** Its `id` is not the one that has
  the name now.
- **Nobody can tell which item it is.** The name cannot be looked up, and no
  `id` was given. That is so in a checkout that does not know the item, and in a
  method that runs with the rights of whoever asked. Claim it in a checkout that
  knows it, or give `claim` the `id` that your process's `next` answers. The
  `id` is not enough when there are records of two items under the name.

### An item that lost a move

A run can be killed in the very moment in which it moves its item. Swamp then
does not know where the item is, and refuses every other move until a person
says so. Meanwhile the item still reads as being in its old state, so a stage
would do all its work and then fail to move it.

So `claim` fails for such an item, before any work and without using up a turn.
For the first two minutes it only answers `won: false`, because the move may
still be going on. The two minutes are the kit's own guess: swamp refuses from
the start. A start time that is no time, or more than two minutes ahead, counts
as a lost move at once.

`claim` also fails when swamp cannot read what it keeps about the item's state
or its last move. Swamp refuses every move of such an item too.

The message says what to do:

1. Make sure that no run is still at it, in any checkout. A move that another
   one is making looks the same.
2. Look at `pendingTransition`, which says where the item was going:
   `swamp behavior get acme-42 --json`.
3. Set the state that it is really in:
   `swamp behavior lifecycle set acme-42 <state>`.

### What you can rely on

- **A claim's turn has one holder.** It passes to another process only when the
  one that had it is surely gone.
- **One run does a stage's work at a time,** and each repair, for the `minutes`
  of its claim.
- **One run is in the workspace at a time,** for the lease's `term`. Until then
  it goes to another only when the one that had it gave it back or is surely
  gone.

**Set `minutes` and `term` longer than your longest stage.** Nobody can tell
from outside whether a process on another computer still works, so once the time
is up the next run gets its turn. Work that is cut off is done again. What an
output sends is another matter: see
[its README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md).

## In your process

This stage has no `claim`. It takes the workspace, works in it and gives it
back. `acme-42-coder` stands for your own worker:

```yaml
inputs:
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: build
    steps:
      - name: open
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/lease"
          behaviorName: lease-${{ inputs.item }}
          methodName: open
          inputs:
            settings:
              workspace: { path: "work/${{ inputs.item }}" }
              term: 60
      - name: look
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      - name: acquire
        dependsOn:
          - { step: open, condition: { type: succeeded } }
          - { step: look, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}
          methodName: acquire
          inputs:
            subject: ${{ steps.look.outputs.subjects.plan }}
      - name: work
        dependsOn:
          - { step: acquire, condition: { type: succeeded } }
        task:
          type: behavior
          behavior: ${{ inputs.item }}-coder
          methodName: work
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
            path: ${{ steps.acquire.outputs.workspace.path }}
      - name: release
        dependsOn:
          - { step: acquire, condition: { type: succeeded } }
          - { step: work, condition: { type: completed } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}
          methodName: release
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
            turn: ${{ steps.acquire.outputs.turn }}
```

- **`release` runs after a failed `work` too,** and only when this run's own
  `acquire` succeeded. Read the turn from that step. The lease's latest record
  may be somebody else's.
- **`guard: ${{ false }}` never skips.** It says that the step is safe to run
  again, so swamp can continue a stage that was cut off. An `acquire` that had
  already got the lease is then refused until its time is up, rather than give
  one workspace to two runs. Give `work` a guard too if your worker is safe to
  run again.
- **A stalled or rejected item needs nothing.** Its lease runs out. Releasing
  never fails because the item is final or gone: the lease is freed first, and
  why the item took no note is kept as `noteRefused`.
- **On a remote worker,** `work` is the step that belongs there. The lease's own
  steps can run there as well; see
  [what works on one](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).

## What it writes

`lease-main` has the last turn: who holds the lease and until when. `turn-<n>`
has a turn that ended, and why.

### The note

The holder's item gets `note-lease-<resource>-<kind>`, with
`{ held, until, turn, ended }`. The item takes it only from the leases in its
`leases` setting.

**`held` stays true on a lease that ran out** until the next `acquire` finds it
so, and for a while when a run was killed just as it took the lease. So do not
let a gate open on `held` alone. Compare `until` with the time, and rely on what
the work itself recorded.

## The healer

This extension also has `@swamp/factory/healer`. It finds the items that nothing
moves on, and keeps a pass from running twice. You do not use it yourself:
[`@swamp/factory/heal`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#heal)
creates one for each prefix, such as `healer-acme`. Its one method for a person
is `dismiss`, for
[items that no checkout knows](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#items-that-no-checkout-knows).

## Limits

- **A lease keeps others from starting. It stops nobody who is already
  working.** A process that goes on after its worker was killed still writes in
  the folder. End it with its worker.
- **It does not check who calls.** Whoever may run `release` can release any
  turn they can read. The `turn` guards against mistakes, not against people, so
  use swamp's access rules for who may run the lease.
- **Nothing happens when the time is up.** The next `acquire` takes over an
  expired lease by itself, and records that it expired. If somebody must hear of
  it at once, have whatever watches your items read `until`.
- **A killed run needs nobody to put it right.** After a kill inside `renew` or
  `release`, run it again. After one inside `acquire`, the next `acquire` gets
  the lease. Only if the kill comes after `acquire` has done everything, and
  before your workflow has its answer, is the lease held until its time is up.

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
