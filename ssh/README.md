# @swamp/ssh

Run commands, copy files, and open port forwards across a declared set of hosts
over SSH. Define the hosts once on the model, then target any subset by host
name or tag (`controlplane`), an explicit name list, a CEL expression
(`'cel:"prod" in host.tags'`), or `all`. Every host runs in parallel and records
its own result resource, so individual outcomes are auditable and workflows can
gate on them.

OpenSSH targets reuse long-lived connections via ControlMaster; Tailscale SSH
targets authenticate with tailnet identity and bypass multiplexing. Hosts can
mix both transports in one fleet, and each host can override the fleet defaults
(user, port, identity, proxy jump, auth mode, and more).

## Installation

```sh
swamp extension pull @swamp/ssh
```

## Quick start

Create the fleet instance, then author its `globalArguments`:

```bash
swamp model create @swamp/ssh awesome
swamp model edit awesome      # author globalArguments (shape below)
```

`globalArguments` for the `awesome` fleet:

```yaml
name: awesome
transport:
  kind: ssh
  user: deploy
  identityFile: ~/.ssh/awesome_ed25519
  controlMaster: { enabled: true, persistSec: 600 }
hosts:
  - name: web-1
    address: web-1.prod.example.com
    tags: [web, prod]
    attrs: { region: us-east-1 }
  - name: edge-1
    address: edge-1
    tags: [edge, prod]
    transport: { kind: tailscale, user: deploy }
```

