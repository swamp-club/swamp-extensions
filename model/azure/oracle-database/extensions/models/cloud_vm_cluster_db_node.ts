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

// Auto-generated extension model for @swamp/azure/oracle-database/cloud-vm-cluster-db-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/cloudVmClusters/dbNodes.
 *
 * The DbNode resource belonging to vmCluster
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/dbNodes/{dbnodeocid}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/dbNodes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "action": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/dbNodes/{dbnodeocid}/action",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "cloudVmClusters/dbNodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/dbNodes/{dbnodeocid}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudvmclustername": "cloudvmclustername",
      "dbnodeocid": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const DbNodeProperties = z.looseObject({
  "ocid": z.string().describe("DbNode OCID").nullish(),
  "additionalDetails": z.string().describe(
    "Additional information about the planned maintenance.",
  ).nullish(),
  "backupIpId": z.string().describe(
    "The OCID of the backup IP address associated with the database node.",
  ).nullish(),
  "backupVnic2Id": z.string().describe("The OCID of the second backup VNIC.")
    .nullish(),
  "backupVnicId": z.string().describe("The OCID of the backup VNIC.").nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores enabled on the Db node.",
  ).nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().describe(
    "The allocated local node storage in GBs on the Db node.",
  ).nullish(),
  "dbServerId": z.string().describe(
    "The OCID of the Exacc Db server associated with the database node.",
  ).nullish(),
  "dbSystemId": z.string().describe("The OCID of the DB system.").nullish(),
  "faultDomain": z.string().describe(
    "The name of the Fault Domain the instance is contained in.",
  ).nullish(),
  "hostIpId": z.string().describe(
    "The OCID of the host IP address associated with the database node.",
  ).nullish(),
  "hostname": z.string().describe("The host name for the database node.")
    .nullish(),
  "lifecycleState": z.string().describe(
    "The current state of the database node.",
  ).nullish(),
  "lifecycleDetails": z.string().describe("Lifecycle details of Db Node.")
    .nullish(),
  "maintenanceType": z.string().describe(
    "The type of database node maintenance.",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe(
    "The allocated memory in GBs on the Db node.",
  ).nullish(),
  "softwareStorageSizeInGb": z.number().int().describe(
    "The size (in GB) of the block storage volume allocation for the DB system. This attribute applies only for virtual machine DB systems.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The date and time that the database node was created.",
  ).nullish(),
  "timeMaintenanceWindowEnd": z.string().describe(
    "End date and time of maintenance window.",
  ).nullish(),
  "timeMaintenanceWindowStart": z.string().describe(
    "Start date and time of maintenance window.",
  ).nullish(),
  "vnic2Id": z.string().describe("The OCID of the second VNIC.").nullish(),
  "vnicId": z.string().describe("The OCID of the VNIC.").nullish(),
  "provisioningState": z.string().describe("Azure resource provisioning state.")
    .nullish(),
});

const DbNode = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("DbNode OCID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DbNodeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
  "cloudvmclustername": z.string().describe(
    "Path parameter cloudvmclustername.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-vm-cluster-db-node (path parameter dbnodeocid).",
  ).optional(),
});

/** Swamp extension model for Oracle.Database/cloudVmClusters/dbNodes. Registered at `@swamp/azure/oracle-database/cloud-vm-cluster-db-node`. */
export const model = {
  type: "@swamp/azure/oracle-database/cloud-vm-cluster-db-node",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, cloudvmclustername, name",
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
        "Oracle.Database/cloudVmClusters/dbNodes as last read from Azure",
      schema: DbNode,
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
        "A cloud-vm-cluster-db-node found by list, named from its ARM ID",
      schema: DbNode,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a DbNode",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-vm-cluster-db-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List cloud-vm-cluster-db-node resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
    "action": {
      description: "VM actions on DbNode of VM Cluster by the provided filter",
      arguments: z.object({
        "action": z.string().describe(
          "Db action Known values: Start, Stop, SoftReset, Reset.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["action"], "action", args, true),
    },
  },
};
