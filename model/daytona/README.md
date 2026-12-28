# @swamp/daytona

Create and run [Daytona](https://www.daytona.com) sandboxes from swamp: isolated
Linux virtual machines for untrusted code, builds, tests and AI agents.

This extension is for **Daytona v2**, at `api.daytona.com`. It does not see
sandboxes of the older platform at `app.daytona.io`.

## Setup

```bash
swamp extension pull @swamp/daytona
```

You need an API key from [app.daytona.com](https://app.daytona.com) that may
read, write and delete sandboxes and snapshots. The key you get when you sign up
has no access to snapshots. Give the key in the `apiKey` global argument, or in
the `DAYTONA_API_KEY` environment variable. The global argument wins when both
are set. To keep it in a vault:

```bash
swamp vault create local_encryption daytona
swamp vault put daytona DAYTONA_API_KEY
```

As in Daytona's own tools, `DAYTONA_V2_API_URL` replaces the address of the API.
Your key is sent there, so set it only to a server you trust.

## Quick start

```bash
swamp model create @swamp/daytona/sandbox sandbox \
  --global-arg name=my-sandbox \
  --global-arg 'apiKey=${{ vault.get("daytona", "DAYTONA_API_KEY") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
```

## A throwaway sandbox for a job

The sandbox is deleted whether the job works or not. Set `persistent: false` on
the definition too, and Daytona deletes it at its timeout even if swamp is
stopped half-way:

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
          inputs: { source: ./job.sh, destination: /work/job.sh, mode: "755" }
      - name: run
        dependsOn: [{ step: upload, condition: { type: succeeded } }]
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: exec
          inputs: { command: ./job.sh, cwd: /work, timeoutSeconds: 1800 }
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

## `@swamp/daytona/sandbox`

| Method           | What it does                                                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `create`         | Create the sandbox and wait until it runs. Refuses a name that is already taken                                                                                  |
| `get`            | Read a sandbox and store it, without starting it; also adopts an existing one                                                                                    |
| `sync`           | Refresh the stored sandbox, recording it as not_found when it is gone                                                                                            |
| `list`           | Store every sandbox of the project                                                                                                                               |
| `delete`         | Delete a sandbox with its files. Its snapshots are kept                                                                                                          |
| `exec`           | Run a shell command in a sandbox and store its output, starting the sandbox if it is paused or stopped                                                           |
| `upload`         | Copy a local file to a sandbox, replacing the destination once complete                                                                                          |
| `download`       | Copy a file from a sandbox to a local file, replacing it once complete                                                                                           |
| `pause`          | Save a persistent sandbox with its memory and running programs, which ends compute charges                                                                       |
| `stop`           | Shut a persistent sandbox down, which keeps its files but ends its programs                                                                                      |
| `start`          | Start a stopped sandbox, or resume a paused one with its programs                                                                                                |
| `set_lifecycle`  | Change when a sandbox is paused, stopped or deleted by itself. What is not given stays as it is                                                                  |
| `set_labels`     | Replace all labels of a sandbox                                                                                                                                  |
| `update_network` | Replace the network rules of the sandbox with network_policy in the global arguments                                                                             |
| `expose_port`    | Give a port of a sandbox a web address, and store it                                                                                                             |
| `close_port`     | Take the web address of a port away                                                                                                                              |
| `snapshot`       | Save a sandbox as a snapshot that others can start from, memory and running programs included. The sandbox goes on running, and is started first if it is not    |
| `fork`           | Start a copy of a persistent sandbox, with its files, programs, timeouts, labels and network rules. The copy of a paused or stopped one is paused or stopped too |

Methods that take `name` can act on any sandbox of the project. Without it they
act on the one named by the global arguments.

### Names

`create` refuses a name that is taken, but Daytona itself does not: two machines
that create the same name at the same moment both get a sandbox. Any method then
fails and lists both IDs, unless swamp has a record that says which one is
meant. You can use an ID (`sbx_...`) as the name everywhere, and must for a
sandbox made elsewhere whose name has a dot in it.

### Settings

| Argument                 | What it sets                                                                                                                                                                                                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cores_max`              | Maximum CPU, in cores (1 core = 2 vCPUs): the size the sandbox boots at. A positive multiple of 0.5, up to 64 cores and your organization's plan limit. Defaults to 16 cores, or to `cpu` rounded up to a multiple of 0.5 when that is larger, within the same limits.                  |
| `cpu`                    | Reserved CPU, in cores (1 core = 2 vCPUs).                                                                                                                                                                                                                                              |
| `cpu_arch`               | The CPU architecture the sandbox requires. Omit it to use the region default — unless the image was imported from Daytona v0 and `cpu_type` is omitted too, in which case the architecture that image was imported for is used.                                                         |
| `cpu_type`               | Preferred CPU type.                                                                                                                                                                                                                                                                     |
| `create_timeout_seconds` | Seconds allowed for the sandbox to start, waiting for free capacity included. The default here is 300; -1 uses the longest that Daytona allows.                                                                                                                                         |
| `disk_max_mib`           | Per-sandbox disk limit in MiB, up to the most disk a sandbox can have and your organization's plan limit. Defaults to 256 GiB (262144 MiB), or to `disk_mib` when that is larger, within the same limits; when restoring a snapshot, it must equal the captured disk size or be absent. |
| `disk_mib`               | Writable disk size in MiB.                                                                                                                                                                                                                                                              |
| `env`                    | Environment variables of the sandbox. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.                                                                                                                                                     |
| `identity`               | The sandbox's identity token fetch endpoint (`fetch`). Requires permission to read the project's secrets when set.                                                                                                                                                                      |
| `identity_tokens`        | Identity token bindings: each puts a placeholder in an environment variable of the sandbox, which a request to one of the binding's `allowed_domains` carries replaced by a short-lived identity token. Requires permission to read the project's secrets.                              |
| `image`                  | Name of an image in your Daytona project, or its ID. Daytona's own default image without it.                                                                                                                                                                                            |
| `kvm`                    | Whether the sandbox can run virtual machines of its own. Needs persistent: false, no volumes, secrets or network_policy, and an organization that has this enabled.                                                                                                                     |
| `labels`                 | Labels of your own, to find the sandbox by.                                                                                                                                                                                                                                             |
| `lifecycle_policy`       | When the sandbox is paused, stopped or deleted by itself. Without a timeout, Daytona's default applies: 300 seconds, unless your project has another.                                                                                                                                   |
| `memory_max_mib`         | Per-sandbox memory limit in MiB. Defaults to the most memory a sandbox can have.                                                                                                                                                                                                        |
| `memory_mib`             | Reserved memory in MiB.                                                                                                                                                                                                                                                                 |
| `network_policy`         | What the sandbox can reach. Everything, without it.                                                                                                                                                                                                                                     |
| `persistent`             | Whether the sandbox can be paused, stopped and forked, and outlives its timeout. On by default here. Cannot be changed later. A sandbox from a snapshot takes it from there.                                                                                                            |
| `ports`                  | Ports exposed when the sandbox starts.                                                                                                                                                                                                                                                  |
| `region_id`              | Region to create the sandbox in. Your project's default without it.                                                                                                                                                                                                                     |
| `secrets`                | Secrets of your Daytona project to attach, each by its name, or with the variable to put it in. The sandbox sees only a placeholder.                                                                                                                                                    |
| `spot`                   | Whether to use discounted interruptible capacity. Defaults to `false`.                                                                                                                                                                                                                  |
| `user`                   | Default operating-system user.                                                                                                                                                                                                                                                          |
| `volumes`                | Volumes mounted in the sandbox.                                                                                                                                                                                                                                                         |

### Timeouts, pause and stop

Daytona ends a sandbox **5 minutes** after it starts, even a busy one, unless
you set a timeout:

```yaml
globalArguments:
  lifecycle_policy:
    timeout_seconds: 3600
    on_timeout: pause
    idle_expiry_seconds: 600
    on_idle_timeout: pause
```

What happens then depends on `persistent`, which cannot be changed later:

- `persistent: true`, the default here: the sandbox is **paused**. Its files,
  memory and running programs are saved. `exec`, `upload`, `download` and
  `snapshot` resume it by themselves, and the time starts again.
- `persistent: false`: the sandbox is **deleted**, files and all. It cannot be
  paused, stopped or forked.

`pause` keeps running programs; `stop` keeps only the files. `start` undoes
either.

While `exec` runs, the time is started again whenever it is about to run out.
The longest run that your plan allows still applies. `set_lifecycle` changes the
timeouts of a sandbox that exists:

```bash
swamp model method run sandbox set_lifecycle --input timeout_seconds=7200
```

### Running commands

`exec` runs its command with `sh -c` and stores the result in the `<name>.exec`
record: `stdout`, `stderr`, `exitCode`, `truncated` and `timedOut`. It fails
when the exit code is not in `okExitCodes` (`[0]` unless set), and always when
`timeoutSeconds` passed and the command was killed. The output is stored first
either way.

Commands run as **root** in Daytona's own image, unless you set `runAs`. Of a
command with more than 8MB of output, Daytona keeps only the end.

On the command line, give a list as JSON:

```bash
swamp model method run sandbox exec \
  --input '{"command": "grep -c TODO notes.txt", "okExitCodes": [0, 1]}'
```

**Pass secrets in `commandEnv`, not in the command.** They come on top of the
sandbox's own `env`.

### Opening a port

Start a server in the background, and give its port an address:

```bash
swamp model method run sandbox exec \
  --input 'command=nohup python3 -m http.server 8000 >/tmp/log 2>&1 &'
swamp model method run sandbox expose_port \
  --input port=8000 --input public=true
```

The address is in the `<name>.port-8000` record, as `url`. With `public: true`,
**anyone who has it can open it**. Without, a request needs a credential of the
sandbox, which this extension does not hand out.

### Limiting the network

A sandbox can reach the whole internet unless `network_policy` says otherwise:

```yaml
globalArguments:
  network_policy:
    allow_domains: ["registry.npmjs.org", "*.example.com"]
```

A list of domains closes everything else. `block_all: true` alone closes all.
`update_network` replaces the rules of a sandbox that exists with those in the
global arguments, so `network_policy: {}` opens everything. Snapshots and forks
keep the rules.

## `@swamp/daytona/snapshot`

| Method   | What it does                                                                        |
| -------- | ----------------------------------------------------------------------------------- |
| `get`    | Read a snapshot and store it                                                        |
| `sync`   | Refresh the stored snapshot, recording it as not_found when it is gone              |
| `list`   | Store every snapshot, or those of one sandbox                                       |
| `delete` | Delete a snapshot. Daytona refuses while there are sandboxes that were made from it |

To prepare a sandbox once and start others from it, take a snapshot and name it
in the definition of the new one:

```bash
swamp model method run sandbox snapshot --input snapshotName=prepared
```

```yaml
globalArguments:
  name: from-prepared
  snapshot: prepared
```

The new sandbox has the files, running programs, size, variables and network
rules of the first. Labels and timeouts are not in a snapshot, so set them
again. For a single copy, `fork` does it in one step and takes those along.

A snapshot can only be deleted after every sandbox that was made from it.

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. `pause`
  and `stop` end that.
- **Paused and stopped sandboxes, and snapshots,** take up storage until you
  delete them. Daytona does not do so by itself.

## If something goes wrong

- **401**: the API key is wrong, revoked or expired.
- **403 "missing required project permission"**: make a key with that
  permission.
- **"is not persistent"**: see
  [Timeouts, pause and stop](#timeouts-pause-and-stop).
- **A sandbox did not start**: the error has the reason, and `create` deletes
  the sandbox again. `queue_timed_out` means there was no free capacity within
  `create_timeout_seconds`.
- **A lost connection** while creating is repeated with a key by which Daytona
  recognises it, so there is never a second sandbox. A command is never started
  twice either: `exec` finds the one it started.

## License

AGPL-3.0-or-later. See LICENSE.txt.
