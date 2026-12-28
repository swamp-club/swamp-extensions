# Cloudflare Provider Design

## 1. Purpose

Clover's Cloudflare provider reads the Cloudflare public OpenAPI 3.0 spec and
generates a set of swamp extension models — one per API resource. Each model is
a self-contained TypeScript file that exports a `model` object with Zod schemas
and CRUD methods. A shared `_lib/cloudflare.ts` file provides the HTTP client,
authentication, response envelope unwrapping, pagination helpers, and rate-limit
retry logic.

Compared to the DigitalOcean and Hetzner providers (which produce a single
package), the Cloudflare provider uses **per-service packaging** like AWS and
GCP due to the breadth of the API surface (~243 codegen-eligible CRUD resources
across ~93 services). Compared to the AWS provider (which uses the unified
CloudControl API), Cloudflare uses direct REST calls against
`api.cloudflare.com/client/v4/`.

**Output**: `outputs/cloudflare/{service}/` — one directory per Cloudflare
service, containing:

- `extensions/models/*.ts` — one file per resource (e.g., `dns_records.ts`,
  `tunnels.ts`)
- `extensions/models/_lib/cloudflare.ts` — shared HTTP helpers
- `manifest.yaml` — extension package manifest

**How to run**:

```sh
deno task fetch-schema:cloudflare   # download the OpenAPI spec
deno task generate:cloudflare       # generate models from the local spec
```

The pipeline is orchestrated by `src/commands/generateModels.ts`, which calls
`generateCloudflareModels()` from the pipeline, writes all files per service,
runs `deno fmt`, and reports changes.

---

## 2. Schema Source

The spec is fetched from Cloudflare's public `api-schemas` GitHub repository:

```
https://raw.githubusercontent.com/cloudflare/api-schemas/refs/heads/main/openapi.json
```

