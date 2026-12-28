# @swamp/e2b

Create and run [E2B](https://e2b.dev) sandboxes from swamp: isolated Linux
microVMs for untrusted code, builds, tests and AI agents.

## Setup

```bash
swamp extension pull @swamp/e2b
```

You need an [API key](https://e2b.dev/docs/api-key). Give it in the `apiKey`
global argument, or in the `E2B_API_KEY` environment variable. The global
argument wins when both are set. To keep the key in a vault:

```bash
swamp vault create local_encryption e2b
swamp vault put e2b E2B_API_KEY
```

For a self-hosted E2B, set `domain` or the `E2B_DOMAIN` environment variable. As
in E2B's own tools, `E2B_API_URL` and `E2B_SANDBOX_URL` replace the two
addresses that follow from it. Your key and the sandbox's access token are sent
there, so set them only to a server you trust.

## Quick start

```bash
swamp model create @swamp/e2b/sandbox sandbox \
  --global-arg name=my-sandbox \
  --global-arg 'apiKey=${{ vault.get("e2b", "E2B_API_KEY") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
```

## A throwaway sandbox for a job

The sandbox is deleted whether the job works or not. Set `autoPause: false` on
the definition too, and E2B deletes it at its timeout even if swamp is stopped
half-way:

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

## `@swamp/e2b/sandbox`

| Method           | What it does                                                                                                               |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `create`         | Create the sandbox. Refuses a name that is already taken                                                                   |
| `get`            | Read a sandbox and store it, without resuming it; also adopts an existing one                                              |
| `sync`           | Refresh the stored sandbox, recording it as not_found when it is gone                                                      |
| `list`           | Store every sandbox that the API key can see, running or paused                                                            |
| `delete`         | Delete a sandbox, running or paused. Snapshots taken of it are kept unless asked                                           |
| `exec`           | Run a shell command in a sandbox and store its output, resuming the sandbox if it is paused                                |
| `upload`         | Copy a local file to a sandbox, replacing the destination once complete                                                    |
| `download`       | Copy a file from a sandbox to a local file, replacing it once complete                                                     |
| `pause`          | Save a sandbox and stop it, which ends compute charges. It can be resumed until its retention is up                        |
| `resume`         | Resume a paused sandbox, for as long as its timeout says                                                                   |
| `set_timeout`    | Set how long a running sandbox still runs, longer or shorter than now                                                      |
| `set_retention`  | Set how long E2B keeps a paused sandbox that nothing uses. For one that is paused, the time starts again                   |
| `update_network` | Replace the network rules of the running sandbox with those in the global arguments, at once                               |
| `snapshot`       | Save a sandbox as a snapshot that others can start from. The sandbox goes on running, and is resumed first if it is paused |
| `fork`           | Start a copy of a sandbox, with its files, programs and network rules. The snapshot made for it is deleted with the copy   |

Methods that take `name` can act on any sandbox that the API key can see.
Without it they act on the one named by the global arguments.

### Names

E2B knows a sandbox only by an ID. This model keeps the `name` you choose in the
sandbox's metadata, under `swamp-name`, and finds it by that. `create` refuses a
name that is taken, but E2B itself does not: two machines that create the same
name at the same moment both get a sandbox. Any method then fails and lists both
IDs, unless swamp has a record that says which one is meant. For a sandbox made
elsewhere, use its ID as the name.

### Settings

| Argument                 | What it sets                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `allow_internet_access`  | Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.                                                                                                                                                                                                                                                                                                                            |
| `autoPause`              | Automatically pauses the sandbox after the timeout. On by default here, so that files outlive the timeout. false deletes the sandbox instead.                                                                                                                                                                                                                                                                                                                     |
| `autoPauseMemory`        | Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot). |
| `autoResume`             | Auto-resume configuration for paused sandboxes.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `cpuCount`               | Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).                                                                                                                                                                                                                                                                                                               |
| `envVars`                | The sandbox's envVars. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.                                                                                                                                                                                                                                                                                                                                              |
| `iam`                    | Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.                                                                                                                                                                                                                                                                                                                                                 |
| `mcp`                    | MCP configuration for the sandbox. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.                                                                                                                                                                                                                                                                                                                                  |
| `memoryMB`               | Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).                                                                                                                                                                                                                                                                     |
| `metadata`               | The sandbox's metadata. Labels to find the sandbox by. The key swamp-name is taken: it holds the name.                                                                                                                                                                                                                                                                                                                                                            |
| `network`                | The sandbox's network. Rules are not part of a snapshot, so a sandbox made from one needs them again.                                                                                                                                                                                                                                                                                                                                                             |
| `pausedRetentionSeconds` | Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically. The default here is 7 days.                                                                                                                                                                                                         |
| `templateID`             | Identifier of the required template. Name or ID of a template, or the ID of a snapshot such as "abc123:default".                                                                                                                                                                                                                                                                                                                                                  |
| `timeout`                | Time to live for the sandbox in seconds. The default here is 300. exec gives the sandbox more time while a command runs.                                                                                                                                                                                                                                                                                                                                          |
| `volumeMounts`           | The sandbox's volumeMounts.                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Timeout, pause and resume

