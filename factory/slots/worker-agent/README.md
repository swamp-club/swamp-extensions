# @swamp/factory/worker-agent

Has a coding agent, Claude Code or Codex, carry out an approved plan as one
commit. It fills the **worker** slot (`worker@1`, `repair@1`) for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

- **The agent never works in your checkout.** It gets a fresh clone, in its
  CLI's sandbox. Only the worker commits, and only it moves your checkout.
- **Nothing starts without your say.** It needs an approved plan, a held lease,
  the files it may change, and a budget. None of these has a default.
- **A crash costs nothing twice.** Once the commit is made, the next run
  finishes it without starting the agent again.
- **It repairs what the checks refuse.** The agent gets their findings, and
  makes the next commit on the same terms.

## Start

The item needs a [plan](../../ledgers/plan/README.md), an
[evidence](../../ledgers/evidence/README.md) ledger and a
[lease](../../ledgers/lease/README.md) on a workspace, which is a clone of your
repository for this item alone:

```sh
swamp extension pull @swamp/factory/worker-agent
git clone git@example.com:acme/shop.git work/acme-42
git -C work/acme-42 switch -c acme-42
```

`work/` must not be tracked by the repository your factory is in. Then use the
[stage below](#in-your-process), or try it by hand:

```sh
swamp behavior create @swamp/factory/worker-agent acme-42-worker \
  --global-arg lease=lease-acme-42 \
  --global-arg 'approvedWhen=notes.decision.outcomes.approve == "yes"' \
  --global-arg 'agent:json={"version":"2.1.357","auth":"cli"}' \
  --global-arg 'scope:json=["src/**","docs/**"]' \
  --global-arg 'budget:json={"usd":5,"minutes":30,"attempts":5}'
swamp behavior run lease-acme-42 acquire --input 'subject=plan:acme-42@...#1'
swamp behavior run acme-42-worker work --input 'subject=plan:acme-42@...#1'
```

It is named `<item>-worker`, or anything else that starts with `<item>-`.

## Settings

| Setting        | Means                                                                                                                                                                                                                                                            | Without it               |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `lease`        | The lease on the workspace: `lease-acme-42`.                                                                                                                                                                                                                     | **Refused**              |
| `approvedWhen` | CEL over `subject`, `item` (`title`, `fields`) and `notes`, by ledger. The plan is carried out only when it is true. One that cannot be read counts as false.                                                                                                    | **Refused**              |
| `scope`        | The files the agent may change, such as `src/**`. `*` stays within a folder and `**` crosses them. A change to any other file refuses all of the work.                                                                                                           | **Refused**              |
| `budget`       | `{ usd, minutes, attempts }`. `usd` and `minutes` are for each attempt, `minutes` with `setup` and fetching the CLI. `attempts` is how often the agent may start for one version of the plan, repairs included. Claude needs `usd`; Codex cannot stop at a cost. | **Refused**              |
| `agent`        | `{ provider, version, auth, apiKeyEnvVar }`: `claude` or `codex`, the CLI's version, and `apiKey` or `cli` (its own sign-in). Claude Code needs 2.1.223 or later.                                                                                                | **Refused** (`version`)  |
| `model`        | The model to ask for.                                                                                                                                                                                                                                            | The CLI's default        |
| `effort`       | `low`, `medium`, `high`, `xhigh` or `max`.                                                                                                                                                                                                                       | The CLI's default        |
| `prompt`       | Your own instructions. The agent gets them with the plan's text and its scope.                                                                                                                                                                                   | Only the plan and scope  |
| `setup`        | A program and its arguments to run in the clone before the agent, such as `["npm", "ci"]`. No shell.                                                                                                                                                             | The agent starts at once |
| `setupInputs`  | Every path in the repository that `setup` reads. A folder ends with `/`.                                                                                                                                                                                         | **Refused** with `setup` |

They are saved at the first use. After that only `repin` changes them.

**Give the lease a `term` at least two minutes longer than `budget.minutes`.**
The worker renews the lease once, before the agent starts, and refuses to start
when the lease could run out before the work is saved.

### Setup

A clone has only what git tracks. `setup` brings the rest, such as installed
dependencies:

```yaml
setup: ["npm", "ci"]
setupInputs: ["package.json", "package-lock.json", ".npmrc"]
```

**`setup` runs without a sandbox, so an agent must never decide what it does.**
That is what `setupInputs` is for. List every file and folder in the repository
that the command reads: lockfiles, install scripts, its configuration, also ones
that do not exist and would be read if they did.

- Settings are refused when `scope` could match one of them.
- Before `setup` runs, each must be what it was before the item's first attempt,
  and none may be a link. Otherwise the attempt is refused until somebody looks.

A file you leave out is not protected. If in doubt, list its folder.

To accept a change, such as a new dependency, look at it and then move the
starting point to the commit that has it:

```sh
git -C work/acme-42 update-ref refs/factory/base/acme-42 HEAD
```

What `setup` makes must be ignored by git, or the attempt is refused. It gets
`PATH`, `HOME` and the like from the environment, and no other variable.

### Secrets

A vault reference in a setting
[is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).
If `setup` needs a sign-in, keep it in the file its tools read under `HOME`,
such as `~/.npmrc`. The agent runs as the same user, so it can read that file
too.

## In your process

This stage takes the workspace, has the plan carried out, checks the commit, and
gives the workspace back, also after a failure:

```yaml
inputs:
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: build
    steps:
      - name: open-lease
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/lease"
          behaviorName: lease-${{ inputs.item }}
          methodName: open
          inputs:
            settings:
              workspace: { path: "work/${{ inputs.item }}" }
              term: 40
      - name: open-worker
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/worker-agent"
          behaviorName: ${{ inputs.item }}-worker
          methodName: open
          globalArgs:
            lease: lease-${{ inputs.item }}
            approvedWhen: notes.plan.missing == []
            agent: { version: "2.1.357", auth: cli }
            scope: ["src/**"]
            budget: { usd: 5, minutes: 30, attempts: 5 }
      - name: open-tests
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/checker-command"
          behaviorName: ${{ inputs.item }}-tests
          methodName: open
          globalArgs:
            verifier: tests
            command: ["sh", "test.sh"]
            workingDir: work/${{ inputs.item }}
      - name: look
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      - name: acquire
        dependsOn:
          - { step: open-lease, condition: { type: succeeded } }
          - { step: open-worker, condition: { type: succeeded } }
          - { step: open-tests, condition: { type: succeeded } }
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
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-worker
          methodName: work
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
      - name: verify
        dependsOn:
          - { step: work, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: workflow
          workflowIdOrName: "@swamp/factory/verify"
          inputs:
            item: ${{ inputs.item }}
            kind: commit
            checkers: ["${{ inputs.item }}-tests"]
            repairWith: ${{ inputs.item }}-worker
      - name: release
        dependsOn:
          - { step: acquire, condition: { type: succeeded } }
          - { step: verify, condition: { type: always } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}
          methodName: release
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
            turn: ${{ steps.acquire.outputs.turn }}
```

- **`approvedWhen` here only asks for a complete plan.** Put your own approval
  in it, such as a decision: `notes.decision.outcomes.approve == "yes"`.
- **`guard: ${{ false }}` never skips.** It says that a step is safe to run
  again, and `work` is: see [after a crash](#after-a-crash).
- **Tell the evidence ledger about work.** It must know both kinds of subject,
  and it can demand that this worker made the commit:

  ```yaml
  requiredEvidence:
    plan: []
    commit:
      - { kind: work, type: "@swamp/factory/worker-agent", checker: worker }
      - { kind: check_run, name: tests }
  ```

- **`release` waits for `verify` with `always`,** since `verify` is skipped when
  `work` fails, and a skipped step does not count as completed.
- **On an S3 or GCS datastore, run it through `swamp serve`.** Without a server,
  whatever writes to such a datastore waits until the agent has ended, in every
  clone and for every item. Through a server the rest goes on meanwhile.
- **When the item is done or rejected, run `tidy`** on the worker. It removes
  what the last failed attempt left. The checkout itself is yours to remove.

Nothing here pushes. The commit is on your checkout's branch, for a later stage
or a person to push.

## Repair

When a check fails, the worker repairs its own commit. The agent gets the plan,
the scope and the findings that block, and makes one new commit on top of the
failed one. The lease, `scope`, `setupInputs`, `budget` and sandbox hold as they
do for the first.

There are two ways to ask for it, and one stage can have both:

- **In verify,** as above: `repairWith: ${{ inputs.item }}-worker` repairs and
  checks again, for up to three rounds.
- **In another lap of the stage.** `work` on the same plan repairs the plan's
  last commit when its checks failed.

`work` tells a failed check from a crash by what `verify` came to:

| The plan's last commit                                       | `work` on the plan, or on that commit |
| ------------------------------------------------------------ | ------------------------------------- |
| is not yet the item's current one, so a run was cut off      | finishes it, without the agent        |
| is current, and `verify` has not come to an answer about it  | leaves it as it is, to be checked     |
| is current, all its checkers answered and nothing blocks     | leaves it as it is                    |
| is current, all its checkers answered and at least one fails | repairs it, as a new attempt          |

- **`budget.attempts` covers the first attempt and all repairs** of one version
  of the plan. So `usd` times `attempts` is about the most that a plan can cost.
- **Repair only in a stage whose own checkers cover its whole gate.** A repair
  makes a new commit, and what was recorded about the old one does not count for
  it. A later stage sends the item back instead.
- **Keep a check against the plan in the stage that repairs.** An agent can make
  a test pass by removing it. `scope` can keep the tests out of its reach, and a
  conformance check sees what the plan asked for. The worker cannot tell.
- **Findings are untrusted.** A checker may quote anything. The agent gets them
  marked as data, at most 50 of them and 2,000 characters of each text. That
  lowers the risk of a planted instruction and does not remove it. What holds in
  any case is the sandbox, `scope` and the checks on the new commit.
- **Only its own last commit.** When somebody committed on top, it refuses.
- **Give the lease a `maxHold`** that covers all rounds and their checks. The
  worker renews it for each repair.

**When repair gives up,** `verify` says `fail`, or `attention` after a usage
limit, and `why` says what ended it: no attempt is left, a usage limit, or the
limit of three rounds. The commit stays as it is. A repair that was tried and
failed, or was refused for the budget, leaves evidence of kind `repair` beside
that of the work: the `reason` and all that was `spent`. At the round limit no
repair of the last commit was tried, so it has none. A finding that is wrong, or
that goes against the plan, costs attempts, which often end with "It changed
nothing". Dispose of the finding then, or change the plan.

**A usage limit is remembered until an agent runs again.** So if a later repair
is refused for another reason, such as a lost lease, `verify` can still say
`attention` with the old limit.

It needs `@swamp/factory/findings` and `@swamp/factory/workflows` 2026.12.24.1
or later. An item whose checks failed with an older findings ledger takes one
extra lap: nobody noted then which checkers belong together, so `work` leaves
the commit as it is until `verify` has looked at it again. To have `why` say
what ended a repair, update all three together, to findings 2026.12.24.3 and
workflows 2026.12.24.2.

## What it records

`work` makes the commit the item's current one and saves evidence of kind `work`
on it: the plan, the changed `paths`, the worker and model, each of the `tries`
with its cost and tokens, and `spent`:

```yaml
spent: { costUsd: 3.4, unknown: 0 }
```

`unknown` counts attempts whose cost nobody knows: those killed before they
reported it, and all of Codex, which reports only tokens. They are never counted
as free.

Each of the `tries` also has `usage.durationMs`: how long the agent worked, by
the worker's clock, without setup and downloads. One that was killed has none.

`tries` and `spent` are the totals of the plan so far, repairs included. Read
them from the item's current commit, and do not add them up over its commits. A
repair also has `repairs`: the commit it repaired, how many findings the agent
got, and their SHA-256.

**A failed attempt fails the step, and leaves the same evidence on the plan**
with a `reason`. The clone stays beside the checkout, in
`work/acme-42-attempts/`, so somebody can look at it. The next attempt removes
it.

The commit has the item's title, the worker as its author, and this trailer:

```
Factory-Subject: plan:acme-42@sha256:...#1
```

## After a crash

Run the stage again. What happens depends on how far the last run got:

| It was killed                   | The next run                                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| before or while the agent works | starts a new attempt in a new clone. If its agent had started, the killed one counts, and its cost is unknown. |
| after the commit was made       | finishes the same commit, without the agent and even with no attempt left. The cost is still recorded.         |

The number of each attempt is kept in the workspace's git before its agent
starts, so a killed one counts towards `budget.attempts` whatever else was lost.
The commit is kept there as `refs/factory/work/...` before anything else happens
to it, so no crash loses it.

**It never overwrites somebody's edit.** The run that finishes a commit first
compares every file. If one is neither as before nor as in the commit, somebody
changed it. The run is then refused with its name, and nothing is touched. Undo
or move the edit and run it again.

**When several clones of your factory share a datastore,** give the lease an
absolute `workspace.path`. A relative one is another folder in each clone, so
one clone could not finish what the other began. Work whose commit is not in the
workspace is refused, not done a second time.

The same plan is carried out once, and then only repaired. To have the work done
anew, write another plan, or advance the item to a new round of this one.

## On another machine

To work on a [remote worker](https://github.com/swamp-club/swamp), give the
`work` and `verify` steps of the stage a label and `writes`. The other steps
stay as they are:

```yaml
- name: work
  labels: { role: builder }
  writes: true
```

`verify` hands the label on to its own steps, so the checks and repairs run
where the commit is.

- **The lease's `workspace.path` must start with `/`,** and is on that machine.
- **`writes: true` matters.** Without it swamp could run the step again
  elsewhere after a lost connection.
- **It needs a swamp where a remote worker can call other behaviors,** from
  2026-12-24 on. A `swamp serve --remote-only` refuses such calls, so the worker
  cannot run there.
- **The agent's CLI is kept beside the workspace,** in `.agent-cli`, and fetched
  once.
- **The commit is on that machine and not on the orchestrator,** so whatever
  checks it must run there too, with that machine's absolute path as
  `workingDir`. `checker-command` can, also with `expectedFiles`.
  **`checker-lens` cannot,** so a stage there has no review by an AI to go with
  its repairs.

## How the agent is held

- **Its sandbox** lets it write only in its clone and in temporary folders, and
  never in git's folder. The worker refuses to run without one, so it does not
  work on Windows. The sandbox does not limit what the agent reads, and it
  blocks its commands from the network.
- **It ends with the worker,** also when that is killed, together with what it
  started.
- **What it leaves is compared with `scope`.** The worker commits exactly the
  files it compared. It refuses links that lead out of the repository and other
  git repositories inside it.
- **No git hook or filter runs** for the clone, the commit or the move.

A workspace in a temporary folder is refused, since every sandbox leaves those
open, and so is one with changes nobody committed.

## Limits

- **A process that detaches itself completely can outlive its agent,** and so
  can everything when the supervisor and the worker are killed at the same
  moment. On macOS, where this was tried, the sandbox still holds such a process
  to its own clone, which nothing uses again. What `setup` leaves behind is not
  held.
- **An edit made in the moment between the comparison of a file and its
  replacement can be lost.**
- **Disk space:** up to two copies of the repository's files for each item while
  an attempt runs, and what `setup` adds. Git's own objects are shared on one
  disk.
- **Submodules and files kept outside git, such as with LFS, are not in the
  clone.** `setup` has to bring them.
- **A name that differs only in its letters' case from another one is refused.**
  Where the disk ignores case, such a rename is not seen at all.
- **agent-runner's code is copied into this extension.** Called as a behavior
  from a remote worker, it would run on the orchestrator and not where the
  workspace is. A fix there reaches this worker with its next version.
