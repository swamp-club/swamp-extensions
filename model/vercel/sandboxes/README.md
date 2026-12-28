# @swamp/vercel/sandboxes

Create and run [Vercel Sandboxes](https://vercel.com/docs/sandbox) from swamp:
isolated Linux microVMs for untrusted code, builds, tests and AI agents.

## Setup

```bash
swamp extension pull @swamp/vercel/sandboxes
```

Every sandbox belongs to a Vercel project, so you need three things:

|                                                                                                 | Global argument      | Environment variable                |
| ----------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------- |
| [Access token](https://vercel.com/docs/rest-api#creating-an-access-token)                       | `token`              | `VERCEL_TOKEN`                      |
| [Team ID](https://vercel.com/docs/accounts#find-your-team-id)                                   | `teamId` (or `slug`) | `VERCEL_TEAM_ID` or `VERCEL_ORG_ID` |
| [Project ID](https://vercel.com/docs/project-configuration/general-settings#project-id) or name | `projectId`          | `VERCEL_PROJECT_ID`                 |

The global argument wins when both are set. To keep the token in a vault:

```bash
swamp vault create local_encryption vercel
swamp vault put vercel VERCEL_TOKEN
```

## Quick start

```bash
swamp model create @swamp/vercel/sandboxes/sandbox sandbox \
  --global-arg name=my-sandbox \
  --global-arg teamId=team_xxx \
  --global-arg projectId=prj_xxx \
  --global-arg 'token=${{ vault.get("vercel", "VERCEL_TOKEN") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
```

## A throwaway sandbox for a job

Set `persistent: false` on the definition, since nothing needs to be saved. The
sandbox is deleted whether the job works or not:

```yaml
name: sandbox-job
description: Run a script in a throwaway sandbox
jobs:
  - name: create
    steps:
      - name: create
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: create
  - name: work
    dependsOn: [{ job: create, condition: { type: succeeded } }]
    steps:
      - name: upload
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: upload
          inputs: { source: ./job.sh, destination: job.sh, mode: "755" }
      - name: run
        dependsOn: [{ step: upload, condition: { type: succeeded } }]
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: exec
          inputs: { command: ./job.sh, timeoutSeconds: 1800 }
  - name: clean-up
    # Runs when the work fails too, but only if this run created the sandbox.
    dependsOn:
      - { job: create, condition: { type: succeeded } }
      - { job: work, condition: { type: completed } }
    steps:
      - name: delete
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: delete
version: 1
```

## `@swamp/vercel/sandboxes/sandbox`

| Method           | What it does                                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `create`         | Create the sandbox. Refuses a name that is already taken in the project                                                           |
| `get`            | Read a sandbox and store it, without starting it; also adopts an existing one                                                     |
| `sync`           | Refresh the stored sandbox, recording it as not_found when it is gone                                                             |
| `list`           | Store every sandbox of the project                                                                                                |
| `update`         | Apply the settings that can change. The network policy, ports and tags take effect at once, the rest when the sandbox next starts |
| `delete`         | Stop and delete a sandbox. Its snapshots are kept unless asked                                                                    |
| `exec`           | Run a shell command in a sandbox and store its output, starting the sandbox if it is stopped                                      |
| `upload`         | Copy a local file to a sandbox, replacing the destination once complete                                                           |
| `download`       | Copy a file from a sandbox to a local file, replacing it once complete                                                            |
| `stop`           | Stop a sandbox, which ends compute charges. A persistent one saves its files first                                                |
| `resume`         | Start a stopped sandbox from its latest snapshot                                                                                  |
| `extend_timeout` | Give a running sandbox more time before Vercel stops it                                                                           |
| `snapshot`       | Save a sandbox's files as a snapshot that others can start from. Vercel stops the sandbox to do so                                |
| `fork`           | Create a new sandbox from the settings and latest snapshot of another                                                             |

Methods that take `name` can act on any sandbox of the project. Without it they
act on the one named by the global arguments.

### Settings

| Argument                     | What it sets                                                                                                                                                                                                                                                                                                                                                                                          | Can `update` change it? |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `architecture`               | The CPU architecture of the sandbox. When omitted, the sandbox uses the architecture of its snapshot or image. An image built for both architectures defaults to `amd64`. `arm64` is in beta.                                                                                                                                                                                                         | no                      |
| `credentials`                | Managed credentials to provision for the sandbox.                                                                                                                                                                                                                                                                                                                                                     | no                      |
| `env`                        | Default environment variables for the sandbox. These are inherited by all commands unless overridden. Supply secret values with vault.get(...) expressions; Vercel does not return them.                                                                                                                                                                                                              | yes                     |
| `expiryNotificationLeadTime` | How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session. | yes                     |
| `failoverRegions`            | The regions the sandbox falls back to when it cannot be created in `region`.                                                                                                                                                                                                                                                                                                                          | yes                     |
| `image`                      | Image to use for the sandbox. Such as "vercel/sandbox/node:24", or one of your own from the Vercel Container Registry. Vercel uses its universal Ubuntu image by default.                                                                                                                                                                                                                             | no                      |
| `keepLastSnapshots`          | Protect the N most recent snapshots with different expiration/deletion behavior. Persistent sandboxes default to keeping only the last snapshot (evicted snapshots are deleted). Set to null to disable the limit.                                                                                                                                                                                    | yes                     |
| `mounts`                     | List of drives to mount to the sandbox at the provided path.                                                                                                                                                                                                                                                                                                                                          | yes                     |
| `networkId`                  | The Connect network id for the target Secure Compute private network. null removes it.                                                                                                                                                                                                                                                                                                                | yes                     |
| `networkPolicy`              | Network access policy for the sandbox. Controls which external hosts the sandbox can communicate with. Use "allow-all" mode to allow all traffic, "deny-all" to block all traffic or "custom" to provide specific rules.                                                                                                                                                                              | yes                     |
| `persistent`                 | Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.                                                                                                                                                                                                                                                                                                     | yes                     |
| `ports`                      | List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.                                                                                                                                                                                                                                                                          | yes                     |
| `region`                     | The Vercel region in which to create the sandbox.                                                                                                                                                                                                                                                                                                                                                     | yes                     |
| `resources`                  | Resources to define the VM.                                                                                                                                                                                                                                                                                                                                                                           | yes                     |
| `snapshotExpiration`         | Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.                                                                                                                                                                                              | yes                     |
| `source`                     | The source from which to initialize the sandbox filesystem. Can be a Git repository, a tarball URL, or an existing snapshot.                                                                                                                                                                                                                                                                          | no                      |
| `tags`                       | Key-value tags to associate with the sandbox. Maximum 5 tags.                                                                                                                                                                                                                                                                                                                                         | yes                     |
| `timeout`                    | Maximum duration in milliseconds that the sandbox can run before being automatically stopped. The default is 5 minutes. exec extends the session while a command runs.                                                                                                                                                                                                                                | yes                     |

Times are in milliseconds, as in Vercel's API. The inputs that end in `Seconds`
are in seconds.

### Sessions

A sandbox runs in _sessions_. A session ends when you run `stop`, or when its
`timeout` is up: 5 minutes unless you set it.

- A **persistent** sandbox, the default, saves its files when a session ends.
  `exec`, `upload`, `download` and `snapshot` start a new session from them when
  they need one. Processes do not survive.
- With `persistent: false` nothing is saved, and the sandbox cannot run again
  once it has stopped. One made from a snapshot can, with the snapshot's files.

While `exec` runs, the session is extended a few minutes at a time, so that the
command is not cut off. The longest session your plan allows still applies: 45
minutes on Hobby, 24 hours on Pro and Enterprise.

### Starting with files

`source` starts a sandbox from a Git repository, a tarball or a snapshot. A
repository is cloned into a folder with its name, here `/vercel/Hello-World`.
Give `exec` that path as `cwd`:

```yaml
globalArguments:
  source:
    type: git
    url: https://github.com/octocat/Hello-World.git
```

### Running commands

`exec` runs its command with `sh -c` and stores the result in the `<name>.exec`
record: `stdout`, `stderr`, `exitCode`, `truncated` and `timedOut`. It fails
when the exit code is not in `okExitCodes` (`[0]` unless set), and always when
`timeoutSeconds` passed and the command was killed. The output is stored first
either way.

**Pass secrets in `commandEnv`, not in the command.** Vercel stores commands and
returns them to anyone who can read the sandbox. This input was named `env`
before, by which a command in another sandbox got the `env` of the definition.
Passing `env` is an error now, unless it equals that of the definition, which is
ignored.

To leave something running, such as a web server, send its output elsewhere.
`exec` otherwise waits for it, since it holds the command's output open:

```bash
swamp model method run sandbox exec \
  --input 'command=nohup node server.js >server.log 2>&1 &'
```

The address of each port in `ports` is under `routes` in the sandbox's record.
Anyone who has the address can open it.

### Limiting the network

A sandbox can reach the whole internet unless `networkPolicy` says otherwise:

```yaml
globalArguments:
  networkPolicy:
    mode: custom
    allowedDomains: ["registry.npmjs.org", "api.example.com"]
    injectionRules:
      - domain: api.example.com
        headers:
          Authorization: ${{ "Bearer " + vault.get("vercel", "EXAMPLE_KEY") }}
```

Vercel adds the header on the way out, so code in the sandbox can call the API
without being able to read the key. `update` applies a changed policy to the
running session at once. Vercel does not return header values, so they are never
in the stored data. Write each header as one expression, as above: swamp refuses
plain text around a secret.

### Copying a sandbox

`fork` copies the settings and the latest snapshot of a sandbox. Give settings
that should differ in `settings`, as JSON:

```bash
swamp model method run sandbox fork \
  --input '{"newName": "copy", "settings": {"timeout": 600000}}'
```

They were inputs of their own before, by which a copy of another sandbox got the
settings of the definition. Passing one that way is an error now, unless it
equals the setting of the definition, which is then ignored.

A policy given to `fork` shows as `***` in the new sandbox's record, because
swamp hides inputs that can hold a secret. The policy is applied all the same,
and `get` shows it.

## `@swamp/vercel/sandboxes/snapshot`

| Method   | What it does                                                           |
| -------- | ---------------------------------------------------------------------- |
| `get`    | Read a snapshot and store it                                           |
| `sync`   | Refresh the stored snapshot, recording it as not_found when it is gone |
| `list`   | Store every snapshot of the project, or of one sandbox                 |
| `delete` | Delete a snapshot. Sandboxes that would start from it no longer can    |

To prepare a sandbox once and start others from it, run `snapshot` and use its
ID, which is in the `<name>.snapshot` record:

```yaml
globalArguments:
  source:
    type: snapshot
    snapshotId: ${{ data.latest("base", "my-sandbox.snapshot").attributes.id }}
```

## What keeps costing money

- **A running sandbox** is charged for memory, even when idle. `stop` ends that.
- **Snapshots** are charged for storage, and outlive their sandbox. `delete`
  keeps them, because another sandbox may start from them; set
  `deleteSnapshots: true` to remove those that nothing else uses.

By default a sandbox keeps only its latest snapshot, and Vercel deletes a
snapshot after 7 days without use. Every `stop` takes a snapshot, so it also
replaces one that you took with `snapshot`. To keep those, set
`keepLastSnapshots` to `null` or to a higher `count`.

## If something goes wrong

- **403**: the token cannot see the project. Check `teamId`, which is needed for
  a project that belongs to a team.
- **402**: the plan's included usage is used up, or the project is paused.
- **"did not start"**: the sandbox is not persistent, or its snapshot has
  expired. Delete it and create it again.
- **A lost connection** while creating is settled by looking for the sandbox. A
  lost answer to starting a command is reported and never repeated, since the
  command may be running.

## License

AGPL-3.0-or-later. See LICENSE.txt.
