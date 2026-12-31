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
read, write and delete what you want to manage here: sandboxes, snapshots,
images, secrets, volumes and registries. The key you get when you sign up has no
access to snapshots. Give the key in the `apiKey` global argument, or in the
`DAYTONA_API_KEY` environment variable. The global argument wins when both are
set. To keep it in a vault:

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

| Method           | What it does                                                                                                                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `create`         | Create the sandbox and wait until it runs. Refuses a name that is already taken                                                                                                                          |
| `get`            | Read a sandbox and store it, without starting it; also adopts an existing one                                                                                                                            |
| `sync`           | Refresh the stored sandbox, recording it as not_found when it is gone                                                                                                                                    |
| `list`           | Store every sandbox of the project                                                                                                                                                                       |
| `delete`         | Delete a sandbox with its files. Its snapshots are kept                                                                                                                                                  |
| `exec`           | Run a shell command in a sandbox and store its output, starting the sandbox if it is paused or stopped                                                                                                   |
| `upload`         | Copy a local file to a sandbox, replacing the destination once complete                                                                                                                                  |
| `download`       | Copy a file from a sandbox to a local file, replacing it once complete                                                                                                                                   |
| `pause`          | Save a persistent sandbox with its memory and running programs, which ends compute charges                                                                                                               |
| `stop`           | Shut a persistent sandbox down, which keeps its files but ends its programs                                                                                                                              |
| `start`          | Start a stopped sandbox, or resume a paused one with its programs                                                                                                                                        |
| `set_lifecycle`  | Change when a sandbox is paused, stopped or deleted by itself. What is not given stays as it is                                                                                                          |
| `set_labels`     | Replace all labels of a sandbox                                                                                                                                                                          |
| `update_network` | Replace the network rules of the sandbox with network_policy in the global arguments                                                                                                                     |
| `set_secrets`    | Replace the secrets that are attached to a sandbox. Programs started from then on have them                                                                                                              |
| `expose_port`    | Give a port of a sandbox a web address, and store it                                                                                                                                                     |
| `close_port`     | Take the web address of a port away                                                                                                                                                                      |
| `snapshot`       | Save a sandbox as a snapshot that others can start from, memory and running programs included. The sandbox goes on running, and is started first if it is not                                            |
| `capture_image`  | Save the files of a sandbox as an image that others can start from, without its memory and programs. The sandbox goes on running, and is started first if it is not. Avoid it on a sandbox with a volume |
| `fork`           | Start a copy of a persistent sandbox, with its files, programs, timeouts, labels and network rules. The copy of a paused or stopped one is paused or stopped too                                         |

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
| `secrets`                | Secrets of your Daytona project to attach, each by its name, or with the variable to put it in. The sandbox sees only a placeholder. set_secrets changes them later.                                                                                                                    |
| `spot`                   | Whether to use discounted interruptible capacity. Defaults to `false`.                                                                                                                                                                                                                  |
| `user`                   | Default operating-system user.                                                                                                                                                                                                                                                          |
| `volumes`                | Volumes to mount, at most one mount each. A sandbox with a volume cannot be paused, forked or saved as a snapshot, and is stopped when its time is up. Cannot be changed later.                                                                                                         |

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