The spec is saved directly to `schemas/cloudflare.json` without YAML-to-JSON
conversion (it's already JSON). The same spec is the single source of truth for
Cloudflare's Terraform provider (v5+), Go SDK, Python SDK, and API docs.

### Spec characteristics

| Metric                    | Value  |
| ------------------------- | ------ |
| OpenAPI version           | 3.0.3  |
| Total paths               | 1,910  |
| Total operations          | ~3,019 |
| Total component schemas   | 5,937  |
| CRUD-qualifying resources | ~265   |
| Well-typed POST bodies    | 231    |
| Empty/missing POST bodies | 22     |
| Multipart upload POSTs    | ~8     |
| Unique tags               | 489    |

### $ref dereferencing

The Cloudflare spec uses `$ref` pointers extensively — 2,813 of 5,937 schemas
(47%) contain at least one `$ref`. There are 226 directly self-referencing
schemas (circular references). This requires **cycle-safe dereferencing** like
the DigitalOcean pipeline.

The spec is dereferenced using `@apidevtools/json-schema-ref-parser` with the
same ancestor-tracking cycle detection used by DigitalOcean:

```
serializeWithCycleDetection(root):
  ancestors = Set()
  serialize(value):
    if value in ancestors → "[Circular]"   // true cycle
    ancestors.add(value)
    recurse into children
    ancestors.delete(value)                 // backtrack
```

The `"[Circular]"` marker stands for the ancestor's schema, so the pipeline
normalizes it as an untyped object (`z.record(z.string(), z.unknown())`), not as
a string: workers observability filter groups nest themselves and pipelines
`struct` fields contain fields, and a string there rejected every valid nested
payload. A spec that is circular in memory (one built by hand or by a test)
stops the same way: `normalizeProperty` tracks the schemas on its current path
and turns the first repeat into an untyped object instead of overflowing the
stack (swamp-club#4428). Only ancestors count, so a schema shared by sibling
properties is normalized in full each time.

### Schema composition complexity

| Pattern         | Count |
| --------------- | ----- |
| `allOf`         | 1,272 |
| `oneOf`         | 91    |
| `anyOf`         | 30    |
| `discriminator` | 23    |

The `allOf` usage is heavy but follows a consistent pattern: response schemas
compose a base envelope (`api-response-common`) with a `result` property via
`allOf`. The `oneOf`/`anyOf` count is low and mostly appears in request body
schemas for polymorphic resources (e.g., DNS records have different schemas per
record type).

### Resources with empty POST bodies

22 CRUD-qualifying resources have empty or missing JSON request body schemas.
These fall into three categories:

1. **Multipart uploads** (8): Images, Pages deployments, file uploads — use
   `multipart/form-data` instead of JSON. These are skipped from codegen.
2. **Non-JSON content** (2): SCIM endpoints (`application/scim+json`), URL-
   encoded forms. Skipped.
3. **Truly empty** (12): Rulesets, Stream, Realtime Kit, worker versions — the
   spec declares POST but provides no request schema at all. These are skipped
   unless an override provides the schema.

The 231 well-typed resources with actual JSON request schemas are the codegen
target.

### Cloudflare-specific OpenAPI extensions

| Extension                 | Coverage  | Use                                       |
| ------------------------- | --------- | ----------------------------------------- |
| `x-cfPlanAvailability`    | 1,332 ops | Plan tier requirements (free/pro/biz/ent) |
| `x-cfPermissionsRequired` | 674 ops   | Required API token permissions            |
| `x-cfDeprecation`         | Some      | Deprecation notices                       |
| `x-sensitive`             | ~3,000    | Marks sensitive fields (see §9)           |
| `x-api-token-group`       | Some      | Token permission grouping                 |

The `x-cfPlanAvailability` data could be surfaced in model descriptions but is
not needed for functional codegen. `x-sensitive` marks fields sensitive; see
"Sensitive resource fields" in §9.

---

## 3. Scoping Model

Cloudflare resources are scoped to one of three levels, determined by the path
prefix:

| Scope   | Path prefix                  | Path count | Examples                       |
| ------- | ---------------------------- | ---------- | ------------------------------ |
| Account | `/accounts/{account_id}/...` | 1,254      | Workers, R2, Zero Trust, D1    |
| Zone    | `/zones/{zone_id}/...`       | 318        | DNS, WAF, Cache, Page Rules    |
| User    | `/user/...`                  | 29         | API Tokens, User Profile       |
| Other   | Various                      | 309        | Radar (read-only), Orgs, Certs |

### Dual-scoped resources

19 services exist at **both** account and zone scope. Analysis shows three
patterns:

**Pattern A — Same API, different scope** (10 services): The account and zone
versions share identical sub-paths and request/response schemas (e.g.,
`rulesets`, `logpush/jobs`, `custom_pages`). Only the scope prefix differs.

**Pattern B — Mostly account, few zone paths** (6 services): The bulk of the API
is account-scoped with a small zone-scoped subset (e.g., `workers` has 58
account paths but only 2 zone paths for routes; `devices` has 36 account paths
but 1 zone path).

**Pattern C — Different resources at each scope** (3 services): Account and zone
versions expose different sub-resources (e.g., `secondary_dns` has ACLs/
peers/TSIGs at account scope but incoming/outgoing config at zone scope).

### How dual-scoped resources are handled

Following the Cloudflare Terraform provider's pattern, dual-scoped resources use
a **single model with mutually exclusive scope parameters**:

```typescript
const GlobalArgsSchema = z.object({
  account_id: z.string().optional().describe("Cloudflare account ID"),
  zone_id: z.string().optional().describe("Cloudflare zone ID"),
  // ... resource-specific fields
});
```

The mutual exclusion constraint ("exactly one of account_id or zone_id") is
enforced at **method execution time**, not on the schema. The swamp runtime
calls `.partial()` on the `globalArguments` schema when it validates global
arguments for a method run — Zod disallows `.partial()` on refined schemas, so a
`.refine()` on `GlobalArgsSchema` would break every method at runtime.

Each generated method validates the scope parameters before constructing the
URL:

```typescript
if ((g.account_id == null) === (g.zone_id == null)) {
  throw new Error("Exactly one of account_id or zone_id must be provided");
}
const scopePrefix = g.account_id
  ? `/accounts/${g.account_id}`
  : `/zones/${g.zone_id}`;
const url = `${scopePrefix}/${resourcePath}`;
```

For Pattern B, the zone-scoped paths are often different enough to warrant
separate models (e.g., `worker_routes` is a distinct resource from
`worker_scripts`).

For Pattern C, the different sub-resources at each scope become separate models
(e.g., `secondary_dns_peers` is account-only, `secondary_dns_incoming` is
zone-only).

### Mixed path parameter names

The spec uses both `{account_id}` and `{account_identifier}` for the same
concept (similarly `{zone_id}` and `{zone_identifier}`). The pipeline normalizes
these to `account_id` and `zone_id` respectively during path parsing.

### User-scoped and other resources

User-scoped resources (`/user/...`) and the "other" bucket (Radar, orgs, certs,
IPs) are excluded from initial generation. User-scoped resources don't fit the
account/zone model, and the "other" resources are mostly read-only analytics or
legacy endpoints.

---

## 4. Resource Discovery

### Service grouping

Resources are grouped into per-service packages. The grouping strategy differs
between account-scoped and zone-scoped paths:

**Account-scoped paths** have clean two-level nesting, so the service is the
second path segment after stripping the scope prefix:

```
/accounts/{id}/workers/scripts → service: "workers", resource: "scripts"
/accounts/{id}/d1/database     → service: "d1", resource: "database"
/accounts/{id}/r2/buckets      → service: "r2", resource: "buckets"
```

**Zone-scoped paths** are typically flat — the resource IS the second segment:

```
/zones/{id}/dns_records        → service: ???, resource: "dns_records"
/zones/{id}/firewall/rules     → service: "firewall", resource: "rules"
/zones/{id}/waiting_rooms      → service: ???, resource: "waiting_rooms"
```

For zone-scoped paths without a natural two-level nesting, the `SERVICE_MAP`
provides the grouping. This is a manual mapping table (see Section 15) that
assigns flat zone-scoped resources to logical service packages:

```
dns_records   → service: "dns"
dns_firewall  → service: "dns"
dns_settings  → service: "dns"
waiting_rooms → service: "waiting-rooms"
pagerules     → service: "page-rules"
```

### Why SERVICE_MAP is needed for zone-scoped resources

Account-scoped paths naturally group by their second segment because Cloudflare
organizes account-level APIs hierarchically (e.g., `/accounts/{id}/workers/`
contains scripts, routes, KV, etc.). Zone-scoped APIs predate this convention
and use flat paths. The SERVICE_MAP bridges this inconsistency.

### Path-grouping algorithm

The pipeline iterates over all paths and groups them into **base + ID endpoint
pairs**, similar to DigitalOcean:

| Base path                    | ID path                                    |
| ---------------------------- | ------------------------------------------ |
| `/accounts/{id}/d1/database` | `/accounts/{id}/d1/database/{database_id}` |
| `/zones/{id}/dns_records`    | `/zones/{id}/dns_records/{dns_record_id}`  |

A path is the "ID variant" if its terminal segment is a `{param}`. The base path
is derived by stripping that segment.

### Why both POST + GET are required

A resource must have:

- **POST on base** — without a create operation, there's nothing to codegen
- **GET on ID path** — without a read operation, the model can't retrieve
  current state after creation

Resources lacking either are skipped. This ensures every generated model can at
minimum create a resource and read it back.

### Per-service package size distribution

With ~93 services containing CRUD resources, the distribution is:

| Service size  | Count | Examples                             |
| ------------- | ----- | ------------------------------------ |
| 1 resource    | 45    | d1, cfd_tunnel, dns_records, storage |
| 2-3 resources | 29    | r2, queues, vectorize, waiting_rooms |
| 4+ resources  | 19    | access (19), magic (19), workers (8) |

### Why per-service is still correct despite many single-resource packages

The alternative — grouping by product area — would produce fewer, larger
packages but requires a product-area mapping table that:

1. Is subjective (where does "API Gateway" belong — security or developer?)
2. Needs ongoing maintenance as Cloudflare launches new products
3. Creates coupling between unrelated resources (a DNS update shouldn't bump the
   version of a security package)

Per-service packaging matches the AWS/GCP pattern in this repo and gives each
service independent versioning. Single-resource packages have minimal overhead
(one `deno.json` + `manifest.yaml`), and CI already handles this scale for AWS
(~249 packages) and GCP (~260 packages).

### Exclusion rules

| Rule                                         | Rationale                                                 |
| -------------------------------------------- | --------------------------------------------------------- |
| Skip `/radar/` paths                         | Read-only analytics, not CRUD resources                   |
| Skip `/user/` paths                          | User-scoped, doesn't fit account/zone model               |
| Skip `/organizations/` paths                 | Legacy org management                                     |
| Skip `/internal/` paths                      | Internal-only endpoints                                   |
| Skip paths with >2 `{param}` segments        | Deeply nested sub-resources don't fit flat model pattern  |
| Skip resources with empty POST body schemas  | Can't generate meaningful input validation (22 resources) |
| Skip multipart/non-JSON POST resources       | File uploads need different handling (8 resources)        |
| Skip `/memberships`, `/ips`, `/certificates` | Not infrastructure CRUD resources                         |

---

## 5. CRUD Operation Identification

### HTTP method to operation mapping

| HTTP Method | Operation         | Where                                         |
| ----------- | ----------------- | --------------------------------------------- |
| POST        | Create            | Base path                                     |
| GET         | Read              | ID path (single resource)                     |
| PATCH       | Update            | ID path (preferred)                           |
| PUT         | Update (fallback) | ID path, only if no PATCH                     |
| DELETE      | Delete            | ID path                                       |
| GET         | List              | Base path, or base path + `/list` (see below) |

### `/list` sub-endpoint detection

A small number of Cloudflare APIs route their list operation through a `/list`
sub-endpoint instead of GET on the base path. When the base path has no GET
method but `basePath + "/list"` exists with a GET, the pipeline uses the `/list`
endpoint for listing and detects pagination from its query parameters. The
resource's `listEndpointSuffix` field stores the suffix (`"/list"` or `""`), and
the generated `lookup` method appends it to the base endpoint before calling
`listAll()`.

As of the current spec, only `rum/site_info` uses this pattern.

### Why PATCH takes precedence over PUT

When both PATCH and PUT exist on the ID endpoint (53 resources), PATCH is chosen
for updates. PATCH performs partial updates (only send changed fields), while
PUT requires sending the complete resource representation. This matches the
DigitalOcean precedent.

In the Cloudflare spec:

- 158 resources have PATCH only
- 246 resources have PUT only
- 53 resources have both

When only PUT is available, the pipeline uses PUT. The `updateMethod` field in
the resource metadata tracks which method to use.

### Schema flattening

The pipeline handles `allOf`, `oneOf`, and `anyOf` following the same rules as
DigitalOcean:

**allOf** (conjunction): All branch properties and required fields are merged.

**allOf** branches that both define the same object property merge that
property's fields too (DNS CNAME `settings` is the shared
`ipv4_only`/`ipv6_only` object plus `flatten_cname`); any other repeated
property keeps the later definition.

An `allOf` whose only member is a `oneOf`/`anyOf` is that disjunction, so the
disjunction is kept instead of being merged away (containers `durable_objects`
was `allOf[oneOf[{namespace_id}, {class_name, script_name}]]` and used to
generate as a string).

A `oneOf`/`anyOf` inside a multi-member `allOf` is a union inside a conjunction,
so the union is distributed over it (swamp-club#4436): each combination of
branches (one per disjunction member, taken together with that member's own
keywords, such as a `type` beside the `oneOf`) is merged with the other members,
and a combination whose members declare incompatible types is dropped (`integer`
satisfies `number`; a member without a type never conflicts, so a member that
has only `properties` does not rule out a scalar branch). Workers observability
`needle.value` is
`allOf[anyOf[string, number, boolean], {type: string,
maxLength: 1000}]`, so
only the string survives. Then:

- one survivor is the schema;
- several object survivors merge like any object disjunction below (union of
  fields, intersection of required, variants or a mixed-type union where a field
  collides), which keeps the object-with-properties shape the request, response
  and conjoined-property paths read: pipelines `SourceField` is eleven typed
  branches over `{name, required, ...}`;
- scalar or array survivors become a `oneOf`, normalized as a mixed-type union.
  When survivors mix objects and scalars, callers that read only an object's
  properties see none for that schema.

The merge keeps only `properties`, `required`, `type` and `description` from
each member, so a constraint on a plain member (`maxLength: 1000` above) is not
carried into the result. With no disjunction member, more than 64 branch
combinations, a node already being distributed further up (the dereferenced spec
is circular), more than 8 nested distributions, or no survivor, the plain merge
is used as before.

**oneOf/anyOf** (disjunction): All branch properties are merged (union of
fields), but required fields use **intersection** — only fields required in
every branch are marked required. When branches define the same property
differently:

- both are enums of the same type: the enum values are unioned;
- both are objects with properties and their shapes differ: every distinct shape
  is kept as a **variant** (see [oneOf/anyOf handling](#oneofanyof-handling));
- anything else is involved (a scalar, an array, or a branch that is itself a
  mixed `oneOf`/`anyOf`): every distinct type is kept as a **mixed-type union**
  (see [Mixed-type unions](#mixed-type-unions)). When the members come down to
  one (same type, differing only in documentation or a constraint an
  unconstrained member makes moot), that member is the property, whichever
  branch came first: an `["on"]` enum and a plain string give a plain string.

### Create-only property detection

Properties present in the POST request body but absent from the PATCH/PUT body
are flagged as `createOnlyProperties`. These appear in GlobalArgs but are not
sent in update requests. This is important for Cloudflare where many resources
have immutable properties set at creation time (e.g., a Worker's name, a D1
database name).

### Create-required properties

Method runs validate `GlobalArgsSchema` with `.partial()`, but swamp checks the
full schema in two places: `swamp model create` with any `--global-arg`, and
`swamp workflow validate` for steps that name a model type rather than a
definition. A field marked required there therefore blocks a model configured
only with its scope argument for `get`, `lookup` or `sync` — before this rule,
`alerting/policies` with only `account_id` was rejected until callers passed
placeholder `alert_type`, `enabled`, `mechanisms` and `name` values.

So no resource property is required in `GlobalArgsSchema`. The POST body's
required list becomes `createRequiredProperties` (limited to properties the body
actually defines, since the flattened schema's required list is not filtered
against them, and excluding `account_id`/`zone_id`, which are emitted
separately). Unlike GCP, nothing stays required: no non-create method reads a
resource property from globalArgs as required — scope args have their own lines
and the naming field falls back when unset (see "How instance names flow through
methods"). The synthetic `name` stays required.

- **`create`** throws `create requires global arguments: <names>` before any API
  call when one of them is unset.
- **`PUT` update** (full replacement) clears whatever its body leaves out. When
  any update-body field is unset in globalArgs, the update reads the live
  resource once with a `GET` and copies those fields from it, so an unset field
  keeps its current value. The `GET` is skipped when globalArgs set every such
  field. The fill reads the live resource rather than stored state: stored state
  can be stale, and sending it would silently revert changes made outside swamp
  since the last `get`/`sync`. Every create-required field in the update body is
  filled, and the update throws `update requires global arguments: <names>`
  before the `PUT` when one is missing from the live resource too, unless the
  update body's flattened schema (the one its properties come from) carries a
  complete declared `required` list that leaves the field out: dlp entries
  `pattern` is required by create and by the custom branch of the `PUT` body,
  but not by predefined or integration entries, so updating one of those must
  not demand it (swamp-club#4436). An update body that declares no `required` at
  all says nothing about what it needs, so it keeps the create-required guard,
  and so does one whose lists flattening cannot keep in full (properties beside
  a `oneOf` of `required` lists at any depth — the root, a disjunction branch,
  an `allOf` member — a disjunction nested in a distributed branch, or a
  distribution that fell back to the plain merge; swamp-club#4517). A
  create-required value can still be shaped differently from the request body;
  set the field explicitly if Cloudflare rejects it. Which fields are copied is
  decided at generation time by `liveFillFields` in
  `codegen/shared/liveFill.ts`: a field is filled only when the `GET` response
  describes it with the same shape as the request body (same type, with integer
  and number treated alike, recursively for array items and shared object
  properties). A field the response shapes differently, such as a nested object
  where the request takes a slug, or one the response lacks, is never echoed
  back and is sent only when set. A field whose own description marks it
  output-only or read-only is not filled either, and neither is a field named
  like a secret (`secret`, `password`, `token`, `api_key`, `private_key`,
  `credential` and similar), even when it is create-required, nor a field marked
  sensitive (see "Sensitive resource fields" in §9): an API that returns it
  masked would have the mask written over the real value. Such fields, and
  write-only fields that never come back from `GET`, must be set explicitly. A
  `null` live value is not copied.
- **`PATCH` update** sends only the fields set in globalArgs, as before.

---

## 6. Response Envelope Unwrapping

Cloudflare wraps all API responses in a standard envelope:

```json
{
  "success": true,
  "errors": [],
  "messages": [],
  "result": { ... },
  "result_info": {
    "page": 1,
    "per_page": 20,
    "total_pages": 5,
    "count": 20,
    "total_count": 100
  }
}
```

The pipeline unwraps this at two levels.

### Pipeline-level (schema extraction)

Response schemas in the spec consistently use `allOf` to compose the envelope:

```json
{
  "allOf": [
    { "$ref": "#/components/schemas/xxx_api-response-common" },
    {
      "properties": {
        "result": { "$ref": "#/components/schemas/xxx_the_resource" }
      }
    }
  ]
}
```

Verified across representative resources (DNS records, D1, tunnels, R2, queues,
vectorize, waiting rooms): all follow this exact
`allOf[envelope_base, {result:
resource_schema}]` pattern. The pipeline resolves
the `allOf`, identifies the `result` property, and extracts its schema as the
resource's response schema.

### Envelope base schemas

The spec contains ~153 per-service copies of identifier schemas and per-service
copies of the envelope base, all following the same structure:

```json
{
  "properties": {
    "success": { "type": "boolean" },
    "errors": { "$ref": "..." },
    "messages": { "$ref": "..." }
  },
  "required": ["success", "errors", "messages"]
}
```

The pipeline identifies an `allOf` branch as an envelope base by checking for
the presence of `success` in its properties (or in the resolved `$ref`), then
extracts `result` from the remaining branch.

### Runtime-level (HTTP response handling)

The `_lib/cloudflare.ts` `unwrap()` function handles the envelope at runtime:

```typescript
function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  if (
    typeof data === "object" && data !== null && "result" in data &&
    "success" in data
  ) {
    const result = data.result;
    if (result && typeof result === "object" && !Array.isArray(result)) {
      return result as Record<string, unknown>;
    }
  }
  return data;
}
```

### Why Cloudflare's envelope is simpler than DigitalOcean's

DigitalOcean uses a **resource-name-keyed envelope** (`{ "droplet": {...} }`)
where the key varies per resource, requiring heuristic unwrapping. Cloudflare
uses a **fixed `result` key** for all resources, making unwrapping
deterministic. The pipeline and runtime can always look for `.result` without
guessing the key name.

### Error handling

The runtime checks `success === false` and extracts error details from the
`errors` array:

```typescript
function assertSuccess(data: Record<string, unknown>): void {
  if (data.success === false) {
    const errors = data.errors as Array<{ code: number; message: string }>;
    const msg = errors?.map((e) => `${e.code}: ${e.message}`).join("; ");
    throw new Error(`Cloudflare API error: ${msg}`);
  }
}
```

---

## 7. Identifying Field Resolution

### Uniform identifier type

Unlike DigitalOcean (which uses int `id`, string `name`, `uuid`, and `ip` across
different resources) or Hetzner (which uses numeric `id` everywhere), Cloudflare
uses **32-character hex string IDs** for nearly all resources. The per-service
identifier schemas confirm this:

```json
{
  "description": "Identifier.",
  "example": "023e105f4ecef8ad9ca31a8372d0c353",
  "maxLength": 32,
  "type": "string"
}
```

153 identifier schemas exist in the spec, all following this pattern. The
generated `get` and `delete` methods accept `z.string()`.

### Mixed path parameter names

Despite the uniform identifier type, the spec uses 262 unique path parameter
names. The IDENTIFIER_MAP resolves these to the response field name, which is
almost always `id`:

```typescript
const IDENTIFIER_MAP: Record<string, string> = {
  id: "id",
  identifier: "id",
  rule_id: "id",
  certificate_id: "id",
  policy_id: "id",
  tunnel_id: "id",
  dns_record_id: "id",
  group_id: "id",
  app_id: "id",
  // ... most map to "id"

  // Name-based exceptions
  bucket_name: "name",
  script_name: "name",
  index_name: "name",
  dispatch_namespace: "name",
  snippet_name: "name",
};
```

### Fallback strategy

For unmapped parameter names, the pipeline defaults to `"id"`. This is safe
because Cloudflare is highly consistent — the vast majority of resources use
`id` as the response field name. This is simpler than DigitalOcean's
underscore-stripping fallback.

### Path parameter schemas lack inline type info

The spec defines path parameter types via `$ref` to component schemas rather
than inline `type` declarations. The pipeline must resolve these refs to
determine the parameter type. In practice, all resolve to `type: "string"`.

---

## 8. Factory Pattern and Instance Naming

Every model uses a **factory pattern** identical to the Hetzner and DigitalOcean
providers. Each instance is identified by a name, enabling CEL expressions like:

```
data.latest("dns_records", "www-a-record").attributes.id
```

### `resolveNamingField`: preference order

1. **`name`** — if the create body includes a `name` property
2. **`label`** — fallback
3. **`description`** — Cloudflare sometimes uses `description` as the primary
   user-visible identifier (e.g., some access policies)
4. **Synthetic `name`** — if none exist, inject a `name` field into GlobalArgs

### How instance names flow through methods

| Method   | Instance name source                                                     |
| -------- | ------------------------------------------------------------------------ |
| `create` | `globalArgs.{namingField}` or `"current"`                                |
| `get`    | Natural: `result.{namingField}`. Synthetic: `globalArgs`                 |
| `lookup` | `globalArgs.{namingField}` or `result.{identifyingField}` or `"current"` |
| `adopt`  | `result.{namingField}` or `globalArgs.{namingField}` or `args.id`        |
| `update` | `globalArgs.{namingField}` or `args.identifier` or `"current"`           |
| `sync`   | `globalArgs.{namingField}` or `args.identifier` or `"current"`           |
| `delete` | `args.id.toString()`                                                     |

### Factory-aware CRUD

The `update` and `sync` methods accept an optional `identifier` argument that
targets a specific resource by instance name. This enables in-place management
of resources discovered via `lookup` or `adopt`, which write per-resource data
artifacts keyed by name.

Without `identifier`, the methods fall back to `globalArgs.{namingField}` then
`"current"` — fully backward compatible with single-instance usage.

**Resolution order**: `globalArgs.{namingField}` > `args.identifier` >
`"current"`

`globalArgs` takes precedence so that explicit model configuration always wins.
The `identifier` argument is the escape hatch for targeting a specific artifact
without changing globalArgs.

**Example: lookup → update → sync lifecycle**

```bash
# Discover existing DNS records via lookup
swamp model method run my-dns lookup
# → writes artifacts: "www.example.com", "api.example.com", "mail.example.com"

# Update a specific record by identifier
swamp model method run my-dns update --input identifier="api.example.com"
# → reads the "api.example.com" artifact, sends PATCH to Cloudflare

# Sync a specific record by identifier
swamp model method run my-dns sync --input identifier="mail.example.com"
# → reads the "mail.example.com" artifact, fetches current state from Cloudflare
```

### Marking deleted records

After a method of kind `delete`, swamp marks every record of the definition as
deleted, unless the method marked its own with the `lifecycle` option of
`writeResource` (swamp-club#6454). `storeDeleted` does that for the records of
the deleted resource. Its source is `codegen/shared/storeDeleted.ts`, appended
to `_lib/cloudflare.ts`.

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

Cloudflare supports four authentication methods. The shared lib supports the two
most common.

### Per-operation security patterns

Almost all operations (3,003 of 3,019) declare per-operation security overrides.
The dominant patterns:

| Pattern                                       | Count |
| --------------------------------------------- | ----- |
| API token OR (API key + email) — either works | 1,085 |
| API token preferred, key+email fallback       | 950   |
| API token only                                | 359   |
| API key + email only                          | 310   |

### API Token (recommended)

Bearer token authentication via the `Authorization` header:

```
Authorization: Bearer <token>
```

Token is read from the `CLOUDFLARE_API_TOKEN` environment variable.

### API Key + Email (legacy)

Two-header authentication:

```
X-Auth-Key: <api_key>
X-Auth-Email: <email>
```

Read from `CLOUDFLARE_API_KEY` and `CLOUDFLARE_EMAIL` environment variables.

### Auth priority

The shared lib checks for `CLOUDFLARE_API_TOKEN` first. If not set, it falls
back to `CLOUDFLARE_API_KEY` + `CLOUDFLARE_EMAIL`. If neither is set, it throws
a descriptive error. This covers 2,394 of 3,003 operations (the ones that accept
either auth method). The 359 token-only operations naturally work. The 310
key-only operations are mostly legacy.

### Token validation

On first use, the token is validated against `GET /user/tokens/verify` (for API
tokens) or `GET /user` (for API key). Each distinct credential (an environment
variable or a per-model global argument) is validated exactly once and cached in
a `Set` keyed by the resolved credential, so multiple models using different
vault-sourced credentials each validate once.

Account-owned API tokens (created under Manage Account → API Tokens) always fail
`GET /user/tokens/verify` with 401 and error code `1000`; Cloudflare verifies
them at `GET /accounts/{account_id}/tokens/verify` instead. When the user
endpoint returns that response, the shared lib reads the account ID from the
request path: an account-scoped path (`/accounts/{account_id}/...`) is verified
at the account endpoint, and any other path (for example `/zones/{zone_id}/...`)
skips the up-front check, so the request itself reports any auth error. Any
other verify failure is reported as an invalid token. A token whose up-front
check was skipped is not marked validated: later non-account requests go ahead
without re-checking, and the next account-scoped request still verifies it.

### Vault-wireable credential arguments

In addition to the environment variables, each generated model exposes optional,
sensitive global arguments that can be wired with a `vault.get(...)` expression:

- `apiToken` — overrides `CLOUDFLARE_API_TOKEN`.
- `apiKey` + `email` — override `CLOUDFLARE_API_KEY` + `CLOUDFLARE_EMAIL` for
  the legacy path.

Resolution precedence is per-credential: an explicit argument takes precedence
over the matching environment variable, and a token is preferred over the
key+email pair. The arguments are emitted with `z.meta({ sensitive: true })`, so
Swamp core redacts them from run logs, reports, and stored data. (They are not
redacted from `swamp model get` output, but on the recommended `vault.get(...)`
path the stored value is the expression, not the secret.)

**Collision guard.** `apiToken` is injected unless a resource property already
owns that name. The legacy `apiKey` + `email` pair is injected only when _both_
names are free — several Cloudflare resources (e.g. `access/users`,
`members/members`, `email/addresses`) already define an `email` property, so
injecting `apiKey` without a paired `email` would leave the key+email path
half-wired. Those models therefore fall back to the `CLOUDFLARE_API_KEY` +
`CLOUDFLARE_EMAIL` environment variables for the legacy path; `apiToken` is
unaffected. The injected field set is mirrored into `pipeline.ts`'s
`newFieldNames` so upgrade diffing stays accurate.

### Sensitive resource fields

Resource properties that hold secrets are emitted with
`.meta({ sensitive: true })` too, at any depth: in `GlobalArgsSchema`,
`InputsSchema` and `ResourceSchema`, inside objects, array items, object
variants and mixed-type union members (swamp-club#4437, #4425). A property is
sensitive when:

- **The spec marks it.** `x-sensitive: true` or `format: password`, on the
  property, beside a `$ref` or `allOf` around it, or on an `allOf` member. This
  is the main source: logpush `destination_conf`, AI Gateway `headers`,
  data-security webhook `headers[].value`, `psk`, `key_jwk` (an object, marked
  whole). `markedSensitive` reads it; normalization carries it as
  `CloudflareProperty.sensitive`.
- **Its name says so.** A free string (not an enum) whose name, without `_` or
  `-` and in lower case, ends in `secret`, `password`, `passphrase`, `token`,
  `privatekey`, `apikey`, `accesskey` or `credential(s)` (`markSecretFields`):
  `client_secret`, `secretAccessKey`, `r2_secret`. A name that only contains one
  (`token_id`, `token_url`, `public_key`) does not match. A union with a
  free-string member under such a name is marked as a whole.

`writeOnly` alone does **not** mark a field. Both issues asked for it, but this
spec sets it on about 1,700 fields that are only not returned, not secret
(Workers migration `from`, `to`, `new_tag`, `renamed_classes`, `payment_nonce`),
and every marking breaks definitions that hold the field as a literal.

`NOT_SECRET_FIELDS` clears the name rule's marking on fields it gets wrong, by
`<service>/<modelSlug>`: leaked-credential-checks `password` (a ruleset
expression), addressing prefixes `ownership_validation_token` (published to
prove ownership), RUM `site_token` (the public beacon token). A spec marking
still wins. Generation fails when an entry's service is in the spec but the
model or field is not (`staleNotSecretFields`), so drift cannot leave a stale
entry.

A sensitive top-level global argument's description ends with the same
`vault.get(...)` hint as `apiToken`. Sensitive fields are never `lookup`
filters, so a no-match error cannot print them. On a `PUT` update a field that
is itself sensitive is never filled from the live resource; an object that only
contains one (devices integration `config`) is still filled whole when left
unset, as before, since omitting it would clear it. Set such an object in full,
with its secrets as `vault.get(...)` expressions, to keep a masked value from
being sent back. A create-required sensitive field the `PUT` body requires must
be set: the update fails with `update requires global arguments` when it is not.

**Behaviour change for existing users.** swamp refuses a literal value in a
sensitive global argument when it saves a definition, so a definition that holds
one fails on its next save until the value moves to a vault. A sensitive stored
value is written to a vault, so writing state needs one. Data versions written
before a field became sensitive keep the value in clear until removed. Each
affected model records its sensitive set in a `// Sensitive fields:` comment,
one JSON-quoted path per line. When a regeneration changes that set, the new
upgrade entry (`sensitiveUpgradeNote`) names the fields newly marked and those
no longer marked, and states the consequences for the newly marked ones. The
package README gets a "Sensitive values" section. For a `PUT` model, both also
name the sensitive top-level fields an update leaves out when unset
(`updateNotFilledFields`): they are never copied from the live resource and not
required, so a Cloudflare API that resets an omitted field would clear them.
They also name the sensitive fields an update now requires
(`updateNowRequiredFields`: create-required, so once they are no longer filled
an update fails unless they are set, as for logpush `destination_conf`) and the
objects an update still fills whole although a secret is inside
(`updateFilledWithSecretFields`, e.g. identity providers `config`). The vault
sentence appears only when a newly marked stored path is one swamp core vaults
today. Upgrade descriptions are written with `JSON.stringify`, so a field name
with a quote or backslash still produces valid code.

**Known gap:** swamp core vaults stored fields reached through plain objects,
but not through arrays, records or unions (swamp-club#3038). Fields there carry
the meta but are stored in clear; the README lists them.

---

## 10. Lists: Items and Pagination

`lookup` searches a resource's list operation, so a list that is read wrongly
reports existing resources as missing (swamp-club #6312). `detectList()` derives
from the spec where a list holds its items, how it is paged, and which fields
its items have. Only what differs from the defaults is passed to `listAll()`, as
its `options` argument.

### Where the items are

| Response body             | Example        | `itemsPath`             |
| ------------------------- | -------------- | ----------------------- |
| `{ result: [...] }`       | most lists     | default                 |
| `{ result: { x: [...] }}` | r2 `buckets`   | `["result", "buckets"]` |
| `{ x: [...] }`            | cni `items`    | `["items"]`             |
| `[...]`                   | cloudforce-one | `[]`                    |

The nested key is the only array in `result`, or the only one beside the
envelope fields. With none or several candidates the default is kept.

At run time a plain `result` array is always accepted, in case the API and the
spec disagree. A null `result`, or null in place of the items, is an empty list.
Anything else throws: a list that cannot be read must not look like an empty
one, least of all to `allowMissing`.

### Paging styles

| Style    | Chosen when                                         | Advances by                            |
| -------- | --------------------------------------------------- | -------------------------------------- |
| `page`   | `page` parameter, unless a cursor is the better fit | `page` + 1                             |
| `cursor` | `cursor` or `page_token` parameter                  | the next token from the response       |
| `offset` | `offset` and `limit` parameters                     | `offset` = items read so far           |
| `none`   | otherwise                                           | nothing: one request, no paging params |

- An operation with both `page` and a cursor uses `page` when the response
  documents `total_pages`, or documents no next token. DNS records are the case
  that matters: they return a cursor only after an empty `cursor` is sent, so
  following it from a plain request stops after the first page.
- The next token is `result_info.cursor`, `result_info.next_cursor`,
  `result_info.next_page_token` or a top-level `next`, whichever the response
  documents (`nextPath`).
- A `page` list ends at `total_pages`; without it, once `total_count` items are
  read; without either, at a page shorter than requested. An `offset` list uses
  the last two. Many lists document no `total_pages`, so its absence does not
  mean there is one page.
- After a full page with no totals, whether another page follows is a guess. A
  400, 404, 416 or 422 to that request ends the list; after a page the response
  announced it is an error, like every other failure.
- Every style also ends at an empty page, or at one identical to the page before
  it, which is what an endpoint that ignores the parameters returns.

### Page size

100 items are requested, or the documented maximum when that is lower (pages
projects: 10), through whichever parameter the operation documents: `per_page`,
`perPage`, `page_size`, `pageSize` or `limit`. An operation with none gets none.

### Lists that are still read to one page

`urlscanner/scan` takes a `next_cursor` but documents no token in its response,
and `moq/relays` pages by creation time. A miss there does not prove absence.

### Helper

```typescript
export async function listAll(
  endpoint: string,
  style: "page" | "cursor" | "offset" | "none",
  queryParams?: Record<string, string>,
  auth?: AuthOverrides,
  options?: {
    itemsPath?: string[]; // default ["result"]
    pageSize?: { param: string; size: number } | null; // default per_page=100
    cursorParam?: string; // default "cursor"
    nextPath?: string[]; // default ["result_info", "cursor"]
  },
): Promise<Record<string, unknown>[]>;
```

---

## 11. Rate Limiting

Cloudflare enforces rate limits (typically 1,200 requests per 5 minutes for most
API endpoints). The shared lib handles 429 responses with retry logic:

```typescript
async function requestWithRetry(
  method: string,
  path: string,
  body?: unknown,
  options?: { maxRetries?: number },
): Promise<Response> {
  const maxRetries = options?.maxRetries ?? 3;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const resp = await request(method, path, body);
    if (resp.status === 429) {
      const retryAfter = resp.headers.get("Retry-After");
      const delay = retryAfter
        ? parseInt(retryAfter) * 1000
        : 1000 * (attempt + 1);
      await new Promise((r) => setTimeout(r, delay));
      continue;
    }
    return resp;
  }
  throw new Error(
    `Rate limited after ${maxRetries} retries: ${method} ${path}`,
  );
}
```

The `Retry-After` header is respected when present. Without it, exponential
backoff is used. The retry loop follows the same pattern as Hetzner's
`resource_in_use` retry (bounded attempts, no sleep on final failure).

---

## 12. Sync Method

Every generated model includes a `sync` method for drift detection, following
the same pattern as Hetzner and DigitalOcean.

### How sync works

1. Read the instance name from `globalArgs`
2. Load existing state via `context.dataRepository.getContent()`
3. Extract `existing.id` (32-char hex string for most Cloudflare resources)
4. Call `tryRead(endpoint, existing.id)` — returns `null` on 404
5. If result: write refreshed state
6. If null: write a `not_found` marker

### Not-found marker

```typescript
{
  id: "023e105f4ecef8ad9ca31a8372d0c353",
  status: "not_found",
  syncedAt: "2026-05-22T12:00:00.000Z",
}
```

---

## 13. Lookup and Adopt Methods

Every generated model includes `lookup` and `adopt` methods for importing
existing Cloudflare resources into swamp state. Together they cover the two
primary discovery paths: by attributes (lookup) and by ID (adopt).

### Lookup — find by field values

Lookup lists all resources via `listAll()` using the resource's detected
pagination style, then filters client-side by matching set GlobalArgs values
against each record. It requires exactly one match and writes the result to
state.

1. Build a filter list from set GlobalArgs fields — **scalar types only**
   (string, number, integer, boolean). Objects, arrays, scope parameters
   (`account_id`, `zone_id`), injected auth fields (`apiToken`, `apiKey`,
   `email`), and synthetic name fields are excluded, and so is a field that
   `LOOKUP_FIELD_MAP` maps to null (see below).
2. Require at least one filter (error if none set).
3. Call `listAll(endpoint, paginationStyle, undefined, auth, listOptions)`, with
   the options only where the list needs them (Section 10). When the resource
   has a `listEndpointSuffix` (e.g. `"/list"`), the endpoint passed to `listAll`
   is `baseEndpoint + suffix` — see Section 5.
4. Filter results: for each item, every filter `[key, value]` must match
   `String(item[key]) === value`. Fields the list renames or leaves out are
   matched by `matchListed()` instead (see below).
5. Require exactly 1 match — error on 0 or >1, with the applied filters in the
   error message for debuggability. With `allowMissing: true`, 0 matches is
   recorded instead of thrown (see below); >1 always throws.
6. Write the matched record to state using the naming field, then write a
   `lookupResult` record with `found: true`, the applied filters and the
   record's `identifyingField`. `state` stays first in `dataHandles`.

Example flow (DNS records):

```bash
swamp model create @swamp/cloudflare/dns/dns-records my-record
swamp model edit my-record
# Set: zone_id, name="www.example.com", type="A"
swamp model method run my-record lookup
# → lists all DNS records in the zone, finds the A record for www.example.com
```

### Arguments the list does not return as they are

Filters are named after request fields, and a list item can differ from the
request. About 40 resources need more than a plain comparison, and use the
shared `matchListed()`:

- **Renamed fields** are listed in `LOOKUP_FIELD_MAP` in `pipeline.ts`: r2
  `storageClass` is returned as `storage_class`, workers namespaces `name` as
  `namespace_name`. An item without the new name is compared by the argument's
  own. Generation fails when an entry no longer fits the spec.
- **Fields mapped to null** are never filters. An r2 `locationHint` is best
  effort and is ignored when a bucket name is created again, so filtering on it
  would hide buckets that exist.
- **Unlisted fields** are scalar arguments missing from the documented item
  (`primary_location_hint` on d1 databases, `contents` on gateway pacfiles). One
  is compared with the items that do carry it and ignored for the others, and
  every match rests on at least one compared field. When only unlisted fields
  are set and no item has any of them, lookup throws, also with `allowMissing`.

A matched resource can therefore differ from the definition in an unlisted
field. The filters in `lookupResult` and in error messages are only those that
could be compared, under their argument names.

A list whose items have no documented fields is filtered by every argument.

### Recording a miss — `allowMissing` and `lookupResult`

A failed `lookup` cannot tell its caller whether the record is absent or the
lookup could not run (auth, network or API error), which breaks the natural
create-or-adopt flow (swamp-club #3582). `lookup` takes an optional
`allowMissing` argument for that flow:

- 0 matches and `allowMissing` unset → throws the no-match error, as before.
- 0 matches and `allowMissing: true` → succeeds and writes only a `lookupResult`
  record with `found: false` and the applied filters. Existing `state` data is
  left untouched, so branch on `lookupResult` and never on whether `state`
  exists.
- More than one match, or any `listAll()` error → throws, whatever
  `allowMissing` says.

`lookupResult` is its own resource spec (`found`, `filters`, optional `id`). A
model's data names share one namespace across specs, so it is written as
`lookup-<name>`, where `<name>` is the naming field global argument, or
`"current"` when it is unset. The name comes from the query, never the result,
so a miss and a later hit for the same query write the same record (state, by
contrast, falls back to the record id on a hit). Every lookup without a naming
field shares `lookup-current`. A `<name>` that itself starts with `lookup-`
could in principle collide with another record's data name.

A workflow step can branch on it. `data.latest()` reads the value written
earlier in the same run, and a step whose `guard` is true is skipped:

```yaml
steps:
  - name: find-record
    task:
      type: model_method
      modelIdOrName: www-record
      methodName: lookup
      inputs:
        allowMissing: true
  - name: create-record
    guard: ${{ data.latest("www-record", "lookup-www.example.com").attributes.found }}
    task:
      type: model_method
      modelIdOrName: www-record
      methodName: create
    dependsOn:
      - step: find-record
        condition:
          type: succeeded
```

### Adopt — import by ID

Adopt fetches a single resource by its Cloudflare ID and writes it to state. No
validation against GlobalArgs — it trusts the caller knows which resource they
want. This is the entry point when the ID is already known (from a dashboard,
API call, or another workflow).

1. Accept `id` as a method argument.
2. Call `read(endpoint, id, auth)`.
3. Write the result to state, deriving the instance name from the result's
   naming field (not GlobalArgs, since the caller may not have set it).

### Why two methods

- **Lookup** answers "I know what the resource looks like (name, type, etc.) —
  find it for me."
- **Adopt** answers "I know which resource I want by ID — import it."

After either method writes to state, `update`, `sync`, and `delete` work
normally — the state contains the resource's ID.

### Instance naming differences

| Method | Instance name preference                                  |
| ------ | --------------------------------------------------------- |
| lookup | `globalArgs.{namingField}` (user set the filters)         |
| adopt  | `result.{namingField}` (user may not have set globalArgs) |

---

## 14. Zod Schema Generation

Each generated model contains three Zod schemas, following the same pattern as
Hetzner and DigitalOcean.

### GlobalArgsSchema — full fidelity input validation

Preserves OpenAPI constraints:

- String enums → `z.enum(["a", "b"])`
- `minLength`/`maxLength` → `z.string().min(n).max(n)`
- `pattern` → `z.string().regex(...)`
- `minimum`/`maximum` → `z.number().min(n).max(n)`
- `integer` → `z.number().int()`
- Nested objects with typed properties

Additionally includes scope parameters for dual-scoped resources:

```typescript
// Account-only resource
account_id: z.string().describe("Cloudflare account ID"),

// Zone-only resource
zone_id: z.string().describe("Cloudflare zone ID"),

// Dual-scoped resource (both optional, runtime check enforces exactly one)
account_id: z.string().optional().describe("Cloudflare account ID"),
zone_id: z.string().optional().describe("Cloudflare zone ID"),
```

### ResourceSchema — simplified response parsing

No constraints, `.passthrough()`. All fields except `id` are `.optional()`.

### InputsSchema

Mirrors GlobalArgsSchema with all fields `.optional()`.

### oneOf/anyOf handling

Cloudflare uses `anyOf` for some request bodies (e.g., DNS record creation
accepts different schemas per record type). The pipeline follows DigitalOcean's
approach: merge all branch properties, use required-field intersection.

A property that the branches define as objects of different shapes keeps every
shape as a variant (`CloudflareProperty.variants`). DNS record `data` is the
motivating case: one shape per data-carrying record type (CAA, SRV, NAPTR, …),
with conflicting field types (`flags` is a number for CAA and a string for
NAPTR). Keeping only the first branch's shape silently stripped every other
record type's fields (swamp-club#4419). Variants come from both entry points
into the disjunction merge: request bodies and property-level `oneOf`/`anyOf`
(slurper `source.secret` is S3 keys in one branch and GCS credentials in
another), at any depth.

Shapes are compared structurally — `$ref`/`allOf` resolved, documentation keys
(`description`, `example`, `x-*`) ignored — so branches that differ only in docs
produce one variant. Once a property has more than one variant, a variant's
description also lists the later branches that share its shape (HTTPS and SVCB);
descriptions of branches that collapsed into a single shape before any second
shape appeared are not carried over, so the generated text can omit one of them.
Docs only — the schema is unaffected.

Generated code:

- **GlobalArgsSchema / InputsSchema**: `z.union([z.strictObject(...), ...])`.
  Variants must be strict: zod tries union members in order, and a lenient
  all-optional member would accept another variant's payload and strip it to
  `{}`. A consequence is that an unknown key inside such a property is now a
  validation error rather than silently dropped.
- **ResourceSchema**: `z.union([z.looseObject(...), ...])`. It parses API
  responses, so a field the API adds must neither fail the parse nor be stripped
  from stored state.
- Objects nested inside a variant (at any depth, including array items) share
  its strictness or looseness: a lenient nested object would let the first
  variant strip a later variant's nested fields.
- Variants that render to the same expression are emitted once; a single
  remaining variant is a plain `z.object`, as before.

The variant chosen is not tied to the body's discriminator (`type`), so an SRV
record with CAA-shaped `data` passes client-side and Cloudflare rejects it. A
discriminated union would need GlobalArgsSchema itself to be a union, which
conflicts with the `.partial()` method-run path.

For the 23 schemas with explicit `discriminator` mappings, the pipeline still
flattens the top-level variants into one GlobalArgsSchema.

### Mixed-type unions

A property can take values of more than one type: page-rules action `value` is
an on/off string, a TTL integer or a `forwarding_url` object depending on the
action; cloudforce-one search `value` is a string, a number, a boolean or an
array of them; dns `ttl` is a number of seconds or `1` for automatic. Keeping
only the first type rejected every other one client-side (swamp-club#4426). Such
a property is a `CloudflareProperty` with `type: "union"` whose `variants` are
its members. Unions come from both entry points: a disjunction collision
(above), and a property-level `oneOf`/`anyOf`. A property-level disjunction
whose branches come down to one scalar member is that member, so a `oneOf` of
single-value enums is one enum of all the values (browser-rendering crawl
`formats` used to accept only `html`). A property-level disjunction of objects
only still merges into one object, as before; with other types present, its
object branches merge into one object member of the union. A disjunction that
contains itself (a "string or array of itself" expression) is expanded once; the
nested reference takes its first typed branch.

Members are canonical, in first-seen order:

- `null` branches and branches with no type are dropped. A `oneOf[X, null]` is
  still just `X`; nullability is not modelled.
- Enum members of one scalar type merge into one enum, values in first-seen
  order, so the result does not depend on which branch came first.
- An unconstrained scalar (no enum, pattern, length or range) absorbs the other
  members of its type, and an unconstrained number absorbs integers.
- Other members are deduplicated by shape, and members that generate the same
  code (dns `content`: an IPv4 or an IPv6 string, `format` is not generated)
  collapse to one. A union of one member is a plain property.
- Object variants of a member are lifted into the union, so the generated code
  is one flat `z.union`.

Generated code:

- **GlobalArgsSchema / InputsSchema**: `z.union([...])` with object members as
  `z.strictObject`, for the same reason as object variants.
- **ResourceSchema**: `z.union([...])` with `z.looseObject` members.
- **lookup** filters on a union of scalars (dns `ttl`); a union with an object
  or array member is not filterable.
- **PUT live fill** of a field that contains a union, at any depth, requires
  every alternative the response allows to fit some alternative of the request:
  member order does not matter, integer and number match, and objects compare
  only the properties both sides declare, as `sameShape` does. `liveFillFields`
  alone compares types only (every union has the type `union`, and a union never
  equals a plain type), so a fitting field is passed to it with the response's
  shape: a request `string | integer` with a `string` response is filled.

Arrays whose item shapes differ across branches are unions of arrays (Access app
`destinations`), so one array cannot mix items of two shapes. A branch that is a
bare object (no properties) is a `z.record` member, which accepts any object, so
a misspelt key in a union that also has strict object members is not caught
client-side (page-rules `value`). The union is not tied to a sibling
discriminator either: a TTL is accepted for any page-rule action and Cloudflare
rejects the mismatch.

---

## 15. Versioning and Change Detection

The Cloudflare pipeline uses the same shared CalVer versioning system as all
other providers (see `src/pipeline/version.ts`).

### CalVer format

`YYYY.MM.DD.micro` (e.g., `2026.05.22.1`).

- The date prefix is computed from the current date
- The micro version starts at 1 for new files
- If the date matches the existing version's date, micro is incremented
- If the date is different, micro resets to 1

### Content normalization

Before comparing, the pipeline formats the candidate with `deno fmt`, replaces
version strings with a placeholder, and compares normalized content. This
ensures idempotent regeneration.

The manifest is also bumped when only the README, the license or the shared
`_lib/cloudflare.ts` changed. Model versions stay as they are then.

---

## 16. Generated Output Structure

```
outputs/cloudflare/{service}/
├── manifest.yaml                          # Extension package manifest
├── deno.json                              # Deno configuration
├── deno.lock                              # Dependency lock file
└── extensions/
    └── models/
        ├── _lib/
        │   └── cloudflare.ts              # Shared HTTP client + helpers
        ├── dns_records.ts                 # One file per resource
        ├── dns_firewall.ts
        └── ...
```

### Model export shape

Every model file exports `const model = { ... }` with:

```typescript
export const model = {
  type: "@swamp/cloudflare/dns/dns_records",  // unique type identifier
  version: "2026.05.22.1",                   // CalVer
  globalArguments: GlobalArgsSchema,          // includes zone_id or account_id
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "DNS Record resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: { ... },                          // always present
    get: { ... },                             // always present
    lookup: { ... },                          // always present — find by field values
    adopt: { ... },                           // always present — import by ID
    update: { ... },                          // if PATCH/PUT exists
    delete: { ... },                          // if DELETE exists
    sync: { ... },                            // always present
  },
};
```

### Shared lib (`_lib/cloudflare.ts`)

Exports: `create`, `read`, `tryRead`, `tryFindByField`, `update`, `remove`,
`listAll`, `matchListed`

Key behaviors:

- Auth: `CLOUDFLARE_API_TOKEN` (bearer) or `CLOUDFLARE_API_KEY` +
  `CLOUDFLARE_EMAIL` (legacy)
- Base URL: `https://api.cloudflare.com/client/v4`
- Response envelope unwrapping via `unwrap()` — extracts `.result`
- Error checking via `assertSuccess()` — checks `.success` field
- Rate-limit retry with `Retry-After` header support
- 404 responses return `null` from `tryRead()` instead of throwing
- All other non-OK responses throw with method, path, status, and body
- Page, cursor and offset pagination in `listAll()` (Section 10)
- URL construction with scope prefix (`/accounts/{id}` or `/zones/{id}`)

### Manifest

```yaml
manifestVersion: 1
name: "@swamp/cloudflare/dns"
version: "2026.05.22.1"
description: "Cloudflare DNS infrastructure models"
repository: "https://github.com/systeminit/swamp-extensions"
labels:
  - cloudflare
  - dns
  - cloud
  - infrastructure
releaseNotes: |
  - Initial generation
models:
  - dns_records.ts
  - dns_firewall.ts
```

---

## 17. Configuration Tables

### SERVICE_MAP

Maps path segments to normalized service names for per-service packaging.
Account-scoped paths with two-level nesting use their second segment directly
and don't need entries here. This table is primarily for zone-scoped flat paths
and path segments that need normalization.

| Path segment             | Service name       | Scope | Reason                            |
| ------------------------ | ------------------ | ----- | --------------------------------- |
| `dns_records`            | `dns`              | Zone  | Group zone DNS resources          |
| `dns_firewall`           | `dns`              | Acct  | Group with DNS records            |
| `dns_settings`           | `dns`              | Both  | Group with DNS records            |
| `dnssec`                 | `dns`              | Zone  | Group with DNS records            |
| `cfd_tunnel`             | `tunnel`           | Acct  | Normalize legacy prefix           |
| `warp_connector`         | `tunnel`           | Acct  | Group with tunnels                |
| `tunnels`                | `tunnel`           | Other | Group legacy tunnel path          |
| `storage`                | `workers-kv`       | Acct  | KV namespace lives under /storage |
| `rulesets`               | `rulesets`         | Both  | Dual-scoped, same API             |
| `load_balancers`         | `load-balancing`   | Both  | Normalize to product name         |
| `healthchecks`           | `load-balancing`   | Zone  | Group with load balancers         |
| `waiting_rooms`          | `waiting-rooms`    | Zone  | Normalize underscore to hyphen    |
| `pagerules`              | `page-rules`       | Zone  | Normalize to readable name        |
| `firewall`               | `firewall`         | Both  | Zone has more paths than account  |
| `logpush`                | `logpush`          | Both  | Dual-scoped, same API             |
| `custom_pages`           | `custom-pages`     | Both  | Dual-scoped, same API             |
| `ssl`                    | `ssl`              | Zone  | SSL certificates and settings     |
| `custom_certificates`    | `ssl`              | Zone  | Group with SSL                    |
| `keyless_certificates`   | `ssl`              | Zone  | Group with SSL                    |
| `origin_tls_client_auth` | `ssl`              | Zone  | Group with SSL                    |
| `client_certificates`    | `ssl`              | Zone  | Group with SSL                    |
| `custom_hostnames`       | `custom-hostnames` | Zone  | Standalone zone resource          |
| `spectrum`               | `spectrum`         | Zone  | Spectrum apps                     |
| `email`                  | `email`            | Both  | Dual-scoped                       |
| `email-security`         | `email-security`   | Acct  | Separate from email routing       |
| `cache`                  | `cache`            | Zone  | Cache settings and purge          |
| `settings`               | `zone-settings`    | Zone  | Zone-level settings               |
| `snippets`               | `snippets`         | Zone  | Cloudflare Snippets               |
| `filters`                | `firewall`         | Zone  | Legacy firewall filters           |
| `rate_limits`            | `firewall`         | Zone  | Legacy rate limiting rules        |
| `access`                 | `access`           | Both  | Dual-scoped, large service        |

### IDENTIFIER_MAP

Maps OpenAPI path parameter names to the field name in the API response:

| Path param                                                       | Response field | Resources       |
| ---------------------------------------------------------------- | -------------- | --------------- |
| `id`, `identifier`, `rule_id`, `certificate_id`, `policy_id`,    | `id`           | Most resources  |
| `tunnel_id`, `dns_record_id`, `group_id`, `app_id`, `member_id`, | `id`           |                 |
| `job_id`, `entry_id`, `event_id`, `lock_downs_id`, `filter_id`   | `id`           |                 |
| `bucket_name`, `script_name`, `index_name`, `dispatch_namespace` | `name`         | Name-identified |
| `snippet_name`, `asset_name`                                     | `name`         |                 |

### SCOPE_PARAMETER_ALIASES

Normalizes scope parameter name variants:

| Spec parameter       | Normalized to |
| -------------------- | ------------- |
| `account_identifier` | `account_id`  |
| `zone_identifier`    | `zone_id`     |

### SKIP_TOP_LEVEL

Path prefixes excluded from resource discovery:

| Prefix           | Reason                                      |
| ---------------- | ------------------------------------------- |
| `/radar`         | Read-only analytics, not CRUD resources     |
| `/internal`      | Internal-only endpoints                     |
| `/user`          | User-scoped, doesn't fit account/zone model |
| `/organizations` | Legacy organization management              |
| `/memberships`   | User membership management                  |
| `/ips`           | Read-only Cloudflare IP list                |
| `/certificates`  | Origin CA certificates (special auth)       |
| `/live`          | Health check endpoint                       |

### SKIP_RESOURCES

Specific resource paths excluded from codegen:

| Resource path                                    | Reason                           |
| ------------------------------------------------ | -------------------------------- |
| `/accounts/{id}/ai/run/*`                        | AI inference endpoints, not CRUD |
| `/accounts/{id}/ai/finetunes`                    | Incomplete schema                |
| `/accounts/{id}/stream`                          | Empty POST body                  |
| `/accounts/{id}/rulesets`                        | Empty POST body                  |
| `/zones/{id}/rulesets`                           | Empty POST body                  |
| `/accounts/{id}/realtime/kit/*`                  | Empty POST bodies throughout     |
| `/accounts/{id}/workers/scripts/{name}/versions` | Empty POST body                  |

---

## 18. Differences from Other Providers

| Aspect                  | Cloudflare                              | DigitalOcean                  | Hetzner               | AWS / GCP                      |
| ----------------------- | --------------------------------------- | ----------------------------- | --------------------- | ------------------------------ |
| Schema format           | OpenAPI 3.0 JSON                        | OpenAPI 3.0 YAML              | OpenAPI 3.0 JSON      | CF schemas / Discovery Docs    |
| `$ref` resolution       | Pre-dereferenced (cycle-safe)           | Pre-dereferenced (cycle-safe) | Inline during parsing | Pre-dereferenced               |
| Package layout          | Per-service (~93)                       | Single package                | Single package        | Per-service (~250+)            |
| Resource scoping        | Account / Zone (dual-scope supported)   | None (flat)                   | None (flat)           | Region / project-based         |
| Response envelope       | Fixed `result` key                      | Resource-name-keyed           | Resource-name-keyed   | Varies                         |
| Identifier type         | 32-char hex string (uniform)            | Mixed (int, name, uuid, ip)   | Always numeric `id`   | Varies                         |
| Update method           | PATCH preferred, PUT fallback           | PATCH preferred, PUT fallback | Always PUT            | Varies                         |
| Pagination              | Page, cursor and offset                 | Page-based                    | Page-based            | Token-based / page-based       |
| Auth                    | Bearer token or API key + email         | Bearer token                  | Bearer token          | IAM / OAuth2                   |
| Rate limiting           | 429 retry with Retry-After              | Not handled                   | Not handled           | Not handled                    |
| Manual overrides needed | Moderate (SERVICE_MAP, IDENTIFIER_MAP)  | High (5 override tables)      | None                  | Some                           |
| Zone-scoped grouping    | SERVICE_MAP (manual)                    | N/A                           | N/A                   | N/A                            |
| Dual-scoped resources   | Single model, mutually exclusive params | N/A                           | N/A                   | N/A                            |
| Empty POST bodies       | 22 skipped                              | None                          | None                  | ~201 skipped (no read handler) |

---

## 19. Standalone Models

Some Cloudflare APIs are not covered by the OpenAPI spec and cannot be
auto-generated. The pipeline supports **standalone models** — hand-written
TypeScript source files that live in `codegen/cloudflare/standalone/` and are
copied into the `model/cloudflare/` output during generation.

### How it works

The `STANDALONE_MODELS` array in `pipeline.ts` declares each standalone model:

```typescript
const STANDALONE_MODELS: StandaloneModelConfig[] = [
  {
    service: "analytics",        // creates model/cloudflare/analytics/
    models: [{ outputPath, sourcePath }],
    libFiles: [{ outputPath, sourcePath }],
    readmePath: "...",           // optional hand-written README
    description: "...",
    labels: [...],
  },
];
```

During `generateCloudflareModels()`, after processing OpenAPI-derived services,
the pipeline processes each standalone config:

1. Reads the source files named by `sourcePath` (normally under
   `codegen/cloudflare/standalone/<service>/`)
2. Substitutes `VERSION_PLACEHOLDER` with the computed CalVer version
3. Writes the model to `model/cloudflare/<service>/extensions/models/`
4. Writes lib files to `extensions/models/_lib/`
5. Generates manifest, LICENSE, and deno.json, and writes the README: the file
   at `readmePath` when set, otherwise the generated CRUD README template

Set `readmePath` for any standalone model whose methods are not
create/get/update/delete. The CRUD template lists those methods, so it would
describe a model that does not exist. Only the first `libFiles` entry is written
to the output, so a standalone service has exactly one lib file.

The standalone model files appear in `generatedFileNames`, so they survive the
orphan-removal step that deletes stale `.ts` files from service directories.

### Source directory structure

```
codegen/cloudflare/standalone/<service>/
├── deno.json              # Local config (lint rule exclusions, import map)
├── <model>.ts             # Model source (uses VERSION_PLACEHOLDER)
├── <model>_test.ts        # Tests (run from this directory)
└── _lib/
    └── <helper>.ts        # Shared helpers (e.g., graphql.ts)
```

The directory structure mirrors the output layout so that import paths (e.g.,
`./_lib/graphql.ts`) resolve correctly in both the source and output locations.

Several standalone services may share one source directory. `workers-ai/` holds
the Clef and Clairic models and their shared `_lib/workers_ai.ts`. Each
service's config points at its own model file and the same lib file, so the lib
is copied into both outputs and `./_lib/workers_ai.ts` resolves in the source
and in each output:

```
codegen/cloudflare/standalone/workers-ai/
├── deno.json
├── decision.ts            # -> model/cloudflare/clef/   (@swamp/cloudflare/clef/decision)
├── extraction.ts          # -> model/cloudflare/clairic/ (@swamp/cloudflare/clairic/extraction)
├── README.clef.md         # readmePath for clef
├── README.clairic.md      # readmePath for clairic
└── _lib/
    └── workers_ai.ts      # Workers AI transport, copied into both services
```

### When to use standalone models

Use a standalone model when the API:

- Is not in the Cloudflare OpenAPI spec (e.g., GraphQL Analytics)
- Does not follow the CRUD pattern (POST create + GET read)
- Uses a different protocol (GraphQL vs REST)
- Is read-only or query-oriented
- Runs a model rather than managing a resource (e.g., Workers AI `/ai/run`)

### Current standalone models

| Service     | Model                  | API                                                                      |
| ----------- | ---------------------- | ------------------------------------------------------------------------ |
| `analytics` | `graphql_analytics.ts` | GraphQL Analytics (all zone-level adaptive datasets)                     |
| `clef`      | `decision.ts`          | Workers AI `@cf/cloudflare/clef` and `clef-flash` (System One decisions) |
| `clairic`   | `extraction.ts`        | Workers AI `@cf/cloudflare/clairic` (System One extraction, preview)     |

### Adding a new standalone model

1. Create the source directory: `codegen/cloudflare/standalone/<service>/`
2. Write the model source with `VERSION_PLACEHOLDER` for the version
3. Write any lib helpers in `_lib/`
4. Add tests alongside the source
5. Add a `deno.json` with lint/import config
6. Register in `STANDALONE_MODELS` in `pipeline.ts`
7. Write a README and set `readmePath` unless the model has CRUD methods
8. Add the source directory as a target in `verification/checks.yaml` (codegen
   group, like `codegen/cloudflare/standalone/analytics`)
9. Run `deno task generate:cloudflare <service>` and verify output, then run
   `deno install` in the new `model/cloudflare/<service>/` to create its
   lockfile
