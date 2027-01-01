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

// Auto-generated extension model for @swamp/azure/databasefleetmanager/fleet-fleetspace-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DatabaseFleetManager/fleets/fleetspaces/databases.
 *
 * A fleet database.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "list:listByFleetspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases",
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
        "arg": "$filter",
        "wire": "$filter",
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
  "changeTier": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}/changeTier",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetTierName",
        "wire": "targetTierName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "rename": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}/rename",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "newName",
        "wire": "newName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
    ],
  },
  "revert": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}/revert",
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
    "resourceType": "fleets/fleetspaces/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseFleetManager/fleets/{fleetName}/fleetspaces/{fleetspaceName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "fleetspaceName": "fleetspaceName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DatabaseIdentityInput = z.object({
  "resourceId": z.string().describe("Resource Id of the database identity.")
    .nullish(),
  "principalId": z.string().describe("Principal Id of the database identity.")
    .nullish(),
  "clientId": z.string().describe("Client Id of the database identity.")
    .nullish(),
});

const IdentityInput = z.object({
  "identityType": z.string().describe(
    "Identity type of the main principal. Known values: None, UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.array(DatabaseIdentityInput).describe(
    "User identity ids",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The federated client id for the SQL Database. It is used for cross tenant CMK scenario.",
  ).nullish(),
});

const TransparentDataEncryptionInput = z.object({
  "keyUri": z.string().describe("Customer Managed Key (CMK) Uri.").nullish(),
  "keys": z.array(z.string()).describe("Additional Keys").nullish(),
  "enableAutoRotation": z.boolean().describe("Enable key auto rotation")
    .nullish(),
});

const FleetDatabasePropertiesInput = z.object({
  "createMode": z.string().describe(
    "Create mode. Available options: Default - Create a database. Copy - Copy the source database (source database name must be specified) PointInTimeRestore - Create a database by restoring source database from a point in time (source database name and restore from time must be specified) Known values: Default, Copy, PointInTimeRestore. Set at create; cannot change.",
  ).nullish(),
  "tierName": z.string().describe(
    "Name of the tier this database belongs to. Set at create; cannot change.",
  ).nullish(),
  "restoreFromTime": z.string().describe(
    "Restore from time when CreateMode is PointInTimeRestore. Set at create; cannot change.",
  ).nullish(),
  "sourceDatabaseName": z.string().describe(
    "Source database name used when CreateMode is Copy or PointInTimeRestore. Set at create; cannot change.",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "Additional database properties to be applied as the underlying database resource tags.",
  ).nullish(),
  "identity": IdentityInput.describe("Identity property.").nullish(),
  "transparentDataEncryption": TransparentDataEncryptionInput.describe(
    "Transparent Data Encryption properties",
  ).nullish(),
  "collation": z.string().describe(
    "Database collation. Set at create; cannot change.",
  ).nullish(),
});

const DatabaseIdentityCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentities": z.array(DatabaseIdentityCreate).nullish(),
  "federatedClientId": z.string().nullish(),
});

const TransparentDataEncryptionCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
  "keys": z.array(z.string()).nullish(),
  "enableAutoRotation": z.boolean().nullish(),
});

const FleetDatabasePropertiesCreate: z.ZodType = z.object({
  "createMode": z.string().nullish(),
  "tierName": z.string().nullish(),
  "restoreFromTime": z.string().nullish(),
  "sourceDatabaseName": z.string().nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityCreate.nullish(),
  "transparentDataEncryption": TransparentDataEncryptionCreate.nullish(),
  "collation": z.string().nullish(),
});

const DatabaseIdentityUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentities": z.array(DatabaseIdentityUpdate).nullish(),
  "federatedClientId": z.string().nullish(),
});

const TransparentDataEncryptionUpdate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
  "keys": z.array(z.string()).nullish(),
  "enableAutoRotation": z.boolean().nullish(),
});

