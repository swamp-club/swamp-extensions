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
in E2B's own tools, `E2B_API_URL`, `E2B_SANDBOX_URL` and `E2B_VOLUME_API_URL`
replace the addresses that follow from it. Your key and the access tokens are
sent there, so set them only to a server you trust.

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

`list` stores every sandbox. To get only some, give `withMetadata`, which was
named `metadata` before and then hid those without the metadata of the
definition. Passing `metadata` is an error now, unless it equals that of the
definition, which is ignored:

```bash
swamp model method run sandbox list --input 'withMetadata={"team":"a"}'
```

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
| `templateID`             | Identifier of the required template. Name or ID of a template, with a tag if you like ("my-template:v2"), or the ID of a snapshot such as "abc123:default".                                                                                                                                                                                                                                                                                                       |
| `timeout`                | Time to live for the sandbox in seconds. The default here is 300. exec gives the sandbox more time while a command runs.                                                                                                                                                                                                                                                                                                                                          |
| `volumeMounts`           | The sandbox's volumeMounts. Volumes to mount, each by its name and the directory for it. Fixed once the sandbox exists, and not part of a snapshot.                                                                                                                                                                                                                                                                                                               |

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

To add a header, E2B opens the HTTPS connection with a certificate of its own,
and installs that in the sandbox. `curl` accepts it. Python's `requests` and
Node.js bring their own list of certificates and fail to verify it until you
name the system's:

```yaml
globalArguments:
  envVars:
    REQUESTS_CA_BUNDLE: /etc/ssl/certs/ca-certificates.crt
    NODE_EXTRA_CA_CERTS: /etc/ssl/certs/ca-certificates.crt
```

