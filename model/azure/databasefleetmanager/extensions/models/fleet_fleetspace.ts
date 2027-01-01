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

// Auto-generated extension model for @swamp/azure/databasefleetmanager/fleet-fleetspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DatabaseFleetManager/fleets/fleetspaces.
 *
 * A fleetspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces",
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
  "registerServer": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/registerServer",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "tierName",
        "wire": "tierName",
      },
      {
        "arg": "sourceSubscriptionId",
        "wire": "sourceSubscriptionId",
      },
      {
        "arg": "sourceResourceGroupName",
        "wire": "sourceResourceGroupName",
      },
      {
        "arg": "sourceServerName",
        "wire": "sourceServerName",
      },
      {
        "arg": "destinationTierOverrides",
        "wire": "destinationTierOverrides",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "unregister": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/unregister",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DatabaseFleetManager",
    "resourceType": "fleets/fleetspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "fleetspaceName": "name",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MainPrincipalInput = z.object({
  "login": z.string().describe(
    "Login name of the main principal. Set at create; cannot change.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Application Id of the main principal. Set at create; cannot change.",
  ).nullish(),
  "objectId": z.string().describe(
    "Object Id of the main principal. Set at create; cannot change.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Tenant Id of the main principal. Set at create; cannot change.",
  ).nullish(),
  "principalType": z.string().describe(
    "Principal type of the main principal. Known values: Application, User. Set at create; cannot change.",
  ).nullish(),
});

const FleetspacePropertiesInput = z.object({
  "capacityMax": z.number().int().describe(
    "Maximum number of vCores database fleet manager is allowed to provision in the fleetspace.",
  ).nullish(),
  "mainPrincipal": MainPrincipalInput.describe(
    "Main Microsoft Entra ID principal that has admin access to all databases in the fleetspace. Set at create; cannot change.",
  ).nullish(),
});

const MainPrincipalCreate: z.ZodType = z.object({
  "login": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "principalType": z.string().nullish(),
});

const FleetspacePropertiesCreate: z.ZodType = z.object({
  "capacityMax": z.number().int().nullish(),
  "mainPrincipal": MainPrincipalCreate.nullish(),
});

const FleetspacePropertiesUpdate: z.ZodType = z.object({
  "capacityMax": z.number().int().nullish(),
});

const DestinationTierOverrideInput = z.object({
  "resourceType": z.string().describe(
    "Resource type. Known values: Database, Pool. Set at create; cannot change.",
  ),
  "tierName": z.string().describe(
    "Destination tier name. Set at create; cannot change.",
  ),
  "resourceName": z.string().describe(
    "Resource name. Set at create; cannot change.",
  ),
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

const MainPrincipal = z.looseObject({
  "login": z.string().describe("Login name of the main principal.").nullish(),
  "applicationId": z.string().describe("Application Id of the main principal.")
    .nullish(),
  "objectId": z.string().describe("Object Id of the main principal.").nullish(),
  "tenantId": z.string().describe("Tenant Id of the main principal.").nullish(),
  "principalType": z.string().describe("Principal type of the main principal.")
    .nullish(),
});

const FleetspaceProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Accepted"),
  ]).describe("Fleetspace state.").nullish(),
  "capacityMax": z.number().int().describe(
    "Maximum number of vCores database fleet manager is allowed to provision in the fleetspace.",
  ).nullish(),
  "mainPrincipal": MainPrincipal.describe(
    "Main Microsoft Entra ID principal that has admin access to all databases in the fleetspace.",
  ).nullish(),
});

const Fleetspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the fleetspace.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FleetspaceProperties.describe("A Fleetspace properties.")
    .nullish(),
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
  "properties": FleetspacePropertiesInput.describe("A Fleetspace properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DatabaseFleetManager/fleets/fleetspaces. Registered at `@swamp/azure/databasefleetmanager/fleet-fleetspace`. */
export const model = {
  type: "@swamp/azure/databasefleetmanager/fleet-fleetspace",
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
        "Microsoft.DatabaseFleetManager/fleets/fleetspaces as last read from Azure",
      schema: Fleetspace,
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
      schema: Fleetspace,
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
      description: "Gets fleetspace resource.",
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
      description: "Modifies a fleetspace resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a fleetspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-fleetspace resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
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
    "registerServer": {
      description: "Migrates an existing logical server into fleet.",
      arguments: z.object({
        "tierName": z.string().describe(
          "Destination tier name. Set at create; cannot change.",
        ).nullish(),
        "sourceSubscriptionId": z.string().describe(
          "Source subscription id. Set at create; cannot change.",
        ).nullish(),
        "sourceResourceGroupName": z.string().describe(
          "Source resource group name. Set at create; cannot change.",
        ).nullish(),
        "sourceServerName": z.string().describe(
          "Source SQL Server name. Set at create; cannot change.",
        ).nullish(),
        "destinationTierOverrides": z.array(DestinationTierOverrideInput)
          .describe("Destination tier overrides. Set at create; cannot change.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["registerServer"],
          "registerServer",
          args,
          true,
        ),
    },
    "unregister": {
      description: "Unregisters all databases from a fleetspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unregister"],
          "unregister",
          args,
          true,
        ),
    },
  },
};