const FleetDatabasePropertiesUpdate: z.ZodType = z.object({
  "resourceTags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
  "transparentDataEncryption": TransparentDataEncryptionUpdate.nullish(),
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

const DatabaseIdentity = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the database identity.")
    .nullish(),
  "principalId": z.string().describe("Principal Id of the database identity.")
    .nullish(),
  "clientId": z.string().describe("Client Id of the database identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "identityType": z.string().describe("Identity type of the main principal.")
    .nullish(),
  "userAssignedIdentities": z.array(DatabaseIdentity).describe(
    "User identity ids",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The federated client id for the SQL Database. It is used for cross tenant CMK scenario.",
  ).nullish(),
});

const TransparentDataEncryption = z.looseObject({
  "keyUri": z.string().describe("Customer Managed Key (CMK) Uri.").nullish(),
  "keys": z.array(z.string()).describe("Additional Keys").nullish(),
  "enableAutoRotation": z.boolean().describe("Enable key auto rotation")
    .nullish(),
});

const FleetDatabaseProperties = z.looseObject({
  "originalDatabaseId": z.string().describe(
    "Resource identifier for the underlying database resource.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Accepted"),
  ]).describe("Database state.").nullish(),
  "createMode": z.string().describe(
    "Create mode. Available options: Default - Create a database. Copy - Copy the source database (source database name must be specified) PointInTimeRestore - Create a database by restoring source database from a point in time (source database name and restore from time must be specified)",
  ).nullish(),
  "tierName": z.string().describe("Name of the tier this database belongs to.")
    .nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string to connect to the database with.",
  ).nullish(),
  "recoverable": z.boolean().describe("If true, database is recoverable.")
    .nullish(),
  "restoreFromTime": z.string().describe(
    "Restore from time when CreateMode is PointInTimeRestore.",
  ).nullish(),
  "earliestRestoreTime": z.string().describe("Earliest restore time.")
    .nullish(),
  "latestRestoreTime": z.string().describe("Latest restore time.").nullish(),
  "backupRetentionDays": z.number().int().describe("Backup retention in days.")
    .nullish(),
  "databaseSizeGbMax": z.number().int().describe("Maximum database size in Gb.")
    .nullish(),
  "sourceDatabaseName": z.string().describe(
    "Source database name used when CreateMode is Copy or PointInTimeRestore.",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "Additional database properties to be applied as the underlying database resource tags.",
  ).nullish(),
  "identity": Identity.describe("Identity property.").nullish(),
  "transparentDataEncryption": TransparentDataEncryption.describe(
    "Transparent Data Encryption properties",
  ).nullish(),
  "collation": z.string().describe("Database collation.").nullish(),
});

const FleetDatabase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the database.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FleetDatabaseProperties.describe("Fleet database properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FleetDatabasePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FleetDatabasePropertiesUpdate.nullish(),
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
  "fleetspaceName": z.string().describe("Path parameter fleetspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the fleet-fleetspace-database (path parameter databaseName).",
  ).optional(),
  "properties": FleetDatabasePropertiesInput.describe(
    "Fleet database properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DatabaseFleetManager/fleets/fleetspaces/databases. Registered at `@swamp/azure/databasefleetmanager/fleet-fleetspace-database`. */
export const model = {
  type: "@swamp/azure/databasefleetmanager/fleet-fleetspace-database",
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
        "Microsoft.DatabaseFleetManager/fleets/fleetspaces/databases as last read from Azure",
      schema: FleetDatabase,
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
        "A fleet-fleetspace-database found by list, named from its ARM ID",
      schema: FleetDatabase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-fleetspace-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a fleet database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-fleetspace-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a fleet database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a fleet database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-fleetspace-database resources; each is stored as an item named from its ARM ID. Operations: listByFleetspace.",
      arguments: z.object({
        listOperation: z.enum(["listByFleetspace"]).default("listByFleetspace")
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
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
    "changeTier": {
      description: "Moves database to a different tier.",
      arguments: z.object({
        "targetTierName": z.string().describe(
          "A target tier name. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeTier"],
          "changeTier",
          args,
          true,
        ),
    },
    "rename": {
      description: "Renames a database.",
      arguments: z.object({
        "newName": z.string().describe(
          "New database name. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rename"], "rename", args, true),
    },
    "revert": {
      description: "Revert a database transparent data encryption (TDE).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revert"], "revert", args, true),
    },
  },
};
