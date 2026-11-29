# @swamp/serve-hub

A read-only swamp app for a serve federation hub. Open it from the hub's
dashboard to see the serves that have joined:

- **Fleet map**: the hub in the centre and members in rings round it, online
  nearest, then stale, then offline. Drag or scroll to pan, pinch or
  ⌘/Ctrl-scroll to zoom: members are dots far out and full cards closer in.
  `H` returns to the hub and `F` fits the fleet. A collapsed list names the
  members that need attention: offline, stale, or not on the hub's version.
- **Table**: name, status, swamp version, deployment mode, auth mode, TLS,
  remote-only, serve nodes, live instances and last seen. The hub is pinned
  first and never counted or filtered. You can
  filter by name, status, mode, auth, TLS, remote-only and "not on the hub's
  version".
- **Member panel**, beside the map or table: the recorded configuration, each
  instance with its state, last check-in and runtime facts, extensions and
  worker counts.
- **History**: a timeline from the data versions of the member's
  `swamp/serve-member` record, showing what changed (status, settings hash,
  other fingerprint fields, the instance pool) and when.

> **Preview.** Serve federation is new, and both the app and the federation
> surface may change between versions.

## What it needs

- A hub: `swamp serve` with a version 2 `serve.yaml` that makes it a hub (`federation.role: hub`),
  started with `--dashboard`.
- Approval for `[federation:read, data:read]`. `federation:read` reads the
  hub's live member view (`federation.member.list`, `.get`). `data:read` reads
  member history (`data.versions`, `data.get`) and change notifications
  (`data.subscribe`). `server.version`, which needs no capability, gives the
  hub's version. The app writes nothing.
- Viewers need `read` on `access:swamp/federation`, plus data read on
  `swamp/serve-member` to see history. Without these the app shows a refusal
  that names the missing grant.

Status comes from the hub's record, which the hub's sweeper keeps current.
Last seen and runtime facts come from the live view. A hub older than the
live view (before serve federation Unit 4.1) sends neither, so the app shows
them as "not reported", as the CLI does.

The app refetches the member list every 30 seconds while it is visible, and
at once when a `swamp/serve-member` record changes. It starts no request
while hidden.

## Try it without publishing

On the hub:

```bash
swamp extension source add <path to this checkout>/serve-hub
swamp app approve @swamp/serve-hub
```

Then open the app from the hub's dashboard.

## Develop

The app is a Bun and Vite project in `extensions/apps/serve-hub/`. Bun is
pinned in its `mise.toml`. Run these from this directory (`serve-hub/`):

```bash
deno task install     # bun install --frozen-lockfile (bun through mise)
deno task build       # swamp app build
deno task typecheck   # install, build, then bunx tsc --noEmit
deno task check       # install, build, fail on a stale dist/, then tsc
deno task test        # bun test in a temporary copy of the app
deno task lint        # deno lint over src/
deno task fmt         # deno fmt over src/
```

To see the app without a hub, run `bunx vite` in `extensions/apps/serve-hub/`
and open `/preview.html` (`?theme=dark`, `?members=60`). It shows invented
sample data and is never part of the build.

To work against the local dashboard, run `swamp repo init --tool none` here
once (its `.swamp.yaml` is not committed), then `swamp app dev` inside
`extensions/apps/serve-hub/`.

**Commit `dist/`.** `swamp extension push` ships the built `dist/` but never
builds it, so the build in git is the one that gets published. After any
change to `src/`, and after updating swamp (its app platform feeds the
build), run `deno task build` and commit the result. Verification runs
`deno task check`, which rebuilds and fails if `dist/` differs from what is
committed. verify-build runs its commands concurrently, so `deno task test`
installs and builds in a temporary copy rather than racing `check` in place.

Building and verifying need `bun` through `mise`, and a swamp release that
holds app platform 1.6.
