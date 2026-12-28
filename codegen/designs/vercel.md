# Vercel Provider Design

## 1. Purpose

Clover's Vercel provider reads the Vercel public OpenAPI 3.0 spec and generates
a set of swamp extension models — one per API resource. Each model is a
self-contained TypeScript file that exports a `model` object with Zod schemas
and CRUD methods. A shared `_lib/vercel.ts` file provides the HTTP client,
authentication, rate-limit retry logic, and pagination helpers.

Like Cloudflare, the Vercel provider uses **per-service packaging** due to the
breadth of the API surface (~39 resource tags). Unlike Cloudflare, Vercel has no
response envelope — resources are returned directly in API responses.

**Output**: `model/vercel/{service}/` — one directory per Vercel service,
containing:

- `extensions/models/*.ts` — one file per resource
- `extensions/models/_lib/vercel.ts` — shared HTTP helpers
- `manifest.yaml` — extension package manifest

**How to run**:

```sh
deno task fetch-schema:vercel   # download the OpenAPI spec
deno task generate:vercel       # generate models from the local spec
```

---

## 2. Schema Source

The spec is fetched from Vercel's public endpoint:

```
https://openapi.vercel.sh/
```

The spec is JSON (despite no `.json` extension) and is saved to
`codegen/schemas/vercel.json` after dereferencing.

### Spec characteristics

| Metric                | Value                               |
| --------------------- | ----------------------------------- |
| OpenAPI version       | 3.0.3                               |
| Total paths           | 264                                 |
| Total operations      | 359                                 |
| Component schemas     | 86                                  |
| Inline object schemas | ~4,709                              |
| `$ref` references     | 2,221                               |
| Tags                  | 39                                  |
| HTTP methods used     | GET, POST, PUT, PATCH, DELETE, HEAD |

### $ref dereferencing

The spec uses 2,221 `$ref` references. Like the Cloudflare and DigitalOcean
pipelines, the spec is dereferenced using `@apidevtools/json-schema-ref-parser`
with cycle-safe serialization via `serializeWithCycleDetection()`.

### Inline schema dominance

The most significant structural difference from Cloudflare: only 86 schemas live
in `components/schemas`, while ~4,709 are defined inline within path operations.
The pipeline must extract properties directly from inline request/response
schemas rather than following clean `$ref` chains.

### Vendor extensions

| Extension       | Count | Use                            |
| --------------- | ----- | ------------------------------ |
| `x-speakeasy-*` | 24    | Speakeasy SDK generation hints |
| `x-vercel-cli`  | Some  | CLI-specific metadata          |
| `x-codeSamples` | Some  | Documentation code examples    |

These are informational and not used for codegen.

### Known spec quality issues

