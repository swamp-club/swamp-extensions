# @swamp/hetzner-cloud

Auto-generated [swamp](https://github.com/swamp-club/swamp) extension models for
Hetzner Cloud resources.

Each model represents a single Hetzner Cloud resource (e.g., a server, a
floating IP, an SSH key). Models have **domain properties** that you configure
(the desired state) and **resource properties** that reflect the live state in
Hetzner Cloud. Available methods:

- **create** — provision the resource using the configured properties
- **get** — fetch the current state of a specific resource by ID
- **lookup** — find an existing resource by name and import it into state (pass
  `allowMissing: true` to record a miss in `lookupResult` instead of failing)
- **update** — apply property changes to an existing resource
- **delete** — remove the resource from Hetzner Cloud
- **sync** — refresh all resource properties from the API
- **list** — discover existing resources (resources with a collection endpoint),
  optionally filtered by a Hetzner label selector and by the endpoint's own
  query filters (e.g. images `architecture`, `status`; array filters take
  several values); writes one resource per match. A filter on something the
  model also has as a global argument starts with `with`: `withName`,
  `withType`, `withMode`. Before 2026.12.28.2 these were `name`, `type` and
  `mode`, and a definition with a name listed only itself. Passing an old name
  is an error now, except with the value the definition has. Images are named
  `<name>-<id>` (or `<id>` when unnamed), since public image names repeat across
  CPU architectures
- **metrics** — servers and load balancers: read metrics for a period (`type`,
  `start`, `end`, optional `step`) and store the time series with a per-series
  summary (max, maxAt, avg) as `metrics-<name>`. Hetzner lowers the resolution
  of long periods, so read short windows one at a time

Use `swamp model type describe @swamp/hetzner-cloud/<model>` to see the full
list of configurable properties and available methods for a model.

## Authentication

Provide a Hetzner Cloud API token in one of two ways. An explicit `token` global
argument takes precedence over the environment variable, and is validated
against `/v1/locations` on first use.

**Option 1 — `token` global argument (recommended).** Wire it from a vault so
the secret never lives in your shell environment:

```yaml
# in the model definition
globalArguments:
  token: ${{ vault.get(my-vault, hcloud-token) }}
```

The `token` argument is marked sensitive: swamp redacts its value from run logs
and reports and vaults it on write. A vault-sourced value is stored as the
`vault.get(...)` expression and only resolved at execution time, so the raw
secret never lands in the model definition.

**Option 2 — `HETZNER_API_TOKEN` environment variable.** Used when no `token`
argument is set:

```bash
export HETZNER_API_TOKEN=your-token-here
```

## Usage

```bash
# Create a new server model
swamp model create @swamp/hetzner-cloud/servers my-server

# Edit the model to configure its properties
swamp model edit my-server

# Create the resource in Hetzner Cloud
swamp model method run my-server create

# Sync current state from Hetzner Cloud
swamp model method run my-server sync
```

## License

AGPLv3 — see [LICENSE.txt](./LICENSE.txt).
