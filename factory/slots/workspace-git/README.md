# @swamp/factory/workspace-git

Makes an item's own clone of your repository on whatever machine works on it,
and brings the commit from there to a branch at your remote. It is one of the
parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the **workspace** slot (`workspace@1`).

- **The work outlives the machine.** `save` puts the commit into swamp. If the
  machine is gone after that, the next run goes on from there on another one.
- **The machine with the agent needs no right to push.** `push` works from what
  was saved, on any machine, and only when your rule allows it.
- **Nothing is ever lost to it.** It never resets a workspace, never forces a
  push, and never removes a workspace with something in it that was not saved.
- **Every step can be killed and run again.**

## Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
and a repository of yours that git on this machine can push to. Put its address
in place of the one below, and its main branch if that is not `main`. The last
command pushes a branch `acme-48` to it.

The workspace belongs to an item with a plan, an evidence ledger and a lease,
which names its folder:

```sh
swamp extension pull @swamp/factory/workspace-git
swamp behavior create @swamp/factory/item acme-48 \
  --global-arg 'leases:json=["lease-acme-48"]'
swamp behavior run acme-48 open --input title="Say hello"
swamp behavior create @swamp/factory/evidence acme-48-evidence
swamp behavior run acme-48-evidence open \
  --input 'settings:json={"requiredEvidence":{"plan":[],"commit":["delivered"]}}'
swamp behavior create @swamp/factory/plan acme-48-plan
swamp behavior run acme-48-plan open --input 'settings:json={"requiredSteps":[]}'
swamp behavior run acme-48-plan write --input body="Add hello.txt." \
  --input 'steps:json=[{"id":"hello","text":"Write hello.txt"}]'
plan=$(swamp data query --select attributes.subject \
  'modelName == "acme-48" && name == "subject-plan"')
swamp behavior create @swamp/factory/lease lease-acme-48
swamp behavior run lease-acme-48 open \
  --input 'settings:json={"workspace":{"path":"work/acme-48"}}'
swamp behavior run lease-acme-48 acquire --input "subject=$plan"

swamp behavior create @swamp/factory/workspace-git acme-48-workspace \
  --global-arg lease=lease-acme-48 \
  --global-arg remote=git@example.com:acme/shop.git \
  --global-arg base=main \
  --global-arg pushWhen=true
swamp behavior run acme-48-workspace prepare --input "subject=$plan"
```

`work/acme-48` is now a clone, on its own branch `acme-48`. Here you do the work
yourself. In a factory a
[worker](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/worker-agent/README.md)
does it:

```sh
echo hello > work/acme-48/hello.txt
git -C work/acme-48 add hello.txt
git -C work/acme-48 commit -m "Say hello"
swamp behavior run acme-48 advance --input kind=commit \
  --input "digest=$(git -C work/acme-48 rev-parse HEAD)"

swamp behavior run acme-48-workspace save --input "subject=$plan"
commit=$(swamp data query --select attributes.subject \
  'modelName == "acme-48" && name == "subject-commit"')
swamp behavior run acme-48-workspace push --input "subject=$commit"
```

The commit is on the branch `acme-48` at your remote, and the note on the item
says that no evidence is missing for it. `pushWhen=true` allows every push, so
put your own rule in it.

It is named `<item>-workspace`, or anything else that starts with `<item>-`.

## Settings

| Setting    | Means                                                                                                                                                      | Without it           |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `lease`    | The lease that names the folder, in its `workspace.path`: `lease-acme-42`.                                                                                 | **Refused**          |
| `remote`   | The repository: an `https` or `ssh` address, `git@host:path`, or the full path of a folder. One with a password or a token in it is refused.               | **Refused**          |
| `base`     | The branch that the work starts from.                                                                                                                      | **Refused**          |
| `branch`   | The item's own branch. It cannot be `base`.                                                                                                                | The name of the item |
| `pushWhen` | CEL over `subject`, `item` (`title`, `fields`) and `notes`, by ledger. The commit is pushed only when it is true. One that cannot be read counts as false. | **Refused**          |

