# Project: swamp-extensions

First-party and generated extensions for swamp — cloud provider models, vault
backends, and datastore backends.

## Workflows

In this repository the word "workflow" — including "create/run/execute/validate/
debug workflow", "automate", "orchestrate", and "automated/nightly job" — refers
to a swamp workflow: a declarative YAML DAG of model-method steps authored via
`swamp workflow create`. This is swamp's own first-class concept, and it is the
default meaning here. Do NOT interpret workflow requests as agent orchestration
tasks (task lists, worktrees, cron/scheduled agents, subagents, etc.). Only use
your agent harness's native task or orchestration tools when the user explicitly
names that mechanism (e.g. "task list", "subagent", "worktree", "cron", "remote
agent") or explicitly asks you to do the work yourself step by step rather than
author a swamp workflow.

## Rules

- **Never hand-edit files under `model/`.** They are auto-generated. Fix the
  codegen pipeline in `codegen/<provider>/` and regenerate instead.
- Only touch what's necessary — don't refactor adjacent code.
- TypeScript strict mode, no `any` types in hand-written code (generated code
  may use `any`).
- Named exports only, no default exports (except where a tool loads one, as Vite
  does `vite.config.ts`).
- Pin all npm dependencies to exact versions (no ranges).
- `deno.lock` is committed — run `deno install --frozen` to verify.

## Testing Rules

- Never rely on live cloud services in tests.
- Use local HTTP servers (`Deno.serve({ port: 0 })`) or in-memory mock clients.
- Restore all env vars in a `finally` block.
- Tests that create SDK clients with connection pooling need
  `sanitizeResources: false` with a comment explaining why.
- Use `@swamp-club/swamp-testing` conformance helpers
  (`assertVaultExportConformance`, `assertDatastoreExportConformance`,
  `assertEventSourceExportConformance`, etc.).
- Canonical test example: `vault/aws-sm/extensions/vaults/aws_sm_test.ts`

## Commands

### Vault / Datastore extensions (run from extension directory)

```bash
cd vault/aws-sm  # or datastore/s3, etc.
deno check extensions/<type>/*.ts
deno lint extensions/<type>/
deno fmt extensions/<type>/
deno test <flags> extensions/<type>/
deno install --frozen
```

### App extensions (run from extension directory)

Swamp apps (`serve-hub/`) are Bun and Vite projects, not Deno code, so
`deno test` does not apply. Their `deno.json` tasks wrap the Bun toolchain, and
`verification/checks.yaml` calls the same tasks:

```bash
cd serve-hub
deno task build       # swamp app build; commit dist/, which push ships as is
deno task check       # rebuilds, fails if the committed dist/ is stale, then tsc
deno task test        # bun test, in a temporary copy of the app
```

See `serve-hub/README.md` for what an app build needs (bun through mise, a
recent swamp).

### Factory kit (`factory/`)

Extensions sit one level deeper than elsewhere: `factory/ledgers/<name>` and
`factory/slots/<name>`. Read `factory/README.md` first. They share code by copy:
edit `factory/_shared/lib/`, never an extension's `_lib/factory/`, then
regenerate. `factory/_shared/slot_lib/` is the same for slot fillers only
(`_lib/factory_slot/`); `SLOT_FILES` in `generate.ts` says which slot gets which
file:

```bash
cd factory/_shared
deno task generate        # copy lib/ and slot_lib/ into the extensions
deno task generate:check  # fail if a copy was edited, is missing or is extra
deno task test
```

`factory/integration` runs the kit on the installed swamp, in temporary repos:
`deno task test` there. It also loads the process example out of
`factory/README.md`, so keep that example complete.

`factory/e2e` holds the slow tests, which kill or stop a server in the middle of
a stage. `verify-build` checks their types but doesn't run them. Whoever changes
`factory/workflows`, `factory/ledgers/lease`, `factory/ledgers/item` or
`factory/_shared/lib` runs `deno task test` there before asking for the merge,
and puts the result in the pull request: a new version is published on merge.

A new factory extension's target in `verification/checks.yaml` also triggers on
`factory/_shared/lib/`. A ledger passes `assertLedgerConformance`, a checker
`assertCheckerConformance`, a workspace `assertWorkspaceConformance`, a worker
`assertWorkerConformance` and, if it repairs, `assertRepairConformance`, a
decider `assertDeciderConformance` and a factory's process
`assertProcessConformance`, all in `factory/_shared/testing/`.

### Code generation (run from codegen/)

```bash
cd codegen
deno task fetch-schema:aws
deno task fetch-schema:azure
deno task fetch-schema:gcp
deno task fetch-schema:hetzner
deno task fetch-schema:digitalocean
deno task fetch-schema:tailscale
deno task fetch-schema:exe-dev
deno task fetch-schema:e2b
deno task fetch-schema:daytona
deno task generate:aws
deno task generate:azure
deno task generate:gcp
deno task generate:hetzner
deno task generate:digitalocean
deno task generate:tailscale
deno task generate:exe-dev
deno task generate:e2b
deno task generate:daytona
```

AWS and GCP support service filtering: `deno task generate:aws ec2 s3 lambda`.
Azure filters by ARM namespace: `deno task generate:azure compute network`.

```bash
deno task generate:aws-credentials
```

Generates shared AWS credential utilities (IMDS skip, error classification,
preflight check) into hand-written extension directories from the canonical
source at `codegen/shared/awsCredentials.ts`. Generated files are auto-generated
— do not hand-edit.

**Note:** AWS and GCP models live under `model/aws/<service>/` and
`model/gcp/<service>/` (one directory per service, ~249 AWS / ~260 GCP). Azure
models are generated under `model/azure/<namespace>/`, one directory per ARM
namespace (`Microsoft.Compute` → `compute`). Hetzner, DigitalOcean, Tailscale,
exe.dev, E2B and Daytona each have a single directory. Each service directory
has its own `deno.json`, `deno.lock`, and `manifest.yaml`.

### Event source extensions (run from extension directory)

```bash
cd event-sources/nats
deno task check          # also type-checks testing/ and integration/
deno task test           # against a stand-in for the broker on this machine
deno task test:bundle    # the same conformance check on the bundled source
deno task test:brokers   # real brokers in Docker; opt-in, never in verify-build
```

An event source passes `assertEventSourceExportConformance` three times: from
source, bundled, and against a real broker. Run `test:brokers` before opening a
PR that touches one. Keep the stand-in in `testing/`, outside `extensions/`, so
it is never published.

### Benchmarks (run from datastore/benchmarks/)

```bash
cd datastore/benchmarks
deno task benchmark:s3    # S3 benchmarks against MinIO
deno task benchmark:gcs   # GCS benchmarks against fake-gcs-server
deno task benchmark:compare  # Cross-version comparison (defaults to S3)
```

Requires Docker for emulators, or set `BENCHMARK_S3_ENDPOINT` and
`BENCHMARK_GCS_ENDPOINT` to use pre-running instances.

### Codegen verification (run from codegen/)

```bash
deno check main.ts
deno lint
deno fmt
deno test --frozen --allow-read --allow-write --allow-env --allow-net --allow-sys --allow-run
```

After regenerating, review the diffs in `model/` to confirm only the intended
changes appear. Run generation a second time to verify idempotency — there
should be zero new diffs on the second run.

### Codegen architecture

Each provider has a pipeline in `codegen/<provider>/` with:

- `pipeline.ts` — schema fetching and model generation orchestration
- `extensionModelGenerator.ts` — TypeScript model file generation
- `libGenerator.ts` — shared library file generation

Shared code in `codegen/shared/` handles:

- `schema/` — schema loading, normalization, property splitting, and types
- `zodGenerator.ts` — CfProperty → Zod schema code generation
- `denoConfigGenerator.ts` — generated `deno.json` files
- `manifestGenerator.ts` — generated `manifest.yaml` files
- `version.ts` — CalVer versioning with content-based change detection
- `awsCredentials.ts` — canonical AWS credential utilities (IMDS skip, error
  classification, preflight check); generated into hand-written extensions via
  `generate:aws-credentials` and inlined into generated models via
  `libGenerator.ts`

Design documents explain each provider's schema-to-model mapping decisions:

- [AWS](codegen/designs/aws.md) — CloudFormation schema → CloudControl models
- [Azure](codegen/designs/azure.md) — azure-rest-api-specs TypeSpec and Swagger
  → ARM models
- [GCP](codegen/designs/gcp.md) — Cloud Asset Inventory schema → GCP models
- [Hetzner Cloud](codegen/designs/hetzner.md) — OpenAPI → Hetzner models
- [DigitalOcean](codegen/designs/digitalocean.md) — OpenAPI → DigitalOcean
  models
- [Tailscale](codegen/designs/tailscale.md) — OpenAPI → Tailscale models
- [exe.dev](codegen/designs/exe-dev.md) — exe.dev TypeScript SDK → exe.dev
  models
- [E2B](codegen/designs/e2b.md) — OpenAPI → E2B sandbox models
- [Daytona](codegen/designs/daytona.md) — OpenAPI → Daytona sandbox models

**Read the relevant design doc before modifying a provider's codegen pipeline.**

## Pull Requests

This repo is hosted on Forgejo at `git.swamp-club.com`. Use the `fgj` CLI (not
`gh`) for all PR operations:

```bash
fgj pr create -R swamp-club/swamp-extensions -B main -H <branch> -t "title" -b "body"
```

Do not use `gh` — it targets GitHub, which is not the upstream for this repo.

Pull-request CI does not build or review code. Before a PR opens, run the pre-PR
verification loop — the `verify-build` and `verify-reviews` swamp workflows in
`verification/` — and post its attestation; CI only validates that attestation.
Build checks for every directory live in `verification/checks.yaml`. See
`agent-constraints/verification-conventions.md`.

## Publishing

CI auto-publishes when `manifest.yaml` changes on main and the version is newer
than what's in the registry. Manual: `swamp extension push manifest.yaml` from
the extension directory.
