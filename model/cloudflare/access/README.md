# @swamp/cloudflare/access

Auto-generated [swamp](https://github.com/swamp-club/swamp) extension models for
Cloudflare access resources.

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

Use `swamp model type describe @swamp/cloudflare/access/portals` to see the full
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

| Model                                         | Global arguments                                                                                                                                                                                                                                                             | Stored state                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@swamp/cloudflare/access/servers`            | `auth_credentials`, `client_secret`                                                                                                                                                                                                                                          | —                                                                                                                                                                                                                                                                                                                             |
| `@swamp/cloudflare/access/apps`               | `saas_app.client_secret`, `scim_config.authentication.client_secret`, `scim_config.authentication.password`, `scim_config.authentication.token`, `scim_config.authentication[].client_secret`, `scim_config.authentication[].password`, `scim_config.authentication[].token` | `result.saas_app.client_secret`, `result.scim_config.authentication.client_secret`, `result.scim_config.authentication.password`, `result.scim_config.authentication.token`, `result.scim_config.authentication[].client_secret`, `result.scim_config.authentication[].password`, `result.scim_config.authentication[].token` |
| `@swamp/cloudflare/access/identity-providers` | `config.client_secret`, `scim_config.secret`                                                                                                                                                                                                                                 | `result.config.client_secret`, `result.scim_config.secret`                                                                                                                                                                                                                                                                    |

Set a sensitive global argument with a `vault.get(...)` expression, as for
`apiToken`. swamp refuses a literal value in one when it saves the model
definition, so a definition that already holds a literal value fails on its next
save until the value is moved to a vault.

swamp writes sensitive stored values to a vault and keeps a `vault.get(...)`
reference in the model's data. It uses the repository's default vault, or the
first vault configured, so a method that writes state for these models fails in
a repository with no vault: create one with `swamp vault create` first.

An `update` replaces the whole resource, and it never copies `auth_credentials`,
`client_secret` from Cloudflare, which may return them masked. Set each one on
every update: a field left unset is not sent, and Cloudflare may clear it.

An `update` still copies `config` whole from Cloudflare when left unset,
although a secret is inside. Set it in full, with the secrets as
`vault.get(...)` expressions, so a masked value is not sent back.

Fields inside array items or alternative shapes
(`result.scim_config.authentication.client_secret`,
`result.scim_config.authentication.password`,
`result.scim_config.authentication.token`,
`result.scim_config.authentication[].client_secret`,
`result.scim_config.authentication[].password`,
`result.scim_config.authentication[].token`, `result.config.client_secret`) are
marked, but swamp does not yet vault values there, so they are still stored in
clear until a swamp release that does.

Earlier versions of these models stored these values in clear, and upgrading
does not rewrite data already written. Run `sync` to write a version with the
values vaulted, then list the earlier versions with
`swamp data versions <model> <data-name>` and remove them with
`swamp data delete <model> <data-name> --version <n>`. Rotate any secret that
was stored in clear.

## Usage

```bash
# Create a new portals model
swamp model create @swamp/cloudflare/access/portals my-portals

# Edit the model to configure its properties
swamp model edit my-portals

# Create the resource in Cloudflare
swamp model method run my-portals create

# Sync current state from Cloudflare
swamp model method run my-portals sync
```

## License

AGPLv3 — see [LICENSE.txt](./LICENSE.txt).