They are saved in the clear at the first use. After that only `repin` changes
them, and `remote`, `base` and `branch` stay as they are once a workspace was
made.

**`pushWhen` decides what your forge gets to see.** A pushed branch can start
its CI, which may have secrets, on code that an agent wrote. Ask for clean
checks at least, as [below](#in-your-process), and keep CI's own files out of
the worker's `scope`.

### Signing in

Git signs in as it does on the machine that runs the step: with an SSH key, or
the credential helper in that user's git settings. It never waits for somebody
to type a password. No setting takes a credential, and none is saved.

| Step              | Reaches the remote        | Needs             |
| ----------------- | ------------------------- | ----------------- |
| `prepare`         | when it makes a workspace | the right to read |
| `push`            | always                    | the right to push |
| `save` and `tidy` | never                     | nothing           |

**Where an agent works, give the machine a key that can only read,** such as a
read-only deploy key. An agent runs as the same user and can read that key.

## Methods

Arguments in brackets are optional.

| Method    | Arguments              | What it does                                                                                                                                                      |
| --------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`    | none                   | Saves the settings it was created with, and makes nothing. Safe to run again with the same ones.                                                                  |
| `prepare` | `subject`, [`abandon`] | Makes the workspace on this machine: at the base, or as it was last saved. One that is there stays exactly as it is. `subject` is the plan the lease is held for. |
| `save`    | `subject`              | Puts the branch, and what a worker keeps under `refs/factory/`, into swamp. `subject` is the plan.                                                                |
| `push`    | `subject`              | Puts the item's current commit, once it is saved, on its branch at the remote, and records evidence of kind `delivered`. `subject` is the commit.                 |
| `tidy`    | [`abandon`]            | Removes the workspace. Refused while the lease is held, or when something in it was not saved.                                                                    |
| `repin`   | `settings`             | Changes the settings, with all of the new ones.                                                                                                                   |

`abandon` is for a person: see
[when a machine is gone](#when-a-machine-is-gone).

- **The base is read once,** when the first workspace is made. Later workspaces
  of the item start from the same commit, wherever the branch is by then.
- **A save takes at most 100 MB,** counting only what the remote does not have.
  A larger one is refused with its size, and stays in the workspace. Nothing is
  ever cut. A new save never replaces the file in use before it is done itself,
  so a save that is cut off costs nothing that was saved.
- **Only commits are saved.** Files that are in none stop `tidy`, and stop a new
  workspace on another machine. Files that a `.gitignore` names count for
  neither, and `tidy` removes them with the rest. Files that only
  `.git/info/exclude` names do count.

## In your process

[The worker's stage](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/worker-agent/README.md#in-your-process)
has these steps in it: `prepare` after the lease is acquired, `save` after the
work and again after the checks and their repairs, and only then the release.

Delivery is a stage of its own, for when the checks are clean, or somebody
approved:

```yaml
inputs:
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: deliver
    steps:
      - name: look
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}
          methodName: summary
      - name: push
        dependsOn:
          - { step: look, condition: { type: succeeded } }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-workspace
          methodName: push
          inputs:
            subject: ${{ steps.look.outputs.subjects.commit }}
