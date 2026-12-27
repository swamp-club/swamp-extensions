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

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
a repository of yours to work on, and a machine where `claude` is signed in. The
agent costs up to the 5 dollars this gives it. The worker keeps files in your
cache folder. Where there is none, for example in a container without `HOME`,
set `XDG_CACHE_HOME` to a folder that only this user can write to and that is
not in a temporary folder.

The work needs an item that may hold the lease, an approved plan, an evidence
ledger, and a clone of the repository for this item alone, which
[`workspace-git`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/workspace-git/README.md)
makes. Put your repository's address in place of the one below. The clone must
not be in a temporary folder, nor tracked by the repository your factory is in:

```sh
swamp extension pull @swamp/factory/worker-agent
swamp extension pull @swamp/factory/workspace-git

swamp behavior create @swamp/factory/item acme-44 \
  --global-arg 'leases:json=["lease-acme-44"]'
swamp behavior run acme-44 open --input title="Say how to start the shop"
swamp behavior create @swamp/factory/evidence acme-44-evidence
swamp behavior run acme-44-evidence open \
  --input 'settings:json={"requiredEvidence":{"plan":[],"commit":["work"]}}'
swamp behavior create @swamp/factory/plan acme-44-plan
swamp behavior run acme-44-plan open --input 'settings:json={"requiredSteps":[]}'
swamp behavior run acme-44-plan write \
  --input body="Add docs/start.md, which says how to start the shop." \
  --input 'steps:json=[{"id":"page","text":"Write docs/start.md"}]'
plan=$(swamp data query --select attributes.subject \
  'modelName == "acme-44" && name == "subject-plan"')

swamp behavior create @swamp/factory/lease lease-acme-44
swamp behavior run lease-acme-44 open \
  --input 'settings:json={"workspace":{"path":"work/acme-44"},"term":40}'
swamp behavior run lease-acme-44 acquire --input "subject=$plan"
swamp behavior create @swamp/factory/workspace-git acme-44-workspace \
  --global-arg lease=lease-acme-44 \
  --global-arg remote=git@example.com:acme/shop.git \
  --global-arg base=main \
  --global-arg 'pushWhen=notes.evidence.kinds.work.ran'
swamp behavior run acme-44-workspace prepare --input "subject=$plan"
swamp behavior create @swamp/factory/worker-agent acme-44-worker \
  --global-arg lease=lease-acme-44 \
  --global-arg 'approvedWhen=notes.plan.missing == []' \
  --global-arg 'agent:json={"version":"2.1.357","auth":"cli"}' \
  --global-arg 'scope:json=["docs/**"]' \
  --global-arg 'budget:json={"usd":5,"minutes":30,"attempts":1}'
swamp behavior run acme-44-worker open
swamp behavior run acme-44-worker work --input "subject=$plan"
```

