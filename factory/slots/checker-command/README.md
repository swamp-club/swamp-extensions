# @swamp/factory/checker-command

Checks a commit, a plan or anything else by running a command: your tests, a
linter, a scanner. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the checker slot (`checker@1`).

The result goes to the item's findings and evidence ledgers, and your process
gates on it. Swap it for another checker and neither the ledgers nor the gate
changes.

## Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
This opens an item of its own, `acme-45`, and the two ledgers a checker writes
to. It makes a repository with one commit, has the item point at it, and runs a
command on the commit. `git log` stands in for your own tests:

```sh
swamp extension pull @swamp/factory/checker-command
git init -q work/acme-45
git -C work/acme-45 -c user.name=sam -c user.email=sam@example.com \
  commit -q --allow-empty -m "Fix the login page"
sha=$(git -C work/acme-45 rev-parse HEAD)
swamp behavior create @swamp/factory/item acme-45
swamp behavior run acme-45 open --input title="Fix the login page"
swamp behavior run acme-45 advance --input kind=commit --input digest=$sha

swamp behavior create @swamp/factory/findings acme-45-findings
swamp behavior run acme-45-findings open --input 'settings:json={
  "requiredVerifiers": {"commit": [{"name": "tests",
    "type": "@swamp/factory/checker-command", "checker": "tests"}]}}'
swamp behavior create @swamp/factory/evidence acme-45-evidence
swamp behavior run acme-45-evidence open \
  --input 'settings:json={"requiredEvidence":{"commit":[]}}'

swamp behavior create @swamp/factory/checker-command acme-45-tests \
  --global-arg verifier=tests \
  --global-arg 'command:json=["git","log","--oneline"]' \
  --global-arg workingDir=work/acme-45
swamp behavior run acme-45-tests open
swamp behavior run acme-45-tests check --input subject=commit:acme-45@$sha#1
```

The note `note-findings-commit` on the item now says that `tests` passed.

It needs `@swamp/factory/findings` 2026.12.23.1 and `@swamp/factory/evidence`
2026.12.23.2, or later. An older one refuses what it records, and the gate stays
shut. To ask for a checker by name they need 2026.12.23.2 and 2026.12.23.3.

In the findings ledger's settings, ask for this checker by name as well as type,
as above. Otherwise any checker of the type counts, also one somebody made a
minute ago.

Name every kind of subject you check in both ledgers' settings, with an empty
list, such as `plan: []`, when nothing is required of it. A ledger refuses an
answer about a kind it leaves out, and the check then ends as an error.

## Settings

| Setting         | Means                                                                                                               | Without it                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `verifier`      | The name your ledgers' settings know it by.                                                                         | Refused                       |
| `command`       | The program and its arguments, as a list. There is no shell; use `["sh", "-c", "..."]` if you need it.              | Refused                       |
| `workingDir`    | Where to run it. On a remote worker it must be an absolute path.                                                    | The swamp repository          |
| `timeout`       | Seconds.                                                                                                            | `600`                         |
| `passCodes`     | Exit codes that pass.                                                                                               | `[0]`                         |
| `skipCodes`     | Exit codes that mean there was nothing to check. A required checker that skips counts as missing.                   | None                          |
| `severity`      | For a finding whose severity the output does not give.                                                              | `high`                        |
| `pattern`       | A regular expression that finds a problem in a line of output.                                                      | See below                     |
| `severityMap`   | Your severity for each one the command prints: `{ warning: low }`.                                                  | `severity` for all            |
| `severities`    | Your findings ledger's scale, worst first.                                                                          | `critical, high, medium, low` |
| `env`           | Names of environment variables to pass on. One that is not set, or empty, is an error.                              | None                          |
| `bind`          | `git` makes sure the working directory is at the subject's digest. Always so for a commit.                          | `none`                        |
| `expectedFiles` | By kind, the file that must be the item's current version of it, such as `plan: ../../plans/acme-45.md`. See below. | No file is compared           |

### Files nobody may have changed

A check that compares the work with a plan is worth nothing if the worker can
edit the plan. Name the plan in `expectedFiles`, relative to `workingDir`:

```yaml
expectedFiles: { plan: ../../plans/acme-45.md }
```

