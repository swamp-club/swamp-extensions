# @swamp/factory/approval

Who said yes or no, to exactly which version. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

You say who may approve what, and how many people it needs. Your factory asks,
people answer, and the item's gate opens once the answers are enough. When the
version changes, everybody is asked again.

**What you can rely on:** `swamp serve` checked that each person who counts
started the answer with a sign-in of their own. And honest mistakes are stopped:
an answer about another version, one person who counts twice, an author who
approves their own work, a run that was killed halfway.

**What it does not do:** stop a dishonest member of your team. Whoever may run
the item or its ledgers from a checkout they changed can write what they like
there, as with every gate of the kit. The ledger also trusts the extensions that
are installed. [Grants](#who-may-run-what) keep that circle small.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
and swamp 20261230.210914.0 or later. Its ledger is named `<item>-approval`. Put
the name you sign in with in place of `ann`:

```sh
swamp extension pull @swamp/factory/approval
swamp behavior create @swamp/factory/approval acme-42-approval
swamp behavior run acme-42-approval open --input 'settings:json={
  "people": {"ann": ["user:ann"], "sam": ["user:sam"]},
  "approvals": {"plan": {"owner": {"from": ["ann", "sam"]}}}}'

swamp behavior run acme-42 advance --input kind=plan --input digest=v1
plan=$(swamp data query --select attributes.subject \
  'modelName == "acme-42" && name == "subject-plan"')
swamp behavior run acme-42-approval ask --input "subject=$plan"
swamp behavior run acme-42 summary
```

The note on the item now says `waiting`, and who can answer. Answer through a
[`swamp serve` with sign-in](#who-can-answer), as yourself:

```sh
swamp behavior run acme-42-approval answer --server wss://swamp.example.com \
  --input "subject=$plan" --input approval=owner --input answer=approved
```

Without a server, see [signIn](#without-a-server).

## Settings

```yaml
people:
  ann: ["user:ann", "user:6af3a357572a4b7820677e54"]
  bob: ["user:bob"]
  sam: ["user:sam"]
approvals:
  plan:
    owner: { from: [ann, bob, sam], need: 2 }
    security: { from: [sam] }
author: item.createdBy.initiatedBy
refuseWhen: answer == "rejected" && reason == ""
```

| Setting      | Means                                                                                                                                                                                                      | Without it                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `people`     | Each person, with every principal they sign in as. Only `user:`, and each under one person.                                                                                                                | Refused                           |
| `approvals`  | For each kind of subject the approvals it needs. Each has `from`, who may give it, `need`, how many different people must, and `apps`, the [apps it takes answers through](#through-an-app-people-linked). | Refused. `need` is 1, and no apps |
| `author`     | CEL over `item` and `notes` that gives the author's principal. [Their approval does not count](#the-author).                                                                                               | Anybody in `from` counts          |
| `refuseWhen` | CEL over `actor`, `item`, `subject`, `approval`, `answer` and `reason`. An answer is refused when it is true, or fails.                                                                                    | No other rule                     |
| `signIn`     | `required`, or `not_checked` for a factory [without a server](#without-a-server).                                                                                                                          | `required`                        |

`actor` has `person`, their name in `people`, and `id`, `initiatedBy`,
`verified`, and `app`, which is empty for somebody who signed in themselves. In
`refuseWhen`, `item` has what the item keeps, without its state. `subject` has
`kind`, `id`, `digest` and `round`.

A vault reference in a setting
[is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).

**Run `open` before anything else.** Without it, the first run saves the
settings that it brings, whoever starts it.

**Write `people` in the workflow that opens the ledger,** and take no part of it
from an input or a webhook. Whoever sends that could name themselves.

## Methods

| Method    | Takes                                       | Does                                                                                        |
| --------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `open`    | `settings`                                  | Saves the settings. Other ones are refused later, with `already_open`.                      |
| `ask`     | `subject`                                   | Asks for the approvals of the item's current version. Asking again changes nothing.         |
| `answer`  | `subject`, `approval`, `answer`, [`reason`] | Says `approved` or `rejected`, as the person who started the run.                           |
| `summary` | `subject`                                   | Writes the note again, after something failed.                                              |
| `repin`   | `settings`                                  | Changes the settings, and judges every answer by the new ones.                              |
| `show`    | none                                        | Every version that was asked about, with each answer and who gave it. Saved as `view-main`. |

## Who can answer

An answer counts only if

- `swamp serve` with sign-in checked who started this very run, or that
  [an app the approval lists](#through-an-app-people-linked) did it for them,
- it is a person, so the principal is a `user:`, and
- no other behavior called `answer`.

So everything else is refused, and the message says what is missing: a run on
your own computer without `--server`, a service, a remote worker, a schedule, a
webhook, a swamp app, an agent through MCP, and a workflow that another one
called.

- **An answer is a run of its own,** and `answer` its first step. Never put it
  after a wait or a `manual_approval`: a run that goes on later uses the
  workflow as it is by then, so nobody can say what the person asked for.
- **The person names the version.** Give the workflow `subject` as a required
  input, and never have it look the version up. It could approve one that nobody
  has seen. The note and `show` have the subject to copy.
- **An agent that uses your token is you.** Give agents tokens of their own, for
  a principal that is not in `people`.
- **An admin can make a token for anybody.** Each answer keeps how its token was
  issued as `client`, and the note lists them as `clients`: `direct:cli` and
  `direct:dashboard` are a person who signed in, and `direct:token` is a token
  that somebody made. `direct:` alone is one from before swamp kept this.

### Through an app people linked

People can answer from Slack, Discord or anything else through an app that
[acts for them](https://swamp-club.com/manual/explanation/linking-an-app-to-swamp-serve)
on `swamp serve`, which you write or already have.
[Slackwater](https://github.com/swamp-club/slackwater) is an example of how to
link people and run workflows as them; it knows nothing of approvals. Each
person links the app once. Then list it in the approval, by its integration's
id:

```yaml
owner: { from: [ann, bob, sam], need: 2, apps: { chat: 1 } }
```

The number is how many people can count through that app. One app answers for
everybody who linked it, so whoever controls it could approve for all of them.
Here at least one of the two has to sign in directly.

- **An approval without `apps` takes no answer from any app,** also no
  rejection. An app takes a run of its own too, and every other rule holds.
- **When the app has no room left,** the next person is told to sign in. Whoever
  answered through the app and then signs in as well gives their place back.
- **One rejection through a listed app rejects it.** The number does not hold
  rejections back.
- **The app can approve alone** where its number is as high as `need`, so also
  with a `need` of 1. Two apps with 1 each can do that together, and an app that
  two approvals list can give both.
- **An app cannot change this.** `open` and `repin` refuse it. While an approval
  names an app, `repin` has to be a run of its own by a person who signed in,
  and not one by a schedule or on a computer without `--server`.

Before you list an app:

- **Give it only the workflow that answers.** Every workflow that the app may
  run and that runs `answer` can answer. One that runs `open` for a new item
  could give that item its settings, and the ledger cannot tell when that is a
  workflow that another one called.
- **Register the app with `--require-email-match`,** so that nobody links
  another person's account by mistake.
- **Update swamp on every serve** to 20261231.121002.0 or later. An older one
  refuses the app's answers, and does not protect the records of who linked
  what. With `apps`, whoever can write those can answer for somebody else.
- **The app says what people see.** It could show one version and send the
  answer for another. The ledger only makes sure that it is the newest one, so
  list an app that you trust with that.
- **An AI tool that is registered as an ordinary app counts like any app.** One
  that signs in over MCP never counts.

#### What the app does

This works for any app. Signing in with `--server` stays the way that always
works, so tell people how to do that too.

1. **The factory posts the question,** as in
   [output-http's Slack settings](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#slack-to-ask-for-an-approval).
   The message has the approval and the exact subject.
2. **A click only opens a confirmation,** which nobody else sees. The app then
   reads two records of `<item>-approval` from serve, as the person who clicked.
3. **It compares.** The last entry of `kinds.<kind>` in `requests-main` is the
   version that counts. When its `subject` is not the message's, or the approval
   is not in `settings.approvals.<kind>` of `settings-main`, or it cannot read
   them, the app says so and stops. It does not go on with the newer version.
4. **It shows what serve said:** the subject and the approval. It shows nothing
   out of the message as true, also no title and no link.
5. **The person approves or rejects.** The app runs the workflow that answers as
   them, here `acme-answer`, with the subject that it showed.
6. **It says "recorded" only when that run succeeded.** Otherwise it shows that
   person the reason.

For this the app needs to read the ledger. Its own limit can only end in a
wildcard, so it is wide, and what each person may read makes it narrow:

```sh
swamp access integration register chat --name Chat \
  --require-email-match \
  --ceiling run,read=workflow:acme-answer --ceiling 'read=data:acme-*'
swamp access grant create --subject user:ann --allow run,read \
  --on workflow:acme-answer
swamp access grant create --subject user:ann --allow read \
  --on 'data:acme-*' --when 'name.endsWith("-approval")'
```

`requests-main` also keeps what was asked about an earlier item of the same
name, until the new one is asked about. The app cannot tell, and need not: the
ledger refuses an answer to it.

With these it reads the approval ledgers and neither the items nor their other
ledgers. If somebody may read more of `data:acme-*`, so may the app for them.

#### When you no longer trust the app

An answer keeps its `app` and the `link` it came by. Ending a link stops new
answers, and takes none back: `repin` without the app does that, and keeps the
rejections. So an item that the app rejected needs a new version. Do that too
before you go back to an older version of this ledger.

### Without a server

Nobody checks who sits at a computer, so approvals do not work there unless you
choose `signIn: not_checked`. Then the user of the computer counts, as in
`user:sam` for a login `sam`, or for the name signed in to swamp-club. The note
then says `unchecked: true`. The gate below stays shut for those, so leave out
its last line if you mean it. It takes no `apps`. Set `uncheckedApprovals` for
[`assertProcessConformance`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#know-the-rules).

## What counts

- **An approval is given** when `need` different people approved. One person
  with several principals is one.
- **One rejection rejects it,** and with it the whole kind. Nobody can approve
  after they rejected. They can reject after they approved, until it is decided.
- **Approved or rejected is final** for that version. To ask again, make a new
  one: `advance` with a new digest, or with `newRound=true`.
- **An approval that no server checked is final only for others like it.** An
  answer that serve did check is still taken, also a rejection. So with
  `not_checked` an item may have gone on when somebody rejects it. A rejection
  is final, checked or not.
- **The same answer again changes nothing** and succeeds, so a run that failed
  can be started once more.
- **An item made again under the same name** starts without answers. So when
  swamp cannot tell which item has the name, as in a checkout that does not know
  it, everything but `open` is refused.
- **`repin` judges everything again.** The approval of somebody who is no longer
  in `from` stops counting. A rejection stays, whoever gave it. A kind that was
  asked about cannot be left out.

### The author

`author` is worked out when `ask` runs, and `show` has it. That person cannot
approve, whichever principal they use, but can reject.

- When the rule gives no principal, or fails, `ask` is refused and nothing can
  be approved. So it is when too few others are left to approve, and `repin`
  refuses settings that would leave too few.
- **List everybody who writes in `people`,** also those who approve nothing. An
  author `user:` that is in nobody's list is refused, since it could be an
  approver under another principal.
- When you change the rule, everything waits until `ask` ran again. The answers
  stay.
- `item.createdBy.initiatedBy` is who opened the item. When a webhook or a
  schedule did, that is a service: then it keeps nobody from approving.

## What gates read

The note is `note-approval-<kind>`, and its `summary` has:

| Field        | Means                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------- |
| `state`      | `waiting`, `approved` or `rejected`, for the whole kind.                                                |
| `approvals`  | By name: its `state`, what it needs (`need`), `approvedBy`, and who can still answer (`canAnswer`).     |
| `subject`    | The version it is about.                                                                                |
| `rejectedBy` | Who rejected it, with their `reason`.                                                                   |
| `author`     | The author's `principal`, and `person` when they are in `people`. `authorRule` is false without a rule. |
| `unchecked`  | Whether it was decided by answers that no server checked.                                               |
| `clients`    | How the tokens behind the approvals were issued. An app's is `integration:` and its id.                 |
| `viaApps`    | How many of those came through each app, by its id. Like `clients`, it is empty while it waits.         |
| `why`        | What to do when it waits for something else than an answer.                                             |

`judgedAt` is when the oldest approval was given that counts, or when it was
rejected.

Your gate needs all of this, where `A` is `self.data["note-approval-plan"]`:

```
A != null && A.attributes.current && "summary" in A.attributes &&
A.attributes.summary.state == "approved" && !A.attributes.summary.unchecked
```

## In your process

[The factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory)
has a whole process with these gates. The state `approving` only waits:

- **The stage before it asks, and then moves the item.** So a run that is killed
  in between leaves the item where its timer finds it.
- **The version cannot change there.** `advance` does not run in `approving`, so
  the item never waits for an answer that no longer counts. `acme_replan` takes
  it back first.
- **It has no timer.** An item may wait long without being stuck. If somebody
  should hear of it, have your own schedule look for items in this state.

The end of the stage `acme-planning`, after its checks. People are only worth
asking about a plan that passed them, so look at
[verify's result](https://github.com/swamp-club/swamp-extensions/blob/main/factory/workflows/README.md#how-it-ended)
first. `acme_planned` refuses the others in any case:

```yaml
- name: ask
  dependsOn:
    - { step: verify, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-planning', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}-approval
    methodName: ask
    inputs: { subject: "${{ steps.look.outputs.subjects.plan }}" }
# Only if an output asks people, for example in a chat. Else `move` follows `ask`.
- name: tell
  dependsOn:
    - { step: ask, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-planning', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: workflow
    workflowIdOrName: outputs
    inputs: { item: "${{ inputs.item }}" }
- name: move
  dependsOn:
    - { step: tell, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-planning', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}
    methodName: acme_planned
```

`tell` runs the
[workflow that shows what an item should](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#the-workflows).
It comes before `move` because a new question is a new version of the message,
and the item takes none in `approving`. A chat that is down holds nothing up:
the question is sent later, by the workflow `outputs-again` from the same place.
Install that one too. Without it, a question that did not arrive at once is not
sent while the item waits.

Somebody can answer between `tell` and `move`:

- **An approval counts.** The stage of `approving` finds it and moves the item
  on. The run of `outputs` that starts there may fail, since the message would
  change and the item refuses that. The next one, when the item has moved on,
  shows the answer.
- **A rejection stops the item.** `acme_planned` is refused, so the stage fails
  and the item goes to `needs_attention`, where a person looks.

People answer with this workflow. It moves the item when that decided it:

```yaml
# workflow: acme-answer
inputs:
  properties:
    item: { type: string }
    # The version you looked at, from the item's note.
    subject: { type: string }
    approval: { type: string }
    answer: { type: string, enum: [approved, rejected] }
    reason: { type: string, default: "" }
  required: [item, subject, approval, answer]
jobs:
  - name: answer
    steps:
      # First, and only here: it counts for the person who starts this run.
      - name: answer
        task:
          type: behavior
          behavior: ${{ inputs.item }}-approval
          methodName: answer
          inputs:
            subject: ${{ inputs.subject }}
            approval: ${{ inputs.approval }}
            answer: ${{ inputs.answer }}
            reason: ${{ inputs.reason }}
      - name: look
        dependsOn:
          - { step: answer, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      - name: approve
        dependsOn:
          - { step: look, condition: { type: succeeded } }
        guard: >-
          ${{ steps.look.outputs.notes['note-approval-plan'] == null || steps.look.outputs.notes['note-approval-plan'].state != 'approved' || data.lifecycleState(inputs.item) != 'approving' }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: acme_approve
      - name: reject
        dependsOn:
          - { step: look, condition: { type: succeeded } }
        guard: >-
          ${{ steps.look.outputs.notes['note-approval-plan'] == null || steps.look.outputs.notes['note-approval-plan'].state != 'rejected' || data.lifecycleState(inputs.item) != 'approving' }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: acme_reject
```

```sh
swamp workflow run acme-answer --server wss://swamp.example.com \
  --input item=acme-42 --input 'subject=plan:acme-42@v1#1' \
  --input approval=owner --input answer=approved
```

And the stage of `approving` itself, for an answer whose run was killed before
it moved the item, or that came before the item was there. It only looks, so it
gives its claim back uncounted:

```yaml
# workflow: acme-approving
trigger: { signal: { key: stage, scope: item } }
inputs:
  properties:
    item: { type: string }
    id: { type: string, default: "" }
  required: [item]
jobs:
  - name: stage
    steps:
      - name: claim
        labels: {}
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/lease"
          behaviorName: lease-${{ inputs.item }}-stage-approving
          methodName: claim
          inputs:
            item: ${{ inputs.item }}
            id: ${{ inputs.id }}
            state: approving
            minutes: 10
      - name: find
        dependsOn:
          - { step: claim, condition: { type: succeeded } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      # Writes nothing unless the note was left unfinished.
      - name: ask
        dependsOn:
          - { step: find, condition: { type: succeeded } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-approval
          methodName: ask
          inputs: { subject: "${{ steps.find.outputs.subjects.plan }}" }
      - name: look
        dependsOn:
          - { step: ask, condition: { type: succeeded } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      - name: approve
        dependsOn:
          - { step: look, condition: { type: succeeded } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps.claim.outputs.turn}).mayWork || steps.look.outputs.notes['note-approval-plan'] == null || steps.look.outputs.notes['note-approval-plan'].state != 'approved' }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: acme_approve
      - name: reject
        dependsOn:
          - { step: look, condition: { type: succeeded } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps.claim.outputs.turn}).mayWork || steps.look.outputs.notes['note-approval-plan'] == null || steps.look.outputs.notes['note-approval-plan'].state != 'rejected' }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: acme_reject
      - name: end
        labels: {}
        dependsOn:
          - { step: approve, condition: { type: always } }
          - { step: reject, condition: { type: always } }
        guard: >-
          ${{ !model.method('lease-' + inputs.item + '-stage-approving', 'keep', {'turn': steps[?'claim'].outputs.turn.orValue(0)}).mine }}
        task:
          type: behavior
          behavior: lease-${{ inputs.item }}-stage-approving
          methodName: release
          inputs:
            subject: ${{ steps.claim.outputs.subject }}
            turn: ${{ steps.claim.outputs.turn }}
            counts: false
```

## When something goes wrong

| What happened                                        | What to do                                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| The answer's run failed or was killed                | Start it again with the same answer, as a new run. What was saved is not saved twice.       |
| Approved, but the item still waits                   | The same: it moves the item. Without a server `heal` does it, too.                          |
| Approved, but `acme_approve` is refused              | A check found something since, or its run could not say. `acme_replan`, then a new version. |
| The answer's run says that `acme_approve` cannot run | Another answer came at the same moment and moved the item. Nothing.                         |
| The plan must change while people are asked          | `acme_replan`, then the planning stage makes and asks about a new version.                  |
| `subject_not_current`                                | Somebody made a newer version. Look at that one.                                            |
| The rejection came too late                          | It is approved already. Stop the item in the state it is in.                                |
| Nobody answers                                       | It waits for ever. An approval that runs out by itself is planned.                          |

## Who may run what

Give approvers `run` on the workflow, and not on the item or its ledgers:

```sh
swamp access grant create --subject user:sam --allow run --on workflow:acme-answer
```

By default a workflow's own steps are not checked again. Keep `open` and `repin`
for the factory's owner: they decide who may approve.

To let only admins write the ledger directly, start serve with
`--restricted-model-types @swamp/factory/approval`. Approvers still answer
through the saved workflow. It cannot be combined with
`--steps-require-explicit-grant`, the ledger's steps must run on the server and
not on a remote worker, and it does not protect the item.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
