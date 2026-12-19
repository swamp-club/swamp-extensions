# @swamp/instance-sbom

A CycloneDX 1.6 SBOM of every serve instance in a federation, and an app on the
hub to read them.

> Built on serve federation shares: the hub and every member (every node of a
> hub team included) need a swamp with federation shares.

## What each instance shares

Every member serve instance, team leader and followers alike, runs the
`@swamp/instance-sbom` `collect` method itself, in memory, and shares the
document it writes to the `sbom` resource as `@swamp/instance-sbom/sbom`:

- the instance (`metadata.component`): instance id, OS, kernel, architecture,
  CPU count, memory, and whether it runs on a host, in a container or on
  Kubernetes. Never the hostname.
- swamp, from `swamp --version`, and the Deno runtime inside it.
- the operating system.
- every installed extension, its packages and its apps' packages, from
  `swamp extension list --packages`, and the repository's own code as `local`.
- code an extension imports from a URL rather than a registry, as the origin
  and directory it came from (`swamp:otherCode`, for example
  `https://git.example.com/libs/`). These name the hosts and paths your
  extensions import from, private ones included, so the hub's readers see
  them.

Nothing else is shared: no hostname, user name, IP address, repository path,
serve URL or environment variable value (the runtime check only asks whether
`KUBERNETES_SERVICE_HOST` is set).

Every component has a purl and a stable `bom-ref`. Deno is
`pkg:github/denoland/deno@v<version>`, its GitHub release tag, with the CPE
`cpe:2.3:a:deno:deno:<version>:*:*:*:*:*:*:*`. purl-spec defines no type for
JSR or for swamp extensions, so JSR packages are `pkg:generic/jsr/<scope>/<name>`
and extensions `pkg:generic/swamp/<scope>/<name>`; `dependencies` link the
instance to swamp, Deno, the OS and each extension, and each extension to its
packages. Properties `swamp:source`, `swamp:direct`, `swamp:locked` and
`swamp:completeness` say where a fact was read and how complete it is. An
extension's licence comes from its manifest: an SPDX id CycloneDX 1.6 lists is
written as `license.id`, a valid SPDX expression (`MIT OR Apache-2.0`, a lone
`LicenseRef-...`) as `expression`, and anything else (`Proprietary`,
`UNLICENSED`) as `license.name`, so every document passes the 1.6 schema. The
document has no timestamp or random serial number, so the share moves only
when what the instance runs changes; the app stamps `metadata.timestamp` from
the time the hub received it when exporting.

If swamp's version or package inventory cannot be read (swamp cannot start,
exits with an error, times out after two minutes, or prints output that cannot
be read), the run fails with that reason and writes nothing, so the hub keeps
the last document the instance shared. An instance whose first read fails
shares nothing until a read succeeds; one whose reads keep failing leaves its
last document in place. The reason names only the command and what went wrong,
never swamp's error text.

## Set up

Install the extension on the hub, which then accepts the share and serves the
app, and on every member. On each member, name the share in `serve.yaml`:

```yaml
version: 2
federation:
  hub: https://hub.example.com
  join-token-file: join/token
  share:
    - "@swamp/instance-sbom/sbom"
```

On the hub, approve the app: `swamp app approve @swamp/instance-sbom`.

## The app

`instance-sbom` asks for `federation:read` (the member list) and `data:read`
(shares, stored on the hub as `swamp/serve-share` data). It writes nothing.
Viewers need `read` on `access:swamp/federation` and data read on
`swamp/serve-share`.

- **Instances**: every member instance, sharing or not, with OS,
  architecture, runtime (host, container or Kubernetes), component count,
  inventory completeness and when its SBOM last changed. A share the app
  cannot read says why. A share whose instance has not checked in for more
  than 10 minutes (by the hub's clock) is muted as "not seen since", listed
  after its member's live instances, and left out of Find when its member has
  a live sharing instance, so a restarted node is not counted twice; a member
  that is wholly offline still counts with its last SBOM. Rows open with a
  click, Enter or Space.
- **Instance detail**: the machine, and every component with its purl,
  version, what introduced it, license and where it was read from.
- **Find a component**: by name or purl prefix, across every instance, grouped
  by version, newest first, naming what introduced it on each instance.
- **Export**: one instance's CycloneDX JSON as text, to select and copy. The
  app cannot download files: its sandbox does not allow downloads. The
  exported document's root component is named after the member, its version
  is the instance id, and `metadata.timestamp` is when the hub received it;
  nothing else differs from what the instance shared, except that a
  prototype document's `swamp:inventoryError` is left out.

Dependency-Track keys a project by the name and version given with the upload,
not by the document's root component. Upload with `projectName` set to the
member's name and a `projectVersion` that stays the same across restarts (for
example `serve`), so each member keeps one project rather than one per
instance id.

## Develop

```bash
deno task test:models # model unit tests
deno task install     # bun install --frozen-lockfile (bun through mise)
deno task build       # swamp app build; commit dist/
deno task typecheck   # install, build, then bunx tsc --noEmit
deno task test        # model tests, then bun test in a temporary app copy
```

To see the app without a hub, run `bunx vite` in
`extensions/apps/instance-sbom/` and open `/preview.html` (`?theme=dark`): two
members, three instances, one not sharing.
