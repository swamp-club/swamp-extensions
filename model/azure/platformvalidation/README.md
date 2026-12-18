# @swamp/azure/platformvalidation

Auto-generated [swamp](https://github.com/swamp-club/swamp) extension models for
Azure Microsoft.PlatformValidation resources, generated from the TypeSpec and
Swagger definitions in
[azure-rest-api-specs](https://github.com/Azure/azure-rest-api-specs).

Each model manages one Azure resource. Its identity (subscription, resource
group, parent resources, name) and its desired state are global arguments.
Available methods:

- **create** — create the resource, or converge it to the definition (PUT is
  idempotent)
- **get** — read the resource and store it
- **sync** — refresh stored state; records `notFound` when the resource is gone
- **update** — apply the definition's changes with PATCH, where the resource
  supports it
- **delete** — delete the resource
- **list** — store every resource of this type in the resource group or
  subscription
- one method per Azure action, such as `start`, `powerOff` or `listKeys`

Use
`swamp model type describe @swamp/azure/platformvalidation/cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run`
to see the configurable properties and methods of a model.

## API versions

There is no API version to choose. Each model knows the API versions its schema
covers, stable and preview; on first use it reads the target cloud's provider
registration and calls, per operation, the newest stable version both support,
or the newest shared preview version when there is no stable one (as for
services that are still in preview). Fields the chosen version doesn't have are
left out of the request and logged. The `endpoint` global argument selects the
cloud (Azure public, China, US Government, or a local emulator).

## Authentication

Credentials are resolved in this order:

1. **`accessToken` global argument** (sensitive; wire it with `vault.get(...)`),
   or the `AZURE_ACCESS_TOKEN` environment variable.
2. **Client credentials** from `AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and
   `AZURE_CLIENT_SECRET`, against `AZURE_AUTHORITY_HOST` (default
   `https://login.microsoftonline.com`).
3. **The Azure CLI**: `az account get-access-token`.

The subscription defaults to `AZURE_SUBSCRIPTION_ID` and the endpoint to
`AZURE_RESOURCE_MANAGER_ENDPOINT` when the definition doesn't set them.

## Secrets

Fields Azure marks as secret are stored in a vault. Actions that can return
keys, secrets or tokens (for example `listKeys`) store their response in the
`secretResult` resource, which is kept entirely in a vault, so a vault must be
configured before running them:

```bash
swamp vault create <type> <name>
```
