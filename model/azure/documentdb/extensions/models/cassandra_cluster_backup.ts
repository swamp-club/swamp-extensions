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

// Auto-generated extension model for @swamp/azure/documentdb/cassandra-cluster-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/cassandraClusters/backups.
 *
 * Representation of a managed Cassandra cluster.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups/{backupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:listBackups": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "cassandraClusters/backups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups/{backupId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "backupId": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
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

const SeedNode = z.looseObject({
  "ipAddress": z.string().describe("IP address of this seed node.").nullish(),
});

const Certificate = z.looseObject({
  "pem": z.string().describe("PEM formatted public key.").nullish(),
});

const CassandraError = z.looseObject({
  "code": z.string().describe("The code of error that occurred.").nullish(),
  "message": z.string().describe("The message of the error.").nullish(),
  "target": z.string().describe("The target resource of the error.").nullish(),
  "additionalErrorInfo": z.string().describe(
    "Additional information about the error.",
  ).nullish(),
});

const BackupSchedule = z.looseObject({
  "scheduleName": z.string().describe(
    "The unique identifier of backup schedule.",
  ).nullish(),
  "cronExpression": z.string().describe(
    "The cron expression that defines when you want to back up your data.",
  ).nullish(),
  "retentionInHours": z.number().int().describe(
    "The retention period (hours) of the backups. If you want to retain data forever, set retention to 0.",
  ).nullish(),
});

const ClusterResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the resource at the time the operation was called.",
  ).nullish(),
  "restoreFromBackupId": z.string().describe(
    "To create an empty cluster, omit this field or set it to null. To restore a backup into a new cluster, set this field to the resource id of the backup.",
  ).nullish(),
  "delegatedManagementSubnetId": z.string().describe(
    "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>'",
  ).nullish(),
  "cassandraVersion": z.string().describe(
    "Which version of Cassandra should this cluster converge to running (e.g., 3.11). When updated, the cluster may take some time to migrate to the new version.",
  ).nullish(),
  "clusterNameOverride": z.string().describe(
    "If you need to set the clusterName property in cassandra.yaml to something besides the resource name of the cluster, set the value to use on this property.",
  ).nullish(),
  "authenticationMethod": z.string().describe(
    "Which authentication method Cassandra should use to authenticate clients. 'None' turns off authentication, so should not be used except in emergencies. 'Cassandra' is the default password based authentication. The default is 'Cassandra'.",
  ).nullish(),
  "initialCassandraAdminPassword": z.string().meta({ sensitive: true })
    .describe(
      "Initial password for clients connecting as admin to the cluster. Should be changed after cluster creation. Returns null on GET. This field only applies when the authenticationMethod field is 'Cassandra'.",
    ).nullish(),
  "prometheusEndpoint": SeedNode.describe(
    "Hostname or IP address where the Prometheus endpoint containing data about the managed Cassandra nodes can be reached.",
  ).nullish(),
  "repairEnabled": z.boolean().describe(
    "Should automatic repairs run on this cluster? If omitted, this is true, and should stay true unless you are running a hybrid cluster where you are already doing your own repairs.",
  ).nullish(),
  "autoReplicate": z.string().describe(
    "The form of AutoReplicate that is being used by this cluster.",
  ).nullish(),
  "clientCertificates": z.array(Certificate).describe(
    "List of TLS certificates used to authorize clients connecting to the cluster. All connections are TLS encrypted whether clientCertificates is set or not, but if clientCertificates is set, the managed Cassandra cluster will reject all connections not bearing a TLS client certificate that can be validated from one or more of the public certificates in this property.",
  ).nullish(),
  "externalGossipCertificates": z.array(Certificate).describe(
    "List of TLS certificates used to authorize gossip from unmanaged data centers. The TLS certificates of all nodes in unmanaged data centers must be verifiable using one of the certificates provided in this property.",
  ).nullish(),
  "gossipCertificates": z.array(Certificate).describe(
    "List of TLS certificates that unmanaged nodes must trust for gossip with managed nodes. All managed nodes will present TLS client certificates that are verifiable using one of the certificates provided in this property.",
  ).nullish(),
  "externalSeedNodes": z.array(SeedNode).describe(
    "List of IP addresses of seed nodes in unmanaged data centers. These will be added to the seed node lists of all managed nodes.",
  ).nullish(),
  "seedNodes": z.array(SeedNode).describe(
    "List of IP addresses of seed nodes in the managed data centers. These should be added to the seed node lists of all unmanaged nodes.",
  ).nullish(),
  "externalDataCenters": z.array(z.string()).describe(
    "List of the data center names for unmanaged data centers in this cluster to be included in auto-replication.",
  ).nullish(),
  "hoursBetweenBackups": z.number().int().describe(
    "(Deprecated) Number of hours to wait between taking a backup of the cluster.",
  ).nullish(),
  "deallocated": z.boolean().describe(
    "Whether the cluster and associated data centers has been deallocated.",
  ).nullish(),
  "cassandraAuditLoggingEnabled": z.boolean().describe(
    "Whether Cassandra audit logging is enabled",
  ).nullish(),
  "clusterType": z.string().describe(
    "Type of the cluster. If set to Production, some operations might not be permitted on cluster.",
  ).nullish(),
  "provisionError": CassandraError.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    "Extensions to be added or updated on cluster.",
  ).nullish(),
  "backupSchedules": z.array(BackupSchedule).describe(
    "List of backup schedules that define when you want to back up your data.",
  ).nullish(),
  "scheduledEventStrategy": z.string().describe(
    "How the nodes in the cluster react to scheduled events",
  ).nullish(),
  "azureConnectionMethod": z.string().describe(
    "How to connect to the azure services needed for running the cluster",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "If the Connection Method is Vpn, this is the Id of the private link resource that the datacenters need to connect to.",
  ).nullish(),
});

const ManagedCassandraManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe("The object id of the identity resource.")
    .nullish(),
  "tenantId": z.string().describe("The tenant id of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
});

const ClusterResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Managed Cassandra cluster name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterResourceProperties.describe(
    "Properties of a managed Cassandra cluster.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedCassandraManagedServiceIdentity.describe(
    "Identity for the resource.",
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cassandra-cluster-backup (path parameter backupId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DocumentDB/cassandraClusters/backups. Registered at `@swamp/azure/documentdb/cassandra-cluster-backup`. */
export const model = {
  type: "@swamp/azure/documentdb/cassandra-cluster-backup",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.DocumentDB/cassandraClusters/backups as last read from Azure",
      schema: ClusterResource,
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
        "A cassandra-cluster-backup found by list, named from its ARM ID",
      schema: ClusterResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the properties of an individual backup of this cluster that is available to restore.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cassandra-cluster-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List cassandra-cluster-backup resources; each is stored as an item named from its ARM ID. Operations: listBackups.",
      arguments: z.object({
        listOperation: z.enum(["listBackups"]).default("listBackups")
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