A sandbox runs until its `timeout` is up, 5 minutes unless you set it. Then:

- With `autoPause: true`, the default here, it is **paused**: files, memory and
  running programs are saved. `exec`, `upload`, `download`, `snapshot` and
  `fork` resume it by themselves. E2B deletes it once it has been paused for
  `pausedRetentionSeconds`, 7 days unless you set it.
- With `autoPause: false` it is **deleted**, files and all.

While `exec` runs, the sandbox gets more time in steps of 5 minutes, so it can
go on running for up to that long afterwards. The longest run your plan allows
still applies: 1 hour on the free plan, 24 hours on Pro. `pause` with
`memory: false` saves only the files, and programs do not come back.

### Running commands

`exec` runs its command with `sh -c` and stores the result in the `<name>.exec`
record: `stdout`, `stderr`, `exitCode`, `truncated` and `timedOut`. It fails
when the exit code is not in `okExitCodes` (`[0]` unless set), and always when
`timeoutSeconds` passed and the command was killed. The output is stored first
either way.

On the command line, give a list or `null` as JSON:

```bash
swamp model method run sandbox exec \
  --input '{"command": "grep -c TODO notes.txt", "okExitCodes": [0, 1]}'
swamp model method run sandbox set_retention \
  --input '{"pausedRetentionSeconds": null}'
```

**Pass secrets in `env`, not in the command.** They come on top of the sandbox's
own `envVars`.

Something that the command leaves running, such as a web server, goes on after
`exec` returns:

```bash
swamp model method run sandbox exec \
  --input 'command=nohup node server.js >server.log 2>&1 &'
```

A server that listens on port 3000 is at `https://3000-<sandboxID>.e2b.app`, and
the ID is in the sandbox's record. Whether anyone can open that address depends
on `network.allowPublicTraffic` and on your project's default for it.

### Limiting the network

A sandbox can reach the whole internet unless `network` says otherwise:

```yaml
globalArguments:
  network:
    allowOut: ["registry.npmjs.org", "api.example.com"]
    denyOut: ["0.0.0.0/0"]
    rules:
      api.example.com:
        - transform:
            headers:
              Authorization: ${{ "Bearer " + vault.get("e2b", "EXAMPLE_KEY") }}
```

`allowOut` alone limits nothing: the `denyOut` line is what closes the rest. E2B
adds the header on the way out, so code in the sandbox can call the API without
being able to read the key. Write each header as one expression, as above: swamp
refuses plain text around a secret.

`update_network` replaces the rules of the running sandbox at once. A rule that
is no longer in the global arguments is gone, so `network: {}` opens everything.

**A snapshot does not hold the network rules.** A sandbox you create from one
starts open unless its definition has `network` too. `fork` copies the rules.

## `@swamp/e2b/snapshot`

| Method   | What it does                                                                |
| -------- | --------------------------------------------------------------------------- |
| `get`    | Read a snapshot and store it                                                |
| `sync`   | Refresh the stored snapshot, recording it as not_found when it is gone      |
| `list`   | Store every snapshot, or those of one sandbox                               |
| `delete` | Delete a snapshot. E2B refuses while a sandbox that was made from it exists |

To prepare a sandbox once and start others from it, run `snapshot` and use its
ID, which is in the `<name>.snapshot` record, as the template:

```yaml
globalArguments:
  templateID: ${{ data.latest("base", "my-sandbox.snapshot").attributes.snapshotID }}
```

`fork` does this in one step for a single copy. The snapshot it takes is deleted
when you delete the copy, unless another sandbox uses it. To keep one, take it
with `snapshot`.

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. `pause`
  ends that.
- **Paused sandboxes and snapshots** take up storage. Paused sandboxes are
  deleted after `pausedRetentionSeconds`. Snapshots stay until you delete them;
  `delete` with `deleteSnapshots: true` removes those of the sandbox.
- If E2B deletes a fork by itself, the snapshot it was made from stays. The
  `snapshot` model's `list` shows it.

## If something goes wrong

- **401**: the API key is wrong, or belongs to another E2B domain.
- **404 on create**: there is no template with that `templateID`, or your key
  cannot see it.
- **400 `sandbox_cpu_count_disabled`**: this template has a fixed size, so leave
  out `cpuCount` and `memoryMB`.
- **"was paused" during `exec`**: the sandbox ran for as long as your plan
  allows. Run `resume` and the command goes on, but its result is no longer
  collected.
- **A lost connection** while creating is repeated with a key by which E2B
  recognises it, so there is never a second sandbox. A command is never started
  twice either: `exec` finds the one it started.

## License

AGPL-3.0-or-later. See LICENSE.txt.