Run methods. Every selector-taking method **requires** a `hosts` argument (there
is no default — see [Selectors](#selectors)):

```bash
swamp model method run awesome open --input hosts=all --json
swamp model method run awesome exec \
  --input hosts='tag:prod' \
  --input command='uptime' --json
```

Method arguments are passed as `--input key=value` on the CLI (use
`--input 'key:json=[…]'` for arrays/objects), or as an `arguments:` map in a
workflow step.

## Configuration shape

### `globalArguments`

| Field                 | Default        | Notes                                                                                |
| --------------------- | -------------- | ------------------------------------------------------------------------------------ |
| `name`                | (required)     | Model instance name.                                                                 |
| `transport`           | (required)     | Fleet-default transport. Discriminated on `kind`.                                    |
| `hosts`               | (required, ≥1) | Array of host records. Each may shallow-override `transport` and supply `attrs`.     |
| `defaultParallel`     | `8`            | Max concurrent hosts per method call. Per-call override available.                   |
| `defaultTimeoutSec`   | `300`          | Per-host timeout. Per-call override available.                                       |
| `failFast`            | `false`        | Stop scheduling new hosts on first failure (in-flight processes complete).           |
| `captureOutput`       | `true`         | Buffer stdout/stderr into the `run-*` resource. No cap. Per-call override available. |
| `runHistory`          | `50`           | gc setting for `runResult` resources.                                                |
| `sshBinary`           | `"ssh"`        | Test seam — point at a fake script in tests.                                         |
| `scpBinary`           | `"scp"`        | Same. scp runs `sshBinary` for its connection (`-S`).                                |
| `rsyncBinary`         | `"rsync"`      | Same.                                                                                |
| `tailscaleBinary`     | `"tailscale"`  | Same.                                                                                |
| `sshpassBinary`       | `"sshpass"`    | Only consulted for `auth.kind: password`.                                            |
| `identityContentMode` | `"auto"`       | How `identityContent` reaches ssh — see [Authentication](#authkind-key-default).     |
| `sshAgentBinary`      | `"ssh-agent"`  | Used to load `identityContent` into a per-call agent.                                |
| `sshAddBinary`        | `"ssh-add"`    | Same.                                                                                |

### Transport — `kind: ssh`

| Field                    | Notes                                                                                                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user`                   | Remote login user.                                                                                                                                                      |
| `port`                   | TCP port. Defaults to 22.                                                                                                                                               |
| `auth`                   | `{kind:"key"}` (default) or `{kind:"password", password: …}`. See [Authentication](#authentication).                                                                    |
| `identityFile`           | Path to a private key. Passed as `-i <file>` whenever set. Mutually exclusive with `identityContent`.                                                                   |
| `identityContent`        | PEM private key content (e.g. from `vault.get()`). Loaded into a per-call ssh-agent by default (see `identityContentMode`). Mutually exclusive with `identityFile`.     |
| `identityAgent`          | Path to an SSH agent socket (e.g. `~/.1password/agent.sock`).                                                                                                           |
| `identitiesOnly`         | If `true`, sets `IdentitiesOnly=yes` (refuse agent fallback).                                                                                                           |
| `hostKeyPolicy`          | `"pinned"`, `"tofu"`, `"accept-new"` or `"insecure"`. See [Host-key policy](#host-key-policy).                                                                          |
| `hostKeys`               | OpenSSH public-key lines the host must present. Implies `hostKeyPolicy: pinned`.                                                                                        |
| `knownHostsFile`         | Path to `known_hosts`. With a `hostKeyPolicy`, only allowed for `accept-new`.                                                                                           |
| `strictHostKeyChecking`  | One of `"yes"`, `"accept-new"`, `"no"`, `"off"`. Legacy; mutually exclusive with `hostKeyPolicy`.                                                                       |
| `connectTimeoutSec`      | Sets `ConnectTimeout`. Default 10s.                                                                                                                                     |
| `serverAliveIntervalSec` | Sets `ServerAliveInterval`.                                                                                                                                             |
| `proxyJump`              | `-J <user@bastion[,user@bastion2]>`.                                                                                                                                    |
| `proxyCommand`           | Raw `ProxyCommand` string (e.g. SSM/IAP wrappers).                                                                                                                      |
| `extraOptions`           | Array of `Foo=Bar` strings appended via `-o`.                                                                                                                           |
| `controlMaster`          | `{enabled: bool, persistSec: number}`. Both default (`true`, `600`); `persistSec` can be omitted and is ignored when `enabled: false`. Set `enabled: false` on Windows. |

### Transport — `kind: tailscale`

| Field             | Notes                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `user`            | Remote login user.                                                                                                                  |
| `tailscaleBinary` | Override the tailscale CLI binary for this host.                                                                                    |
| `sshExtraArgs`    | Array of system `ssh` arguments (e.g. `["-o", "ServerAliveInterval=15"]`). Not used by `copy`, which runs `scp` via `tailscale nc`. |

`tailscale ssh` has no flags of its own and rejects any placed before the
destination, but hands everything after the destination to the system `ssh`. The
model therefore runs `tailscale ssh -- <user>@<host> <ssh args>`, with
`sshExtraArgs`, `SendEnv`, and forward options all after the destination.

A host's `transport` field is a partial shallow override of the fleet default.
The `kind` is allowed to differ, so a single fleet can mix OpenSSH and Tailscale
members.

### Host

| Field       | Required | Notes                                                              |
| ----------- | -------- | ------------------------------------------------------------------ |
| `name`      | yes      | Used as the logical identifier in selectors and resource names.    |
| `address`   | yes      | Hostname / IP / tailnet name.                                      |
| `tags`      | no       | `string[]` — available to CEL selectors as `host.tags`.            |
| `attrs`     | no       | Free-form `Record<string, unknown>` — available as `host.attrs.*`. |
| `transport` | no       | Partial override of the fleet-default transport.                   |
| `env`       | no       | `Record<string, string>` — see "Forwarded env" below.              |

#### Forwarded env

Host `env` and the per-call `env` argument (which wins on key collision) are
sent to both `kind: ssh` and `kind: tailscale` hosts with `-o SendEnv=<key>`.
The server decides which keys it accepts.

**OpenSSH sshd** only accepts keys its `AcceptEnv` lists. Stock OpenSSH accepts
none, and distributions that set it (Debian, Ubuntu) list only a few standard
variables such as `LANG` and `LC_*`, so add your keys on each host:

```
# /etc/ssh/sshd_config
AcceptEnv APP
```

**Tailscale SSH server** only accepts keys listed in the `acceptEnv` field of
the matching SSH rule in your tailnet policy (wildcards such as `APP_*` are
allowed). The destination must run Tailscale v1.76.0 or later:

```json
"ssh": [{
  "action": "accept",
  "src": ["autogroup:member"],
  "dst": ["tag:server"],
  "users": ["deploy"],
  "acceptEnv": ["APP"]
}]
```

Only keys that are shell identifiers (`[A-Za-z_][A-Za-z0-9_]*`) are forwarded.
Other keys stay in the local spawn environment but get no `SendEnv`: ssh reads
`*` and `?` in a `SendEnv` pattern as wildcards, so a key like `AWS_*` would
forward every matching variable from the runner's own environment.

A key the server does not accept is silently absent in the remote shell. Keep
secrets out of `env` for hosts whose server should not see them — forwarded
values leave the runner for every host that accepts the key. Commands run with
`sudo: true` lose forwarded variables to sudo's `env_reset` unless sudoers keeps
them — see [sudo](#sudo).

## Authentication

### `auth.kind: "key"` (default)

Standard OpenSSH behavior. With `identityFile` set, the runner passes
`-i <file>`. Without `identityFile`, the SSH agent at `$SSH_AUTH_SOCK` is
consulted. Set `identityAgent` to point at a different agent socket (1Password,
yubikey-agent, per-fleet agent). Set `identitiesOnly: true` to refuse agent
fallback when an `identityFile` is provided.

```yaml
# Agent at $SSH_AUTH_SOCK (the default)
transport: { kind: ssh, user: deploy }

# 1Password agent
transport:
  kind: ssh
  user: deploy
  identityAgent: ~/.1password/agent.sock

# Key file, agent ignored
transport:
  kind: ssh
  user: deploy
  identityFile: ~/.ssh/awesome_ed25519
  identitiesOnly: true

# Inline key content from a vault (no file on disk)
transport:
  kind: ssh
  user: deploy
  identityContent: ${{ vault.get('my-vault', 'SSH_PRIVATE_KEY') }}
  identitiesOnly: true
```

When `identityContent` is set, the key never appears in argv or persisted
resources, and no external scripting or pre-loaded ssh-agent is required. How it
reaches ssh depends on the global `identityContentMode`:

| Mode             | Behavior                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto` (default) | Start a private `ssh-agent` for the call, load the key with `ssh-add -t <lifetime> -` over stdin, and point ssh at it (`IdentityAgent`, plus `-i` on the derived public key with `IdentitiesOnly=yes` so exactly that key is offered). The key never touches disk; the agent ends with the call, or with swamp. If the key cannot be loaded, the call fails. |
| `agent`          | The same as `auto`. Before 2026.12.28.2, `auto` fell back to a key file and `agent` did not.                                                                                                                                                                                                                                                                 |
| `file`           | Write the key to a temporary file (mode 0600), pass `-i <tmpfile>`, and remove it when the method completes or swamp ends. For runners without a usable `ssh-agent`, and keys with a passphrase.                                                                                                                                                             |

The agent path needs `ssh-agent` and `ssh-add` from OpenSSH 8.x or newer
(`ssh-add -` reads the key from stdin). Each key's agent lifetime is
`4 × timeoutSec × ⌈hosts / parallel⌉ + 60s` — enough for every batch of the call
— which on a large fleet with long timeouts can be hours. The agent holds every
`identityContent` key in the call, so agent-loaded hosts always use
`IdentitiesOnly=yes` (whatever `identitiesOnly` says) and offer only their own
key; a configured `identityAgent` is replaced for the call, with a warning. The
per-call agent is never forwarded: agent-loaded hosts get `ForwardAgent=no`,
which overrides `extraOptions` and `ForwardAgent yes` in the runner's
`ssh_config` (otherwise a target could sign as any other host in the call).
Hosts may carry the same key in different encodings (PEM or OpenSSH format);
they share one loaded key.

The agent does not outlive swamp, however swamp ends: a small `sh` helper holds
it, and when swamp is gone (even after `kill -9`) the helper ends the agent and
removes its `swamp-ssh-agent-<id>` directory at once. If the helper is killed
too, the agent exits by itself within about 10 seconds, but the directory
(socket and public key, never the private key) can stay. The helper needs `sh`
on the runner; without it, `auto` and `agent` fail.

`auto` and `agent` fail the call, before connecting, when `ssh-agent`, `ssh-add`
or `sh` is missing, when the temporary directory's path is too long for the
agent's socket, or when the key has a passphrase. Fix the cause, or set
`identityContentMode: file` to accept a key file for the length of each call.

In `file` mode the same kind of helper removes the key when swamp ends, even
after `kill -9`. The key can still stay on disk if the helper is killed together
with swamp (a container killed as a whole, a power loss), or if the runner has
no `sh`, in which case each call logs a warning. Use the agent where that
matters.

Versions before 2026.12.28.1 left the agent running when swamp was stopped
during a call. This version does not remove those. List them with:

```bash
ps -eo pid,etime,args | grep '[s]wamp-ssh-agent-'
```

An agent older than your longest call is a leftover: `kill` its pid and delete
the directory shown in its arguments.

Versions before 2026.12.28.2 could leave the private key itself behind in `file`
mode, and in `auto` when no agent could be used (the log then has a warning
about a temporary key file). This version does not remove those files either.
List them while no call is running, delete them, and consider replacing the key:

```bash
ls -ld "${TMPDIR:-/tmp}"/swamp-ssh-key-*
```

`identityFile` and `identityContent` are mutually exclusive. Setting both is a
validation error. Setting neither is fine — the SSH agent is consulted.

### Host-key policy

By default the runner's own `ssh_config` decides whether and how host keys are
checked. Set `hostKeyPolicy` (fleet-wide or per host) to make the posture
explicit in the definition:

| Policy       | Behavior                                                                                                                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pinned`     | Only the keys in `hostKeys` are accepted. Setting `hostKeys` alone implies `pinned`.                                                                                                |
| `tofu`       | Trust on first use. The first connection accepts the presented key and records it as a `hostKeyPin` resource; every later connection requires that key. A changed key fails closed. |
| `accept-new` | OpenSSH `StrictHostKeyChecking=accept-new` against `knownHostsFile` (or the runner's known_hosts).                                                                                  |
| `insecure`   | No verification (`StrictHostKeyChecking=no`, `UserKnownHostsFile=/dev/null`). For throwaway lab hosts only.                                                                         |

`pinned` and `tofu` verify against a per-call known_hosts file written for the
call and removed afterwards, with `StrictHostKeyChecking=yes`,
`GlobalKnownHostsFile=/dev/null`, `UpdateHostKeys=no`, `CheckHostIP=no` and
`VerifyHostKeyDNS=no`. A `KnownHostsCommand` in `extraOptions` is rejected for
these policies, and one in the runner's own `ssh_config` is overridden with
`KnownHostsCommand=none`. That option only exists on OpenSSH 8.5+, so before
connecting each call asks the ssh client whether it knows it
(`ssh -F /dev/null -G -o KnownHostsCommand=none`, which never connects) and
passes it only if so; an older client cannot read `KnownHostsCommand` from its
config either. If that check gives any other answer — for example an `sshBinary`
wrapper that does not pass `-F` and `-G` through — the call refuses to connect
to pinned and tofu hosts rather than guess. `scp` and `rsync` run `sshBinary`
too (`scp -S`, `rsync -e`), so copies use the client that was checked. The rest
of the runner's `ssh_config` (jump hosts, identities) still applies. The key is
looked up under a fixed `HostKeyAlias` derived from the host's address and port,
so `HostName` mappings in the runner's `ssh_config`, `ProxyCommand`, and keys
already in `~/.ssh/known_hosts` neither help nor hurt — the declared policy is
the only source. These options are emitted before `extraOptions`, so
`extraOptions` cannot loosen them. `open` applies the same options to the
ControlMaster connection, and a host with a policy gets its own ControlPath, so
a master opened under a different policy is never reused. After changing a
host's policy or `hostKeys`, a master still running on the old path is not
reused, but `close` only addresses the new path, so the old one lingers until
its `persistSec` expires.

```yaml
# Pin from collect-host-public-key output (or any .pub line)
transport:
  kind: ssh
  user: deploy
  hostKeys:
    - ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI... root@web-1

# Rebuilt-often hosts: trust on first use
transport:
  kind: ssh
  user: deploy
  hostKeyPolicy: tofu
```

**tofu pins.** A pin is keyed by `address:port` (instance `hostKeyPin-<hash>`),
so several sshd instances on one address keep separate pins and renaming a host
keeps its pin. When a key does not match, the host fails with:

```
host key changed for 10.0.0.1:22: pinned SHA256:<pinned>, presented SHA256:<presented>
```

A normal call never replaces a pin, and a pin resource that exists but cannot be
read fails the call before connecting rather than being treated as first
contact. The typed `host key changed` message is built from ssh's stderr, so
with `captureOutput: false` a mismatch still fails the host but reports as a
plain exit 255. After a deliberate rebuild, run `repin` — the only way a pin
changes:

```bash
swamp model method run awesome repin --input hosts=web-1 --json
```

`repin` connects over a fresh connection (bypassing ControlMaster) and, only if
that probe succeeds (key exchange and authentication), records the presented key
as a new `hostKeyPin` version with `previousFingerprints`, logs old and new
fingerprints, and closes the host's existing ControlMaster so no later call
multiplexes over a connection authenticated under the old key. It also replaces
an unreadable pin. The probe runs `exit 0`, which every remote login shell
accepts — POSIX shells and Windows OpenSSH's `cmd.exe` and PowerShell alike.

**First contact is trust-on-first-use.** The call that pins a host runs its
command against whatever key the host presented — that is what tofu means; use
`pinned` when that is not acceptable. Two first-contact calls racing on the same
host each pin the key they saw; the pin is re-read before writing, so a
differing key fails the later call, but the store has no compare-and-swap and
two writes in the same instant cannot be ordered. A tofu call that reuses an
existing ControlMaster while no pin exists logs a warning: nothing was verified
on that call. It refuses hosts whose policy is not `tofu`.

**Combinations.** `hostKeyPolicy` and `strictHostKeyChecking` are mutually
exclusive; `hostKeys` is only for `pinned`; `knownHostsFile` is only for
`accept-new`. Violations are reported at validation time against the host
(`hosts[i].transport`), after merging fleet defaults with the host override.
Hosts with no policy and no `hostKeys` behave exactly as before.

**Limits.** The policy covers the target host. A `proxyJump` bastion is
authenticated by a separate ssh process that does not receive these options —
declare the bastion as its own fleet host with a policy, or use `proxyCommand`
with explicit options, if it must be pinned too. Tailscale hosts authenticate
with tailnet identity and ignore host-key settings; tailscale `copy` (scp over
`tailscale nc`) checks keys under the runner's defaults.

### `auth.kind: "password"`

Wraps every `ssh` / `scp` / `rsync` call in `sshpass -e`. The password is
provided via `${{ vault.get('<vault>', '<key>') }}`. Swamp's vault expression
evaluator resolves the value during definition evaluation and hands the literal
string to the model as part of `globalArguments`. The runner then:

- never writes the password to `runResult.args` — only the method arguments
  (command, src/dst, …) are recorded there, and the password lives in
  `globalArguments`, not method args;
- places the password in the spawned process's `SSHPASS` env var, **never** in
  argv (so it can't appear in `runResult.argv` either);
- relies on ControlMaster to amortize auth — once the master is open,
  multiplexed calls don't re-prompt.

```yaml
transport:
  kind: ssh
  user: deploy
  auth:
    kind: password
    password: ${{ vault.get('hosts-vault', 'WEB_PASSWORD') }}
```

A `sshpass-available` pre-flight check fails if any host in the fleet uses
password auth and `sshpassBinary` is not resolvable on `PATH`. (Checks see only
the fleet definition, not the per-call selection, so this is scoped to the whole
fleet.)

## Selectors

Valid forms for the `hosts` argument on every selector-taking method:

```yaml
hosts: all # every host in the fleet
hosts: [web-1, web-2] # exact name list
hosts: controlplane # bare: host name first, then tag
hosts: name:controlplane-fsn1-0 # explicit host name
hosts: tag:controlplane # explicit tag
hosts: 'cel:"prod" in host.tags' # CEL predicate, evaluated per host
```

A **bare string** resolves to an exact host name first, then (if no name
matches) to hosts carrying that tag. Use the `name:` / `tag:` prefixes to
disambiguate when a host name collides with a tag value — a bare token always
prefers the name. Use the `cel:` prefix for a predicate.

> **Deprecated:** a bare string that is a CEL expression (no `cel:` prefix, e.g.
> `'"prod" in host.tags'`) is still evaluated as CEL for backward compatibility,
> but logs a deprecation warning and will error in a future version. Add the
> `cel:` prefix.

CEL variables visible to a `cel:` selector:

```
host.name        : string
host.address     : string
host.port        : int
host.user        : string                 # post-merge effective user
host.tags        : list<string>
host.transport   : string                 # "ssh" | "tailscale"
host.env         : map<string, string>
host.attrs       : map<string, dyn>
```

Bundled CEL functions:

- `matchesRegex(s, pat)` — JavaScript-regex test against `s`.
- `cidrContains(cidr, addr)` — true if `addr` is inside `cidr` (IPv4 or IPv6).

Missing `host.attrs.<key>` references make the host not match; a debug-level log
line names the host and the missing key. A malformed expression, or a selector
that matches no hosts, fails the method with a clear error before any connection
is attempted (validated when the method runs — swamp does not pass method
arguments to pre-flight checks). The [`resolve`](#resolve) method is the one
exception to the empty-match rule: it records zero matches as data (`count: 0`)
instead of failing — a malformed expression still fails it.

## Methods

### `apply`

Synchronizes `host-<name>` resources with the current `hosts[]`. Writes one
`host` resource per entry and deletes stale `host-*` resources whose names have
disappeared from `hosts[]` since the last apply. Idempotent — safe to re-run.
Each ssh host record also carries the host's
[connection facts](#connection-facts), the same ones `resolve` reports.

### `resolve`

```yaml
arguments:
  hosts: tag:prod # any selector form — see Selectors above
```

Resolves the selector against the fleet and records the answer as data — nothing
is spawned, no connection is made. Writes one `selection` resource named
`resolve-<hash>`, where the hash is stable per selector so repeated resolves
version the same resource instead of proliferating. The resource contains the
normalized selector text, the match `count`, and one record per matched host
with `name`, `address`, `port` (ssh only), `user`, `tags`, `attrs`, `transport`,
and for ssh hosts the [connection facts](#connection-facts) below — never
credential material (auth, identity files or content). Proxy settings appear
only as a digest.

**Zero matches is a success**, not an error: the resource records an empty
`hosts` list with `count: 0`. That is the structured "matched nothing" answer
the connecting methods cannot give — they throw on an empty selection, and still
do. A malformed selector (e.g. bad CEL) still fails the method.

The write is tagged `{fleet, method: "resolve", count}` (string values), so a
`runModel` caller can gate on zero matches straight off the returned handle,
without reading resource content:

```ts
const run = await ctx.runModel?.({
  definition: "awesome",
  method: "resolve",
  arguments: { hosts: "tag:prod" },
});
if (!run) throw new Error("runModel is unavailable in this context");
if (!run.ok) throw new Error(`resolve failed: ${run.error.message}`);

if (run.resources[0].tags.count === "0") {
  // Nothing matched — skip the rollout instead of erroring.
}
const selection = await ctx.readResource(run.resources[0].name);
// selection.hosts: [{ name, address, port?, user?, tags, attrs, transport,
//   hostKeyPolicy?, proxyDigest?, bindAddress?, controlMaster?, controlOptions? }]
```

Use it for planning and per-host templating downstream (the member list plus
each host's `attrs`/`tags`), or to gate a workflow on "does `tag:prod` match
anything?" before acting.

```bash
swamp model method run awesome resolve --input hosts='tag:prod' --json
```

#### Connection facts

`resolve`'s hosts and `apply`'s `host` records report how each ssh host is
reached and how its key is checked, with the fleet defaults and the host's own
transport merged. A model driving the fleet through `runModel` can use them to
refuse a host, for example one whose key is not pinned, or one a second fleet
reaches by another route. Tailscale hosts have none of these fields.

| Field            | Value                                                                                                                                                                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hostKeyPolicy`  | The policy the connection uses: `pinned` (also when only `hostKeys` is set), `tofu`, `accept-new` or `insecure`. Absent when no policy is set.                                                                                                                                |
| `proxyDigest`    | Hex SHA-256 of the proxy settings passed to ssh: `proxyCommand`, any `ProxyJump`/`ProxyCommand` in `extraOptions`, then `proxyJump`, in that order. Never the values themselves. Absent when no proxy setting is passed; an explicit `ProxyCommand=none` still counts as one. |
| `bindAddress`    | The first `BindAddress` in `extraOptions`. Absent when there is none.                                                                                                                                                                                                         |
| `controlMaster`  | Whether ControlMaster is enabled (`controlMaster.enabled`).                                                                                                                                                                                                                   |
| `controlOptions` | The `ControlPath`, `ControlMaster` and `ControlPersist` entries of `extraOptions`, verbatim. Absent when there are none.                                                                                                                                                      |

Read them with these limits in mind:

- **They describe what swamp passes to ssh.** The runner's ssh_config can add a
  proxy, a bind address or host-key settings for a host, and the extension
  cannot see it.
- **A missing `hostKeyPolicy` is not a safe default.** It means the extension
  does not control host-key checking: `strictHostKeyChecking`, `extraOptions` or
  the runner's ssh_config decide, and the key may not be checked at all. A model
  that gates on host identity should require `pinned` or `tofu`.
- **Equal digests mean the same proxy settings were passed.** Different digests
  do not prove different routes: ssh ignores a proxy setting when an earlier one
  wins, and the digest still counts it. A model that refuses on a mismatch errs
  toward refusing.
- **The digest is a plain SHA-256** so it can be compared across fleets. A proxy
  command with a guessable credential in it could be confirmed by hashing
  guesses; keep secrets out of proxy commands.
- **Records written before this version lack the fields.** Run `apply` or
  `resolve` again rather than reading a missing field as "no proxy" or "no
  policy".

### `open` / `check` / `close`

ControlMaster lifecycle. For `ssh` hosts: `open` issues
`ssh -fN -o ControlMaster=yes`, `check` runs `ssh -O check`, `close` runs
`ssh -O exit`. For `tailscale` hosts there is no master — `open`/`close` are
recorded as no-op `ok`, and `check` probes by running `true` over
`tailscale ssh`. `open` also no-ops for `ssh` hosts with
`controlMaster.enabled: false`. Each selected host emits a `masterAudit-<host>`
event.

The `master-writable` pre-flight check (run for `open`, and by
`swamp model validate`) requires the per-fleet socket directory to be 0700. It
passes without touching the directory when no `ssh` host has ControlMaster
enabled — a fleet-level `enabled: false`, per-host overrides, or an
all-tailscale fleet.

**Windows control hosts:** OpenSSH for Windows does not support ControlMaster,
so set `transport.controlMaster.enabled: false`. With the default
(`enabled: true`), `master-writable` — and therefore `validate` — still fails on
Windows, with a message naming the hosts and saying ControlMaster is
unsupported; that failure is expected, not a permissions problem.

### `exec`

```yaml
arguments:
  hosts: 'cel:"prod" in host.tags'
  command: systemctl reload nginx
  sudo: true # escalates the whole command, see "sudo" below
  stdin: | # optional, fed to the remote process's stdin
    optional stdin
  okExitCodes: [0, 1] # optional, see "Exit codes" below
```

Writes one `run-exec-<host>` per matched host. Fails the method when any host
exits non-zero, is killed by a signal, or fails to spawn — RunResult resources
are written before the error is raised. `okExitCodes` widens which exit codes
count as success.

#### `argv`

Pass `argv` instead of `command` when the command is built from data. Each
element is POSIX single-quoted before the remote shell sees it, so it arrives
literally — no expansion, globbing, or operators, and no quoting for the caller
to get wrong. Exactly one of `command` or `argv` is required.

```yaml
arguments:
  hosts: tag:web
  argv: ["install", "-m", "0644", "/tmp/my file", "/etc/app/app.conf"]
  sudo: true # → sudo -n -- 'install' '-m' ... (no sh -c wrapper)
```

Because the vector carries no shell syntax, `sudo` prefixes it directly, so
sudoers rules scoped to the binary keep matching. Unlike `command`, nothing is
re-exported across sudo: variables forwarded with `env` are reset by sudo's
`env_reset` under `argv` + `sudo`. `$VAR` inside an element is passed literally;
use `command` when you need the remote shell to expand it.

#### sudo

`sudo: true` runs the entire command as root, non-interactively (`sudo -n`):

- A plain command — words made of letters, digits, and `_ - . / : @ % + , =` (no
  word starting with `=`) separated by single spaces — is sent as
  `sudo -n -- <command>`, e.g. `sudo -n -- systemctl reload nginx`. Sudoers
  rules that allow only specific binaries keep working.
- Anything using shell syntax (`;`, `&&`, `||`, `|`, redirects, quotes, `$`,
  globs, `~`, newlines, …) is sent as `sudo -n -- sh -c '<command>'`, so every
  statement, redirect, and expansion runs in the escalated shell. `~` and
  variables therefore expand as root, the command runs under POSIX `sh` rather
  than your login shell, and a sudoers policy scoped to specific binaries must
  also allow `sh` — otherwise sudo fails with "a password is required". Use
  `script` with `interpreter: bash` for bash-only syntax.
- Variables forwarded with `env` (host or per-call) would otherwise be dropped
  by sudo's `env_reset` before the escalated shell expands them, so a wrapped
  command re-exports the ones it references as `$APP` or `${APP…}`:
  `sudo -n -- env "APP=$APP" sh -c '...'`. Your login shell expands `$APP`
  exactly as it did before wrapping; a forwarded variable the server did not
  accept arrives empty. Like any value expanded into a sudo command line,
  re-exported values appear in sudo's log and the remote process list, so
  forwarded variables the command does not reference are never re-exported. Keys
  that aren't shell identifiers, and the main variables sudo resets for safety
  (`PATH`, `HOME`, `SHELL`, `IFS`, `ENV`, `BASH_ENV`, `LD_*`, `DYLD_*`), are not
  re-exported either. A sudoers policy scoped to specific binaries then also
  needs to allow `env`.
- Nothing else carries forwarded env across sudo. A plain command that reads a
  variable from its environment (`printenv APP`, a service binary reading
  `APP`), a wrapped command's unreferenced variables, and every
  [`script`](#script) body start without them. To pass a variable through, keep
  it in sudoers for the SSH user — on top of the server accepting the key (see
  [Forwarded env](#forwarded-env)):

  ```
  # visudo -f /etc/sudoers.d/swamp-env
  Defaults:deploy env_keep += "APP"
  ```

  Kept variables follow sudoers rules: a key that is also in `env_check` is
  dropped when its value contains `%` or `/`, and a value starting with `()` is
  removed unless the `env_keep` entry also matches the value
  (`env_keep += "APP=()*"`). sudo's default text log records the command line,
  not kept variables, so a kept value stays out of it unless a wrapped command
  also references it (it is still re-exported then) — use `script` when a value
  must stay out of that log. sudo's JSON event log records the full command
  environment either way.
- The wrapped form assumes a POSIX-compatible login shell (sh, bash, zsh, dash,
  ksh) for the SSH user. csh/tcsh fail loudly instead of running anything
  unprivileged: they reject a multi-line command and abort when a forwarded
  variable is not set. fish silently alters backslashes, because it treats `\\`
  and `\'` inside single quotes as escapes. Use `script` for multi-line or
  backslash-containing commands on those hosts.

### `script`

```yaml
arguments:
  hosts: all
  script: |
    set -euo pipefail
    apt-get update
    apt-get install -y nginx
  interpreter: bash # default sh
  sudo: true
  okExitCodes: any # optional, see "Exit codes" below
```

Pipes the script over stdin to `sh -s --` (or chosen interpreter), so the model
never constructs a remote command line. Fails the method on non-zero exit (same
semantics as `exec`), and takes the same `okExitCodes` argument.

`sudo: true` runs `sudo -n -- <interpreter> -s --` (python3:
`sudo -n -- python3 -`) with the body on stdin. sudo's `env_reset` applies, so a
forwarded `env` variable reaches the script only when sudoers `env_keep` lists
it — see [sudo](#sudo).

### `copy`

```yaml
arguments:
  hosts: tag:web
  src: ./nginx.conf
  dst: /etc/nginx/nginx.conf
  direction: to # "to" or "from"
  recursive: false
  useRsync: false # default scp; rsync when true
```

Fails the method on non-zero exit (same semantics as `exec`). There is no
`okExitCodes` here — a transfer either moved the bytes or it did not.

#### Atomic copy

```yaml
arguments:
  hosts: tag:web
  src: ./nginx.conf
  dst: /etc/nginx/nginx.conf
  direction: to
  atomic: true
  mode: "0644" # optional chmod
  owner: root:root # optional chown
  verifySha256: true # optional: compare with the local file
```

With `atomic: true`, each host first creates an empty, owner-only (0600) staging
file next to `dst` (`.nginx.conf.swamp-<random>`) and receives the upload into
it, so the content is never readable by other users while in flight. One remote
step then checks its sha256 against the local source, sets owner and mode, and
renames it over `dst` — readers never see a partial file, and a failed check
leaves `dst` untouched. The staging file is removed on any later failure,
including a failed upload or a finalize step that could not connect.

The rename replaces `dst` with a new file, so attributes are set explicitly
rather than inherited:

| Attribute | With the option               | Without it, existing `dst`                                                                                    | Without it, new `dst`                                                                                                                |
| --------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| mode      | `mode` (setuid/setgid kept)   | the existing file's mode                                                                                      | the local source file's permission bits less the remote umask, as scp does — setuid/setgid/sticky dropped (0600 on a Windows runner) |
| owner     | `owner` (needs the privilege) | the existing owner when the ssh user may set it; otherwise the ssh user, with a warning in the run's `stderr` | the ssh user                                                                                                                         |

A `dst` that is a directory or a symlink is refused rather than having the file
moved into the directory or replacing the link — point `dst` at the link's
target to update it.

Constraints: `direction: to`, a single file (not `recursive`), and a file path
for `dst` that does not start with `~` (use an absolute path, or one relative to
the login directory without `~/`). `mode`, `owner` and `verifySha256` require
`atomic`. The rename needs the ssh user to have write access to `dst`'s
directory, and `owner` usually needs root — there is no sudo for copy. The
remote needs a POSIX `sh`, and `sha256sum` or `shasum` for `verifySha256`;
`verifySha256` reads the whole local file into the runner's memory to hash it.
Each host still records one `run-copy-<host>`; a failure's `error` names the
stage (`prepare failed`, `upload failed` or `finalize failed`).

### `forward`

```yaml
arguments:
  hosts: [web-1]
  action: open # "open" | "cancel" | "list"
  spec: "9090:localhost:9090"
  type: L # "L" (local→remote) or "R" (remote→local)
```

For `ssh` transport: `ssh -O forward / -O cancel` against the master. For
`tailscale`: spawns a detached `tailscale ssh -- <dest> -N -L <spec>` child,
records the pid in a `forwardState` resource; `cancel` kills the pid. `list`
reads the recorded `forwardState` resources for the selected hosts.

### `collect-host-public-key`

```yaml
arguments:
  hosts: all
  hostKeyPath: /etc/ssh/ssh_host_ed25519_key.pub # default
```

Reads the specified public key file from each selected host over SSH, validates
it as a single OpenSSH public key line, extracts the key algorithm, and computes
its SHA256 fingerprint. Writes one `hostPublicKey-<host>` resource per host.

The method rejects private key content (`-----BEGIN`), multi-line output, empty
files, and unrecognized key algorithms. Use this to observe remote host key
material for host certificate workflows — the method reads and validates, it
does not sign or manage certificates.

```bash
swamp model method run awesome collect-host-public-key \
  --input hosts=all --json

# Query a single host's collected key
swamp data get awesome hostPublicKey-web-1 --json
```

Output resource fields:

| Field         | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| `name`        | Host name from the fleet definition.                            |
| `host`        | Host address.                                                   |
| `user`        | SSH user (if set).                                              |
| `hostKeyPath` | Path to the key file that was read.                             |
| `publicKey`   | Full public key line (`<algo> <base64> [comment]`).             |
| `algorithm`   | Key algorithm (e.g. `ssh-ed25519`, `ssh-rsa`).                  |
| `fingerprint` | `SHA256:<base64>` fingerprint matching `ssh-keygen -lf` output. |
| `observedAt`  | ISO 8601 timestamp of collection.                               |

### `repin`

```yaml
arguments:
  hosts: web-1
```

Replaces the tofu host-key pin of each selected host with the key it presents
now. See [Host-key policy](#host-key-policy).

## Exit codes

A method fails when any selected host fails. A host fails when it exits with a
code that isn't allowed, is killed by a signal, or fails to spawn. By default
the only allowed code is `0`.

### `okExitCodes` — treating a non-zero exit as an answer

`exec` and `script` accept an optional `okExitCodes` that widens which exit
codes count as success:

| Value    | Meaning                                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| omitted  | Only exit `0` succeeds. The default.                                                                                                                     |
| `[0, 1]` | Exit `0` and `1` succeed; everything else fails.                                                                                                         |
| `[1]`    | Exit `1` succeeds and exit `0` **fails** — the array _replaces_ the default, it does not extend it. List `0` explicitly whenever it is still acceptable. |
| `"any"`  | Every exit code succeeds.                                                                                                                                |

Codes must be integers in `0..255` and the array must be non-empty; anything
else is rejected before a connection is attempted. `copy`, `open`, `check`,
`close`, `forward`, and `collect-host-public-key` do not take the argument — for
those, a non-zero exit is never an answer you asked for.

Three things `okExitCodes` never suppresses, no matter its value:

- **Spawn failures** — the local `ssh`/`scp` binary could not be started.
- **Timeouts** — the host exceeded `timeoutSec` and was killed (`SIGTERM`). The
  method returns about `timeoutSec` after the host started, with ControlMaster
  on or off. Only the local `ssh` process is killed: the remote command is not
  stopped and runs until it ends, because no remote terminal is allocated to
  hang up. Output written up to the kill is kept: reading continues for up to
  250 ms after the process exits. With ControlMaster on, the master keeps the
  output pipes open until the remote command ends, so reading stops after that
  grace period and the `run-<method>-<host>` record carries
  `outputTruncated: true`. The same flag marks a host that exited normally while
  a background process it started still held the pipes when a timeout or
  `failFast` cancel arrived; its real exit code is kept.
- **Signal kills** — the process died by signal rather than exiting.

All three produce no exit status at all, so there is nothing for a guard command
to interpret; the host fails and the method throws. An _allowed_ exit code, by
contrast, is not a failure anywhere in the pipeline — in particular it does not
trip `failFast`, so the remaining hosts still run.

> **Prefer an explicit list over `"any"`.** OpenSSH reports _its own_ errors as
> exit `255` — an unreachable host, a rejected key, a DNS failure. Under
> `okExitCodes: "any"` those are indistinguishable from your command's own exit
> codes and the run reports success. `[0, 1]` says what you actually mean;
> `"any"` also swallows connection failures.

### Passing the argument

From the CLI, `okExitCodes` is a structured value, so use the `:json` suffix:

```bash
# Which hosts already have the config file? `test -f` answers 0 or 1.
swamp model method run awesome exec \
  --input hosts=all \
  --input command='test -f /etc/nginx/nginx.conf' \
  --input okExitCodes:json='[0, 1]' --json
```

In a workflow step it is ordinary YAML:

```yaml
arguments:
  hosts: all
  command: test -f /etc/nginx/nginx.conf
  okExitCodes: [0, 1]
```

### What `exec` and `script` return

Every selected host records its own `run-<method>-<host>` resource with the
verbatim `exitCode`, whether or not that code was allowed, and the method
returns one data handle per host in fleet order. An allowed non-zero exit leaves
the resource's `error` field unset — it was a successful run that answered "no".

Each handle carries the write's tags:

| Tag        | Value                                                                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `fleet`    | `globalArguments.name`.                                                                                                                                                              |
| `host`     | Host name from the fleet definition.                                                                                                                                                 |
| `method`   | `exec`, `script`, or `copy`.                                                                                                                                                         |
| `exitCode` | The exit code as a string (`"0"`, `"1"`, `"255"`). **Absent** when the process was killed by a signal or failed to spawn — there was no exit status, which is not the same as `"0"`. |

Tag values are always strings; compare against `"0"`, not `0`. swamp adds its
own `type`, `specName`, and `modelName` tags to the same map.

The resource's `args` field echoes back the `okExitCodes` you passed (and omits
the key entirely when you passed none), so the audit trail records which codes
the run was told to accept.

### Reading the result from another model

This is what `okExitCodes` exists for. `context.runModel()` returns the handles
on success but only `{ ok: false, error }` on failure — so a guard command whose
non-zero exit throws costs you the handles, and with them the race-free way to
read back exactly the resources this run wrote. Declaring the expected codes
keeps the run on the success path:

```ts
const run = await ctx.runModel?.({
  definition: "awesome", // or: modelType + name for direct execution
  method: "exec",
  arguments: {
    hosts: "all",
    command: "test -f /etc/nginx/nginx.conf",
    okExitCodes: [0, 1], // 1 means "absent", not "broken"
  },
});

if (!run) throw new Error("runModel is unavailable in this context");
if (!run.ok) throw new Error(`nginx.conf probe failed: ${run.error.message}`);

// run.resources is the DataHandle[] the method returned — one per host.
const missing = run.resources
  .filter((h) => h.tags.exitCode === "1")
  .map((h) => h.tags.host);
```

Branching on `h.tags.exitCode` needs no resource read at all. Fetch content only
when you want stdout:

```ts
const data = await ctx.readResource(run.resources[0].name);
```

Two constraints on the caller, both enforced by swamp rather than by this model:
the calling extension must list `@swamp/ssh` in its manifest `dependencies`
(cross-extension calls are authorized fail-closed), and `runModel` is
unavailable in remote execution contexts — keep the call in a local orchestrator
model or a workflow.

### Reading results from the CLI

The resources are written before any error is raised, so they are available
whether the method succeeded or failed:

```bash
# One host's full result — exitCode, signal, stdout, stderr, argv, timing.
swamp data get awesome run-exec-web-1 --json

# Browse the audit trail; the interactive picker filters by tag key/value.
swamp data query
```

In workflow CEL, `data.findByTag("host", "web-1")` and
`data.findByTag("fleet", "awesome")` select by the same tags.

### When a host genuinely fails

The method throws an aggregate naming only the hosts that actually failed, with
each one's reason and last line of stderr:

```
exec failed on 2/4 host(s): db-1 (exit 9: permission denied); web-3 (killed by SIGTERM)
```

Hosts skipped by `failFast` are recorded with a `skipped:` error and are not
counted as failures — they never ran.

### When a run is cancelled

Ctrl-C, `--timeout` and `swamp workflow cancel` stop a call: running `ssh`,
`scp` and `rsync` processes are killed, no further host starts, and the method
fails. A killed host is recorded with a `cancelled:` error, a host that never
started with `skipped: the run was cancelled`. As with a timeout, only the local
process is stopped; the remote command may run on until it ends.

An interrupted atomic copy still tries to remove its staging file, for up to 2
seconds. A host that does not answer in that time can keep one.

### Recipes

| Command                     | `okExitCodes` | Why                                                         |
| --------------------------- | ------------- | ----------------------------------------------------------- |
| `test -f /path`             | `[0, 1]`      | 0 = present, 1 = absent.                                    |
| `command -v docker`         | `[0, 1]`      | 0 = installed, 1 = not found.                               |
| `grep -q pattern /etc/file` | `[0, 1]`      | 0 = match, 1 = no match (2 is a real error — leave it out). |
| `systemctl is-active nginx` | `[0, 3]`      | 0 = active, 3 = inactive/failed.                            |
| `diff -q a b`               | `[0, 1]`      | 0 = same, 1 = differs (2 = trouble).                        |
| `id -u deploy`              | `[0, 1]`      | 0 = user exists, 1 = does not.                              |

Note each of these lists the codes the command actually documents, and no others
— a code outside the list still fails the method, which is what you want when
the guard itself breaks.

## Output capture

`captureOutput: true` (the default, set on `globalArguments` or per call)
buffers stdout/stderr in memory and writes them verbatim to the
`runResult.stdout` / `runResult.stderr` fields. No cap, no truncation.

`captureOutput: false` lets stdout/stderr stream through to the runner's own
stdout/stderr (`Deno.Command` with `stdout: "inherit"`); only exit code and
timing reach the resource.

## Resources

| Name            | Cardinality                  | gc                | Notes                                                                                                                           |
| --------------- | ---------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `host`          | one per host in `hosts[]`    | 10                | Written by `apply`; tagged `{fleet: <globalArguments.name>}`. ssh hosts carry [connection facts](#connection-facts).            |
| `runResult`     | one per (method, host, call) | `runHistory` (50) | Per-host result. Instance name `run-<method>-<host>`. Tagged `{fleet, host, method, exitCode}` — see [Exit codes](#exit-codes). |
| `forwardState`  | one per (host, type, spec)   | 50                | pid for tailscale; ControlPath for ssh.                                                                                         |
| `masterAudit`   | append per host              | 100               | `open` / `check` / `exit` events.                                                                                               |
| `hostPublicKey` | one per host                 | 10                | Written by `collect-host-public-key`. Raw key, algorithm, fingerprint.                                                          |
| `selection`     | one per distinct selector    | 10                | Written by `resolve`. Instance `resolve-<hash>`, stable per selector. Tagged `{fleet, method, count}`; no credential material.  |
| `hostKeyPin`    | one per tofu `address:port`  | 20                | Written on tofu first contact and by `repin`. Instance `hostKeyPin-<hash>`. Keys, fingerprints, `previousFingerprints`.         |

## License

GNU Affero General Public License v3, with the Swamp Extension and Definition
Exception. See `LICENSE.txt`.
