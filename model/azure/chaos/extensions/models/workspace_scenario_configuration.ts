// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated extension model for @swamp/azure/chaos/workspace-scenario-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/workspaces/scenarios/configurations.
 *
 * Model that represents the scenario.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
    "headers": [
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}/execute",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "fixResourcePermissions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}/fixResourcePermissions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "whatIf",
        "wire": "whatIf",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "workspaces/scenarios/configurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/configurations/{scenarioConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "scenarioName": "scenarioName",
      "scenarioConfigurationName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.exclusions",
        null,
        "2026-11-01",
      ],
      [
        "properties.filters",
        null,
        "2026-11-01",
      ],
      [
        "properties.resourceTargeting",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyValuePairInput = z.object({
  "key": z.string().describe("The name of the setting for the action."),
  "value": z.string().describe("The value of the setting for the action."),
});

const ConfigurationExclusionsInput = z.object({
  "resources": z.array(z.string()).describe(
    "Array of specific resource IDs to exclude from fault injection.",
  ).nullish(),
  "tags": z.array(KeyValuePairInput).describe(
    "Array of tag key-value pairs. Resources with matching tags are excluded.",
  ).nullish(),
  "types": z.array(z.string()).describe(
    "Array of resource types. All resources of these types are excluded.",
  ).nullish(),
});

const ConfigurationFiltersInput = z.object({
  "locations": z.array(z.string()).describe(
    "Array of Azure location strings. Only resources in these locations are included.\n\nNull or omitted means all locations (no filter). Empty array means include nothing.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'Array of availability zone identifiers ("1", "2", "3", "zone-redundant").\nOnly resources whose zones intersect this list are included.\n\nNull or omitted means all zones (including non-zonal). Empty array means include nothing.\n\nMutually exclusive with `physicalZones` — set one or the other, not both.',
  ).nullish(),
  "physicalZones": z.array(z.string()).describe(
    'Array of physical availability zone identifiers in `{region}-az{N}` format\n(e.g., `"westus2-az1"`). Only resources in the corresponding logical zone\nfor each subscription are included.\n\nAt execution time, each physical zone is resolved to per-subscription\nlogical zones via the Azure locations API. The resolved mapping is surfaced\non the scenario run response (`zoneResolution`).\n\nNull or omitted means physical zone targeting is not used.\nOnly one physical zone is supported in preview.\n\nMutually exclusive with `zones` — set one or the other, not both.',
  ).nullish(),
});

const ResourceTargetingCriteriaInput = z.object({
  "locations": z.array(z.string()).describe(
    'Array of Azure location strings (e.g., "eastus", "westeurope", "global").\nCase-insensitive, normalized form only (e.g., "eastus" not "East US").',
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'Array of logical availability zone identifiers (e.g., "1", "2", "3", "zone-redundant").\n\nMutually exclusive with `physicalZones` — set one or the other, not both.\nWhen set, `locations` must also be set on the same side (zone IDs are only meaningful within a region).',
  ).nullish(),
  "physicalZones": z.array(z.string()).describe(
    'Array of physical datacenter zone identifiers in `{region}-az{N}` format\n(e.g., "westus2-az1"). Resolved to logical zones per-subscription at execution time.\n\nMutually exclusive with `zones` — set one or the other, not both.',
  ).nullish(),
  "types": z.array(z.string()).describe(
    'Array of Azure resource type strings (e.g., "Microsoft.Compute/virtualMachines").\nCase-insensitive equality. Supports trailing wildcard (e.g., "Microsoft.Compute/*").',
  ).nullish(),
  "tags": z.array(KeyValuePairInput).describe(
    'Array of tag key-value pairs for filtering by Azure resource tags.\nKey and value are matched case-insensitively. Use "*" as value to match any value for a key.',
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "Array of fully qualified Azure resource IDs. Case-insensitive equality.",
  ).nullish(),
});

const ResourceTargetingInput = z.object({
  "include": ResourceTargetingCriteriaInput.describe(
    "Inclusion criteria. Resources must match ALL active dimensions to be candidates.\nNull or omitted means no inclusion filtering (all resources are candidates).",
  ).nullish(),
  "exclude": ResourceTargetingCriteriaInput.describe(
    "Exclusion criteria. Resources matching ANY active dimension are removed.\nNull or omitted means no exclusions applied.",
  ).nullish(),
});

const ScenarioConfigurationPropertiesInput = z.object({
  "scenarioId": z.string().describe(
    "Resource ID of the scenario this configuration applies to.",
  ),
  "parameters": z.array(KeyValuePairInput).describe(
    "Runtime parameter values for the scenario. Keys must match parameter names defined in the scenario.",
  ).nullish(),
  "exclusions": ConfigurationExclusionsInput.describe(
    "Exclusion criteria for protecting resources from fault injection.",
  ).nullish(),
  "filters": ConfigurationFiltersInput.describe(
    "Filter criteria used to constrain which discovered resources participate in fault injection.",
  ).nullish(),
  "resourceTargeting": ResourceTargetingInput.describe(
    "Unified resource targeting policy that controls which discovered resources participate\nin fault injection. Replaces the separate `exclusions` and `filters` properties with\nsymmetric include/exclude criteria.\n\nInclude uses AND logic — a resource must match ALL active include dimensions.\nExclude uses OR logic — a resource is removed if it matches ANY exclude dimension.\nWhen include and exclude conflict on the same resource, exclude wins.\n\nNull or omitted means all discovered resources participate (no targeting constraints).",
  ).nullish(),
});

const KeyValuePairCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConfigurationExclusionsCreate: z.ZodType = z.object({
  "resources": z.array(z.string()).nullish(),
  "tags": z.array(KeyValuePairCreate).nullish(),
  "types": z.array(z.string()).nullish(),
});

const ConfigurationFiltersCreate: z.ZodType = z.object({
  "locations": z.array(z.string()).nullish(),
  "zones": z.array(z.string()).nullish(),
  "physicalZones": z.array(z.string()).nullish(),
});

const ResourceTargetingCriteriaCreate: z.ZodType = z.object({
  "locations": z.array(z.string()).nullish(),
  "zones": z.array(z.string()).nullish(),
  "physicalZones": z.array(z.string()).nullish(),
  "types": z.array(z.string()).nullish(),
  "tags": z.array(KeyValuePairCreate).nullish(),
  "resources": z.array(z.string()).nullish(),
});

const ResourceTargetingCreate: z.ZodType = z.object({
  "include": ResourceTargetingCriteriaCreate.nullish(),
  "exclude": ResourceTargetingCriteriaCreate.nullish(),
});

const ScenarioConfigurationPropertiesCreate: z.ZodType = z.object({
  "scenarioId": z.string().nullish(),
  "parameters": z.array(KeyValuePairCreate).nullish(),
  "exclusions": ConfigurationExclusionsCreate.nullish(),
  "filters": ConfigurationFiltersCreate.nullish(),
  "resourceTargeting": ResourceTargetingCreate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const KeyValuePair = z.looseObject({
  "key": z.string().describe("The name of the setting for the action.")
    .nullish(),
  "value": z.string().describe("The value of the setting for the action.")
    .nullish(),
});

const ConfigurationExclusions = z.looseObject({
  "resources": z.array(z.string()).describe(
    "Array of specific resource IDs to exclude from fault injection.",
  ).nullish(),
  "tags": z.array(KeyValuePair).describe(
    "Array of tag key-value pairs. Resources with matching tags are excluded.",
  ).nullish(),
  "types": z.array(z.string()).describe(
    "Array of resource types. All resources of these types are excluded.",
  ).nullish(),
});

const ConfigurationFilters = z.looseObject({
  "locations": z.array(z.string()).describe(
    "Array of Azure location strings. Only resources in these locations are included.\n\nNull or omitted means all locations (no filter). Empty array means include nothing.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'Array of availability zone identifiers ("1", "2", "3", "zone-redundant").\nOnly resources whose zones intersect this list are included.\n\nNull or omitted means all zones (including non-zonal). Empty array means include nothing.\n\nMutually exclusive with `physicalZones` — set one or the other, not both.',
  ).nullish(),
  "physicalZones": z.array(z.string()).describe(
    'Array of physical availability zone identifiers in `{region}-az{N}` format\n(e.g., `"westus2-az1"`). Only resources in the corresponding logical zone\nfor each subscription are included.\n\nAt execution time, each physical zone is resolved to per-subscription\nlogical zones via the Azure locations API. The resolved mapping is surfaced\non the scenario run response (`zoneResolution`).\n\nNull or omitted means physical zone targeting is not used.\nOnly one physical zone is supported in preview.\n\nMutually exclusive with `zones` — set one or the other, not both.',
  ).nullish(),
});

const ResourceTargetingCriteria = z.looseObject({
  "locations": z.array(z.string()).describe(
    'Array of Azure location strings (e.g., "eastus", "westeurope", "global").\nCase-insensitive, normalized form only (e.g., "eastus" not "East US").',
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'Array of logical availability zone identifiers (e.g., "1", "2", "3", "zone-redundant").\n\nMutually exclusive with `physicalZones` — set one or the other, not both.\nWhen set, `locations` must also be set on the same side (zone IDs are only meaningful within a region).',
  ).nullish(),
  "physicalZones": z.array(z.string()).describe(
    'Array of physical datacenter zone identifiers in `{region}-az{N}` format\n(e.g., "westus2-az1"). Resolved to logical zones per-subscription at execution time.\n\nMutually exclusive with `zones` — set one or the other, not both.',
  ).nullish(),
  "types": z.array(z.string()).describe(
    'Array of Azure resource type strings (e.g., "Microsoft.Compute/virtualMachines").\nCase-insensitive equality. Supports trailing wildcard (e.g., "Microsoft.Compute/*").',
  ).nullish(),
  "tags": z.array(KeyValuePair).describe(
    'Array of tag key-value pairs for filtering by Azure resource tags.\nKey and value are matched case-insensitively. Use "*" as value to match any value for a key.',
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "Array of fully qualified Azure resource IDs. Case-insensitive equality.",
  ).nullish(),
});

const ResourceTargeting = z.looseObject({
  "include": ResourceTargetingCriteria.describe(
    "Inclusion criteria. Resources must match ALL active dimensions to be candidates.\nNull or omitted means no inclusion filtering (all resources are candidates).",
  ).nullish(),
  "exclude": ResourceTargetingCriteria.describe(
    "Exclusion criteria. Resources matching ANY active dimension are removed.\nNull or omitted means no exclusions applied.",
  ).nullish(),
});

const ScenarioConfigurationProperties = z.looseObject({
  "scenarioId": z.string().describe(
    "Resource ID of the scenario this configuration applies to.",
  ).nullish(),
  "parameters": z.array(KeyValuePair).describe(
    "Runtime parameter values for the scenario. Keys must match parameter names defined in the scenario.",
  ).nullish(),
  "exclusions": ConfigurationExclusions.describe(
    "Exclusion criteria for protecting resources from fault injection.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Running"),
  ]).describe("Most recent provisioning state for the given scenario resource.")
    .nullish(),
  "filters": ConfigurationFilters.describe(
    "Filter criteria used to constrain which discovered resources participate in fault injection.",
  ).nullish(),
  "resourceTargeting": ResourceTargeting.describe(
    "Unified resource targeting policy that controls which discovered resources participate\nin fault injection. Replaces the separate `exclusions` and `filters` properties with\nsymmetric include/exclude criteria.\n\nInclude uses AND logic — a resource must match ALL active include dimensions.\nExclude uses OR logic — a resource is removed if it matches ANY exclude dimension.\nWhen include and exclude conflict on the same resource, exclude wins.\n\nNull or omitted means all discovered resources participate (no targeting constraints).",
  ).nullish(),
});

const ScenarioConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the scenario definition.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScenarioConfigurationProperties.describe(
    "The properties of scenario definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScenarioConfigurationPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "scenarioName": z.string().describe("Path parameter scenarioName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-scenario-configuration (path parameter scenarioConfigurationName).",
  ).optional(),
  "properties": ScenarioConfigurationPropertiesInput.describe(
    "The properties of scenario definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Chaos/workspaces/scenarios/configurations. Registered at `@swamp/azure/chaos/workspace-scenario-configuration`. */
export const model = {
  type: "@swamp/azure/chaos/workspace-scenario-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Chaos/workspaces/scenarios/configurations as last read from Azure",
      schema: ScenarioConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A workspace-scenario-configuration found by list, named from its ARM ID",
      schema: ScenarioConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-scenario-configuration, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-None-Match": z.string().describe(
          "Use '*' to create the resource only if it does not exist. If the resource exists, the request fails with HTTP 412 and error code PreconditionFailed in the standard Azure error body. A failed condition starts no resource change or asynchronous operation. Omit both condition headers for an unconditional create or update. Other effective conditions must be honored if supported or rejected with 412 if they cannot be verified; they must not be silently ignored. This contract does not introduce entity-tag matching.",
        ).optional(),
        "If-Match": z.string().describe(
          "Use '*' to update the resource only if it exists. If the resource does not exist, the request fails with HTTP 412 and error code PreconditionFailed in the standard Azure error body. A failed condition starts no resource change or asynchronous operation. Omit both condition headers for an unconditional create or update. Other effective conditions must be honored if supported or rejected with 412 if they cannot be verified; they must not be silently ignored. This contract does not introduce entity-tag matching.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get a scenario definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-scenario-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a scenario definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-scenario-configuration resources; each is stored as an item named from its ARM ID. Operations: listAll.",
      arguments: z.object({
        listOperation: z.enum(["listAll"]).default("listAll")
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
    "execute": {
      description:
        "Execute the scenario execution with the given scenario configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "validate": {
      description: "Validate the given scenario configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "fixResourcePermissions": {
      description:
        "Fixes resource permissions for the given scenario configuration.",
      arguments: z.object({
        "whatIf": z.boolean().describe(
          'Optional value that indicates whether to run a "dry run" of fixing resource permissions.',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fixResourcePermissions"],
          "fixResourcePermissions",
          args,
          true,
        ),
    },
  },
};
