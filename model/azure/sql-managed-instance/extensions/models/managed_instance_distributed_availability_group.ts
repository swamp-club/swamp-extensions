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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance-distributed-availability-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances/distributedAvailabilityGroups.
 *
 * Distributed availability group between box and Sql Managed Instance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
  },
  "list:listByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverType",
        "wire": "failoverType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
    ],
  },
  "setRole": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}/setRole",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceRole",
        "wire": "instanceRole",
      },
      {
        "arg": "roleChangeType",
        "wire": "roleChangeType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances/distributedAvailabilityGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/distributedAvailabilityGroups/{distributedAvailabilityGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "managedInstanceName",
      "distributedAvailabilityGroupName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.replicationMode",
        "2021-11-01",
        null,
      ],
      [
        "properties.partnerAvailabilityGroupName",
        "2023-08-01",
        null,
      ],
      [
        "properties.partnerEndpoint",
        "2023-08-01",
        null,
      ],
      [
        "properties.instanceLinkRole",
        "2023-08-01",
        null,
      ],
      [
        "properties.instanceAvailabilityGroupName",
        "2023-08-01",
        null,
      ],
      [
        "properties.failoverMode",
        "2023-08-01",
        null,
      ],
      [
        "properties.seedingMode",
        "2023-08-01",
        null,
      ],
      [
        "properties.linkMode",
        "2025-08-01-preview",
        null,
      ],
      [
        "properties.databases",
        "2023-08-01",
        null,
      ],
      [
        "properties.databases[].databaseName",
        "2023-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DistributedAvailabilityGroupDatabaseInput = z.object({
  "databaseName": z.string().describe("The name of the database in link")
    .nullish(),
});

const DistributedAvailabilityGroupPropertiesInput = z.object({
  "replicationMode": z.string().describe(
    "Replication mode of the link Known values: Async, Sync.",
  ).nullish(),
  "partnerAvailabilityGroupName": z.string().describe(
    "SQL server side availability group name",
  ).nullish(),
  "partnerEndpoint": z.string().describe(
    "SQL server side endpoint - IP or DNS resolvable name",
  ).nullish(),
  "instanceLinkRole": z.string().describe(
    "Managed instance side link role Known values: Primary, Secondary.",
  ).nullish(),
  "instanceAvailabilityGroupName": z.string().describe(
    "Managed instance side availability group name",
  ).nullish(),
  "failoverMode": z.string().describe(
    "The link failover mode - can be Manual if intended to be used for two-way failover with a supported SQL Server, or None for one-way failover to Azure. Known values: None, Manual.",
  ).nullish(),
  "seedingMode": z.string().describe(
    "Database seeding mode – can be Automatic (default), or Manual for supported scenarios. Known values: Automatic, Manual.",
  ).nullish(),
  "linkMode": z.string().describe(
    "Specifies whether the link operates in single-database or multi-database mode. Known values: SingleDatabase, MultiDatabase.",
  ).nullish(),
  "databases": z.array(DistributedAvailabilityGroupDatabaseInput).describe(
    "Databases in the distributed availability group",
  ).nullish(),
});

const DistributedAvailabilityGroupDatabaseCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
});

const DistributedAvailabilityGroupPropertiesCreate: z.ZodType = z.object({
  "replicationMode": z.string().nullish(),
  "partnerAvailabilityGroupName": z.string().nullish(),
  "partnerEndpoint": z.string().nullish(),
  "instanceLinkRole": z.string().nullish(),
  "instanceAvailabilityGroupName": z.string().nullish(),
  "failoverMode": z.string().nullish(),
  "seedingMode": z.string().nullish(),
  "linkMode": z.string().nullish(),
  "databases": z.array(DistributedAvailabilityGroupDatabaseCreate).nullish(),
});

const DistributedAvailabilityGroupDatabaseUpdate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
});