Before its work and after it, the checker asks the item for its current `plan`
and compares that version's digest with the file's SHA-256. When they differ, or
the file or the version is not there, the check ends as an error, leaves no
evidence and your gate stays shut. It works for any kind whose digest is
`sha256:` and the SHA-256 of the file, as with the
[plan ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/plan/README.md#have-it-reviewed).
Check only when the worker has stopped, since a file that is changed and put
back during the check goes unseen. The setting does not hand the file to your
command. Name it there too.

## Methods

Every argument is required.

| Method  | Arguments  | What it does                                                                                                                            |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `open`  | none       | Saves the settings it was created with, and checks nothing. Safe to run again with the same ones.                                       |
| `check` | `subject`  | Runs the command for a subject and records the answer. `subject` is `<kind>:<item>@<digest>#<round>`, as the item's `summary` gives it. |
| `repin` | `settings` | Changes the settings, with all of the new ones. What was checked before stays, until it is checked again.                               |

## Its settings stay put

`open` saves the settings, and `check` uses only the saved ones. Someone who
runs it by its type with other settings changes nothing. If nobody opened it,
the first `check` saves them, so open it before anything else can run it.

- **`already_open`** means it has other settings than yours. Never carry on from
  there: let the stage fail, and have a person find out who set them. If it says
  "after a repin", somebody changed them since they were first saved.
- **`repin`** is the only way to change them, with all of the new `settings`. A
  stage that still opens it with the old ones then stops, so
  [change the stage too](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#after-a-repin).
  Editing the behavior's file does nothing once they are saved. Each run record
  names the settings version, under `details`.
- **`workingDir` is one of them.** Use one path per item, and let every attempt
  work there. With a new path for each attempt, a stage's `open` is refused.
- **Secrets:** a vault reference in a setting
  [is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).
  Name the variable that holds the secret in `env`, and let the command read it.
  A variable that is not set where the check runs, or is empty, makes the check
  an error. Before 2026.12.24.3 it was left out, so look through `env` when you
  update. Keep one that may be missing out of `env`, and have the command use a
  default of its own. Swamp masks secrets from a vault in the output it saves,
  but not one from a variable, so do not let the command print it.

### On a remote worker

A step that runs on a `swamp worker` has no swamp repository, only an empty
folder. So `workingDir` must be an absolute path on the worker's machine.
Without one the check ends as an error, before the command starts.

Before version 2026.12.24.1 the command ran in that empty folder, and could pass
because there was nothing to find. Those answers stay on the ledgers: **run such
checks again after you update.**

A file in `expectedFiles` must be on the worker's machine too. The plan ledger
writes its `file` where the repository is, so bring a copy along. See
[what works on a remote worker](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).

### Who may run it

With sign-in on under `swamp serve`, give whoever only asks a grant for `check`
alone, and keep `open` and `repin` for the factory's owner:

```sh
swamp access grant create --subject user:sam --allow run \
  --on behavior:acme-45-tests --methods check
```

That one line covers the whole `check`, also what it calls. Because it names the
behavior and not its type, it does not let them run the checker by its type
either.

- **They work through `--server`.** Without a deny, someone using the repository
  locally has no such limit. A deny with `--methods` blocks that person's local
  runs of every method of the behavior, and an allow with `--methods` does not
  give them back.
- **With `--steps-require-explicit-grant`** on the server, they also need `run`
  for `record` on `acme-45-findings` and `acme-45-evidence`, and for `note` on
  `acme-45`. Someone who can `record` can also make claims there, so keep `type`
  and `checker` in the ledgers' settings. With `expectedFiles` they need `run`
  for `summary` on `acme-45` as well.

## What counts as what

- **A passing exit code** is a pass. Lines that match the pattern are kept as
  findings, and your ledger decides whether they block.
- **Any other exit code** is a fail. With a `pattern`, each matching line is a
  finding. Without one there is a single finding with the end of the output.
- **An error, never a pass:** no such command, a timeout, a command that was
  killed, or a failing exit code when no line matches the pattern.

The pattern has a group named `message` and, if the output has them, `file`,
`line`, `severity` and `rule`:

```yaml
pattern: '^(?<file>[^:]+):(?<line>\d+): (?<severity>\w+) (?<message>.*) \[(?<rule>[^\]]+)\]$'
```

A finding keeps its identity between runs by its rule and file, so include
`rule` when the linter prints one. At most 200 findings are kept, worst first by
`severities`.

## Which version it checked

For a commit, the subject's digest must be the full commit id. Before and after
the command, the working directory must be at that commit with no tracked file
changed, or the result is an error. Files git does not track can still affect a
result; the record counts them.

Its own git commands read the machine's and the user's git settings. Of the
workspace's they read only a few plain ones, such as how lines end. A change in
a submodule that is checked out counts as a change. Files kept with Git LFS need
`git lfs install` for the user. With `git lfs install --local` alone, or with
LFS only under an `includeIf` in the user's git settings, the result is an error
such as "The working directory has 1 changed file(s), so it is not <commit>".

To look at a commit it needs a folder in the user's cache. Where there is none,
for example in a container without `HOME`, set `XDG_CACHE_HOME` to a folder that
only this user can write to and that is not in a temporary folder.

A command that runs git itself does read the workspace's settings, and it has no
sandbox. Where it runs code that an agent wrote, run it in a container or as
another user.

If each item has its own worktree, give each item its own checker.

## Know before you use it

- **A pass proves your command ran** only when the ledgers ask for this checker
  by name and you opened it first. With a type alone, it proves the type.
- **Output can hold secrets.** The end of it is stored in the finding and shown
  to whoever can read the item's ledgers. Keep secrets out of what the command
  prints.
- The command gets only `PATH`, `HOME`, `TMPDIR`, `LANG` and what `env` names.
  Swamp's own variables are never passed on.
- A timeout kills the command, but not programs it started itself.
- One checker runs one check at a time. Make one per item if they should not
  wait for each other.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
