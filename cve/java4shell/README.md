# @swamp/cve/java4shell

Finds Java runtimes exposed to **CVE-2026-114938**, the OpenJDK Base64 decoder
out-of-bounds write disclosed on **2026-11-17** as **"Java4Shell"** (CVSS 4.0
9.2, preliminary). The bug is in the HotSpot **x86-64 AVX-512 Base64 decode
intrinsic** (`_base64_decodeBlock`): a short padded tail (`=` or `==`) makes the
computed output length underflow, the 64-bit tail mask becomes all-ones, and the
stub writes 62–63 bytes past the output array. The result is a JVM crash or, the
discoverer (Calif.io) reports, **unauthenticated remote code execution** wherever
an attacker can get `java.util.Base64`'s **basic or URL** decoder to read their
input. (Equixly argues the written bytes are mostly decoder-fixed, so a crash is
the more certain outcome; treat RCE as the upper bound, not a certainty.)

Only `java.util.Base64`'s basic and URL decoders reach the path; the **MIME**
decoder and third-party Base64 (Jackson, Apache Commons Codec, Nimbus JOSE+JWT,
JJWT) do not.

## The CPU gate — why this scanner leads with it

The intrinsic is only compiled and reached on **x86-64 CPUs with AVX-512 VBMI**
(and the JVM must run with `UseAVX=3` and `UseBASE64Intrinsics=true`, the
defaults, and the JIT must have compiled the decoder). A vulnerable JDK on any
other CPU is **present but not exploitable**:

| CPU | Affected? |
| --- | --- |
| Intel Ice Lake, Sapphire Rapids, Emerald Rapids, Granite Rapids Xeon | **yes** (AVX-512 VBMI) |
| AMD EPYC / Ryzen Zen 4 and newer | **yes** |
| Intel Skylake-SP, Cascade Lake, Cooper Lake Xeon | no (no VBMI) |
| AMD EPYC Naples / Rome / Milan (pre-Zen 4) | no |
| Intel desktop Alder Lake and newer | no (AVX-512 fused off) |
| ARM64 — AWS Graviton, Ampere, Azure Cobalt, Google Axion, Apple silicon | no (no AVX-512) |

So the scanner reads each host's CPU flags (`avx512vbmi`/`avx512_vbmi` on Linux
`/proc/cpuinfo`, `machdep.cpu.leaf7_features` on macOS) and rates the host
`affected`, `not-affected`, or `unknown` (x86-64 whose flags could not be read —
never assumed safe). A vulnerable runtime on a `not-affected` CPU is reported at
**low** risk: patch on the normal cycle, no emergency.

## Affected and fixed versions

