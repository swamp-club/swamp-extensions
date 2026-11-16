# @swamp/cloudflare/logpush

Auto-generated [swamp](https://github.com/swamp-club/swamp) extension models for
Cloudflare logpush resources.

Each model represents a single Cloudflare resource. Models have **domain
properties** that you configure (the desired state) and **resource properties**
that reflect the live state in Cloudflare. Available methods:

- **create** — provision the resource using the configured properties
- **get** — fetch the current state of a specific resource by ID
- **lookup** — find an existing resource by field values and import it into
  state (pass `allowMissing: true` to record a miss in `lookupResult` instead of
  failing)
- **adopt** — import a resource by ID into state for management
- **update** — apply property changes to an existing resource
- **delete** — remove the resource from Cloudflare
- **sync** — refresh all resource properties from the API

Use `swamp model type describe @swamp/cloudflare/logpush/jobs` to see the full
list of configurable properties and available methods for this model.

## Authentication

Set the `CLOUDFLARE_API_TOKEN` environment variable (recommended). The token is
validated against `/user/tokens/verify` on first use. Account-owned API tokens
are supported: they are validated against `/accounts/{account_id}/tokens/verify`
for account-scoped resources, and by the first API call otherwise.

```bash
export CLOUDFLARE_API_TOKEN=your-token-here
```

Alternatively, use the legacy API key + email:

```bash
export CLOUDFLARE_API_KEY=your-api-key
export CLOUDFLARE_EMAIL=your-email@example.com
```

### Vault-wireable credentials

Each model also accepts optional, sensitive global arguments that take
precedence over the environment variables and can be wired with a
`vault.get(...)` expression, so credentials are sourced from a vault instead of
the shell environment:

- `apiToken` — overrides `CLOUDFLARE_API_TOKEN` (recommended).
- `apiKey` + `email` — override `CLOUDFLARE_API_KEY` + `CLOUDFLARE_EMAIL` for
  the legacy auth path. Both must be provided together.

```yaml
globalArgs:
  apiToken: ${{ vault.get("cloudflare/api-token") }}
```

These arguments are flagged sensitive, so they are redacted from run logs,
reports, and stored data. A few models whose own schema already defines an
`email` property do not expose the `apiKey`/`email` arguments (to avoid a name
collision) — those models use the `CLOUDFLARE_API_KEY` + `CLOUDFLARE_EMAIL`
environment variables for the legacy path, while `apiToken` remains available.

## Sensitive values

These fields hold secrets and are marked sensitive:

| Model                            | Global arguments                          | Stored state       |
| -------------------------------- | ----------------------------------------- | ------------------ |
| `@swamp/cloudflare/logpush/jobs` | `destination_conf`, `ownership_challenge` | `destination_conf` |

Set a sensitive global argument with a `vault.get(...)` expression, as for
`apiToken`. swamp refuses a literal value in one when it saves the model
definition, so a definition that already holds a literal value fails on its next
save until the value is moved to a vault.

swamp writes sensitive stored values to a vault and keeps a `vault.get(...)`
reference in the model's data. It uses the repository's default vault, or the
first vault configured, so a method that writes state for these models fails in
a repository with no vault: create one with `swamp vault create` first.

An `update` replaces the whole resource, and it never copies
`ownership_challenge` from Cloudflare, which may return it masked. Set it on
every update: a field left unset is not sent, and Cloudflare may clear it.

An `update` no longer copies `destination_conf` from Cloudflare, and the
resource requires it, so an update fails with `update requires global arguments`
unless it is set.

Earlier versions of these models stored these values in clear, and upgrading
does not rewrite data already written. Run `sync` to write a version with the
values vaulted, then list the earlier versions with
`swamp data versions <model> <data-name>` and remove them with
`swamp data delete <model> <data-name> --version <n>`. Rotate any secret that
was stored in clear.

## Usage

```bash
# Create a new jobs model
swamp model create @swamp/cloudflare/logpush/jobs my-jobs

# Edit the model to configure its properties
swamp model edit my-jobs

# Create the resource in Cloudflare
swamp model method run my-jobs create

# Sync current state from Cloudflare
swamp model method run my-jobs sync
```

## License

AGPLv3 — see [LICENSE.txt](./LICENSE.txt).
