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

| Method    | Arguments          | What it does                                                                                                                       |
| --------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `open`    | `settings`, [`by`] | Gives the lease its settings. Safe to run again with the ones it has.                                                              |
| `acquire` | `subject`, [`by`]  | Takes the lease for a subject that is current on its item, and returns its `turn` and `workspace`. Refused while anybody holds it. |
| `renew`   | `subject`, `turn`  | Keeps it for another term.                                                                                                         |
| `release` | `subject`, `turn`  | Gives it back. Doing it twice is fine.                                                                                             |
| `break`   | `reason`, [`by`]   | Takes it from its holder, when `breakWhen` allows it. The reason is kept.                                                          |
| `repin`   | `settings`, [`by`] | Changes the settings. Whoever holds the lease keeps the time they have.                                                            |
| `show`    | none               | Reads who holds it, its settings and its last turns, with how each ended. Saved as `view-main`.                                    |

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

## In your process

This stage takes the workspace, works in it and gives it back. `acme-42-coder`
stands for your own worker:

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
