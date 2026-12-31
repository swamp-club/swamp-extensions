# factory

Build your own factory on swamp: anything that takes work in, does it, checks
it, decides, acts on the world, proves what happened and learns from the result.

A software factory is one example. So is an operations factory that fixes
incidents, an API factory that processes partner requests, a compliance factory
that audits systems every night, or a review process for documents. These
extensions don't give you a factory. They give you the parts, and you build the
one your team actually runs.

**Slots do the work. Ledgers keep the score.** Your process ties them together.

> **Status.** Ready: the **item**, **signals**, **plan**, **findings**,
> **evidence**, **decision**, **approval**, **lease**, **outputs**, **outcome**
> and **attestation** ledgers; the **source** slot for any webhook; the
> **workspace** slot with git clones on any machine; the **worker** slot with a
> coding agent; the **checker** slot with a command and an AI reviewer; the
> **decider** slot with your own rules or any behavior you have; the **output**
> slot for any HTTP API; the **learner** slot that counts what went bad; and the
> **verify** workflow. So are the `ledger@1`, `source@1`, `workspace@1`,
> `worker@1`, `repair@1`, `checker@1`, `decider@1`, `output@1`, `learner@1` and
> `process@1` suites. Every other `@swamp/factory/...` named below is planned,
> and this page changes as each one lands.

## Contents