Community reports (vercel/community #646) document 24+ validation errors
including missing path parameter definitions, duplicate parameters, and
malformed request body schemas. The pipeline includes workarounds for specific
endpoints as needed.

---

## 3. Per-Operation Versioning

Vercel uses **per-operation versioning** — each individual endpoint has its own
version number in the path prefix. The version represents when that specific
operation was last updated, NOT alternative API versions.

### How it works

```
POST   /v13/deployments          ← create (v13)
GET    /v13/deployments/{idOrUrl} ← get (v13)
DELETE /v13/deployments/{id}      ← delete (v13)
GET    /v7/deployments            ← list (v7)
PATCH  /v12/deployments/{id}/cancel ← cancel (v12)
GET    /v3/deployments/{idOrUrl}/events ← events (v3)
GET    /v6/deployments/{id}/files ← list files (v6)
```

There is exactly ONE active path per operation, sandboxes excepted.
`POST /v12/deployments` does not exist — only `POST /v13/deployments`. The spec
publishes only the current version of each operation.

### Implications for codegen

- The full path including version prefix is the canonical endpoint
- No version selection logic is needed
- Operations with different version prefixes that share a resource are grouped
  by their OpenAPI tag
- Operations marked `deprecated: true` are skipped, except those in
  `KEEP_DEPRECATED`: the read of an Edge Config token, without which that model
  would be dropped. Its replacement takes the token in a header, which the
  generator does not support

---

## 4. Scoping Model

Vercel resources are scoped to a **team** via query parameters, not path
segments:

| Parameter | Type   | Description             |
| --------- | ------ | ----------------------- |
| `teamId`  | string | Team ID                 |
| `slug`    | string | Team slug (alternative) |

Nearly every endpoint accepts both `teamId` and `slug` as optional query
parameters. They are mutually exclusive — providing both is an error.

### How team scoping is handled

Unlike Cloudflare's path-based scoping (`/accounts/{id}/` or `/zones/{id}/`),
Vercel's team parameters are query params appended to every request. The shared
lib injects them automatically:

```typescript
const GlobalArgsSchema = z.object({
  teamId: z.string().optional().describe("Vercel team ID"),
  slug: z.string().optional().describe("Vercel team slug"),
  // ... resource-specific fields
});
```

The lib's `request()` function merges `teamId`/`slug` into query parameters when
present.

### Resource properties named like a team scope or auth arg

Some resources have their own property named `slug` (Edge Configs, feature flags
and segments, teams, custom environments), which would be shadowed by the team
`slug` arg. A resource property named `teamId`, `slug` or `token` is therefore
exposed under `resource` plus the capitalised name: an Edge Config's own slug is
`resourceSlug`, while `slug` stays the team slug. The generated code maps it
back to the API name wherever the API sees it: `body.slug = g.resourceSlug` in
create and update bodies, the lookup filter on `item.slug`, and the PUT live
fill. The create and update checks name the global arg (`resourceSlug`). Upgrade
entries list it under the global arg name (`globalArgsFieldNames` in
`pipeline.ts`).

On `teams/teams`, `resourceSlug` is the slug of the team being created. A team
`slug` set there is still sent as a query parameter, as on every other model.

A parent path param keeps its name even when it matches one of these
(`teams/members` takes `teamId` in its path); the path param and the team scope
arg are then the same value.

---

## 5. Resource Discovery

### Service grouping

Resources are grouped by their OpenAPI **tag**. Vercel tags every operation
(except ~11 unversioned paths), making service assignment straightforward — no
`SERVICE_MAP` equivalent is needed.

| Tag             | Example resources                        |
| --------------- | ---------------------------------------- |
| `projects`      | Project CRUD, env vars, domains          |
| `deployments`   | Create, list, cancel, delete deployments |
| `domains`       | Domain management, verification          |
| `dns`           | DNS record CRUD                          |
| `teams`         | Team management, member invites          |
| `certs`         | SSL certificate management               |
| `edge-cache`    | Cache invalidation                       |
| `global-config` | Edge Config items, tokens, schemas       |
| `security`      | WAF/firewall, attack mode, bypass rules  |

### Path-grouping algorithm

Operations are grouped into CRUD sets by stripping the version prefix and
finding base + ID endpoint pairs:

| Base path (stripped)        | ID path (stripped)                     |
| --------------------------- | -------------------------------------- |
| `/projects`                 | `/projects/{idOrName}`                 |
| `/domains`                  | `/domains/{domain}`                    |
| `/domains/{domain}/records` | `/domains/{domain}/records/{recordId}` |

A path is the "ID variant" if its terminal segment is a `{param}`.

### Why both POST + GET are required

Same as Cloudflare: a resource must have POST (create) and GET-by-id (read) to
be codegen-eligible. Resources lacking either are skipped.

### Resources that share a name

Two paths can end in the same word, such as the PrivateLink endpoints of a team
and those of a network. `separateFileNames()` leaves the name to the one with
the fewest parents and puts the parent's in front of the other's:
`networks-endpoints`.

### Exclusion rules

| Tag              | Reason                                            |
| ---------------- | ------------------------------------------------- |
| `artifacts`      | Turborepo build cache, not infrastructure         |
| `authentication` | Meta API (tokens, SSO), not manageable            |
| `billing`        | Read-only billing data                            |
| `logs`           | Streaming/read-only                               |
| `marketplace`    | Integration marketplace management                |
| `sandboxes`      | Generated separately, see [Sandboxes](#sandboxes) |
| `user`           | User profile, not manageable infrastructure       |
| `web-analytics`  | Read-only analytics data                          |

---

## 6. CRUD Operation Identification

### HTTP method to operation mapping

| HTTP Method | Operation         | Where                     |
| ----------- | ----------------- | ------------------------- |
| POST        | Create            | Base path                 |
| GET         | Read              | ID path (single resource) |
| PATCH       | Update            | ID path (preferred)       |
| PUT         | Update (fallback) | ID path, only if no PATCH |
| DELETE      | Delete            | ID path                   |
| GET         | List              | Base path                 |

### Schema extraction from inline definitions

Since Vercel defines most schemas inline, the pipeline extracts properties by:

1. Finding the POST request body → `content["application/json"].schema`
2. Finding the GET response →
   `responses["200"].content["application/json"].schema`
3. Flattening `allOf`/`oneOf`/`anyOf` using the same rules as Cloudflare. A read
   response that is a top-level union (`projects/env`'s three-branch `oneOf`) is
   merged like a request body, so its fields are typed in `ResourceSchema`
   rather than left to `.passthrough()` (swamp-club #3648)
4. Merging create (POST) and update (PATCH/PUT) properties for GlobalArgsSchema

A resource without an individual `GET` (DNS records, project members, project
routes, SDK keys, organization teams) stores a list item (`lookup`) or the
create response, never the list envelope. Its `ResourceSchema` comes from the
list item schema, found as described under [Lookup filters](#lookup-filters);
envelope fields such as `pagination` or `cursor` never reach stored state. When
the items cannot be identified, it falls back to an id-only schema. A synthetic
`id` is added only when the response carries none of `id`, `uid`, `name` or the
resource's own identifier.

### Create-only property detection

Properties present in POST but absent from PATCH/PUT are flagged as
`createOnlyProperties`, same as Cloudflare.

### Create-required properties

Method runs validate `GlobalArgsSchema` with `.partial()`, but swamp checks the
full schema in two places: `swamp model create` with any `--global-arg`, and
`swamp workflow validate` for steps that name a model type rather than a
definition. A field marked required there therefore blocks a model configured
for `get`, `lookup` or `sync` — before this rule, `projects/env` with only
`idOrName` and `name` was rejected until callers passed placeholder `key`,
`type` and `value` values.

So no resource property is required in `GlobalArgsSchema`. The create body's
required list becomes `createRequiredProperties` (limited to properties the body
actually defines, since the flattened schema's required list is not filtered
against them, and excluding parent path params, which are emitted separately).
As with Cloudflare, nothing else stays required: no non-create method reads a
resource property from globalArgs as required — parent params and team scope
args have their own lines, and the naming field falls back when unset. Parent
params and the synthetic `name` stay required.

- **`create`** throws `create requires global arguments: <names>` before any API
  call when one of them is unset.
- **`PUT` update** fills every create-required field in the update body from the
  live resource (see below), even when the response describes it with a
  different shape, and throws `update requires global arguments: <names>` before
  the `PUT` when one is missing from the live resource too. A create-required
  value echoed from `GET` can still be shaped differently from the request body;
  set the field explicitly if Vercel rejects it. A create-required field named
  like a secret is never filled (see below), so a `PUT` update that leaves it
  unset always throws rather than clearing it.
- **`PATCH` update** sends only the fields set in globalArgs, as before, except
  that the naming field is sent only when it differs from stored state (see
  below).

### PUT updates keep unset fields

A PUT update clears whatever its body leaves out. When any update-body field is
unset in globalArgs, the generated `update` reads the live resource once with
`GET` (unwrapping the response envelope as `get` does) and copies those fields
from it, so an unset field keeps its current value. The `GET` is skipped when
globalArgs set every such field. The read reuses the update endpoint, so it is
only emitted when the resource has an individual read at the same base path.
Stored state is not used, since it can be stale. PATCH updates send only the
fields set in globalArgs.

Which fields are copied is decided at generation time by `liveFillFields` in
`codegen/shared/liveFill.ts`: a field is filled only when the `GET` response
describes it with the same shape as the request body (same type, with integer
and number treated alike, recursively for array items and shared object
properties). A field the response shapes differently, such as a nested object
where the request takes a slug, or one the response lacks, is never echoed back
and is sent only when set. A field whose own description marks it output-only or
read-only is not filled either, and neither is a field named like a secret
(`secret`, `password`, `token`, `api_key`, `private_key`, `credential` and
similar), even when it is create-required: an API that returns it masked would
have the mask written over the real value. Such fields, and write-only fields
that never come back from `GET`, must be set explicitly. A `null` live value is
not copied.

### PATCH updates skip an unchanged naming field

The naming field (`name` on most resources) is required by `create`, so it is
always set in globalArgs. Vercel treats a PATCH carrying a project's current
`name` as a rename to a name that already exists and rejects it with
`409 Project "<name>" already exists` (swamp-club #3231). A PATCH `update`
therefore copies the naming field only when it differs from the stored value
(`existing.<namingField>`); when stored state lacks the field, it is sent as
before. Leaving an unchanged value out of a PATCH changes nothing. When that
leaves the body empty (the naming field is the only one set), no request is made
and stored state is written back unchanged. When the PATCH response omits the
naming field, the value sent (or the stored one) is kept in stored state, so the
next `update` still compares against it. A PUT `update` always sends it, since
its body replaces the resource.

The comparison uses stored state, not the live resource, so a rename made
outside swamp is not reverted by `update`: stored state still holds the old
name, which matches globalArgs. Run `sync` (or `get`) first to refresh stored
state, and the next `update` sends the configured name.

---

## 7. Response Handling

### No response envelope

Unlike Cloudflare's `{success, errors, result}` envelope, Vercel returns
resources directly in API responses. The lib file does not need an `unwrap()`
function.

For list endpoints, Vercel uses pagination wrappers with the resource array at a
known key (varies per endpoint — e.g., `projects`, `deployments`, `records`).

### Error handling

Non-2xx responses include an `error` object:

```json
{
  "error": {
    "code": "forbidden",
    "message": "You do not have permission to access this resource."
  }
}
```

The lib checks for non-OK status and extracts error details.

---

## 8. Identifying Field Resolution

### Mixed identifier types

Vercel uses string identifiers for most resources, but with a notable pattern:
many endpoints accept `{idOrName}` — either the resource ID or its display name.
The pipeline maps path parameters to response fields:

| Path parameter   | Response field | Resources          |
| ---------------- | -------------- | ------------------ |
| `{idOrName}`     | `id`           | Projects           |
| `{id}`           | `id`           | Most resources     |
| `{domain}`       | `name`         | Domains            |
| `{idOrUrl}`      | `id`           | Deployments        |
| `{recordId}`     | `id`           | DNS records        |
| `{hashKey}`      | `hashKey`      | SDK keys           |
| `{targetTeamId}` | `teamId`       | Organization teams |

### IDENTIFIER_MAP

A mapping table resolves path parameter names to response field names. The
`{idOrName}` pattern means the `get` and `delete` methods can accept either
form, but the pipeline uses the canonical ID field from responses.

### Read and list identifiers

A resource's list items can name its ID differently from its read response. A
deployment's get and create responses return `id`, but the `/v7/deployments`
list items used by `lookup` carry only `uid`. The pipeline records both:
`identifyingField` (from the read response) and `listIdentifyingField` (the read
identifier if list items carry it, otherwise `uid` or `id`). When they differ,
the generated `sync` and `update` key on
`existing.<identifyingField> ?? existing.<listIdentifyingField>`, so state
written by `create`, `get`, `adopt` or `lookup` can all be synced, and `lookup`
names an instance by the list identifier (swamp-club #2843). A resource without
an individual `GET` resolves both from the list item schema.

Records stored by an earlier version may hold the ID under a field the list no
longer has. `FORMER_LIST_ID` names it, so `sync` and `update` still find it:
`uid` for deployments.

### Lookup filters

`lookup` lists the resource and keeps the items whose fields equal every set
global argument. When the pipeline can identify the list item schema (the
response array named after the list path's last segment, or its only array of
objects — the same array the runtime `listAll` reads — after flattening a union
list response or union items), a filter is emitted only if list items can match
it:

- the same field name;
- the read identifier, compared against the list identifier (deployments: `id`
  -> `uid`);
- `<arg>Id` (deployments: `project` -> `projectId`).

Other arguments, such as create-only fields (`gitAccessToken`, `buildMachine`),
are not filters, since items never carry them and a set value would make every
lookup fail. When the item schema cannot be identified, every argument stays a
filter. `lookup` still requires exactly one match. A remapped filter's no-match
error names the argument that was set and the field it was compared against
(`project="my-app" (matched against projectId)`): `project` also accepts a
project name, which never equals an item's `projectId`.

`lookup` takes an optional `allowMissing` argument and writes a `lookupResult`
record (`found`, `filters`, optional `id` from the list identifier) as
`lookup-<naming argument or current>`, the same contract as Cloudflare (see
`cloudflare.md`, "Recording a miss"). With `allowMissing: true`, 0 matches
writes `found: false` instead of throwing; more than one match and API errors
still throw. `filters` is keyed by the global argument that was set (`project`),
not the item field it was compared against (`projectId`). Resources without a
list endpoint have no `lookup`, so they get no `lookupResult` spec either.

### Sensitive fields

A sensitive field is emitted with `.meta({ sensitive: true })`, at any depth, in
`GlobalArgsSchema`, `InputsSchema` and `ResourceSchema`. Three rules mark one:

- **Top-level request-body field.** The spec marks it `writeOnly` or
  `format: password`, it is a string whose name ends in `secret`, `password`,
  `token`, `credential(s)`, `privatekey` or `apikey` (the tailscale pipeline's
  rule), or it is listed in `SENSITIVE_FIELDS` (`importKey`, a KMS issuer's
  PEM-encoded private key).
- **Nested request-body field.** A string inside an object or array items whose
  name matches the same pattern, or formatted as a password
  (`markNestedSecrets`): the drains model's `delivery.secret`, a project's
  `passwordProtection.password`.
- **`SENSITIVE_PATHS`.** Secrets no name rule can catch, by
  `<service>/<modelSlug>` and path (`[]` steps into array items). `args` paths
  are request-body fields; `resource` paths are stored state. Environment
  variable values (`environment/env` `evs[].value` and `value`, `projects/env`
  `value`, `projects/projects` `environmentVariables[].value` and `env[].value`)
  are the main case: the env models' `get`, `adopt` and `sync` call Vercel's
  decrypting read endpoints, so stored values are plaintext for `encrypted` and
  `plain` variables. The map also covers `protectionBypass` (the bypass secrets
  are the record's keys, so the whole record is marked), an Edge Config token's
  `token`, a webhook's `secret`, an SDK key's `keyValue` and `tokenValue`, and a
  drain's stored `delivery.secret` (the nested name rule covers request bodies
  only, and a stored-state name rule would also mark Edge Config's
  `partialToken`, a truncated preview). The webhook and SDK key secrets come
  only from the create response, so they are listed under `createOnly` and
  declared as optional strings, since passthrough would otherwise store them in
  clear. A key or path that resolves to nothing fails generation, and so does a
  `createOnly` field the GET response already has, so spec drift cannot silently
  drop or misplace a marking.

A sensitive global arg's description ends with the same `vault.get(...)` hint as
`token`. Sensitive fields — global args and stored fields alike — are never
`lookup` filters, so a no-match error cannot print them.

Each package README with a sensitive field other than `token` gets a "Sensitive
values" section listing them and stating the consequences: swamp refuses a
literal value in a sensitive global arg when it saves a definition; a sensitive
stored value is written to a vault, so writing state fails in a repository with
no vault; a record such as `protectionBypass` is vaulted whole and reads back as
a JSON string; and data versions written before a field became sensitive stay in
clear until removed, since model upgrades only rewrite global arguments. For a
declared create-only field (webhook `secret`, SDK key `keyValue`/`tokenValue`)
it also warns that `sync` cannot restore the value, so it must be saved to a
vault before the earlier versions are removed.

**Known gap:** swamp core vaults stored fields reached through plain objects,
but not through arrays, records or unions (swamp-club#3038). Fields inside array
items (`projects/projects` `env[].value`) are marked, and stay in clear until
that lands. Global args inside arrays are guarded and redacted already.

### Marking deleted records

After a method of kind `delete`, swamp marks every record of the definition as
deleted, unless the method marked its own with the `lifecycle` option of
`writeResource` (swamp-club#6454). `storeDeleted` does that for the records of
the deleted resource. Its source is `codegen/shared/storeDeleted.ts`, appended
to `_lib/vercel.ts`.

- **Which records.** Every state record that holds the identifier given in the
  resource's `identifyingField`, whatever its name, with the results of lookups
  that found it. If none does and the API deleted something, the one live record
  with that name.
- **No record.** The final state goes under the definition's name, or under the
  identifier when that name holds another resource.
- **When it cannot tell**, it marks nothing, and swamp marks them all. That is
  the case when the records cannot be read, when nothing matches but a live
  record holds no identifier or has the one given in another field (an alias) or
  another case, and when a matching record belongs to another variation of a
  workflow's output (`vary`).
- **Older swamp** (before 20261227.224248.0) ignores the option and marks all.
- **`sync`** does not mark a resource it finds gone.

---

## 9. Authentication

Vercel uses a single authentication method: **Bearer token**.

### Token resolution

```
Authorization: Bearer <token>
```

Token is resolved from:

1. `globalArgs.token` (vault-wireable, sensitive)
2. `VERCEL_TOKEN` environment variable

```typescript
const GlobalArgsSchema = z.object({
  token: z.string().optional().meta({ sensitive: true })
    .describe("Vercel API token (overrides VERCEL_TOKEN env var)"),
  // ...
});
```

A resource property named `token` would be exposed as `resourceToken`, the same
rule as for `slug` (see "Resource properties named like a team scope or auth
arg"); none does today.

---

## 10. Pagination

Vercel uses cursor-based pagination with varying parameter names across
endpoints.

### Common patterns

**`until`/`since` style** (deployments, events):

```
GET /v7/deployments?until=1234567890123&limit=100
```

**`next` cursor style** (newer endpoints):

```
GET /v10/projects?next=cursor_token&limit=20
```

### Pagination detection

The pipeline detects pagination style from query parameters defined in the spec.
The `listAll()` helper supports both styles, determined per-resource at
generation time.

---

## 11. Rate Limiting

Vercel enforces rate limits. The shared lib handles 429 responses with retry
logic identical to Cloudflare:

- Respects `Retry-After` header when present
- Falls back to exponential backoff
- Maximum 3 retries

---

## 12. Generated Output Structure

```
model/vercel/{service}/
├── manifest.yaml
├── deno.json
├── deno.lock
├── README.md
├── LICENSE.txt
└── extensions/
    └── models/
        ├── _lib/
        │   └── vercel.ts
        ├── {resource}.ts
        └── ...
```

### Model export shape

```typescript
export const model = {
  type: "@swamp/vercel/{service}/{resource}",
  version: "2026.08.01.1",
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "...",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: { ... },
    get: { ... },
    lookup: { ... },
    adopt: { ... },
    update: { ... },    // if PATCH/PUT exists
    delete: { ... },    // if DELETE exists
    sync: { ... },
  },
};
```

---

## 13. Differences from Other Providers

| Aspect              | Vercel                           | Cloudflare                   | DigitalOcean            | Hetzner             |
| ------------------- | -------------------------------- | ---------------------------- | ----------------------- | ------------------- |
| Schema format       | OpenAPI 3.0.3 JSON               | OpenAPI 3.0.3 JSON           | OpenAPI 3.0 YAML        | OpenAPI 3.0 JSON    |
| Schema quality      | Many inline schemas, some errors | Good `$ref` usage            | Good `$ref` usage       | Clean               |
| Package layout      | Per-service (~30)                | Per-service (~93)            | Single package          | Single package      |
| Scoping             | Team via query params            | Account/Zone via path prefix | None                    | None                |
| Response envelope   | None (direct)                    | Fixed `result` key           | Resource-name-keyed     | Resource-name-keyed |
| Identifier type     | String (id, uid, name)           | 32-char hex string           | Mixed (int, name, etc.) | Numeric `id`        |
| `{idOrName}` params | Yes (common)                     | No                           | No                      | No                  |
| Versioning          | Per-operation in path            | Single v4 base URL           | v1 base URL             | v2 base URL         |
| Auth                | Bearer token only                | Bearer OR API key+email      | Bearer token            | Bearer token        |
| Pagination          | cursor (until/since/next)        | page + cursor                | Page-based              | Page-based          |
| Rate limiting       | 429 retry                        | 429 retry                    | Not handled             | Not handled         |

## Sandboxes

`@swamp/vercel/sandboxes` is generated by `vercel/sandboxes/`, not by
`parseResources`. Plain generation gives models that look right and do not work:
the calls on one sandbox need `projectId` in the query, a command's output comes
from a separate stream, uploads are tar archives, and most of the API belongs to
a session that ends after minutes.

As with exe.dev, the behaviour is hand-written in `vercel/sandboxes/runtime/`
and copied to `_lib/`; `generator.ts` writes the schemas and method tables
around it.

- **Settings** come from the request bodies of create, fork and update, so a new
  one appears by itself. `OVERRIDES` holds those whose schema is poorer than the
  documentation (`credentials` has no types, `keepLastSnapshots` can be null) or
  that hold secrets. `networkPolicy` is strict: a misspelled key that was
  dropped would leave a sandbox more open than intended.
- **Stored fields** come from the responses. All may be missing or null.
- **`OPERATIONS`** lists every operation the runtime calls. When the spec drops
  or deprecates one, generation reports it and leaves the package as it is.

### Which version of an operation

Several versions of create, fork and snapshot are active at once. The package
uses the newest: create v4, fork v3, snapshot v3. They expire snapshots after 7
days without use, and create and fork keep only the latest, where older versions
let snapshots pile up. `runtime` is left out, since Vercel deprecated it in
favor of `image`.

### Sessions

A sandbox is a name with settings and files; a session is one run of its VM.
Commands and files go to a session. `inSession` reads the sandbox with
`resume=true`, which starts a session if there is none, and repeats the action
when the server says the session has ended (410) or is ending (422
`sandbox_stopping`, `sandbox_snapshotting`). Those refusals come before anything
is done, so repeating is safe.

`exec` extends the session while a command runs, a few minutes at a time. One
extension for the whole time limit would leave the sandbox running, and charged
for, long after a short command.

### Time limits on commands

Vercel's own limit kills the shell but not what the shell started, and Vercel
then reports the end only once those processes close the output. So each command
gets an ID in its environment, which its children inherit, and `exec` kills what
still carries that ID when the time is up. Commands that end in time are left
alone, so a server started with `nohup` goes on.

### Secret settings

Only the fields that hold a secret are marked sensitive. swamp refuses literal
text anywhere in a marked value, and it treats every form of a union as marked
when one of them has a marked field. `source` is therefore one object with a
check across its fields, not a union.

### What only the live service showed

The spec does not say these; the stand-in server now does the same.

- Every POST needs a JSON body, even an empty one. Without it: 415.
- A wrong project gives the same 404 and code as a missing sandbox. Only the
  message differs, and `delete` must not take it for success.
- A stopped sandbox with nothing to start from gives 400 `snapshot_not_found`.

### Lost answers

A 429 is always retried. Lost connections and 5xx answers are retried for GET
only. For other requests the runtime looks for the effect: a sandbox by its
name, which was free before; a snapshot by the session it ended; a deleted item
by its absence. A lost answer to starting a command is reported, since nothing
distinguishes that command from another. Once a command has its ID, its output
and exit code can be read again from any point.

### Left out

Interactive terminals, a command's stdin and the list of past sessions have no
use in a workflow step. Commands left running in the background need no method
of their own: `exec` starts them with `nohup`.
