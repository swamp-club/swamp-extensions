# @swamp/factory/checker-command

Checks a commit, a plan or anything else by running a command: your tests, a
linter, a scanner. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the checker slot (`checker@1`).

The result goes to the item's findings and evidence ledgers, and your process
gates on it. Swap it for another checker and neither the ledgers nor the gate
changes.

## Start

With an item `acme-42` and its two ledgers open:

```sh
swamp extension pull @swamp/factory/checker-command
swamp behavior create @swamp/factory/checker-command acme-42-tests \
  --global-arg verifier=tests \
  --global-arg 'command:json=["deno","test"]' \
  --global-arg workingDir=/work/acme-42
swamp behavior run acme-42-tests check --input subject=commit:acme-42@<sha>#1
```

It needs `@swamp/factory/findings` 2026.12.23.1 and `@swamp/factory/evidence`
2026.12.23.2, or later. An older one refuses what it records, and the gate stays
shut.

Name every kind of subject you check in the evidence ledger's
`requiredEvidence`, with an empty list, such as `plan: []`, if you want no proof
of its checks. A kind it leaves out always counts as missing.

## Settings

| Setting       | Means                                                                                                  | Without it                    |
| ------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------- |
| `verifier`    | The name your ledgers' settings know it by.                                                            | Refused                       |
| `command`     | The program and its arguments, as a list. There is no shell; use `["sh", "-c", "..."]` if you need it. | Refused                       |
| `workingDir`  | Where to run it.                                                                                       | The swamp repository          |
| `timeout`     | Seconds.                                                                                               | `600`                         |
| `passCodes`   | Exit codes that pass.                                                                                  | `[0]`                         |
| `skipCodes`   | Exit codes that mean there was nothing to check. A required checker that skips counts as missing.      | None                          |
| `severity`    | For a finding whose severity the output does not give.                                                 | `high`                        |
| `pattern`     | A regular expression that finds a problem in a line of output.                                         | See below                     |
| `severityMap` | Your severity for each one the command prints: `{ warning: low }`.                                     | `severity` for all            |
| `severities`  | Your findings ledger's scale, worst first.                                                             | `critical, high, medium, low` |
| `env`         | Names of environment variables to pass on.                                                             | None                          |
| `bind`        | `git` makes sure the working directory is at the subject's digest. Always so for a commit.             | `none`                        |

## Methods

| Method  | What it does                                                                         |
| ------- | ------------------------------------------------------------------------------------ |
| `open`  | Checks nothing and saves nothing. It lets a workflow create the checker by its type. |
| `check` | Runs the command for a `subject` and records the answer.                             |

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

`workingDir` belongs to the checker, so if each item has its own worktree, give
each item its own checker.

## Know before you use it

- **A pass proves which type of checker ran, not which command.** Whoever can
  run behaviors can run this one by its type with other settings. Limit who can,
  as the factory README describes.
- **Output can hold secrets.** The end of it is stored in the finding and shown
  to whoever can read the item's ledgers. Keep secrets out of what the command
  prints.
- The command gets only `PATH`, `HOME`, `TMPDIR`, `LANG` and what `env` names.
  Swamp's own variables are never passed on.
- A timeout kills the command, but not programs it started itself.
- One checker runs one check at a time. Make one per item if they should not
  wait for each other.
