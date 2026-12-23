# @swamp/factory/findings

Problems found about a plan, a commit or anything else, who found them, and what
was done about each. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

Each checker records its full answer here. The ledger works out what blocks, by
your rules, and writes the result onto the item for a gate to read. Swap a
checker for another and neither the ledger nor the gate changes.

## Start

Each item has its own ledger, named `<item>-findings`:

```sh
swamp extension pull @swamp/factory/findings
swamp behavior create @swamp/factory/findings acme-42-findings
swamp behavior run acme-42-findings open \
  --input 'settings:json={"requiredVerifiers":{"plan":["security"]}}'
swamp behavior run acme-42 advance --input kind=plan --input digest=v1
swamp behavior run acme-42-findings record \
  --input subject=plan:acme-42@v1#1 --input verifier=security --input verdict=fail \
  --input 'findings:json=[{"severity":"high","title":"Query built from input"}]'
```

## Methods

| Method    | What it does                                                                                                                                                        |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`    | Gives the ledger its settings. Safe to run again with the same ones.                                                                                                |
| `record`  | One verifier's full answer about a subject, in place of its last one from the same source: `verdict` (`pass`, `fail`, `error`, `skipped`), `findings` and `reason`. |
| `dispose` | Decides about a finding: `accepted`, `wont_fix`, `deferred`, `rejected`, `resolved`, or `open` again. Needs a `reason`.                                             |
| `summary` | Writes the note again, after something failed.                                                                                                                      |
| `repin`   | Changes the settings and judges everything by the new ones.                                                                                                         |
| `show`    | Reads every subject with its answers and findings. Saved as `view-main`.                                                                                            |

`record` refuses an answer that contradicts itself: a `fail` with no findings,
or an `error` or `skipped` with findings or without a reason.

A checker gives a `receipt` instead of its answer:
`{ behavior: <its name>, name: <its record> }`. The ledger then reads the
verdict, reason, findings and author from the record swamp stored for that run,
which must name the same `subject` and, as `evidence.name`, the same verifier.
So a real run cannot vouch for an answer it did not give. Recording an older run
after a newer one changes nothing.

A finding has a `severity` and a `title`, and optionally `rule`, `detail`,
`location` (`path`, `line`), `tags`, `evidenceRefs` and your own `data`. Its id
comes from the verifier, rule and path, so it stays the same when lines move.
Give a `rule` if the title is written by a model, since titles vary.

## Settings

| Setting             | Means                                                                                                                                                      | Without it                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `requiredVerifiers` | Who must report on each kind of subject: `{ plan: [security], commit: [] }`. An entry can be `{ name, type }`; see below. A kind it leaves out is refused. | `open` is refused             |
| `severities`        | Your scale.                                                                                                                                                | `critical, high, medium, low` |
| `blocking`          | The severities that block.                                                                                                                                 | `critical, high`              |
| `blockWhen`         | A rule that also blocks an open finding. Reads `finding`, `subject`, `verifier`.                                                                           | Only severities block         |
| `acceptWhen`        | Who may dispose of a finding. Reads `finding`, `subject`, `verifier`, `actor`, `disposition`.                                                              | **Nobody can**                |
| `sameBlockersTwice` | `stop` adds `repeated: true` when a round has exactly the last one's blockers, so your process can stop a loop.                                            | `allow`                       |
| `dataSchema`        | The shape of a finding's `data`. `kindSchemas` does the same for one verifier.                                                                             | Any `data`                    |

**Set `acceptWhen` if anyone should be able to accept a finding.** A checker
that compares work with its plan needs it, since a justified difference has to
be accepted by someone:

```yaml
acceptWhen: 'actor.kind == "person" && finding.severity != "critical"'
```

`actor` has `kind`, `id`, `verified` and, when swamp knows it, `initiatedBy`. A
caller can claim to be anyone, so compare `actor.initiatedBy` when it matters. A
rule that cannot be evaluated takes the safe side.

A disposition holds for one version. On the next, the finding is open again and
shows what was decided as `previousDisposition`. When a checker runs again on
the same version, a decision is kept only if the finding's severity, title,
location, `data` and `tags` are all unchanged.

## What a gate reads

`note-findings-<kind>` on the item has this `summary`:

| Field              | Means                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `blocking`         | Open findings that block.                                                                        |
| `open`             | Open findings in all.                                                                            |
| `missingVerifiers` | Required verifiers that have not reported, or skipped.                                           |
| `errored`          | Verifiers that failed to run.                                                                    |
| `verifiers`        | Each verifier's verdict, by name.                                                                |
| `verifiedAt`       | When each verifier's own run was, by name. A skipped one, and one that does not count, has none. |
| `repeated`         | True when this round has the last one's blockers. Missing otherwise.                             |

Check that `blocking`, `missingVerifiers` and `errored` are all 0. A verifier
can say `fail` with only findings that do not block; if that should stop the
item, check `verifiers` too.

To ask for a check made since the item came to its state, compare `verifiedAt`;
the factory README shows the condition.

## Whose answer counts

Anyone who can run `record` can write under any verifier's name. **Set a
verifier's `type` wherever proof matters:**

```yaml
requiredVerifiers:
  commit:
    - { name: tests, type: "@swamp/factory/checker-command" }
```

Then only an answer read from a run of that behavior type counts. Any other
leaves the verifier missing, with no `verifiedAt`. Once there is one that
counts, it stands whatever others say: they are kept and `show` lists them, but
they neither open the gate nor shut it. An answer without a receipt is only a
claim, and is dated when it was recorded.

Without a `type`, the last answer recorded stands.

The type says what ran, not that it was honest, so also limit who can add
behaviors and run them. Under `swamp serve`, grant people your workflows and not
the ledger.
