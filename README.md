# Swamp Extensions

Official extensions for [swamp](https://github.com/systeminit/swamp).

## Vault Extensions

| Extension                              | Description                               | Dependencies                                 |
| -------------------------------------- | ----------------------------------------- | -------------------------------------------- |
| [`@swamp/1password`](vault/1password/) | 1Password vault provider via the `op` CLI | None (shells out to `op`)                    |
| [`@swamp/aws-sm`](vault/aws-sm/)       | AWS Secrets Manager vault provider        | `@aws-sdk/client-secrets-manager`            |
| [`@swamp/azure-kv`](vault/azure-kv/)   | Azure Key Vault vault provider            | `@azure/identity`, `@azure/keyvault-secrets` |

## Datastore Extensions

| Extension                                | Description                                                                  | Dependencies                         |
| ---------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------ |
| [`@swamp/s3-datastore`](datastore/s3/)   | Amazon S3 datastore with local cache sync and distributed locking            | `@aws-sdk/client-s3`                 |
| [`@swamp/gcs-datastore`](datastore/gcs/) | Google Cloud Storage datastore with local cache sync and distributed locking | None (GCS JSON REST API via `fetch`) |

## Audit Sink Extensions

| Extension                                   | Description                                                                   | Dependencies                   |
| ------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------ |
| [`@swamp/sumologic-sink`](sinks/sumologic/) | Sends `swamp serve` audit events to a Sumo Logic HTTP Logs and Metrics Source | None (HTTP source via `fetch`) |

## Event Source Extensions

| Extension                                    | Description                                                                           | Dependencies                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [`@swamp/nats`](event-sources/nats/)         | Starts and wakes `swamp serve` workflows from the messages of a NATS JetStream stream | `@nats-io/transport-node`, `@nats-io/jetstream` |
| [`@swamp/rabbitmq`](event-sources/rabbitmq/) | Starts and wakes `swamp serve` workflows from the messages of a RabbitMQ queue        | `amqplib`                                       |

## Workflow Extensions

| Extension                                                    | Description                                                                                                                             | Dependencies                                                       |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`@swamp/s3-datastore-bootstrap`](workflows/s3-bootstrap/)   | One-shot bootstrap that provisions an S3 bucket + least-privilege IAM policy and flips the current repo to `@swamp/s3-datastore`.       | `@aws-sdk/client-s3`, `@aws-sdk/client-iam`, `@aws-sdk/client-sts` |
| [`@swamp/gcs-datastore-bootstrap`](workflows/gcs-bootstrap/) | One-shot bootstrap that provisions a GCS bucket + least-privilege custom IAM role and flips the current repo to `@swamp/gcs-datastore`. | None (GCS + IAM JSON REST APIs via `fetch`)                        |

Workflow extensions bundle a workflow YAML with one or more helper models so a
multi-step operation (like bootstrapping another extension) can be executed
end-to-end with a single `swamp workflow run`.

## CVE Extensions

