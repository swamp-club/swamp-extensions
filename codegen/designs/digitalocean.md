# DigitalOcean Provider Design

## 1. Purpose

Clover's DigitalOcean provider reads the DigitalOcean public OpenAPI v2 spec and
generates a set of swamp extension models — one per API resource. Each model is
a self-contained TypeScript file that exports a `model` object with Zod schemas,
CRUD methods, action methods, sub-resource methods, and discovery methods. A
shared `_lib/digitalocean.ts` file provides the HTTP client and response
unwrapping logic.

**Output**: `outputs/digitalocean/` containing:

- `extensions/models/*.ts` — one file per resource (e.g., `droplet.ts`,
  `firewall.ts`)
- `extensions/models/_lib/digitalocean.ts` — shared HTTP helpers
- `manifest.yaml` — extension package manifest

A `.ts` file directly under `extensions/models/` that generation no longer
produces (the spec dropped the resource) is deleted on each run
(`pruneOrphanModels` in `codegen/commands/generate.ts`). Pruning is skipped when
generation reports errors, so a model that failed to generate keeps its last
good file.

**How to run**:

```sh
deno task fetch:digitalocean   # download + dereference the OpenAPI spec
deno task generate:digitalocean # generate models from the local spec
```

The pipeline is orchestrated by `src/commands/generateModels.ts`, which calls
`generateDigitalOceanModels()` from the pipeline, writes all files, runs
`deno fmt`, and reports changes.

---

## 2. Schema Source

The spec is fetched from DigitalOcean's public CDN:

```
https://api-engineering.nyc3.cdn.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml
```

The YAML is saved to a temp file and dereferenced using
`@apidevtools/json-schema-ref-parser`, which resolves all `$ref` pointers into
inline definitions. The result is serialized to `schemas/digitalocean.json`.

### Why circular reference handling matters

After dereferencing, the spec contains two kinds of repeated objects:

1. **Shared $refs** — the same JavaScript object referenced from multiple
   locations (e.g., a `DropletCreate` schema used in both POST and PUT). These
   should be serialized fully each time to preserve all property information.

2. **True circular references** — an object that contains itself as a descendant
   (e.g., recursive schema definitions). These must be cut to avoid infinite
   serialization.

The standard `JSON.stringify` replacer approach (tracking all seen objects in a
flat Set) conflates these two cases — it would replace the second occurrence of
a shared ref with `[Circular]` even though it's not a cycle. Instead,
`serializeWithCycleDetection()` uses **ancestor tracking**: it maintains a Set
of objects on the current serialization path. Only when an object is encountered
that is already an ancestor (a true cycle) is it replaced with `[Circular]`.
Shared refs encountered in sibling branches are serialized normally.

```
serializeWithCycleDetection(root):
  ancestors = Set()
  serialize(value):
    if value in ancestors → "[Circular]"   // true cycle
    ancestors.add(value)
    recurse into children
    ancestors.delete(value)                 // backtrack
```

---

## 3. Resource Discovery

Resource discovery is the process of identifying which OpenAPI paths represent
manageable resources versus actions, sub-resources, or other non-resource
endpoints.

### Path-grouping algorithm

The pipeline iterates over all `/v2/` paths and groups them into **base + ID
endpoint pairs**:

| Base path      | ID path                     | Example |
| -------------- | --------------------------- | ------- |
| `/v2/droplets` | `/v2/droplets/{droplet_id}` | Droplet |
| `/v2/domains`  | `/v2/domains/{domain_name}` | Domain  |

A path is the "ID variant" if its terminal segment is a `{param}`. The base path
is derived by stripping that segment.

### Why both POST + GET are required

A resource must have:

- **POST on base** — without a create operation, there's nothing to codegen (the
  model needs to be able to provision the resource)
- **GET on ID path** — without a read operation, the model can't retrieve
  current state after creation

Resources lacking either are skipped. This ensures every generated model can at
minimum create a resource and read it back.

### Multi-pass discovery

Resources, actions, sub-resource methods, and discovery endpoints are identified
in separate passes:

**Pass 1 — Resource grouping**: Paths are classified as base endpoints, ID
endpoints, action endpoints, sub-resource methods, or discovery endpoints.
Action paths (`/{resource}/{id}/actions`) and discovery paths (`/options`) are
collected into separate maps keyed by their parent base path.

**Pass 2 — Action matching**: After all resources are built, action endpoints
are matched to their parent resource by comparing the action's derived parent
base path against `resource.endpoint`.

**Pass 3 — Sub-resource method matching**: Same pattern — sub-resource method
endpoints are matched to parent resources.

**Pass 4 — Discovery endpoint matching**: Discovery endpoints like
`/v2/kubernetes/options` are matched to resources. Direct match is tried first
(prefix === resource endpoint), then sibling match (resource endpoint starts
with prefix + "/").

### Sub-resource detection heuristic

A path with a `{param}` in the middle (not terminal) qualifies as a sub-resource
method if:

- It has PUT or PATCH (it's an update-style operation)
- It has **no POST** (it's not a collection that accepts new items)
- It has **no child paths with additional `{params}`** (no nested collection
  beneath it)

**Why these conditions**: A path like `/v2/databases/{id}/resize` that accepts
PUT but not POST is an operation on the parent resource, not a standalone
collection. If it had POST or had children like
`/v2/databases/{id}/resize/{resize_id}`, it would be a nested resource
collection and should be treated differently (currently skipped as a sub-asset).

### Exclusion rules

| Rule                                    | Rationale                                                                                             |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `SKIP_TOP_LEVEL: ["add-ons", "gen-ai"]` | Incomplete/beta APIs not ready for codegen                                                            |
| Skip `/v2/registry` paths               | Duplicate of `/v2/registries` (singular vs plural)                                                    |
| Skip paths with >1 `{param}` segment    | Sub-assets not in `CHILD_RESOURCE_ENDPOINTS` are too deeply nested for the current flat model pattern |
| Skip paths with >8 total operations     | Overly complex endpoints that likely represent aggregate APIs                                         |
| Skip `actions` sub-resource paths       | Handled separately via action method generation                                                       |

### Child resource allowlist

Paths with >1 `{param}` segment are normally skipped, but
`CHILD_RESOURCE_ENDPOINTS` allowlists specific nested CRUD collections that
should be generated as standalone models. Each entry specifies:

- **`parentParam`** — the parent path parameter name (e.g., `domain_name`),
  added to `GlobalArgsSchema` as a required string field.
- **`forceSyntheticName`** — when `true`, the factory instance name uses a
  synthetic field (`instance_name` if `name` collides with a create property,
  otherwise `name`). This prevents instance name collisions for child resources
  where the `name` field isn't a unique identifier (e.g., DNS records can have
  multiple records with hostname `www`).

The generated model constructs the API endpoint dynamically at runtime:

```typescript
const endpoint = `/v2/domains/${g.domain_name}/records`;
```

| Collection path                                         | Parent param            | `forceSyntheticName` | Notes                                     |
| ------------------------------------------------------- | ----------------------- | -------------------- | ----------------------------------------- |
| `/v2/databases/{database_cluster_uuid}/dbs`             | `database_cluster_uuid` | —                    | DB name is unique within cluster          |
| `/v2/databases/{database_cluster_uuid}/logsink`         | `database_cluster_uuid` | —                    | Inherently synthetic (no name field)      |
| `/v2/databases/{database_cluster_uuid}/pools`           | `database_cluster_uuid` | —                    | Pool name is unique within cluster        |
| `/v2/databases/{database_cluster_uuid}/replicas`        | `database_cluster_uuid` | —                    | Replica name is unique                    |
| `/v2/databases/{database_cluster_uuid}/schema-registry` | `database_cluster_uuid` | —                    | Inherently synthetic (subject_name field) |
| `/v2/databases/{database_cluster_uuid}/topics`          | `database_cluster_uuid` | —                    | Topic name is unique within cluster       |
| `/v2/databases/{database_cluster_uuid}/users`           | `database_cluster_uuid` | —                    | Username is unique within cluster         |
| `/v2/domains/{domain_name}/records`                     | `domain_name`           | `true`               | DNS hostname is NOT unique                |
| `/v2/functions/namespaces/{namespace_id}/triggers`      | `namespace_id`          | —                    | Trigger name is unique within namespace   |
| `/v2/kubernetes/clusters/{cluster_id}/node_pools`       | `cluster_id`            | —                    | Node pool has name + numeric ID           |
| `/v2/uptime/checks/{check_id}/alerts`                   | `check_id`              | —                    | Alert has name + numeric ID               |
| `/v2/apps/{app_id}/deployments`                         | `app_id`                | —                    | Inherently synthetic; create + get only   |

---

## 4. CRUD Operation Identification

### HTTP method to operation mapping

| HTTP Method | Operation         | Where                                                       |
| ----------- | ----------------- | ----------------------------------------------------------- |
| POST        | Create            | Base path (`/v2/droplets`)                                  |
| GET         | Read              | ID path (`/v2/droplets/{id}`) preferred, base path fallback |
| PATCH       | Update            | ID path                                                     |
| PUT         | Update (fallback) | ID path, only if no PATCH                                   |
| DELETE      | Delete            | ID path                                                     |

### Why PATCH takes precedence over PUT

When both PATCH and PUT exist on the ID endpoint, PATCH is chosen for updates.
PATCH performs partial updates (only send changed fields), while PUT requires
sending the complete resource representation. Partial updates are preferred
because:

- Users typically want to change one or two fields, not restate the entire
  resource
- It avoids accidental field resets when the user omits a field they didn't
  intend to change
- The DigitalOcean API generally supports PATCH where available

### PUT updates keep unset fields

For resources with only a PUT update (firewalls, load balancers, Kubernetes
clusters and node pools, and others), whatever the body leaves out is cleared or
reset to its default. So when any update-body field is unset in globalArgs, the
generated `update` reads the live resource once with `GET` and copies those
fields from it, so an unset field keeps its current value. The `GET` is skipped
when globalArgs set every such field. Stored state is not used: it can be stale,
and sending it would silently revert changes made outside swamp since the last
`get`/`sync`. PATCH updates send only the fields set in globalArgs.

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
not copied. For example, a load balancer's `region` is a slug in the request but
an object in the response, so it is not filled.

A create-required field that is also in the PUT body (see
[Required fields](#required-fields-in-globalargsschema)) is optional in
GlobalArgsSchema, but the PUT must still send it. After the live fill, `update`
throws `update requires global arguments: <names>` before the PUT if globalArgs
and the live resource together left any of them unset. So a load balancer update
without `region` in globalArgs fails before any request is sent, rather than
sending a PUT without it. PATCH updates have no such check.

### Schema flattening for composed schemas

OpenAPI uses `allOf`, `anyOf`, and `oneOf` to compose schemas. The pipeline
flattens these recursively:

**allOf** (conjunction): All branch properties and required fields are merged.
This is straightforward — `allOf` means "all of these apply simultaneously."

**oneOf/anyOf** (disjunction): All branch properties are merged (union of
fields), but required fields use **intersection** — only fields required in
_every_ branch are marked required. This is because the pipeline doesn't know
which branch the user will satisfy, so it can only enforce requirements that are
universal.

**Type precedence** when branches disagree on type: `string` > `number` >
`integer`. The wider type wins to avoid rejecting valid values.

### Create-only property detection

Properties present in the POST request body but absent from the PATCH/PUT body
are flagged as `createOnlyProperties`. These are used to generate appropriate
Zod schemas — create-only props appear in GlobalArgs but not in the update
method's body construction. Example: a Droplet's `image` can be set at creation
but not changed via update.

### Manual overrides

**REQUIRED_FIELDS_OVERRIDES**: The droplet POST body uses `oneOf` with two
branches — one requires `name` (single create) and the other requires `names`
(bulk create). The intersection of required fields across these branches is
empty (neither field is required in both). Since the pipeline skips `names` (via
`SKIP_PROPERTIES` — bulk create doesn't fit the single-resource model pattern),
`name` must be manually forced as required at create.

```typescript
REQUIRED_FIELDS_OVERRIDES: { "/v2/droplets": ["name"] }
SKIP_PROPERTIES: Set(["names"])
```

**Why `names` is skipped**: The single-resource model pattern assumes one
instance per create call. The `names` parameter creates multiple droplets at
once, which doesn't map cleanly to the factory pattern where each instance has a
unique name.

---

## 5. Identifying Field Resolution

Each resource needs an identifying field — the field in the API response that
uniquely identifies the resource (used to construct URLs like
`/v2/droplets/{id}`). The path parameter name (e.g., `droplet_id`) must be
mapped to the actual field in the response object (e.g., `id`).

### Lookup order

`resolveIdentifierField` tries, in order:

1. **Endpoint overrides** (`ENDPOINT_IDENTIFIER_OVERRIDES`): Exact path match.
   Used when the path parameter name is too generic to map correctly (e.g.,
   `/v2/apps/{id}` uses `id` directly, bypassing the param-level map).

2. **Parameter-level map** (`IDENTIFIER_MAP`): Maps path parameter names to
   response field names. Covers the majority of resources, and every case the
   spec names the field only in prose (`byoip_prefix_uuid` → `uuid`,
   `namespace_id` → `namespace`).

3. **Response field match**: the parameter names a field of the GET response,
   either exactly (`access_key`, `view_id`) or ignoring case and underscores
   (`server_ref` → `serverRef`, `session_urn` → `sessionUrn`).

4. **`id`**, when the response has one.

Otherwise the identifier is unresolved.

### Why different resources use different identifier types

DigitalOcean's API is not consistent in how resources are identified:

| Type       | Examples                     | Response field |
| ---------- | ---------------------------- | -------------- |
| Numeric ID | Droplets, Volumes, Firewalls | `id`           |
| Name       | Domains, Tags                | `name`         |
| UUID       | Monitoring alerts            | `uuid`         |
| IP address | Floating IPs, Reserved IPs   | `ip`           |

The `IDENTIFIER_MAP` encodes this knowledge:

```typescript
const IDENTIFIER_MAP: Record<string, string> = {
  // Numeric ID
  droplet_id: "id",
  volume_id: "id",
  firewall_id: "id",
  // ... many more

  // Name-based
  domain_name: "name",
  tag_id: "name", // tags use name despite param being "tag_id"

  // UUID-based
  alert_uuid: "uuid",

  // IP-based
  floating_ip: "ip",
  reserved_ip: "ip",
};
```

### Unresolved identifiers fail generation

`update` and `sync` read the identifier back from stored state, so an identifier
that names no response field makes them request `/v2/.../undefined` — `sync`
then records a live resource as `not_found`. A previous fallback stripped
underscores from the parameter (`access_key` → `accesskey`) and produced exactly
this for seven models (swamp-club#2834).

`assertIdentifierResolvable` now runs per resource during generation. A resource
whose identifier is neither a response field nor `id` is reported as an error:
its previous file is kept, the run exits `2`, and the nightly regeneration
fails. To fix it, add an `IDENTIFIER_MAP` entry naming the field the spec
documents for the parameter, or an `IDENTIFIER_FROM_ARGS` entry if no response
carries it. Resources without a GET-by-id endpoint are exempt: they have no
`get` or `sync` (section 12), and the identifier is only the `delete` argument.

### Identifiers the API never returns

`IDENTIFIER_FROM_ARGS` lists resources whose responses never carry their own ID.
The monitoring sink is one: create returns `202` with no body, and neither the
GET nor the list items include the sink UUID. For these, the identifier is the
path parameter (`sink_uuid`):

- `get` stores its argument under that field when the response lacks it.
- `sync` and `update` carry it over from stored state, since GET omits it.
- After `create`, stored state has no identifier, so `sync` fails with "run get
  with the resource ID first" (see section 12).

### Stable get/delete arguments

`resolveIdArg` names the `get`/`delete` argument after the identifier (`name`,
`ip`, `uuid`, otherwise `id`). Renaming a method argument breaks existing
callers, so `ID_ARG_FIELD_OVERRIDES` keeps `id` for identifiers that resolved to
`uuid` or `ip` after the argument was published (`byoip_prefix_uuid`,
`reserved_ipv6`).

---

## 6. Response Envelope Unwrapping

DigitalOcean wraps API responses in an envelope:
`{ "droplet": { ... }, "links": { ... }, "meta": { ... } }`. The pipeline needs
to unwrap this at two levels.

### Pipeline-level (schema extraction)

During code generation, `extractResponseProperties()` examines the OpenAPI
response schema to find the actual resource properties:

1. Filter out `links` and `meta` keys from the response schema
2. For **list endpoints** (no `{param}` in path): find the array property and
   extract its `items` schema
3. For **single-resource endpoints**: unwrap the first remaining property. If
   it's an object, use its properties. If it's an array, use the first item's
   properties (some single-resource endpoints wrap in arrays).

This distinction matters because list responses like `GET /v2/droplets` have
`{ "droplets": [...] }` while single responses like `GET /v2/droplets/{id}` have
`{ "droplet": { ... } }`.

### Runtime-level (HTTP response handling)

The `_lib/digitalocean.ts` `unwrap()` function handles the response envelope at
runtime:

```typescript
function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  const keys = Object.keys(data).filter((k) => k !== "meta" && k !== "links");
  if (keys.length === 0) return data;
  const value = data[keys[0]];
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>; // single resource
  }
  if (
    Array.isArray(value) && value.length > 0 && typeof value[0] === "object"
  ) {
    return value[0] as Record<string, unknown>; // multi-create: first element
  }
  return data;
}
```

### Create responses with siblings

A few create responses put the resource next to other data the caller needs,
which GET never returns again:

| Resource                  | Response                         |
| ------------------------- | -------------------------------- |
| Action Gateway Session    | `{ session, mcpUrl, tools }`     |
| Action Gateway Connection | `{ connection, authorization }`  |
| Dedicated Inference       | `{ dedicated_inference, token }` |

`unwrap()` would keep only the first key's object and depend on JSON key order.
`resolveCreateEnvelope` detects these responses (more than one top-level key
besides `meta`/`links`, one holding an object with properties), and the
generated `create` calls `createEnveloped(endpoint, body, key, siblings)`. It
returns the resource object with the sibling keys copied on. A sibling never
overwrites a resource field: the session's own `tools` wins over the top-level
`tools`. Siblings are declared in ResourceSchema.

Siblings are a create-time snapshot, not live values, so `update` and `sync` do
not carry them over: the first `sync` replaces them with live state. The
connection's `authorization` (`connect_url`, `verification_code`) is only
meaningful while the connection is pending; it is stored unvaulted until that
first `sync`.

Detection skips `oneOf`/`anyOf` responses, whose keys are alternatives rather
than data that arrives together (droplet's `{ droplet }` or
`{ droplets: [...] }`). The resource key is the first one whose object carries
the resource's identifier, and an identifier at the top level marks the response
as flat (not an envelope), so a nested object field such as
`region: { name, slug }` is never taken for the resource.
`SKIPPED_CREATE_SIBLINGS` drops siblings that carry a secret name-based
sensitivity marking cannot reach: the dedicated inference `token` is an object
whose `value` is the secret, so it is not stored.

### Why two levels

Pipeline-level extraction reads the OpenAPI schema to determine which properties
belong to the resource vs the envelope. But the schema can't predict all
response shapes — some endpoints return slightly different envelopes,
multi-create returns an array, and some responses include unexpected keys. The
runtime `unwrap()` function handles these dynamically by applying simple
heuristics (filter `meta`/`links`, take the first non-envelope key, handle
arrays).

---

## 7. Factory Pattern and Instance Naming

Every model uses a **factory pattern**: a single model definition can manage
multiple instances of the same resource type. Each instance is identified by a
name (the "instance name"), which becomes the key in the data store. This
enables CEL expressions like:

```
data.latest("droplet", "web-1").attributes.id
```

### `resolveNamingField`: preference order

1. **`name`** — if the create body includes a `name` property, use it (most
   resources: Droplet, Firewall, VPC, etc.)
2. **`label`** — fallback for resources that use `label` instead (e.g., Function
   Namespace)
3. **Synthetic `name`** — if neither exists, inject a `name` field into
   GlobalArgs that the user must provide. The resource itself doesn't have a
   user-visible name, but the factory pattern still needs one.

### Why synthetic names exist

Some resources (like Reserved IPs or Floating IPs) don't have a user-provided
name — they're identified only by their IP address. But the factory pattern
requires a string key to store and retrieve instances. A synthetic `name` field
is added to GlobalArgs so the user can provide an arbitrary identifier:

```typescript
// Synthetic name added to GlobalArgs
name: z.string().describe(
  "Instance name for this resource (used as the unique identifier in the factory pattern)",
);
```

### How instance names flow through methods

| Method   | Instance name source                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------- |
| `create` | `globalArgs.{namingField}` or `"current"`                                                                |
| `get`    | For natural names: `result.{namingField}` (from API response). For synthetic: `globalArgs.{namingField}` |
| `update` | `globalArgs.{namingField}` or `"current"` (reads existing data by this key)                              |
| `delete` | `args.{idArg}.toString()` (uses the ID as the instance name for the deletion record)                     |

The distinction between natural and synthetic names in `get` is important: with
a natural name like `name`, the response itself contains the name, so it can be
used even when getting a resource by numeric ID. With a synthetic name, only
globalArgs knows the name the user chose.

### Marking deleted records

After a method of kind `delete`, swamp marks every record of the definition as
deleted, unless the method marked its own with the `lifecycle` option of
`writeResource` (swamp-club#6454). `storeDeleted` does that for the records of
the deleted resource. Its source is `codegen/shared/storeDeleted.ts`, appended
to `_lib/digitalocean.ts`.

- **Which records.** Every state record that holds the identifier given in the
  resource's `identifyingField`, whatever its name. If none does and the API
  deleted something, the one live record with that name.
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

## 8. Idempotent Create (checkExists)

The create method supports an optional `checkExists: true` argument that guards
against creating a duplicate resource. When enabled, the method checks whether a
resource with the same name already exists and throws an error if it does.

### Why this exists

DigitalOcean's API will happily create two droplets with the same name —
resource names are not unique. In automated workflows, retrying a failed create
or running an idempotent pipeline can produce duplicates. `checkExists` prevents
this by failing fast before the API call.

### Two lookup strategies

The strategy depends on how the resource is identified:

**Direct lookup** — resources identified by their naming field, which the API
can look up directly:

```typescript
// Domain, SSH Key, Reserved IP, etc.
const existing = await tryRead("/v2/domains", g.name);
if (existing) throw new Error(`Resource already exists: ${g.name}`);
```

One API call. Only available when the identifying field is the naming field: a
`uuid`-identified resource with a `name` (BYOIP prefix) cannot be read by its
name, so it uses list + filter.

**List + filter** — every other resource with a `name` or `label` field in
create properties:

```typescript
// Droplet, Volume, Database Cluster, Load Balancer, etc.
const existing = await tryFindByField("/v2/droplets", "name", g.name);
if (existing) throw new Error(`Resource already exists with name: ${g.name}`);
```

Paginates through `GET /v2/{resource}?page=N&per_page=200` and filters by field
value. More expensive but works for any resource with a name. Note that
DigitalOcean does not enforce unique names, so this is a best-effort check — if
two resources share a name, it will find the first match.

### Which resources get checkExists

| Condition (non-synthetic name unless stated) | Strategy                         | Examples                                                       |
| -------------------------------------------- | -------------------------------- | -------------------------------------------------------------- |
| Identifying field is the naming field        | Direct lookup (`tryRead`)        | Domain, Tag, Database User                                     |
| Identifying field is anything else           | List + filter (`tryFindByField`) | Droplet, Volume, Database Cluster, Load Balancer, BYOIP Prefix |
| Synthetic name (no natural naming field)     | Not available                    | —                                                              |

### tryFindByField helper

Added to `_lib/digitalocean.ts` to support the list+filter strategy:

```typescript
export async function tryFindByField(
  endpoint: string,
  field: string,
  value: string,
): Promise<Record<string, unknown> | null>;
```

Paginates through all results (200 per page), finds the first item where
`item[field] === value`. Returns `null` if not found. Uses the standard
`meta.total` field from DigitalOcean's paginated responses to determine when to
stop.

### Usage

```bash
# Without checkExists (default) — creates regardless
swamp model method run my-droplet create

# With checkExists — fails if a droplet named "web-1" already exists
swamp model method run my-droplet create '{"checkExists": true}'
```

---

## 9. Action Methods

Actions are operations performed on an existing resource via
`POST /{resource}/{id}/actions` (e.g., reboot a droplet, attach a volume). They
differ from CRUD in that they don't create or modify the resource's core state —
they trigger a one-off operation.

### Discriminator-based discovery

The pipeline discovers available actions from the POST request body schema's
`discriminator.mapping`:

```json
{
  "discriminator": {
    "mapping": {
      "rename": "#/components/schemas/droplet_action_rename",
      "resize": "#/components/schemas/droplet_action_resize",
      "reboot": "#/components/schemas/droplet_action_reboot"
    }
  }
}
```

Each mapping entry points to a component schema that defines the action's
parameters. The `type` field is always the discriminator and is excluded from
the method's arguments (it's hardcoded in the generated body).

### Standard vs NFS nested params pattern

Most action schemas use **flat parameters**: all fields are siblings of `type`:

```json
{ "type": "rename", "name": "new-name" }
```

NFS actions use a **nested `params` pattern**: parameters are grouped under a
`params` key:

```json
{
  "type": "add_share",
  "params": { "name": "share-1", "size": 100 },
  "region": "nyc1"
}
```

The pipeline detects this by checking if the schema has a single `params`
property of type `object` with sub-properties. When detected,
`nestedParams: true` is set, and the generated code constructs the body
differently:

```typescript
// Standard
const body = { type: "rename", ...args };

// NFS nested
const params = { name: args.name, size: args.size };
const body = { type: "add_share", params, region: args.region };
```

**Why NFS uses nested params**: This is simply how DigitalOcean designed the NFS
API — some resource teams chose different request body structures. The pipeline
accommodates both patterns rather than requiring all APIs to conform to one
shape.

### Collision avoidance

If an action type name collides with a CRUD method name (e.g., an action called
`create`), it's prefixed with `action_` → `action_create`.

### Ephemeral action resources

Action results are written to a separate resource spec (`{resource}_action`)
with `lifetime: "ephemeral"` and `garbageCollection: 5` (minutes). This ensures
action results don't accumulate indefinitely — they're temporary records of
operations that were performed.

---

## 10. Sub-resource Methods

Sub-resource methods are update-style operations on a child path of the resource
(e.g., `PUT /v2/databases/{id}/resize`,
`PATCH /v2/databases/{id}/eviction_policy`). Unlike actions, they modify the
parent resource's state.

### Detection heuristic

A path qualifies as a sub-resource method if:

1. It has a `{param}` in the middle (not terminal):
   `/{resource}/{param}/{sub_path}`
2. It has PUT or PATCH
3. It has **no POST** (would indicate a nested collection)
4. It has **no child paths with additional `{params}`** (would indicate a nested
   resource hierarchy)

### Why the re-read pattern

After calling the sub-resource endpoint, the generated code re-reads the parent
resource:

```typescript
await subResourceUpdate(endpoint, args.id, "resize", body, "PUT");
const result = await read(endpoint, args.id); // re-read parent
```

**Why**: Sub-resource update endpoints typically return `202 Accepted` or
`204 No Content` without a response body, or return only partial data. The
parent resource needs to be re-read to get the complete updated state for
storage.

### Collision avoidance

If a sub-resource method name collides with CRUD methods or action methods, it's
prefixed with `sub_`.

---

## 11. Discovery Methods

Discovery endpoints provide metadata about what options are available for a
resource type (e.g., available Kubernetes versions, database engine versions,
region availability).

### `/options` endpoint matching

1. **Direct match**: Remove `/options` from the path to get a prefix. If a
   resource's endpoint equals that prefix, match. Example:
   `/v2/databases/options` → `/v2/databases` → matches `database_cluster`
   resource.

2. **Sibling match**: If no direct match, check if any resource's endpoint
   starts with `prefix + "/"`. Example: `/v2/kubernetes/options` → prefix
   `/v2/kubernetes` → matches resource at `/v2/kubernetes/clusters`.

### Why sibling matching exists

Some DigitalOcean APIs nest resources under a category path:

- Kubernetes clusters live at `/v2/kubernetes/clusters`
- But the options endpoint is at `/v2/kubernetes/options` (sibling, not parent)

Without sibling matching, the Kubernetes cluster resource would miss its
discovery endpoint.

Generated discovery methods are named `list_options` and write results to the
`state` resource with instance name `"options"`.

---

## 12. Sync Method

Every generated model with a GET-by-id endpoint (`handlers.read`) includes a
`sync` method for drift detection; without one, neither `get` nor `sync` is
generated, since both would call an endpoint that does not exist (the Action
Gateway Session has only `DELETE /v2/action-gateway/sessions/{session_urn}`).
Unlike `get` (which requires the resource identifier as an argument), `sync`
reads the identifier from stored state, making it zero-arg and suitable for
automated workflows.

### How sync works

1. Read the instance name from `globalArgs` (same as `update`)
2. Load existing state via `context.dataRepository.getContent()`
3. Extract `existing.${identifyingField} ?? existing.id` (matches the `update`
   pattern — uses the resource's identifying field with `id` as fallback). If it
   is missing, throw "Stored state for <instance> has no <field>; run get with
   the resource ID first" instead of requesting `/undefined`
4. Call `tryRead(endpoint, identifier)` — returns `null` on 404 instead of
   throwing
5. If result: carry over an identifier persisted from arguments (section 5),
   then write refreshed state
6. If null: write a `not_found` marker

### `tryRead()` helper

The `_lib/digitalocean.ts` exports `tryRead()` alongside `read()`. It accepts
the same `queryParams` parameter as `read()` but returns `null` on 404 instead
of throwing:

```typescript
export async function tryRead(
  endpoint,
  id,
  queryParams?,
): Promise<Record<string, unknown> | null> {
  const resp = await request(
    "GET",
    `${endpoint}/${id}`,
    undefined,
    queryParams,
  );
  if (resp.status === 404) {
    await resp.text();
    return null;
  }
  const data = await resp.json();
  return unwrap(data);
}
```

### Not-found marker

When the resource no longer exists, sync writes:

```typescript
{
  id: 12345,           // or name, uuid, ip — matches identifyingField
  status: "not_found",
  syncedAt: "2026-03-08T12:00:00.000Z",
}
```

### Identifier field handling

Sync uses `existing.${identifyingField} ?? existing.id` to extract the
identifier, matching the same pattern as the `update` method. This handles
resources where the identifying field differs from `id` (e.g., domains use
`name`, reserved IPs use `ip`).

---

## 13. Zod Schema Generation

Each generated model contains three Zod schemas serving different purposes.

### GlobalArgsSchema — full fidelity input validation

Used for create/update arguments. Preserves all OpenAPI constraints:

- String enums → `z.enum(["a", "b"])`
- `minLength`/`maxLength` → `z.string().min(n).max(n)`
- `pattern` → `z.string().regex(...)`
- Integer enums → `z.union([z.literal(1), z.literal(2)])`
- `minimum`/`maximum` → `z.number().min(n).max(n)`
- `integer` → `z.number().int()`
- Nested objects with typed properties
- Region fields → hardcoded `z.enum(["nyc1", "sfo1", ...])`

See [Required fields](#required-fields-in-globalargsschema) for which fields are
non-optional; everything else gets `.optional()`.

### Required fields in GlobalArgsSchema

swamp checks the whole GlobalArgsSchema whenever any global argument is set: in
`swamp model create` with any `--global-arg`, and in `swamp workflow
validate`
for steps that name a model type. (Method runs check it with `.partial()`.) So a
field is required only when a method other than `create` reads it from
globalArgs:

- the parent path parameter (`parentParam`, e.g. `domain_name`);
- the synthetic naming field (`name` or `instance_name`), when one is injected;
- a real naming field that the create request requires (e.g. a droplet's
  `name`). `get`, `delete`, `update`, `sync` and actions use it to name the
  instance.

Every other field the create request requires is `.optional()`. The pipeline
records them as `createRequiredProperties`: the POST body's `required` list plus
[`REQUIRED_FIELDS_OVERRIDES`](#required_fields_overrides), limited to properties
the body actually sends. A required field the pipeline drops, such as `names`
(via `SKIP_PROPERTIES`) or a read-only field, could never be set, so it is not
checked. The generated `create` checks these fields first and throws
`create requires global arguments: <names>` (sorted) before any API call,
including the `checkExists` lookup. For example, a domain record needs only
`domain_name` and `instance_name` to be set up for `get` or `sync`; its `type`
is checked when `create` runs.

As a result, `workflow validate` and `swamp model type describe` no longer flag
a missing create-required field; the error appears when `create` runs.

### ResourceSchema — simplified response parsing

Used to parse API responses. **No constraints, `.passthrough()`**:

- All types are bare: `z.string()`, `z.number()`, `z.boolean()`
- No enums, no min/max, no patterns
- All fields except the identifying field and `id` are `.optional()`
- `.passthrough()` on the object to allow unknown fields

### Why the distinction

**Input schemas validate user-provided data** — strict constraints prevent bad
API calls. **Resource schemas parse API responses** — the API may return data
that violates its own creation constraints (e.g., a legacy resource with a name
that doesn't match the current regex pattern, or a size value outside the
documented range). Applying creation-time constraints to response parsing would
cause false rejections.

### InputsSchema

Mirrors GlobalArgsSchema but with all fields `.optional()`. Used for the swamp
inputs mechanism where partial overrides are provided separately from
globalArgs.

### Sensitive fields

A spec field whose name is a whole secret name is emitted with
`.meta({ sensitive: true })`. The name matches when it is exactly one of
`password`, `secret`, `token`, `api_key`, `access_key`, `private_key` or
`registry_credentials`, or ends in `_` plus one of them (`oauth_client_secret`,
`datadog_api_key`). Names that only contain a secret word — `credential_id`,
`oauth_token_url`, `access_tokens`, `public_key` — do not match. The field must
be a plain string or an object with no declared properties (emitted as
`z.record`); enums and structured objects are never marked. The rule is name
based because the DigitalOcean spec carries no `writeOnly` or `format: password`
markers.

The meta is applied wherever a named field is emitted: GlobalArgsSchema,
InputsSchema, ResourceSchema (at every nesting depth), and action and
sub-resource method arguments. It sits directly after the base Zod expression,
before `.describe()`, `.nullable()` and `.optional()`.

The resource's identifying field is never marked in ResourceSchema, whatever its
name: `update` and `sync` read it back from stored state to build API paths, and
a vaulted value there would be a `vault.get(...)` reference. The Spaces key's
public `access_key` ID is its identifier, so it stays unmarked.

What swamp core does with it:

- A sensitive ResourceSchema field is stored in a vault and replaced by a
  `vault.get(...)` reference when resource data is written. A model with such a
  field needs a configured vault to persist state.
- A literal value in a sensitive global argument is rejected when the definition
  is saved; the value must be a `vault.get(...)` expression.

**Known gap:** swamp core finds sensitive fields by walking object shapes only.
A field reached through an array, record or union — most of `app_platform` and
`app_deployment`, such as `spec.services[].log_destinations[].datadog.api_key` —
carries the meta but is not vaulted, redacted or guarded until swamp-club#3038
lands.

### Region enum

Region values are hardcoded rather than extracted from the spec:

```typescript
const DO_REGIONS = [
  "nyc1",
  "sfo1",
  "nyc2",
  "ams2",
  "sgp1",
  "lon1",
  "nyc3",
  "ams3",
  "fra1",
  "tor1",
  "sfo2",
  "blr1",
  "sfo3",
  "syd1",
  "atl1",
];
```

The OpenAPI spec doesn't consistently provide region enums across all resources.
Some resources include them, others use a free-form string. Hardcoding ensures
consistent validation across all resources that accept a region. When
DigitalOcean adds new regions, this list needs manual updating.

---

## 14. Versioning and Change Detection

### CalVer format

Versions use calendar versioning: `YYYY.MM.DD.micro` (e.g., `2026.03.06.5`).

- The date prefix is computed from the current date
- The micro version starts at 1 for new files
- If the date matches the existing version's date, micro is incremented
- If the date is different, micro resets to 1

### Content normalization for comparison

Before comparing, the pipeline:

1. Formats the candidate code with `deno fmt` (ensures whitespace differences
   don't cause false changes)
2. Replaces the version string in both existing and candidate with a placeholder
3. Compares the normalized strings

### Why content-based versioning

Without content normalization, every pipeline run would produce a new version
even if nothing in the spec changed (because the date in the version would
differ). Content-based comparison means:

- Running the pipeline twice on the same day with no spec changes → same version
  (no diff in git)
- Running on a new day with no spec changes → same version (date is normalized
  out)
- Actual spec changes → new version with bumped micro

The manifest version uses the same logic but skips `deno fmt` since YAML output
is deterministic.

---

## 15. Generated Output Structure

```
outputs/digitalocean/
├── manifest.yaml                          # Extension package manifest
└── extensions/
    └── models/
        ├── _lib/
        │   └── digitalocean.ts            # Shared HTTP client + helpers
        ├── droplet.ts                     # One file per resource
        ├── firewall.ts
        ├── database_cluster.ts
        └── ...
```

### Model export shape

Every model file exports `const model = { ... }` with:

```typescript
export const model = {
  type: "@swamp/digitalocean/firewall",   // unique type identifier
  version: "2026.03.06.5",               // CalVer
  globalArguments: GlobalArgsSchema,       // Zod: create+update args
  inputsSchema: InputsSchema,             // Zod: optional overrides
  resources: {
    state: {                              // primary resource state
      description: "Firewall resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,              // minutes
    },
    // Optional: action result resource (if actions exist)
    droplet_action: {
      description: "Droplet action result",
      schema: z.object({}).passthrough(),
      lifetime: "ephemeral",
      garbageCollection: 5,
    },
  },
  methods: {
    create: { ... },                      // always present; accepts checkExists arg on most resources
    get: { ... },                         // always present
    update: { ... },                      // if PATCH/PUT exists
    delete: { ... },                      // if DELETE exists
    sync: { ... },                        // always present
    // Action methods (if POST .../actions exists)
    rename: { ... },
    resize: { ... },
    // Sub-resource methods (if PUT/PATCH .../sub_path exists)
    eviction_policy: { ... },
    // Discovery method (if /options endpoint matched)
    list_options: { ... },
  },
};
```

### Shared lib (`_lib/digitalocean.ts`)

Exports: `create`, `read`, `tryRead`, `tryFindByField`, `update`, `remove`,
`subResourceUpdate`, `discover`

Key behaviors:

- Token resolution: an explicit `token` (passed from a model's `token` global
  argument, wireable with a `vault.get(...)` expression) takes precedence over
  the `DO_API_TOKEN` env var. `getToken(explicitToken?)` resolves it and every
  exported helper accepts a trailing `token?` argument that threads through to
  the request.
- The `token` global arg is emitted with `z.meta({ sensitive: true })` so swamp
  redacts it from run logs, reports, and data storage. It is only ever sent as
  the `Authorization: Bearer` header — never written into a request body.
- Each distinct token is validated exactly once against `GET /v2/account` and
  cached in a `Set` (so the env-var token and any per-model token are each
  validated a single time)
- 404 responses are not thrown as errors (callers handle them)
- All other non-OK responses throw with method, path, status, and body
- Response bodies are unwrapped via the `unwrap()` function (see Section 6)

### Manifest

```yaml
manifestVersion: 1
name: "@swamp/digitalocean"
version: "2026.03.06.9"
description: "DigitalOcean infrastructure models"
labels:
  - digitalocean
  - cloud
  - infrastructure
releaseNotes: |
  - Updated: droplet, firewall, ...
models:
  - droplet.ts
  - firewall.ts
  - ...
```

---

## 16. Configuration Tables

### IDENTIFIER_MAP

Maps OpenAPI path parameter names to the field name in the API response that
holds the resource's unique identifier.

| Path param                                                                                                                                                                                                                                                                                              | Response field | Resources                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------------- |
| `droplet_id`, `volume_id`, `firewall_id`, `vpc_id`, `certificate_id`, `load_balancer_id`, `cdn_id`, `project_id`, `database_cluster_uuid`, `app_id`, `snapshot_id`, `image_id`, `kubernetes_cluster_id`, `space_id`, `alert_id`, `check_id`, `custom_image_id`, `node_pool_id`, `registry_id`, `key_id` | `id`           | Most resources                  |
| `domain_name`, `registry_name`, `tag_id`                                                                                                                                                                                                                                                                | `name`         | Domain, Container Registry, Tag |
| `alert_uuid`, `workspace_uuid`                                                                                                                                                                                                                                                                          | `uuid`         | Monitoring alerts               |
| `floating_ip`, `reserved_ip`                                                                                                                                                                                                                                                                            | `ip`           | Floating IP, Reserved IP        |

### ENDPOINT_IDENTIFIER_OVERRIDES

Path-level overrides that take precedence over IDENTIFIER_MAP.

| Path            | Field | Reason                                          |
| --------------- | ----- | ----------------------------------------------- |
| `/v2/apps/{id}` | `id`  | Param name is just `id`, needs explicit mapping |

### NAME_OVERRIDES

Maps auto-generated display names to preferred human-readable names.

| Auto-generated   | Override                | Reason                                       |
| ---------------- | ----------------------- | -------------------------------------------- |
| App              | App Platform            | More descriptive                             |
| Registry         | Container Registry      | Disambiguate from other registries           |
| Image            | Custom Image            | Disambiguate from marketplace images         |
| Database         | Database Cluster        | Clarify it's the cluster, not individual DBs |
| Monitoring Alert | Monitoring Alert Policy | More precise                                 |
| Account Key      | SSH Key                 | The endpoint name is misleading              |
| Certificate      | SSL Certificate         | More specific                                |

### REQUIRED_FIELDS_OVERRIDES

Forces specific fields to be required at create when the schema inference can't
determine it. Like every create-required field, they are checked by `create` and
are required in GlobalArgsSchema only under the rule in
[Required fields](#required-fields-in-globalargsschema) (droplet `name` is the
naming field, so it stays required).

| Endpoint       | Fields     | Reason                                                               |
| -------------- | ---------- | -------------------------------------------------------------------- |
| `/v2/droplets` | `["name"]` | `oneOf` intersection with `names` branch produces empty required set |

### SKIP_PROPERTIES

Properties excluded from create/update request bodies.

| Property | Reason                                                             |
| -------- | ------------------------------------------------------------------ |
| `names`  | Bulk-create parameter; doesn't fit single-resource factory pattern |

### SKIP_TOP_LEVEL

Top-level path segments excluded from resource discovery.

| Segment   | Reason              |
| --------- | ------------------- |
| `add-ons` | Incomplete/beta API |
| `gen-ai`  | Incomplete/beta API |