A sandbox with a volume is the exception: Daytona cannot pause it, so it is
**stopped** when its time is up. Its files stay, its programs end.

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
sandbox's own `env`. A program in the sandbox can read either. For a key that it
should use but never see, see [secrets](#swampdaytonasecret).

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

## `@swamp/daytona/image`

| Method   | What it does                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `create` | Import the image, or build it from a Dockerfile, and wait until it is ready. The same definition again changes nothing, or tries again if it had failed |
| `get`    | Read a image and store what is known of it                                                                                                              |
| `sync`   | Refresh the stored image, recording it as not_found when it is gone                                                                                     |
| `list`   | Store every named image of the project, without Daytona's own                                                                                           |
| `delete` | Delete an image. Daytona refuses while there are sandboxes that were made from it                                                                       |

An image is what a sandbox starts from. Import one from a registry:

```yaml
globalArguments:
  name: python
  source: { type: registry, ref: python:3.12-slim }
```

Or build one. Without `context`, `dockerfile` is the content itself:

```yaml
globalArguments:
  name: tools
  dockerfile: |
    FROM debian:13-slim
    RUN apt-get update && apt-get install -y git curl
```

If the Dockerfile copies files, give their directory. `dockerfile` is then the
path of the Dockerfile in it, and only needed if that is not `Dockerfile`:

```yaml
globalArguments:
  name: my-app
  context: ./app
  exclude: [node_modules, "*.log"]
```

`create` waits until the image is ready. Then name it in the `image` setting of
a sandbox. When a build fails, the error has the end of its log and the `<name>`
record all of it, as `error`. Correct the Dockerfile and run `create` again.

**An image does not change.** `create` with the same definition does nothing,
even if the tag in the registry has moved on. With another definition it fails:
use a new name, or delete the image first, which needs every sandbox made from
it to be gone.

To make an image of a sandbox that you have prepared by hand, use its
`capture_image` method, unless it has a [volume](#swampdaytonavolume). An image
holds the files only; a snapshot holds the running programs too.

| Argument                 | What it sets                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `builder_sandbox`        | Where the image is built. Only `region_id` is accepted.                                                                                                      |
| `cpu_arch`               | The CPU architecture: `amd64` or `arm64`. Omit it to use the region default.                                                                                 |
| `create_timeout_seconds` | Seconds that a build may wait for a free builder. Daytona's own limit without it.                                                                            |
| `dockerfile`             | Content of a Dockerfile to build. With context it is the path of the Dockerfile in there instead, and Dockerfile if left out.                                |
| `source`                 | An image to import instead of building one: { type: registry, ref: python:3.12-slim } from a registry, or { type: named, name: my-image } from your project. |

## `@swamp/daytona/secret`

| Method   | What it does                                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------------------------------- |
| `create` | Store the secret in Daytona. Refuses a name that is taken                                                               |
| `update` | Change the secret to what the global arguments set, and leave the rest. Hosts can only be added together with the value |
| `get`    | Read a secret and store what is known of it                                                                             |
| `sync`   | Refresh the stored secret, recording it as not_found when it is gone                                                    |
| `list`   | Store every secret of the project, without the values                                                                   |
| `delete` | Delete a secret. Daytona refuses while a sandbox has it                                                                 |

With a secret, a program can use a key without being able to read it. The
variable in the sandbox holds a placeholder such as `dtns_...`. Daytona replaces
it in HTTPS requests to the hosts you allow, and masks the value in their
answers.

```yaml
globalArguments:
  name: OPENAI_API_KEY
  value: ${{ vault.get("daytona", "OPENAI_API_KEY") }}
  allowed_domains: [api.openai.com]
```

Attach it in the definition of a sandbox, by its name or under another variable:

```yaml
globalArguments:
  secrets:
    - OPENAI_API_KEY
    - { name: staging-token, env: API_TOKEN }
```

`set_secrets` changes the secrets of a sandbox that exists. `update` changes the
value or the hosts, and running sandboxes follow. The value never comes back
from Daytona and is not in swamp's records.

| Argument          | What it sets                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `allowed_domains` | Hosts that the secret may be sent to, such as api.example.com or _.example.com. ["_"] allows every host. Needed by create.            |
| `aws`             | An AWS key pair, in place of value. A sandbox signs its AWS requests with a stand-in key, and Daytona signs them again with this one. |
| `description`     | A note of your own. Not secret.                                                                                                       |
| `value`           | The secret itself, at most 64 KiB. Wire with a vault.get(...) expression. Needed by create, unless aws is set.                        |

## `@swamp/daytona/volume`

| Method   | What it does                                                                                       |
| -------- | -------------------------------------------------------------------------------------------------- |
| `create` | Create the volume. Refuses a name that is already taken                                            |
| `get`    | Read a volume and store what is known of it                                                        |
| `sync`   | Refresh the stored volume, recording it as not_found when it is gone                               |
| `list`   | Store every volume of the project                                                                  |
| `delete` | Delete a volume, with its files if Daytona made the bucket. Daytona refuses while a sandbox has it |

A volume keeps files after the sandbox is deleted:

```yaml
globalArguments:
  name: results
  type: bucket
```

Mount it in the definition of a sandbox:

```yaml
globalArguments:
  volumes:
    - { volume: results, mount_path: /data }
```

- **`type: bucket`** works for every organization. Files are objects in a
  bucket: good for results, models and data sets, not for a database or a git
  checkout.
- **`type: disk`** is a file system. Daytona has to enable it for your
  organization, and uses it when you leave `type` out.
- A sandbox with a volume cannot be paused, forked or saved as a snapshot.
- **Avoid `capture_image` on a sandbox with a volume.** In two of our four tests
  Daytona never let go of the volume after that: neither it nor the sandbox's
  place in your limits came free, and only Daytona can fix that.
- `delete` deletes a bucket that Daytona made, files and all.

To use a bucket of your own, store its keys as two secrets and name those:

```yaml
globalArguments:
  name: my-data
  type: bucket
  bucket:
    name: my-bucket
    region: eu-central-1
    credentials: { access_key_secret: S3_KEY, secret_key_secret: S3_SECRET }
```

| Argument   | What it sets                                                                                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bucket`   | A bucket of your own to use, on S3 or a service like it. Without it Daytona makes one.                                                                                               |
| `size_gib` | Size in GiB, for the type disk only. 100 without it.                                                                                                                                 |
| `type`     | bucket stores files as objects, and many sandboxes can mount it. disk is a file system, which Daytona has to enable for your organization. Daytona takes disk when this is left out. |

## `@swamp/daytona/registry`

| Method   | What it does                                                           |
| -------- | ---------------------------------------------------------------------- |
| `set`    | Store the login for the registry, in place of one that is there        |
| `get`    | Read a registry and store what is known of it                          |
| `sync`   | Refresh the stored registry, recording it as not_found when it is gone |
| `list`   | Store every registry of the project, without the passwords             |
| `delete` | Delete the login for a registry. Images that exist stay                |

Daytona uses these logins when an image comes from a private registry:

```yaml
globalArguments:
  host: ghcr.io
  username: my-user
  password: ${{ vault.get("daytona", "GHCR_TOKEN") }}
```

There is one login for each host in a project. `set` replaces it.

| Argument      | What it sets                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| `description` | A note of your own. Not secret.                                                                                     |
| `kind`        | How to log in: basic for most registries. For ecr_role the username is the ARN of a role, and there is no password. |
| `password`    | Password or token. Wire with a vault.get(...) expression. Needed by set, except for ecr_role.                       |
| `username`    | User name. Needed by set.                                                                                           |

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. `pause`
  and `stop` end that.
- **Paused and stopped sandboxes, snapshots, images and volumes** take up
  storage until you delete them. Daytona does not do so by itself.
- **Building an image** is charged for the time of the build.

## If something goes wrong

- **401**: the API key is wrong, revoked or expired.
- **403 "missing required project permission"**: make a key with that
  permission.
- **"is not persistent"**: see
  [Timeouts, pause and stop](#timeouts-pause-and-stop).
- **A sandbox did not start**: the error has the reason, and `create` deletes
  the sandbox again. `queue_timed_out` means there was no free capacity within
  `create_timeout_seconds`.
- **"still referenced", "still reference" or "is attached"**: a sandbox uses the
  secret, image or volume. Delete the sandbox first. Daytona can need a moment
  to let go of what it used, so `delete` waits a little and tries again.
- **"feature 'disk_volumes' is not enabled"**: set `type: bucket`.
- **A secret arrives as `dtns_...`** at the other side: the host is not in
  `allowed_domains`, or the request was not HTTPS.
- **A lost connection** while creating is repeated with a key by which Daytona
  recognises it, so there is never a second sandbox. A command is never started
  twice either: `exec` finds the one it started.

## License

AGPL-3.0-or-later. See LICENSE.txt.
