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

// Auto-generated extension model for @swamp/azure/cloudhealth/healthmodel-discoveryrule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CloudHealth/healthmodels/discoveryrules.
 *
 * A discovery rule which automatically finds entities and relationships in a health model based on an Azure Resource Graph query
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/discoveryrules/{discoveryRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/discoveryrules/{discoveryRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/discoveryrules/{discoveryRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "list:listByHealthModel": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/discoveryrules",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CloudHealth",
    "resourceType": "healthmodels/discoveryrules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/discoveryrules/{discoveryRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "healthModelName": "healthModelName",
      "discoveryRuleName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.addResourceHealthSignal",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiscoveryRuleSpecificationInput = z.looseObject({
  "kind": z.string().describe(
    "Kind of the discovery rule specification Known values: ResourceGraphQuery, ApplicationInsightsTopology.",
  ),
});

const DiscoveryRulePropertiesInput = z.object({
  "displayName": z.string().describe("Display name").nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying Azure Resource Graph. The same authentication setting will also be assigned to any discovered entities.",
  ),
  "discoverRelationships": z.string().describe(
    "Whether to create relationships between the discovered entities based on a set of built-in rules. These relationships cannot be manually deleted. Known values: Enabled, Disabled.",
  ),
  "addRecommendedSignals": z.string().describe(
    "Whether to add all recommended signals to the discovered entities. Known values: Enabled, Disabled.",
  ),
  "specification": DiscoveryRuleSpecificationInput.describe(
    "Specification of the discovery rule defining how entities are discovered.",
  ),
  "addResourceHealthSignal": z.string().describe(
    "Whether to automatically add a signal for the Azure resource's availability state from Azure Resource Health to the discovered entities. Defaults to `Enabled`: discovery rules updated via this API version without setting this field will begin emitting a Resource Health availability signal. Pass `Disabled` to preserve pre-`2026-05-01-preview` behavior. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ResourceGraphQuerySpecificationCreate: z.ZodType = z.object({
  "kind": z.literal("ResourceGraphQuery"),
  "resourceGraphQuery": z.string().nullish(),
});

const ApplicationInsightsTopologySpecificationCreate: z.ZodType = z.object({
  "kind": z.literal("ApplicationInsightsTopology"),
  "applicationInsightsResourceId": z.string().nullish(),
});

const DiscoveryRuleSpecificationCreate: z.ZodType = z.union([
  ResourceGraphQuerySpecificationCreate,
  ApplicationInsightsTopologySpecificationCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const DiscoveryRulePropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "authenticationSetting": z.string().nullish(),
  "discoverRelationships": z.string().nullish(),
  "addRecommendedSignals": z.string().nullish(),
  "specification": DiscoveryRuleSpecificationCreate.nullish(),
  "addResourceHealthSignal": z.string().nullish(),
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

const DiscoveryRuleSpecification = z.looseObject({
  "kind": z.string().describe("Kind of the discovery rule specification")
    .nullish(),
});

const DiscoveryError = z.looseObject({
  "message": z.string().describe("Error message").nullish(),
  "context": z.array(z.string()).describe(
    "Additional context information, like resource IDs or query details",
  ).nullish(),
});

const DiscoveryRuleProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying Azure Resource Graph. The same authentication setting will also be assigned to any discovered entities.",
  ).nullish(),
  "discoverRelationships": z.string().describe(
    "Whether to create relationships between the discovered entities based on a set of built-in rules. These relationships cannot be manually deleted.",
  ).nullish(),
  "addRecommendedSignals": z.string().describe(
    "Whether to add all recommended signals to the discovered entities.",
  ).nullish(),
  "specification": DiscoveryRuleSpecification.describe(
    "Specification of the discovery rule defining how entities are discovered.",
  ).nullish(),
  "addResourceHealthSignal": z.string().describe(
    "Whether to automatically add a signal for the Azure resource's availability state from Azure Resource Health to the discovered entities. Defaults to `Enabled`: discovery rules updated via this API version without setting this field will begin emitting a Resource Health availability signal. Pass `Disabled` to preserve pre-`2026-05-01-preview` behavior.",
  ).nullish(),
  "error": DiscoveryError.describe(
    "Error details if the last discovery operation failed.",
  ).nullish(),
  "entityName": z.string().describe(
    "Name of the entity which represents the discovery rule. Note: It might take a few minutes after creating the discovery rule until the entity is created.",
  ).nullish(),
});

const DiscoveryRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the discovery rule. Must be unique within a health model.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiscoveryRuleProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DiscoveryRulePropertiesCreate.nullish(),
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
  "healthModelName": z.string().describe("Path parameter healthModelName.")
    .optional(),
  "name": z.string().describe(
    "Name of the healthmodel-discoveryrule (path parameter discoveryRuleName).",
  ).optional(),
  "properties": DiscoveryRulePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CloudHealth/healthmodels/discoveryrules. Registered at `@swamp/azure/cloudhealth/healthmodel-discoveryrule`. */
export const model = {
  type: "@swamp/azure/cloudhealth/healthmodel-discoveryrule",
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
        "Microsoft.CloudHealth/healthmodels/discoveryrules as last read from Azure",
      schema: DiscoveryRule,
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
        "A healthmodel-discoveryrule found by list, named from its ARM ID",
      schema: DiscoveryRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the healthmodel-discoveryrule, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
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
      description: "Get a DiscoveryRule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the healthmodel-discoveryrule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DiscoveryRule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List healthmodel-discoveryrule resources; each is stored as an item named from its ARM ID. Operations: listByHealthModel.",
      arguments: z.object({
        listOperation: z.enum(["listByHealthModel"]).default(
          "listByHealthModel",
        )
          .describe("Which list operation to call"),
        "timestamp": z.string().describe(
          "Timestamp to use for the operation. When specified, the version of the resource at this point in time is retrieved. If not specified, the latest version is used.",
        ).optional(),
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
  },
};
