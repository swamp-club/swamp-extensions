# @swamp/cve/glibchit

Reports whether a machine, container or image is vulnerable to **glib\*hit**,
**CVE-2026-136270** (GLIBC-SA-2026-0033, CVSS 3.1 7.8), the glibc local root bug
disclosed by
[Wakefield](https://wakefield.co/research/glibc-local-privilege-escalation)
([glibchit.com](https://glibchit.com/)) and fixed on **2026-12-08**.

glibc 2.2 through 2.44 did not strip the `OUTPUT_CHARSET` environment variable
from setuid (AT_SECURE) programs. A local user can choose the character set a
translated message is converted to; the conversion can leave it unterminated,
and `su` then passes it to `fprintf` as a format string. The result is root
without a password, through `su`, `chfn`, `sudo`, `umount` or `passwd` depending
on the distribution. The fix (commit `360590d3b233`, "intl: Ignore
OUTPUT_CHARSET in AT_SECURE programs") is in glibc **2.45** and in every
distribution's backport listed below.

## When a target is exposed

All of these must hold at once:

1. **glibc.** musl systems (Alpine) do not have the bug.
2. **A glibc without the fix:** older than 2.45 upstream, and below the
   distribution's fixed package release (see below).
3. **A glibc new enough for the technique.** Wakefield found Amazon Linux 2
   (2.26) and CentOS 7 (2.17) too old. Both still get the fix where one exists.
4. **Translations for a domain a setuid program reads**: `libc`, `util-linux`,
   `shadow`, `passwd`, `sudo`, `sudoers`, `Linux-PAM`, `libpwquality`,
   `cracklib` or `polkit-1` catalogs under `/usr/share/locale`,
   `/usr/share/locale-langpack` (Ubuntu's language packs) or
   `/usr/local/share/locale`. Plain Ubuntu server and cloud images and most
   container images have none. Debian images ship `Linux-PAM` and `shadow`
   catalogs, RHEL ships `util-linux` ones, and the official `postgres` image
   installs `libc` ones.
5. **A setuid-root program**, and a process that can gain privileges through it.
   A container run with `no-new-privileges` cannot.

The extension checks each of these. It calls a target `vulnerable` only when the
glibc is known to be unpatched and every precondition is present. A target with
a precondition missing is `not-vulnerable`, with risk `low` and the fix still
recommended while glibc is unpatched: installing a language pack later makes it
exploitable.

## Fixed versions

Distributions backport the fix into the **package release** without changing
glibc's upstream version, so `ldd --version` cannot tell patched from
vulnerable. The package release can. On Debian and Ubuntu that is `libc6`, on
RPM distributions `glibc`. The tracker below was read from the vendor pages on
**2026-12-30**:

| Distribution (`ID` `VERSION_ID`)                       | First fixed release     | Advisory                |
| ------------------------------------------------------ | ----------------------- | ----------------------- |
| Debian 12 bookworm                                     | `2.36-9+deb12u15`       | DLA-4975-1              |
| Debian 13 trixie                                       | `2.41-12+deb13u6`       | DSA-6693-1              |
| Debian forky and sid                                   | `2.44-6`                | Debian security tracker |
| Ubuntu 26.10                                           | `2.44-1ubuntu2.2`       | USN-9730-1              |
| Ubuntu 26.04 LTS                                       | `2.43-2ubuntu2.8`       | USN-9730-1              |
| Ubuntu 24.04 LTS                                       | `2.39-0ubuntu8.13`      | USN-9730-1              |
| Ubuntu 22.04 LTS                                       | `2.35-0ubuntu3.19`      | USN-9730-1              |
| RHEL 10                                                | `2.39-147.el10_3.2`     | RHSA-2026:110775        |
| RHEL 9                                                 | `2.34-290.el9_9.2`      | RHSA-2026:110819        |
| RHEL 8                                                 | `2.28-251.el8_10.55`    | RHSA-2026:110773        |
| Amazon Linux 2023                                      | `2.34-231.amzn2023.0.8` | ALAS2023-2026-3597      |
| Amazon Linux 2                                         | `2.26-64.amzn2.0.9`     | ALAS2-2026-4212         |
| SLES 15 SP6 and SP7, openSUSE Leap 15.6                | `2.38-150600.14.67.1`   | SUSE-SU-2026:6190-1     |
| SLES 15 SP5, SLE Micro 5.4 and 5.5, openSUSE Leap 15.3 | `2.31-150300.117.1`     | SUSE-SU-2026:6287-1     |
| SLES 11 SP4                                            | `2.11.3-17.110.64.2`    | SUSE-SU-2026:6157-1     |
| SUSE Linux Micro 6.1                                   | `2.38-slfo.1.1_12.1`    | SUSE-SU-2026:25903-1    |
| SUSE Linux Micro 6.0                                   | `2.38-159998.2.1`       | SUSE-SU-2026:25485-1    |

How the rest are graded:

- **No fix from the vendor** (`unpatched`): Ubuntu 20.04, 18.04 and 16.04 in the
  public archive, RHEL and CentOS 7 and 6, SLES 16.0 and 16.1, openSUSE Leap
  16.0 and SUSE Linux Micro 6.2 (SUSE's fixes in progress). An Ubuntu Pro build
  (`+esm` in the version) reads `unknown`: no ESM fix is tracked.
- **RHEL Extended Update Support**: Red Hat's fixes are for the latest minor
  release. A host pinned to an older minor whose glibc was built for it (say
  `el9_6` on 9.6) reads `unknown`, not `unpatched`.
- **Rocky Linux, AlmaLinux and Oracle Linux** are `patched` at or past Red Hat's
  fixed release and `unknown` below it, since their own fixed releases are not
  tracked. Oracle's own `.0.N` segment (`2.28-251.0.1.el8_10.54`) is set aside
  for the comparison.
- **Debian 11 bullseye** reads `unknown`: Debian's tracker has no entry for it
  and an Extended LTS build cannot be told apart by version.
- **glibc 2.45 or later** is `patched` on any distribution.
- **No package manager the scan uses**: a slim image that dropped `dpkg-query`
  is graded from `/var/lib/dpkg/status`, and a distroless image from its
  per-package files under `/var/lib/dpkg/status.d/`. Where another vendor's
  package database is present (an rpm database without `rpm`, Gentoo's
  `/var/db/pkg`, `/nix/store`, Void's xbps, Clear Linux's swupd, Slackware's
  package log, opkg), the glibc may carry a backport the scan cannot read, so it
  reads `unknown`. Only with no package database at all (a source build) is
  glibc below 2.45 `unpatched`.
- **Everything else** reads `unknown`: Fedora, Arch, CentOS Stream, openSUSE
  Tumbleweed and other distributions, until the tracker lists them.

No reboot is needed after the update: each setuid program loads glibc from disk
when it starts.

## Method

**`scan`** runs a read-only POSIX shell probe on one target and reports a
verdict. The target is chosen by the model's global arguments:

- nothing set: the **local machine**;
- `dockerContainer`: a **running container**, via `docker exec`;
- `dockerImage`: a container **started from the image**, scanned, then removed.

It needs no root, never runs a setuid program, never sets `OUTPUT_CHARSET`, and
never changes the target. A scan without root that cannot read part of a locale
or program directory says so, and reads `unknown` rather than "none found"; so
does a target without a usable `find`. Where the target has a `timeout` command,
the probe runs under it and is stopped on the target itself before the scan
gives up, children included.

A target the probe cannot run on at all, such as a distroless image with no `sh`
(or no `sleep` to keep a scan container running), gets an `unknown` status that
says so, rather than a failed method: scan the image it was built from, or its
`:debug` variant.

```bash
swamp extension pull @swamp/cve/glibchit
swamp behavior create @swamp/cve/glibchit glibchit-local
swamp behavior run glibchit-local scan

swamp behavior create @swamp/cve/glibchit glibchit-postgres \
  --global-arg dockerImage=postgres:17
swamp behavior run glibchit-postgres scan
```

## What it reports

Every scan writes a `status` resource whose `verdict` is the headline answer. It
is named for the target: `localhost`, `docker-<container>`, or
`image-<reference>-<hash>` for an image, the reference made portable and
followed by a short hash of the original (`postgres:17` becomes
`image-postgres_17-<hash>`), so two targets never share a name. The scan takes
no method inputs; the target is set with `--global-arg`.

| `verdict`        | Meaning                                                                              |
| ---------------- | ------------------------------------------------------------------------------------ |
| `vulnerable`     | Unpatched glibc, translations installed, a setuid-root program present.              |
| `not-vulnerable` | Patched, musl, or a precondition is missing (risk `low` while unpatched).            |
| `unknown`        | Could not decide: the fix is not tracked for this release, or a scan was incomplete. |

Alongside it: the OS, libc, glibc version, installed package release, the
distribution's fixed release and advisory, the translation catalogs found and
their domains, the setuid programs (with the five known-exploited ones marked),
and for a running container whether it has no-new-privileges. Each target also
gets a risk level, the reasons behind it, what was not checked, the update
command for its distribution, and stopgaps. The report leads with the verdict
per target.

## How it was checked

Besides its unit tests, the scanner was run, as root and as an unprivileged
user, on 20 images (Debian 11 to 13, Ubuntu 20.04 to 24.04, RHEL UBI 9 and UBI 9
minimal, Rocky 9, AlmaLinux 8, Oracle Linux 8 and 9, Amazon Linux 2 and 2023,
Fedora 45, Arch, openSUSE Leap 15.6, CentOS 7, `postgres:17` and `17.2`). Its
patch state was compared with how each image's glibc actually behaves: a
setuid-root copy of `env`, run as an unprivileged user, shows whether glibc
strips `OUTPUT_CHARSET` (patched) or passes it through (unpatched), with
`GCONV_PATH` as a control that setuid took effect. The scanner never said
`patched` for an unpatched glibc; where the vendor's fix is not tracked
(AlmaLinux, Rocky, Debian 11, Fedora, Arch) it said `unknown`.

The domain list was checked by tracing which catalogs `su`, `chfn`, `chsh`,
`passwd`, `newgrp`, `gpasswd`, `mount`, `umount` and `sudo` open on Debian 12
(`util-linux`, `Linux-PAM`, `shadow`, `libc`, `sudo`), and by the domain names
built into the Fedora 45 binaries. Ubuntu 20.04 reads not-vulnerable until
`language-pack-de` is installed, and vulnerable after, as Wakefield describes.
No exploit was run.

## Stopgaps

The vendor fix is the only fix. Until it is installed:

- **Containers:** run with `--security-opt no-new-privileges` (Kubernetes:
  `allowPrivilegeEscalation: false`), so setuid programs cannot gain root. For
  an image scan the extension cannot see how containers are run, so this is
  listed as not checked.
- **Translations:** removing the catalogs listed in the scan removes a
  precondition the published attack needs. That is Wakefield's precondition, not
  a vendor mitigation, and a later language pack brings it back.

## Credits

Reported by Özgün Kültekin and Wakefield. glibc's fix and advisory are by the
glibc maintainers; the distribution backports by their security teams.
