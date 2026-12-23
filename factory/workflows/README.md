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

| Input        | Means                                                                                      | Without it          |
| ------------ | ------------------------------------------------------------------------------------------ | ------------------- |
| `item`       | The item's behavior name. Its ledgers are `<item>-findings` and `<item>-evidence`.         | Refused             |
| `kind`       | What to check: `plan`, `commit` or your own. The item's current version of it is used.     | Refused             |
| `checkers`   | The behavior names of the checkers: anything with a `check` method that keeps `checker@1`. | Refused             |
| `repairWith` | A behavior that fixes what blocks.                                                         | Nothing is repaired |

**The run succeeding does not mean the checks passed.** It means they were
recorded. Your process decides by reading the item's notes.

- **A checker that crashes** does not stop the others or fail the run. Its
  verifier stays missing, so the gate stays shut.
- **A checker that dies without a word** leaves its earlier answer about the
  same version standing. If a stage needs a new one each time, have its gate
  compare `verifiedAt`; the factory README shows how.
- **Both ledgers write their notes at the end,** whatever happened before.

### Repair

With `repairWith`, blocking findings are repaired and everything is checked
again, for at most three rounds. A round is skipped when nothing blocks, or when
a checker is missing or could not run, since that is not for a worker to fix.
Each checker runs once when all is clean.

So nothing is repaired while the ledger still waits for a later stage's checker
on the same subject. If tests and conformance both judge the commit in stages of
their own, repair works in the last one; from the earlier one, send the item
back with a transition in your process.

The behavior needs a `work` method that takes a `subject`, fixes what the
findings ledger says about it, and calls the item's `advance` for the new
version. If it fails, the run fails too, so your stage can put a person on it.
If it makes no new version, the same one is checked again.

This is provisional: when the worker slot (`worker@1`) is ready, `repairWith`
will take what fills it.