```

- **Let `done` wait for it.** Have the evidence ledger demand that this behavior
  pushed the commit, and the gate that no evidence is missing. An older push
  does not count for a newer commit:

  ```yaml
  requiredEvidence:
    plan: []
    commit:
      - { kind: work, type: "@swamp/factory/worker-agent", checker: worker }
      - kind: delivered
        type: "@swamp/factory/workspace-git"
        checker: workspace
  ```

- **`pushWhen` cannot ask that no evidence is missing,** since `delivered` is
  missing until it has pushed. Go by the findings, and ask for all three:

  ```yaml
  pushWhen: >-
    notes.findings.blocking == 0 && notes.findings.missingVerifiers == 0
    && notes.findings.errored == 0
  ```

  A check that could not run counts only in `errored`. To go by one check while
  a later one is still open, name it:
  `notes.findings.blocking == 0 && notes.findings.verifiers["tests"] == "pass"`.

  When a required check is missing or could not run, `push` also refuses by
  itself if the rule reads the findings without asking for that, and says what
  to add. The refusal reads the rule's text, so it can miss a gap: name each
  check as `pass`, or ask for all three counts.
- **When the item is done or rejected,** run `tidy` on the worker first, and
  then on this, where the workspace is.

### A pull request

It is an object outside that must exist once and follow the item, so it is an
[output](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/output-http/README.md#a-pull-request)
and not a step of this. It has settings to copy for GitHub and Forgejo, and
waits for `delivered`.

## On another machine

Give `prepare`, `work`, both saves and `verify` the same
[label](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker)
and `writes: true`, and the job `affinity: true`, so that all of them run on one
machine. The
[worker's README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/worker-agent/README.md#on-another-machine)
shows it. Leave `push` without a label: it then runs at the server, from what
was saved.

The next run may get another machine. `prepare` makes the workspace there from
the last save when it is certain that nothing else is on the first machine: that
the lease was released after that save, that every file was in a commit, and
that the item's commit is in it. That is why a stage releases only once `save`
succeeded. Repairs and the count of attempts go on as if nothing had happened.

### When a machine is gone

Otherwise `prepare` is refused, since a commit that was paid for may be on the
other machine:

> The workspace is "/srv/work/acme-42" on "builder-1", not here, and it may hold
> work that was not saved. Run this there. If that machine is gone, a person can
> give it up with abandon=1f0c…

A run that was cut off keeps the lease until its `term` is over, unless your
[`breakWhen`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#settings)
lets somebody break it. Once it is free, a person who knows that the machine is
gone acquires it and runs `prepare` with that id. The work goes on from the last
save, and what came after it is lost.

**If the lost part was the item's commit,** the worker does not make it again by
itself, since you paid for it once: it asks for another plan. `write` the plan
again, and the next run carries it out in the new workspace.

The id is another one for each workspace, so no workflow can do this by habit.
`tidy` takes it too, when nothing is to go on.

## Limits

- **On an S3 or GCS datastore, run it through `swamp serve`,** as every long
  method.
- **The base does not move.** When the item takes long, its branch can conflict
  with the base, and the pull request shows that. Nothing here rebases: that
  would make a commit which no check has seen.
- **It does not push again what somebody removed.** If the branch is gone at the
  remote, perhaps because it was merged, `push` is refused.
- **Without submodules and files kept outside git,** such as with LFS. A
  submodule that somebody filled counts as something that is not saved.
- **It never reads the workspace's own git settings.** Git works there with
  settings of this extension, and runs no hook and no filter. What those
  settings or files in `.git` hide, such as `info/exclude`, counts as not saved.
- **It needs a folder that only its user can write to,** for git to work in:
  `swamp-factory` in that user's cache folder. Without one it refuses and names
  `HOME` and `XDG_CACHE_HOME`.
- **`push` fetches the base with its history,** so it takes longer in a large
  repository.
- **It reads every file to see what changed,** and not only the files' times, so
  this takes longer in a very large repository.
- **An older workspace can stay on another machine.** When the work moved on,
  `tidy` removes the last one only. A machine that gets the item back replaces
  its own.
- **For another version control system, write another filler.** The contract is
  `assertWorkspaceConformance` (`workspace@1`) in
  [`factory/_shared/testing/`](https://github.com/swamp-club/swamp-extensions/tree/main/factory/_shared/testing).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- [`@swamp/git`](https://github.com/swamp-club/swamp-extensions/blob/main/git/README.md)
  clones, commits and pushes without a factory. It knows no item, lease or
  evidence.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
