# @swamp/factory/findings

Problems found about a plan, a commit or anything else, who found them, and what
was done about each. Use it wherever checks decide if an item may go on. It is a
ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

Each checker records its full answer here. The ledger works out what blocks, by
your rules, and writes the result onto the item for a gate to read. Swap a
checker for another and neither the ledger nor the gate changes.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-findings`:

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

The note on the item now says that one finding blocks this plan.

## Methods

Arguments in brackets are optional.

| Method     | Arguments                                                                                               | What it does                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`     | `settings`                                                                                              | Gives the ledger its settings. Safe to run again with the ones it has.                                                                              |
| `record`   | `subject`, `verifier`, and either `verdict` with [`findings`], [`reason`], [`by`], or a `receipt` alone | One verifier's full answer about a subject, in place of its last one from the same source. `verdict` is `pass`, `fail`, `error` or `skipped`.       |
| `dispose`  | `subject`, `verifier`, `finding`, `disposition`, `reason`, [`by`]                                       | Decides about a finding, by its id: `accepted`, `wont_fix`, `deferred`, `rejected`, `resolved`, or `open` again. `acceptWhen` says who may.         |
| `outcome`  | `subject`, `checkers`, [`attention`], [`because`]                                                       | Says what some checkers, by behavior name, came to: `result` and `why`. Read it from your step's outputs. See [below](#what-some-checkers-came-to). |
| `blockers` | `subject`                                                                                               | Reads what a repair has to fix. See below. Saved as `blockers-main`.                                                                                |
| `answered` | `subject`, `checkers`, `since`                                                                          | Reads which of the checkers need not run again. See [below](#who-need-not-run-again).                                                               |
| `summary`  | `subject`                                                                                               | Writes the note again, after something failed.                                                                                                      |
| `repin`    | `settings`                                                                                              | Changes the settings and judges everything by the new ones.                                                                                         |
| `show`     | none                                                                                                    | Reads every subject with its answers and findings. Saved as `view-main`.                                                                            |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified.

`record` refuses an answer that contradicts itself: a `fail` with no findings,
or an `error` or `skipped` with findings or without a reason.

A checker gives a `receipt` instead of its answer:
`{ behavior: <its name>, name: <its record>, version: <the version it saved> }`.
Without a version the latest one is read. The ledger then reads the verdict,
reason, findings and author from the record swamp stored for that run, which
must name the same `subject` and, as `evidence.name`, the same verifier. So a
real run cannot vouch for an answer it did not give. Recording an older run
after a newer one changes nothing.

A finding has a `severity` and a `title`, and optionally `rule`, `detail`,
`location` (`path`, `line`), `tags`, `evidenceRefs` and your own `data`. Its id
comes from the verifier, rule and path, so it stays the same when lines move.
Give a `rule` if the title is written by a model, since titles vary.

### What some checkers came to

A workflow that ran some checkers asks `outcome` about exactly those. The answer
is for choosing what to do next, not for a gate:

| `result`    | When                                                                                                                                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attention` | A person should look: one of them left no answer from a run of its own, could not run, is not the `type` its verifier needs, or is required and skipped; or nothing was checked. |
| `fail`      | All of them ran, and one said fail or has a finding that blocks.                                                                                                                 |
| `pass`      | None of the above.                                                                                                                                                               |

Other verifiers play no part, so a check that belongs to a later stage does not
change it. For the same reason a `pass` does not promise that a gate opens.

With `attention: "<reason>"` it says `attention` for that reason, whatever the
checkers came to. A workflow uses it for what no checker can know. With
`because: "<text>"` a `fail` says that too in its `why`, such as that no repair
is left. It never changes the result.

`blockers` is for whoever repairs the subject. It looks at every list of
`checkers` that `outcome` was asked about for it. Once all of one list have
answered and they come to `fail`, `blockers` lists every open finding that
blocks the subject, from any verifier: `verifier`, `rule`, `severity`, `title`,
`detail` and `location`. For a verifier that says `fail` with nothing that
blocks, it lists all its open findings. Otherwise the list is empty, so nobody
repairs on half an answer.

Read the answer from the step that asked, as `steps.asked.outputs.result`.
**Never read it with `data.latest`:** the latest `outcome-main` may be the
answer another run got, about other checkers or another subject. A method that
called `outcome` reads the version its call returned.

### Who need not run again

A stage that was killed starts anew, and a check that had already finished would
be done, and paid for, twice. `answered` names the `checkers` whose answer still
stands for this subject:

- it says `pass` or `fail`, and was given at or after `since`,
- it is from the `type` and `checker` that its verifier needs,
- the evidence ledger has the same run, and
- the checker still has the settings that it had then.

So one that could not run, or was repinned, is not named. Nor is a checker of
your own that does not keep its settings as the kit's do. Give the time when the
item entered its state as `since`. Then an item that comes back is checked anew.
[`verify`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#after-a-crash)
asks this for you.

## Settings

| Setting             | Means                                                                                                                                                                    | Without it                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| `requiredVerifiers` | Who must report on each kind of subject: `{ plan: [security], commit: [] }`. An entry can be `{ name, type, checker }`; see [Whose answer counts](#whose-answer-counts). | `open` is refused. So is `record` for a kind it leaves out |
| `severities`        | Your scale.                                                                                                                                                              | `critical, high, medium, low`                              |
| `blocking`          | The severities that block.                                                                                                                                               | `critical, high`                                           |
| `blockWhen`         | A rule that also blocks an open finding. Reads `finding`, `subject`, `verifier`.                                                                                         | Only severities block                                      |
| `acceptWhen`        | Who may dispose of a finding. Reads `finding`, `subject`, `verifier`, `actor`, `disposition`.                                                                            | **Nobody can**                                             |
| `sameBlockersTwice` | `stop` adds `repeated: true` when a round has exactly the last one's blockers, so your process can stop a loop.                                                          | `allow`                                                    |
| `kindSchemas`       | The same for one verifier, by its name.                                                                                                                                  | `dataSchema` for all                                       |
| `dataSchema`        | The shape of a finding's `data`, as a JSON Schema with a `version`.                                                                                                      | Any `data`                                                 |

**Set `acceptWhen` if anyone should be able to accept a finding.** A checker
that compares work with its plan needs it, since a justified difference has to
be accepted by someone:

```yaml
acceptWhen: 'actor.initiatedBy in ["user:sam", "user:ann"] && finding.severity != "critical"'
```

**Name people by `actor.initiatedBy`.** That is who signed in, as swamp recorded
it. `actor.kind` and `actor.id` are what the caller says, so an agent can claim
to be a person. Swamp cannot tell an agent that uses your sign-in from you, so
give agents their own. A rule that cannot be evaluated, as when `initiatedBy` is
not known, takes the safe side: nobody may.

A disposition holds for one version. On the next, the finding is open again and
shows what was decided as `previousDisposition`. When a checker runs again on
the same version, a decision is kept only if the finding's severity, title,
location, `data` and `tags` are all unchanged.

### Whose answer counts

Anyone who can run `record` can write under any verifier's name. **Set a
verifier's `type` wherever proof matters:**

```yaml
requiredVerifiers:
  commit:
    - { name: tests, type: "@swamp/factory/checker-command", checker: tests }
```

`name` is the verifier's. With `type`, only an answer read from a run of that
behavior type counts. With `checker` as well, only one from the behavior
`<item>-<checker>`, here `acme-42-tests`: without it, a checker somebody else
makes of the same type counts as much as yours. Any other leaves the verifier
missing, with no `verifiedAt`. Once there is one that counts, it stands whatever
others say: they are kept and `show` lists them, but they neither open the gate
nor shut it. An answer without a receipt is only a claim, and is dated when it
was recorded.

Without a `type`, the last answer recorded stands.

This says what ran, not that it was set up as you meant. The kit's checkers keep
the settings they were opened with, so open them before anything else can. Also
limit who can add behaviors and run them. Under `swamp serve`, grant people your
workflows and not the ledger.

## What it writes

### What a gate reads

`note-findings-<kind>` on the item has this `summary`:

| Field              | Means                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `blocking`         | Open findings that block.                                                                                                           |
| `open`             | Open findings in all.                                                                                                               |
| `missingVerifiers` | Required verifiers that have not reported, or skipped.                                                                              |
| `errored`          | Required verifiers that failed to run.                                                                                              |
| `verifiers`        | Each verifier's verdict, by name. One that does not count, since its verifier has a `type` and it came from elsewhere, is left out. |
| `verifiedAt`       | When each verifier's own run was, by name. A skipped one, and one that does not count, has none.                                    |
| `repeated`         | True when this round has the last one's blockers. Missing otherwise.                                                                |

A gate needs one of these:

- `blocking`, `missingVerifiers` and `errored` are all 0; or
- `blocking` is 0 and each check this stage relies on passed by name:
  `summary.verifiers["tests"] == "pass"`. Use it when a later stage requires
  more checks of the same subject. `errored` does not matter here, since a pass
  by name says that check could run.

A verifier can say `fail` with only findings that do not block. If that should
stop the item, check `verifiers` too.

To ask for a check made since the item came to its state, compare `verifiedAt`;
the factory README shows the condition.

## Limits

- **An answer without a receipt is a claim.** Give a verifier a `type` wherever
  proof matters.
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