- [The three parts](#the-three-parts)
- [Ledgers](#ledgers)
- [Slots](#slots)
- [Workflows](#workflows)
- [Build your own factory](#build-your-own-factory)
- [Your rules and your data](#your-rules-and-your-data)
- [AI in a factory](#ai-in-a-factory)
- [Learning from results](#learning-from-results)
- [Reference factories](#reference-factories)
- [What's in this folder](#whats-in-this-folder)
- [Words we use](#words-we-use)
- [Contributing](#contributing)

**New here?** Paste [the item's Start](ledgers/item/README.md#start): it is the
smallest factory there is, one item with one step, and the other parts' Starts
go on from it. To have your coding agent build a factory with you, ask it for
the factory guide in the swamp skill, which `swamp repo init` installs and
`swamp repo upgrade` brings to a repository you have.

## The three parts

| Part             | What it is                                                                                                                                                         | Who changes it                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| **Ledgers**      | Where results are kept: the item, its plan, findings, evidence, decisions, approvals, proof, leases and outcomes. One of each, so everything reads the same place. | You set the rules. Nobody swaps a ledger.           |
| **Slots**        | Jobs any tool or AI can do: bring work in, do it, check it, decide, ask a person, act on the world, sign the proof, learn.                                         | You plug in whatever you use.                       |
| **Your process** | The steps, your rules, and which tool fills each slot, as a lifecycle on the item.                                                                                 | You write it, and publish it as your own extension. |

A slot does a job, then writes what happened into a ledger. The rest of the
factory only ever reads ledgers. So when you swap the tool in a slot (Claude for
Codex, a linter for your own tests), nothing else has to change.

| Slot (the job)                | writes into | Ledger (the score) |
| ----------------------------- | ----------- | ------------------ |
| source: bring work in         | →           | signals, item      |
| workspace: a place to work    | →           | evidence           |
| worker: do the work           | →           | plan, evidence     |
| checker: check it             | →           | findings, evidence |
| decider: choose automatically | →           | decision           |
| messenger: ask a person       | →           | approval           |
| output: act on the world      | →           | outputs, evidence  |
| signer: sign the proof        | →           | attestation        |
| learner: learn from results   | ← reads     | outcome            |

## Ledgers

Each ledger has a small **fixed core** that gates, apps and other tools rely on,
and takes **your rules** and **your data** on top.

| Ledger          | Extension                    | Keeps                                                                                                         |
| --------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **item**        | `@swamp/factory/item`        | The thing being worked on: an issue, an incident, a request. Carries the notes other ledgers write for gates. |
| **signals**     | `@swamp/factory/signals`     | What came in for an item from outside, such as alerts, and whether anything is still firing.                  |
| **plan**        | `@swamp/factory/plan`        | How the work will be done, version by version. A changed plan voids the reviews of the last one.              |
| **findings**    | `@swamp/factory/findings`    | Problems found about something, with severity, who found them, and what was done about each.                  |
| **evidence**    | `@swamp/factory/evidence`    | Facts about what happened: a check ran and passed, a PR was opened, a deploy succeeded.                       |
| **decision**    | `@swamp/factory/decision`    | Choices made automatically: triage, which lane, safe to automate. Which model decided, and how sure it was.   |
| **approval**    | `@swamp/factory/approval`    | Who said yes or no, to exactly what. Goes stale when what was approved changes.                               |
| **attestation** | `@swamp/factory/attestation` | A record of what let one version of an item through: checks, evidence and decisions, and who gave them.       |
| **lease**       | `@swamp/factory/lease`       | Exclusive use of something shared: a workspace, an environment, a deploy slot.                                |
| **outputs**     | `@swamp/factory/outputs`     | What an item should show outside, such as a chat message or a ticket, and whether it does.                    |
| **outcome**     | `@swamp/factory/outcome`     | What became of finished work: reverted, reopened, came back, or nothing reported.                             |

Those that are ready have their own pages: [item](ledgers/item/README.md),
[plan](ledgers/plan/README.md), with a process to copy,
[signals](ledgers/signals/README.md), [findings](ledgers/findings/README.md),
[evidence](ledgers/evidence/README.md), [decision](ledgers/decision/README.md),
[approval](ledgers/approval/README.md), with the workflow people answer with,
[lease](ledgers/lease/README.md), with a stage to copy,
[outputs](ledgers/outputs/README.md), [outcome](ledgers/outcome/README.md), with
a watch period to copy, and [attestation](ledgers/attestation/README.md), with a
stage to copy.

Every ledger:

- **names exactly what it judged,** a _subject_ such as `plan:wi-42@v3#1` or
  `commit:wi-42@4b1d0a#2`. When that changes, old findings, evidence and
  approvals stop counting.
- **says who wrote every entry:** a person, an agent (with its model and
  version), a rule, or swamp itself, and whether swamp verified it.
- **writes a short summary onto the item,** so your process's gates only ever
  read the item.

### Subjects and rounds

A subject is `<kind>:<id>@<digest>#<round>`:

- **kind** is what was judged: `plan`, `commit`, `request`. Lowercase letters,
  digits and underscores.
- **id** is the item's name in swamp.
- **digest** is the exact version: `v3`, a commit, `sha256:77ae…`.
- **round** goes up by one each time that kind moves on, and never goes back. If
  a plan goes from v1 to v2 and back to v1, the subjects are `v1#1`, `v2#2` and
  `v1#3`, so an approval of the first v1 does not return with it.

An id cannot contain `:`, `@`, `#` or spaces. A digest may contain `:` but not
the others.

The **item** knows the current subject of each kind. Whatever produces a new
version calls the item's `advance` with its digest, which starts a new round and
voids every note about that kind. Calling it again with the same digest changes
nothing, so a step that is tried again, or a stage that is entered again, keeps
its good notes. A person who wants something judged afresh can ask for a new
round. The item refuses a note about any subject but the current one.

### How a ledger writes

A ledger first makes its note pending, then saves the entry, then writes the
summary. A pending note has no summary, so if anything fails on the way the gate
stays closed, and running the ledger's `summary` finishes the job.

Every note also says when it was judged, in `judgedAt`. That is the time of the
**oldest** result the summary relies on, so one checker that ran again does not
make another checker's old result look new. Disposing a finding, `summary` and
`repin` do not change it. A gate on work done since the item entered its state
adds:

```
judgedAt != null && (lifecycle.since == null || judgedAt > lifecycle.since)
```

### One ledger per item

Each item has its own instance of each ledger, named `<item>-<ledger>`, such as
`wi-42-findings`. Your factory gives it its settings with `open(settings)`
before anything is judged. Opening it again with the settings it has does
nothing, so a stage can be tried again. Any others are refused, also its first
ones [after a repin](#after-a-repin). They stay as they were, so changing your
factory does not change items already moving through it. A ledger created with
its settings keeps the ones of its first write, so `open` it before anything
else can run it. To change one on purpose, call the ledger's `repin` with the
new settings, which cannot leave out a kind of subject the ledger has already
judged. Every entry records which version of the settings it was judged under.

A lease is the exception. It belongs to something shared, so it is named
`lease-<resource>`, and the item says in its `leases` setting which ones it may
hold.

Ledgers call the item; the item never calls a ledger. Calls in both directions
could each wait for the other's lock until they time out.

#### After a repin

A stage says what it expects, by the settings it opens each ledger, checker and
decider with. After a `repin` its `open` answers `already_open`, and the stage
stops until the two agree again:

- **You meant it:** change the stage's settings to the same ones.
- **You did not:** `repin` the old ones back, and find out who changed them.
  Then check again, since an answer given in between still counts. For an AI
  decider, advance with `newRound`: its answers about one version are combined.

**Changing the settings in a stage stops the items already under way,** at the
next stage that opens the same thing. Each keeps the settings it was opened
with, so that what a check means never changes unseen. Either `repin` those
items too, or let them finish on a copy of the old stage.

#### Secrets in settings

Ledgers and slots save their settings and go by what they saved, and whoever can
read the record can read them. Swamp does not hide a value from a vault there:
since 2026.12.29 it writes `***` only for an argument that is marked as a
secret, and settings are not. So a setting with a value from a vault is refused,
by `open`, by `repin` and by a first run, before anything is saved. That is so
for any vault value the run read, also one that is no secret: an ordinary
setting that holds the same text, such as `443` or `dev`, is refused too. If it
isn't a secret, take that read out of the run. A value under 3 characters is not
noticed, nor is a secret that came another way, such as from `env` or from a
record. The message names the setting and what that slot can do with a secret:

| Extension         | Where a secret goes                                                               |
| ----------------- | --------------------------------------------------------------------------------- |
| `output-http`     | In `secrets`. After you change one in the vault, nothing is sent until a `repin`. |
| `checker-command` | In a variable that `env` names.                                                   |
| `checker-lens`    | In a runner you make, or in the variable that `apiKeyEnvVar` names.               |
| `decider-method`  | In a behavior you make.                                                           |
| `workspace-git`   | Nowhere: git signs in as it does on the machine.                                  |
| `worker-agent`    | For `setup` only, in a file its tools read under `HOME`.                          |
| `source-payload`  | Nowhere: let `swamp serve` verify the sender's signature.                         |
| `decider-rules`   | Nowhere: what a rule compares is saved in the clear.                              |
| Ledgers           | Nowhere, for the same reason.                                                     |

**Did you put a value from a vault in a setting before 2026.12.30.1?** On a
swamp of 2026.12.29 or later, it was saved as it is. If it is a secret:

1. Replace it at the service it is for, and then in the vault. Only this makes
   the saved one useless: deleting the record leaves it in swamp's history.
2. Take the reference out of the setting, and put the secret where the table
   says.
3. Update the kit, and `repin` with the settings you want.
4. Delete the old version of the record:
   `swamp data delete <behavior> settings-main --version <number>`.

A run that still brings the same reference is refused until then. Once the
reference is gone, nothing can tell that the saved text was a secret, and it is
used as before: so replace the secret, whatever the kit says. Look through your
behaviors and workflows for `vault.get` too, since a ledger, or a slot after a
`repin`, only notices when `open` brings it again.

Older versions pinned the `***`, and every run worked with that text. Such a
setting is refused now until you take the secret out and `repin`. In a ledger,
or after an earlier `repin`, only the next `open` with the same settings can
tell it from a `***` that somebody typed. This lists every behavior to look at:

```sh
swamp data query 'name == "settings-main"' --limit 1000 --json |
  jq -r '.results[] | select(.content | tostring | contains("***")) | .modelName'
```

What such a behavior passed or approved before is still recorded, so check it
again.

A setting may be the text `***` on purpose, but it can be taken for a masked
secret. Say a checker is first opened with the command `echo ***`, and a later
run brings `echo hello` with everything else the same. That run is refused as if
a secret had been masked. A `repin` to the settings you want ends it.

## Slots

A slot is a contract: a method with fixed inputs and outputs. Anything that has
the method and passes the slot's conformance suite can fill it.

| Slot          | Contract      | Fillers in this folder                   | Other fillers that fit                           |
| ------------- | ------------- | ---------------------------------------- | ------------------------------------------------ |
| **source**    | `source@1`    | any webhook's payload, by settings       | GitHub issues, Linear, Jira, schedules           |
| **workspace** | `workspace@1` | git clones, on any machine               | git worktrees, a machine made for the item       |
| **worker**    | `worker@1`    | coding agent (Claude Code, Codex)        | scripts, HTTP calls, runbooks                    |
| **checker**   | `checker@1`   | command (tests, lint), LLM lens reviewer | scanners, policy checks, community review lenses |
| **decider**   | `decider@1`   | CEL rules, any behavior's method         | Jev, any classifier, both through a method       |
| **messenger** | none yet      | none: see [below](#asking-people)        | your own app                                     |
| **output**    | `output@1`    | any HTTP API, such as Discord messages   | GitHub, GitLab, deploys, ticket updates          |
| **signer**    | `signer@1`    | swamp-club attestation                   | in-toto, cosign                                  |
| **learner**   | `learner@1`   | counts what went bad, by checker         | an AI that reads the outcomes, your own          |

Every filler:

- **fails closed:** if it can't do its job it says so, and never reports success
  by default;
- **says who** on everything it writes;
- **is idempotent:** repeating a call does nothing new;
- **reports cost** where it costs money, so your process can cap it;
- **keeps its settings,** if it works, checks or decides: it saves the ones it
  was first used with and follows only those until somebody calls `repin`. Swamp
  lets a run by type bring others, and they would change what the answer means.
- **never keeps a value from a vault in its settings:** it refuses them
  [before it saves anything](#secrets-in-settings).

Anything else a step needs to do, such as deploying, granting access or paging,
is just a behavior method. It doesn't need a slot.

### Asking people

The note on the item says who can still answer. People answer from the command
line or the dashboard, signed in to `swamp serve`.

They can also answer through
[an app that they linked](ledgers/approval/README.md#through-an-app-people-linked).
An output posts the question with a button for that app: there are
[settings for Slack](slots/output-http/README.md#slack-to-ask-for-an-approval).
The app is not in this folder. Its README section says what it has to do.

### Sources

One is ready: [`source-payload`](slots/source-payload/README.md) turns any
webhook's payload into events on items, with settings to copy for Grafana, Axiom
and Google Cloud alerts.

To write your own, give a behavior an `open` method that saves its settings, a
`repin` method that changes them, and these:

1. `receive` takes a `payload` that was already verified, marked as data
   (`.meta({ data: true })`), and a `delivery` to save the result under. It
   refuses a payload it can't read all of, and saves nothing of it. It calls
   nothing, so accepted always means saved.
2. Each event has an id, a signal, a status (`firing` or `resolved`) and a time.
   The same id again adds nothing, but its item is listed all the same, since a
   run that was killed may have told nobody.
3. A signal keeps its item until the window after it resolved is over. Items are
   named after the signal, never by a lookup.
4. `resolve` marks an `item` as resolved because your process closed it, and
   `undelivered` lists the items whose
   [signals ledger](ledgers/signals/README.md) is behind.

`assertSourceConformance` in `_shared/testing/` (`source@1`) checks all of it,
also with the source killed before each of its writes. In this folder, `takeIn`
in `_shared/slot_lib/` does everything but read the payload.

### Workspaces

One is ready: [`workspace-git`](slots/workspace-git/README.md) makes an item's
own clone on whatever machine works on it, saves the commit in swamp, and pushes
it from any machine that may.

To write your own, give a behavior an `open` method that saves its settings, a
`repin` method that changes them, and these:

1. `prepare` takes the `subject` of the item's current plan, whose lease it
   holds, and makes the workspace in the folder that the lease names. One that
   it made before stays exactly as it is. It refuses a folder it did not make.
2. `save` puts all commits into swamp, with what a worker keeps under
   `refs/factory/`. It never saves a part.
3. On another machine `prepare` makes the workspace from the last save, with
   everything that was in it. When something may be only on the first machine it
   refuses, and names that machine. `abandon`, with the id that the refusal
   says, is a person's way on.
4. `push` takes the item's current `commit`, once it is saved and `pushWhen`
   allows it. It never removes anybody's commit at the remote. It records
   evidence of kind `delivered` on that commit, as a receipt for its own record.
5. `tidy` removes the workspace, never one with something that was not saved.
6. Each can be killed anywhere and run again, also when swamp lost what the
   killed run had saved.

`assertWorkspaceConformance` in `_shared/testing/` (`workspace@1`) checks all of
it, with each method killed before each of its writes. In this folder,
`workspaceMethods` in `_shared/slot_lib/` does everything but the git.

### Workers

One is ready: [`worker-agent`](slots/worker-agent/README.md) has Claude Code or
Codex carry out an approved plan as one commit. Its README has a whole stage to
copy, which takes the workspace, works, checks the commit, repairs what fails
and gives the workspace back.

To write your own, give a behavior an `open` method that saves its settings, a
`repin` method that changes them, and these:

1. `work` takes the `subject` of the item's current plan, and refuses any other.
   It refuses a plan that `approvedWhen` does not allow, one whose lease it does
   not hold, and a workspace with changes nobody committed. A refusal costs
   nothing.
2. It makes one commit, only while it still holds the lease, advances the item's
   `commit` to it, and records evidence of kind `work` on it as a receipt for
   its own record: the plan, the changed `paths`, who did it, and `spent`.
3. Work that failed throws, leaves the workspace as it was, and records the same
   evidence on the plan with a `reason`, since it cost something too.
4. The same plan again is the same commit. If a run was cut off after its
   commit, the next one finishes it and pays for nothing, also when
   `budget.attempts` is used up. It counts attempts in the workspace, since what
   a killed run saved in swamp can be lost. One that was cut off counts too,
   except for as many as `budget.cutOffs` says, and its cost is unknown, never
   nothing.
5. `tidy` removes what a failed attempt left.

To be of use as `repairWith` in [verify](workflows/README.md#repair), it also
keeps `repair@1`:

1. `work` also takes the item's current `commit`. When every checker has
   answered about that commit and one failed, it makes one new commit on top,
   for the plan or the commit alike. Otherwise it starts nothing. The findings
   ledger's `blockers` tells which it is, and what to repair.
2. It repairs only the last commit it made itself, and a crash is finished as
   above. `budget.attempts` covers the first attempt and all repairs.
3. A repair that failed leaves evidence of kind `repair` on the commit, and the
   evidence of the work alone.
4. `state` answers `repairs: true` and, after a usage limit, why to `stop`.

`assertWorkerConformance` (`worker@1`) and `assertRepairConformance`
(`repair@1`) in `_shared/testing/` check all of it, also as on a remote worker.
In this folder, `workerMethods` in `_shared/slot_lib/` does everything but the
work itself.

### Checkers

Two are ready: [`checker-command`](slots/checker-command/README.md) runs your
tests, linter or scanner, and [`checker-lens`](slots/checker-lens/README.md) has
Claude or Codex review from one angle. Use as many of each as you like, each
with its own name.

To write your own, give a behavior an `open` method that saves its settings and
checks nothing, a `repin` method that changes them, and a `check` method that
takes a `subject` (`<kind>:<item>@<digest>#<round>`). `check` must:

1. For a commit, look at that commit's files and nothing else. Git does not
   report every change in a folder that others work in, so make a fresh copy.
   Afterwards it must still hold the commit's whole tree, by type and content.
   No link or repository in that folder may decide which path is looked at.
2. Save a run record with the `subject`,
   `evidence: { kind: check_run, name: <verifier> }`, a `verdict` (`pass`,
   `fail`, `error` or `skipped`), a `reason` for the last two, its `findings`,
   `by`: what answered, with the model if it was AI, and
   `details.settingsVersion`: 1, and one more for each `repin`.
3. Call `record` on `<item>-findings` with the `verifier` and
   `receipt: { behavior: <its own name>, name: <the record's name>, version: <the version it saved> }`.
   `writeResource` returns the version. The ledger reads the answer from exactly
   that record.
4. After that, for a pass or a fail, call `record` on `<item>-evidence` with the
   evidence's `kind` and `name` and the same `receipt`. An errored or skipped
   check looked at nothing, and an answer findings refused does not count, so
   neither is evidence.
5. Turn anything that goes wrong into an `error`, never a `pass`. That includes
   a ledger refusing the answer.

`assertCheckerConformance` in `_shared/testing/` (`checker@1`) checks all of it
against the real ledgers. If yours has an `expectedFiles` setting, it also
checks that a changed file ends as an error. You give it a set-up, the settings
of your checker and the behaviors it calls, for each case. Two are about the
folder with the commit's files:

- **`looks`** passes when `tracked.txt` there says "one" and there is no
  `extra.txt`. The suite hides changes from git in the workspace, and a checker
  that looks there and not in a fresh copy fails.
- **`moves`** passes, but changes `tracked.txt` there while it works. That must
  end as an error.

For a checker that runs a command:

```ts
looks: {
  settings: {
    verifier: "tests",
    command: ["sh", "-c", 'test "$(cat tracked.txt)" = one && test ! -e extra.txt'],
  },
},
moves: {
  settings: { verifier: "tests", command: ["sh", "-c", "echo two >tracked.txt"] },
},
```

Before 2026-12-26 there was no `looks`, and `moves` was a function. In this
folder, `runCheck` in `_shared/slot_lib/` does everything but the work itself.

### Deciders

Two are ready. [`decider-rules`](slots/decider-rules/README.md) answers with
your own CEL rules. [`decider-method`](slots/decider-method/README.md) calls any
behavior's method and reads the answer as its settings say, so an AI such as
Jev, a classifier or your own HTTP call decides without new code. All leave the
same note, so the gate does not know which one answered.

To write your own, give a behavior an `open` method that saves its settings and
decides nothing, a `repin` method that changes them, and a `decide` method that
takes a `question`, a `subject` and optional `inputs`. `decide` must:

1. Read the item with its `show`, and use only notes that are current and about
   this subject.
2. Save a run record with the `subject`,
   `evidence: { kind: decision, name: <question> }`, `answered`, the `inputs` it
   was given, the `outcome`, a `reason` when that is `needs_person`, the
   `blockers` that stood in the way, `basis` (which notes it could see), `by`
   and, once it has read its settings, `details.settingsVersion`. An AI also
   saves its model, and its `confidence` from 0 to 1.
3. Call `record` on `<item>-decision` with the `subject`, the `question` and
   `receipt: { behavior: <its own name>, name: <the record's name>, version: <the version it saved> }`.
4. Record anything that goes wrong as `answered: false` with the outcome
   `needs_person`, never a guess. That includes a missing input, and the ledger
   refusing the answer. Coming to `needs_person` by itself is an answer.
5. Refuse `inputs` that name a secret, since they are saved in the clear.

`assertDeciderConformance` in `_shared/testing/` (`decider@1`) checks all of it
against the real ledger. In this folder, `runDecide` in `_shared/slot_lib/` does
everything but the deciding.

### Outputs

One is ready: [`output-http`](slots/output-http/README.md) makes one object in
any system with an HTTP API show what your factory wants shown, with settings to
copy for a Discord webhook and a Discord bot.

What was decided comes first and delivery follows, so a chat that is down never
holds up an item. The [outputs ledger](ledgers/outputs/README.md) works out what
to show and keeps the score.

To write your own, give a behavior an `open` method that saves its settings, a
`repin` method that changes them, and a `deliver` method that takes an `item`
and a `purpose`. `deliver` must:

1. Ask the ledger's `begin` what to show, and send nothing unless it says so.
   The attempt is then on record before anything is sent.
2. Create the object, update it in place, or make another when it is gone.
3. Tell the ledger's `record` how it went, with the object's id. A failed
   delivery is a result; the method fails only when it can't record.
4. When an earlier attempt was cut off, find out whether it made an object, or
   do what the settings say. Never make another in silence.

`assertOutputConformance` in `_shared/testing/` (`output@1`) checks all of it,
also with the output killed after each of its steps. In this folder,
`runDeliver` in `_shared/slot_lib/` does everything but talk to the target.

### Learners

One is ready: [`learner-rules`](slots/learner-rules/README.md) counts how often
work that a checker or decider let through went bad later. It asks no AI. Its
README has a workflow that opens an item for each proposal.

To write your own, give a behavior an `open` method that saves its settings, a
`repin` method that changes them, a `show` method, and a `learn` method that
takes a `run` to save its result under. `learn` must:

1. Learn only from its own factory's items whose watch has ended. Before that
   the bad ones are in and the good ones are not.
2. Call nothing and change nothing of anybody else. It saves each proposal as
   `proposal-<item>`, with the `title`, the `details` and the ids of all items
   it `counted`.
3. Save `learned-<run>` after that, with every proposal that no item was opened
   for, also those of earlier runs. A run that was killed may have told nobody.
4. Never use an item twice for a proposal about the same thing, and never give
   two proposals one name.
5. Repeat no stranger's text, such as the reason of a revert: people and agents
   act on a proposal.

`assertLearnerConformance` in `_shared/testing/` (`learner@1`) checks this, also
with the learner killed before each of its writes. That `counted` leaves no item
out is for your own tests. In this folder, `readOutcomes` and `propose` in
`_shared/slot_lib/` do everything but find what to propose.

## Workflows

`@swamp/factory/workflows` ships the workflows you use as they are or copy. The
last two are planned:

- **drive** ([ready](workflows/README.md#drive)): take an item through its
  stages without a server.
- **heal** ([ready](workflows/README.md#heal)): without a server, start again
  what got stuck, and say what a person should look at.
- **verify** ([ready](workflows/README.md)): run several checkers on one
  subject, side by side, optionally fix and check again inside the stage, for at
  most three rounds, and say whether they passed, failed or need a person to
  look. Workflows have no loops, so those rounds are written out; the usual way
  to try again is a transition back in your process, with a `limit`.
- **intake:** turn webhooks and events into items reliably: no duplicates,
  retries with backoff, parked with a reason when it keeps failing.
- **stage:** the template for each step of your process, started when an item
  enters that state.

### On a remote worker

A step with `labels` runs on a `swamp worker` that has them, perhaps on another
machine. The kit's behaviors work there too, but a worker has no swamp
repository, only an empty folder for each step:

| There                              | Works                                                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Ledgers, deciders, outputs, source | Yes. A plan ledger whose settings name a `file` refuses `write`, `export` and `repin`.                |
| `checker-command`                  | With an absolute `workingDir`. It and `expectedFiles` are on the worker's machine.                    |
| `checker-lens`                     | With an absolute `workingDir`, and `runner.settings` for `@swamp/agent-runner`. Its agent runs there. |
| `workspace-git`                    | Yes. It makes the workspace there, and `save` brings the commit back.                                 |
| `worker-agent`                     | With a workspace on that machine. See its [README](slots/worker-agent/README.md#on-another-machine).  |

- **Give each such step `writes: true`.** Without it swamp could run the step
  again elsewhere after a lost connection.
- **Update every factory extension first.** Older ones cannot read there what
  another behavior answered, so their steps fail.
- **It needs swamp 20261224.003533.0 or later,** and a server that is not
  `--remote-only`, which refuses what the kit's behaviors ask of each other.
- **Swamp doesn't tell a worker who started the run.** What a method saves there
  is by `unknown` and not verified, unless a slot says who it is. A gate that
  wants a verified person stays shut, so let people act through the server.
- **What a killed step leaves is safe.** The item may have moved to a new
  version that has no note yet. Its gates stay shut, and the same step run again
  finishes it.

## Build your own factory

1. **Start from the parts.** Add the ledgers you need and pick a filler for each
   slot: one from this folder, from the registry, or your own.
2. **Write your process** as a lifecycle attached to `@swamp/factory/item`: your
   states, the gates between them (reading the item's notes), limits on loops,
   and a signal trigger that starts each stage.
3. **Set your rules** on each ledger: severities, what blocks, how many
   approvers, who may approve.
4. **Publish it** as your own extension. Someone else can start from your
   factory and change any part of it.

Here is a whole one, in three files. Put them in your repository's
`extensions/models/`, and every item named `acme-...` follows it.

```ts
// extensions/models/acme_process.ts
const states = [
  "new",
  "planning",
  "approving",
  "building",
  "needs_attention",
  "done",
];

// The states where the factory itself does something that can get stuck.
export const workingStates = ["planning", "building"];
// "approving" waits for a person, however long that takes. Its stage only looks
// whether the answer is there.
export const nonWorkingStages = ["approving"];

// The item methods ledgers and people use in any state. Swamp refuses a method
// your lifecycle does not name, and `from: "*"` leaves out the final states.
const housekeeping = {
  ...Object.fromEntries(
    ["note", "link", "set_field"].map((m) => [m, { from: states }]),
  ),
  // The plan cannot change while somebody is asked about it.
  advance: { from: states.filter((state) => state !== "approving") },
};

// A note counts only if it is there, about the current subject and finished.
const note = 'self.data["note-findings-plan"]';
const summary = `${note}.attributes.summary`;
const planIsClean = [
  `${note} != null`,
  `${note}.attributes.current`,
  `"summary" in ${note}.attributes`,
  `${summary}.blocking == 0`,
  `${summary}.missingVerifiers == 0`,
  `${summary}.errored == 0`,
].join(" && ");

// What people said about the plan, from the approval ledger.
const answer = 'self.data["note-approval-plan"]';
const answered = `${answer}.attributes.summary`;
const planIsAsked = [
  `${answer} != null`,
  `${answer}.attributes.current`,
  `"summary" in ${answer}.attributes`,
].join(" && ");

// No server checked who answered when it is `unchecked`.
const planIsApproved = [
  planIsAsked,
  `${answered}.state == "approved"`,
  `!${answered}.unchecked`,
].join(" && ");

const requires = (message: string, ...all: string[]) => ({
  requires: { when: "${{ " + all.join(" && ") + " }}", message },
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "planning" },
      acme_planned: {
        from: ["planning"],
        to: "approving",
        // A version that was rejected is not asked about twice.
        ...requires(
          "The plan needs clean checks, and approvals that were asked for.",
          planIsClean,
          planIsAsked,
          `${answered}.state in ["waiting", "approved"]`,
        ),
      },
      // The checks count again: one may have found something since.
      acme_approve: {
        from: ["approving"],
        to: "building",
        ...requires(
          "The plan needs clean checks and its approvals.",
          planIsClean,
          planIsApproved,
        ),
      },
      acme_reject: {
        from: ["approving"],
        to: "planning",
        ...requires(
          "Nobody rejected the plan.",
          planIsAsked,
          `${answered}.state == "rejected"`,
        ),
      },
      // The way back for a plan that has to change while people are asked.
      acme_replan: { from: ["approving"], to: "planning" },
      acme_ship: { from: ["building"], to: "done" },
      // A failed stage passes its own state, so it cannot stall an item that
      // has moved on. `drive` passes since when the item was in the state whose
      // timer it saw. The timers of swamp serve pass nothing: it checks itself.
      acme_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: "${{ " + [
            '(!("state" in args) || args.state == lifecycle.state)',
            '(!("since" in args) || args.since == lifecycle.since)',
          ].join(" && ") + " }}",
        },
      },
      acme_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "2h",
      run: "acme_stalled",
    })),
    // The workflow of each stage, which swamp serve starts by itself and
    // `@swamp/factory/drive` starts without a server.
    triggers: [...workingStates, ...nonWorkingStages].map((state) => ({
      on: { transition: { to: state } },
      signal: {
        workflow: `acme-${state}`,
        key: "stage",
        scope: "${{ self.name }}",
        payload: { item: "${{ self.name }}", id: "${{ self.id }}" },
      },
    })),
  },
};
```

The stage methods are yours: add them to the item in a second type extension.
Each one first checks that a process applies. Swamp gates nothing on an item
your `select` missed, so without that a mistyped name would run every stage
unguarded.

```ts
// extensions/models/acme_stages.ts
import { z } from "npm:zod@4.6.7";

interface StageContext {
  definition: { name: string };
  lifecycle?: { state: string };
}

const stage = (description: string) => ({
  description,
  arguments: z.object({
    state: z.string().optional(),
    since: z.string().optional(),
  }),
  execute: (_args: unknown, context: StageContext) => {
    if (!context.lifecycle) {
      throw new Error(`No process applies to "${context.definition.name}"`);
    }
    return Promise.resolve({ dataHandles: [] });
  },
});

export const extension = {
  type: "@swamp/factory/item",
  methods: [{
    acme_planned: stage("The plan is ready to approve"),
    acme_approve: stage("The plan has its approvals"),
    acme_reject: stage("Somebody rejected the plan"),
    acme_replan: stage("The plan has to change before anybody answers"),
    acme_ship: stage("It is out"),
    acme_stalled: stage("A stage failed or went quiet"),
    acme_resume: stage("A person looked at it"),
  }],
};
```

The third tells `@swamp/factory/drive` what comes next. It reads the triggers
and timers above, so there is no second list to keep. Copy it as it is, and
change only the import and the name of the method, which must end in `_next`:

```ts
// extensions/models/acme_next.ts
import { z } from "npm:zod@4.6.7";
import { extension as process } from "./acme_process.ts";

interface Declared {
  final?: string[];
  timers?: { in: string; after: string; run: string; maxLate?: string }[];
  triggers?: {
    on: { transition?: { to: string; type?: string } };
    run?: string;
    signal?: { workflow: string };
  }[];
}
interface NextContext {
  definition: { id: string; name: string };
  lifecycle?: { state: string };
  readModelData(behavior: string): Promise<
    {
      name: string;
      modelId: string;
      version: number;
      attributes: { transitionedAt?: string };
    }[]
  >;
  writeResource(spec: string, name: string, data: unknown): Promise<unknown>;
}

const UNITS: Record<string, number> = {
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
};
const ms = (time: string) => {
  const [, count, unit] = time.match(/^(\d+)([mhd])$/) ?? [];
  if (!unit) throw new Error(`A timer's "${time}" is not like 30m, 2h or 1d`);
  return Number(count) * UNITS[unit];
};

export const extension = {
  type: "@swamp/factory/item",
  methods: [{
    acme_next: {
      description: "What comes next: a stage's workflow, a method, or nothing",
      kind: "read" as const,
      arguments: z.object({ after: z.string().default("") }),
      execute: async ({ after }: { after: string }, context: NextContext) => {
        const { id, name } = context.definition;
        if (!context.lifecycle) {
          throw new Error(`No process applies to "${name}"`);
        }
        const { state } = context.lifecycle;
        const { final, timers, triggers }: Declared = process.lifecycle;
        // Another item may have had this name before.
        const entered = (await context.readModelData(name)).find((record) =>
          record.name === "_lifecycle" && record.modelId === id
        );
        const entry = String(entered?.version ?? 0);
        const since = entered?.attributes.transitionedAt;
        const waited = since ? Date.now() - Date.parse(since) : 0;
        // A timer that is overdue goes before the stage it watches.
        const due = timers?.find((timer) =>
          timer.in === state && waited >= ms(timer.after) &&
          (!timer.maxLate || waited <= ms(timer.after) + ms(timer.maxLate))
        );
        const trigger = triggers?.find(({ on }) =>
          on.transition?.to === state && !on.transition.type
        );
        const method = due?.run ?? trigger?.run ?? "";
        const workflow = method ? "" : trigger?.signal?.workflow ?? "";
        const action = final?.includes(state)
          ? "ended"
          : !method && !workflow
          ? "wait"
          : entry === after
          ? "stopped"
          : method
          ? "method"
          : "workflow";
        // The states that something moves an item on from, for
        // `@swamp/factory/heal`.
        const working = process.lifecycle.states.flatMap((state) => {
          const stage = triggers?.some(({ on }) =>
            on.transition?.to === state && !on.transition.type
          ) ?? false;
          const own = (timers ?? []).filter((timer) =>
            timer.in === state
          );
          const times = own.map(({ after, maxLate }) => ({
            after,
            ...(maxLate ? { maxLate } : {}),
          }));
          return !final?.includes(state) && (stage || own.length > 0)
            ? [{ state, stage, timers: times }]
            : [];
        });
        const answer = {
          ...{ id, state, entry, since: since ?? "" },
          ...{ action, method, workflow },
          working,
        };
        return {
          dataHandles: [
            await context.writeResource("view", "view-next", answer),
          ],
        };
      },
    },
  }],
};
```

### Take one item through it

Everything the first stage needs, once per repository:

```sh
swamp extension pull @swamp/factory/workflows
swamp extension pull @swamp/factory/checker-command
swamp extension pull @swamp/factory/checker-lens
swamp extension pull @swamp/factory/approval
```

Then, with a `plan.md` to judge, take an item as far as a checked plan. One
check is a command and the other an AI review, which uses the `claude` login on
your machine:

```sh
# Open the item and its three ledgers, and say what a plan needs. "ann" is the
# name you sign in with. If a ledger, or
# a checker below, answers "already_open", stop: it has other settings than
# these. Find out who opened it before you go on.
swamp behavior run @swamp/factory/item open acme-42 \
  --input title="Add a login page"
swamp behavior run @swamp/factory/findings open acme-42-findings \
  --input 'settings:json={"requiredVerifiers":{"plan":[
    {"name":"rollback","type":"@swamp/factory/checker-command","checker":"rollback"},
    {"name":"security","type":"@swamp/factory/checker-lens","checker":"security"}]}}'
swamp behavior run @swamp/factory/evidence open acme-42-evidence \
  --input 'settings:json={"requiredEvidence":{"plan":[]}}'
swamp behavior run @swamp/factory/approval open acme-42-approval \
  --input 'settings:json={"people":{"ann":["user:ann"]},
    "approvals":{"plan":{"owner":{"from":["ann"]}}}}'

# Open its checkers before anything runs them. Nothing is checked yet.
swamp behavior run @swamp/factory/checker-command open acme-42-rollback \
  --input verifier=rollback \
  --input 'command:json=["grep","-i","rollback","plan.md"]'
swamp behavior run @swamp/factory/checker-lens open acme-42-security \
  --input verifier=security \
  --input prompt="Could this plan expose data to someone it should not?" \
  --input 'files:json=["plan.md"]' \
  --input 'runner:json={"settings":{"version":"2.1.358","auth":"cli","provider":"claude"}}' \
  --input model=claude-opus-5-6

# Say which plan is current, and check it.
swamp behavior run acme-42 advance --input kind=plan \
  --input digest="sha256:$(shasum -a 256 plan.md | cut -d ' ' -f 1)"
swamp workflow run @swamp/factory/verify \
  --input item=acme-42 --input kind=plan \
  --input 'checkers:json=["acme-42-rollback","acme-42-security"]'

# Ask for its approval. Your process lets it on only if both checks are clean.
swamp behavior run acme-42-approval ask --input "subject=$(swamp data query \
  'modelName == "acme-42" && name == "subject-plan"' --select attributes.subject)"
swamp behavior run acme-42 acme_planned
```

If the last command is refused,
`swamp data query 'modelName == "acme-42-findings" && name == "outcome-main"' --select attributes.why`
says why, unless somebody asked about something else since. Change the plan,
then run the last commands again, from `advance` on. In a factory that runs by
itself, a stage's workflow runs these steps, and
[verify's result](workflows/README.md#how-it-ended) tells it what to do next.

### Choose how it runs

The same factory runs in three ways. You choose by what you need, and can change
later without changing the factory:

| How            | What starts a stage                                                                       | A server   |
| -------------- | ----------------------------------------------------------------------------------------- | ---------- |
| By you         | You or your agent, with `swamp workflow run acme-planning --input item=acme-42`           | Not needed |
| On a timetable | [`@swamp/factory/drive`](workflows/README.md#drive), from cron, CI, your agent or by hand | Not needed |
| By itself      | `swamp serve`, as soon as the item enters the state                                       | Needed     |

- **Begin every stage with a
  [`claim`](ledgers/lease/README.md#one-run-per-stage).** It is what makes it
  safe to mix the three: whoever starts a stage, one run has it at a time. A run
  that was killed is started again, so know
  [its limits](ledgers/lease/README.md#one-run-per-stage), and let every stage
  end with `release`.
- **Some things need the server:** a webhook that arrives, a rule that names who
  may approve, and a timer that fires with nobody running anything. Without a
  server, a source takes its payload
  [from the command line](slots/source-payload/README.md#start), everybody is
  the user of this computer, and a timer fires on the next `drive`. So a
  decision's `overrideWhen` names that user, as in
  `actor.initiatedBy in ["user:sam"]` for a login `sam`.
- **A datastore that you share does not need one.** It takes one writer at a
  time, and the others wait. But a clone that was killed has not pushed what it
  did, and another one can do it again. So run paid stages under a server, or
  with one `drive` at a time and `stages: 1`, and give your outputs `find`.
- **Checkouts that share a datastore can start the same stage at the same
  moment:** they share its lease, so one does the work at a time. This needs
  swamp 20261229.183410.0 or later in every checkout. With an older one, both
  could do the work ([swamp-club#6563](https://swamp-club.com/lab/6563)).
- **Without a server, let cron run
  [`@swamp/factory/heal`](workflows/README.md#heal).** It starts the items again
  that nothing moves on, and fails when a person should look at one.
- **With one, `heal` is not needed** for lost starts, nor for stages that were
  cut off, if every step of the stage has a guard, as in
  [the lease README's stage](ledgers/lease/README.md). Swamp sends a lost start
  again for 15 minutes, and goes on with such a stage by itself. After that the
  state's timer moves the item, so give every state that works one.
- **Swamp leaves some cut-off runs to you:** one with a step that has no guard,
  since it cannot tell whether that is safe to run again, one whose workflow
  changed meanwhile or has `autoContinue: false`, and one that was continued
  three times in a row and got nowhere. Look, then use
  `swamp workflow recover <workflow> --server <url>`.
- **A server takes a moment to notice.** It starts a stage about 30 seconds
  after a move that was made through it, and up to 5 minutes after one made
  beside it.
- **While a server runs, go through it:** add `--server <url>` to what you run
  by hand. Without it swamp refuses, and changes nothing.

### Know the rules

Helpers that write these conditions for you are planned.

- **Let people approve on the
  [approval ledger](ledgers/approval/README.md#in-your-process),** not by
  running a method of the item. It counts different people, keeps a rejection,
  and knows which version they saw. A state that waits for them only waits: its
  way in needs the note, `advance` does not run there, and there is a way back.
  What lies behind the approval has no other way in, not even from
  `needs_attention`, and neither has the end. A transition that goes around it
  on purpose, for small changes that need no approval or to give an item up, is
  named in `withoutApproval` for the check below. It goes where the approval
  leads, or to a final state. A name there opens that one way and no other:
  every other way in still needs the approval. In these conditions write every
  text in plain double quotes, and no comments. Write the note's name out: the
  check does not see one that is put together, as in `"note-approval-" + kind`.
- **Check more than `blocking == 0`.** Nothing blocks when no checker has
  reported, or when one failed to run, so also require `missingVerifiers` and
  `errored` to be 0, or a pass by name from each check the stage relies on.
- **Keep what the work is checked against out of the worker's reach.** A worker
  that can edit the plan can pass any check against it. Give a `checker-lens`
  the plan from its ledger with `documents: [plan]`. For another checker, keep
  the plan outside the worker's folder and name it in `expectedFiles`, so an
  edited one ends the check as an error. See
  [the plan ledger](ledgers/plan/README.md#have-it-reviewed).
- **Leave notes to the ledgers.** The item refuses a workflow that calls its
  `note`. Have the workflow record on a ledger instead.
- **List your own ledgers.** An item takes notes only from its ledgers: the
  kit's, and the types in the `noteSources` you create it with, such as
  `["@local/review"]`. A ledger writes only its own note, so it must be named
  `<item>-<ledger>`. Only the kit's own ledgers can use the names `findings`,
  `evidence`, `decision`, `plan`, `signals`, `outputs`, `outcome`, `approval`,
  `attestation`, `lease` and any that start with `lease-`. A note from a person,
  an agent or a workflow step is refused.
- **Limit who can run the parts directly.** Anyone who can run a ledger's
  `record` can make a claim there, under any checker's name. Under
  `swamp serve`, grant people `run` on your workflows and not on the item or its
  ledgers: by default a workflow's own steps are not checked again. With
  `--steps-require-explicit-grant` they are, so whoever runs the workflow needs
  both. A grant can also name the methods it allows: `--methods check` or
  `--methods decide` lets someone run a checker or a decider without being able
  to [change its settings](slots/checker-command/README.md#who-may-run-it), and
  covers what the slot calls. For all your items at once, grant it on
  `behavior:acme-*` with
  `--when 'modelType == "@swamp/factory/checker-command"'`. Without that
  condition, a pattern such as `acme-*` also covers each item's ledgers, worker
  and checkers, since their names start with the item's. So grant by exact name
  or with a `modelType`. Someone using the repository locally has no such limit.
- **Ask for proof where it matters.** A gate that needs to know a check really
  ran reads both findings and evidence, and both ledgers' settings name the
  `type` and the `checker` that must have run it. Open that checker first: it
  keeps the settings it is opened with. Neither note is enough alone: evidence
  says a check ran, even one that failed, and a checker killed between its two
  writes leaves a pass in findings with no evidence. So next to the findings
  conditions, add these, where `E` is `self.data["note-evidence-commit"]`:
  `E != null && E.attributes.current && "summary" in E.attributes && size(E.attributes.summary.missing) == 0`.
- **Ask for fresh work by when it was judged,** never by a note's `createdAt`:
  `summary` and `repin` write the note again without anything being judged
  again. There are two times to compare with `lifecycle.since`, which is when
  the item came to its state:
  - `summary.verifiedAt["<verifier>"]` in a findings note, for the checks this
    gate needs. Use it when stages share a kind of subject, as tests and
    conformance both judge the commit, and when a checker that died could leave
    its earlier answer standing:
    `"conformance" in N.summary.verifiedAt && (lifecycle.since == null || N.summary.verifiedAt["conformance"] > lifecycle.since)`,
    where `N` is `self.data["note-findings-commit"].attributes`. An answer
    without a receipt is dated when it was recorded, so set the verifier's
    `type` where proof matters: then such an answer has no time at all. An
    evidence note has the same in `summary.kinds["<kind>:<name>"].at`.
  - `judgedAt`, the oldest of everything required, only when this stage checks
    all of it again:
    `N.judgedAt != null && (lifecycle.since == null ||
    N.judgedAt > lifecycle.since)`.
- **An earlier stage asks for its own checks by name.** When a later stage's
  check is required for the same subject, `missingVerifiers` is not 0 yet, so
  test `summary.blocking == 0` and `summary.verifiers["tests"] == "pass"` with
  the time above, and let the last gate ask for everything. Leave `errored` out:
  an old error from the later check would hold this stage up. What the later
  check found still blocks.
- **Open what a stage uses, in every stage that uses it.** A checker or decider
  opened only once, at the start, can be changed or deleted and made again
  before a later stage runs it. Open them side by side, and let the first step
  that does anything depend on every one of them, so the item stays where it is
  when one is refused:

  ```yaml
  - name: open-tests
    task:
      type: behavior
      behaviorType: "@swamp/factory/checker-command"
      behaviorName: ${{ inputs.item }}-tests
      methodName: open
      globalArgs: { verifier: tests, command: ["deno", "test"] }
  - name: open-lint
    task:
      type: behavior
      behaviorType: "@swamp/factory/checker-command"
      behaviorName: ${{ inputs.item }}-lint
      methodName: open
      globalArgs: { verifier: lint, command: ["deno", "lint"] }
  - name: advance
    dependsOn:
      - { step: open-tests, condition: { type: succeeded } }
      - { step: open-lint, condition: { type: succeeded } }
    # ...
  ```

- **Stop when `open` is refused.** `already_open` means that a ledger, a checker
  or a decider has other settings than your stage brings: somebody ran it first,
  or [changed it since](#after-a-repin). A person has to look, so let the step
  fail the stage: never give it `allowFailure`.
- **Limit who may `repin`, delete and remake.** Somebody who may do that to a
  checker or a decider can still get an answer counted. A stage sees the change
  only at the next `open`. The protection is a grant: keep `open`, `repin` and
  deleting behaviors for the factory's owner, and give others `--methods check`
  or `--methods decide`.
- **Let the triggers start your stages.** When sign-in is on under
  `swamp serve`, `service:lifecycle-trigger` needs `signal` on the stage
  workflows. Without it no stage starts.
- **Name the decision you need.** Test for the outcome with `==`, as in
  `"safe" in D.outcomes && D.outcomes["safe"] == "yes"`, where `D` is
  `self.data["note-decision-plan"].attributes.summary`. Never ask what it is
  not: `needs_person` is not `"no"` either, so `!= "no"` would open the gate
  when nobody could decide.
- **Do not ask how old a decision is.** It holds for its version, so require the
  note's `current` and the outcome, and nothing else. Comparing `decidedAt` with
  `lifecycle.since` would refuse an item that was put back to work, although its
  answer is still good. To decide again about the same content, `advance` with
  `newRound`. A stage asks only while nobody has answered: the
  [decision README](ledgers/decision/README.md#in-a-workflow) shows how.
- **Keep facts a gate depends on out of a decider's `inputs`.** Whoever asks
  first picks them, and a stage that skips an answered question keeps that
  answer. Put such facts in the item's fields or in ledger notes, which deciders
  read. Let a stage always ask its rule deciders, which costs nothing: different
  `inputs` then end in `needs_person`. Let it skip only an AI that has answered.
  Grant `decide` only to those you trust to supply `inputs`.
- **Say who goes first when rules and an AI answer one question.** Without
  `precedence` a difference between them needs a person. With it the rules
  decide where one holds, and can cap the AI elsewhere: see
  [rules first, then an AI](ledgers/decision/README.md#rules-first-then-an-ai).
- **Give every step that is safe to repeat a `guard`.** After a crash swamp
  continues a run only from a guarded step. In a stage that begins with
  [`claim`](ledgers/lease/README.md#one-run-per-stage) the guard asks `keep`. In
  a workflow that takes a person's answer the guard must never skip, or a crash
  drops an approval that was accepted.
- **In a new clone, run `swamp extension install` first.** What you pulled is in
  `.swamp/`, which git leaves out, so until then `@swamp/factory/verify` and the
  types of your items are missing there.
- **On an S3 or GCS datastore, run long methods through `swamp serve`,** such as
  a worker's. Without a server every other write waits until the method ends, in
  every clone and for every item.
- **On an S3 or GCS datastore, let one `swamp serve` take in events and deliver
  outputs.** With more than one clone doing so, an output without `find` can be
  delivered twice after a crash
  ([swamp-club#6382](https://swamp-club.com/lab/6382)).
- **Read a verdict, not a step's success.** A checker's step succeeds when it
  could record its answer, also when that is `fail` or `error`. Go by `verify`'s
  `result`, or leave it to the gate.
- **Ask a decision about something that a repeated event does not replace.** An
  edited event is a new version of `event`, and the answers about the last one
  stop counting. If triage must survive that, ask about the plan, or start
  triage again on each new event.
- **A crash inside a transition needs a person.** Swamp cannot know what the
  method did, so it refuses every later one with `lifecycle_transition_lost`.
  Find out what happened, then say where the item is:
  `swamp behavior lifecycle set acme-42 <state>`.
- **An empty list has nothing to judge.** For a kind whose settings require
  nothing, `judgedAt` stays null until something is recorded, so leave the
  freshness condition out of its gate. Run the ledger's `summary` once so that
  there is a note to read.
- **List your working states.** Those are the ones where the factory does
  something that can fail or get stuck. A state that only waits for a person is
  not one. If its stage must first do something, such as sending the request, it
  is. If a signal only copies the state somewhere, list that state in
  `nonWorkingStages`. Each working state needs a timer and the `<name>_stalled`
  transition to `needs_attention`, so a stage that fails or goes quiet always
  ends up in front of a person.
- **Let people resume.** `needs_attention` is not a final state and has a way
  back to work. Every `limit` lists it in `resetOn`, so a person who steps in
  gets a fresh set of tries.
- **Notes are named `note-<ledger>-<subject kind>`,** so approving a plan cannot
  open the gate that waits for a commit to be approved.
- **A voided or missing note keeps the gate closed.** Test for the note with
  `!= null` and for its summary with `in`, so people see your message; `has()`
  does not work on `self.data["..."]`.
- **Select items by a name prefix,** as `acme-*` does here. A workflow cannot
  yet tag what it creates, so a `select` on tags misses those items. The item
  refuses to work when no process applies to it.
- **Declare the housekeeping methods in every process.** Without them no ledger
  can write to the item.
- **Start stage methods with your factory's name.** Two factories in one
  repository cannot both add a method called `approve`.

`assertNextConformance` checks that your `next` method answers what the triggers
and timers say, and that no method that moves the item is named like one.
`assertProcessConformance` (`process@1`) checks the rest. It matches conditions
as text, so write them as above: it can refuse or miss one written another way.

No extension brings it along. Copy these four files into your repository, in the
same folders beside each other, so that they find each other:

```sh
from=https://git.swamp-club.com/swamp-club/swamp-extensions/raw/branch/main/factory/_shared
mkdir -p factory_tests/testing factory_tests/lib
for file in testing/process_conformance.ts lib/lifecycle.ts lib/context.ts lib/errors.ts; do
  curl -fsSL "$from/$file" -o "factory_tests/$file"
done
```

Then test your process with it, naming what your own methods start with. Here
the one from [the plan ledger](ledgers/plan/README.md#a-process-to-copy):

```ts
// factory_tests/process_test.ts
import { extension, workingStates } from "../extensions/models/acme_process.ts";
import { extension as stages } from "../extensions/models/acme_next.ts";
import {
  assertNextConformance,
  assertProcessConformance,
} from "./testing/process_conformance.ts";

Deno.test("next answers what the process declares", () =>
  assertNextConformance(extension, stages.methods[0].acme_next));

Deno.test("the process follows the rules", () => {
  assertProcessConformance(
    { lifecycle: extension.lifecycle, workingStates },
    "acme",
  );
});
```

```sh
deno test --import-map='data:application/json,{"imports":{"@std/assert":"jsr:@std/assert@1.0.19"}}' factory_tests/
```

The reference factories below are complete examples to copy.

## Your rules and your data

Rules, easiest first:

1. **Settings:** plain values. _Critical and high findings block. Approvals need
   two people._
2. **One-line rules:** CEL expressions. _Block if any finding is a security
   finding. The approver can't be the author._
3. **Your own steps and methods:** attach your own lifecycle to a ledger, or add
   methods to it. Your lifecycle must name the ledger's own writing methods in
   every state, as a process does for the item.

A rule that does not parse, or reads something the ledger does not document, is
refused by `swamp behavior validate` and before any method runs. A rule that
fails while it is evaluated takes the safe side: a blocking rule blocks, an
allowing rule refuses. Reading a field that is not there is such a failure, so
guard optional ones:

```
has(finding.data.cvss) && finding.data.cvss >= 7
```

Data, smallest first:

1. **Extra fields:** give a ledger's `data` field your schema.
2. **A shape per kind:** a schema for each kind of evidence, decision or
   outcome.
3. **A new piece of data:** add a resource and methods to a ledger with a type
   extension.
4. **A ledger we don't have:** build your own and follow the `ledger@1`
   contract, and it works with gates like ours do.

The fixed core of a ledger never changes. Tools that don't know your fields
ignore them.

A `data` schema is JSON Schema, with its own `version`, and has `type: object`
at its root. These keywords are supported:

| Type                | Keywords                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `object`            | `properties`, `required`, `additionalProperties`                                                             |
| `array`             | `items` (needed), `minItems`, `maxItems`, `uniqueItems`                                                      |
| `string`            | `minLength`, `maxLength`, `pattern`, `enum`, `const`, `format` (`date`, `date-time`, `email`, `uri`, `uuid`) |
| `number`, `integer` | `minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum`, `multipleOf`, `enum`, `const`                  |
| `boolean`           | `enum`, `const`                                                                                              |
| `null`              | none                                                                                                         |

`anyOf` and `allOf` take a list of schemas and stand alone. `title`,
`description` and `examples` are allowed anywhere, and `$schema` at the root
when it names draft 2020-12. A `pattern` cannot use `\p{…}` or `\u{…}`. Every
other schema needs a `type`. Anything else is refused by name, misspellings
included, so a limit you wrote is never quietly skipped.

Do not put secrets in `data`. Store a vault reference instead.

## AI in a factory

AI fills slots, chosen per job:

- **Jev** as a decider: fast, cheap, calibrated yes/no and routing.
- **Claude or Codex** as a worker or checker: planning, writing code, reviewing
  from a particular angle.
- **Smaller models** for tidying input or writing the summary a person reads.

Every AI answer is recorded with its model, version and confidence. If it can't
answer, a person decides. Approvals your rules say need a person stay with a
person.

## Learning from results

The finish isn't the end. After an item finishes, reports come back: reverted,
reopened or recurred. The [outcome ledger](ledgers/outcome/README.md) keeps them
beside the checks and decisions that had let the work through, and says which of
those a person had overridden. The [learner](slots/learner-rules/README.md)
counts which checkers and deciders had let bad work through, and proposes which
to look at. Each proposal is an item in a factory of its own, so a person
decides on every change.

## Reference factories

| Factory                        | Extension                                  | Shows                                                                                                              |
| ------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Software, lights off**       | `@swamp/factory/reference-software`        | Issue by webhook, plan, adversarial review, approval, build, verify with a fix loop, ship. A person only approves. |
| **Production change approval** | `@swamp/factory/reference-change-approval` | Two distinct approvers, pre-checks bound to the exact change, an attestation for audit. Nothing to do with code.   |

## What's in this folder

```
factory/
  README.md          this file
  _shared/           code every ledger and slot uses, copied into each by a generator
  ledgers/           one extension per ledger
  slots/             one extension per slot filler
  workflows/         verify, intake and the stage template
  reference/         complete example factories
```

## Words we use

| Word        | Means                                                                  |
| ----------- | ---------------------------------------------------------------------- |
| **factory** | Your process plus the ledgers and slot fillers it uses.                |
| **process** | The lifecycle you attach to the item.                                  |
| **item**    | One piece of work moving through a factory.                            |
| **stage**   | A state of your process, with a workflow that does its work.           |
| **ledger**  | Where one kind of result is kept.                                      |
| **slot**    | A job any tool or AI can do.                                           |
| **filler**  | A tool or AI filling a slot.                                           |
| **subject** | Exactly what was judged, down to the version.                          |
| **stale**   | Judged against an older version or round of the subject. Never counts. |
| **round**   | How many times that kind of subject has moved on. Only goes up.        |
| **note**    | The summary a ledger writes onto the item.                             |
| **gate**    | A rule in your process that reads the notes.                           |
| **outcome** | What happened after the work finished.                                 |

## Contributing

- One concept per extension. A new concept is a new extension.
- `FACTORY_STALE_READ_MINUTES=5 deno task test stale_read_test.ts` in
  `integration/` checks that notes and ledgers agree under load. It is off by
  default because it takes minutes.
- A new ledger passes `ledger@1`, a checker `checker@1`, a decider `decider@1`,
  a source `source@1`, a workspace `workspace@1`, a worker `worker@1` and, if it
  repairs, `repair@1`, and a factory's process `process@1`. They are in
  `_shared/testing/` and will move to `@swamp-club/swamp-testing`, so you can
  run them on your own extensions too.
- Never change a ledger's fixed core or a slot's contract in place. A breaking
  change is a new contract version.
- Shared code lives in `_shared/lib/` and is copied into each extension, as each
  slot's files in `_shared/slot_lib/` are into its fillers. Don't edit the
  copies: change the source and run `deno task generate` in `_shared/`.
  `deno task generate:check` fails when a copy differs, and runs before every
  pull request.
