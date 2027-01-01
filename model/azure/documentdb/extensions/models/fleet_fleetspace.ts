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

// Auto-generated extension model for @swamp/azure/documentdb/fleet-fleetspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/fleets/fleetspaces.
 *
 * An Azure Cosmos DB Fleetspace.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "fleets/fleetspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "fleetspaceName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-15",
        null,
      ],
      [
        "properties",
        "2025-10-15",
        null,
      ],
      [
        "properties.fleetspaceApiKind",
        "2025-10-15",
        null,
      ],
      [
        "properties.serviceTier",
        "2025-10-15",
        null,
      ],
      [
        "properties.dataRegions",
        "2025-10-15",
        null,
      ],
      [
        "properties.throughputPoolConfiguration",
        "2025-10-15",
        null,
      ],
      [
        "properties.throughputPoolConfiguration.minThroughput",
        "2025-10-15",
        null,
      ],
      [
        "properties.throughputPoolConfiguration.maxThroughput",
        "2025-10-15",
        null,
      ],
      [
        "properties.throughputPoolConfiguration.dedicatedRUs",
        "2026-03-15",
        null,
      ],
      [
        "properties.throughputPoolConfiguration.maxConsumableRUs",
        "2026-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FleetspacePropertiesThroughputPoolConfigurationInput = z.object({
  "minThroughput": z.number().int().describe("Minimum throughput for the pool.")
    .nullish(),
  "maxThroughput": z.number().int().describe("Maximum throughput for the pool.")
    .nullish(),
  "dedicatedRUs": z.number().int().describe(
    "Total dedicated throughput (RU/s) for fleetspace. Represents the sum of all manual provisioned throughput and all autoscale max RU/s across all shared throughput databases and dedicated throughput containers across all accounts in the fleetspace for 1 region.",
  ).nullish(),
  "maxConsumableRUs": z.number().int().describe(
    "Maximum consumable throughput (RU/s) for fleetspace. Represents the maximum throughput that resources in the fleetspace can consume from the fleetspace's pool in 1 region.",
  ).nullish(),
});

const FleetspacePropertiesInput = z.object({
  "fleetspaceApiKind": z.string().describe(
    "The kind of API this fleetspace belongs to. Acceptable values: 'NoSQL' Known values: NoSQL.",
  ).nullish(),
  "serviceTier": z.string().describe(
    "Service Tier for the fleetspace. GeneralPurpose types refers to single write region accounts that can be added to this fleetspace, whereas BusinessCritical refers to multi write region. Known values: GeneralPurpose, BusinessCritical.",
  ).nullish(),
  "dataRegions": z.array(z.string()).describe(
    "List of data regions assigned to the fleetspace. Eg [westus2]",
  ).nullish(),
  "throughputPoolConfiguration":
    FleetspacePropertiesThroughputPoolConfigurationInput.describe(
      "Configuration for throughput pool in the fleetspace.",
    ).nullish(),
});

const FleetspacePropertiesThroughputPoolConfigurationCreate: z.ZodType = z
  .object({
    "minThroughput": z.number().int().nullish(),
    "maxThroughput": z.number().int().nullish(),
    "dedicatedRUs": z.number().int().nullish(),
    "maxConsumableRUs": z.number().int().nullish(),
  });

const FleetspacePropertiesCreate: z.ZodType = z.object({
  "fleetspaceApiKind": z.string().nullish(),
  "serviceTier": z.string().nullish(),
  "dataRegions": z.array(z.string()).nullish(),
  "throughputPoolConfiguration":
    FleetspacePropertiesThroughputPoolConfigurationCreate.nullish(),
});

const FleetspacePropertiesThroughputPoolConfigurationUpdate: z.ZodType = z
  .object({
    "minThroughput": z.number().int().nullish(),
    "maxThroughput": z.number().int().nullish(),
    "dedicatedRUs": z.number().int().nullish(),
    "maxConsumableRUs": z.number().int().nullish(),
  });

const FleetspacePropertiesUpdate: z.ZodType = z.object({
  "fleetspaceApiKind": z.string().nullish(),
  "serviceTier": z.string().nullish(),
  "dataRegions": z.array(z.string()).nullish(),
  "throughputPoolConfiguration":
    FleetspacePropertiesThroughputPoolConfigurationUpdate.nullish(),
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

const FleetspacePropertiesThroughputPoolConfiguration = z.looseObject({
  "minThroughput": z.number().int().describe("Minimum throughput for the pool.")
    .nullish(),
  "maxThroughput": z.number().int().describe("Maximum throughput for the pool.")
    .nullish(),
  "dedicatedRUs": z.number().int().describe(
    "Total dedicated throughput (RU/s) for fleetspace. Represents the sum of all manual provisioned throughput and all autoscale max RU/s across all shared throughput databases and dedicated throughput containers across all accounts in the fleetspace for 1 region.",
  ).nullish(),
  "maxConsumableRUs": z.number().int().describe(
    "Maximum consumable throughput (RU/s) for fleetspace. Represents the maximum throughput that resources in the fleetspace can consume from the fleetspace's pool in 1 region.",
  ).nullish(),
});

const FleetspaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "A provisioning state of the Fleetspace.",
  ).nullish(),
  "fleetspaceApiKind": z.string().describe(
    "The kind of API this fleetspace belongs to. Acceptable values: 'NoSQL'",
  ).nullish(),
  "serviceTier": z.string().describe(
    "Service Tier for the fleetspace. GeneralPurpose types refers to single write region accounts that can be added to this fleetspace, whereas BusinessCritical refers to multi write region.",
  ).nullish(),
  "dataRegions": z.array(z.string()).describe(
    "List of data regions assigned to the fleetspace. Eg [westus2]",
  ).nullish(),
  "throughputPoolConfiguration": FleetspacePropertiesThroughputPoolConfiguration
    .describe("Configuration for throughput pool in the fleetspace.").nullish(),
});

const FleetspaceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Cosmos DB fleetspace name. Needs to be unique under a fleet.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FleetspaceProperties.describe(
    "Properties to update Azure Cosmos DB Fleetspace.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FleetspacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FleetspacePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-fleetspace (path parameter fleetspaceName).",
  ).optional(),
  "properties": FleetspacePropertiesInput.describe(
    "Properties to update Azure Cosmos DB Fleetspace.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/fleets/fleetspaces. Registered at `@swamp/azure/documentdb/fleet-fleetspace`. */
export const model = {
  type: "@swamp/azure/documentdb/fleet-fleetspace",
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
        "Microsoft.DocumentDB/fleets/fleetspaces as last read from Azure",
      schema: FleetspaceResource,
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
      description: "A fleet-fleetspace found by list, named from its ARM ID",
      schema: FleetspaceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-fleetspace, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Retrieves the properties of an existing Azure Cosmos DB fleetspace under a fleet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-fleetspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the properties of an existing Azure Cosmos DB fleetspace under a fleet.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB Fleetspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-fleetspace resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
  },
};
