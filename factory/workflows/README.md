# @swamp/factory/workflows

Workflows for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp. Use them as they are, or copy one and change it.

## verify

Runs your checkers on the current version of something, side by side, and leaves
the result on the item for a gate to read.

```sh
swamp extension pull @swamp/factory/workflows
swamp workflow run @swamp/factory/verify \
  --input item=acme-42 --input kind=commit \
  --input 'checkers:json=["acme-42-tests","acme-42-security"]'
```

It needs `@swamp/factory/findings` 2026.12.23.1 or later.

| Input        | Means                                                                                      | Without it          |
| ------------ | ------------------------------------------------------------------------------------------ | ------------------- |
| `item`       | The item's behavior name. Its ledgers are `<item>-findings` and `<item>-evidence`.         | Refused             |
| `kind`       | What to check: `plan`, `commit` or your own. The item's current version of it is used.     | Refused             |
| `checkers`   | The behavior names of the checkers: anything with a `check` method that keeps `checker@1`. | Refused             |
| `repairWith` | A behavior that fixes what blocks.                                                         | Nothing is repaired |

**The run succeeding does not mean the checks passed.** It means they were
recorded. Your process decides by reading the item's notes.

As with any checker, name each kind you check in the evidence ledger's
`requiredEvidence`, with `plan: []` for none. A kind it leaves out always counts
as missing.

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

| `result`    | Means                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| `pass`      | They passed, and nothing they found blocks.                                                                |
| `fail`      | They all ran, and one of them failed or found something that blocks.                                       |
| `attention` | A person should look: one crashed, could not run, or is required and skipped; or there was nothing to run. |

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

With `repairWith`, what these checkers found is repaired and they all check
again, for at most three rounds. A round runs only when they come to `fail`, by
the table above: when one crashed or could not run, that is not for a worker to
fix. Each checker runs once when all is clean.

Checks that belong to another stage play no part, so if tests and conformance
both judge the commit in stages of their own, repair works in each.

The behavior needs a `work` method that takes a `subject`, fixes what the
findings ledger says about it, and calls the item's `advance` for the new
version. If it fails, the run fails too, so your stage can put a person on it.
If it makes no new version, the same one is checked again.

This is provisional: when the worker slot (`worker@1`) is ready, `repairWith`
will take what fills it.
