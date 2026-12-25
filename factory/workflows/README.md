# @swamp/factory/workflows

Workflows for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp. Use them as they are, or copy one and change it.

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

| Input        | Means                                                                                      | Without it          |
| ------------ | ------------------------------------------------------------------------------------------ | ------------------- |
| `item`       | The item's behavior name. Its ledgers are `<item>-findings` and `<item>-evidence`.         | Refused             |
| `kind`       | What to check: `plan`, `commit` or your own. The item's current version of it is used.     | Refused             |
| `checkers`   | The behavior names of the checkers: anything with a `check` method that keeps `checker@1`. | Refused             |
| `repairWith` | A worker that fixes what blocks: `acme-45-worker`. See [Repair](#repair).                  | Nothing is repaired |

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
- **A run that a crash cut off** can go on, since every step is safe to run
  again. `swamp serve` continues it by itself. Without it, use
  `swamp workflow recover @swamp/factory/verify` and then the `resume` it names,
  or start verify again. The check that was cut off runs again, which for an AI
  review costs a second one. Upgrade when no run is cut off: swamp does not
  recover one that an older version started.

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
