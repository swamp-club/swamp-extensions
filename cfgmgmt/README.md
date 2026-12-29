# @swamp/cfgmgmt

SSH-based configuration management for swamp. Manage remote Linux and macOS
systems using the check/apply pattern — every model is idempotent and reports
whether resources are compliant, non-compliant, applied, or failed.

## What's in the box

36 model types covering the full stack of OS configuration:

| Category           | Models                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------- |
| **System info**    | `node`                                                                                  |
| **Files**          | `file`, `template`, `directory`, `link`, `line`, `copy_file`, `fetch`, `archive`        |
| **Packages**       | `apt`, `dnf`, `pacman`, `homebrew`, `apt_repository`, `dnf_repository`                  |
| **Services**       | `systemd`                                                                               |
| **Users & groups** | `user`, `group`, `authorized_key`                                                       |
| **Networking**     | `host_entry`, `firewall`, `certificate`                                                 |
| **System**         | `hostname`, `timezone`, `sysctl`, `kernel_module`, `cron`, `mount`, `selinux`, `reboot` |
| **Commands**       | `exec`, `debug_exec`, `debug_file`                                                      |
| **Docker**         | `docker_image`, `docker_container`                                                      |
| **Source control** | `git`                                                                                   |

Every model is a factory across hosts — a single definition can target multiple
hosts via workflow `forEach`, with per-host data stored separately.

## Getting started

Requirements: an OpenSSH client (`ssh`, `scp`) on the machine running swamp, SSH
access to the target hosts, and `sudo` on the targets for anything run with
`become: true`.

Targets need a POSIX shell. The models that inspect or write files (`file`,
`template`, `directory`, `copy_file`, `line`, `fetch`, `certificate`,
`authorized_key`, `link`, `git`) support Linux and macOS targets: they use the
host's own `stat`, GNU or BSD, and `readlink -f`. One difference on macOS: a
write through a symlink whose target does not exist is refused, where Linux
creates the target. On a macOS target you can also use `node`, `homebrew`,
`exec` and the `debug_*` models. The other models, `user` and `group` included,
are written for Linux.

```bash
swamp extension pull @swamp/cfgmgmt
```

Gather facts from a host:

```bash
swamp model create @swamp/cfgmgmt/node web-1
swamp model edit web-1   # set hostname, sshUser, sshIdentityFile
swamp model method run web-1 gather --json
```

Manage a file:

```yaml
# models/motd.yaml
type: "@swamp/cfgmgmt/file"
name: motd
globalArguments:
  path: /etc/motd
  ensure: present
  content: "Managed by swamp\n"
  mode: "0644"
  nodeHost: 192.0.2.10
  nodeUser: deploy
  become: true
```

```bash
swamp model method run motd check --json   # dry run: compliant / non_compliant
swamp model method run motd apply --json   # converge
```

