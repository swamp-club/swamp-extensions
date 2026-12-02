# @swamp/cve/dirtyfrag

Detects and mitigates the **Dirty Frag** Linux local privilege escalation
vulnerability class, which chains two kernel bugs to write attacker-controlled
bytes into the page cache of suid binaries or `/etc/passwd` via `splice()`.

- **CVE-2026-43284** -- xfrm-ESP page-cache write (fixed upstream in 7.1-rc3,
  commit f4c50a4034e6)
- **CVE-2026-43500** -- RxRPC RXKAD page-cache write (fixed upstream in 7.1-rc3,
  commit aa54b1d27fe0)

Ubuntu, Debian and SUSE ship kernel updates that fix both; Red Hat fixes
CVE-2026-43284 and lists CVE-2026-43500 as not affecting RHEL, which does not
ship the rxrpc module.

Affected kernels span ~9 years of Linux releases across all major
distributions. See
[github.com/V4bel/dirtyfrag](https://github.com/V4bel/dirtyfrag) for the
original disclosure.

## Installation

```bash
swamp extension pull @swamp/cve/dirtyfrag
```

Or clone this repo and the model is discovered automatically from
`extensions/models/`.

## What It Detects

| Check | How |
|---|---|
| Vulnerable kernel modules | `/proc/modules`, `/sys/module/`, `/lib/modules/` for esp4, esp6, rxrpc |
| Built-in rxrpc | `modules.builtin` grep (common on Ubuntu) |
| Patch status (both CVEs) | Reads `ID` and `VERSION_ID` from `/etc/os-release` and the package installed for the running kernel's release: on Debian and Ubuntu the source package of `linux-modules-$(uname -r)` (or `linux-image-$(uname -r)`) via `dpkg-query`, plus the running build's version from `/proc/version_signature` (Ubuntu) or `uname -v` (Debian); on RPM distributions `rpm -qf /lib/modules/$(uname -r)`. Each CVE is compared with the vendor's fixed version for that release and kernel package (see [Patch detection](#patch-detection)) |
| User namespace availability | `unprivileged_userns_clone` sysctl + AppArmor restriction check |
| Module blocklisting | `/etc/modprobe.d/` scan for esp4/esp6/rxrpc install/blocklist rules |
| Page cache corruption (`/usr/bin/su`) | `od` hex dump of first 192 bytes, checks for shellcode signature `31ff31f631c0b06a` |
| Page cache corruption (`/etc/passwd`) | Checks if root entry has empty password field (`root::`) |
| XFRM SA exploit pattern | `ip xfrm state` for sequential SPIs matching `0xDEADBE1x`; needs root (`CAP_NET_ADMIN`) and iproute2, otherwise reported as not checked. It sees only SAs in the scanning network namespace -- the exploit creates its SAs in its own user and network namespace, so a clean result does not rule them out |
| RxRPC key artifacts | `/proc/keys` scan for rxrpc entries |

### Patch detection

`scan` finds the package installed for the running kernel's release and
compares the running kernel with what the vendor says fixed each CVE for that
distribution release and kernel package.

On Debian and Ubuntu an update with the same ABI replaces the installed package
in place (`uname -r` does not change), while the old build keeps running until
a reboot. So there the package only picks the tracker entry, and the version
compared is the running build's: `/proc/version_signature` on Ubuntu
(`Ubuntu 6.8.0-124.124-generic 6.8.12` is 6.8.0-124.124), the Debian version in
`uname -v` on Debian (`... Debian 6.1.170-3 (...)`). When the running build is
older than the installed package, the evidence says a reboot is pending; when
it cannot be read, the patch state is `unknown`. RPM kernels install side by
side, so the package owning `/lib/modules/$(uname -r)` is the running build.
The tracker (`KERNEL_FIX_TRACKER` in the model, read from the vendor pages on
2026-12-02) covers:

| Distribution (`ID` `VERSION_ID`) | Kernel package | Source |
|---|---|---|
| Ubuntu 14.04 to 26.04 (`ubuntu`) | `linux` and every flavour Ubuntu lists as fixed or not affected, each under its own source package: `linux-aws`, `linux-azure`, `linux-gcp`, `linux-oracle`, `linux-hwe-*`, `linux-lowlatency`, `linux-nvidia`, `linux-fips`, `linux-raspi`, `linux-realtime` and the rest. Ubuntu 24.04 `linux` is fixed in 6.8.0-124.124 for both CVEs | [CVE-2026-43284](https://ubuntu.com/security/CVE-2026-43284), [CVE-2026-43500](https://ubuntu.com/security/CVE-2026-43500) |
| Debian 11, 12, 13 (`debian`) | `linux` (and `linux-6.1` on 11); Debian's signed `linux-image`, from `linux-signed-<arch>` (`linux-signed-6.1-<arch>` on 11), is read as `linux` (`linux-6.1`) | [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-43284) |
| SUSE Linux Micro 6.0 and 6.1 (`sl-micro`), SLES 15 SP6, 15 SP7 and 16.0 (`sles`, which SUSE Linux Micro 6.2 also reports), openSUSE Leap 15.6 (`opensuse-leap`) | `kernel-default`, and `kernel-default-base` (which SUSE Linux Micro installs) at its own release, at the first update that fixed each CVE | SUSE update announcements and [CVE pages](https://www.suse.com/security/cve/CVE-2026-43500.html) |
| RHEL 8.4 to 10.2 (`rhel`), each minor release on its own stream | `kernel-core` | [Red Hat](https://access.redhat.com/security/cve/CVE-2026-43284) |

Each CVE is then `patched` (at or above the vendor's fix, or the vendor lists
the package as not affected), `unpatched` (below the fix, or the vendor lists
it as not fixed) or `unknown`. Everything the tracker does not list reads
`unknown`: other distributions (Rocky, Alma, CentOS, Amazon Linux, Arch, ...),
releases and flavours the vendor marks as ignored or end of life, SUSE real
time and other kernel flavours, a kernel on another version line than the fix
(a backport), a host whose package or (on Debian and Ubuntu) running build
cannot be read, and every Docker target --
a container's packages are not the host kernel's, so scan the Docker host.

An unknown variant is rated as before (as if unpatched); an unpatched one is
pointed at the vendor's kernel update and the module blocklist; a patched one
needs no kernel action.

No external tools required -- all checks use POSIX utilities, procfs/sysfs and
the distribution's own package tool (`dpkg-query` or `rpm`), except the XFRM SA
check, which uses `ip` from iproute2.

## Methods

| Method | Description |
|---|---|
| `scan` | Scan a single host (local, SSH, or Docker container) |
| `scanFleet` | Scan multiple hosts in parallel over SSH (shared key; `user@host` sets a host's user) |
| `mitigate` | Scan-then-fix: checks vulnerability first, only mitigates affected hosts. Accepts a single host or comma-separated list. |

## Usage

### Setup

```bash
swamp repo init
swamp behavior create @swamp/cve/dirtyfrag dirtyfrag-scanner
```

The target (`targetHost`, `sshUser`, `sshKey`, `dockerContainer`,
`dockerImage`, `suBinaryPath`) is set per model with `--global-arg` when you
create it -- these are not method inputs, and `--input targetHost=...` is
rejected. Create one model per target, as in the examples below. Only `hosts`
and `dryRun` are passed at run time with `--input`.

### Scan the local machine

```bash
swamp behavior run dirtyfrag-scanner scan
```

No inputs needed -- defaults to `localhost` and runs checks directly.

### Scan a remote host

```bash
swamp behavior create @swamp/cve/dirtyfrag dirtyfrag-web \
  --global-arg targetHost=10.0.1.50 \
  --global-arg sshUser=ubuntu \
  --global-arg sshKey=~/.ssh/my-key.pem

swamp behavior run dirtyfrag-web scan
```

### Scan a fleet

```bash
swamp behavior create @swamp/cve/dirtyfrag dirtyfrag-fleet \
  --global-arg sshUser=ubuntu \
  --global-arg sshKey=~/.ssh/my-key.pem

swamp behavior run dirtyfrag-fleet scanFleet \
  --input hosts=10.0.1.50,10.0.1.51,10.0.1.52
```

All hosts are scanned in parallel with the model's `sshUser` and `sshKey`. Each
host gets its own status resource (`<host>`) and log file (`<host>-log`), plus
a `fleet-log` summary. The report renders a table:

```
| Host            | Kernel         | Risk   | ESP (43284) | RxRPC (43500) | IOCs     | Status     |
| --------------- | -------------- | ------ | ----------- | ------------- | -------- | ---------- |
| ip-172-31-34-40 | 7.0.0-1004-aws | MEDIUM | Vulnerable  | Vulnerable    | None     | VULNERABLE |
| ip-172-31-50-12 | 7.0.0-1004-aws | NONE   | N/A         | N/A           | None     | CLEAN      |
```

You can mix local and remote hosts: `--input hosts=localhost,10.0.1.50`.

A host that needs a different login takes it as `user@host`:

```bash
swamp behavior run dirtyfrag-fleet scanFleet \
  --input hosts=ubuntu@10.0.1.50,admin@10.0.1.51,10.0.1.52
```

`ubuntu@10.0.1.50` logs in as `ubuntu`; a plain entry like `10.0.1.52` uses the model's
`sshUser`. Every host uses the model's `sshKey`. Data and logs are still named
by the host alone, and the report's suggested commands keep each host's user.
Listing one host with two different users is an error.

### Scan a Docker container

Useful for checking the underlying host kernel from inside a container. The
container's packages are not the host kernel's, so its patch state reads
`unknown`; scan the Docker host itself for that.

```bash
# Existing container
swamp behavior create @swamp/cve/dirtyfrag dirtyfrag-container \
  --global-arg dockerContainer=my-container
swamp behavior run dirtyfrag-container scan

# Auto-start an image, scan, then stop
swamp behavior create @swamp/cve/dirtyfrag dirtyfrag-image \
  --global-arg dockerImage=ubuntu:24.04
swamp behavior run dirtyfrag-image scan
```

### View results

```bash
# Structured data for a specific host
swamp data get dirtyfrag-scanner <host-or-label> --json | jq .content

# The run log for that host
swamp data get dirtyfrag-scanner <host-or-label>-log

# List all data for the model
swamp data list dirtyfrag-scanner --json
```

### Mitigate the local machine

```bash
# Dry run (default) -- shows what it would do
swamp behavior run dirtyfrag-scanner mitigate

# Apply
swamp behavior run dirtyfrag-scanner mitigate --input dryRun=false
```

### Mitigate a remote host

Uses the `dirtyfrag-web` model created above:

```bash
# Dry run
swamp behavior run dirtyfrag-web mitigate

# Apply
swamp behavior run dirtyfrag-web mitigate --input dryRun=false
```

### Mitigate multiple hosts

Uses the `dirtyfrag-fleet` model created above:

```bash
swamp behavior run dirtyfrag-fleet mitigate \
  --input hosts=10.0.1.50,10.0.1.51,10.0.1.52
```

All hosts are scanned first -- only vulnerable hosts are mitigated, clean hosts
are skipped. A host whose running kernel carries the vendor fix for both CVEs
is not vulnerable, so it is skipped too, even with `rxrpc.ko` on disk and no
blocklist. Add `--input dryRun=false` to apply.

### What mitigation does

| Step | Command | Purpose |
|------|---------|---------|
| 1 | `printf 'install esp4 /bin/false\n...' \| sudo -n -- tee /etc/modprobe.d/dirtyfrag.conf` | Blocklist esp4/esp6/rxrpc modules |
| 2 | `sudo -n -- rmmod esp4` (likewise esp6, rxrpc) -- only for modules listed in `/proc/modules` | Unload modules from running kernel |
| 3 | `echo 3 \| sudo -n -- tee /proc/sys/vm/drop_caches` | Flush page cache (clears corrupted entries) |

As `root`, the commands run without `sudo`. Any other user needs
**passwordless sudo** for `tee` and `rmmod`, with any arguments: only those
binaries are escalated, with `sudo -n --` and no `sh -c` wrapper, so a sudoers
rule scoped to them is enough (for example
`ubuntu ALL=(root) NOPASSWD: /usr/bin/tee, /usr/sbin/rmmod`). A rule that also
pins their arguments fails the check below.

Before running anything, `mitigate` checks that `sudo -n -- tee /dev/null`
works (dry runs too). If sudo would ask for a password, or is not installed, no
command is run and the host is reported as failed instead of hanging on a
prompt.

A host is reported as mitigated only when every command exits 0. Otherwise its
summary reads `Mitigation failed on <host>: ...` and names the failing command.
If `rmmod` fails because a module is in use, the blocklist is still written;
reboot or free the module to finish the mitigation.

## Risk Levels

| Level | Meaning |
|---|---|
| `critical` | Active compromise detected, or both variants exploitable with no mitigations |
| `high` | ESP variant exploitable but user namespaces restricted |
| `medium` | Modules available, partially mitigated |
| `low` | Modules exist on disk but all blocklisted or patched (mitigated) |
| `none` | No vulnerable modules present, or the running kernel carries the vendor fix |

A variant whose patch state is unknown is rated as unpatched, as before, but
the summary says the patch state is unknown and why. Signs of exploitation are
`critical` whatever the patch state.

Hosts at `low` or `none` are reported as **CLEAN** and will not be mitigated.

## Global arguments

Set when the model is created, with `--global-arg key=value`:

| Argument | Default | Description |
|---|---|---|
| `targetHost` | `localhost` | SSH host to scan or mitigate |
| `sshUser` | `root` | SSH user (also used for every host in `hosts` not given as `user@host`) |
| `sshKey` | | Path to SSH private key (also used for every host in `hosts`) |
| `dockerContainer` | | Container name/ID (overrides SSH) |
| `dockerImage` | | Image to auto-start and scan |
| `suBinaryPath` | `/usr/bin/su` | Path to su binary to check |

## Method inputs

Passed at run time with `--input key=value`:

| Input | Default | Description |
|---|---|---|
| `hosts` | | Comma-separated hosts (scanFleet and mitigate; overrides `targetHost`). `user@host` logs in to that host as `user` |
| `dryRun` | `true` | Preview mitigation commands without executing (mitigate only) |

## Data

| Data | Kind | Contents |
|---|---|---|
| `<name>` (or `docker-<id>`) | resource `status` | Assessment or mitigation result |
| `<name>-log` (or `docker-<id>-log`) | file `log` | Run log for that host |
| `fleet-log` | file `log` | scanFleet summary |

`<name>` is the host as a data name: any character outside `A-Za-z0-9._-`
becomes `-` (an IPv6 address `fe80::1` is `fe80-1`, `host:2222` is
`host-2222`), trailing dots and spaces are dropped, and a Windows device name
(`CON`, `PRN`, `AUX`, `NUL`, `COM1`-`COM9`, `LPT1`-`LPT9`, in any case and with
or without an extension, such as `com1.txt`) gets a leading `_`, as does a
name that would start with `-` (`::1` is `_-1`), so it is never read as a
command-line option. Ordinary hostnames and IPv4 addresses keep their own name.
A target with nothing left (only dots and spaces) is refused. Logs and the
status's `targetHost` keep the host as given.

Before 2026.12.02.1 the raw host was the data name, so a target with any of
these characters (an IPv6 address, a `host:port`, a trailing dot) now writes
under its new name, and its earlier status and logs stay under the old one.

`scanFleet` and `mitigate` refuse, before connecting to anything, a `hosts`
list in which two different hosts would write over each other: names that
match ignoring case (`a:b` and `a-b`, `Web01` and `web01`), a host whose log
would be another host's status (`a` and `a-log`), and a host named `fleet` or `fleet-log`
(its log or status would be `fleet-log`). The same host listed twice is still allowed.

Each CVE in the status (`cve202643284`, `cve202643500`) carries `patchState`
-- `patched`, `unpatched` or `unknown` -- and `patchEvidence`, what was
compared (release, kernel package, version, the fixed version and the vendor
page) or why the state is unknown. `patched` is `patchState == "patched"`.
Status written before 2026.12.02.1 has neither field.

## Reports

A custom report runs after each method and renders directly in the terminal:

- **Scan/scanFleet**: Table showing each host's kernel, risk level, CVE
  exposure (Vulnerable/Mitigated/Patched/Unknown/N/A), IOCs, and status.
  Unknown means the variant is exposed and its patch state could not be
  decided; status from before 2026.12.02.1 never shows it. Names the
  hosts whose XFRM SAs were not checked (the scan was not root, or `ip` is
  missing).
  Includes a copy-pasteable `mitigate` command targeting all vulnerable hosts.
- **Mitigate**: Host status table (APPLIED/SKIPPED/FAILED), commands table with
  descriptions, plus apply/verify instructions.

Suggested commands name the model that ran (`dirtyfrag-web`,
`dirtyfrag-fleet`, ...) and pass `--input hosts` the addresses that were
scanned, which each status records as `targetHost`; the table shows the name
each host reports for itself. A Docker scan suggests no command: containers
share the Docker host's kernel, so mitigate the Docker host itself.

## Prerequisites

- **Linux host** -- the vulnerability is Linux-kernel specific (macOS/Windows
  hosts are not affected)
- **SSH access** to remote hosts (key-based auth) -- not needed for local scans
- **No packages required** on the target -- all checks use POSIX utilities
  (`od`, `grep`, `find`, `head`, `cat`, `test`), procfs/sysfs and the
  distribution's own `dpkg-query` or `rpm`, except the
  XFRM SA check, which uses `ip` (iproute2) and needs root; without them it is
  reported as not checked
- **For `mitigate`**: `root`, or passwordless sudo for `tee` and `rmmod` with
  any arguments
- **Docker** (optional) for container-based scanning

## License

AGPLv3