const DistributedAvailabilityGroupPropertiesUpdate: z.ZodType = z.object({
  "replicationMode": z.string().nullish(),
  "partnerAvailabilityGroupName": z.string().nullish(),
  "partnerEndpoint": z.string().nullish(),
  "instanceLinkRole": z.string().nullish(),
  "instanceAvailabilityGroupName": z.string().nullish(),
  "failoverMode": z.string().nullish(),
  "seedingMode": z.string().nullish(),
  "linkMode": z.string().nullish(),
  "databases": z.array(DistributedAvailabilityGroupDatabaseUpdate).nullish(),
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

const CertificateInfo = z.looseObject({
  "certificateName": z.string().describe("The certificate name").nullish(),
  "expiryDate": z.string().describe("The certificate expiry date").nullish(),
});

const DistributedAvailabilityGroupDatabase = z.looseObject({
  "databaseName": z.string().describe("The name of the database in link")
    .nullish(),
  "instanceReplicaId": z.string().describe("Managed instance replica id")
    .nullish(),
  "partnerReplicaId": z.string().describe("SQL server replica id").nullish(),
  "replicaState": z.string().describe("Current link state").nullish(),
  "seedingProgress": z.string().describe("Seeding progress").nullish(),
  "synchronizationHealth": z.string().describe("Link health state").nullish(),
  "connectedState": z.string().describe("Link connected state").nullish(),
  "lastReceivedLsn": z.string().describe("Last received LSN").nullish(),
  "lastReceivedTime": z.string().describe("Last received LSN time").nullish(),
  "lastSentLsn": z.string().describe("Last sent LSN").nullish(),
  "lastSentTime": z.string().describe("Last sent LSN time").nullish(),
  "lastCommitLsn": z.string().describe("Last commit LSN").nullish(),
  "lastCommitTime": z.string().describe("Last commit LSN time").nullish(),
  "lastHardenedLsn": z.string().describe("Last hardened LSN").nullish(),
  "lastHardenedTime": z.string().describe("Last hardened LSN time").nullish(),
  "lastBackupLsn": z.string().describe("Last backup LSN").nullish(),
  "lastBackupTime": z.string().describe("Last backup LSN time").nullish(),
  "mostRecentLinkError": z.string().describe(
    "The most recent link connection error description",
  ).nullish(),
  "partnerAuthCertValidity": CertificateInfo.describe(
    "SQL server certificate validity",
  ).nullish(),
  "instanceSendReplicationLagSeconds": z.number().int().describe(
    "Replication lag when Managed Instance link side is primary",
  ).nullish(),
  "instanceRedoReplicationLagSeconds": z.number().int().describe(
    "Redo lag when Managed Instance link side is primary",
  ).nullish(),
});

const DistributedAvailabilityGroupProperties = z.looseObject({
  "distributedAvailabilityGroupName": z.string().describe(
    "Name of the distributed availability group",
  ).nullish(),
  "distributedAvailabilityGroupId": z.string().describe(
    "ID of the distributed availability group",
  ).nullish(),
  "replicationMode": z.string().describe("Replication mode of the link")
    .nullish(),
  "partnerLinkRole": z.string().describe("SQL server side link role").nullish(),
  "partnerAvailabilityGroupName": z.string().describe(
    "SQL server side availability group name",
  ).nullish(),
  "partnerEndpoint": z.string().describe(
    "SQL server side endpoint - IP or DNS resolvable name",
  ).nullish(),
  "instanceLinkRole": z.string().describe("Managed instance side link role")
    .nullish(),
  "instanceAvailabilityGroupName": z.string().describe(
    "Managed instance side availability group name",
  ).nullish(),
  "failoverMode": z.string().describe(
    "The link failover mode - can be Manual if intended to be used for two-way failover with a supported SQL Server, or None for one-way failover to Azure.",
  ).nullish(),
  "seedingMode": z.string().describe(
    "Database seeding mode – can be Automatic (default), or Manual for supported scenarios.",
  ).nullish(),
  "linkMode": z.string().describe(
    "Specifies whether the link operates in single-database or multi-database mode.",
  ).nullish(),
  "mostRecentError": z.string().describe(
    "Most recent error code for the distributed availability group.",
  ).nullish(),
  "mostRecentErrorTime": z.string().describe(
    "Time of the most recent error for the distributed availability group.",
  ).nullish(),
  "mostRecentErrorMessage": z.string().describe(
    "Most recent error message for the distributed availability group.",
  ).nullish(),
  "databases": z.array(DistributedAvailabilityGroupDatabase).describe(
    "Databases in the distributed availability group",
  ).nullish(),
});

const DistributedAvailabilityGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The distributed availability group name.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DistributedAvailabilityGroupProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DistributedAvailabilityGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DistributedAvailabilityGroupPropertiesUpdate.nullish(),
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
  "managedInstanceName": z.string().describe(
    "Path parameter managedInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the managed-instance-distributed-availability-group (path parameter distributedAvailabilityGroupName).",
  ).optional(),
  "properties": DistributedAvailabilityGroupPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances/distributedAvailabilityGroups. Registered at `@swamp/azure/sql-managed-instance/managed-instance-distributed-availability-group`. */
export const model = {
  type:
    "@swamp/azure/sql-managed-instance/managed-instance-distributed-availability-group",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Sql/managedInstances/distributedAvailabilityGroups as last read from Azure",
      schema: DistributedAvailabilityGroup,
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
        "A managed-instance-distributed-availability-group found by list, named from its ARM ID",
      schema: DistributedAvailabilityGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-instance-distributed-availability-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a distributed availability group info.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance-distributed-availability-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a distributed availability group replication mode.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Drops a distributed availability group between Sql On-Prem and Sql Managed Instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-instance-distributed-availability-group resources; each is stored as an item named from its ARM ID. Operations: listByInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByInstance"]).default("listByInstance")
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
    "failover": {
      description:
        "Performs requested failover type in this distributed availability group.",
      arguments: z.object({
        "failoverType": z.string().describe(
          "The failover type, can be ForcedAllowDataLoss or Planned. Known values: ForcedAllowDataLoss, Planned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "setRole": {
      description:
        "Sets the role for managed instance in a distributed availability group.",
      arguments: z.object({
        "instanceRole": z.string().describe(
          "New role of managed instance in a distributed availability group, can be Primary or Secondary. Known values: Primary, Secondary.",
        ).nullish(),
        "roleChangeType": z.string().describe(
          "The type of the role change, can be Planned or Forced. Known values: Forced, Planned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["setRole"], "setRole", args, true),
    },
  },
};
