# @swamp/cve/mini-shai-hulud

Scans `deno.lock` and `package-lock.json` files for npm packages compromised
in the May 2026 **Mini Shai-Hulud** supply chain attack -- 317 packages hijacked
via the `atool` npm account.

The payload features credential harvesting, dual exfiltration channels, and
persistence mechanisms targeting AI agents and CI/CD systems. High-impact
packages include size-sensor (4.2M downloads/month), echarts-for-react (3.8M),
@antv/scale (2.2M), and timeago.js (1.15M).

See the
[SafeDep advisory](https://safedep.io/mini-shai-hulud-strikes-again-314-npm-packages-compromised/)
for the full disclosure.

## Installation

```bash
swamp extension pull @swamp/cve/mini-shai-hulud
```

Or clone this repo and the model is discovered automatically from
`extensions/models/`.

## What It Checks

All 317 packages and their known malicious versions from the SafeDep advisory.
The compromised version list is embedded -- no network calls required.

Supports two lockfile formats:

| Format | How packages are extracted |
|---|---|
| `deno.lock` | Parses the `npm` section (npm packages installed via `npm:` specifiers) |
| `package-lock.json` | Parses `packages` (v2/v3) or `dependencies` (v1) |

## Methods

| Method | Description |
|---|---|
| `scan` | Scan a lockfile and report each package as `clean` or `COMPROMISED` |
| `scanTree` | Find and scan every lockfile under a list of directories in one run |

## Usage

### Scan a lockfile (quickest)

```bash
swamp model @swamp/cve/mini-shai-hulud method run scan lockfile-check \
  --input lockfilePath=./deno.lock
```

The `@type` prefix auto-creates a model instance named `lockfile-check`. No
separate `swamp model create` needed. The lockfile path is passed via `--input`.

### Scan a package-lock.json

```bash
swamp model @swamp/cve/mini-shai-hulud method run scan lockfile-check \
  --input lockfilePath=/path/to/package-lock.json
```

Full paths work -- the lockfile does not need to be local to the swamp repo.

### Scan with a named instance

If you want to keep results around or scan a few lockfiles by hand (for many
lockfiles, use [`scanTree`](#scan-many-projects-at-once)):

```bash
swamp model create @swamp/cve/mini-shai-hulud npm-check \
  --global-arg lockfilePath=./package-lock.json

swamp model method run npm-check scan

# Scan a different lockfile using the same instance
swamp model method run npm-check scan \
  --input lockfilePath=/other/project/deno.lock
```

### Scan many projects at once

`scanTree` searches a list of directories for lockfiles and scans every one it
finds, in a single run against one model instance, so a machine whose set of
projects changes needs no behavior per lockfile and no loop of `scan` runs
contending on the model lock:

```bash
swamp model @swamp/cve/mini-shai-hulud method run scanTree all-projects \
  --input roots='["/home/me/code","/srv/apps"]'
```

| Input | Default | Meaning |
|---|---|---|
| `roots` | (required) | Absolute directories to search; relative paths are rejected |
| `fileNames` | `["package-lock.json","deno.lock"]` | Lockfile names to look for |
| `maxDepth` | no limit | Directory levels to search below each root (`0` = the root only) |

- `node_modules` and `.git` directories are never searched.
- Symlinks below a root, to files or directories, are skipped without being
  recorded. A root that is itself a symlink is followed.
- Roots are cleaned up before searching (`.`, `..`, repeated and trailing
  slashes), and a directory under two overlapping roots is read once, so each
  lockfile is scanned once. Symlinks are not
  resolved: two roots that reach the same directory through a symlink scan it
  twice.
- With no `maxDepth`, the whole tree under each root is searched: point
  `roots` at your project directories, not at `/` or your home directory.
- A lockfile that cannot be read or parsed, a lockfile whose record cannot be
  saved, a root that is missing or not a directory, and a directory that
  cannot be read are recorded as errors; the run still scans everything else,
  writes the summary, and succeeds. A lockfile that was scanned but not saved
  still counts toward `totalCompromised`.

Each scanned lockfile gets a `scanResult` record, named as `scan` names it. Two
paths that would get the same name in one run (`/srv/app.v2` and `/srv/app-v2`)
are told apart by a short hash of the path: the path that sorts first keeps the
plain name, so a new colliding path that sorts earlier takes it over. Use each
file's `dataName` in the summary rather than working the name out yourself.

The run also writes one `scanSummary` record named `tree-summary`:

| Field | Meaning |
|---|---|
| `filesFound`, `filesScanned`, `filesFailed` | Lockfiles found; scanned and saved; not scanned or not saved |
| `totalPackages`, `totalCompromised` | Packages checked and found compromised, across every file that could be read |
| `errorCount` | Lockfiles not scanned plus directories not searched |
| `files[]` | Per lockfile: `path`, `format`, `status` (`scanned` or `error`), `dataName`, `totalPackages`, `compromisedCount`, `error` |
| `walkErrors[]` | Roots and directories that could not be searched: `path`, `error` |

A workflow can alert on one field, for example with the CEL expression
`data.latest("all-projects", "tree-summary").attributes.totalCompromised > 0`,
and on `errorCount > 0` to catch lockfiles that were never checked.

`tree-summary` is written last. If a run fails before writing it (invalid
inputs, or the summary itself cannot be saved), `data.latest` still returns the
previous run's summary, so a workflow that alerts on the summary should also
fail when the `scanTree` step fails.

### View results

```bash
# List all scan data
swamp data list npm-check --json

# Get structured scan result
swamp data get npm-check <label> --json | jq .content
```

## Report Output

The verdict at the end of the report is one of:

- **VULNERABLE**: at least one compromised package was found (even if some
  lockfiles could not be checked).
- **INCOMPLETE**: nothing compromised was found, but a `scanTree` run could not
  scan or save a lockfile, could not search a root or directory, or its summary
  record could not be read (so what it missed is unknown).
- **CLEAN**: every lockfile found was scanned and none has a compromised
  package.

The report renders a table of every package with a clear verdict at the end:

```
| Package              | Version  | Status      |
| -------------------- | -------- | ----------- |
| @antv/g2             | 5.5.8    | COMPROMISED |
| lodash               | 4.17.21  | clean       |
| size-sensor          | 1.0.4    | COMPROMISED |
| zod                  | 4.3.6    | clean       |

---

## VULNERABLE

**2** of **4** package(s) compromised in the May 2026 Mini Shai-Hulud attack.
```

A clean scan shows:

```
---

## CLEAN

**935** packages scanned. No compromised packages found.
```

A `scanTree` run adds a **Not scanned** section when any lockfile or directory
could not be scanned, and a count line under the verdict. When nothing
compromised was found but something could not be checked, the verdict is
**INCOMPLETE** rather than CLEAN:

```
## Not scanned

| Path | Error |
| ---- | ----- |
| /srv/apps/legacy/package-lock.json | Unexpected token } in JSON at position 812 |
| /srv/apps/private | Permission denied (os error 13) |

---

## INCOMPLETE

No compromised packages found in the **2104** package(s) scanned, but **1** lockfile(s) could not be scanned or saved and **1** path(s) could not be searched. Fix or check them (see **Not scanned** above) before treating this result as clean.

**11** of **12** lockfile(s) scanned; **1** could not be scanned; **1** path(s) could not be searched. See **Not scanned** above.
```

The report's JSON output is one entry per lockfile with `status` `CLEAN` or
`VULNERABLE`; a `scanTree` run adds an entry with an `error` for each lockfile
that could not be scanned or saved (`ERROR`, or `VULNERABLE` when it was scanned
and has compromised packages but its record could not be saved) and
`NOT_SEARCHED` entries (`path`, `error`) for roots and directories that could
not be searched. When a `scanTree` run's summary record cannot be read, the JSON
also gets one `SUMMARY_UNREADABLE` entry (with an `error`), matching the
INCOMPLETE verdict.

## Scope

This scanner covers **npm registry poisoning** only. The attack targeted npm
packages published under the hijacked `atool` account:

- **npm lockfiles** (`package-lock.json`) -- directly affected
- **deno lockfiles** (`deno.lock`) -- affected if any `npm:` imports resolve to
  compromised packages
- **JSR packages** -- not affected (different registry, different publish
  pipeline)

## Prerequisites

- `swamp` initialized in the repository (`swamp repo init`)
- A `deno.lock` or `package-lock.json` file to scan
- No network access required -- the compromised package list is embedded

## License

AGPLv3