| Runtime | Affected | Fixed |
| --- | --- | --- |
| OpenJDK feature releases | **17.0.6 and later**, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27 (on an affected CPU) | see below |
| OpenJDK 17.0.0 – 17.0.5 | no (predates the intrinsic, added in 17.0.6) | — |
| Java 8 and 11 | no (no Base64 decode intrinsic) | — |
| IBM Semeru / Eclipse OpenJ9 | no (different JIT, no HotSpot intrinsic) | — |
| Oracle Java SE | 17.0.21, 21.0.13, 25.0.5, 27.0.1 and below | **17.0.21.1, 21.0.13.1, 25.0.5.1, 27.0.1.1** (CPU of 2026-11-17) |
| Amazon Corretto | below the CPU fix | **17.0.21.1.2, 21.0.13.1.2, 25.0.5.1.2, 27.0.1.1.4** (tracks Oracle's CPU versioning) |
| Eclipse Temurin, Azul Zulu, Microsoft, BellSoft Liberica, Red Hat, SapMachine, GraalVM | affected builds | **no fixed build shipped yet** → `no-fix-released` |
| Linux distro `openjdk-*` packages | affected builds | **no fixed package shipped yet** → `no-fix-released` |

OpenJDK carries the fix upstream as **JDK-8393212** ("Base64 optimization
improvements"), tagged `jdk-27.0.1.1-ga` and on mainline; the public 17u, 21u and
25u update repositories had not taken it at disclosure. Oracle has not mapped the
CPU builds to this CVE by name, so the Oracle figures cover the whole quarter's
Java SE fixes. These figures are a **2026-11-18 snapshot** — the disclosure is
new and most vendors had not shipped. Anything this scanner cannot place against
a known fix it rates `no-fix-released` or `check-vendor`, never `patched`.

## Installation

```bash
swamp extension pull @swamp/cve/java4shell
```

## What it detects

| Check | How |
| --- | --- |
| CPU reachability | AVX-512 VBMI/BW flags from `/proc/cpuinfo` (Linux) or `sysctl machdep.cpu.*` (macOS); `uname -m` for the architecture |
| Installed JDKs | `java` on `PATH`, `JAVA_HOME`, `/usr/lib/jvm/*`, `/opt/**`, Homebrew (`/opt/homebrew/opt/openjdk*`, `/usr/local/opt/openjdk*`), macOS `/Library/Java/JavaVirtualMachines/*`, and per-user SDKMAN, jabba, asdf and mise installs. Each is read with `java -version` and its `release` file (`IMPLEMENTOR`, `IMPLEMENTOR_VERSION`, `JAVA_VERSION`) for the exact vendor and version |
| Running JVMs | Processes whose launcher is `java`/`javaw` or that map `libjvm`, from `/proc`. Their intrinsic-related flags come from the command line and, when `jcmd` can attach, from `jcmd <pid> VM.flags -all` (`UseAVX`, `UseBASE64Intrinsics`, `DisableIntrinsic`) |
| Runtime mitigation | A JVM already running with `UseBASE64Intrinsics` off, the decode stub in `DisableIntrinsic`, or `UseAVX` below 3 is rated `mitigated` |
| Exposure | Listening sockets (`ss`, `netstat`, or `lsof` on macOS) owned by a JVM on a non-loopback address |
| Containers | On a host, container processes are skipped (they run the image's own JVM, which the host cannot fix — scan the container itself). Distroless/slim images without sh are checked by running their own `java -version` and `-XshowSettings:properties` |

The probe is one POSIX `sh` script, so it works on Alpine and other images
without bash. It runs `java -version` with `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`,
`JDK_JAVA_OPTIONS` and `JAVA_OPTS` unset, so a login shell's settings cannot
change the output or inject options.

**It never runs `java -version` on a binary that someone other than root or the
scanning user could have written.** The file and every directory above it must be
owned by root or the scanning user and not writable by others (or by their group,
unless that group is root's, or macOS `admin`). An ACL that lets anyone else write
counts as writable too. A binary that fails the check is reported as `unknown`
(its version taken from its path if one is there) and marked not run; run the scan
as its owner to check it fully. Scanning never uses sudo.

**No indicators of compromise.** None have been published. Repeated JVM crashes
with new `hs_err_pid*.log` files, a `SIGSEGV` in a Base64 or `StubRoutines` frame,
or bursts of `IllegalArgumentException` from `java.util.Base64` are hints to
investigate, not proof.

## Verdicts

| Verdict | Meaning |
| --- | --- |
| `patched` | Oracle build at or above its fixed CPU build |
| `vulnerable` | Oracle build below its fixed CPU build (`fixedVersion` names it) |
| `no-fix-released` | Affected, and the vendor/distro had not shipped a fixed build at the snapshot |
| `mitigated` | A running JVM with the Base64 decode intrinsic already disabled |
| `restart-required` | Fixed on disk, but a process still runs the old code |
| `check-vendor` | In the affected range but no known fix entry covers it (e.g. an Oracle non-LTS line); confirm by hand |
| `not-affected` | Java 8/11, below 17.0.6, OpenJ9, or a runtime that cannot reach the intrinsic |
| `unknown` | The version could not be read |

## Risk levels

| Risk | When |
| --- | --- |
| `critical` | An affected runtime on an AVX-512 VBMI CPU **and** a service listening publicly |
| `high` | An affected runtime on an AVX-512 VBMI CPU, no public exposure seen |
| `medium` | An affected runtime on a CPU whose flags could not be read, or only `check-vendor`/`unknown` findings |
| `low` | An affected runtime on a CPU that cannot reach the intrinsic, or only a `mitigated` JVM |
| `none` | Nothing affected |

## Usage

### Setup

```bash
swamp repo init
swamp behavior create @swamp/cve/java4shell java4shell
```

### Scan the local machine

```bash
swamp behavior run java4shell scan
```

### Scan a fleet

```bash
swamp behavior create @swamp/cve/java4shell j4s-fleet \
  --global-arg sshUser=ops --global-arg sshKey=~/.ssh/fleet
swamp behavior run j4s-fleet scanFleet --input hosts=web-01,web-02,db-01
```

A host that needs a different login takes it as `user@host`:

```bash
swamp behavior run j4s-fleet scanFleet \
  --input hosts=ubuntu@192.0.2.10,ec2-user@192.0.2.11,192.0.2.12
```

SSH runs non-interactively (`BatchMode=yes`), accepts a new host key on first
connection and refuses a changed one, and gives up after 10 seconds.

### Scan a container or an image

```bash
swamp behavior create @swamp/cve/java4shell j4s-api --global-arg dockerContainer=api
swamp behavior create @swamp/cve/java4shell j4s-img \
  --global-arg dockerImage=eclipse-temurin:21-jre
swamp behavior run j4s-img scan
```

### Mitigate

```bash
# Produces the remediation script per host; it changes nothing itself.
swamp behavior run j4s-fleet mitigate --input hosts=web-01,web-02
```

### What mitigate does

The real fix is a fixed vendor build, which no package manager can install for
most distributions yet, so **`mitigate` does not change the host** — it scans and
writes a remediation script (`<host>.sh`) for an operator to review and run as
root:

1. The **upgrade target** where one exists (the Oracle fixed build), and the list
   of runtimes with no fixed build yet.
2. The **stopgap**, applied the only way that reaches a service: a per-affected
   **systemd drop-in** at `/etc/systemd/system/<unit>.d/java4shell.conf` setting
   `Environment="JAVA_TOOL_OPTIONS=-XX:+IgnoreUnrecognizedVMOptions -XX:-UseBASE64Intrinsics"`,
   then `systemctl daemon-reload` and a restart of the affected units. systemd
   does not read `/etc/profile.d`, so a login-shell profile would not reach a
   service. The flag is set **per affected service**, not globally, and carries
   `-XX:+IgnoreUnrecognizedVMOptions` so a Java 8 JVM (which has no such flag and
   would otherwise refuse to start) is unaffected. Only affected units are
   touched; patched, not-affected and already-mitigated services are left alone.
3. The **verify** command, to confirm a restarted JVM picked up the flag.

**Containers** are reported for an image rebuild; **macOS** hosts get the script.
`restartServices=false` leaves the restart commands out of the script.

## Stopgaps

Until every JVM runs a fixed build, keep the vulnerable path closed. None of
these is vendor-confirmed for this CVE, and each is a stopgap, not the fix:

- Narrowest: `-XX:+UnlockDiagnosticVMOptions -XX:DisableIntrinsic=_base64_decodeBlock`
- Broader: `-XX:-UseBASE64Intrinsics` (disables the Base64 encode and decode intrinsics)
- Last resort, **x86-64 only** (OpenJDK on ARM rejects it and will not start):
  `-XX:UseAVX=2`
- Apply per service, or through `JAVA_TOOL_OPTIONS`, and restart. Verify with:
  `java -XX:+PrintFlagsFinal -version | grep -E ' (UseAVX|UseBASE64Intrinsics) '`
- Keep untrusted Base64 away from affected services. A WAF rule rejecting a
  padded `Authorization: Basic` value whose length is not a multiple of 4 blocks
  the simplest unauthenticated path, but does not cover every decoder.

## Privileges

`scan` and `mitigate` both need no root and never use sudo — `mitigate` only
plans and writes a script, it does not change the host. Applying the script
(installing the systemd drop-in and restarting services) needs **root**, so run
the saved script as root yourself.

## Inputs

### Global arguments (`swamp behavior create --global-arg`)

| Argument | Default | Meaning |
| --- | --- | --- |
| `targetHost` | `localhost` | SSH host to scan |
| `sshUser` | `root` | SSH user for remote hosts |
| `sshKey` | | SSH private key |
| `dockerContainer` | | Container to scan (overrides SSH) |
| `dockerImage` | | Image to start, scan and remove |

### Method inputs

| Method | Input | Default | Meaning |
| --- | --- | --- | --- |
| `scanFleet` | `hosts` | (required) | Comma-separated hosts; `user@host` logs in as `user` |
| `scanFleet` | `concurrency` | `10` | Hosts scanned at once |
| `mitigate` | `hosts` | | Comma-separated hosts (overrides `targetHost`) |
| `mitigate` | `restartServices` | `true` | Include restart commands for the affected units in the script |

## Reports

`@swamp/cve/java4shell-report` renders, for `scan` and `scanFleet`: a table per
target leading with the CPU gate, the affected runtimes with their fixed
versions, runtimes to check by hand, JVMs already mitigated at runtime, exposure,
deduplicated recommendations, what was not checked, the stopgaps, and the
`mitigate` command to run next. For `mitigate`: the outcome per host, the planned
commands, notes, the saved script, and the command to verify afterwards.

## Windows hosts

SSH targets running Windows, and swamp running on Windows with
`targetHost=localhost`, are scanned with a PowerShell probe (Windows PowerShell
5.1 or later). It needs no administrator rights; as an administrator it also sees
every user's installs and processes. It looks for `java.exe` on `PATH`, in
`JAVA_HOME`, and under the vendor roots in `Program Files` (Eclipse Adoptium,
Amazon Corretto, Microsoft, Zulu, BellSoft, Oracle, Semeru, Red Hat), Scoop and
Chocolatey. A JDK's vendor and version come from its `release` file and the
`java.exe` version resource, so it never runs java. Running JVMs come from
`Win32_Process` (their `-XX` flags from the command line), and listeners from
`netstat`.

The **CPU gate** on Windows uses the .NET intrinsic
`[System.Runtime.Intrinsics.X86.Avx512Vbmi]::IsSupported`, which exists only in
**PowerShell 7.4 or later** (`pwsh`, on .NET 8+). The scan runs the probe under
`pwsh` first and falls back to **Windows PowerShell 5.1** (`powershell`) when
`pwsh` is not installed. On 5.1 the type is absent, so an x86-64 host's gate is
left `unknown` (never assumed safe) and the risk is capped at `medium` — install
PowerShell 7.4+ on the host for a definite x86-64 verdict. ARM64 Windows is
`not-affected` regardless.

Scanning a Windows host over SSH from swamp running on Windows is not supported
(Windows OpenSSH cannot carry the PowerShell probe that way); run swamp on the
host itself, or scan from Linux or macOS.

## Limits

- The Windows probe has been unit-tested and parse-tested, but not run against a
  live Windows host from this build; treat its first real run as a shakedown.
- On Windows, the CPU gate reads .NET's view of AVX-512. If AVX-512 is disabled
  in .NET's environment (`DOTNET_EnableAVX512=0`) the gate can read
  `not-affected` on a VBMI CPU; the JVM may still use the intrinsic. Run the scan
  without that override.
- JDKs installed outside the standard locations are not found.
- A no-sh container reports its arch from `java -XshowSettings:properties` but
  cannot read the AVX-512 flags, so its CPU gate is `unknown`.
- GraalVM **native-image** executables are not JVMs and are not inventoried; they
  run Base64 ahead-of-time, not through the intrinsic.
- The fixed-build data is a 2026-11-18 snapshot and ages quickly. Anything it
  does not cover is `no-fix-released` or `check-vendor`, never `patched`.
- There is no live probe: the trigger is the bug itself.

## References

- [Calif.io: Java4Shell](https://calif.io/java4shell/) (discoverer)
- [JFrog: Java4Shell, CVE-2026-114938](https://research.jfrog.com/post/java4shell-vulnerability/)
- [Equixly: pre-auth heap overflow in Java 17, 21, 25](https://equixly.com/blog/2026/11/17/cve-2026-114938-pre-auth-heap-overflow-in-java-17-21-and-25/)
- [Endor Labs: Java4Shell in OpenJDK 17](https://www.endorlabs.com/learn/java4shell-unauthenticated-rce-reported-in-openjdk-17-cve-2026-114938)
- [OpenJDK vulnerability advisories](https://openjdk.org/groups/vulnerability/advisories/2026-11-17)

## License

AGPL-3.0-or-later. See [LICENSE.txt](LICENSE.txt).