The commit is on the branch `acme-44` of the clone, and is the item's current
one. In a factory a stage does this: see [the one below](#in-your-process).
`approvedWhen` here only asks for a complete plan, so put your own approval in
it.

It is named `<item>-worker`, or anything else that starts with `<item>-`.

## Settings

| Setting        | Means                                                                                                                                                                                                                                                                                                                                                                                                             | Without it               |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `lease`        | The lease on the workspace: `lease-acme-42`.                                                                                                                                                                                                                                                                                                                                                                      | **Refused**              |
| `approvedWhen` | CEL over `subject`, `item` (`title`, `fields`) and `notes`, by ledger. The plan is carried out only when it is true. One that cannot be read counts as false.                                                                                                                                                                                                                                                     | **Refused**              |
| `scope`        | The files the agent may change, such as `src/**`. `*` stays within a folder and `**` crosses them. A change to any other file refuses all of the work.                                                                                                                                                                                                                                                            | **Refused**              |
| `budget`       | `{ usd, minutes, attempts, cutOffs }`. `usd` and `minutes` are for each attempt, `minutes` with `setup`, fetching the CLI and asking whether it is signed in. `attempts` is how often the agent may start for one version of the plan, repairs included. `cutOffs`, 0 unless you set it, lets so many [cut-off attempts](#attempts-that-were-cut-off) not count. Claude needs `usd`; Codex cannot stop at a cost. | **Refused**              |
| `agent`        | `{ provider, version, auth, apiKeyEnvVar }`: `claude` or `codex`, the CLI's version, and `apiKey` or `cli` (its own sign-in). Claude Code needs 2.1.223 or later.                                                                                                                                                                                                                                                 | **Refused** (`version`)  |
| `model`        | The model to ask for.                                                                                                                                                                                                                                                                                                                                                                                             | The CLI's default        |
| `effort`       | `low`, `medium`, `high`, `xhigh` or `max`.                                                                                                                                                                                                                                                                                                                                                                        | The CLI's default        |
| `prompt`       | Your own instructions. The agent gets them with the plan's text and its scope.                                                                                                                                                                                                                                                                                                                                    | Only the plan and scope  |
| `setup`        | A program and its arguments to run in the clone before the agent, such as `["npm", "ci"]`. No shell.                                                                                                                                                                                                                                                                                                              | The agent starts at once |
| `setupInputs`  | Every path in the repository that `setup` reads. A folder ends with `/`.                                                                                                                                                                                                                                                                                                                                          | **Refused** with `setup` |

They are saved in the clear at the first use. After that only `repin` changes
them.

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

## Methods

Arguments in brackets are optional.

| Method  | Arguments   | What it does                                                                                                                                                   |
| ------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`  | none        | Saves the settings it was created with, and does no work. Safe to run again with the same ones.                                                                |
| `work`  | `subject`   | Carries out an approved plan as one commit, or [repairs](#repair) that commit once its checks failed. `subject` is the plan, or the commit to repair.          |
| `state` | [`subject`] | Changes nothing. Says that it can repair, and why no other attempt should start for that subject, just now (`stop`) or at all (`exhausted`). `verify` asks it. |
| `tidy`  | none        | Removes what a failed attempt left beside the workspace, once the item is done with.                                                                           |
| `repin` | `settings`  | Changes the settings, with all of the new ones. Nothing done before changes.                                                                                   |

## In your process

This stage makes the workspace, has the plan carried out, saves and checks the
commit, and gives the workspace back, also after a failure:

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
      - name: open-workspace
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/workspace-git"
          behaviorName: ${{ inputs.item }}-workspace
          methodName: open
          globalArgs:
            lease: lease-${{ inputs.item }}
            remote: git@example.com:acme/shop.git
            base: main
            pushWhen: >-
              notes.findings.blocking == 0 && notes.findings.missingVerifiers == 0
              && notes.findings.errored == 0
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
          - { step: open-workspace, condition: { type: succeeded } }
          - { step: open-tests, condition: { type: succeeded } }
          - { step: look, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}
          methodName: acquire
          inputs:
            subject: ${{ steps.look.outputs.subjects.plan }}
      - name: prepare
        dependsOn:
          - { step: acquire, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-workspace
          methodName: prepare
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
      - name: work
        dependsOn:
          - { step: prepare, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-worker
          methodName: work
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
      - name: save-work
        dependsOn:
          - { step: work, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-workspace
          methodName: save
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
      - name: verify
        dependsOn:
          - { step: save-work, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: workflow
          workflowIdOrName: "@swamp/factory/verify"
          inputs:
            item: ${{ inputs.item }}
            kind: commit
            checkers: ["${{ inputs.item }}-tests"]
            repairWith: ${{ inputs.item }}-worker
      - name: save
        dependsOn:
          - { step: prepare, condition: { type: succeeded } }
          - { step: verify, condition: { type: always } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-workspace
          methodName: save
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
      - name: release-unused
        dependsOn:
          - { step: prepare, condition: { type: failed } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}
          methodName: release
          inputs:
            subject: ${{ steps.acquire.outputs.subject }}
            turn: ${{ steps.acquire.outputs.turn }}
      - name: release
        dependsOn:
          - { step: save, condition: { type: succeeded } }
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

- **`save` waits for `verify` with `always`,** since `verify` is skipped when
  `work` fails, and a skipped step does not count as completed. It takes in what
  was repaired, and the count of attempts that failed.
- **`release` waits for a `save` that succeeded.** A released lease says that
  nothing is only on that machine, so that the next run may get another. When
  the last save fails, the lease runs out by itself after its `term`.
- **On an S3 or GCS datastore, run it through `swamp serve`.** Without a server,
  whatever writes to such a datastore waits until the agent has ended, in every
  clone and for every item. Through a server the rest goes on meanwhile.
- **When the item is done or rejected, run `tidy`** on the worker. It removes
  what the last failed attempt left. Then run `tidy` on the workspace, which
  removes the checkout.

Nothing here pushes. The commit is saved, for
[a stage that delivers it](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/workspace-git/README.md#in-your-process).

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
  of the plan. So `usd` times `attempts` plus `cutOffs` is about the most that a
  plan can cost, and `state` says it as `most`.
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

| It was killed                   | The next run                                                                                                               |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| before or while the agent works | starts a new attempt in a new clone. If its agent had started, the killed one is a [cut-off](#attempts-that-were-cut-off). |
| after the commit was made       | finishes the same commit, without the agent and even with no attempt left. The cost is still recorded.                     |

The number of each attempt is kept in the workspace's git before its agent
starts, and how it ended if the worker saw that. So none is forgotten, whatever
else was lost, and a failure keeps its reason and cost. The commit is kept there
as `refs/factory/work/...` before anything else happens to it, so no crash loses
it.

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

### Attempts that were cut off

An attempt whose run was ended from outside is a `cut_off` in `tries`, and not
`failed`: the connection to a remote worker was lost, somebody cancelled the
run, or the worker or `swamp serve` was stopped. It says nothing about the
agent. The worker cannot tell these apart, so a cancel counts like a lost
connection. The `reason` says so, and `usage.durationMs` how long the agent had
worked, unless the worker was killed as well.

- **Its cost is unknown,** and never counted as nothing. It may have cost up to
  `usd`.
- **It uses up an attempt, unless you set `budget.cutOffs`.** With `cutOffs: 2`,
  two of them do not count towards `attempts`, and every further one does.
- **`cutOffs` raises the most that a plan can cost,** to `usd` × (`attempts` +
  `cutOffs`). With `usd: 5`, `attempts: 2` and `cutOffs: 2` that is 20 instead
  of 10. `state` shows it as `most: { starts: 4, costUsd: 20 }`.

## On another machine

To work on a [remote worker](https://github.com/swamp-club/swamp), give the
`prepare`, `work`, `save-work`, `verify` and `save` steps of the stage a label
and `writes`, and the job `affinity`. The other steps stay as they are:

```yaml
jobs:
  - name: build
    affinity: true
    steps:
      - name: work
        labels: { role: builder }
        writes: true
```

- **`affinity: true` keeps them on one machine,** when several have the label.

`verify` hands the label on to its checks and repairs, so they run where the
commit is. Its other steps stay on the orchestrator, near the records.

- **The lease's `workspace.path` must start with `/`,** and is on that machine.
- **`writes: true` matters.** Without it swamp could run the step again
  elsewhere after a lost connection.
- **It needs a swamp where a remote worker can call other behaviors,** from
  2026-12-24 on. A `swamp serve --remote-only` refuses such calls, so the worker
  cannot run there.
- **A lost connection ends the agent, and its work is lost.** Set
  `budget.cutOffs`, for example to 2, so that two of them do not use up your
  attempts. [What that can cost](#attempts-that-were-cut-off) is up to `usd` for
  each.
- **Run the worker as a service that starts it again.** `swamp worker connect`
  ends by itself when serve stays away for more than a few seconds, and then no
  step runs there.
- **`swamp serve --ws-idle-timeout 3m` rides out short drops.** In a test, the
  agent went on through one of a minute.
- **The commit is checked out on that machine and not on the orchestrator,** so
  whatever checks it must run there too, with that machine's absolute path as
  `workingDir`. `checker-command` and `checker-lens` both can.

To have an AI compare each commit with the plan, also the repaired ones, open a
lens in the stage and name it in the `checkers` of `verify`. This step needs no
label. The `acquire` step waits for it, as for the others:

```yaml
- name: open-conforming
  guard: ${{ false }}
  task:
    type: behavior
    behaviorType: "@swamp/factory/checker-lens"
    behaviorName: ${{ inputs.item }}-conforming
    methodName: open
    globalArgs:
      verifier: conforming
      prompt: Does the commit do all of the plan, and nothing else?
      documents: [plan]
      model: claude-opus-5-6
      runner: { settings: { version: "2.1.358", auth: cli } }
      workingDir: /srv/work/${{ inputs.item }}
```

## Where the agent's CLI is kept

Each version is fetched once for a user on a machine, and shared by all their
workspaces. It is in `swamp-factory` in the user's cache folder:
`$XDG_CACHE_HOME`, or else `~/Library/Caches` on macOS and `~/.cache` on Linux.
When others can write there, or it is in a temporary folder, the worker refuses
and no attempt is used.

A CLI that you installed yourself is not used, since nothing proves which
release it is. Codex's download is compared with the SHA-512 that npm publishes,
and is not installed when it differs or npm has none.

Copies of older versions in `.agent-cli` beside a workspace, or in your
repository's `.swamp`, are not used any more and can be removed.

## When it is not signed in

With `auth: cli` the worker first asks the CLI on the machine where the agent
will run. If it says that it is not signed in, nothing starts, no attempt is
used, and the error gives the command that signs it in. If it says anything
else, the agent starts.

The CLI only looks at what is stored. **A sign-in that has expired or was
revoked is not noticed,** so the agent starts, fails, and uses up an attempt.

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
- **The worker's own git commands run no program of the workspace:** no hook and
  no filter. They read no git settings but a few plain ones, such as how the
  repository names its objects, and none in a submodule. A `setup` command that
  runs git itself does read them.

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
  clone.** `setup` has to bring them. The checkers need Git LFS installed for
  the user, with `git lfs install`, and not only under an `includeIf` in the
  user's git settings.
- **A repository that keeps its refs as reftable is refused.**
- **A name that differs only in its letters' case from another one is refused.**
  Where the disk ignores case, such a rename is not seen at all.
- **It cannot take another runner.** agent-runner's code is copied into this
  extension: called as a behavior from a remote worker, it would run on the
  orchestrator and not where the workspace is. A fix there reaches this worker
  with its next version.
- **For another agent, replace the whole worker.** Any behavior can fill the
  slot: `work` takes a `subject`, makes the commit, and calls the item's
  `advance`. To repair as well it has `state`, as the
  [`verify` workflow](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#repair)
  describes. The contracts are `assertWorkerConformance` (`worker@1`) and
  `assertRepairConformance` (`repair@1`), in
  [`factory/_shared/testing/`](https://github.com/swamp-club/swamp-extensions/tree/main/factory/_shared/testing).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