`update_network` replaces the rules of the running sandbox at once. A rule that
is no longer in the global arguments is gone, so `network: {}` opens everything.
To change a key without touching the rules, store it with the
[secret model](#swampe2bsecret).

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

E2B does not return a header that has a
[randomized placeholder](#swampe2bsecret). `fork` takes it from the definition
of the sandbox, and warns about every rule that is not in there as it is in
force.

It does not hold volumes either, and programs that use one fail in a sandbox
made from the snapshot. Give it the same `volumeMounts`. `fork` does that by
itself.

## `@swamp/e2b/volume`

| Method        | What it does                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------- |
| `create`      | Create the volume. Refuses a name that is already taken                                      |
| `get`         | Read a volume and store it; also adopts an existing one                                      |
| `sync`        | Refresh the stored volume, recording it as not_found when it is gone                         |
| `list`        | Store every volume of the project                                                            |
| `delete`      | Delete a volume with everything in it. Refuses while a sandbox has it mounted, unless forced |
| `upload`      | Copy a local file to a volume, replacing one that is there. No sandbox is needed             |
| `download`    | Copy a file from a volume to a local file, replacing it once complete                        |
| `list_files`  | Store what is in a directory of a volume                                                     |
| `delete_path` | Delete a file, or a directory with everything in it, from a volume                           |

A sandbox mounts a volume when it is created:

```yaml
globalArguments:
  volumeMounts:
    - { name: cache, path: /mnt/cache }
```

What one sandbox writes there, the others see. To put a file there without a
sandbox:

```bash
swamp model method run cache upload \
  --input source=data.csv --input destination=/in/data.csv
```

- **E2B enables volumes on request.** Without that, `create` fails with "use of
  volumes is not enabled"; ask E2B's support.
- **A deleted volume breaks the sandboxes that have it mounted**, and E2B does
  not stop you. `delete` here refuses while there are any, unless `force` is
  set.
- **File modes do not protect files.** Any user in any sandbox with the volume
  can change what is on it, so mount one only where you trust the code.
- **An upload writes in place.** If it is interrupted, the file can be
  incomplete until you run it again.

## `@swamp/e2b/template`

| Method        | What it does                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `build`       | Build the template, or build it again, and wait until it is done. Sandboxes that exist keep what they started from |
| `get`         | Read a template and store it, with its tags                                                                        |
| `sync`        | Refresh the stored template, recording it as not_found when it is gone                                             |
| `list`        | Store every template of the project                                                                                |
| `delete`      | Delete a template with all its builds. E2B refuses while a sandbox that was made from it exists                    |
| `add_tags`    | Point tags at the build that another tag points at, such as to make v2 the default                                 |
| `remove_tags` | Remove tags. E2B refuses to remove default                                                                         |
| `set_public`  | Let every E2B user start sandboxes from the template, or only your project                                         |

A template is what a sandbox starts from. `build` takes an image or another
template, does the steps in order, and saves the result:

```yaml
# In a definition named python-tools
globalArguments:
  name: python-tools
  fromImage: python:3.12-slim
  steps:
    - { run: apt-get update && apt-get install -y git, user: root }
    - { copy: requirements.txt, to: /srv/app/ }
    - { run: pip install -r /srv/app/requirements.txt, user: root }
    - { copy: ./src, to: /srv/app/src, exclude: [.git, "*.log"] }
    - { workdir: /srv/app }
```

```bash
swamp model method run python-tools build
```

A sandbox uses it with `templateID: python-tools`.

| Step         | What it does                                                                                |
| ------------ | ------------------------------------------------------------------------------------------- |
| `run`        | Runs a shell command, as `user` if set                                                      |
| `copy`, `to` | Copies a local file, or the content of a directory. Also takes `user`, `mode` and `exclude` |
| `env`        | Sets environment variables for the steps that follow                                        |
| `workdir`    | Sets the directory for later steps, and for commands in sandboxes                           |
| `user`       | Sets the user for later steps, and for sandboxes                                            |

- **Steps do not run as root** unless they say `user: root`.
- **`env` ends with the build.** For sandboxes, set `envVars` on the sandbox.
- **Keep secrets out of the steps.** They would stay in the template and its
  log.
- **`copy` takes everything in a directory.** Name what to leave out in
  `exclude`, such as `.git`, `node_modules` or `.env`; `.dockerignore` is not
  read. A new directory belongs to root, and what is in it to the user.
- **Files have a fixed date**, 1 January 2000, so that unchanged files do not
  cause a rebuild.
- E2B skips steps it has done before. `skipCache: true` does them all again, for
  example to get newer packages.

The log of the last build is in the `<name>.build` record. When a build fails,
sandboxes go on using the last one that worked.

### Settings

| Argument            | What it sets                                                                                                                                                                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cpuCount`          | CPU cores for the sandbox.                                                                                                                                                                                                                                                                                                                                   |
| `fromImage`         | Image to use as a base for the template build. Such as python:3.12-slim. Set this or fromTemplate.                                                                                                                                                                                                                                                           |
| `fromImageRegistry` | The login for a private registry that fromImage is in. Wire the secret parts with vault.get(...) expressions.                                                                                                                                                                                                                                                |
| `fromTemplate`      | Template to use as a base for the template build. Such as base. Set this or fromImage.                                                                                                                                                                                                                                                                       |
| `maxCpuCount`       | Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.                                                                                                                                                                                                                                       |
| `maxMemoryMB`       | Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.                                                                                                                                                     |
| `memoryMB`          | Memory for the sandbox in MiB.                                                                                                                                                                                                                                                                                                                               |
| `minFreeDiskMb`     | Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum. |
| `readyCmd`          | Ready check command to execute in the template after the build. Repeated until it succeeds; the template is saved then.                                                                                                                                                                                                                                      |
| `startCmd`          | Start command to execute in the template after the build. Sandboxes start with this program already running, such as a server.                                                                                                                                                                                                                               |
| `tags`              | Tags to assign to the template build. Without any, the build gets the tag default, which a sandbox uses unless it names another.                                                                                                                                                                                                                             |

### Tags

A build gets the tags in `tags`, or `default`. A sandbox uses `default` unless
its `templateID` names another, such as `python-tools:v2`. To try a version
before everyone gets it, build it with `tags: [v2]` and then move the default:

```bash
swamp model method run python-tools add_tags \
  --input '{"from": "v2", "tags": ["default"]}'
```

## `@swamp/e2b/secret`

| Method   | What it does                                                                                                                  |
| -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `create` | Store the secret in E2B. Refuses a name that is already taken                                                                 |
| `update` | Give the secret the value, and the metadata if set, of the global arguments. Running sandboxes use it from their next request |
| `get`    | Read a secret and store what is known of it, never its value                                                                  |
| `sync`   | Refresh the stored secret, recording it as not_found when it is gone                                                          |
| `list`   | Store every secret of the project, without the values                                                                         |
| `delete` | Delete a secret. Running sandboxes stop sending it from their next request                                                    |

Use it to let code in a sandbox call an API without giving it the key. The key
stays in your vault, and E2B gets it from there:

```yaml
# The secret, in a definition named example-key
globalArguments:
  name: example-key
  value: ${{ vault.get("e2b", "EXAMPLE_KEY") }}
```

```yaml
# The sandbox
globalArguments:
  network:
    rules:
      api.example.com:
        - transform:
            headers:
              Authorization: ${{ "Bearer " + data.latest("example-key", "example-key").attributes.placeholder }}
```

**E2B fills in a secret only where a network rule says so.** A placeholder in
`envVars` alone is sent as it is. The rule applies to HTTPS requests.

To change the key, put the new value in the vault and run `update`. Running
sandboxes send the new one from their next request.

By default E2B adds the header to every request to that address. To add it only
to requests that ask for it, set `randomizedPlaceholder: true`. The placeholder
is then a random text that swamp keeps in your default vault, in the
`randomPlaceholder` field. Use it in the rule, give it to the program in
`envVars`, and have the program send exactly the header of the rule. E2B removes
the header from any other request.

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. `pause`
  ends that.
- **Paused sandboxes, snapshots, templates and volumes** take up storage. Paused
  sandboxes are deleted after `pausedRetentionSeconds`. Snapshots stay until you
  delete them; `delete` with `deleteSnapshots: true` removes those of the
  sandbox.
- If E2B deletes a fork by itself, the snapshot it was made from stays. The
  `snapshot` model's `list` shows it.

## If something goes wrong

- **401**: the API key is wrong, or belongs to another E2B domain.
- **404 on create**: there is no template with that `templateID`, or your key
  cannot see it.
- **A certificate error in a sandbox**: see
  [Limiting the network](#limiting-the-network).
- **404 "tag 'default' does not exist"**: the template was only built with other
  tags. Name one in `templateID`, or give the build `default` with `add_tags`.
- **400 on deleting a template or snapshot**: a sandbox that was made from it
  still exists. Delete that first.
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
