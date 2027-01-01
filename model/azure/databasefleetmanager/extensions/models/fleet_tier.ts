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

// Auto-generated extension model for @swamp/azure/databasefleetmanager/fleet-tier
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DatabaseFleetManager/fleets/tiers.
 *
 * A SQL Database Fleet tier.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}/disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DatabaseFleetManager",
    "resourceType": "fleets/tiers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/tiers/{tierName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "tierName": "name",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FleetTierPropertiesInput = z.object({
  "serverless": z.boolean().describe(
    "If true, serverless resources are provisioned in the tier. Set at create; cannot change.",
  ).nullish(),
  "pooled": z.boolean().describe(
    "If true, databases are pooled. Set at create; cannot change.",
  ).nullish(),
  "serviceTier": z.string().describe(
    "Service tier of provisioned resources. Supported values: GeneralPurpose, Hyperscale. Set at create; cannot change.",
  ).nullish(),
  "family": z.string().describe(
    "Family of provisioned resources, for example Gen5. Set at create; cannot change.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Capacity of provisioned resources in the tier, in units matching the specified service tier, for example vCore for GeneralPurpose. Set at create; cannot change.",
  ).nullish(),
  "poolNumOfDatabasesMax": z.number().int().describe(
    "Maximum number of databases per pool.",
  ).nullish(),
  "highAvailabilityReplicaCount": z.number().int().describe(
    "Number of high availability replicas for databases in this tier. Set at create; cannot change.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "Enable zone redundancy for all databases in this tier. Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "databaseCapacityMin": z.number().describe(
    "Minimum allocated capacity per database, in units matching the specified service tier. Set at create; cannot change.",
  ).nullish(),
  "databaseCapacityMax": z.number().describe(
    "Maximum allocated capacity per database, in units matching the specified service tier. Set at create; cannot change.",
  ).nullish(),
  "databaseSizeGbMax": z.number().int().describe(
    "Maximum database size in Gb. Set at create; cannot change.",
  ).nullish(),
});

const FleetTierPropertiesCreate: z.ZodType = z.object({
  "serverless": z.boolean().nullish(),
  "pooled": z.boolean().nullish(),
  "serviceTier": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "poolNumOfDatabasesMax": z.number().int().nullish(),
  "highAvailabilityReplicaCount": z.number().int().nullish(),
  "zoneRedundancy": z.string().nullish(),
  "databaseCapacityMin": z.number().nullish(),
  "databaseCapacityMax": z.number().nullish(),
  "databaseSizeGbMax": z.number().int().nullish(),
});

const FleetTierPropertiesUpdate: z.ZodType = z.object({
  "poolNumOfDatabasesMax": z.number().int().nullish(),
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

const FleetTierProperties = z.looseObject({
  "disabled": z.boolean().describe("If true, tier is disabled.").nullish(),
  "serverless": z.boolean().describe(
    "If true, serverless resources are provisioned in the tier.",
  ).nullish(),
  "pooled": z.boolean().describe("If true, databases are pooled.").nullish(),
  "serviceTier": z.string().describe(
    "Service tier of provisioned resources. Supported values: GeneralPurpose, Hyperscale.",
  ).nullish(),
  "family": z.string().describe(
    "Family of provisioned resources, for example Gen5.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Capacity of provisioned resources in the tier, in units matching the specified service tier, for example vCore for GeneralPurpose.",
  ).nullish(),
  "poolNumOfDatabasesMax": z.number().int().describe(
    "Maximum number of databases per pool.",
  ).nullish(),
  "highAvailabilityReplicaCount": z.number().int().describe(
    "Number of high availability replicas for databases in this tier.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "Enable zone redundancy for all databases in this tier.",
  ).nullish(),
  "databaseCapacityMin": z.number().describe(
    "Minimum allocated capacity per database, in units matching the specified service tier.",
  ).nullish(),
  "databaseCapacityMax": z.number().describe(
    "Maximum allocated capacity per database, in units matching the specified service tier.",
  ).nullish(),
  "databaseSizeGbMax": z.number().int().describe("Maximum database size in Gb.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Accepted"),
  ]).describe("Provisioning state.").nullish(),
});

const FleetTier = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the tier.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FleetTierProperties.describe("A Fleet tier properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FleetTierPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FleetTierPropertiesUpdate.nullish(),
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
    "Name of the fleet-tier (path parameter tierName).",
  ).optional(),
  "properties": FleetTierPropertiesInput.describe("A Fleet tier properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DatabaseFleetManager/fleets/tiers. Registered at `@swamp/azure/databasefleetmanager/fleet-tier`. */
export const model = {
  type: "@swamp/azure/databasefleetmanager/fleet-tier",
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
        "Microsoft.DatabaseFleetManager/fleets/tiers as last read from Azure",
      schema: FleetTier,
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
      description: "A fleet-tier found by list, named from its ARM ID",
      schema: FleetTier,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-tier, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a tier resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-tier is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a tier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a tier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-tier resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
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
    "disable": {
      description: "Disables a tier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
  },
};