See [Reference](#reference) below for every model's fields, methods and output,
and an end-to-end multi-host workflow.

## How it works

All models follow the **check/apply** pattern:

- **check** — inspects the remote system and reports `compliant` or
  `non-compliant` without making changes
- **apply** — converges the resource to the desired state, reporting `applied`
  or `failed`

Connections are multiplexed via OpenSSH ControlMaster sockets. All models
(except `node` and `homebrew`) support sudo privilege escalation.

The remote system requires no dependencies other than a bash-compatible shell.

## Local processes

The models run two OpenSSH client binaries on the machine running swamp, and
nothing else:

| Binary | Used for                                                                                                                                                      |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ssh`  | Opening, probing and closing a ControlMaster connection per host, and running each remote command over it. `reboot` also probes `ssh` until the host is back. |
| `scp`  | Uploading file content (`file`, `template`, `copy_file`, and other models that write files).                                                                  |

Each is started with an explicit argument vector, never through a local shell.
The host and user form one `user@host` argument, so both are validated before
any process starts: a host or user that begins with `-` (which ssh would read as
an option) or holds characters outside a hostname, IP address or user name is
refused, as is a port outside 1–65535. The identity file is passed as the value
of `-i`. The remote command is a single argument that the remote login shell
runs; every value a model puts into it is single-quoted with the shared
`shellEscape` helper, and passwords for `sudo -S` travel on stdin, never in an
argument.

Connections are multiplexed: the control sockets live in a per-user
`cfgmgmt-ssh-<uid>` directory under `TMPDIR`, which the models refuse to use if
it is a symlink, owned by another user, or reachable by other users. Unix socket
paths are capped near 104 bytes, so when `TMPDIR` is unset, not an absolute
path, too long for the longest socket path ssh makes in it (the directory, a
20-character socket name and ssh's 17-character temporary suffix), or holds a
character other than letters, digits and `._/-` (ssh splits its options on
spaces and expands `%` and `~` in them), the directory is
`/tmp/cfgmgmt-ssh-<uid>` instead. `/tmp` is also used when `TMPDIR` is not owned
by you or root, or when other users can write to it and it lacks the sticky bit
`/tmp` has: they could otherwise rename the socket directory away and put their
own in its place. Only `TMPDIR` itself is checked, not the directories above it.
Pinned host keys and a key given as content (below) are kept in the same
directory. Files the models stage on the remote host still go to the remote
`/tmp`.

## Captured output is stored as data

`exec`, `debug_exec` and `debug_file` record what the remote host printed or
held (command stdout and stderr, file content), and `docker_container`'s `logs`
records container output. That is their purpose: the data is there for CEL
expressions and workflows to use. It is stored like any other resource, not as a
secret, so do not point these models at secrets (a key file, `/etc/shadow`, a
command that prints a token). Log lines never include it. Commands themselves
are stored in the `exec` state, and a container's command in the
`docker_container` state, so do not write secrets into the command text.

## Reports

Three reports ship with the extension. They run only when you ask for them:

| Report                            | Scope    | Shows                                                        |
| --------------------------------- | -------- | ------------------------------------------------------------ |
| `@swamp/cfgmgmt-state`            | method   | Compliance status, changes and arguments of a check or apply |
| `@swamp/cfgmgmt-node-state`       | method   | Facts gathered by `@swamp/cfgmgmt/node`                      |
| `@swamp/cfgmgmt-workflow-summary` | workflow | Compliance of every step in a workflow run, grouped by job   |

Require them on a definition or a workflow:

```yaml
# models/motd.yaml
reports:
  require:
    - "@swamp/cfgmgmt-state"
```

```yaml
# workflows/converge.yaml
reports:
  require:
    - "@swamp/cfgmgmt-workflow-summary"
```

## Moving from @adam/cfgmgmt

This extension was previously published as `@adam/cfgmgmt`. The models are the
same; only the type prefix changed. Update existing definitions with:

```bash
grep -rl '@adam/cfgmgmt/' models/ | xargs sed -i.bak 's#@adam/cfgmgmt/#@swamp/cfgmgmt/#g'
swamp extension pull @swamp/cfgmgmt
```

## Development

```bash
deno task check
deno task lint
deno task fmt:check
deno task test
```

# Reference

The `@swamp/cfgmgmt` extension models manage remote Linux and macOS systems over
SSH. Every model follows the **check/apply** pattern:

- **check** — inspect the remote system and report whether the resource is
  already in the desired state (dry-run, no changes made).
- **apply** — converge the resource to the desired state, only making the
  changes that `check` would have reported.

Both methods are idempotent. Running `apply` twice in a row produces no changes
on the second run.

## Status values

Every model writes a `status` field to its output. The four possible values are:

| Status          | Meaning                                                          |
| --------------- | ---------------------------------------------------------------- |
| `compliant`     | Resource already matches the desired state — nothing to do       |
| `non_compliant` | Resource differs from the desired state (returned by `check`)    |
| `applied`       | Changes were made and the resource now matches the desired state |
| `failed`        | An error occurred — see the `error` field for details            |

## Package upgrade records

The `upgrade` method of `apt`, `dnf`, `pacman` and `homebrew` lists every
installed package before and after the upgrade and records the difference in
`packageChanges` on its `state` output:

| Field       | Type     | Description                                                                   |
| ----------- | -------- | ----------------------------------------------------------------------------- |
| `upgraded`  | object[] | Packages that held one version before and another after: `name`, `from`, `to` |
| `installed` | object[] | Versions the upgrade added, such as new dependencies: `name`, `version`       |
| `removed`   | object[] | Versions the upgrade removed, such as replaced packages: `name`, `version`    |

Homebrew entries also carry `kind`: `formula` or `cask`.

- Three empty lists mean the upgrade changed nothing. `changes` still reads
  `["system upgraded"]` after every successful upgrade, so read `packageChanges`
  to tell whether anything changed.
- `packageChanges` is `null` when a listing failed, so what changed is unknown.
  The upgrade itself still runs.
- A failed upgrade records what it changed before failing.
- A package counts as upgraded only when it held exactly one version before and
  one after. A package that keeps several versions side by side, such as
  installonly kernels or Homebrew kegs kept with `HOMEBREW_NO_INSTALL_CLEANUP`,
  shows each new version as installed and each dropped one as removed. A
  replaced package shows as one package removed and another installed.

What each package manager lists, and how names look:

| Model      | Listing                                     | Name                                                                       | Version                              |
| ---------- | ------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------ |
| `apt`      | `dpkg-query`, installed packages only       | multi-arch packages with architecture: `libc6:amd64`, others plain: `curl` | `2.36-9`                             |
| `dnf`      | `rpm -qa`                                   | `name.arch`: `kernel-core.x86_64`                                          | with epoch when set: `1:3.0.7-1.el9` |
| `pacman`   | `pacman -Q`                                 | `linux`                                                                    | `6.12.4-1`                           |
| `homebrew` | `brew list --versions`, casks on macOS only | `jq`                                                                       | `1.7.1`                              |

dnf names, and apt names of multi-arch packages, differ from those in their
`list` output, which leaves the architecture out. `apt-get upgrade` never
installs or removes packages, so for `apt` the `installed` and `removed` lists
are normally empty; a package removed with its configuration kept counts as
removed.

### Reading the latest of one output

The package models write every record under the node host's name: `state` from
`check`, `apply`, `refresh` and `upgrade`, and `installed` from `list`. Their
versions share that name, so the latest version may be either kind. To read the
latest of one kind, filter by spec and include `version` in the predicate, which
makes the query search every version rather than only the latest:

```bash
swamp data query 'modelName == "web-packages" && specName == "installed" && version > 0' \
  --sort createdAt:desc --limit 1 --select content --json
```

## SSH connection

All models (except `@swamp/cfgmgmt/node`, which uses its own field names) share
these connection fields:

| Field                 | Type                     | Default  | Required | Notes                                                        |
| --------------------- | ------------------------ | -------- | -------- | ------------------------------------------------------------ |
| `nodeHost`            | string                   | —        | yes      | Hostname or IP of the remote node                            |
| `nodeUser`            | string                   | `"root"` | no       | SSH username                                                 |
| `nodePort`            | number                   | `22`     | no       | SSH port                                                     |
| `nodeIdentityFile`    | string                   | —        | no       | Path to SSH private key                                      |
| `nodeIdentityContent` | string                   | —        | no       | SSH private key itself, e.g. from a vault (below); sensitive |
| `nodeHostKeys`        | string[]                 | —        | no       | Expected host public keys (below)                            |
| `nodeHostKeyPolicy`   | `pinned` \| `accept-new` | —        | no       | Whether host keys must be pinned (below)                     |

Connections are multiplexed via OpenSSH `ControlMaster` sockets, so multiple
models targeting the same host reuse a single SSH connection. Different identity
files or keys keep separate connections. A refused key, a changed host key or an
unknown hostname fails at once; an unreachable host is retried for a few
minutes. A connection that goes silent mid-run (a firewall change that drops it,
a host that disappears) is given up after about a minute, and the command
running over it fails instead of waiting forever.

**Host keys:** set `nodeHostKeys` (`sshHostKeys` on `@swamp/cfgmgmt/node`) to
the host's public keys, one OpenSSH line each, as in
`/etc/ssh/ssh_host_ed25519_key.pub`. The host must then present one of them on
every connection, or the model fails at once. The keys are checked against a
known_hosts file swamp writes for that connection in its private socket
directory, so the runner's own `~/.ssh/known_hosts` is neither read nor written,
and ssh_config `HostName` mappings cannot point the lookup at another entry. A
`KnownHostsCommand` in the runner's ssh_config is still consulted. Get the keys
from the host's provisioning (cloud-init output, an image build) or from
`ssh-keyscan` checked against a fingerprint you obtained out of band. In a
factory, put `nodeHostKeys` in `inputs` beside the other connection fields so
each host gets its own.

Without `nodeHostKeys` the models connect with
`StrictHostKeyChecking=accept-new`: a host seen for the first time has its key
accepted and stored in the runner's `known_hosts`; from then on, a key that
changes is refused.

**Requiring pinned host keys:** set `nodeHostKeyPolicy: pinned`
(`sshHostKeyPolicy` on `@swamp/cfgmgmt/node`) and a definition without
`nodeHostKeys` fails before any connection is made, instead of trusting the key
it sees first. To require it for every definition at once, set
`SWAMP_CFGMGMT_HOST_KEY_POLICY=pinned` in the environment of the process that
runs the methods: on a remote runner it has to be set there, not on the machine
that started the run. No definition can lower it, so a definition that sets the
policy to `accept-new` is then refused too. `accept-new` with `nodeHostKeys` is
refused as contradictory, and an unknown value of the variable is an error
rather than ignored. With neither set, the behaviour above is unchanged.

**SSH key from a vault:** set `nodeIdentityContent` (`sshIdentityContent` on
`@swamp/cfgmgmt/node`) to the private key itself instead of `nodeIdentityFile`
to a path; the two are mutually exclusive. The field is sensitive, so set it
from a vault expression:

```yaml
globalArguments:
  nodeHost: web-1.example.com
  nodeIdentityContent: ${{ vault.get('ops-vault', 'SSH_PRIVATE_KEY') }}
```

The key is never written to disk. When swamp opens a connection to a host, it
starts a private `ssh-agent`, loads the key over stdin, and ends the agent once
the connection is up. If swamp is killed, the agent ends too. Commands and
copies then share that connection and need no key; if it has closed by the time
one starts, that one gets an agent of its own. Only the agent's socket and the
public key are files, in an `agent-<id>` directory inside swamp's private socket
directory (`cfgmgmt-ssh-<uid>` under `TMPDIR`, or `/tmp`; see
[Local processes](#local-processes)); they can stay behind if everything is
killed at once, and are safe to delete when no run is in progress.

- The machine running swamp needs `ssh-agent` and `ssh-add` from OpenSSH 8.x or
  newer (`ssh-add -` reads the key from stdin), and `sh`. Without them the call
  fails before connecting; use `nodeIdentityFile` there. A key with a passphrase
  fails too: load it into your own agent and leave `nodeIdentityContent` unset.
- Only that key is offered to the host (`IdentitiesOnly=yes`), not keys from
  your own agent or the runner's `ssh_config`.
- Agent forwarding is off (`ForwardAgent=no`), even if the runner's `ssh_config`
  turns it on, so the target cannot use the key. To forward your own agent, for
  example to clone a private repository on the target, use `nodeIdentityFile`.
- In the rare case that the shared connection closes just as a command starts,
  the command fails with `the shared SSH connection to this host has closed`
  rather than connecting with some other key. Run it again.

`nodeIdentityFile` keeps its existing behaviour.

Versions before 2026.12.28.3 wrote the key to a `key-<id>` file in the socket
directory while a process ran, and left it there if swamp was killed. This
version does not remove those files. When no run is in progress, delete any that
you find, and consider replacing the key:

```bash
ls -l "${TMPDIR:-/tmp}"/cfgmgmt-ssh-*/key-* /tmp/cfgmgmt-ssh-*/key-*
```

## Multi-host factory pattern

Every cfgmgmt model is a **factory across hosts**. A single model definition
(e.g. `nginx-config`) can target multiple hosts, with each host's data stored
under a separate instance name keyed by the host identifier.

For most models, the instance name is `g.nodeHost` (the value of the `nodeHost`
global argument). For `@swamp/cfgmgmt/node`, it is `g.hostname`.

This means:

- `data.latest("nginx-config", "192.0.2.50")` — gets the state for one specific
  host
- `data.findBySpec("nginx-config", "state")` — gets states for ALL hosts that
  model has been run against

### Model inputs schema for connection fields

To use a model across multiple hosts, declare the connection fields as runtime
`inputs` and reference them with `${{ inputs.* }}` in `globalArguments`. This
lets workflows (or `--input` on the CLI) provide per-host values:

```yaml
type: "@swamp/cfgmgmt/dnf"
name: nginx-pkg
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages: [nginx]
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

For `@swamp/cfgmgmt/node`, the equivalent fields are `hostname` and
`sshIdentityFile`:

```yaml
type: "@swamp/cfgmgmt/node"
name: webserver
inputs:
  properties:
    hostname:
      type: string
    sshIdentityFile:
      type: string
  required: [hostname, sshIdentityFile]
globalArguments:
  hostname: ${{ inputs.hostname }}
  sshUser: deploy
  sshIdentityFile: ${{ inputs.sshIdentityFile }}
```

### forEach in workflows

A workflow step uses `forEach` to iterate over hosts and passes per-host values
via `task.inputs`:

```yaml
steps:
  - name: install-${{ self.host }}
    forEach:
      item: host
      in: ${{ inputs.hosts }}
    task:
      type: model_method
      modelIdOrName: nginx-pkg
      methodName: apply
      inputs:
        nodeHost: ${{ self.host }}
        nodeIdentityFile: /path/to/key.pem
```

After running, `swamp data list nginx-pkg` shows separate data entries per host
instead of a single `"state"` entry.

## Privilege escalation (become)

All models except `@swamp/cfgmgmt/node` and `@swamp/cfgmgmt/homebrew` support
privilege escalation via `sudo`:

| Field            | Type    | Default  | Required | Notes                                                                 |
| ---------------- | ------- | -------- | -------- | --------------------------------------------------------------------- |
| `become`         | boolean | `false`  | no       | Enable `sudo` privilege escalation                                    |
| `becomeUser`     | string  | `"root"` | no       | User to become (passed to `sudo -u`)                                  |
| `becomePassword` | string  | —        | no       | Password for `sudo -S` (marked sensitive — stored encrypted in vault) |

When `become: true`, all remote commands are wrapped with `sudo`. If
`becomePassword` is set, the password is piped to `sudo -S`; otherwise `sudo -n`
(passwordless) is used.

**Staging uploads.** Files the models write are uploaded into a fresh 0700
directory in `/tmp` and moved into place from there, already carrying the
`owner`, `group` and `mode` you asked for, so another local user never sees the
content with looser permissions. With a `becomeUser` other than root, the staged
copy is granted to that one user with `setfacl`. Hosts without it (no `acl`
package, or macOS) refuse a write whose `mode` gives others no read access, or
one marked `secret`, rather than make the staged copy readable to everyone;
other writes fall back to a 0644 copy in a 0711 directory.

`@swamp/cfgmgmt/node` does not support `become` — it connects as the SSH user
directly. `@swamp/cfgmgmt/homebrew` accepts the `become` fields in its schema
but does not use them — Homebrew forbids running as root.

**Managing files in a directory another user controls.** With `become` as root,
the file models (`file`, `template`, `copy_file`, `line`, `directory`, `link`,
`fetch`, `archive`, `git`, `certificate`) act as root on the path you give them.
If a less-trusted local user can write to that path's directory or any of its
parents (their home directory, an app directory they own), they can redirect
root's writes with a symlink. For such paths, set `becomeUser` to that
directory's owner so the work happens as them, not as root.
`@swamp/cfgmgmt/authorized_key` already does this: it reads and writes `~/.ssh`
as the account's owner, never as root.

---

## User and group names

When `user` or `group` is about to **create** an account (`useradd`,
`groupadd`), it checks the name first and refuses one that Debian's and Fedora's
own tools would refuse: anything beyond letters, digits, `_`, `.` and `-` (shell
characters, whitespace, `@`, `\`, `:`, `,`, `/`), a leading `-`, an all-digit
name, or more than 32 characters. A trailing `$` (machine accounts) is allowed,
and so are uppercase letters and a leading digit. The refusal comes after the
host is read and before anything changes, and `check` reports it as `failed`.
This matters on hosts whose `useradd` accepts almost anything (Ubuntu 24.04
creates a user named `ops$(id)`): a name with shell characters in it is a trap
for any later script that uses it unquoted.

An account that already exists is managed whatever its name, and fields that
refer to existing accounts (`user.groups`, `group.members`,
`authorized_key.user`, `cron.user`, and the file models' `owner` and `group`)
accept directory-service names such as `jdoe@corp.example.com`.

The two list fields, `user.groups` and `group.members`, also require each entry
to be one name. An entry is refused when it is empty or contains a control
character, any of `,` `:` `;` `|` `<` `>` `*` `?` `"` or a backtick, or `$(` or
`${`. The refusal comes with the input check, before anything connects to the
host. The host's tools take these lists joined with commas, so without the check
the single entry `docker,sudo` would name two groups: write `[docker, sudo]`.

The `owner` and `group` fields of the file models take a name or a numeric id. A
numeric id is compared with, and reported as, the path's numeric owner or group
(leading zeros do not matter), so `owner: "1000"` converges like a name does.

---

## @swamp/cfgmgmt/node

Gather system facts from a remote node.

### Fields

| Field                | Type                     | Default  | Required | Notes                                                |
| -------------------- | ------------------------ | -------- | -------- | ---------------------------------------------------- |
| `hostname`           | string                   | —        | yes      | Hostname or IP of the remote node                    |
| `sshUser`            | string                   | `"root"` | no       | SSH username                                         |
| `sshPort`            | number                   | `22`     | no       | SSH port                                             |
| `sshIdentityFile`    | string                   | —        | no       | Path to SSH private key                              |
| `sshIdentityContent` | string                   | —        | no       | SSH private key itself, e.g. from a vault; sensitive |
| `sshHostKeys`        | string[]                 | —        | no       | Expected host public keys                            |
| `sshHostKeyPolicy`   | `pinned` \| `accept-new` | —        | no       | Whether host keys must be pinned                     |

> **Note:** This model uses `hostname`/`sshUser`/`sshPort`/`sshIdentityFile` —
> not the `nodeHost`/`nodeUser` convention used by other cfgmgmt models.

### Methods

| Method   | Description                              |
| -------- | ---------------------------------------- |
| `gather` | SSH to the node and collect system facts |

### Output — `info`

| Field             | Type     | Description                                                                                   |
| ----------------- | -------- | --------------------------------------------------------------------------------------------- |
| `hostname`        | string   | System hostname (from `hostname` command)                                                     |
| `os`              | string   | OS identifier (e.g. `fedora`, `ubuntu`, `arch`)                                               |
| `osVersion`       | string   | OS version (e.g. `41`, `24.04`)                                                               |
| `arch`            | string   | CPU architecture (e.g. `x86_64`, `aarch64`)                                                   |
| `kernel`          | string   | Kernel version                                                                                |
| `packageManagers` | string[] | Detected package managers (`pacman`, `apt`, `dnf`, `yum`, `homebrew`, `nix`, `zypper`, `apk`) |
| `gatheredAt`      | string   | ISO 8601 timestamp of when facts were gathered                                                |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/node"
name: webserver
globalArguments:
  hostname: "192.0.2.50"
  sshUser: deploy
  sshIdentityFile: /home/deploy/.ssh/id_ed25519
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/node"
name: webserver
inputs:
  properties:
    hostname:
      type: string
    sshIdentityFile:
      type: string
  required: [hostname, sshIdentityFile]
globalArguments:
  hostname: ${{ inputs.hostname }}
  sshUser: deploy
  sshIdentityFile: ${{ inputs.sshIdentityFile }}
```

---

## @swamp/cfgmgmt/file

Manage files on a remote node — create, update content, set
ownership/permissions, or remove.

### Fields

| Field             | Type    | Default | Required | Notes                                                                                                                                              |
| ----------------- | ------- | ------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path`            | string  | —       | yes      | Absolute path of the file on the remote node                                                                                                       |
| `ensure`          | enum    | —       | yes      | `"present"` or `"absent"`                                                                                                                          |
| `content`         | string  | —       | no       | Desired file content (only when `ensure: present`). When omitted, a missing file is created empty and an existing file's content is left alone     |
| `owner`           | string  | —       | no       | File owner — a name or numeric id (see [User and group names](#user-and-group-names))                                                              |
| `group`           | string  | —       | no       | File group — a name or numeric id (see [User and group names](#user-and-group-names))                                                              |
| `mode`            | string  | —       | no       | File permissions in octal (e.g. `"0644"`)                                                                                                          |
| `secret`          | boolean | `false` | no       | The content is a secret: `current.contentSha256` is not stored, and staging never exposes it (see [Staging uploads](#privilege-escalation-become)) |
| _(SSH fields)_    |         |         |          | See [SSH connection](#ssh-connection)                                                                                                              |
| _(become fields)_ |         |         |          | See [Privilege escalation](#privilege-escalation-become)                                                                                           |

### Methods

| Method  | Description                                              |
| ------- | -------------------------------------------------------- |
| `check` | Check if the file matches the desired state (dry-run)    |
| `apply` | Create/update/remove the file to match the desired state |

### Output — `state`

| Field                   | Type     | Description                                          |
| ----------------------- | -------- | ---------------------------------------------------- |
| `path`                  | string   | File path                                            |
| `ensure`                | string   | `"present"` or `"absent"`                            |
| `status`                | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`        | boolean  | Whether the file currently exists                    |
| `current.isFile`        | boolean  | Whether the path is a regular file                   |
| `current.owner`         | string?  | Current file owner                                   |
| `current.group`         | string?  | Current file group                                   |
| `current.mode`          | string?  | Current permissions (e.g. `"0644"`)                  |
| `current.contentSha256` | string?  | SHA-256 hash of current content; null with `secret`  |
| `changes`               | string[] | List of changes detected or applied                  |
| `error`                 | string?  | Error message if status is `failed`                  |
| `timestamp`             | string   | ISO 8601 timestamp                                   |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/file"
name: nginx-config
globalArguments:
  path: /etc/nginx/nginx.conf
  ensure: present
  content: |
    worker_processes auto;
    events { worker_connections 1024; }
    http {
      include /etc/nginx/conf.d/*.conf;
    }
  owner: root
  group: root
  mode: "0644"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/file"
name: nginx-config
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  path: /etc/nginx/nginx.conf
  ensure: present
  content: |
    worker_processes auto;
    events { worker_connections 1024; }
    http {
      include /etc/nginx/conf.d/*.conf;
    }
  owner: root
  group: root
  mode: "0644"
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/template

Render an EJS template with variables and deploy the result to a remote node —
create, update, set ownership/permissions, or remove.

EJS's default HTML escaping is disabled (`<%= var %>` does plain string
interpolation), since this model generates config files, not HTML.

### Fields

| Field             | Type    | Default | Required | Notes                                                                                                                                              |
| ----------------- | ------- | ------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path`            | string  | —       | yes      | Absolute path of the file on the remote node                                                                                                       |
| `ensure`          | enum    | —       | yes      | `"present"` or `"absent"`                                                                                                                          |
| `template`        | string  | —       | no       | EJS template string. Required when `ensure: present`                                                                                               |
| `variables`       | object  | `{}`    | no       | Key-value map passed to the EJS template                                                                                                           |
| `owner`           | string  | —       | no       | File owner — a name or numeric id (see [User and group names](#user-and-group-names))                                                              |
| `group`           | string  | —       | no       | File group — a name or numeric id (see [User and group names](#user-and-group-names))                                                              |
| `mode`            | string  | —       | no       | File permissions in octal (e.g. `"0644"`)                                                                                                          |
| `secret`          | boolean | `false` | no       | The content is a secret: `current.contentSha256` is not stored, and staging never exposes it (see [Staging uploads](#privilege-escalation-become)) |
| _(SSH fields)_    |         |         |          | See [SSH connection](#ssh-connection)                                                                                                              |
| _(become fields)_ |         |         |          | See [Privilege escalation](#privilege-escalation-become)                                                                                           |

### Methods

| Method  | Description                                                               |
| ------- | ------------------------------------------------------------------------- |
| `check` | Render template and check if the result matches the remote file (dry-run) |
| `apply` | Render template and create/update/remove the file to match                |

### Output — `state`

| Field                   | Type     | Description                                          |
| ----------------------- | -------- | ---------------------------------------------------- |
| `path`                  | string   | File path                                            |
| `ensure`                | string   | `"present"` or `"absent"`                            |
| `status`                | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`        | boolean  | Whether the file currently exists                    |
| `current.isFile`        | boolean  | Whether the path is a regular file                   |
| `current.owner`         | string?  | Current file owner                                   |
| `current.group`         | string?  | Current file group                                   |
| `current.mode`          | string?  | Current permissions (e.g. `"0644"`)                  |
| `current.contentSha256` | string?  | SHA-256 hash of current content; null with `secret`  |
| `changes`               | string[] | List of changes detected or applied                  |
| `error`                 | string?  | Error message if status is `failed`                  |
| `timestamp`             | string   | ISO 8601 timestamp                                   |

### EJS syntax

| Syntax           | Meaning                                                          |
| ---------------- | ---------------------------------------------------------------- |
| `<%= expr %>`    | Output the value (no HTML escaping — plain interpolation)        |
| `<% code %>`     | Execute JavaScript (loops, conditionals)                         |
| `<%# comment %>` | Comment (not included in output)                                 |
| `<%_ code %>`    | Same as `<% %>` but strips all leading whitespace before the tag |
| `<% code -%>`    | Strip the newline after the tag                                  |
| `<% code _%>`    | Strip all trailing whitespace after the tag                      |

#### Whitespace control

Control tags like `<% for (...) { %>` occupy a line by themselves, which leaves
a blank line in the output. Use the `-%>` closing to eat that newline:

```
<% for (const upstream of upstreams) { -%>
upstream <%= upstream %>;
<% } -%>
```

Without `-%>`, the output would have blank lines around each `upstream` line.
With it:

```
upstream 198.51.100.10:8080;
upstream 198.51.100.11:8080;
```

You can combine leading and trailing whitespace stripping in the same tag —
`<%_` on the open side and `-%>` or `_%>` on the close side. Use `-%>` (strip
newline) for most cases; use `_%>` (strip all trailing whitespace) when you need
to collapse indentation too.

### Example — single host

```yaml
type: "@swamp/cfgmgmt/template"
name: nginx-site-config
globalArguments:
  path: /etc/nginx/conf.d/mysite.conf
  ensure: present
  template: |
    server {
        listen <%= port %>;
        server_name <%= hostname %>;
        <% for (const upstream of upstreams) { %>
        location /api {
            proxy_pass http://<%= upstream %>;
        }
        <% } %>
    }
  variables:
    port: 8080
    hostname: web1.example.com
    upstreams:
      - 198.51.100.10:8080
      - 198.51.100.11:8080
  owner: root
  group: root
  mode: "0644"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — with CEL data wiring

```yaml
type: "@swamp/cfgmgmt/template"
name: nginx-site-config
globalArguments:
  path: /etc/nginx/conf.d/mysite.conf
  ensure: present
  template: |
    server {
        listen <%= port %>;
        server_name <%= hostname %>;
    }
  variables:
    port: ${{ data.latest("app-config", self.nodeHost).attributes.port }}
    hostname: ${{ data.latest("node", self.nodeHost).attributes.fqdn }}
  owner: root
  group: root
  mode: "0644"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/directory

Manage directories on a remote node — create with ownership/permissions, or
remove.

### Fields

| Field             | Type   | Default | Required | Notes                                                                                      |
| ----------------- | ------ | ------- | -------- | ------------------------------------------------------------------------------------------ |
| `path`            | string | —       | yes      | Absolute path of the directory                                                             |
| `ensure`          | enum   | —       | yes      | `"present"` or `"absent"`                                                                  |
| `owner`           | string | —       | no       | Directory owner — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `group`           | string | —       | no       | Directory group — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `mode`            | string | —       | no       | Directory permissions in octal (e.g. `"0755"`)                                             |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                                                      |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become)                                   |

### Methods

| Method  | Description                                                |
| ------- | ---------------------------------------------------------- |
| `check` | Check if the directory matches the desired state (dry-run) |
| `apply` | Create/remove the directory to match the desired state     |

### Output — `state`

| Field                 | Type     | Description                                          |
| --------------------- | -------- | ---------------------------------------------------- |
| `path`                | string   | Directory path                                       |
| `ensure`              | string   | `"present"` or `"absent"`                            |
| `status`              | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`      | boolean  | Whether the directory currently exists               |
| `current.isDirectory` | boolean  | Whether the path is a directory                      |
| `current.owner`       | string?  | Current owner                                        |
| `current.group`       | string?  | Current group                                        |
| `current.mode`        | string?  | Current permissions                                  |
| `changes`             | string[] | List of changes detected or applied                  |
| `error`               | string?  | Error message if status is `failed`                  |
| `timestamp`           | string   | ISO 8601 timestamp                                   |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/directory"
name: app-dirs
globalArguments:
  path: /var/www/myapp
  ensure: present
  owner: www-data
  group: www-data
  mode: "0755"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/directory"
name: app-dirs
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  path: /var/www/myapp
  ensure: present
  owner: www-data
  group: www-data
  mode: "0755"
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/link

Manage symbolic links on a remote node.

### Fields

| Field             | Type   | Default | Required | Notes                                                                                    |
| ----------------- | ------ | ------- | -------- | ---------------------------------------------------------------------------------------- |
| `path`            | string | —       | yes      | Path where the symlink should exist                                                      |
| `ensure`          | enum   | —       | yes      | `"present"` or `"absent"`                                                                |
| `target`          | string | —       | no       | Target the symlink should point to (required when `ensure: present`)                     |
| `owner`           | string | —       | no       | Symlink owner — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `group`           | string | —       | no       | Symlink group — a name or numeric id (see [User and group names](#user-and-group-names)) |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                                                    |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become)                                 |

### Methods

| Method  | Description                                                 |
| ------- | ----------------------------------------------------------- |
| `check` | Check if the symlink matches the desired state (dry-run)    |
| `apply` | Create/update/remove the symlink to match the desired state |

### Output — `state`

| Field                | Type     | Description                                          |
| -------------------- | -------- | ---------------------------------------------------- |
| `path`               | string   | Symlink path                                         |
| `ensure`             | string   | `"present"` or `"absent"`                            |
| `status`             | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`     | boolean  | Whether something exists at the path                 |
| `current.isLink`     | boolean  | Whether the path is a symbolic link                  |
| `current.linkTarget` | string?  | Current symlink target                               |
| `current.owner`      | string?  | Current owner                                        |
| `current.group`      | string?  | Current group                                        |
| `changes`            | string[] | List of changes detected or applied                  |
| `error`              | string?  | Error message if status is `failed`                  |
| `timestamp`          | string   | ISO 8601 timestamp                                   |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/link"
name: current-release
globalArguments:
  path: /var/www/myapp/current
  ensure: present
  target: /var/www/myapp/releases/v2.1.0
  owner: www-data
  group: www-data
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/link"
name: current-release
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  path: /var/www/myapp/current
  ensure: present
  target: /var/www/myapp/releases/v2.1.0
  owner: www-data
  group: www-data
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/exec

Run an arbitrary command on a remote node with optional guard conditions.

### Fields

| Field             | Type   | Default | Required | Notes                                                    |
| ----------------- | ------ | ------- | -------- | -------------------------------------------------------- |
| `command`         | string | —       | yes      | The command to execute                                   |
| `onlyIf`          | string | —       | no       | Guard: only run if this command exits 0                  |
| `notIf`           | string | —       | no       | Guard: skip if this command exits 0                      |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become) |

The `onlyIf` and `notIf` guards make `exec` idempotent. If the guard skips the
command, the status is `compliant`. Both guards are evaluated with `become` if
enabled.

### Methods

| Method  | Description                                                                    |
| ------- | ------------------------------------------------------------------------------ |
| `check` | Evaluate guards and report whether the command would run (does not execute it) |
| `apply` | Evaluate guards and execute the command if they pass                           |

### Output — `state`

| Field       | Type     | Description                                          |
| ----------- | -------- | ---------------------------------------------------- |
| `command`   | string   | The command that was (or would be) executed          |
| `status`    | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `stdout`    | string   | Standard output from the command                     |
| `stderr`    | string   | Standard error from the command                      |
| `exitCode`  | number   | Exit code of the command                             |
| `changes`   | string[] | List of changes (contains the command if it ran)     |
| `error`     | string?  | Error message if status is `failed`                  |
| `timestamp` | string   | ISO 8601 timestamp                                   |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/exec"
name: reload-nginx
globalArguments:
  command: "nginx -s reload"
  onlyIf: "nginx -t"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/exec"
name: reload-nginx
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  command: "nginx -s reload"
  onlyIf: "nginx -t"
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/systemd

Manage systemd services — enable/disable, start/stop, deploy and remove unit
files, restart, and fetch logs.

### Fields

| Field             | Type    | Default | Required | Notes                                                                            |
| ----------------- | ------- | ------- | -------- | -------------------------------------------------------------------------------- |
| `service`         | string  | —       | yes      | Service name (e.g. `nginx` or `nginx.service`)                                   |
| `ensure`          | enum    | —       | no       | `"running"`, `"stopped"` or `"absent"` (see [Removing a unit](#removing-a-unit)) |
| `enabled`         | boolean | —       | no       | Whether the service should be enabled at boot                                    |
| `unitFile`        | string  | —       | no       | Full content of a systemd unit file to deploy to `/etc/systemd/system/`          |
| _(SSH fields)_    |         |         |          | See [SSH connection](#ssh-connection)                                            |
| _(become fields)_ |         |         |          | See [Privilege escalation](#privilege-escalation-become)                         |

When `unitFile` is provided, `apply` writes it to
`/etc/systemd/system/<service>` (appending `.service` if the name has no suffix)
and runs `systemctl daemon-reload`.

### Start, restart and enable are checked

`systemctl start` and `systemctl restart` succeed once systemd has started the
job, so a service whose program cannot run, or that exits at once, is reported
as started and fails just after. After a start (`apply`) or a `restart` that
succeeded, the unit is read, then read again 3 seconds later (waiting up to 30
seconds more while it is still activating). The step fails, naming the unit's
state, when either read shows it `failed` or restarting in a loop, when its
restart count rose, or when its last result is not `success`. A oneshot unit
that finished successfully passes. A unit that fails later than the wait is not
caught.

After `systemctl enable` succeeded, a unit left in any other state, such as
`static`, `disabled` or `masked`, fails the step. A `static` unit has no
`[Install]` section and cannot be enabled: leave `enabled` unset for it. States
an enable that worked can leave are accepted, such as `generated` (a SysV script
enabled through `systemd-sysv-install`) and `indirect` (an `[Install]` section
with only `Also=`).

### Removing a unit

`ensure: absent` takes a unit off the host. `apply` disables it if it is enabled
or linked (with `--runtime` for a runtime enablement), stops it unless it is
already inactive or failed (so a unit in a restart loop, reloading or shutting
down is stopped too), deletes its unit file from `/etc/systemd/system/` if there
is one and runs `systemctl daemon-reload`, then runs `systemctl reset-failed` if
the unit is failed at that point (including a service that exited non-zero when
it was stopped). `check` reports the same changes without acting (it cannot
foresee a failed state the stop itself causes), and a second `apply` is
`compliant`.

- If stopping or disabling fails, `apply` records the failure and keeps the unit
  file, so a unit that may still be running stays under systemd's control.

- `ensure: absent` cannot be combined with `enabled: true` or `unitFile`; the
  method fails before connecting.
- Only the unit file under `/etc/systemd/system/` is deleted. A unit installed
  by a package (under `/usr/lib/systemd/system/`) is stopped and disabled, but
  its file stays; remove the package to remove it.
- Drop-in directories (`/etc/systemd/system/<unit>.d/`) are left alone, since
  other models (`file`, `template`, `directory`) may manage them.
- A unit in the `indirect` state is not disabled: `systemctl disable` on it
  disables the units its `Also=` names, which this definition does not manage.
- If `systemctl show` fails or reports no state (for example, sudo is refused),
  the method fails before anything is stopped or removed.
- A mask (`/etc/systemd/system/<unit>` linked to `/dev/null`) is left in place:
  removing it would let a packaged unit start again. A dangling symlink at that
  path is removed.
- `service` must be a valid unit name (letters, digits, `:`, `_`, `.`, `@`, `\`
  or `-`, not starting with `.` or `-`, no `..`), so the unit file path cannot
  leave `/etc/systemd/system/`.

### Methods

| Method    | Description                                                                         |
| --------- | ----------------------------------------------------------------------------------- |
| `check`   | Check if the service matches the desired state (dry-run)                            |
| `apply`   | Converge service state — deploy or remove the unit file, enable/disable, start/stop |
| `restart` | Restart the service (imperative — always runs, does not check first)                |
| `logs`    | Fetch recent journal logs for the service                                           |

The `logs` method accepts one argument:

| Argument | Type   | Default | Description                      |
| -------- | ------ | ------- | -------------------------------- |
| `lines`  | number | `100`   | Number of journal lines to fetch |

### Output — `state`

| Field             | Type     | Description                                          |
| ----------------- | -------- | ---------------------------------------------------- |
| `service`         | string   | Service name                                         |
| `status`          | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.loaded`  | boolean  | Whether the unit is loaded                           |
| `current.active`  | string   | Active state (e.g. `active`, `inactive`, `failed`)   |
| `current.enabled` | string   | Unit file state (e.g. `enabled`, `disabled`)         |
| `changes`         | string[] | List of changes detected or applied                  |
| `error`           | string?  | Error message if status is `failed`                  |
| `timestamp`       | string   | ISO 8601 timestamp                                   |

### Output — `logs`

| Field       | Type   | Description        |
| ----------- | ------ | ------------------ |
| `service`   | string | Service name       |
| `output`    | string | Journal log output |
| `timestamp` | string | ISO 8601 timestamp |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/systemd"
name: nginx-service
globalArguments:
  service: nginx
  ensure: running
  enabled: true
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/systemd"
name: nginx-service
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  service: nginx
  ensure: running
  enabled: true
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

### Example — removing a service and its timer

A timer and the service it starts are two definitions. Remove the timer first,
so it cannot fire against a service that is already gone:

```yaml
type: "@swamp/cfgmgmt/systemd"
name: backup-timer
globalArguments:
  service: backup.timer
  ensure: absent
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

```yaml
type: "@swamp/cfgmgmt/systemd"
name: backup-service
globalArguments:
  service: backup.service
  ensure: absent
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

```yaml
name: remove-backup
description: Remove the backup timer, then its service
jobs:
  - name: timer
    steps:
      - name: remove-timer
        task:
          type: model_method
          modelIdOrName: backup-timer
          methodName: apply
  - name: service
    dependsOn:
      - job: timer
        condition:
          type: succeeded
    steps:
      - name: remove-service
        task:
          type: model_method
          modelIdOrName: backup-service
          methodName: apply
version: 1
```

---

## @swamp/cfgmgmt/dnf

Manage packages on Fedora/RHEL systems using `dnf`.

### Fields

| Field             | Type     | Default     | Required | Notes                                                                                         |
| ----------------- | -------- | ----------- | -------- | --------------------------------------------------------------------------------------------- |
| `packages`        | string[] | `[]`        | no       | Package names to manage                                                                       |
| `ensure`          | enum     | `"present"` | no       | `"present"` to install, `"absent"` to remove                                                  |
| `version`         | string   | —           | no       | Pin to a specific package version (e.g. `1.24.0-1.el9`). Applies to all packages in the list. |
| _(SSH fields)_    |          |             |          | See [SSH connection](#ssh-connection)                                                         |
| _(become fields)_ |          |             |          | See [Privilege escalation](#privilege-escalation-become)                                      |

### Methods

| Method    | Description                                                      |
| --------- | ---------------------------------------------------------------- |
| `check`   | Check if packages match the desired state without modifying      |
| `apply`   | Install or remove packages to match the desired state            |
| `refresh` | Refresh the dnf package metadata (`dnf makecache`)               |
| `upgrade` | Upgrade all installed packages (`dnf upgrade -y`)                |
| `list`    | List all installed packages (writes to the `installed` resource) |

### Output — `state`

| Field            | Type      | Description                                                             |
| ---------------- | --------- | ----------------------------------------------------------------------- |
| `status`         | enum      | `compliant`, `non_compliant`, `applied`, or `failed`                    |
| `packages`       | object[]? | Per-package status: `name`, `installed` (boolean), `version`            |
| `changes`        | string[]  | List of changes (e.g. `"install nginx"`)                                |
| `packageChanges` | object?   | `upgrade` only: see [Package upgrade records](#package-upgrade-records) |
| `stdout`         | string    | Command output                                                          |
| `stderr`         | string    | Command error output                                                    |
| `error`          | string?   | Error message if status is `failed`                                     |
| `timestamp`      | string    | ISO 8601 timestamp                                                      |

### Output — `installed`

| Field       | Type     | Description                               |
| ----------- | -------- | ----------------------------------------- |
| `packages`  | object[] | All installed packages: `name`, `version` |
| `count`     | number   | Total number of installed packages        |
| `timestamp` | string   | ISO 8601 timestamp                        |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/dnf"
name: web-packages
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/dnf"
name: web-packages
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/apt

Manage packages on Debian/Ubuntu systems using `apt`.

### Fields

| Field             | Type     | Default     | Required | Notes                                                                                                                                                                                                                                                         |
| ----------------- | -------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages`        | string[] | `[]`        | no       | Package names to manage                                                                                                                                                                                                                                       |
| `ensure`          | enum     | `"present"` | no       | `"present"` to install, `"absent"` to remove                                                                                                                                                                                                                  |
| `version`         | string   | —           | no       | Pin to a specific package version (e.g. `1.24.0-1ubuntu1`). Applies to all packages in the list.                                                                                                                                                              |
| `updateCache`     | boolean  | `false`     | no       | Run `apt-get update` before `apply` installs anything, so a fresh machine with an empty or stale package index installs in one step. Skipped when nothing needs installing; never run by `check`. A failed update fails `apply` before anything is installed. |
| _(SSH fields)_    |          |             |          | See [SSH connection](#ssh-connection)                                                                                                                                                                                                                         |
| _(become fields)_ |          |             |          | See [Privilege escalation](#privilege-escalation-become)                                                                                                                                                                                                      |

### Methods

| Method    | Description                                                      |
| --------- | ---------------------------------------------------------------- |
| `check`   | Check if packages match the desired state without modifying      |
| `apply`   | Install or remove packages to match the desired state            |
| `refresh` | Update the apt package database (`apt-get update`)               |
| `upgrade` | Upgrade all installed packages (`apt-get upgrade -y`)            |
| `list`    | List all installed packages (writes to the `installed` resource) |

### Output — `state`

| Field            | Type      | Description                                                             |
| ---------------- | --------- | ----------------------------------------------------------------------- |
| `status`         | enum      | `compliant`, `non_compliant`, `applied`, or `failed`                    |
| `packages`       | object[]? | Per-package status: `name`, `installed` (boolean), `version`            |
| `changes`        | string[]  | List of changes (e.g. `"install nginx"`)                                |
| `packageChanges` | object?   | `upgrade` only: see [Package upgrade records](#package-upgrade-records) |
| `stdout`         | string    | Command output                                                          |
| `stderr`         | string    | Command error output                                                    |
| `error`          | string?   | Error message if status is `failed`                                     |
| `timestamp`      | string    | ISO 8601 timestamp                                                      |

### Output — `installed`

| Field       | Type     | Description                               |
| ----------- | -------- | ----------------------------------------- |
| `packages`  | object[] | All installed packages: `name`, `version` |
| `count`     | number   | Total number of installed packages        |
| `timestamp` | string   | ISO 8601 timestamp                        |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/apt"
name: web-packages
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/apt"
name: web-packages
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/pacman

Manage packages on Arch Linux systems using `pacman`.

### Fields

| Field             | Type     | Default     | Required | Notes                                                    |
| ----------------- | -------- | ----------- | -------- | -------------------------------------------------------- |
| `packages`        | string[] | `[]`        | no       | Package names to manage                                  |
| `ensure`          | enum     | `"present"` | no       | `"present"` to install, `"absent"` to remove             |
| _(SSH fields)_    |          |             |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |          |             |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method    | Description                                                      |
| --------- | ---------------------------------------------------------------- |
| `check`   | Check if packages match the desired state without modifying      |
| `apply`   | Install or remove packages to match the desired state            |
| `refresh` | Update the pacman package database (`pacman -Sy`)                |
| `upgrade` | Upgrade all installed packages (`pacman -Syu --noconfirm`)       |
| `list`    | List all installed packages (writes to the `installed` resource) |

### Output — `state`

| Field            | Type      | Description                                                             |
| ---------------- | --------- | ----------------------------------------------------------------------- |
| `status`         | enum      | `compliant`, `non_compliant`, `applied`, or `failed`                    |
| `packages`       | object[]? | Per-package status: `name`, `installed` (boolean), `version`            |
| `changes`        | string[]  | List of changes (e.g. `"install nginx"`)                                |
| `packageChanges` | object?   | `upgrade` only: see [Package upgrade records](#package-upgrade-records) |
| `stdout`         | string    | Command output                                                          |
| `stderr`         | string    | Command error output                                                    |
| `error`          | string?   | Error message if status is `failed`                                     |
| `timestamp`      | string    | ISO 8601 timestamp                                                      |

### Output — `installed`

| Field       | Type     | Description                               |
| ----------- | -------- | ----------------------------------------- |
| `packages`  | object[] | All installed packages: `name`, `version` |
| `count`     | number   | Total number of installed packages        |
| `timestamp` | string   | ISO 8601 timestamp                        |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/pacman"
name: web-packages
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/pacman"
name: web-packages
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages:
    - nginx
    - certbot
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

---

## @swamp/cfgmgmt/homebrew

Manage packages on macOS using Homebrew.

> **Note:** Homebrew forbids running as root. The `become` fields are accepted
> in the schema but ignored — all commands run as the SSH user directly.

### Fields

| Field            | Type     | Default     | Required | Notes                                        |
| ---------------- | -------- | ----------- | -------- | -------------------------------------------- |
| `packages`       | string[] | `[]`        | no       | Formula names to manage                      |
| `ensure`         | enum     | `"present"` | no       | `"present"` to install, `"absent"` to remove |
| _(SSH fields)_   |          |             |          | See [SSH connection](#ssh-connection)        |
| `become`         | boolean  | `false`     | no       | Accepted but ignored (brew forbids root)     |
| `becomeUser`     | string   | `"root"`    | no       | Accepted but ignored                         |
| `becomePassword` | string   | —           | no       | Accepted but ignored                         |

### Methods

| Method    | Description                                                      |
| --------- | ---------------------------------------------------------------- |
| `check`   | Check if packages match the desired state without modifying      |
| `apply`   | Install or remove packages to match the desired state            |
| `refresh` | Update the Homebrew package database (`brew update`)             |
| `upgrade` | Upgrade all installed formulae and casks (`brew upgrade`)        |
| `list`    | List all installed formulae (writes to the `installed` resource) |

### Output — `state`

| Field            | Type      | Description                                                             |
| ---------------- | --------- | ----------------------------------------------------------------------- |
| `status`         | enum      | `compliant`, `non_compliant`, `applied`, or `failed`                    |
| `packages`       | object[]? | Per-package status: `name`, `installed` (boolean), `version`            |
| `changes`        | string[]  | List of changes (e.g. `"install jq"`)                                   |
| `packageChanges` | object?   | `upgrade` only: see [Package upgrade records](#package-upgrade-records) |
| `stdout`         | string    | Command output                                                          |
| `stderr`         | string    | Command error output                                                    |
| `error`          | string?   | Error message if status is `failed`                                     |
| `timestamp`      | string    | ISO 8601 timestamp                                                      |

### Output — `installed`

| Field       | Type     | Description                               |
| ----------- | -------- | ----------------------------------------- |
| `packages`  | object[] | All installed packages: `name`, `version` |
| `count`     | number   | Total number of installed packages        |
| `timestamp` | string   | ISO 8601 timestamp                        |

### Example — single host

```yaml
type: "@swamp/cfgmgmt/homebrew"
name: dev-tools
globalArguments:
  packages:
    - jq
    - ripgrep
  ensure: present
  nodeHost: "192.0.2.100"
  nodeUser: deploy
```

### Example — multi-host (with inputs)

```yaml
type: "@swamp/cfgmgmt/homebrew"
name: dev-tools
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages:
    - jq
    - ripgrep
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
```

---

## @swamp/cfgmgmt/hostname

Set the system hostname on a remote node.

### Fields

| Field             | Type   | Default | Required | Notes                                                    |
| ----------------- | ------ | ------- | -------- | -------------------------------------------------------- |
| `name`            | string | —       | yes      | Desired system hostname                                  |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                       |
| ------- | ------------------------------------------------- |
| `check` | Check if hostname matches desired state (dry-run) |
| `apply` | Set the system hostname to the desired value      |

### Output — `state`

| Field                 | Type     | Description                                          |
| --------------------- | -------- | ---------------------------------------------------- |
| `name`                | string   | Desired hostname                                     |
| `status`              | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.hostname`    | string?  | Current live hostname                                |
| `current.etcHostname` | string?  | Current contents of /etc/hostname                    |
| `changes`             | string[] | List of changes detected or applied                  |
| `error`               | string?  | Error message if status is `failed`                  |
| `timestamp`           | string   | ISO 8601 timestamp                                   |

Uses `hostnamectl set-hostname` on systemd systems, falls back to writing
`/etc/hostname` + `hostname` command.

### Example

```yaml
type: "@swamp/cfgmgmt/hostname"
name: set-hostname
globalArguments:
  name: web-01.example.com
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/timezone

Set the system timezone on a remote node.

### Fields

| Field             | Type   | Default | Required | Notes                                                    |
| ----------------- | ------ | ------- | -------- | -------------------------------------------------------- |
| `timezone`        | string | —       | yes      | IANA timezone (e.g. `"America/New_York"`)                |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                       |
| ------- | ------------------------------------------------- |
| `check` | Check if timezone matches desired state (dry-run) |
| `apply` | Set the system timezone to the desired value      |

### Output — `state`

| Field               | Type     | Description                                          |
| ------------------- | -------- | ---------------------------------------------------- |
| `timezone`          | string   | Desired timezone                                     |
| `status`            | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.timezone`  | string?  | Current timezone                                     |
| `current.utcOffset` | string?  | Current UTC offset                                   |
| `changes`           | string[] | List of changes detected or applied                  |
| `error`             | string?  | Error message if status is `failed`                  |
| `timestamp`         | string   | ISO 8601 timestamp                                   |

Validates the timezone exists in `/usr/share/zoneinfo/`. Uses `timedatectl` on
systemd systems, falls back to symlink `/etc/localtime` + writing
`/etc/timezone`.

### Example

```yaml
type: "@swamp/cfgmgmt/timezone"
name: set-tz
globalArguments:
  timezone: America/New_York
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/user

Manage system users — create, modify, or remove.

### Fields

| Field             | Type     | Default | Required | Notes                                                                                        |
| ----------------- | -------- | ------- | -------- | -------------------------------------------------------------------------------------------- |
| `username`        | string   | —       | yes      | Username to manage (see [User and group names](#user-and-group-names))                       |
| `ensure`          | enum     | —       | yes      | `"present"` or `"absent"`                                                                    |
| `uid`             | number   | —       | no       | Desired UID                                                                                  |
| `gid`             | number   | —       | no       | Desired primary GID                                                                          |
| `groups`          | string[] | —       | no       | Supplementary groups, one name per entry (see [User and group names](#user-and-group-names)) |
| `home`            | string   | —       | no       | Home directory path                                                                          |
| `shell`           | string   | —       | no       | Login shell                                                                                  |
| `system`          | boolean  | —       | no       | Create as system user                                                                        |
| `managehome`      | boolean  | `false` | no       | Manage home directory (create/remove)                                                        |
| `linger`          | boolean  | —       | no       | systemd linger: the user's `systemd --user` services start at boot                           |
| `subuid`          | object   | —       | no       | `{ start, count }`: the user's one range in `/etc/subuid`                                    |
| `subgid`          | object   | —       | no       | `{ start, count }`: the user's one range in `/etc/subgid`                                    |
| _(SSH fields)_    |          |         |          | See [SSH connection](#ssh-connection)                                                        |
| _(become fields)_ |          |         |          | See [Privilege escalation](#privilege-escalation-become)                                     |

### Methods

| Method  | Description                                   |
| ------- | --------------------------------------------- |
| `check` | Check if user matches desired state (dry-run) |
| `apply` | Create, modify, or remove a system user       |

### Output — `state`

| Field            | Type      | Description                                              |
| ---------------- | --------- | -------------------------------------------------------- |
| `username`       | string    | Username                                                 |
| `ensure`         | string    | Desired state                                            |
| `status`         | enum      | `compliant`, `non_compliant`, `applied`, or `failed`     |
| `current.exists` | boolean   | Whether the user exists                                  |
| `current.uid`    | number?   | Current UID                                              |
| `current.gid`    | number?   | Current primary GID                                      |
| `current.groups` | string[]  | Current supplementary groups                             |
| `current.home`   | string?   | Current home directory                                   |
| `current.shell`  | string?   | Current login shell                                      |
| `current.linger` | boolean?  | Whether linger is enabled; `null` when not managed       |
| `current.subuid` | object[]? | The user's `/etc/subuid` ranges; `null` when not managed |
| `current.subgid` | object[]? | The user's `/etc/subgid` ranges; `null` when not managed |
| `changes`        | string[]  | List of changes detected or applied                      |
| `error`          | string?   | Error message if status is `failed`                      |
| `timestamp`      | string    | ISO 8601 timestamp                                       |

### Linger and subordinate ids

`linger`, `subuid` and `subgid` prepare a user for rootless containers (for
example Podman quadlets that must start at boot with no login session). Left
unset, they are not managed and not read.

- **`linger`** is read from `/var/lib/systemd/linger/<username>`. `apply` runs
  `loginctl enable-linger` or `loginctl disable-linger`, so the host needs
  systemd-logind. Disabling linger stops the user's `systemd --user` services
  when the user has no session open.
- **`subuid` / `subgid`** take `{ start, count }`, which is the range `start` to
  `start + count - 1` and must end at or below 4294967294. The user must hold
  exactly this one range, once. When it does not, `apply` removes every other
  range the user holds (`usermod --del-subuids` / `--del-subgids`), including
  the one `useradd` allocates on its own for a new user, then adds the declared
  one if it is missing (`--add-subuids` / `--add-subgids`), creating
  `/etc/subuid` or `/etc/subgid` first if the file is missing. A declared range
  held once is kept while other ranges are removed; one held on several lines is
  removed and added back once. When removing an overlapping range makes
  `usermod` split or trim the declared one, `apply` removes the pieces and adds
  the declared range back whole. The user holds no range between those two
  steps, so if that add fails the run fails and the user is left with no range
  until the next successful `apply`. Lines with a count of 0 are ignored. This
  needs shadow-utils 4.2 or later.
- Lines keyed by the user's numeric UID count as the user's ranges, but
  `usermod` only removes lines keyed by name. A UID-keyed line holding the
  declared range is kept; any other range `apply` cannot remove, or any other
  drift left after `apply`, fails the run instead of reporting `applied`.
- `usermod` refuses to remove a range while the user has running processes, so
  `apply` sets the ranges before it enables linger (which starts the user's
  `systemd --user` manager), and fails without enabling linger when the ranges
  could not be set. Changing the range of a user whose services are already
  running fails with `usermod`'s "currently used by process" error; stop them
  (for example with `linger: false`) first.
- Ranges are not checked for overlap with other users' ranges.
- With `ensure: absent`, `userdel` removes the user's ranges. When `linger` is
  set (to either value) and enabled, `apply` disables it and stops the user's
  `user@<uid>.service` before `userdel`, so `userdel` does not find the user
  busy and a later user of the same name does not inherit linger.

### Example

```yaml
type: "@swamp/cfgmgmt/user"
name: deploy-user
globalArguments:
  username: deploy
  ensure: present
  shell: /bin/bash
  groups: [sudo, docker]
  managehome: true
  nodeHost: "192.0.2.50"
  nodeUser: root
  become: true
```

A rootless Podman service user whose quadlet units start at boot:

```yaml
type: "@swamp/cfgmgmt/user"
name: podman-svc
globalArguments:
  username: podman-svc
  ensure: present
  managehome: true
  linger: true
  subuid: { start: 589824, count: 65536 }
  subgid: { start: 589824, count: 65536 }
  nodeHost: "192.0.2.50"
  nodeUser: root
  become: true
```

---

## @swamp/cfgmgmt/group

Manage system groups — create, modify membership, or remove.

### Fields

| Field             | Type     | Default | Required | Notes                                                                                                                     |
| ----------------- | -------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------- |
| `groupname`       | string   | —       | yes      | Group name to manage (see [User and group names](#user-and-group-names))                                                  |
| `ensure`          | enum     | —       | yes      | `"present"` or `"absent"`                                                                                                 |
| `gid`             | number   | —       | no       | Desired GID                                                                                                               |
| `members`         | string[] | —       | no       | Group members, one name per entry; replaces all supplementary members (see [User and group names](#user-and-group-names)) |
| `system`          | boolean  | —       | no       | Create as system group                                                                                                    |
| _(SSH fields)_    |          |         |          | See [SSH connection](#ssh-connection)                                                                                     |
| _(become fields)_ |          |         |          | See [Privilege escalation](#privilege-escalation-become)                                                                  |

### Methods

| Method  | Description                                    |
| ------- | ---------------------------------------------- |
| `check` | Check if group matches desired state (dry-run) |
| `apply` | Create, modify, or remove a system group       |

### Output — `state`

| Field             | Type     | Description                                          |
| ----------------- | -------- | ---------------------------------------------------- |
| `groupname`       | string   | Group name                                           |
| `ensure`          | string   | Desired state                                        |
| `status`          | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`  | boolean  | Whether the group exists                             |
| `current.gid`     | number?  | Current GID                                          |
| `current.members` | string[] | Current group members                                |
| `changes`         | string[] | List of changes detected or applied                  |
| `error`           | string?  | Error message if status is `failed`                  |
| `timestamp`       | string   | ISO 8601 timestamp                                   |

> **Note:** `getent group` only shows supplementary members — users with this
> group as their primary group are not listed in `members`.

### Example

```yaml
type: "@swamp/cfgmgmt/group"
name: app-group
globalArguments:
  groupname: appusers
  ensure: present
  members: [deploy, www-data]
  nodeHost: "192.0.2.50"
  nodeUser: root
  become: true
```

---

## @swamp/cfgmgmt/authorized_key

Manage SSH authorized keys for a user.

### Fields

| Field             | Type   | Default | Required | Notes                                                    |
| ----------------- | ------ | ------- | -------- | -------------------------------------------------------- |
| `user`            | string | —       | yes      | User whose authorized_keys file to manage                |
| `key`             | string | —       | yes      | Full SSH public key line                                 |
| `ensure`          | enum   | —       | yes      | `"present"` or `"absent"`                                |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                           |
| ------- | ----------------------------------------------------- |
| `check` | Check if key is in the authorized_keys file (dry-run) |
| `apply` | Add or remove a key from the authorized_keys file     |

### Output — `state`

| Field                        | Type     | Description                                          |
| ---------------------------- | -------- | ---------------------------------------------------- |
| `user`                       | string   | Target user                                          |
| `ensure`                     | string   | Desired state                                        |
| `status`                     | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.fileExists`         | boolean  | Whether the authorized_keys file exists              |
| `current.keyPresent`         | boolean  | Whether the key is in the file                       |
| `current.authorizedKeysPath` | string?  | Path to the authorized_keys file                     |
| `changes`                    | string[] | List of changes detected or applied                  |
| `error`                      | string?  | Error message if status is `failed`                  |
| `timestamp`                  | string   | ISO 8601 timestamp                                   |

Keys are matched by their base64 body (second field), so comments can differ
without causing re-application.

### Example

```yaml
type: "@swamp/cfgmgmt/authorized_key"
name: deploy-key
globalArguments:
  user: deploy
  key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIExample deploy@workstation"
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: root
  become: true
```

---

## @swamp/cfgmgmt/host_entry

Manage entries in `/etc/hosts`.

### Fields

| Field             | Type     | Default | Required | Notes                                                    |
| ----------------- | -------- | ------- | -------- | -------------------------------------------------------- |
| `hostname`        | string   | —       | yes      | Primary hostname for the entry                           |
| `ip`              | string   | —       | yes      | IP address                                               |
| `aliases`         | string[] | —       | no       | Additional hostname aliases                              |
| `ensure`          | enum     | —       | yes      | `"present"` or `"absent"`                                |
| _(SSH fields)_    |          |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |          |         |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                               |
| ------- | --------------------------------------------------------- |
| `check` | Check if /etc/hosts entry matches desired state (dry-run) |
| `apply` | Add, update, or remove an /etc/hosts entry                |

### Output — `state`

| Field                    | Type     | Description                                          |
| ------------------------ | -------- | ---------------------------------------------------- |
| `hostname`               | string   | Primary hostname                                     |
| `ip`                     | string   | IP address                                           |
| `ensure`                 | string   | Desired state                                        |
| `status`                 | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.entryExists`    | boolean  | Whether a matching entry exists                      |
| `current.currentIp`      | string?  | Current IP for the hostname                          |
| `current.currentAliases` | string[] | Current aliases                                      |
| `changes`                | string[] | List of changes detected or applied                  |
| `error`                  | string?  | Error message if status is `failed`                  |
| `timestamp`              | string   | ISO 8601 timestamp                                   |

Uses a read-modify-write pattern to preserve other entries and comments.

### Example

```yaml
type: "@swamp/cfgmgmt/host_entry"
name: db-host
globalArguments:
  hostname: db.example.com
  ip: "198.51.100.5"
  aliases: [database, postgres]
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/sysctl

Manage kernel parameters via sysctl, with persistence.

### Fields

| Field             | Type   | Default     | Required | Notes                                                    |
| ----------------- | ------ | ----------- | -------- | -------------------------------------------------------- |
| `key`             | string | —           | yes      | Sysctl key (e.g. `net.ipv4.ip_forward`)                  |
| `value`           | string | —           | yes      | Desired value; no line breaks or control characters      |
| `ensure`          | enum   | `"present"` | no       | `"present"` or `"absent"`                                |
| _(SSH fields)_    |        |             |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |             |          | See [Privilege escalation](#privilege-escalation-become) |

Both are checked before anything connects. `key` must be a sysctl name: segments
of letters, digits, `_`, `-`, `+` or `@`, separated by `.` or `/` (the slash
form keeps a dot inside a segment, as in `net.ipv4.conf.eth0/100.rp_filter`).
`value` may contain spaces and tabs (for multi-value keys) but no line break or
other control character: the value is written to a file in `/etc/sysctl.d`,
where text after a line break would become a second kernel setting.

### Methods

| Method  | Description                                               |
| ------- | --------------------------------------------------------- |
| `check` | Check if sysctl parameter matches desired state (dry-run) |
| `apply` | Set or remove a sysctl kernel parameter                   |

### Output — `state`

| Field                    | Type     | Description                                          |
| ------------------------ | -------- | ---------------------------------------------------- |
| `key`                    | string   | Sysctl key                                           |
| `value`                  | string   | Desired value                                        |
| `ensure`                 | string   | Desired state                                        |
| `status`                 | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.liveValue`      | string?  | Current live kernel value                            |
| `current.persisted`      | boolean  | Whether a persistence file exists                    |
| `current.persistedValue` | string?  | Value in persistence file                            |
| `changes`                | string[] | List of changes detected or applied                  |
| `error`                  | string?  | Error message if status is `failed`                  |
| `timestamp`              | string   | ISO 8601 timestamp                                   |

Persistence files are written to `/etc/sysctl.d/99-cfgmgmt-{key}.conf`. The
`present` action both sets the live value and writes the persistence file. The
`absent` action removes the persistence file and reloads sysctl.

### Example

```yaml
type: "@swamp/cfgmgmt/sysctl"
name: ip-forward
globalArguments:
  key: net.ipv4.ip_forward
  value: "1"
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/cron

Manage cron jobs with marker-based idempotency.

### Fields

| Field             | Type   | Default  | Required | Notes                                                    |
| ----------------- | ------ | -------- | -------- | -------------------------------------------------------- |
| `name`            | string | —        | yes      | Unique identifier for this cron job                      |
| `ensure`          | enum   | —        | yes      | `"present"` or `"absent"`                                |
| `command`         | string | —        | yes      | Command to run                                           |
| `user`            | string | `"root"` | no       | User whose crontab to manage                             |
| `minute`          | string | `"*"`    | no       | Minute (0-59 or *)                                       |
| `hour`            | string | `"*"`    | no       | Hour (0-23 or *)                                         |
| `day`             | string | `"*"`    | no       | Day of month (1-31 or *)                                 |
| `month`           | string | `"*"`    | no       | Month (1-12 or *)                                        |
| `weekday`         | string | `"*"`    | no       | Day of week (0-7 or *)                                   |
| _(SSH fields)_    |        |          |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |          |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                       |
| ------- | ------------------------------------------------- |
| `check` | Check if cron job matches desired state (dry-run) |
| `apply` | Add, update, or remove a cron job                 |

### Output — `state`

| Field                 | Type     | Description                                          |
| --------------------- | -------- | ---------------------------------------------------- |
| `name`                | string   | Cron job identifier                                  |
| `ensure`              | string   | Desired state                                        |
| `status`              | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.entryExists` | boolean  | Whether the cron entry exists                        |
| `current.schedule`    | string?  | Current schedule                                     |
| `current.command`     | string?  | Current command                                      |
| `changes`             | string[] | List of changes detected or applied                  |
| `error`               | string?  | Error message if status is `failed`                  |
| `timestamp`           | string   | ISO 8601 timestamp                                   |

Each cron entry is preceded by a `# cfgmgmt:NAME` marker comment for idempotent
identification.

### Example

```yaml
type: "@swamp/cfgmgmt/cron"
name: backup-job
globalArguments:
  name: daily-backup
  ensure: present
  command: /usr/local/bin/backup.sh
  minute: "0"
  hour: "2"
  user: root
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/mount

Manage filesystem mounts and `/etc/fstab` entries.

### Fields

| Field             | Type   | Default      | Required | Notes                                                    |
| ----------------- | ------ | ------------ | -------- | -------------------------------------------------------- |
| `path`            | string | —            | yes      | Mount point path                                         |
| `device`          | string | —            | yes      | Device or remote filesystem to mount                     |
| `fstype`          | string | —            | yes      | Filesystem type (e.g. `ext4`, `nfs`, `tmpfs`)            |
| `options`         | string | `"defaults"` | no       | Mount options                                            |
| `ensure`          | enum   | —            | yes      | `"mounted"`, `"unmounted"`, `"present"`, or `"absent"`   |
| `dump`            | number | `0`          | no       | fstab dump field                                         |
| `pass`            | number | `0`          | no       | fstab pass field                                         |
| _(SSH fields)_    |        |              |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |              |          | See [Privilege escalation](#privilege-escalation-become) |

**ensure semantics:**

- `mounted` — ensure fstab entry exists and filesystem is mounted
- `unmounted` — ensure fstab entry exists but filesystem is not mounted
- `present` — ensure fstab entry exists (don't touch mount state)
- `absent` — remove fstab entry and unmount if mounted

### Methods

| Method  | Description                                    |
| ------- | ---------------------------------------------- |
| `check` | Check if mount matches desired state (dry-run) |
| `apply` | Manage filesystem mount and fstab entry        |

### Output — `state`

| Field                  | Type     | Description                                          |
| ---------------------- | -------- | ---------------------------------------------------- |
| `path`                 | string   | Mount point path                                     |
| `ensure`               | string   | Desired mount state                                  |
| `status`               | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.mounted`      | boolean  | Whether currently mounted                            |
| `current.mountDevice`  | string?  | Device of active mount                               |
| `current.mountFstype`  | string?  | Filesystem type of active mount                      |
| `current.mountOptions` | string?  | Options of active mount                              |
| `current.fstabPresent` | boolean  | Whether entry exists in fstab                        |
| `current.fstabDevice`  | string?  | Device in fstab                                      |
| `current.fstabFstype`  | string?  | Filesystem type in fstab                             |
| `current.fstabOptions` | string?  | Options in fstab                                     |
| `changes`              | string[] | List of changes detected or applied                  |
| `error`                | string?  | Error message if status is `failed`                  |
| `timestamp`            | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/mount"
name: data-volume
globalArguments:
  path: /mnt/data
  device: /dev/sdb1
  fstype: ext4
  options: defaults,noatime
  ensure: mounted
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/firewall

Manage firewall rules with auto-detection of the backend (ufw, firewalld, or
iptables).

### Fields

| Field                    | Type    | Default     | Required | Notes                                                                                                         |
| ------------------------ | ------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| `port`                   | number  | —           | yes      | Port number                                                                                                   |
| `protocol`               | enum    | `"tcp"`     | no       | `"tcp"` or `"udp"`                                                                                            |
| `action`                 | enum    | —           | yes      | `"allow"`, `"deny"`, or `"reject"`                                                                            |
| `direction`              | enum    | `"in"`      | no       | `"in"` or `"out"`                                                                                             |
| `source`                 | string  | —           | no       | Source CIDR (e.g. `198.51.100.0/24`)                                                                          |
| `destination`            | string  | —           | no       | Destination address or CIDR (e.g. `198.51.100.5`)                                                             |
| `comment`                | string  | —           | no       | Rule comment; ufw and iptables only (see below)                                                               |
| `ensure`                 | enum    | `"present"` | no       | `"present"` or `"absent"`                                                                                     |
| `allowWidening`          | boolean | `false`     | no       | Add an allow open to every address on a port a deny covers (see below)                                        |
| `allowRemovingOwnAccess` | boolean | `false`     | no       | Remove or move the rule, or place a deny above it, even when it admits this run's own SSH session (see below) |
| `before`                 | string  | —           | no       | ufw and iptables: keep the rule above the rule with this comment (see below)                                  |
| `after`                  | string  | —           | no       | ufw and iptables: keep the rule below the rule with this comment (see below)                                  |
| `first`                  | boolean | `false`     | no       | ufw and iptables: keep the rule above rules it conflicts with (see below)                                     |
| _(SSH fields)_           |         |             |          | See [SSH connection](#ssh-connection)                                                                         |
| _(become fields)_        |         |             |          | See [Privilege escalation](#privilege-escalation-become)                                                      |

### Methods

| Method  | Description                                            |
| ------- | ------------------------------------------------------ |
| `check` | Check if firewall rule matches desired state (dry-run) |
| `apply` | Add or remove a firewall rule                          |

### Output — `state`

| Field                  | Type     | Description                                                  |
| ---------------------- | -------- | ------------------------------------------------------------ |
| `port`                 | number   | Port number                                                  |
| `protocol`             | string   | Protocol                                                     |
| `action`               | string   | Firewall action                                              |
| `ensure`               | string   | Desired state                                                |
| `status`               | enum     | `compliant`, `non_compliant`, `applied`, or `failed`         |
| `current.backend`      | string?  | Detected backend (ufw, firewalld, iptables)                  |
| `current.ruleExists`   | boolean  | Whether the rule exists                                      |
| `current.ruleDetails`  | string?  | Details of the matched rule                                  |
| `current.narrowerRule` | string?  | Rule limited to a destination (see below)                    |
| `current.denyRules`    | string[] | Deny and reject rules on the same port (see below)           |
| `current.shadowedBy`   | string?  | A deny evaluated before the allow that covers it (below)     |
| `current.misplaced`    | string?  | With `before`, `after` or `first`: why the rule is misplaced |
| `changes`              | string[] | List of changes detected or applied                          |
| `preCheck`             | string?  | The backend check `apply` ran before the change (see below)  |
| `error`                | string?  | Error message if status is `failed`                          |
| `timestamp`            | string   | ISO 8601 timestamp                                           |

> **Note:** iptables rules are not persistent across reboots. Use ufw or
> firewalld for persistent rules.

### Matching one rule

Set `destination` and `comment` when several rules share a port and source, so
`ensure` manages exactly one of them.

- **`destination`** must match the rule's destination. Without it, only rules
  that have no destination match.
- **`comment`** must match when set. Left unset, a rule matches whatever comment
  it has. It is one more attribute rather than a way to select a rule, so a rule
  with a destination still needs `destination` set too. Comments allow letters,
  digits, single spaces and `. _ : @ / + = , -`, up to 255 characters.
- **Addresses** are compared as written. ufw and iptables also ignore a
  single-host prefix (`/32`, or `/128` for IPv6); firewalld does not, so
  `198.51.100.5` does not match a stored `198.51.100.5/32`. Use canonical form:
  `198.51.100.5/24` or upper-case IPv6 may never match, and the rule would be
  re-applied on every run.
- **A `/0` network** (`0.0.0.0/0`, `::/0`) matches a rule with no address on ufw
  and iptables, which list it that way (ufw shows `Anywhere`).

Comments differ per backend:

| Backend   | `comment`                                                                      |
| --------- | ------------------------------------------------------------------------------ |
| ufw       | One rule per address, port and action: a new comment updates the existing rule |
| iptables  | A different comment is a separate rule, so `ensure: present` adds a second one |
| firewalld | Not supported: `check` and `apply` fail if it is set                           |

The iptables backend runs `iptables` only, so it handles IPv4 addresses. With
`comment` unset, `ensure: absent` removes one matching rule per run, so set
`comment` when several iptables rules differ only by comment.

Negated destinations (`! -d`, `destination NOT address=`) and firewalld ipset
destinations never match.

### Checks before the change

`apply` refuses a rule before touching the live firewall when:

- **An address is malformed.** `source` and `destination` must be an IPv4
  address, IPv4 with a `/0`–`/32` prefix or a dotted netmask, an IPv6 address,
  or IPv6 with a `/0`–`/128` prefix, with no leading zeros (`010.0.0.1` and
  `/08` are refused, since some tools read them as octal). `check` refuses them
  too, before connecting.
- **The backend rejects the rule.** Each backend checks the exact rule first:

  | Backend   | Check                                                                                                                                                                                                                                                                                                            |
  | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | ufw       | The same command with `ufw --dry-run`                                                                                                                                                                                                                                                                            |
  | iptables  | An add: `iptables-restore --test --noflush` on the rule. A delete: `iptables -C` (it also fails when the rule to remove is not there as written)                                                                                                                                                                 |
  | firewalld | The `--permanent` write, which does not change the running rules, then `firewall-cmd --check-config` before `--reload`. The permanent config is queried first: a rule already saved there is not written again, only reloaded. If the check fails, only a write this run made is undone, and nothing is reloaded |

  When `iptables-restore` is not installed, the add goes ahead unchecked. A
  firewalld too old for `--check-config` (read from `firewall-cmd --help`)
  relies on the `--permanent` write alone; if `--help` itself fails, `apply`
  refuses before changing anything. `preCheck` in the output names the check
  that ran, or says none could.
- **The rule admits this run's own SSH session.** `ensure: absent` on an inbound
  tcp `allow` rule is refused when the rule's port is the session's SSH port and
  its `source` and `destination` (where set) contain the session's addresses,
  read from `SSH_CONNECTION` on the host. Removing it could cut the run off and
  lock the operator out. A link-local address's zone (`%eth0`) is ignored. On
  the iptables backend an IPv6 session is not guarded, since its IPv4 rules
  cannot affect it. If the session cannot be read, any such rule on `nodePort`
  or on port 22 is refused (behind port forwarding the host's SSH port is not
  `nodePort`). The check does not read the rest of the ruleset, so it also
  refuses when another rule would still admit the session. Set
  `allowRemovingOwnAccess: true` to remove the rule anyway. Adding a `deny` or
  `reject` rule without placement is never refused: it is appended, below the
  rules already there. On a chain that admits SSH only through its default
  policy or a conntrack rule, an appended deny on the SSH port can still block
  the next connection, so place it (next item) to have it checked.
- **A placed deny would cut off this run's own SSH session.** An inbound tcp
  `deny` or `reject` rule with `before`, `after` or `first` (ufw and iptables)
  is refused when it covers the session (its port is the session's SSH port, and
  its `source` and `destination`, where set, contain the session's addresses)
  and no rule that admits the session would sit above it. A deny placed below
  such a rule cannot take effect on the session and goes ahead. Admitting rules
  are inbound `ALLOW` or `LIMIT` lines on ufw, and tcp `ACCEPT` rules on
  iptables with no condition beyond protocol, port, addresses and a comment, on
  the session's port. A rule with no port, such as the usual conntrack
  `ESTABLISHED,RELATED` accept, does not count: it keeps the current connection
  but not the next one. An accept with a `state` or `conntrack` match (such as
  `-m state --state NEW -m tcp --dport 22 -j ACCEPT`) or an interface match
  (`-i eth0`), and ufw app profiles (`OpenSSH`), are not read, so they do not
  count either: the guard then refuses, and `allowRemovingOwnAccess` places the
  deny anyway. A session of the other address family is not affected, and
  iptables never guards an IPv6 session. If the session cannot be read, a placed
  deny on `nodePort` or port 22 is refused. This covers new rules and moves
  alike. Set `allowRemovingOwnAccess: true` to place it anyway.

- **The allow opens a port a deny guards to every address.** `ensure: present`
  on an `allow` rule open to every address is refused when a `deny` or `reject`
  rule on the same port, protocol and direction exists, and the error names that
  rule. Open to every address means the far side of the traffic (`source` for
  `in`, `destination` for `out`) is unset or a `/0` in either family
  (`0.0.0.0/0`, `::/0`). Whether such a rule would take effect depends on rule
  order, which differs between backends and changes when the deny is removed, so
  opening the port to everyone has to be asked for: set `allowWidening: true`.
  `check` reports the refusal as a change.

Apart from the address checks, these checks run only in `apply`: `check` can
report `non_compliant` for a change `apply` then refuses.

### Deny rules and shadowing

`current.denyRules` lists the deny and reject rules on the wanted port, protocol
and direction, in the single-port form this model writes. Port ranges
(`20:25/tcp`), iptables `multiport` rules and firewalld services are not
recognised, so this is not an audit of the whole ruleset. On the iptables
backend only the IPv4 rules (`iptables`, not `ip6tables`) are read.

`current.shadowedBy` names a deny that comes before an existing allow and covers
all its traffic, so the allow has no effect: the deny's far-side address
contains the allow's, and its near side is unset or the same. Order is the
listing order for ufw and iptables; firewalld evaluates every deny and reject
rich rule before accept rules and plain ports. A shadowed allow is also logged
as a warning. On ufw, set `before` on the deny (see
[Rule order](#rule-order-ufw-and-iptables)) to keep it above the allow it should
win over; on iptables, likewise.

### Rule order (ufw and iptables)

ufw and iptables apply the first rule that matches, so a deny for one address
has to sit above a broader allow. Without `before`, `after` or `first`, a new
rule is appended and its position is never checked. Set one of them (only one)
to place the rule and keep it there:

- **`before: <comment>`**: the rule is anywhere above the rule whose comment
  this is. Anywhere, not directly: several rules can all be `before` the same
  anchor without moving each other on every run.
- **`after: <comment>`**: the rule is anywhere below the anchor.
- **`first: true`**: the rule is above every rule on the same port, protocol and
  direction with a different action, e.g. a deny above the allows on its port. A
  rule added without a protocol (`ufw allow 80`) counts for tcp and udp. Rules
  on other ports, port ranges and app profiles are not looked at. On iptables,
  `ACCEPT`, `DROP` and `REJECT` are the actions, and only rules with the same
  protocol and a single `--dport` are looked at: a rule with no port (such as a
  conntrack accept) or a `multiport` rule is not. A rule on the port with a
  negation (`! -s`) or an interface match (`-i eth0`) does count: it overlaps
  the rule on some of its traffic, so the rule goes above it, as on ufw, where
  every rule on the port with another action counts.

ufw lists every IPv4 rule before every IPv6 one, and positions are compared
within each family. A rule with no address is one rule per family on ufw, and
each is placed on its own: `apply` adds them as `from 0.0.0.0/0` and
`from ::/0`, which ufw stores and lists exactly as the rule without an address
(a config without placement still finds and removes them). With `IPV6=no` in
`/etc/default/ufw`, ufw keeps no IPv6 rules, and such a rule is placed as IPv4
only. An anchor must be one rule in each family it appears in, and in at least
one of the rule's families; a missing or repeated anchor fails `check` and
`apply` before anything changes. Give anchor rules a `comment` no other rule
has. When the rule found is the anchor itself (no `comment` set, and the
existing rule carries the anchor's comment), `check` and `apply` refuse it too.

- **`check`** reports a rule that exists in the wrong place as `non_compliant`,
  with `current.misplaced` and a `move` change. A rule with a different comment
  is reported too.
- **`apply`** inserts a new rule at its place (`ufw insert N`, or a plain add
  when that is the end of its family), after a `--dry-run` of the same command.
  A misplaced rule is deleted by its number and inserted again, keeping its
  comment unless `comment` is set: ufw skips inserting a rule it already has, so
  there is a moment without the rule (for a deny, its port is briefly open). If
  the insert fails, the rule is put back where it was and the error says whether
  that worked. A rule in its place with another comment is updated in place. The
  rule numbers are read again before each change.
- **Moving an inbound tcp `allow` that admits this run's SSH session** is
  refused like removing it (see
  [Checks before the change](#checks-before-the-change)), unless
  `allowRemovingOwnAccess` is set, on ufw and iptables alike: on either it can
  land below a rule that blocks the session. A session of the other family is
  not affected. On ufw, every family is checked before either is changed, so a
  refusal from those checks never leaves one family moved and the other not.
  Each later family is checked again on its fresh listing just before it is
  changed; if another tool changed the rules in between and that check refuses,
  the error says which family was already placed. Moving an `allow` open to
  every address on a port a deny covers needs `allowWidening`, like adding it.
- **firewalld** refuses these fields: it evaluates every deny and reject rule
  before accept rules whatever their order.
- Two configs that disagree (A `before` B and B `before` A) move each other on
  every run; nothing can see both, so keep anchors consistent.
- **Another tool changing the rules at the same time.** ufw and iptables insert
  by position, so a rule another tool (fail2ban, docker) adds between `apply`'s
  read and its change can leave the rule a place off. `apply` reads the rules
  again after the change; if the rule is not where it should be, it is placed
  once more on the fresh rules, with the placement and session checks run again,
  and `preCheck` says so. If it is still off, `apply` fails rather than report a
  rule in the wrong place. Without `iptables-restore` a rule cannot be moved, so
  there is no second try: the rule stays where it was inserted, and `check`
  reports it as misplaced.

On iptables, the rule's chain (`INPUT` for `in`, `OUTPUT` for `out`) is read
with `iptables -S`, whose `-P` policy line is not a rule: the first `-A` line is
rule 1, as `iptables -I` counts. The iptables backend is IPv4 only, so there is
one family. An anchor must be one rule in the chain; a missing or repeated
anchor, or a rule that is the anchor itself, fails `check` and `apply` before
anything changes. iptables keeps duplicate rules and evaluates only the first
copy, so a rule listed more than once is refused too: delete the copies first.

- **`check`** reports a misplaced rule as on ufw. A rule with another comment is
  a different rule on iptables (as without placement), so it is added, not
  updated. A rule with a negation (`! -s`, `! --dport`) is never taken for the
  wanted rule, with or without placement, since this model never writes one.
- **`apply`** reads the chain again, since other tools (fail2ban, docker) insert
  rules too, then inserts a new rule at its place (`iptables -I CHAIN N`, or
  `-A` at the end of the chain) after `iptables-restore --test` of the same
  line. A misplaced rule is moved in one `iptables-restore --noflush`
  transaction: the rule as listed is deleted (`-D`) and the same line is
  inserted again at its place, with every condition it carries (an interface, a
  reject type, a rate limit) and its comment; only its position changes.
  iptables applies the transaction whole or not at all, so the chain is never
  without the rule and a failure leaves it unchanged. It is tested with `--test`
  first. Without `iptables-restore` a rule is not moved; a new rule is still
  inserted, unchecked. iptables can only insert by position, so a rule another
  tool inserts between that read and the insert can leave the new rule a place
  off (see below).

### Narrower rules

On iptables and firewalld, a config without `destination` no longer counts a
rule limited to one destination as its own. When that is the only such rule, it
is reported in `current.narrowerRule`, and:

- `ensure: present`: `check` is `non_compliant`, and `apply` fails without
  changing anything rather than opening the port to every destination. Set
  `destination` to manage that rule, or remove it first.
- `ensure: absent`: the wanted rule is already absent, so the result is
  `compliant` and the narrower rule is left alone.

ufw adds the broader rule alongside the narrower one, and firewalld configs with
no source or destination that `allow` use plain ports, which rich rules do not
affect.

### Example

```yaml
type: "@swamp/cfgmgmt/firewall"
name: allow-http
globalArguments:
  port: 80
  protocol: tcp
  action: allow
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

Remove one rule among several on the same port and source:

```yaml
type: "@swamp/cfgmgmt/firewall"
name: drop-app-42
globalArguments:
  port: 8080
  protocol: tcp
  action: allow
  source: 198.51.100.0/24
  destination: 198.51.100.5
  comment: app-42-lan
  ensure: absent
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/selinux

Manage SELinux mode or boolean values.

### Fields

| Field             | Type   | Default | Required | Notes                                                                              |
| ----------------- | ------ | ------- | -------- | ---------------------------------------------------------------------------------- |
| `mode`            | enum   | —       | no       | `"enforcing"`, `"permissive"`, or `"disabled"` (mutually exclusive with `boolean`) |
| `boolean`         | string | —       | no       | SELinux boolean name (mutually exclusive with `mode`)                              |
| `booleanValue`    | enum   | —       | no       | `"on"` or `"off"` (required when `boolean` is set)                                 |
| _(SSH fields)_    |        |         |          | See [SSH connection](#ssh-connection)                                              |
| _(become fields)_ |        |         |          | See [Privilege escalation](#privilege-escalation-become)                           |

Either `mode` or `boolean`+`booleanValue` must be specified, not both.

### Methods

| Method  | Description                                      |
| ------- | ------------------------------------------------ |
| `check` | Check if SELinux matches desired state (dry-run) |
| `apply` | Set SELinux mode or boolean value                |

### Output — `state`

| Field                      | Type     | Description                                          |
| -------------------------- | -------- | ---------------------------------------------------- |
| `status`                   | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.selinuxInstalled` | boolean  | Whether SELinux is installed                         |
| `current.currentMode`      | string?  | Current live SELinux mode                            |
| `current.configMode`       | string?  | Configured mode in /etc/selinux/config               |
| `current.booleanCurrent`   | string?  | Current boolean value                                |
| `changes`                  | string[] | List of changes detected or applied                  |
| `error`                    | string?  | Error message if status is `failed`                  |
| `timestamp`                | string   | ISO 8601 timestamp                                   |

> **Note:** Switching between `disabled` and `enforcing`/`permissive` requires a
> reboot. `setsebool -P` can be slow as it recompiles the SELinux policy.

### Example

```yaml
type: "@swamp/cfgmgmt/selinux"
name: selinux-mode
globalArguments:
  mode: enforcing
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/docker_image

Manage Docker images on a remote node — pull, remove, or prune.

### Fields

| Field             | Type    | Default | Required | Notes                                                    |
| ----------------- | ------- | ------- | -------- | -------------------------------------------------------- |
| `image`           | string  | —       | yes      | Docker image with tag (e.g. `nginx:1.25`)                |
| `ensure`          | enum    | —       | yes      | `"present"` or `"absent"`                                |
| `force`           | boolean | `false` | no       | Force pull even if image already present                 |
| _(SSH fields)_    |         |         |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |         |         |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                           |
| ------- | ----------------------------------------------------- |
| `check` | Check if Docker image matches desired state (dry-run) |
| `apply` | Pull or remove a Docker image                         |
| `prune` | Remove dangling images (imperative, always runs)      |

### Output — `state`

| Field                 | Type     | Description                                          |
| --------------------- | -------- | ---------------------------------------------------- |
| `image`               | string   | Docker image name                                    |
| `ensure`              | string   | Desired state                                        |
| `status`              | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.imageExists` | boolean  | Whether the image exists locally                     |
| `current.imageId`     | string?  | Image ID                                             |
| `current.tags`        | string[] | Image tags                                           |
| `current.created`     | string?  | Image creation timestamp                             |
| `current.size`        | number?  | Image size in bytes                                  |
| `changes`             | string[] | List of changes detected or applied                  |
| `error`               | string?  | Error message if status is `failed`                  |
| `timestamp`           | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/docker_image"
name: nginx-image
globalArguments:
  image: "nginx:1.25"
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/docker_container

Manage Docker containers — create, start, stop, remove, and detect configuration
drift.

### Fields

| Field             | Type               | Default | Required | Notes                                                                                     |
| ----------------- | ------------------ | ------- | -------- | ----------------------------------------------------------------------------------------- |
| `name`            | string             | —       | yes      | Container name                                                                            |
| `image`           | string             | —       | yes      | Docker image (e.g. `nginx:1.25`)                                                          |
| `ensure`          | enum               | —       | yes      | `"running"`, `"stopped"`, or `"absent"`                                                   |
| `ports`           | string[]           | —       | no       | Port mappings (e.g. `["8080:80"]`)                                                        |
| `environment`     | string[]           | —       | no       | Environment variables (e.g. `["FOO=bar"]`)                                                |
| `volumes`         | string[]           | —       | no       | Volume mounts (e.g. `["/host:/container"]`)                                               |
| `restart`         | enum               | —       | no       | `"no"`, `"always"`, `"unless-stopped"`, or `"on-failure"`                                 |
| `command`         | string or string[] | —       | no       | Override container command (see [Command](#command))                                      |
| `network`         | string             | —       | no       | Docker network to connect to                                                              |
| `init`            | boolean            | —       | no       | `true` runs an init process as PID 1 (`--init`); `false` turns it off (`--init=false`)    |
| `extraArgs`       | string[]           | —       | no       | Extra `docker create` flags (see [Extra docker create flags](#extra-docker-create-flags)) |
| _(SSH fields)_    |                    |         |          | See [SSH connection](#ssh-connection)                                                     |
| _(become fields)_ |                    |         |          | See [Privilege escalation](#privilege-escalation-become)                                  |

When configuration drift is detected (image, ports, environment, volumes,
restart policy, command, network, `init` or `extraArgs` changed), the container
is recreated (stop → remove → create → start). A field left out is not managed:
removing it from the definition leaves the container as it is.

### Command

`command` is a string or a list of arguments. A string is split on spaces, and
each word is passed to `docker create` as its own argument, so
`command: "tini -- myapp"` runs `tini` with the arguments `--` and `myapp`. A
string cannot contain quotes or backslashes; use the list form for an argument
that contains spaces, e.g. `command: ["sh", "-c", "echo hi"]`. An empty command
is refused.

Before `2026.11.29.1`, a string was passed as one argument, so a command with
spaces only worked on an image whose entrypoint splits its argument itself (such
as `sh -c`). Upgrading turns a stored command string with quotes or backslashes
into a one-element list, so it keeps passing that one argument, and drops an
empty one. Any other string is split into words from then on; to keep it as one
argument, give it as a one-element list: `command: ["echo hi"]`. A stored
command with a line break is refused after upgrading and must be edited by hand.
A changed command recreates the container, so a container whose command now
splits is recreated once after upgrading. `check` and `apply` warn when that is
the reason, without logging the command.

`network` is compared by network name with the networks the container is on.
Docker's `name=<net>,alias=...` form is compared by its `name=` value, Podman's
`<net>:ip=...` form by the part before the colon, and Podman's `net1,net2` list
by each name. A value that does not reduce to plain network names is not
compared, so it never reads as drift: an empty `network`, a network id,
`container:<name>` (Docker reports the other container's id), and Podman's
`ns:<path>`, `private` and `default`.

### Extra docker create flags

`extraArgs` passes flags the other fields do not cover, such as `--cap-add`,
`--device`, `--sysctl`, `--ulimit` or `--security-opt`. Each element is one
argument, quoted on its own, and they go after the other flags and before the
image:

```yaml
extraArgs: ["--cap-add", "NET_ADMIN", "--ulimit", "nofile=65536:65536"]
```

- Flags another field sets are refused: `--name`, `-p`/`--publish`,
  `-e`/`--env`, `-v`/`--volume`, `--restart`, `--network`/`--net` and `--init`,
  and `--rm` (a container removed when it stops cannot be kept stopped). Use the
  field instead. A short flag is found inside combined short flags too
  (`-itp 8080:80`, `-tv /a:/b`), so an argument that starts with `-` and holds
  `p`, `e` or `v` before a value-taking letter is refused even as another flag's
  value; use the `--flag=value` form for such a value.
- While `volumes` is set, `--mount` and `--volumes-from` are refused too: their
  mounts would read as volume drift on every run. This includes
  `--mount type=tmpfs`; use `--tmpfs` for that.
- Docker cannot report most flags back, so the container is labelled
  `swamp.cfgmgmt.extra-args` with a SHA-256 digest of the list. A different list
  recreates the container. `extraArgs: []` removes flags set earlier. Leaving
  `extraArgs` out does not remove them by itself, but a container recreated for
  another change is created without them.
- `extraArgs` is stored and reported like the other arguments. Put secrets in
  `environment`, which is marked sensitive.

The model runs the `docker` command. Podman works through its Docker-compatible
command.

### Methods

| Method    | Description                                        |
| --------- | -------------------------------------------------- |
| `check`   | Check if container matches desired state (dry-run) |
| `apply`   | Create, start, stop, or remove a Docker container  |
| `logs`    | Fetch recent container logs                        |
| `restart` | Restart the container (imperative, always runs)    |

The `logs` method accepts one argument:

| Argument | Type   | Default | Description                  |
| -------- | ------ | ------- | ---------------------------- |
| `lines`  | number | `100`   | Number of log lines to fetch |

### Output — `state`

| Field                     | Type      | Description                                          |
| ------------------------- | --------- | ---------------------------------------------------- |
| `name`                    | string    | Container name                                       |
| `ensure`                  | string    | Desired state                                        |
| `status`                  | enum      | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.containerExists` | boolean   | Whether the container exists                         |
| `current.containerStatus` | string?   | Container status (running, exited, etc.)             |
| `current.imageId`         | string?   | Current image ID                                     |
| `current.currentImage`    | string?   | Current image name                                   |
| `current.ports`           | string[]  | Current port mappings                                |
| `current.env`             | string[]  | Current environment variables                        |
| `current.volumes`         | string[]  | Current volume mounts                                |
| `current.restartPolicy`   | string?   | Current restart policy                               |
| `current.init`            | boolean   | Whether the container runs an init process           |
| `current.extraArgsDigest` | string?   | Digest of the `extraArgs` it was created with        |
| `current.command`         | string[]? | Current command (`Config.Cmd`)                       |
| `current.network`         | string?   | Current network mode                                 |
| `current.networks`        | string[]  | Networks the container is on                         |
| `changes`                 | string[]  | List of changes detected or applied                  |
| `error`                   | string?   | Error message if status is `failed`                  |
| `timestamp`               | string    | ISO 8601 timestamp                                   |

### Output — `logs`

| Field       | Type   | Description          |
| ----------- | ------ | -------------------- |
| `name`      | string | Container name       |
| `output`    | string | Container log output |
| `timestamp` | string | ISO 8601 timestamp   |

### Example

```yaml
type: "@swamp/cfgmgmt/docker_container"
name: web-app
globalArguments:
  name: webapp
  image: "myapp:latest"
  ensure: running
  ports: ["8080:80"]
  environment: ["NODE_ENV=production"]
  volumes: ["/data/app:/app/data"]
  restart: unless-stopped
  init: true
  extraArgs: ["--cap-add", "NET_ADMIN"]
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/git

Manage git repository checkouts on a remote node.

### Fields

| Field             | Type   | Default  | Required | Notes                                                                                       |
| ----------------- | ------ | -------- | -------- | ------------------------------------------------------------------------------------------- |
| `path`            | string | —        | yes      | Local path for the repository                                                               |
| `repo`            | string | —        | yes      | Git repository URL                                                                          |
| `revision`        | string | `"HEAD"` | no       | Branch, tag, or commit hash                                                                 |
| `ensure`          | enum   | —        | yes      | `"present"` or `"absent"`                                                                   |
| `depth`           | number | —        | no       | Shallow clone depth                                                                         |
| `owner`           | string | —        | no       | Repository owner — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `group`           | string | —        | no       | Repository group — a name or numeric id (see [User and group names](#user-and-group-names)) |
| _(SSH fields)_    |        |          |          | See [SSH connection](#ssh-connection)                                                       |
| _(become fields)_ |        |          |          | See [Privilege escalation](#privilege-escalation-become)                                    |

### Methods

| Method  | Description                                             |
| ------- | ------------------------------------------------------- |
| `check` | Check if git repository matches desired state (dry-run) |
| `apply` | Clone, update, or remove a git repository               |

### Output — `state`

| Field                   | Type     | Description                                          |
| ----------------------- | -------- | ---------------------------------------------------- |
| `path`                  | string   | Repository path                                      |
| `repo`                  | string   | Repository URL                                       |
| `ensure`                | string   | Desired state                                        |
| `status`                | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.exists`        | boolean  | Whether the path exists                              |
| `current.isGitRepo`     | boolean  | Whether it's a git repository                        |
| `current.currentCommit` | string?  | Current HEAD commit hash                             |
| `current.currentBranch` | string?  | Current branch (null if detached)                    |
| `current.originUrl`     | string?  | Current origin remote URL                            |
| `current.owner`         | string?  | Current directory owner                              |
| `current.group`         | string?  | Current directory group                              |
| `changes`               | string[] | List of changes detected or applied                  |
| `error`                 | string?  | Error message if status is `failed`                  |
| `timestamp`             | string   | ISO 8601 timestamp                                   |

If the path exists but is not a git repository, the model fails rather than
destroying existing data. Detached HEAD is expected when checking out a tag or
commit hash. Shallow clones are automatically unshallowed when checking out a
specific commit.

### Example

```yaml
type: "@swamp/cfgmgmt/git"
name: app-repo
globalArguments:
  path: /var/www/myapp
  repo: "https://github.com/example/myapp.git"
  revision: main
  ensure: present
  owner: www-data
  group: www-data
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/archive

Extract archives idempotently on a remote node.

### Fields

| Field             | Type   | Default  | Required | Notes                                                                                                |
| ----------------- | ------ | -------- | -------- | ---------------------------------------------------------------------------------------------------- |
| `source`          | string | —        | yes      | Path to the archive file on the remote node                                                          |
| `dest`            | string | —        | yes      | Extraction destination directory                                                                     |
| `format`          | enum   | `"auto"` | no       | `"auto"`, `"tar"`, `"tar.gz"`, `"tar.bz2"`, `"tar.xz"`, or `"zip"`                                   |
| `creates`         | string | —        | no       | Idempotency guard: skip if this path exists                                                          |
| `owner`           | string | —        | no       | Owner for extracted files — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `group`           | string | —        | no       | Group for extracted files — a name or numeric id (see [User and group names](#user-and-group-names)) |
| _(SSH fields)_    |        |          |          | See [SSH connection](#ssh-connection)                                                                |
| _(become fields)_ |        |          |          | See [Privilege escalation](#privilege-escalation-become)                                             |

**Idempotency:** If `creates` is set, extraction is skipped when that path
exists. If `creates` is not set, extraction is skipped when the `dest` directory
exists and is not empty, so an extraction that never ran is retried. Set
`creates` to a file the archive produces for a precise guard.

### Methods

| Method  | Description                                     |
| ------- | ----------------------------------------------- |
| `check` | Check if archive has been extracted (dry-run)   |
| `apply` | Extract an archive to the destination directory |

### Output — `state`

| Field                   | Type     | Description                                          |
| ----------------------- | -------- | ---------------------------------------------------- |
| `source`                | string   | Archive source path                                  |
| `dest`                  | string   | Extraction destination                               |
| `status`                | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.sourceExists`  | boolean  | Whether the source archive exists                    |
| `current.destExists`    | boolean  | Whether the destination directory exists             |
| `current.createsExists` | boolean  | Whether the creates guard path exists                |
| `changes`               | string[] | List of changes detected or applied                  |
| `error`                 | string?  | Error message if status is `failed`                  |
| `timestamp`             | string   | ISO 8601 timestamp                                   |

Format is auto-detected from the file extension when set to `"auto"`. For `.zip`
archives, `unzip` must be installed on the remote node.

### Example

```yaml
type: "@swamp/cfgmgmt/archive"
name: app-release
globalArguments:
  source: /tmp/myapp-v2.1.0.tar.gz
  dest: /opt/myapp
  creates: /opt/myapp/bin/myapp
  owner: appuser
  group: appuser
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/line

Edit individual lines in files using regex matching. Similar to Ansible's
`lineinfile` or Puppet's `file_line`.

### Fields

| Field             | Type    | Default     | Required | Notes                                                               |
| ----------------- | ------- | ----------- | -------- | ------------------------------------------------------------------- |
| `path`            | string  | —           | yes      | Absolute path of the file on the remote node                        |
| `regexp`          | string  | —           | yes      | Regular expression to match the target line                         |
| `line`            | string  | —           | no       | The line to insert or replace. Required when `ensure` is `present`. |
| `ensure`          | enum    | `"present"` | no       | `"present"` to add/replace, `"absent"` to remove matching line      |
| `insertAfter`     | string  | —           | no       | Regex — insert after last match if `regexp` has no match            |
| `insertBefore`    | string  | —           | no       | Regex — insert before first match if `regexp` has no match          |
| `createFile`      | boolean | `true`      | no       | Create the file if it does not exist (`ensure=present` only)        |
| _(SSH fields)_    |         |             |          | See [SSH connection](#ssh-connection)                               |
| _(become fields)_ |         |             |          | See [Privilege escalation](#privilege-escalation-become)            |

### Methods

| Method  | Description                                                   |
| ------- | ------------------------------------------------------------- |
| `check` | Check if the line matches desired state in the file (dry-run) |
| `apply` | Ensure a line is present or absent in the file                |

### Output — `state`

| Field                 | Type     | Description                                          |
| --------------------- | -------- | ---------------------------------------------------- |
| `path`                | string   | File path                                            |
| `status`              | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.fileExists`  | boolean  | Whether the file exists                              |
| `current.matchFound`  | boolean  | Whether the regexp matched a line                    |
| `current.matchedLine` | string?  | The line that matched                                |
| `current.lineNumber`  | number?  | Line number of the match (1-based)                   |
| `changes`             | string[] | List of changes detected or applied                  |
| `error`               | string?  | Error message if status is `failed`                  |
| `timestamp`           | string   | ISO 8601 timestamp                                   |

### Example — set a config value

```yaml
type: "@swamp/cfgmgmt/line"
name: nginx-worker-procs
globalArguments:
  path: /etc/nginx/nginx.conf
  regexp: "^worker_processes"
  line: "worker_processes auto;"
  ensure: present
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — remove a line

```yaml
type: "@swamp/cfgmgmt/line"
name: remove-debug-line
globalArguments:
  path: /etc/myapp/config.ini
  regexp: "^debug\\s*="
  ensure: absent
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/fetch

Download files from URLs to remote hosts with checksum verification. Similar to
Ansible's `get_url` or Chef's `remote_file`.

### Fields

| Field              | Type    | Default    | Required | Notes                                                                                                   |
| ------------------ | ------- | ---------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `url`              | string  | —          | yes      | URL to download: https, or http and ftp with `allowInsecureUrl`                                         |
| `allowInsecureUrl` | boolean | `false`    | no       | Allow http and ftp URLs, and redirects to them                                                          |
| `path`             | string  | —          | yes      | Absolute destination path on the remote node                                                            |
| `checksum`         | string  | —          | no       | Expected checksum for idempotency; may carry an algorithm prefix (`sha256:...`) matching `checksumType` |
| `checksumType`     | enum    | `"sha256"` | no       | `"sha256"`, `"sha1"`, or `"md5"`                                                                        |
| `requireChecksum`  | boolean | `false`    | no       | Refuse to download without a `checksum`                                                                 |
| `connectTimeout`   | number  | `30`       | no       | Seconds to wait for the server to accept the connection                                                 |
| `timeout`          | number  | `600`      | no       | Seconds the whole download may take                                                                     |
| `owner`            | string  | —          | no       | File owner — a name or numeric id (see [User and group names](#user-and-group-names))                   |
| `group`            | string  | —          | no       | File group — a name or numeric id (see [User and group names](#user-and-group-names))                   |
| `mode`             | string  | —          | no       | File permissions in octal (e.g. `0755`)                                                                 |
| `force`            | boolean | `false`    | no       | Re-download even if file exists and checksum matches                                                    |
| _(SSH fields)_     |         |            |          | See [SSH connection](#ssh-connection)                                                                   |
| _(become fields)_  |         |            |          | See [Privilege escalation](#privilege-escalation-become)                                                |

**Idempotency:** If `checksum` is set, the file is only downloaded when the
existing file's checksum doesn't match. After download, the checksum is verified
and the file is removed on mismatch.

**Checked before connecting:** a `checksum` that is set must be a whole digest
of the right length for `checksumType` (64 hex digits for sha256). An empty one,
or a prefix such as `sha256:` with nothing after it, is an error rather than a
silent download without verification. An http or ftp `url` is refused unless
`allowInsecureUrl` is set: a plain download can be replaced in transit.
Redirects are held to the same rule by curl (`--proto-redir`). wget cannot keep
a redirect on https, so on a host without curl a download needs a `checksum`
(which catches a replaced file whatever the transport) or `allowInsecureUrl`.

**Time limits:** curl gets `--connect-timeout` and `--max-time`. wget gets `-T`
(a server that stops sending is given up on; the one timeout flag GNU and
BusyBox wget share) and, where the host has `timeout(1)`, a limit on the whole
download; macOS and some busybox hosts have no `timeout(1)`.

**Upgrading:** a definition with an http or ftp `url`, or with `checksum: ""`,
fails from 2026.11.15.4 on until it sets `allowInsecureUrl` or drops the empty
checksum. Nothing is changed for it on upgrade.

### Methods

| Method  | Description                                                          |
| ------- | -------------------------------------------------------------------- |
| `check` | Check if the file exists and matches the expected checksum (dry-run) |
| `apply` | Download the file and set ownership/permissions                      |

### Output — `state`

| Field                | Type     | Description                                          |
| -------------------- | -------- | ---------------------------------------------------- |
| `url`                | string   | Source URL                                           |
| `path`               | string   | Destination path                                     |
| `status`             | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.fileExists` | boolean  | Whether the file exists                              |
| `current.checksum`   | string?  | Current file checksum                                |
| `current.owner`      | string?  | Current file owner                                   |
| `current.group`      | string?  | Current file group                                   |
| `current.mode`       | string?  | Current file mode                                    |
| `changes`            | string[] | List of changes detected or applied                  |
| `error`              | string?  | Error message if status is `failed`                  |
| `timestamp`          | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/fetch"
name: download-binary
globalArguments:
  url: "https://github.com/example/app/releases/download/v1.0/app-linux-amd64"
  path: /usr/local/bin/app
  checksum: "a1b2c3d4e5f6..."
  checksumType: sha256
  owner: root
  mode: "0755"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/apt_repository

Manage apt package sources and GPG keys on Debian/Ubuntu. Supports both DEB822
format (`.sources`) and legacy one-line format (`.list`).

### Fields

| Field             | Type     | Default     | Required | Notes                                                                            |
| ----------------- | -------- | ----------- | -------- | -------------------------------------------------------------------------------- |
| `name`            | string   | —           | yes      | Repository identifier for the filename                                           |
| `ensure`          | enum     | `"present"` | no       | `"present"` to add, `"absent"` to remove                                         |
| `uris`            | string[] | —           | no       | Repository URIs (DEB822 format)                                                  |
| `suites`          | string[] | —           | no       | Repository suites (DEB822 format)                                                |
| `components`      | string[] | —           | no       | Repository components (DEB822 format)                                            |
| `architectures`   | string[] | —           | no       | Architectures to enable (DEB822 format)                                          |
| `signedBy`        | string   | —           | no       | Path to GPG keyring file on the remote node                                      |
| `gpgKeyUrl`       | string   | —           | no       | URL to download the GPG key (dearmored automatically, written `0644`; see below) |
| `sourceLine`      | string   | —           | no       | Legacy one-line format (mutually exclusive with `uris`/`suites`/`components`)    |
| _(SSH fields)_    |          |             |          | See [SSH connection](#ssh-connection)                                            |
| _(become fields)_ |          |             |          | See [Privilege escalation](#privilege-escalation-become)                         |

### Key permissions

apt checks signatures as the unprivileged `_apt` user, so a key it cannot read
makes apt reject the repository. A key downloaded from `gpgKeyUrl` is written
`0644` whatever root's umask, and every directory the download has to create for
it is made `0755`. When `gpgKeyUrl` is set and the key already exists but is not
readable by everyone (for example `0640`, from a `027` umask), `check` reports
`fix GPG key permissions` and `apply` sets it to `0644` without downloading it
again. `current.gpgKeyMode` shows the mode read; it is null when it could not be
read (no GNU `stat`), and then nothing is changed. `_apt` must also be able to
enter the key's directory: when it cannot (for example a `0750` directory made
by an earlier version under a `027` umask), `check` reports
`fix GPG key directory permissions` and `apply` adds only the traverse bit
(`chmod o+x`), so nothing in it becomes listable. `current.gpgKeyDirMode` shows
that mode. The directories above it are read too, as apt walks them: along the
path as written, and along wherever a symlinked key directory or a symlinked key
leads: one that other users cannot enter (for example `/root`, `0700`; `_apt` is
taken to be another user, not a member of the directory's group) is reported in
`current.gpgKeyPathBlockedBy`, `check` names it as a change, and `apply` refuses
before changing anything. This model does not open directories above the key's
own; put the key where apt can reach it, or open that directory. A mode that
cannot be read is not taken as closed. Modes are read through symlinks, as apt
opens the key, and a symlinked key is made readable at its target. A key named
only by `signedBy`, and its directory, are never changed: they are managed
elsewhere.

### Methods

| Method  | Description                                                    |
| ------- | -------------------------------------------------------------- |
| `check` | Check if the apt repository is configured as desired (dry-run) |
| `apply` | Configure or remove an apt repository                          |

### Output — `state`

| Field                    | Type     | Description                                          |
| ------------------------ | -------- | ---------------------------------------------------- |
| `name`                   | string   | Repository name                                      |
| `status`                 | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.repoFileExists` | boolean  | Whether the repo source file exists                  |
| `current.gpgKeyExists`   | boolean  | Whether the GPG key file exists                      |
| `current.repoContent`    | string?  | Current repo file content                            |
| `changes`                | string[] | List of changes detected or applied                  |
| `error`                  | string?  | Error message if status is `failed`                  |
| `timestamp`              | string   | ISO 8601 timestamp                                   |

### Example — DEB822 format (recommended)

```yaml
type: "@swamp/cfgmgmt/apt_repository"
name: docker
globalArguments:
  name: docker
  ensure: present
  uris: ["https://download.docker.com/linux/ubuntu"]
  suites: ["noble"]
  components: ["stable"]
  architectures: ["amd64"]
  signedBy: /usr/share/keyrings/docker.gpg
  gpgKeyUrl: "https://download.docker.com/linux/ubuntu/gpg"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

### Example — legacy one-line format

```yaml
type: "@swamp/cfgmgmt/apt_repository"
name: nodesource
globalArguments:
  name: nodesource
  ensure: present
  sourceLine: "deb [signed-by=/usr/share/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main"
  signedBy: /usr/share/keyrings/nodesource.gpg
  gpgKeyUrl: "https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/dnf_repository

Manage dnf/yum repository files on Fedora/RHEL systems.

### Fields

| Field             | Type    | Default     | Required | Notes                                                         |
| ----------------- | ------- | ----------- | -------- | ------------------------------------------------------------- |
| `name`            | string  | —           | yes      | Repository ID (used as `[section]` name and `.repo` filename) |
| `ensure`          | enum    | `"present"` | no       | `"present"` to add, `"absent"` to remove                      |
| `description`     | string  | —           | no       | Human-readable repository name                                |
| `baseurl`         | string  | —           | no       | Base URL of the repository                                    |
| `metalink`        | string  | —           | no       | Metalink URL (alternative to `baseurl`)                       |
| `mirrorlist`      | string  | —           | no       | Mirror list URL (alternative to `baseurl`)                    |
| `enabled`         | boolean | `true`      | no       | Whether the repository is enabled                             |
| `gpgcheck`        | boolean | `true`      | no       | Whether GPG signature checking is enabled                     |
| `gpgkey`          | string  | —           | no       | URL of the GPG key for the repository                         |
| `sslverify`       | boolean | —           | no       | Whether to verify SSL certificates                            |
| `repo_gpgcheck`   | boolean | —           | no       | Whether to verify repository metadata GPG signatures          |
| _(SSH fields)_    |         |             |          | See [SSH connection](#ssh-connection)                         |
| _(become fields)_ |         |             |          | See [Privilege escalation](#privilege-escalation-become)      |

### Methods

| Method  | Description                                                    |
| ------- | -------------------------------------------------------------- |
| `check` | Check if the dnf repository is configured as desired (dry-run) |
| `apply` | Configure or remove a dnf/yum repository                       |

### Output — `state`

| Field                    | Type     | Description                                          |
| ------------------------ | -------- | ---------------------------------------------------- |
| `name`                   | string   | Repository name                                      |
| `status`                 | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.repoFileExists` | boolean  | Whether the `.repo` file exists                      |
| `current.repoContent`    | string?  | Current `.repo` file content                         |
| `changes`                | string[] | List of changes detected or applied                  |
| `error`                  | string?  | Error message if status is `failed`                  |
| `timestamp`              | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/dnf_repository"
name: docker-ce-stable
globalArguments:
  name: docker-ce-stable
  ensure: present
  description: "Docker CE Stable"
  baseurl: "https://download.docker.com/linux/fedora/$releasever/$basearch/stable"
  gpgcheck: true
  gpgkey: "https://download.docker.com/linux/fedora/gpg"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/kernel_module

Load or unload kernel modules and persist them across reboots via
`/etc/modules-load.d/`.

### Fields

| Field             | Type    | Default     | Required | Notes                                                    |
| ----------------- | ------- | ----------- | -------- | -------------------------------------------------------- |
| `name`            | string  | —           | yes      | Kernel module name (e.g. `br_netfilter`, `overlay`)      |
| `ensure`          | enum    | `"present"` | no       | `"present"` to load, `"absent"` to unload                |
| `params`          | string  | —           | no       | Module parameters (e.g. `"option1=value1"`)              |
| `persist`         | boolean | `true`      | no       | Persist across reboots via `/etc/modules-load.d/`        |
| _(SSH fields)_    |         |             |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |         |             |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                                  |
| ------- | ------------------------------------------------------------ |
| `check` | Check if the module is loaded/persisted as desired (dry-run) |
| `apply` | Load or unload a kernel module and manage persistence        |

### Output — `state`

| Field               | Type     | Description                                          |
| ------------------- | -------- | ---------------------------------------------------- |
| `name`              | string   | Module name                                          |
| `status`            | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.loaded`    | boolean  | Whether the module is currently loaded               |
| `current.persisted` | boolean  | Whether a persistence file exists                    |
| `changes`           | string[] | List of changes detected or applied                  |
| `error`             | string?  | Error message if status is `failed`                  |
| `timestamp`         | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/kernel_module"
name: load-br-netfilter
globalArguments:
  name: br_netfilter
  ensure: present
  persist: true
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/reboot

Reboot a remote host and wait for SSH to become available again. The `check`
method always reports `non_compliant` since reboot is an imperative action.

### Fields

| Field             | Type   | Default                   | Required | Notes                                                    |
| ----------------- | ------ | ------------------------- | -------- | -------------------------------------------------------- |
| `timeout`         | number | `300`                     | no       | Maximum seconds to wait for the host to come back        |
| `message`         | string | `"Rebooting via cfgmgmt"` | no       | Broadcast message before reboot                          |
| `testCommand`     | string | `"uptime"`                | no       | Command to run after reconnection to verify health       |
| _(SSH fields)_    |        |                           |          | See [SSH connection](#ssh-connection)                    |
| _(become fields)_ |        |                           |          | See [Privilege escalation](#privilege-escalation-become) |

### Methods

| Method  | Description                                           |
| ------- | ----------------------------------------------------- |
| `check` | Always reports `non_compliant` — reboot is imperative |
| `apply` | Reboot the host and wait for SSH reconnection         |

### Output — `state`

| Field              | Type     | Description                                          |
| ------------------ | -------- | ---------------------------------------------------- |
| `status`           | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `preRebootUptime`  | string?  | System uptime before reboot                          |
| `postRebootUptime` | string?  | System uptime after reboot                           |
| `changes`          | string[] | List of changes applied                              |
| `error`            | string?  | Error message if status is `failed`                  |
| `timestamp`        | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/reboot"
name: reboot-after-kernel
globalArguments:
  timeout: 300
  message: "Kernel update applied"
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## @swamp/cfgmgmt/certificate

Deploy SSL/TLS certificates (cert, key, and optional chain) as a unit. Validates
that the certificate and private key match using `openssl`.

### Fields

| Field             | Type               | Default  | Required | Notes                                                                                                      |
| ----------------- | ------------------ | -------- | -------- | ---------------------------------------------------------------------------------------------------------- |
| `name`            | string             | —        | yes      | Certificate name (label)                                                                                   |
| `certContent`     | string             | —        | yes      | PEM-encoded certificate content                                                                            |
| `keyContent`      | string (sensitive) | —        | yes      | PEM-encoded private key content                                                                            |
| `chainContent`    | string             | —        | no       | PEM-encoded certificate chain                                                                              |
| `certPath`        | string             | —        | yes      | Destination path for the certificate                                                                       |
| `keyPath`         | string             | —        | yes      | Destination path for the private key                                                                       |
| `chainPath`       | string             | —        | no       | Destination path for the chain                                                                             |
| `owner`           | string             | —        | no       | Owner for all certificate files — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `group`           | string             | —        | no       | Group for all certificate files — a name or numeric id (see [User and group names](#user-and-group-names)) |
| `certMode`        | string             | `"0644"` | no       | Permissions for the certificate file                                                                       |
| `keyMode`         | string             | `"0600"` | no       | Permissions for the private key (restricted by default)                                                    |
| `chainMode`       | string             | `"0644"` | no       | Permissions for the chain file                                                                             |
| `validate`        | boolean            | `true`   | no       | Validate cert/key match via `openssl`                                                                      |
| _(SSH fields)_    |                    |          |          | See [SSH connection](#ssh-connection)                                                                      |
| _(become fields)_ |                    |          |          | See [Privilege escalation](#privilege-escalation-become)                                                   |

### Methods

| Method  | Description                                                          |
| ------- | -------------------------------------------------------------------- |
| `check` | Check if certificates are deployed and match desired state (dry-run) |
| `apply` | Deploy certificate, key, and optional chain to the remote node       |

### Output — `state`

| Field                  | Type     | Description                                          |
| ---------------------- | -------- | ---------------------------------------------------- |
| `name`                 | string   | Certificate name                                     |
| `status`               | enum     | `compliant`, `non_compliant`, `applied`, or `failed` |
| `current.certExists`   | boolean  | Whether the cert file exists                         |
| `current.keyExists`    | boolean  | Whether the key file exists                          |
| `current.chainExists`  | boolean  | Whether the chain file exists                        |
| `current.certSha256`   | string?  | SHA-256 of current cert file                         |
| `current.keySha256`    | string?  | SHA-256 of current key file                          |
| `current.chainSha256`  | string?  | SHA-256 of current chain file                        |
| `current.certKeyMatch` | boolean? | Whether cert and key modulus match                   |
| `changes`              | string[] | List of changes detected or applied                  |
| `error`                | string?  | Error message if status is `failed`                  |
| `timestamp`            | string   | ISO 8601 timestamp                                   |

### Example

```yaml
type: "@swamp/cfgmgmt/certificate"
name: web-cert
globalArguments:
  name: web-cert
  certContent: ${{ vault.get("web-cert", "cert") }}
  keyContent: ${{ vault.get("web-cert", "key") }}
  chainContent: ${{ vault.get("web-cert", "chain") }}
  certPath: /etc/ssl/certs/web.crt
  keyPath: /etc/ssl/private/web.key
  chainPath: /etc/ssl/certs/web-chain.crt
  owner: root
  group: ssl-cert
  nodeHost: "192.0.2.50"
  nodeUser: deploy
  become: true
```

---

## End-to-end example: deploy nginx on Fedora

This workflow ties together multiple cfgmgmt models to deploy nginx across a
fleet of Fedora servers. It uses a non-root `deploy` user with `become: true`
for privilege escalation, and demonstrates the multi-host factory pattern where
a single model targets multiple hosts via `forEach`.

### Models

Models declare connection fields (`nodeHost`/`nodeIdentityFile`) as runtime
`inputs`, referenced via `${{ inputs.* }}` in `globalArguments`. The workflow
provides per-host values at each `forEach` iteration.

```yaml
# models/webserver.yaml
type: "@swamp/cfgmgmt/node"
name: webserver
inputs:
  properties:
    hostname:
      type: string
    sshIdentityFile:
      type: string
  required: [hostname, sshIdentityFile]
globalArguments:
  hostname: ${{ inputs.hostname }}
  sshUser: deploy
  sshIdentityFile: ${{ inputs.sshIdentityFile }}
```

```yaml
# models/nginx-pkg.yaml
type: "@swamp/cfgmgmt/dnf"
name: nginx-pkg
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  packages:
    - nginx
  ensure: present
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

```yaml
# models/nginx-docroot.yaml
type: "@swamp/cfgmgmt/directory"
name: nginx-docroot
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  path: /var/www/html
  ensure: present
  owner: nginx
  group: nginx
  mode: "0755"
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

```yaml
# models/nginx-conf.yaml
type: "@swamp/cfgmgmt/file"
name: nginx-conf
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  path: /etc/nginx/nginx.conf
  ensure: present
  content: |
    worker_processes auto;
    events { worker_connections 1024; }
    http {
      include /etc/nginx/conf.d/*.conf;
    }
  owner: root
  group: root
  mode: "0644"
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

```yaml
# models/nginx-svc.yaml
type: "@swamp/cfgmgmt/systemd"
name: nginx-svc
inputs:
  properties:
    nodeHost:
      type: string
    nodeIdentityFile:
      type: string
  required: [nodeHost, nodeIdentityFile]
globalArguments:
  service: nginx
  ensure: running
  enabled: true
  nodeHost: ${{ inputs.nodeHost }}
  nodeUser: deploy
  nodeIdentityFile: ${{ inputs.nodeIdentityFile }}
  become: true
```

### Workflow — single host

When targeting a single host, pass the connection values directly in
`task.inputs`:

```yaml
name: deploy-nginx
description: Deploy nginx to a Fedora web server
jobs:
  - name: deploy
    steps:
      - name: gather
        description: Gather node facts
        task:
          type: model_method
          modelIdOrName: webserver
          methodName: gather
          inputs:
            hostname: "192.0.2.50"
            sshIdentityFile: /home/deploy/.ssh/id_ed25519

      - name: install
        description: Install nginx package
        task:
          type: model_method
          modelIdOrName: nginx-pkg
          methodName: apply
          inputs:
            nodeHost: "192.0.2.50"
            nodeIdentityFile: /home/deploy/.ssh/id_ed25519

      - name: docroot
        description: Create document root
        task:
          type: model_method
          modelIdOrName: nginx-docroot
          methodName: apply
          inputs:
            nodeHost: "192.0.2.50"
            nodeIdentityFile: /home/deploy/.ssh/id_ed25519

      - name: config
        description: Deploy nginx config
        task:
          type: model_method
          modelIdOrName: nginx-conf
          methodName: apply
          inputs:
            nodeHost: "192.0.2.50"
            nodeIdentityFile: /home/deploy/.ssh/id_ed25519

      - name: start
        description: Enable and start nginx
        task:
          type: model_method
          modelIdOrName: nginx-svc
          methodName: apply
          inputs:
            nodeHost: "192.0.2.50"
            nodeIdentityFile: /home/deploy/.ssh/id_ed25519
version: 1
```

### Workflow — multi-host factory pattern

The same models target multiple hosts using `forEach`. Each iteration overrides
connection fields via `task.inputs`. Each host's data is stored under its own
instance name (the host IP), so results never collide.

```yaml
name: deploy-nginx-fleet
description: Deploy nginx to a fleet of Fedora web servers
inputs:
  properties:
    hosts:
      type: array
      items:
        type: string
      default: ["192.0.2.50", "192.0.2.51", "192.0.2.52"]
    sshKey:
      type: string
      default: /home/deploy/.ssh/id_ed25519
jobs:
  - name: gather-facts
    description: Gather node facts
    steps:
      - name: gather-${{ self.host }}
        description: Gather facts from host
        forEach:
          item: host
          in: ${{ inputs.hosts }}
        task:
          type: model_method
          modelIdOrName: webserver
          methodName: gather
          inputs:
            hostname: ${{ self.host }}
            sshIdentityFile: ${{ inputs.sshKey }}
  - name: install
    description: Install nginx
    dependsOn:
      - job: gather-facts
        condition:
          type: succeeded
    steps:
      - name: install-${{ self.host }}
        description: Install nginx package
        forEach:
          item: host
          in: ${{ inputs.hosts }}
        task:
          type: model_method
          modelIdOrName: nginx-pkg
          methodName: apply
          inputs:
            nodeHost: ${{ self.host }}
            nodeIdentityFile: ${{ inputs.sshKey }}
  - name: configure
    description: Configure nginx
    dependsOn:
      - job: install
        condition:
          type: succeeded
    steps:
      - name: docroot-${{ self.host }}
        description: Create document root
        forEach:
          item: host
          in: ${{ inputs.hosts }}
        task:
          type: model_method
          modelIdOrName: nginx-docroot
          methodName: apply
          inputs:
            nodeHost: ${{ self.host }}
            nodeIdentityFile: ${{ inputs.sshKey }}
      - name: config-${{ self.host }}
        description: Deploy nginx config
        forEach:
          item: host
          in: ${{ inputs.hosts }}
        task:
          type: model_method
          modelIdOrName: nginx-conf
          methodName: apply
          inputs:
            nodeHost: ${{ self.host }}
            nodeIdentityFile: ${{ inputs.sshKey }}
  - name: start-service
    description: Start nginx
    dependsOn:
      - job: configure
        condition:
          type: succeeded
    steps:
      - name: start-${{ self.host }}
        description: Enable and start nginx
        forEach:
          item: host
          in: ${{ inputs.hosts }}
        task:
          type: model_method
          modelIdOrName: nginx-svc
          methodName: apply
          inputs:
            nodeHost: ${{ self.host }}
            nodeIdentityFile: ${{ inputs.sshKey }}
version: 1
```

After running, each model stores per-host data:

```bash
swamp data list nginx-pkg
# nginx-pkg / state / 192.0.2.50
# nginx-pkg / state / 192.0.2.51
# nginx-pkg / state / 192.0.2.52
```

Query a specific host's state with CEL:

```
data.latest("nginx-pkg", "192.0.2.50").attributes.status
```

Or get all hosts' states:

```
data.findBySpec("nginx-pkg", "state")
```

## License

AGPL-3.0-or-later. See [LICENSE.txt](LICENSE.txt). Originally written by Adam
Jacob as `@adam/cfgmgmt`.
