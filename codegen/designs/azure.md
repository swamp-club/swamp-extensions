# Azure Provider Design

Status: **pipeline implemented for every ARM namespace.** At
`Azure/azure-rest-api-specs` `947301ac5` (2026-12-17) `deno task
generate:azure`
produces 294 extensions and 3,824 models (2,644 from TypeSpec, 1,180 from
Swagger), stable and preview API versions alike (§15). The generated
`model/azure/` output is committed, with sample verification targets in
`verification/checks.yaml`, and Azure is regenerated nightly
(`regenerate-models.yml`, with the regeneration report in the pull request) and
type-checked nightly (`full-model-check.yml`). Research counts in §13–§14 were
taken at `375dc925d` (2026-12-16). Open questions are in §12.

## 1. Purpose

The Azure provider reads the Azure Resource Manager (ARM) API definitions in
[`Azure/azure-rest-api-specs`](https://github.com/Azure/azure-rest-api-specs)
and generates one swamp extension per ARM provider namespace, with one model per
ARM resource type. Each model calls ARM directly over REST, like the GCP
provider and unlike AWS, which goes through CloudControl.

Users never choose an API version. A model knows every API version its schema
was built from. At run time it asks the target cloud which versions that cloud
serves, then calls the newest version both lists contain (§5).

**Output**: `model/azure/<namespace>/`, one directory per ARM namespace,
containing:

- `extensions/models/*.ts`: one file per resource type
- `extensions/models/_lib/azure.ts`: ARM client, auth, paging, LRO polling and
  API version selection (a copy of `codegen/azure/runtime/azure.ts`)
- `deno.json`, `deno.lock`, `manifest.yaml`, `README.md`, `LICENSE.txt`

**How to run**:

```sh
deno task fetch-schema:azure                    # sparse clone + TypeSpec libraries
deno task generate:azure                        # every namespace
deno task generate:azure compute network        # writes only these namespaces
```

If any TypeSpec project fails to compile, existing models are kept in every
namespace that run (its resources, and so their namespaces, are unknown);
nothing is pruned until a clean run.

A filtered run still reads every TypeSpec project and Swagger folder (about the
same time as a full run): a namespace's types can come from another spec folder,
and generating it from part of its sources would prune the rest.

**Pipeline files** (`codegen/azure/`):

| File                                          | Role                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------- |
| `typespec/extract.ts`                         | Compiles one TypeSpec project, writes its IR as JSON                      |
| `typespec/{package.json,deno.json,deno.lock}` | The pinned TypeSpec compiler and ARM libraries (own Deno project, see §2) |
| `ir.ts`                                       | The IR contract between the extractor and the generator                   |
| `swagger.ts`                                  | Reads dated Swagger folders for history (§3)                              |
| `zodEmitter.ts`                               | IR types → Zod source (§7)                                                |
| `extensionModelGenerator.ts`                  | One IR resource → one model file                                          |
| `runtime/azure.ts`                            | The runtime library shipped as `_lib/azure.ts`                            |
| `libGenerator.ts`                             | Copies the runtime into each extension                                    |
| `pipeline.ts`                                 | `fetchAzureSchema`, `generateAzureModels`                                 |

## 2. Schema Source

### Repository layout

ARM definitions live under `specification/<service>/resource-manager/`:

```
specification/compute/resource-manager/
  Microsoft.Compute/
    Compute/                      # service group
      Compute/                    # TypeSpec project (tspconfig.yaml, main.tsp, *.tsp)
      ComputeDisk/                # TypeSpec project
      common/                     # shared TypeSpec (operation templates, models)
      stable/2015-06-15/*.json    # hand-written Swagger (pre-TypeSpec)
      ...
      stable/2026-04-01/ComputeRP.json   # Swagger emitted from TypeSpec
      preview/...
  Microsoft.ContainerService/     # a second namespace in the same spec folder
```

The `specification/<service>` folder is **not** the unit of generation. One
folder can hold several ARM namespaces, as `compute` holds
`Microsoft.ContainerService`. Group by ARM namespace instead (§4), which is also
the key `az provider list` uses.

### TypeSpec and Swagger

Azure is moving its API definitions from Swagger (OpenAPI 2.0 JSON) to TypeSpec
(`.tsp`). A TypeSpec project declares every version it covers in one `Versions`
enum, and marks schema changes with decorators such as
`@added(Versions.v2025_08_01)` and `@removed(...)`. Its `tspconfig.yaml` runs
`@azure-tools/typespec-autorest`, which writes one Swagger file per version into
`stable/<version>/` or `preview/<version>/`.

Coverage at the pinned commit:

|                                               | Count                                                         |
| --------------------------------------------- | ------------------------------------------------------------- |
| ARM namespaces                                | 270 (19 not `Microsoft.*`, e.g. `PaloAltoNetworks.Cloudngfw`) |
| Namespaces with at least one TypeSpec project | 188                                                           |
| Namespaces with Swagger only                  | 82                                                            |
| ARM TypeSpec projects                         | 380                                                           |

TypeSpec only covers recent versions. Older versions exist only as Swagger:

| Namespace                           | TypeSpec `Versions`         | Stable Swagger versions |
| ----------------------------------- | --------------------------- | ----------------------- |
| Microsoft.Compute (Compute project) | 2024-11-01 → 2026-04-01 (5) | 58, from 2015-06-15     |
| Microsoft.Network                   | 2025-05-01 → 2026-05-01 (6) | 63, from 2015-06-15     |
| Microsoft.Storage                   | 2025-06-01 → 2026-09-01 (5) | 29, from 2015-06-15     |

### What the generator reads

- **TypeSpec projects** are compiled with the TypeSpec compiler and the
  `@azure-tools/typespec-azure-resource-manager` library. Text matching is not
  enough. Services wrap the standard ARM templates in their own: compute's
  `ComputeResourceActionAsync` is built on `ArmResourceActionAsync`, and the ARM
  library's `resolveArmResources` follows each wrapper back to the base
  template. `resolveArmResources(program, { version })` projects to one API
  version, which gives each resource type and operation its version list.
- **Swagger** (`stable/` and `preview/` folders) is read for two things: history
  (which versions have each type, operation and field, §3) for every namespace,
  and the schema itself for resource types TypeSpec doesn't declare (§2a).
  `$ref`s are resolved across files, including into
  `specification/common-types/resource-management/`.

**Why the extractor is its own Deno project.** The TypeSpec compiler loads its
libraries at run time with Node module resolution: a `.tsp` file's
`import "@typespec/http"` is resolved from the spec file's location, and the
library's JavaScript must be the same module instance the compiler uses. Under
codegen's import map the libraries load twice (`duplicate-symbol:
@body`). In
Node-compatible mode (`"nodeModulesDir": "manual"` with a `package.json`) they
load once. Rather than switch all of `codegen/` to that mode,
`codegen/azure/typespec/` is a separate Deno project (pinned to the specs repo's
pnpm catalog versions, installed by `deno install`), excluded by
`codegen/deno.json` and checked by its own `verification/checks.yaml` target.
The pipeline runs `extract.ts` as a subprocess per project (six at a time) and
works on the JSON it writes (`ir.ts`): resource types, operations (verb, path,
long-running, query parameters, body, response, versions) and the type graph
(visibility, `@secret`, added/removed versions, open enums, discriminators).
`fetch-schema:azure` links `<specs>/node_modules` to the extractor's
`node_modules` so spec imports resolve.

Compilation honours the project's `tspconfig.yaml` language features (e.g.
`union-extends`) by passing its parsed config file, but not its linter rule
sets, which are workspace packages of the specs repo.

### Fetch process

`deno task fetch-schema:azure` does a shallow, blobless, sparse clone of the
specs repo into `codegen/schemas/azure/azure-rest-api-specs` (gitignored), or
fetches and resets an existing one to `main`. It checks out only ARM `.tsp`,
`tspconfig.yaml` and `.json` files plus `common-types/`, skipping `examples/`
(most of the repo by file count): about 4,300 `.tsp` and 15,000 JSON files,
under two minutes. The commit is written to `codegen/schemas/azure/COMMIT` and
printed by `generate:azure`.

### Stable and preview

Azure publishes a large part of its API only as preview versions: whole
services, new resource types and new actions. Like Pulumi's Azure Native
provider (which prefers stable versions but covers the whole API surface, and
whose default resource names never mention preview), every version is generated
and **no model name ever includes "preview"**:

- A model's `knownApiVersions`, and each operation's `versions`, list stable and
  preview versions together, from TypeSpec and from both the `stable/` and
  `preview/` Swagger folders.
- Resource types and operations that exist only in preview are generated like
  any other. A type no API version declares at all is skipped
  (`no API
  version`).
- At run time (§5) a model calls the newest **stable** version it shares with
  the cloud, and a preview version only when they share no stable one. A stable
  resource never drifts onto a newer preview.
- Field history (§3) follows stable versions: a field added or removed in a
  preview counts, for stable callers, from the first stable version on or after
  it. A field with no stable version yet keeps its preview date, so stable
  callers leave it out and preview callers compare against it directly.
- When a preview-only type was renamed on going stable
  (`containerApps/labelHistory` → `labelHistories`) and both map to one model
  name, the stable type keeps the name and the preview-only predecessor is
  skipped and reported. Any other clash still fails the build.

Types that ARM addresses only by a full resource ID (`/{roleAssignmentId}`,
`/{resourceId}`) duplicate a properly scoped type and are skipped.

### 2a. Swagger-only types

About a third of ARM is described only in Swagger: 96 namespaces with no
TypeSpec at all (e.g. `awsconnector`, `synapse`, `appplatform`, the Azure Stack
Hub admin APIs such as `Microsoft.Compute.Admin` → `compute-admin`), and service
groups or types inside TypeSpec namespaces that were never converted (Logic Apps
integration accounts, Azure Migrate assessments, Network's
`expressRouteGateways/expressRouteConnections`). `swaggerIr.ts` converts a
namespace folder's Swagger into the same IR the TypeSpec extractor writes, so
naming, version choice, secrets, actions and history apply unchanged:

- **Resource types** by ARM path shape: an instance path under
  `/providers/<Namespace>/` with a GET, and either a PUT or a trailing `{name}`;
  every type segment must be literal.
- **Operations**: GET/PUT/PATCH/DELETE on the instance path; pageable GETs on
  its collection, and for top-level resource-group types the subscription-wide
  collection, as lists; one extra literal segment below the instance as actions
  (POST, or GET when it isn't a child type's collection). Names come from
  `operationId` (`Gadgets_ListKeys` → `listKeys`).
- **Schemas** from the newest version (stable or preview) defining each path.
  `readOnly` and `x-ms-mutability` become visibility, `x-ms-secret` a secret,
  `x-ms-enum.modelAsString` an open enum, `allOf` inheritance, and
  `discriminator` a polymorphic model whose subtypes are the definitions listing
  it in `allOf`, keyed by `x-ms-discriminator-value` (default: the definition
  name).
- **TypeSpec wins.** Every namespace folder is converted, but a type TypeSpec
  already declares is skipped. Two Swagger spellings of one type
  (`apiVersionSets` vs `api-version-sets`, `networkTrace` vs `networkTraces`)
  keep the one with a stable version, then the newest version, then the most
  versions; clashes between TypeSpec types still fail the build.
- Spec quirks handled: dotted definition names (`LiftrBase.OfferDetails`) become
  identifiers; a parameter repeated in one path yields one argument; generic
  paths whose type segment is a parameter (`/{parentType}/{parentName}/...`) are
  skipped.

Of the 1,180 Swagger models, 675 are in Swagger-only namespaces and 505 fill
gaps in TypeSpec namespaces; 222 of those have no API version newer than 2021.
They are kept: older API versions usually remain served, and the goal is to
cover every resource ARM exposes.

### 2b. Operations older API versions still have

A TypeSpec project describes only the API versions it declares. An operation
dropped from all of them (HorizonDB clusters' `start`, `stop` and `restart`, API
Management's certificate and SSO operations, Web Apps' metrics) is gone from the
TypeSpec resource, though the older API versions its folder's Swagger describes
still serve it. `carry.ts` carries each such operation into the TypeSpec model
from the Swagger model of the same resource (same ARM type and instance path
shape), so a published method stays while any API version has it:

- **Only the older versions.** A carried operation lists the Swagger versions
  that have it and TypeSpec doesn't declare; TypeSpec has the last word on its
  own. The runtime picks among those the versions the subscription's provider
  registration lists (§5), so a version Azure no longer serves is never called.
- **Only from the project's own folder, only to a resource it serves.** A
  project that refers to another service's type (Data Migration's SQL virtual
  machines) has no read for it and gains nothing; the owner's model does.
- **No list for a fixed-name resource.** Older Swagger gives every
  `sites/{name}/config/*` type the shared `config` collection's list, which
  returns the site's web config, not `logs` or `egress`; a resource with a fixed
  name isn't listed.
- **With its types.** The Swagger schemas the operation uses come along, renamed
  (`older:` prefix) so they can't collide with the project's own.

Over the specs at 2026-12-18 it keeps 272 operations on 153 TypeSpec models. Run
against a fake ARM, HorizonDB `start`, API Management `uploadCertificate` and
storage containers' `list` each call the newest registered version that has the
operation (2026-05-01-preview, 2018-01-01, 2023-05-01).

## 3. Versions and Field History

Within a namespace each API version can have a different schema, usually
additive. A model's **schema** comes from one source: the TypeSpec program
(unprojected, so it holds every field any TypeSpec version declares), or for
Swagger-only types the newest version that defines the path (§2a). Older
versions are not merged into the schema; they supply **history**:

- **Versions per type and operation.** The TypeSpec projection at each version
  (§2) plus every Swagger `stable/` and `preview/` folder that defines the
  operation's path and verb. The runtime picks from these (§5).
- **Field history.** For each writable PUT-body field path: the version it was
  added in (and removed in), from `@added`/`@removed` inside the TypeSpec range,
  else the earliest older stable Swagger version whose PUT body has it, else
  (inside a TypeSpec range with a stable version) its first stable version, else
  the earliest preview that has it. A field whose first version is a preview is
  never sent to a stable version. A field removed and later re-added counts from
  its first addition. The runtime drops fields the chosen version lacks from
  create and update bodies.

Fields that exist only in older versions are reported, not generated (§13). Two
versions disagreeing on a field's type is not detected; the schema source wins.

## 4. Naming

Extensions follow the three-part form AWS and GCP already use
(`@swamp/aws/ec2/capacity-reservation`, `@swamp/gcp/compute/addresses`):

**Extension** (one per ARM namespace): `@swamp/azure/<namespace>`

- `<namespace>` is the ARM namespace with `Microsoft.` removed, lowercased, no
  separators: `Microsoft.Compute` → `compute`, `Microsoft.ContainerService` →
  `containerservice`, `Microsoft.DBforPostgreSQL` → `dbforpostgresql`.
  Kebab-casing PascalCase breaks on names like `DBforPostgreSQL`; GCP already
  uses the no-separator form.
- Non-Microsoft namespaces keep both parts joined with a hyphen:
  `PaloAltoNetworks.Cloudngfw` → `paloaltonetworks-cloudngfw`.

**Model type**: `@swamp/azure/<namespace>/<resource-type>`

- `<resource-type>` is the ARM type path made singular and kebab-case, with
  nested segments joined. A segment drops the leading words it shares with its
  parent when they are **two words or more**:

| ARM type                                                                                                        | Model type                                                                |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `Microsoft.Compute/availabilitySets`                                                                            | `@swamp/azure/compute/availability-set`                                   |
| `Microsoft.Compute/virtualMachines`                                                                             | `@swamp/azure/compute/virtual-machine`                                    |
| `Microsoft.Compute/virtualMachines/extensions`                                                                  | `@swamp/azure/compute/virtual-machine-extension`                          |
| `Microsoft.Network/virtualNetworks/subnets`                                                                     | `@swamp/azure/network/virtual-network-subnet`                             |
| `Microsoft.Security/regulatoryComplianceStandards/regulatoryComplianceControls/regulatoryComplianceAssessments` | `@swamp/azure/security/regulatory-compliance-standard-control-assessment` |
| `Microsoft.Sql/locations/longTermRetentionServers/longTermRetentionDatabases/longTermRetentionBackups`          | `@swamp/azure/sql/location-long-term-retention-server-database-backup`    |

Why only this much shortening (each alternative was simulated over all 2,652
types before preview filtering):

- **Dropping repeated segments** merges distinct types: ProviderHub nests
  `resourcetypeRegistrations` up to four deep, each level its own ARM type.
- **Stripping one-word prefixes** is lossy:
  `managedEnvironments/managedCertificates` would collide with
  `managedEnvironments/certificates`.
- **Capping depth** (keep the first and last segments) produced 10 clashes, e.g.
  Web `sites/slots/instances/processes/modules` against
  `sites/instances/processes/modules`.

The two-word rule renames 42 types, creates no clash, and keeps every name a
function of its own ARM path, so a type added upstream can never rename an
existing model. The generator still fails the build if two types of a namespace
map to one name. Names over 60 characters remain for deep RecoveryServices, SQL
`locations/...` and ProviderHub types; a model type is a public contract, so
shortening those further was judged not worth losing predictability.

**Singular forms** come from a small, self-contained rule list in `naming.ts`
(first match wins; `data`, `metadata`, `status`, `alias`, `redis` and similar
are left alone; `-ches` after `ca`/`ni` becomes `-che`). It was checked against
`pluralize` (with `data`/`metadata` uncountable and `skus`/`gpus` regular) over
all 1,321 type-path segments: the only difference is `redis`, where `pluralize`
gives `redi`. The shared `pluralize` instance isn't used because the
DigitalOcean pipeline adds global rules to it, which would make Azure names
depend on which modules are loaded. The earlier hand-rolled rule had produced
`cache/redi`, `storagecache/cach`, `…-operation-statu` and `…-aliase` (31
names).

The model file is the snake_case form of `<resource-type>`
(`virtual_machine.ts`), as AWS does.

**Variants.** One ARM type can have several instance paths: at several scopes
(deployments in a resource group, a subscription, a management group, the
tenant), under several fixed names at one scope (`sites/config/web`,
`sites/config/egress`), or under several parents (billing role assignments on an
account or a profile). Each path is its own model; generating one per type
silently dropped 130 of them, among them resource-group locks, custom policy set
definitions and subscription deployments. `variants.ts` names them, close to
Pulumi Azure Native (`DeploymentAtSubscriptionScope`,
`BillingRoleAssignmentByBillingAccount`):

- **An extension-scoped path** (`/{scope}/...`) covers every scope through its
  `scope` argument (a resource ID): it is the type's one model, and the
  scope-specific paths are left out. Locks, budgets and diagnostic settings are
  one model each.
- **Otherwise one model per scope.** The resource-group variant (else the
  subscription, management-group, tenant, resource one) keeps the plain name;
  the others add `-at-subscription`, `-at-management-group`, `-at-tenant`,
  `-at-resource`: `deployment`, `deployment-at-subscription`;
  `policy-set-definition`, `policy-set-definition-at-management-group`.
- **Fixed names** at one scope add their name: `site-config-web`,
  `site-config-egress`, `service-portalsetting-signin`. A parameterised path, or
  one named `default`, keeps the plain name when there is one.
- **Different parents** at one scope: the shortest path keeps the plain name;
  the others add `-by-<the first parent type that differs>`:
  `billing-role-assignment-by-billing-profile`,
  `guest-configuration-assignment-by-machine`.
- **Duplicates are left out:** a path that only swaps a literal parent for a
  parameter (Security Insights' `{operationalInsightsResourceProvider}`), and a
  fixed `default` beside the same path with a parameterised name
  (`blobServices/default` beside `blobServices/{name}`). They are reported as
  skipped.

Precedence between TypeSpec and Swagger (§2a) applies per variant, so TypeSpec
at one scope doesn't hide Swagger at another.

**Extensions over the registry's limit.** The registry refuses an extension of
more than 150 files, and the build fails if any namespace would exceed it,
counting the retired models it keeps. A split moves only models not yet
published: a published model keeps its extension (below), and moving one renames
its type. Four namespaces are split (`naming.ts` `extensionSlug`):

- `Microsoft.Network` by the spec folder each type comes from: `network`,
  `network-dns` (DNS and private DNS zones), `network-dns-resolver`,
  `network-front-door`, `network-traffic-manager`; and its `networkManagers/*`
  types (Virtual Network Manager) as `network-manager`.
- `Microsoft.Web`'s `sites/*` types as `web-site`; the rest stay in `web`.
- `Microsoft.Sql`'s `managedInstances/*` (SQL Managed Instance) as
  `sql-managed-instance`; the rest stay in `sql`.

Model file names over 80 characters (deep ProviderHub and RecoveryServices
types; the archive format caps a name at 100 bytes) are cut and given a short
hash of the whole slug; the model type is unchanged. A schema named like a
JavaScript global (Stream Analytics' `Function`) gets a `Schema` suffix, so it
neither shadows the global nor trips the registry's safety scan.

**Published names.** A model type and its method names are a public contract,
but the rules above derive them from the whole of a namespace's specs: a new
scope, a covering `/{scope}` path, a namespace growing past the file limit, or a
second operation called `start` would rename or drop something users already
call. So every name, once generated, is recorded in
`codegen/azure/model-names.json` and generation reuses it (`modelNames.ts`):

- **Models** are keyed by identity: the ARM type as the specs spell it and the
  instance path with parameter names collapsed and case ignored. A recorded
  identity keeps its type and file, whatever the rules now say, and is generated
  even where the rules would leave it out.
- **Methods** are recorded per model, keyed by operation (an action's verb and
  path; a list operation's path): action names, list-operation names and the
  default list operation. A published operation keeps its name; a new one is
  named by the rules without taking any recorded name, even one whose operation
  Azure has removed. A route a spec declares twice (`listWithSecretsByAgent` and
  `...V1`, or one action in two operation groups) is keyed by route, operation
  group and name, so removing or reordering one can't hand its name to the
  other. Names first recorded under numbered keys (`route`, `route#2`) are found
  by the name the rules give each operation, group-prefixed first; never by
  position, which could hand a removed operation's name to a new one.
- **Spellings** of one resource (`iotHubs`/`IotHubs`, `labelHistory`/
  `labelHistories`, `apiVersionSets`/`api-version-sets`, in path and type) keep
  the published name whichever a run sees.
- **New names** come from the rules and are added to the record. One that would
  take a recorded name for another resource fails generation, asking for a name
  to be chosen in the record, rather than publish one nobody chose.
- **Removed models** (a published identity no longer in the specs) are retired:
  their files are kept as published and listed in the run's output.
- **Removed models** carry `replacedBy`, set by hand, naming the published model
  that manages the same resource. They are no longer generated (the writer
  prunes the file), the extension's release notes and the run's report list the
  removal, and the entry keeps the name from being given to anything else. A
  replacement must be a current published model (not retired or removed), or
  generation reports an error.

**Naming convention, and the one model that broke it.** A model is named from
its ARM type as Azure spells it, kebab-cased at Azure's own capitals; when Azure
spells one type several ways, the provider's TypeSpec spelling wins. Lowercase
spellings Azure uses throughout (`portalconfigs`, `metricmetadata`) are kept:
splitting them into words would be guesswork and would rename about 450
published models. One model broke the convention:
`authorization/policydefinition`, a 2015 Swagger file's lowercase spelling of
`policyDefinitions` at subscription scope (API 2015-11-01 only), published
before the name record existed beside `authorization/policy-definition`. It is
removed in favour of `policy-definition`, which manages the same resource on
current API versions and adds `list`; nobody used it yet.

With no record, generation seeds it from the committed `model/azure` output
(each model carries its type, ARM type, instance path and operations), which is
exactly what is published. Replaying three months of upstream changes
(2026-09-15 to 2026-12-16, 1,325 commits) through it: no name collisions; 6
preview models retired; every one of the 3,727 surviving models keeps its type,
and no method is renamed by the naming rules (without the method record, a new
`start` operation renamed PostgreSQL flexible server's published `start` to
`serversStart`). What still changes is the API itself: 31 models lose methods
because Azure removed or reshaped those operations (machine learning and
HorizonDB previews, storage list operations), and 20 lose or rename global
arguments. The record does not hide those; reporting them is a separate concern.

**Regeneration report.** Names stay put, but the API underneath still changes,
so every run compares each model it rewrites with its file on disk
(`changeReport.ts`) and reports what changed for users: **breaking** (methods
removed, global arguments removed, global arguments create now requires, models
retired from the specs) and **additive** (new models, methods and arguments,
counted). The summary is printed; `--report-file <path>` writes it as Markdown
for a pull request or release notes. Over 2026-09-15 to 2026-12-16 it reports 39
models with breaking changes and 6 retired, mostly preview services Azure is
still reshaping and spec rewrites that change a generated model without changing
the API (an operation's paging marker, a service moving to TypeSpec as a tracked
resource). Whether a breaking report fails a run or goes to review belongs to
the nightly workflow, not to generation.

**Upgrade entries.** Each changed model gets an upgrade entry. The shared entry
names the top-level global arguments added or removed; for Azure it also says
what else changed: API versions added, methods added or removed, nested body
fields a new API version adds or removes, and arguments create now requires. A
model whose only change is the shared library says so; one with no such change
says its descriptions or types were updated.

## 5. API Version Selection

### Where defaults come from

`GET /subscriptions/{id}/providers/{namespace}` (`az provider show`) returns
`resourceTypes[]`, each with `apiVersions`, `locations` and, for some types,
`defaultApiVersion`. Two consequences:

- Versions are set **per resource type**, not per namespace.
  `Microsoft.Compute/availabilitySets` and `Microsoft.Compute/virtualMachines`
  can be served at different versions.
- Versions differ **between clouds**: Azure public (`management.azure.com`),
  Azure China (`management.chinacloudapi.cn`) and Azure US Government
  (`management.usgovcloudapi.net`) each run their own control plane with their
  own version lists. Within one cloud we expect the list to be the same in every
  region. This still needs checking against a live China subscription (§12).

### At run time

Models do not hard-code an API version:

1. The generator writes into each model the API versions its resource type
   appears in (from the IR, §3).
2. On first use, `_lib/azure.ts` reads the provider registration from the
   model's `endpoint` and caches it for each endpoint and namespace.
3. The client calls the **newest stable version on both lists** (the model has
   it for that operation and the cloud serves it for the resource type), or,
   when the lists share no stable version, the newest shared preview version
   (§2, "Stable and preview").
4. If no version is on both lists, the method fails, naming the endpoint, the
   resource type and both lists.
5. Registrations don't list every nested child type. A type missing from the
   registration uses its nearest listed parent type's versions (`a/b/c` → `a/b`
   → `a`), and with no listed parent the model's own newest stable version; both
   cases are logged.

Fields that newer versions added are only sent if the chosen version has them.
Each property's version list (§3) lets the client drop the rest from the
request, and log that it did.

## 6. Resource Discovery and Methods

### Resource types

A resource type is a path with a GET and a PUT on the same resource ID. In
TypeSpec this is a model declared with `TrackedResource`, `ProxyResource` or
`ExtensionResource`, together with its `@armResourceOperations` interface. Its
scope comes from the start of the ID:

| Scope          | ID prefix                                              |
| -------------- | ------------------------------------------------------ |
| Resource group | `/subscriptions/{s}/resourceGroups/{rg}/providers/...` |
| Subscription   | `/subscriptions/{s}/providers/...`                     |
| Tenant         | `/providers/...`                                       |
| Extension      | `{scope}/providers/...` (attaches to any resource)     |

A path under another resource's ID that has **its own name parameter and its own
PUT** is a separate child resource type, not a method on the parent. On a VM,
`extensions/{vmExtensionName}` and `runCommands/{runCommandName}` become their
own models.

### Lifecycle methods

TypeSpec operation templates (after wrappers are resolved) and their Swagger
equivalents:

| ARM template                                        | Swagger               | Method   |
| --------------------------------------------------- | --------------------- | -------- |
| `ArmResourceRead`                                   | GET on the ID         | `get`    |
| `ArmResourceCreateOrReplace*`, `ArmCreateOperation` | PUT on the ID         | `create` |
| `ArmCustomPatch*`, `ArmResourcePatch*`              | PATCH on the ID       | `update` |
| `ArmResourceDelete*`                                | DELETE on the ID      | `delete` |
| `ArmResourceListByParent`, `ArmListBySubscription`  | GET on the collection | `list`   |

All of a type's list operations (resource group, subscription, parent) become
one `list` method with a `listOperation` argument naming which to call; their
query parameters are its other arguments. Each listed resource is written to the
model's `item` resource (with the state schema, so secret fields are
vault-backed) under a name built from its whole ARM ID below the subscription,
so same-named resources in different groups or under different parents (locks on
two VMs) don't replace each other or the definition's own `state`.

Every method's query parameters are method arguments (required where the spec
requires them); methods that re-read the resource afterwards also take the
read's required query arguments. A definition's own state is always stored under
one name: the `name` global argument, or a singleton's fixed name
(`.../blobServices/default` → `default`), so `delete` and `notFound` records
replace the live state.

Path parameters are matched to the instance path by the type segment before them
and how often that segment has appeared (ProviderHub nests
`resourcetypeRegistrations` twice), so an operation that spells a parameter
differently (`virtualHubs/{hubName}` vs `virtualHubs/{virtualHubName}`) fills it
from the same global argument; a parameter only that operation has becomes a
required method argument (optional on `list`, whose arguments are shared by all
its operations). Caller-supplied request headers (`If-Match`, `If-None-Match`)
are method arguments too, required where the spec requires them.

**Request bodies.** Global arguments accept every field create or update can
send: the PUT body's Create- or Update-visible fields, the PATCH body's
Update-visible ones, and for a polymorphic body every subtype's. A property two
bodies or subtypes carry with different models (storage account `properties`)
gets one input schema with both models' fields.

Each request body then has its own schema, generated from its operation's body
model, and the runtime sends exactly what that schema parses out of the global
arguments: `CreateBodySchema` from the PUT model with Create or Update
visibility (TypeSpec's HTTP rule for a PUT, which creates or replaces),
`UpdateBodySchema` from the PATCH model with Update visibility. There is no
second description of the body (field lists, paths to keep) to fall out of step
with the first. So, at every depth:

- create sends Create- and Update-visible fields; update sends Update-visible
  ones, so create-only fields (`location`, `osProfile.adminPassword`) stay out
  of an update even when the PATCH body is the full resource model, and
  PATCH-only fields (`properties.maintenanceWindow`) stay out of the create;
- read-only fields, parent identity and plumbing (`accessToken`, `endpoint`) are
  never sent; the resource's own `name` goes in the body only where the spec
  makes it writable (an extension, a connection);
- an embedded child resource's key name (`frontendIPConfigurations[].name`,
  `subnets[].name`: TypeSpec `@key name`, read-only as a field because it is in
  the child's URL) is sent, and optional, since a reference to an existing child
  gives only its `id`;
- `null` passes through: ARM clears a field with it in a PATCH and removes a map
  entry with it (`userAssignedIdentities: { id: null }`), and returns it for
  unset fields;
- a polymorphic model (TypeSpec `@discriminator`, Swagger `discriminator`) is a
  union of its subtypes, each with its discriminator pinned to its value, so the
  chosen subtype's fields are sent and other subtypes' are not; a value no known
  subtype has falls back to the base model's fields;
- a nested model with additional properties keeps keys it doesn't name, but not
  a known field of the other body (an update still drops a create-only key).

Global arguments merge every model a property can have: the PUT and PATCH
models, and each polymorphic model's subtypes. Merging only pairs, or only base
models, strips fields: a Kusto data connection's `properties` differ for each of
five kinds, and ML compute's PATCH `properties` is a scale model while the PUT's
is the chosen compute's own.

A body that isn't an object model (a list, a map, plain text: 10 types) is one
global argument, `requestBody`, sent as is. An operation whose TypeSpec body is
`void` takes none (1,762 actions would otherwise offer a meaningless `body`
argument). `bodyShapes_test.ts` renders a model for each of these shapes, runs
it against a fake ARM server and checks the exact body sent.

Every model also gets `sync`: a GET that records `notFound` on a 404 instead of
failing. This catches drift (a resource changed or deleted outside swamp)
without breaking a workflow.

### Action methods

An ARM action is a POST to `{resource ID}/{action}`. TypeSpec builds it from an
`ArmResourceAction*` template (`Sync`, `Async`, `AsyncBase`,
`NoResponseContentAsync`). In Swagger it is a `post` whose path is the resource
ID plus one fixed segment, and `x-ms-long-running-operation` marks the slow
ones.

The emitted Swagger for virtual machines (2026-04-01) gives:

- **Power state:** `start`, `powerOff` (`skipShutdown` query option), `restart`,
  `deallocate`, `redeploy`, `reimage`, `reapply`
- **Other actions:** `capture`, `generalize`, `simulateEviction`,
  `performMaintenance`, `assessPatches`, `installPatches`, `runCommand`,
  `attachDetachDataDisks`, `convertToManagedDisks`,
  `migrateToVirtualMachineScaleSet`
- **Reads beyond `get`:** `instanceView` and `vmSizes` (GET sub-paths),
  `retrieveBootDiagnosticsData` (a read-only POST)

Rules:

1. **Name.** Use the TypeSpec operation name, which is the camelCase
   `operationId` suffix (`VirtualMachines_PowerOff` → `powerOff`). Don't use the
   URL segment: the URL `migrateToVirtualMachineScaleSet` belongs to the
   operation `migrateToVMScaleSet`. `@action("...")` overrides only the URL,
   never the method name.
2. **Read or change.** A GET sub-path is a read (`kind: "read"`). A POST whose
   name starts with `list`, `get` or `retrieve` (`listKeys`,
   `retrieveBootDiagnosticsData`) is also a read. Any other POST changes the
   resource. This is a heuristic: check it against the full list of actions
   before relying on it, and keep a small override list for exceptions.
3. **Arguments.** The action's request body and query parameters become the
   method's `arguments` schema. Path segments come from global arguments (§7).
4. **After a change.** Once an action that changes the resource finishes, the
   model GETs the resource again and stores it, so the stored state shows the
   result (e.g. the VM's power state after `powerOff`).

Methods that clash with the lifecycle names (`create`, `get`, `update`,
`delete`, `list`, `sync`) get their `operationId` group as a prefix.

## 7. Global Arguments

| Source                                                 | Global arguments                                               |
| ------------------------------------------------------ | -------------------------------------------------------------- |
| Resource ID path segments (scope + parents + own name) | `subscriptionId`, `resourceGroupName`, parent names, `name`    |
| Fixed after create (Create but not Update visibility)  | e.g. `location`. Described as "Set at create; cannot change."  |
| Writable fields of the PUT body                        | `tags`, `sku`, `identity`, `properties` (writable fields only) |
| Plumbing                                               | `endpoint` (default `https://management.azure.com`)            |

- There is **no API-version argument** (§5). `endpoint` selects the cloud and
  therefore the version.
- Scope changes the identity fields. Subscription-, tenant- and extension-scoped
  types have no `resourceGroupName`. Extension types take a `scope` resource ID.
  Child types take each parent's name (`virtualMachineName` for
  `virtual-machine-extension`).
- Read-only fields (`provisioningState`, `statuses`, ...) are only in the stored
  resource schema, never in global arguments.
- `update` exists only where the spec has a PATCH; it sends the fields of the
  PATCH body model (`AvailabilitySetUpdate`). Fields that are only in the PUT
  body, such as `location`, therefore can't change through `update`. Without a
  PATCH, `create` (an idempotent PUT) is how a definition converges.
- Stored resource schemas use `z.looseObject`, so fields a newer API version
  returns survive without regenerating.
- Global arguments other than identity are all optional in the schema; `create`
  checks the PUT body's required fields (e.g. `location`) before calling Azure,
  so `get`, `sync` and `delete` work on a definition that only names the
  resource.

**Not yet handled: fields managed from the other side.** Some fields are
writable in the spec but owned by another resource:
`availabilitySet.properties.virtualMachines` is one (VMs join a set from their
own side). The spec doesn't mark this; a hand-maintained list of fields to leave
out of inputs is the likely fix and hasn't been needed yet.

### Schema emitter

AWS and GCP convert their schemas to `CfProperty` trees for the shared
`zodGenerator.ts`. Azure has its own emitter (`zodEmitter.ts`), as DigitalOcean,
Cloudflare, Hetzner, Vercel and Tailscale do, because the TypeSpec type graph
needs three things the shared generator doesn't provide:

- **Recursion without truncation.** ARM models are deeply recursive (Network's
  NIC and IP configuration models reference each other). Named models become one
  `const` each and back-references use `z.lazy`; a file with any recursion types
  every schema as `z.ZodType` so TypeScript doesn't hit TS2589. The shared
  generator cuts recursion at a fixed depth (GCP uses 5).
- **Variants from one model.** Inputs (global arguments) keep only fields with
  Create or Update visibility and closed enums; stored state keeps everything as
  optional, accepts any enum string and unknown fields; the create and update
  body schemas (§6) keep the fields of their visibility, all optional, since
  inputs already validated them. Inputs of polymorphic models and models with
  additional properties also keep fields they don't name, since swamp passes
  methods the parsed (otherwise stripped) global arguments. Body schemas are
  always typed `z.ZodType`; inferring large subtype unions hits TS2589.
- **Arguments that shadow globals are renamed.** swamp fills a method argument
  from a same-named global argument, so an action or query argument named like
  one (`location`, `tags`, `name`, ...) becomes `<name>Arg` and the descriptor
  maps it back to its wire name.
- **Per-field secrets** (below).

### Secrets

- Fields TypeSpec marks `@secret` (or Swagger `x-ms-secret`), and string fields
  named like a credential (`password`, `connectionString`, `primaryKey`,
  `clientSecret`, …), get `.meta({ sensitive: true })` in both input and
  stored-state schemas, so swamp keeps them in a vault (756 fields in 195 types
  across all namespaces; e.g. `osProfile.adminPassword`).
- `@secret` alone misses secrets that actions return: storage
  `StorageAccountKey.value` isn't marked. An action's response is stored in
  `secretResult`, a resource spec with `sensitiveOutput: true` (vault-backed in
  full), when its response contains an `@secret` field **or** its name ends in
  key(s), secret(s), credential(s), connectionString(s), sas, sasUri/sasUrl,
  callbackUrl(s), token(s) or password, starts with `regenerate` or
  `grantAccess`, or names application settings, publishing credentials, an
  access profile, a kubeconfig, boot-diagnostics data or a VPN client package or
  profile; or when a response field is named like a credential (`accessSAS`,
  `connectionString`, `password`, `primaryKey`, …) even without a marker (Logic
  Apps `listCallbackUrl`, disk `grantAccess`, Web `listApplicationSettings`, AKS
  `getAccessProfile` and boot-diagnostics blob URIs return bearer URLs or
  secrets unmarked). Other responses go to `result`. Across all namespaces this
  routes 440 of 3,567 actions (e.g. storage `listKeys`, `listAccountSAS`,
  `regenerateKey`; network `getSharedKey`, `listRadiusSecrets`; compute
  `generateKeyPair`; AKS `getAccessProfile`; actions that return the full
  resource when its schema carries secret fields). Against Locally, `listKeys`
  stored its keys as `vault.get(...)` references.

## 8. Long-Running Operations

A response carrying `Azure-AsyncOperation` or `Location` is polled, whatever its
status: ARM may answer a PUT or PATCH on an existing resource with 200 and a
polling header.

1. Poll `Azure-AsyncOperation` if present, otherwise `Location`.
2. Wait `Retry-After` between polls, as seconds or an HTTP date, between 0 and
   60 seconds (default 5).
3. Stop on `Succeeded`; throw on a failed status (`Failed`, `Canceled`, or
   anything ending in `Failed`) with the error body. A 404 or a missing status
   on the status URL is an error. A 429 or 5xx while polling is retried, up to
   10 in a row, then reported with its error body.
4. Give up after `AZURE_LRO_TIMEOUT_SECONDS` (default four hours). Every request
   has its own timeout (`AZURE_REQUEST_TIMEOUT_SECONDS`, default 300), and a
   network failure or timeout while polling counts like a 5xx: retried up to 10
   times in a row. `AZURE_POLL_SECONDS` overrides the 5-second default interval
   (emulators, tests).
5. An action's final result is the body at `Location` after the operation
   succeeds, else the status body's `properties`; it is stored like any action
   result (§6).
6. After a PUT, PATCH or mutating action, GET the resource (a 429, 5xx or
   network failure on that read is retried; the change already happened). A
   `provisioningState` ending in `Failed`, or `Canceled`, fails a create or
   update at once; after an action it is stored and logged instead, since it may
   predate the action; one that looks in progress (`…ing`, `Accepted`,
   `InProgress`, `Pending`) is polled; anything else (`Succeeded`, `Disabled`,
   `Ready`, …) is final. If the resource is gone after an action (a purge),
   `notFound` is recorded.
7. A paged action result (`value` with `nextLink`) is followed and merged; an
   array or scalar result (a package URL as a JSON string) is stored as
   `{ value }`.

A 404 is an error for every request except `get`/`sync` (a missing resource,
which `sync` records as `notFound`) and `delete` (already gone).

### Marking deleted records

After a method of kind `delete`, swamp marks every record of the definition as
deleted, including each `item` that `list` stored, unless the method marked its
own with the `lifecycle` option of `writeResource` (swamp-club#6454).
`storeDeleted` in the runtime does that for the records of the deleted resource.

- **Which records.** The definition's `state`, its action results, and each
  `item` with the resource's ARM ID. IDs are compared without case or encoding.
  Where a service writes IDs of a form of its own, the one in the definition's
  `state` counts too.
- **Secrets.** A `secretResult` is marked with an empty record. Its stored
  values are references to a vault and must not be written again.
- **When it cannot tell**, it marks nothing, and swamp marks them all. That is
  the case when the records cannot be read, when no `item` matches but a live
  one has the same name and an ID of another form, and when a matching record
  belongs to another variation of a workflow's output (`vary`).
- **Older swamp** (before 20261227.224248.0) ignores the option and marks all.
- **`sync`** does not mark a resource it finds gone.

## 9. Paging

List operations follow `nextLink` until it is null, and write one data item per
entry. Each `nextLink` already carries its `api-version`, so the client must not
add a second one.

## 10. Authentication

`_lib/azure.ts` tries, in order:

1. The `accessToken` global argument (meant to be wired from a vault), then
   `AZURE_ACCESS_TOKEN`.
2. Client credentials from `AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and
   `AZURE_CLIENT_SECRET`, posted to
   `{AZURE_AUTHORITY_HOST}/{tenant}/oauth2/v2.0/token` (default authority
   `https://login.microsoftonline.com`). These are the variables the Azure SDKs'
   environment credential reads, so CI and service principals work without the
   CLI.
3. The Azure CLI: `az account get-access-token --resource <audience>`.

Tokens from 2 and 3 are cached per audience until five minutes before they
expire, and a 401 drops the cached token and retries once. An explicit token (1)
is used as given and never retried. The token is attached only to requests to
the ARM endpoint's own origin, never to an absolute URL a response names on
another host (a storage download `Location`). Models with no subscription in
their path (tenant- and extension-scoped types) read the tenant-level provider
registration (`/providers/{namespace}`) unless a subscription is set.

The endpoint is the `endpoint` global argument, else `AZURE_ARM_ENDPOINT`, else
`AZURE_RESOURCE_MANAGER_ENDPOINT`, else `https://management.azure.com`. The
token audience comes from `AZURE_RESOURCE_MANAGER_AUDIENCE` if set, otherwise
from the endpoint's cloud:

| Endpoint                       | Audience                                |
| ------------------------------ | --------------------------------------- |
| `management.azure.com`         | `https://management.azure.com/`         |
| `management.chinacloudapi.cn`  | `https://management.chinacloudapi.cn/`  |
| `management.usgovcloudapi.net` | `https://management.usgovcloudapi.net/` |

An unknown endpoint (an emulator) uses `<endpoint>/`. Each sovereign cloud also
needs its matching authority host; see §12.

## 11. Testing

Following the repo's testing rules, no test calls live Azure:

- **Extractor** (`typespec/extract_test.ts`): compiles `testdata/widget`, a
  minimal ARM TypeSpec project, and checks resources, operations, per-version
  availability, visibility, `@secret`, `@added`, open enums, and that a broken
  project is reported rather than thrown.
- **Generator** (`extensionModelGenerator_test.ts`): a hand-built IR with the
  shapes the sweep surfaced: a parent `{name}` parameter, repeated and reserved
  action names, a write-only secret, an open enum, a recursive model, an
  extension-scope resource, a type without a read, a key-returning action, and
  field history merged from Swagger. The rendered model is written next to the
  runtime and imported, and its schemas are parsed.
- **Swagger reader** (`swagger_test.ts`): refs across files, `readOnly` and
  `x-ms-mutability`, arrays, presence decided by path not folder, unresolved
  refs.
- **Runtime** (`runtime/azure_test.ts`): a local `Deno.serve({ port: 0 })` ARM
  stub covering version choice per operation (stable first, preview fallback,
  nearest registered parent), field stripping (create and update bodies only),
  polling on 200/201/202 with either header, a 404 status URL, a date-form
  `Retry-After`, a non-terminal `provisioningState`, long-running action
  results, 404 handling per method, renamed arguments, list item names from ARM
  IDs, singleton state names, `..` path values, token refresh near expiry and on
  401, and explicit tokens never retried.
- **Pipeline** (`pipeline_test.ts`): the merge rules (TypeSpec over Swagger,
  Swagger spelling clashes, preview predecessors, TypeSpec clashes, failed
  namespaces keeping their models) and a full `generateAzureModels` run over a
  Swagger-only fixture checkout, which must report no change on a second run.
- **End to end**: the generated namespaces were run through the real swamp
  binary against Locally (§13, §14), including a five-step workflow.
- **Idempotency**: a second `generate:azure` run changes no file.

## 12. Open Questions

1. **Version lists across regions.** Confirm that one cloud's provider
   registration returns the same `apiVersions` for a type in every region, and
   collect China and US Gov registrations to see how far they lag public Azure.
2. **Reading provider registrations.** The run-time lookup (§5) needs
   `Microsoft.Resources/subscriptions/providers/read` on the subscription.
   Decide what happens without it: a version written in at build time, or a
   clear error.
3. **Merged-schema conflicts.** Measure how often versions disagree on a field's
   type (§3, step 3). If it is common, a field may need a separate schema for
   each version range rather than one union.
4. ~~**Preview-only types.**~~ Settled: generated, with stable versions
   preferred at run time (§2, "Stable and preview").
5. **Read-or-change heuristic.** Check the `list`/`get`/`retrieve` prefix rule
   (§6) against every action in the repo.
6. ~~**TypeSpec compiler in the pipeline.**~~ Settled by the prototype (§13):
   compile. The compiler versions come from the specs repo's pnpm catalog
   (`pnpm-workspace.yaml`), and compiling gives template names, visibility and
   `@added`/`@removed` directly.
7. **Sovereign cloud auth.** Confirm the token scopes and authority hosts in §10
   for China and US Gov.
8. **Scale.** Measured (§14): all TypeSpec namespaces are 202 extensions, 2,656
   types and ~800k lines; ~253 extensions with Swagger-only namespaces. Shared
   schemas per namespace would cut the size.
9. **Rollout.** Every ARM namespace is generated (294). Azure is regenerated
   nightly with the other providers: the run fetches the specs, regenerates
   against the published-name record, and opens (or refreshes) the automated
   pull request with the regeneration report in its description, a breaking
   report flagged at the top. Merging publishes, so a human reviews it first.
   Still open: non-paged list operations, which come out as actions
   (`network/express-route-gateway` has no `list` method; its
   `listByResourceGroup` is an action).

## 12a. Conformance with Azure's examples

azure-rest-api-specs ships example requests for nearly every operation. A
scratch harness (not part of the pipeline) replays the PUT and PATCH examples of
the newest stable version of 28 services (compute, network, storage, SQL, Cosmos
DB, Web, App, Kusto, Data Factory, ML, ...; about 1,800 examples) through the
generated models against a fake ARM, and compares the body each sends with the
example's. The first run, before the request-body redesign above, matched 87%;
the mismatches showed these extraction rules, all now applied:

- **Version limits from shared libraries are ignored.** Common-types properties
  carry that library's versions (`v4`, `v5`), which compared as later than any
  API version and stripped the field from every request.
- **Replace-by-rename is one field.** A property removed at V and renamed from X
  there (SQL's `legacyCreateMode`, on the wire `createMode` before V) next to a
  new X added at V is X in every version.
- **Unattributed lifecycle operations.** A PUT, PATCH or DELETE on the instance
  path that the resolver doesn't attribute to the resource (Cosmos DB's account
  PUT, declared with `Foundations.ArmCreateOperation`) is still the resource's
  create, update or delete.
- **`void` request bodies** are no body.
- **`@alternateType(unknown, "!csharp")`** (Data Factory's `Dfe<T>`) is
  free-form JSON on the wire; the modelled shape is a C# convenience.
- **Typeless Swagger schemas** (`{}`, a bare `type: object`) are free-form JSON,
  not a map: services put strings there (cloud service extension settings).

The replay then ran over every namespace and every stable API version, and over
POST actions too: 57,017 example requests, of which 53,450 map to a generated
model and method. 91.7% produce the example's body exactly (newest versions: PUT
93.2%, PATCH 91.5%, POST 94.9%; older versions 89-95%). It found:

- **Types at several scopes or names** were generated once (§4, Variants).
- **Discriminators that are union members** (`kind: RoleTypes.IOT`, Data Box
  Edge roles) recorded no subtypes.
- **Empty models** (`labels?: {}`) stripped every key: they are free-form JSON.
- **Merged discriminators** accepted only the first subtype's literal
  (`kind: "GitHub"` but not `"AzureDevOps"`); they accept every subtype's.
- **Polymorphic action bodies** (Data Protection's restore request) offered only
  the base model's fields as arguments; they offer every subtype's.

What still differs is the examples' own: fields the service ignores (read-only
`provisioningState`, `instanceView`, identity `principalId`; create-only
`location` or `keyType` in a PATCH), bodies or values that contradict the spec
(a required field missing, a number for a string), and, for older versions,
fields Azure has since removed (AKS `enablePodSecurityPolicy`): a model is built
from the newest schema, so a field only older versions have is not offered.

Not modelled: 3,538 examples have no model. Most are operations that address no
single resource, such as provider-level `checkNameAvailability`, cost and policy
`queryResults`, and `whatIf` (a model manages one resource; these would need
operation-only models); the rest are types skipped by design (§14).

## 13. Prototype Findings

A prototype (scratch Node scripts, since superseded by `codegen/azure/` and not
kept in the repo) was run against
`specification/compute/resource-manager/Microsoft.Compute/Compute/Compute`.

**Reading TypeSpec**

- The project compiles with no errors using the catalog versions
  (`@typespec/compiler` 1.18.0, `@azure-tools/typespec-azure-resource-manager`
  0.74.0). The project imports only TypeSpec libraries, no local JavaScript.
  Pass the compiler an absolute path to `main.tsp`; a relative path made it load
  files twice and report duplicate symbols.
- `resolveArmResources(program)` returns every resource type with its instance
  path, kind, parent, and operations already split into lifecycle, lists and
  actions. Compute's wrapper templates (`ComputeResourceActionAsync`) are
  followed back to the ARM base template without help.
- `resolveArmResources(program, { version })` projects to one API version.
  Compute has 22 resource types at 2024-11-01 and 26 at 2026-04-01. Projecting
  at each version gives each type's list of known API versions.
- The unprojected program already holds the union of all versions (§3, step 1).
  `getAddedOnVersions` / `getRemovedOnVersions` on each property give the
  field-level version map: 24 body fields on `virtualMachines` were added after
  2024-11-01 (e.g. `properties.resiliencyProfile` in 2025-11-01).
- `getVisibilityForClass` with the lifecycle enum separates read-only fields
  from fields set at create or changed by update, so input and stored-state
  schemas come straight from it. `getLroMetadata` marks long-running operations.

**Output**

- 22 of the 26 Compute types were generated; the other 4 are
  `locations/publishers/...` types with no read operation. All 22 pass
  `deno check` and load in swamp. Lint flags unused imports in models without
  every operation; the generator should emit only the imports a model uses.
- `virtualMachines` gets get, create, update, delete, list (`list`/`listAll`
  scopes), sync and 20 actions. `instanceView`, `retrieveBootDiagnosticsData`
  and `listAvailableSizes` were classed as reads.

**End to end** (real swamp binary, scratch repo, fake ARM on localhost)

- Two fake clouds with the same definition: "public" serving up to 2026-04-01,
  "china" serving up to 2025-04-01. `create` picked 2026-04-01 and 2025-04-01
  respectively. Against china it left out `properties.resiliencyProfile` and
  logged it. The fake rejects that field at 2025-04-01, and rejects any version
  it doesn't serve, so both choices were needed for the call to succeed.
- `powerOff --input skipShutdown=true`, `instanceView`, `start`, `update`,
  `list`, `delete` and `sync` all ran. Instance views recorded
  `PowerState/stopped`, then `running`. `powerOff` polled through `Location`
  (one 202, then 200); `start` and PUT polled `Azure-AsyncOperation`. `sync`
  after `delete` stored `notFound: true`.

**Gaps found**

- The provider registration is fetched again on every method run (the cache only
  lasts one process). It should be stored as swamp data with a TTL.
- An action that is long-running _and_ returns a body (e.g. `capture`,
  `runCommand`) doesn't store the result yet; it lives in the final polling
  response.
- Swagger-only namespaces (82, §2) are not read yet. Swagger versions _older_
  than a namespace's TypeSpec range are (see below).
- Turning names singular is naive (`artifacttypes` → `artifacttype`), and long
  child names get unwieldy
  (`virtual-machine-scale-set-virtual-machine-diagnostic-run-command`).
- Not tested: real Azure, real `az` CLI tokens, sovereign clouds, and extension-
  or tenant-scoped resources.

**Older Swagger versions** (`swagger.mjs`)

- A service's `stable/` folder mixes the API versions of several services
  (Compute's holds VM, disk and gallery versions), so a folder's existence
  proves nothing. The reader merges the `paths` of every file in a version
  folder, and a resource type or operation counts as present at a version only
  if its path and verb are defined there. `$ref`s are followed across files and
  into `common-types`.
- TypeSpec stays the source of the schema. Swagger only supplies history: which
  versions have each resource type and each operation, and the earliest version
  whose PUT body has each field TypeSpec doesn't mark as added.
- `virtualMachines` now covers 29 versions (2015-06-15 → 2026-04-01; 24 from
  Swagger only). 231 of its 319 writable body fields have an "added in" version;
  none disappear and come back. Spot checks against a plain text search of the
  Swagger files agree (`priority` 2019-03-01, `securityProfile` 2020-06-01,
  `userData` 2021-03-01, `scheduledEventsPolicy` 2024-03-01).
- Each operation has its own version list, and the runtime picks a version for
  each operation: `reapply` from 2019-07-01, `assessPatches` from 2020-06-01,
  `migrateToVMScaleSet` from 2024-11-01.
- Two fields exist only in old versions (`identity.identityIds`,
  `properties.osProfile.windowsConfiguration.enableVMAgentPlatformUpdates`).
  They are reported, not generated.
- End to end, one definition against three fake clouds: public used 2026-04-01
  and sent everything. "China" (up to 2025-04-01) left out `resiliencyProfile`.
  "Legacy" (2020-06-01 to 2021-03-01) used 2021-03-01, left out
  `applicationProfile` and `resiliencyProfile`, kept `userData`, and ran
  `powerOff`, `reapply`, `start` and `instanceView`. `migrateToVMScaleSet` on
  legacy failed before sending a request, naming both version lists.

**Against Locally** (local Azure emulator, `locally.build`, 2026.11.05)

- Locally serves ARM at `https://127.0.0.1:5680` and an Entra-compatible token
  endpoint at `https://127.0.0.1:5677`. Its CA is trusted by the system store,
  and Deno accepts it with no extra setup. `locally run <cmd>` sets
  `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`,
  `AZURE_AUTHORITY_HOST`, `AZURE_RESOURCE_MANAGER_ENDPOINT`/`_AUDIENCE`,
  `AZURE_SUBSCRIPTION_ID` and `AZURE_LOCATION`, which is exactly what the
  credential chain (§10) reads. A model run under `locally run` therefore needs
  no `endpoint`, `subscriptionId` or token in its definition.
- `locally run` first runs `az login --service-principal` and `az account set`,
  and refuses to start without `az` on `PATH`. The models themselves don't use
  the CLI. For testing without it, a no-op `az` script on `PATH` is enough.
- Locally's provider registration has the real ARM shape: `virtualMachines`
  lists 33 `apiVersions` with `defaultApiVersion` 2026-04-01, so version
  selection (§5) works unchanged.
- End to end through swamp: `create` on a VM (Ubuntu 24.04 image, existing NIC)
  succeeded at 2026-04-01, and Locally booted an `ubuntu:24.04` container for
  it. `powerOff`, `start`, `restart`, `deallocate` and `start` moved the
  instance view through stopped, running, running, deallocated and running.
  Locally removes the container on stop and boots a new one on start. `update`
  (tags), `list` (both scopes), `delete` (long-running, container removed) and
  `sync` (`notFound: true`) all worked.
- The VM's prerequisites (resource group, virtual network, NIC) were created by
  a helper script (`setup_locally.ts`), because Network and Resources models
  haven't been generated yet.

## 14. Full Sweep

The generator was run over **every** ARM TypeSpec project in the specs repo (380
projects, six in parallel, about 4 minutes), with each namespace's `stable/`
Swagger as history. Projects were merged into one extension per ARM namespace,
then every namespace was type-checked with `deno check`. The sweep tooling was
part of the prototype.

**Results (final run)**

|                                                        |                            |
| ------------------------------------------------------ | -------------------------- |
| Projects compiled                                      | 380 / 380                  |
| Extensions (ARM namespaces)                            | 202 (17 not `Microsoft.*`) |
| Resource types generated                               | 2,656                      |
| Types skipped (no read operation)                      | 144                        |
| Types declared by more than one project (deduplicated) | 172                        |
| Name clashes                                           | 0                          |
| Namespaces passing `deno check`                        | 202 / 202                  |
| Generated code                                         | ~800k lines, 53 MB         |

| Shape                                                              | Count                        |
| ------------------------------------------------------------------ | ---------------------------- |
| Resource-group scope                                               | 2,219                        |
| Subscription scope                                                 | 182                          |
| Tenant scope                                                       | 141                          |
| Extension scope (`/{scope}`, `/{resourceUri}`, `/{resourceId}`, …) | 114                          |
| Singletons                                                         | 168                          |
| Read-only types (no PUT)                                           | 710                          |
| Types with PATCH update                                            | 1,032                        |
| Types with secret fields (`@secret`, now marked sensitive)         | 195 (756 fields)             |
| Types using polymorphic models                                     | 258                          |
| Types with Swagger-only older versions                             | 1,624                        |
| Actions                                                            | 2,988 (993 classed as reads) |

The largest namespaces are network (146 types), web (134), sql (133) and
apimanagement (109); 29 namespaces have a single type. The largest model is
`web/site` at 7,581 lines.

**Bugs the sweep found (all fixed in the prototype)**

- _Compile config._ Compiling without the project's `tspconfig.yaml` missed
  language features it enables (`union-extends`). The generator now passes the
  parsed config file, but not its linter rule sets, which are workspace packages
  of the specs repo.
- _Role assignments lost._ For some extension resources the ARM library returns
  an empty provider and type list. They're now taken from the instance path.
  `@swamp/azure/authorization/role-assignment` exists as a result.
- _Duplicate keys_ (TS1117, 124 errors): a PATCH body with its own `name`, a
  parent path parameter literally called `{name}` (Web), and two operation
  groups giving one resource actions with the same name. Parent `{name}`
  parameters are now named after their type (`hostingEnvironmentName`), and a
  repeated action name gets its operation group as a prefix.
- _Recursive schemas_ (TS2589 on Network's NIC): every schema in a file with
  recursion now gets an explicit type.
- _Argument clash with globals._ The list selector argument was called `scope`,
  which swamp filled from an extension resource's `scope` global. It is now
  `listOperation`.

**End to end against Locally (generated models only)**

- A swamp workflow built a resource group, then a virtual network, a subnet (a
  child resource), a NIC and a VM. Each step's identity came from the previous
  step's stored data through `data.latest(...)`, so no IDs were hard-coded. It
  took about 13 seconds, and the VM booted a container with private IP 10.30.1.4
  on the workflow's subnet.
- Storage account `create` (long-running) and `listKeys` (a read-style POST)
  worked.
- Role assignment (extension scope) `list` at subscription scope, then `create`,
  `sync`, `delete` and `sync` (`notFound`) on a resource-group-scoped
  assignment. `scope` came from the resource group's stored ID; version
  2022-04-01 was chosen.

**Still open after the sweep** (as of the sweep; since resolved: action results
are routed to a vault-backed resource (§7, "Secrets"), Swagger-only namespaces
are generated (§2a), and polymorphic inputs keep subtype fields (§7))

- _Action results can hold secrets._ `listKeys` stores the account keys as plain
  data. Action responses need the same sensitive marking as `@secret` fields.
- _Polymorphism._ 258 types use discriminated models; only base properties are
  generated, so subtype-specific inputs are missing.
- _Names._ Deeply nested types give names over 100 characters
  (`providerhub/provider-registration-resourcetype-registration-…`,
  `recoveryservices/vault-replication-fabric-…`). This needs a naming rule, e.g.
  dropping intermediate segments while the name stays unique.
- _"Old-only" fields_ (4,433) are mostly noise. Older Swagger, especially
  Network's, doesn't mark `etag`, `name` and embedded sub-resources as read-only
  the way TypeSpec does. Fields that were really removed need to be detected
  differently. 123 fields appear, disappear and reappear across versions; they
  haven't been examined.
- _Swagger-only namespaces_ (§2) are still not generated.
- _Size._ About 800k lines for TypeSpec namespaces alone. Shared schemas
  repeated across models in one namespace (e.g. `SystemData`, `Sku`) could move
  to a shared file per namespace.

## 15. Full Generation

`deno task generate:azure` with no filter, at `947301ac5`:

|                                    |                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------ |
| Extensions                         | 294                                                                      |
| Models                             | 3,824 (2,644 TypeSpec, 1,180 Swagger)                                    |
| Resource types skipped             | 173 (no read, ID-only, no API version, parameter type names, duplicates) |
| Actions storing results in a vault | 332                                                                      |
| Files in `model/azure/`            | 5,588 (82 MB)                                                            |
| Generation time                    | ~85 s                                                                    |

- A second run changes no file.
- All 294 extensions pass `deno check extensions/models/*.ts` and
  `deno install --frozen`.
- Model names never add "preview"; the one file name containing it is Azure's
  own type `Microsoft.HybridNetwork/vendors/vendorSkus/previewSubscriptions`.
- **Against Locally:** for every top-level, resource-group-scoped type that
  Locally registers (120 types in 22 namespaces, from TypeSpec and Swagger,
  stable and preview-only), a definition ran `list` and `sync` on a missing name
  through the real swamp binary: 240 of 240 runs succeeded.
  `monitor/pipeline-group`, which Locally serves only at `2023-10-01-preview`,
  fell back to that preview version because no stable version was shared.

## 16. Provider models (operations with no resource)

Resource models (§6) call 18,202 of the 20,366 ARM operations in the specs
(2026-12-18). The provider model covers the operations with no resource behind
them: checking a name, a location's capabilities, usages and SKUs, subscription,
tenant, resource-group and management-group queries (Resource Graph, cost
queries, rate cards), metrics on any resource.

### Which operations

`providerOps.ts` classifies a path, for TypeSpec and Swagger alike. A provider
operation is addressed at the tenant (`/providers/<Namespace>/...`), a
management group, a subscription, a resource group or any scope
(`/{resourceUri}/providers/<Namespace>/...`), and after the namespace it has
literal segments, with a parameter only after `locations`. Not provider
operations, checked first:

- an operation below a resource (`mongoClusters/{name}/replicas`,
  `sku/{sku}/regions`): a resource model's concern, out of scope here;
- the provider's own `/operations` list;
- operation status and results (`operationResults/{id}`,
  `locations/{location}/operations/{id}`, `asyncOperations/{id}`), which the
  runtime polls itself;
- any operation a resource model already calls (a type's subscription-wide list
  looks the same).

The TypeSpec extractor takes the HTTP operations no resolved resource claims,
typed as resource operations are, with versions from `@added`/`@removed`. A
provider-action template (`ArmProviderActionSync`, 393 uses) spells the
namespace in its raw route as a placeholder (`Microsoft.ThisWillBeReplaced`)
that Azure's emitter replaces; the extractor puts the operation's own namespace
in its place. Swagger folders add their paths no resource claims; older Swagger
versions add their versions, and the operations only they have (§2b).

### Shape: one model per extension

`@swamp/azure/<ext>/provider` (`provider.ts`), next to the resource models; an
operation goes to the extension its spec folder maps to, as a resource type
would (`network-dns`, `web-site`).

- **Methods only.** No `create`, `get`, `sync` or `delete`, and no `state`.
- **Global arguments:** `accessToken`, `endpoint`, and `subscriptionId` when an
  operation needs one. Everything else (`resourceGroupName`, `location`, a
  `resourceUri`, query parameters, body fields) is a method argument, built by
  the same code as resource actions (`operationShape.ts`).
- **Results:** stored as `result` named `provider-<method>`, each run a new
  version; a response that can hold secrets goes to the vault (`secretResult`).
  Paged responses following `nextLink` are merged into one result; one with
  another link name, or paging by a token in the request body (Resource Graph's
  `$skipToken`), returns a page per call.
- **Descriptors:** each method has its own, naming the provider and the type its
  path names (the literal segments after the namespace: `checkNameAvailability`,
  `locations/usages`) for the registration's API versions. Its instance path is
  a fixed `/providers/<Namespace>/provider`, which names the result; a provider
  method never reads a resource back.

### Names

Methods are named from the operation (`checkNameAvailability`); a name that two
operations share, or that swamp or resource models use (`create`, `get`,
`update`, `delete`, `list`, `sync`), takes the operation group as a prefix, less
TypeSpec's group suffix (`usageList`, not `usageOperationGroupList`). The model
and its methods are recorded in `model-names.json` under the identity
`<namespace> provider <extension>`, and keep their names from then on. A
provider model whose operations are all gone is retired and kept; one whose
namespace's TypeSpec failed to compile is kept, not rebuilt from Swagger alone.

### API version

The runtime picks from the provider registration by the descriptor's type, then
its nearest listed parent, then the operation's newest version. Specs often hold
versions not deployed yet, so that last guess can be refused; ARM's refusal
names the versions it serves ("The supported api-versions are '...'"), and the
runtime retries once with the newest version the cloud and the operation share,
stable first, logging the switch. Resource models get the same retry.

### Generated (2026-12-21)

905 methods in 196 provider models, nine of them in new extensions for
namespaces with no resource types (`azureterraform`, `carbon`, `commerce`,
`aiinfraoptimization`, `edgeorderpartner`, and the Azure Stack Hub admin
`commerce-admin`, `containerregistry-setup`, `containerservice-admin`,
`keyvault-admin`). The largest are Web and Compute (39), Authorization (35) and
Network (34). The runtime change bumps every other model once; nothing is
breaking.

### Verified

- A hand-written prototype, then the generated models, through the real swamp
  binary against a fake ARM: Storage `checkNameAvailability` (POST, body,
  registered type's version), Compute `usageList` (paged GET, registered version
  over the operation's newer one, both pages in one result), Resource Graph
  `resources` (tenant POST) and Insights `metricsList` (`{resourceUri}` GET;
  unregistered type, so the operation's newest version).
- Against Locally: Storage and Key Vault name checks, Network
  `checkDnsNameAvailability` and Resource Graph succeed. Network's guessed
  2026-05-01 was refused with the versions Locally serves, and the retry used
  2026-01-01. Compute SKUs fails on Locally only: it answers an unserved version
  with a bare 404, not ARM's 400 naming the versions (at 2021-07-01 it
  succeeds).
- Live registrations are not checked; the runtime logs the version it falls back
  to.

## 17. Methods below resources (swamp-club#6168)

Some operations sit below a resource a model manages but match none of the
resource rules (§6): a read-only list (`backupProtectedItems`), an action more
than one segment down (`replicationJobs/export`, `draft/publish`), a nested
singleton (`apis/{id}/policy`), an action below a parameter that names no
resource (`backupFabrics/{fabricName}/refreshContainers`), or a variant of the
resource's own route told apart by a query it spells
(`?softDeleteActionKind=RestoreSoftDeletedResource`). Each becomes an action of
the nearest modelled resource (`nested.ts`):

- **Which operations.** The extractor and `swaggerToIr` collect the operations
  no resource claims that sit below a resource (`isNestedOperation`), leaving
  out HEAD existence checks (`get` reads the resource).
- **Which model.** The deepest modelled resource whose instance path contains
  the operation's path without its query, or is that path: a slot's operations
  go to the slot model, a soft-deleted database's restore to the database.
- **Left out, for phase 2:** an operation reaching a child instance something
  reads with GET (a resource the rules skip), one a resource type the rules skip
  already claims, one whose nearest model belongs to another provider (usually
  the resource group: Advisor configurations, Authorization on any resource; an
  extension would resolve its API version from the wrong registration), and one
  with no modelled resource above it (Microsoft Sentinel's
  `{operationalInsightsResourceProvider}` paths among them). The run logs the
  count per reason; `AZURE_NESTED_SAMPLES` prints examples.
- **As actions.** Instance-path parameters fill from the model's global
  arguments, matched by the type segment before them (so `{resourceName}` and
  `{vaultName}` both take the vault's name); any other is a method argument. A
  GET stores its response (pages merged); any other verb also re-reads the
  resource. Names follow the action rules; a new `createOrUpdate` or
  `createOrReplace` takes its group as a prefix, and the prefix drops TypeSpec's
  `OperationGroup` suffix (`apiPolicyCreateOrUpdate`, `apiExportGet`). Published
  names are recorded and kept: a nested method, once published, stays on its
  model, whatever phase 2 adds.

Generated 2026-12-21: 85 models gain 196 methods, none breaking. Through the
real swamp binary against a fake ARM, the Recovery Services vault's
`backupProtectedItemsList` (paged), `refresh` (`fabricName` argument, then the
vault re-read) and `replicationJobsExport` (two segments down, the vault's name
filling `{resourceName}`) each called the right route at the vault's registered
version.

## 18. Types named by a parameter (swamp-club#6174)

Some resource types are spelled in their path by a parameter with known values.
DNS record sets are the main one:
`dnsZones/{zoneName}/{recordType}/{relativeRecordSetName}`, with `recordType`
one of A, AAAA, CAA, CNAME, MX, NS, PTR, SOA, SRV, TXT, TLSA, DS and NAPTR (8 of
them for private zones). The resource rules skip a type whose segment is a
parameter, so no record set could be managed. ARM registers each value as its
own resource type (`dnsZones/A`), so each becomes its own resource and model
(`expand.ts`):

- `swaggerToIr` records a parameterised type segment's enum values, from the
  read operation's path parameter (the TypeSpec resolver does not return these
  types; Swagger describes every version, the TypeSpec one included).
- The pipeline makes one resource per value before anything else: the value in
  the type, the instance path and every operation's path. Each operation's
  versions are resolved first, from the history of the parameterised path, which
  the expanded path would not find.
- Names follow the naming rules (`domain-private-endpoint-connection`,
  `trafficmanagerprofile-azure-endpoint`); a value that ends the type and does
  not say what it is gets the model's name too (`dns-zone-a-record-set`), and an
  all-capitals value is an acronym, kept whole (`dns-zone-ns-record-set`).
- Each record set's arguments are the shared `RecordSetProperties`, so an A
  record set also accepts other types' fields; Azure validates which apply.
  Field history by API version is not resolved for these types.

Generated 2026-12-21: 32 new models, 21 DNS record sets (13 public, 8 private),
and the same pattern's Traffic Manager endpoints (Azure, External, Nested),
Event Grid private endpoint connections and perimeter configurations per parent
type, and Application Insights analytics items. Against Locally through the real
swamp binary: a DNS zone, then an A record set `www` created (read back with its
address, TTL and FQDN), read, listed, deleted and synced, at Locally's
registered `dnsZones/A` version.

## 19. Provider methods with arguments (swamp-club#6183)

An operation with no modelled resource of its own namespace above it is a method
of that namespace's provider model (§16), its path parameters method arguments.
Two kinds, handed over by the nested step (§17) instead of left out:

- **No modelled resource above it:** Policy Insights' state queries
  (`policyStates/{policyStatesResource}/queryResults`, the parameter a choice of
  state), Compute's extension and edge-zone image catalog
  (`locations/{location}/edgeZones/{edgeZone}/publishers`), Advisor's
  configurations (no per-name GET, so no resource model).
- **The nearest model is another provider's:** Consumption and Cost Management
  queries under a Microsoft.Billing account
  (`/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances`),
  Sentinel's operations under a Log Analytics workspace (its resources are
  modelled at the scope path).

`providerTarget` names the namespace (after the last `/providers/`) and the type
its path names there, for the registration; a namespace with no provider model
gets one. Left out: an operation whose parameter spans segments
(`{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}`,
Authorization's role and deny assignments on any resource), since the runtime
fills one encoded segment per parameter.

Generated 2026-12-21: 31 provider models gain 210 methods, 7 extensions get a
provider model; none breaking. Through the real swamp binary against a fake ARM:
Consumption balances for a billing account and period (tenant path), Policy
Insights state query results for a VM (its resource ID filling a leading scope,
the state an argument) and Compute's edge-zone image publishers (location and
edge zone), each with its operation's own newest version, as no registration
listed them.

## 20. Resource types without a read (swamp-club#6185)

A resource type with no GET by name can't be a model: there is no state to read
back. Most are links between two resources (API Management's
`products/{productId}/apis/{apiId}`, `products/{productId}/groups/{groupId}`):
PUT and DELETE on the link, and a list on the parent. Their operations were
claimed by the skipped type, so the nested route (§17) left them out.
`releaseUnreadable` hands them to it as actions: methods of the nearest modelled
parent in their namespace, the link's name a method argument, else of their
namespace's provider model (§19). Only operations below a resource or at
provider level are released; status endpoints and the provider's operations list
stay out. A link created by a method is not stored as state; the parent is
re-read afterwards and its list shows the link.

Generated 2026-12-21: most of the 143 types skipped for want of a read are
modelled already from Swagger, which has their GET; the rest gave 8 models 13
methods. API Management products and groups, which could list and delete their
links, can now create them (`productApiCreateOrUpdate`,
`productGroupCreateOrUpdate`). Through the real swamp binary against a fake ARM:
a product's API link created, listed and deleted, the product re-read after each
change.

## 21. Path parameters that span segments (swamp-club#6190)

Azure's generic any-resource paths name the resource through parameters whose
value spans segments or is empty:
`.../providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments`,
where `parentResourcePath` is `servers/myserver` for a child resource and empty
for a top-level one (Swagger marks them `x-ms-skip-url-encoding`). The runtime
filled every parameter as one encoded segment and refused an empty one, so these
operations were left out (§19).

- **Descriptor.** `describeOperation` names such parameters in the operation's
  `spanArgs`: `parentResourcePath` always, and a `resourceType`, mid-path
  `scope`, `scopePath`, `resourceId` or `...Uri` only where it follows another
  parameter (the generic shape). After a literal segment such a parameter names
  one thing (ProviderHub's `resourcetypeRegistrations/{resourceType}`, Digital
  Twins' `privateLinkResources/{resourceId}`), and a namespace is always one
  segment. The IR does not carry the Swagger flag, so this is recognised by name
  and position. Each argument's description says it may contain `/`.
- **Runtime.** `fillPath` fills a span argument segment by segment, each
  encoded, `.` and `..` refused. Only `parentResourcePath` may be empty: its
  segment is then dropped from the template. Every other parameter keeps the
  one-segment rule (a `/` in a name stays `%2F`). The shared library changes, so
  every model is bumped once.

Generated 2026-12-21: 3 provider models gain 16 methods, chiefly Authorization's
`*ListForResource` on any resource (role assignments, permissions, policy
assignments, exemptions, enrollments). Azure's own history shows in the names:
`roleAssignmentsListForResource` is the older form with `parentResourcePath`
(last stable version 2015-07-01), and `roleAssignmentsListForResource2` the
current one (2022-04-01), which folds the parent path into `resourceType`.
Through the real swamp binary against a fake ARM: role assignments for a VM
(empty `parentResourcePath`), a SQL database (`servers/s1`), and the current
form with `resourceType` `servers/s1/databases`, each on the right path.