| Extension                                            | Description                                                                                                                                                                                                                         | Dependencies                                                                             |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [`@swamp/cve/dirtyfrag`](cve/dirtyfrag/)             | Detects and mitigates the Dirty Frag Linux privilege escalation (CVE-2026-43284 + CVE-2026-43500)                                                                                                                                   | None (POSIX utilities + procfs/sysfs)                                                    |
| [`@swamp/cve/emudhra`](cve/emudhra/)                 | Finds and fixes hosts and containers that still trust the eMudhra intermediate CAs compromised on 2026-10-19 (OS store, runtimes, Java, certifi, Cargo, Cloudflare agents)                                                          | openssl on the target for the full verdict                                               |
| [`@swamp/cve/http2shell`](cve/http2shell/)           | Finds and fixes Brotli decoders exposed to the Node2Shell / HTTP2Shell RCE (CVE-2026-111497): system libbrotli, Node.js, Bun, Python Brotli/brotlicffi, .NET, Envoy/Istio, curl, lockfiles, on Linux, macOS, Windows and containers | None on targets (POSIX sh or PowerShell probe; mitigate uses the host's package manager) |
| [`@swamp/cve/mini-shai-hulud`](cve/mini-shai-hulud/) | Scans deno.lock and package-lock.json for npm packages compromised in the May 2026 "Mini Shai-Hulud" supply chain attack (317 packages)                                                                                             | None                                                                                     |
| [`@swamp/cve/php-rce-2026-10`](cve/php-rce-2026-10/) | Finds and patches PHP installs exposed to the critical PHP RCEs fixed on 2026-10-21 (CVE-2026-109618 + CVE-2026-109619)                                                                                                             | None on targets (POSIX sh probe; mitigate uses the host's package manager)               |
| [`@swamp/cve/tailworm`](cve/tailworm/)               | Finds and mitigates Tailscale and headscale hosts exposed to the Tailworm findings published 2026-10-24 (Tailscale SSH forwarding as root, serve forwards to the localapi, conn25 egress, headscale DoS)                            | The `tailscale` CLI on targets; mitigate uses nft, auditd and systemctl where present    |

## Container Image Extension

| Extension                                    | Description                                                                                                                                              | Dependencies                                       |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [`@swamp/container-image`](container-image/) | Build, run, and push container images via Docker, Podman, or Apple Containers. Supports OCI output format and multi-platform builds with digest capture. | None (shells out to `docker`/`podman`/`container`) |

## SSH Extension

| Extension            | Description                                                                                                                                                                      | Dependencies                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| [`@swamp/ssh`](ssh/) | Run commands, copy files, and open port forwards across a declared set of hosts over SSH. Supports OpenSSH ControlMaster and Tailscale transports with CEL-based host selectors. | None (shells out to `ssh`, `scp`) |

## Kubernetes Extension

| Extension                          | Description                                                                                                                                                                                                                                                                                                                  | Dependencies              |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [`@swamp/kubernetes`](kubernetes/) | Kubernetes operational toolkit — 17 model types covering pods, deployments, statefulsets, services, RBAC, storage, networking, autoscaling, batch jobs, External Secrets, and more. Includes 14 ready-to-run workflows for namespace debugging, security audits, RBAC analysis, cluster health, and operational diagnostics. | `@kubernetes/client-node` |

## AI Extensions

| Extension                                                | Description                                                                                                                                                                                                                                                               | Dependencies                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [`@swamp/swamp-ai-agent`](swamp-ai-agent/)               | Ask an AI agent about your swamp repo. It uses the behavior methods and data an admin gives it, reads only what the person asking may read, and changes nothing.                                                                                                          | `@ai-sdk/anthropic`, `@ai-sdk/openai`  |
| [`@swamp/typesafe-ai`](typesafe-ai/)                     | Ask TypeSafe System One models (Jev) typed Noul, Choice, and Score questions and branch workflows on the calibrated answers stored as swamp resources.                                                                                                                    | None (TypeSafe REST API via `fetch`)   |
| [`@swamp/cloudflare/clef`](model/cloudflare/clef/)       | Ask Cloudflare's Clef and Clef-flash decision models on Workers AI typed Noul, Choice, and Score questions (with optional images); answers are stored in the same shape as `@swamp/typesafe-ai`. Packaged by the Cloudflare codegen as a standalone model.                | None (Workers AI REST API via `fetch`) |
| [`@swamp/cloudflare/clairic`](model/cloudflare/clairic/) | Extract typed values (text spans, numbers, dates, durations, lists, estimates, forecasts) from text and images with Cloudflare's Clairic model on Workers AI (preview); undetermined values are stored as null. Packaged by the Cloudflare codegen as a standalone model. | None (Workers AI REST API via `fetch`) |

## Model Extensions (Auto-Generated)

| Extension                                      | Description                         |
| ---------------------------------------------- | ----------------------------------- |
| [`@swamp/aws/*`](model/aws/)                   | AWS infrastructure models           |
| [`@swamp/azure/*`](model/azure/)               | Azure (ARM) infrastructure models   |
| [`@swamp/cloudflare/*`](model/cloudflare/)     | Cloudflare infrastructure models    |
| [`@swamp/gcp/*`](model/gcp/)                   | Google Cloud infrastructure models  |
| [`@swamp/hetzner-cloud`](model/hetzner-cloud/) | Hetzner Cloud infrastructure models |
| [`@swamp/digitalocean`](model/digitalocean/)   | DigitalOcean infrastructure models  |
| [`@swamp/tailscale`](model/tailscale/)         | Tailscale tailnet management models |
| [`@swamp/exe-dev`](model/exe-dev/)             | exe.dev VM and sharing models       |
| [`@swamp/e2b`](model/e2b/)                     | E2B sandbox and template models     |
| [`@swamp/daytona`](model/daytona/)             | Daytona sandbox and image models    |

AWS, Azure, Cloudflare, and GCP models are published per-service (e.g.,
`@swamp/aws/ec2`, `@swamp/azure/compute`, `@swamp/cloudflare/dns`,
`@swamp/gcp/compute`). All model extensions are auto-generated from provider
schemas. See [Code Generation](#code-generation) for how to regenerate them.

## Installation

Extensions are installed automatically when referenced in a swamp repository
(via [auto-resolution](https://github.com/systeminit/swamp/pull/725)), or
manually with:

```bash
# Vault extensions
swamp extension pull @swamp/1password
swamp extension pull @swamp/aws-sm
swamp extension pull @swamp/azure-kv

# Datastore extensions
swamp extension pull @swamp/s3-datastore
swamp extension pull @swamp/gcs-datastore

# Audit sink extensions
swamp extension pull @swamp/sumologic-sink

# Event source extensions
swamp extension pull @swamp/nats
swamp extension pull @swamp/rabbitmq

# Workflow extensions
swamp extension pull @swamp/s3-datastore-bootstrap
swamp extension pull @swamp/gcs-datastore-bootstrap

# CVE extensions
swamp extension pull @swamp/cve/dirtyfrag
swamp extension pull @swamp/cve/emudhra
swamp extension pull @swamp/cve/http2shell
swamp extension pull @swamp/cve/mini-shai-hulud
swamp extension pull @swamp/cve/php-rce-2026-10
swamp extension pull @swamp/cve/tailworm

# SSH
swamp extension pull @swamp/ssh

# Kubernetes
swamp extension pull @swamp/kubernetes

# AI
swamp extension pull @swamp/swamp-ai-agent
swamp extension pull @swamp/typesafe-ai

# Model extensions
swamp extension pull @swamp/hetzner-cloud
swamp extension pull @swamp/digitalocean
swamp extension pull @swamp/aws/ec2
swamp extension pull @swamp/aws/s3
swamp extension pull @swamp/aws/lambda
# ... and ~249 other AWS services
swamp extension pull @swamp/cloudflare/dns
swamp extension pull @swamp/cloudflare/workers
swamp extension pull @swamp/cloudflare/r2
# ... and ~66 other Cloudflare services
```

## Usage

### Vault extensions

Create a vault using an extension type:

```bash
# 1Password
swamp vault create @swamp/1password my-vault --config '{"op_vault":"Private"}'

# AWS Secrets Manager
swamp vault create @swamp/aws-sm my-vault --config '{"region":"us-east-1"}'

# Azure Key Vault
swamp vault create @swamp/azure-kv my-vault --config '{"vault_url":"https://myvault.vault.azure.net/"}'
```

### Datastore extensions

Configure a datastore in `.swamp.yaml`:

```yaml
# Amazon S3
datastore:
  type: "@swamp/s3-datastore"
  config:
    bucket: my-bucket
    prefix: swamp-data
    region: us-east-1

# Google Cloud Storage
datastore:
  type: "@swamp/gcs-datastore"
  config:
    bucket: my-bucket
    prefix: swamp-data
```

Or set up interactively:

```bash
# S3
swamp datastore setup @swamp/s3-datastore \
  --config '{"bucket":"my-bucket","prefix":"swamp-data","region":"us-east-1"}'

# GCS
swamp datastore setup @swamp/gcs-datastore \
  --config '{"bucket":"my-bucket","prefix":"swamp-data"}'
```

### Workflow extensions

Run a packaged workflow by name. For the S3 datastore bootstrap:

```bash
swamp workflow run bootstrap-s3-datastore \
  --input bucket_name=my-swamp-state \
  --input region=us-east-1
```

The workflow's own README describes its inputs, prerequisites, and what it
provisions (e.g.
[`workflows/s3-bootstrap/README.md`](workflows/s3-bootstrap/README.md)).

### Contributing

Swamp Extensions uses an **issue-driven contribution model**. We don't accept
pull requests from external contributors. This isn't about gatekeeping; it's
about supply chain security in the age of AI-generated code. When AI agents can
produce large, plausible-looking changes, the only way to maintain quality and
security is to tightly control the inputs to the development process.

**Here's how it works:**

1. **You file an issue** —
   [bug reports and feature requests](https://github.com/systeminit/swamp-extensions/issues)
   are very welcome. Be as detailed as you like.
2. **We triage it** — A maintainer will start the triage workflow on the issue
   and Claude analyzes the report, confirms bugs by tracing through the
   codebase, and generates a detailed implementation plan right in the issue
   thread.
3. **We build it** — System Initiative engineers (with AI agents under our
   direct control) implement the plan, with full test coverage and code review.
4. **You get credit** — We're happy to include you as a co-author on any PR
   generated from your request.

This means you get the feature you asked for, maintained over time, without
having to worry about keeping a fork in sync. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the full details.

## Development

Each extension is a standalone Deno package with its own `deno.json`,
`deno.lock`, `manifest.yaml`, and source under `extensions/`. All npm
dependencies are pinned to exact versions.

### Extension Patterns

**Vault extensions** live in `vault/<name>/extensions/vaults/<name>.ts` and
export a `vault` object with `configSchema`, `createProvider(name, config)` that
returns `{ get, put, list, getName }`. See `vault/aws-sm/` for the canonical
example.

**Datastore extensions** live in
`datastore/<name>/extensions/datastores/<name>.ts` with shared library code in
`_lib/`. They export a `datastore` object with `configSchema`,
`createProvider(config)` that returns lock, verifier, and sync service
factories. See `datastore/s3/` for the canonical example.

**Audit sink extensions** live in `sinks/<name>/extensions/auditSinks/<name>.ts`
and export an `auditSink` object with `configSchema` and
`createSink(config, { signal })` that returns `{ write }`, plus optional `flush`
and `close`. See `sinks/sumologic/` for the canonical example.

**Event source extensions** live in
`event-sources/<name>/extensions/eventSources/<name>.ts` with shared library
code in `_lib/`. They export an `eventSource` object with `configSchema` and
`create(config)` that returns `{ run({ emit, signal }) }`. See
`event-sources/nats/` for the canonical example.

**Model extensions** under `model/` are auto-generated — never edit by hand. AWS
models are structured as `model/aws/<service>/` (one directory per service, ~249
services). Cloudflare uses the same per-service layout (~69 services). Hetzner,
DigitalOcean, Tailscale, exe.dev, E2B and Daytona each have a single directory.

**Workflow extensions** live in `workflows/<name>/` and list a workflow YAML
under `extensions/workflows/` plus any helper models under `extensions/models/`
in the manifest's `workflows:` and `models:` fields. Models referenced by the
workflow are auto-packaged at publish time. See `workflows/s3-bootstrap/` for
the canonical example.

### Running Checks

```bash
# From any extension directory:
cd vault/aws-sm  # or datastore/s3, workflows/s3-bootstrap, model/hetzner-cloud, etc.
deno check extensions/<type>/*.ts
deno lint extensions/<type>/
deno fmt extensions/<type>/
deno test <flags> extensions/<type>/
deno install --frozen
```

### Code Generation

Model extensions are regenerated from provider schemas:

```bash
cd codegen
deno task fetch-schema:aws
deno task fetch-schema:azure
deno task fetch-schema:cloudflare
deno task fetch-schema:gcp
deno task fetch-schema:hetzner
deno task fetch-schema:digitalocean
deno task fetch-schema:tailscale
deno task fetch-schema:exe-dev
deno task fetch-schema:e2b
deno task fetch-schema:daytona
deno task generate:aws
deno task generate:azure
deno task generate:cloudflare
deno task generate:gcp
deno task generate:hetzner
deno task generate:digitalocean
deno task generate:tailscale
deno task generate:exe-dev
deno task generate:e2b
deno task generate:daytona
```

AWS, Cloudflare, and GCP support service filtering:
`deno task generate:aws ec2 s3 lambda`
`deno task generate:cloudflare dns workers r2`
`deno task generate:azure compute network storage`

Generation is idempotent — versions only bump when content changes.

Design documents explain how each provider's schema is mapped to swamp models:

- [AWS](codegen/designs/aws.md)
- [Azure](codegen/designs/azure.md)
- [Cloudflare](codegen/designs/cloudflare.md)
- [GCP](codegen/designs/gcp.md)
- [Hetzner Cloud](codegen/designs/hetzner.md)
- [DigitalOcean](codegen/designs/digitalocean.md)
- [Tailscale](codegen/designs/tailscale.md)
- [exe.dev](codegen/designs/exe-dev.md)
- [E2B](codegen/designs/e2b.md)
- [Daytona](codegen/designs/daytona.md)

## Publishing

```bash
cd vault/aws-sm     # or datastore/s3
swamp extension push manifest.yaml
```

CI auto-publishes when `manifest.yaml` changes on main and the version is new.

## License

Copyright (C) 2026 System Initiative, Inc.

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU Affero General Public License version 3 as published by the
Free Software Foundation, with the Swamp Extension and Definition Exception
(found in [COPYING-EXCEPTION](COPYING-EXCEPTION)).

See [COPYING](COPYING) for the full license text.
