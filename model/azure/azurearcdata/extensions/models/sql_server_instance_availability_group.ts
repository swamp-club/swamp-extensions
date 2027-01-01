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

// Auto-generated extension model for @swamp/azure/azurearcdata/sql-server-instance-availability-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/sqlServerInstances/availabilityGroups.
 *
 * Arc Sql Server Availability Group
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "detailView": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/getDetailView",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/failover",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "forceFailoverAllowDataLoss": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/forceFailoverAllowDataLoss",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "addDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/addDatabases",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "values",
        "wire": "values",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "failoverMiLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/failoverMiLink",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "managedInstanceId",
        "wire": "managedInstanceId",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
    ],
  },
  "deleteMiLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/deleteMiLink",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
    ],
  },
  "removeDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}/removeDatabases",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "values",
        "wire": "values",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "sqlServerInstances/availabilityGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/availabilityGroups/{availabilityGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlServerInstanceName": "sqlServerInstanceName",
      "availabilityGroupName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.info.listener",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.dnsName",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.ipV4AddressesAndMasks",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.ipV4AddressesAndMasks[].ipAddress",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.ipV4AddressesAndMasks[].mask",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.ipV6Addresses",
        "2026-01-01",
        null,
      ],
      [
        "properties.info.listener.port",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].replicaResourceId",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.endpointName",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.endpointAuthenticationMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.certificateName",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.endpointConnectLogin",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.availabilityMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.failoverMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.primaryAllowConnections",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.secondaryAllowConnections",
        "2026-01-01",
        null,
      ],
      [
        "properties.replicas.value[].configure.seedingMode",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemInput = z.object({
  "ipAddress": z.string().describe("IPV4 address").nullish(),
  "mask": z.string().describe("IPV4 netmask").nullish(),
});

const SqlAvailabilityGroupStaticIPListenerPropertiesInput = z.object({
  "dnsName": z.string().describe("the DNS name for the listener.").nullish(),
  "ipV4AddressesAndMasks": z.array(
    SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemInput,
  ).describe("IP V4 Addresses and masks for the listener.").nullish(),
  "ipV6Addresses": z.array(z.string()).describe(
    "IP V6 Addresses for the listener",
  ).nullish(),
  "port": z.number().int().describe(
    "Network port for the listener. Default is 1433.",
  ).nullish(),
});

const AvailabilityGroupInfoInput = z.object({
  "failureConditionLevel": z.number().int().describe(
    "User-defined failure condition level under which an automatic failover must be triggered.",
  ).nullish(),
  "healthCheckTimeout": z.number().int().describe(
    "Wait time (in milliseconds) for the sp_server_diagnostics system stored procedure to return server-health information, before the server instance is assumed to be slow or not responding.",
  ).nullish(),
  "basicFeatures": z.boolean().describe(
    "Specifies whether this is a basic availability group.",
  ).nullish(),
  "dtcSupport": z.boolean().describe(
    "Specifies whether DTC support has been enabled for this availability group.",
  ).nullish(),
  "dbFailover": z.boolean().describe(
    "Specifies whether the availability group supports failover for database health conditions.",
  ).nullish(),
  "isDistributed": z.boolean().describe(
    "Specifies whether this is a distributed availability group.",
  ).nullish(),
  "requiredSynchronizedSecondariesToCommit": z.number().int().describe(
    "The number of secondary replicas that must be in a synchronized state for a commit to complete.",
  ).nullish(),
  "isContained": z.boolean().describe(
    "SQL Server availability group contained system databases.",
  ).nullish(),
  "listener": SqlAvailabilityGroupStaticIPListenerPropertiesInput.describe(
    "The listener for the sql server availability group",
  ).nullish(),
});

const AvailabilityGroupConfigureInput = z.object({
  "endpointName": z.string().describe("Name of the mirroring endpoint URL")
    .nullish(),
  "endpointUrl": z.string().describe(
    "Mirroring endpoint URL of availability group replica",
  ).nullish(),
  "endpointAuthenticationMode": z.string().describe(
    "Permitted authentication modes for the mirroring endpoint. Known values: Windows_NTLM, Windows_Kerberos, Windows_Negotiate, Certificate, Windows_NTLM_Certificate, Windows_Kerberos_Certificate, Windows_Negotiate_Certificate, Certificate_Windows_NTLM, Certificate_Windows_Kerberos, Certificate_Windows_Negotiate.",
  ).nullish(),
  "certificateName": z.string().describe(
    "Name of certificate to use for authentication. Required if any CERTIFICATE authentication modes are specified.",
  ).nullish(),
  "endpointConnectLogin": z.string().describe(
    "The login which will connect to the mirroring endpoint.",
  ).nullish(),
  "availabilityMode": z.string().describe(
    "Property that determines whether a given availability replica can run in synchronous-commit mode Known values: SYNCHRONOUS_COMMIT, ASYNCHRONOUS_COMMIT.",
  ).nullish(),
  "failoverMode": z.string().describe(
    "Property to set the failover mode of the availability group replica Known values: AUTOMATIC, MANUAL, EXTERNAL, NONE.",
  ).nullish(),
  "sessionTimeout": z.number().int().describe(
    "The time-out period of availability group session replica, in seconds.",
  ).nullish(),
  "primaryAllowConnections": z.enum(["ALL", "READ_WRITE"]).describe(
    "Whether the primary replica should allow all connections or only READ_WRITE connections (disallowing ReadOnly connections)",
  ).nullish(),
  "secondaryAllowConnections": z.enum(["NO", "ALL", "READ_ONLY"]).describe(
    "Whether the secondary replica should allow all connections, no connections, or only ReadOnly connections.",
  ).nullish(),
  "backupPriority": z.number().int().describe(
    "Represents the user-specified priority for performing backups on this replica relative to the other replicas in the same availability group.",
  ).nullish(),
  "readOnlyRoutingUrl": z.string().describe(
    "Connectivity endpoint (URL) of the read only availability replica.",
  ).nullish(),
  "readWriteRoutingUrl": z.string().describe(
    "Connectivity endpoint (URL) of the read write availability replica.",
  ).nullish(),
  "seedingMode": z.enum(["AUTOMATIC", "MANUAL"]).describe(
    "Specifies how the secondary replica will be initially seeded. AUTOMATIC enables direct seeding. This method will seed the secondary replica over the network. This method does not require you to backup and restore a copy of the primary database on the replica. MANUAL specifies manual seeding (default). This method requires you to create a backup of the database on the primary replica and manually restore that backup on the secondary replica.",
  ).nullish(),
});

const AvailabilityGroupStateInput = z.object({});

const SqlAvailabilityGroupReplicaResourcePropertiesInput = z.object({
  "replicaName": z.string().describe("The replica name.").nullish(),
  "replicaResourceId": z.string().describe(
    "Resource id of this replica. This is required for a distributed availability group, in which case it describes the location of the availability group that hosts one replica in the DAG. In a non-distributed availability group this field is optional but can be used to store the Azure resource id for AG.",
  ).nullish(),
  "configure": AvailabilityGroupConfigureInput.describe("null").nullish(),
  "state": AvailabilityGroupStateInput.describe("null").nullish(),
});

const SqlServerAvailabilityGroupResourcePropertiesReplicasInput = z.object({
  "value": z.array(SqlAvailabilityGroupReplicaResourcePropertiesInput).describe(
    "Array of Availability Group Replicas.",
  ).nullish(),
});

const SqlAvailabilityGroupDatabaseReplicaResourcePropertiesInput = z.object({
  "databaseName": z.string().describe("the database name.").nullish(),
});

const SqlServerAvailabilityGroupResourcePropertiesDatabasesInput = z.object({
  "value": z.array(SqlAvailabilityGroupDatabaseReplicaResourcePropertiesInput)
    .describe("Array of Availability Group Database Replicas.").nullish(),
});

const SqlServerAvailabilityGroupResourcePropertiesInput = z.object({
  "info": AvailabilityGroupInfoInput.describe("Availability Group Info")
    .nullish(),
  "replicas": SqlServerAvailabilityGroupResourcePropertiesReplicasInput
    .describe("A list of Availability Group Replicas.").nullish(),
  "databases": SqlServerAvailabilityGroupResourcePropertiesDatabasesInput
    .describe("A list of Availability Group Database Replicas.").nullish(),
});

const SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemCreate: z.ZodType =
  z.object({
    "ipAddress": z.string().nullish(),
    "mask": z.string().nullish(),
  });

const SqlAvailabilityGroupStaticIPListenerPropertiesCreate: z.ZodType = z
  .object({
    "dnsName": z.string().nullish(),
    "ipV4AddressesAndMasks": z.array(
      SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemCreate,
    ).nullish(),
    "ipV6Addresses": z.array(z.string()).nullish(),
    "port": z.number().int().nullish(),
  });

const AvailabilityGroupInfoCreate: z.ZodType = z.object({
  "failureConditionLevel": z.number().int().nullish(),
  "healthCheckTimeout": z.number().int().nullish(),
  "basicFeatures": z.boolean().nullish(),
  "dtcSupport": z.boolean().nullish(),
  "dbFailover": z.boolean().nullish(),
  "isDistributed": z.boolean().nullish(),
  "requiredSynchronizedSecondariesToCommit": z.number().int().nullish(),
  "isContained": z.boolean().nullish(),
  "listener": SqlAvailabilityGroupStaticIPListenerPropertiesCreate.nullish(),
});

const AvailabilityGroupConfigureCreate: z.ZodType = z.object({
  "endpointName": z.string().nullish(),
  "endpointUrl": z.string().nullish(),
  "endpointAuthenticationMode": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "endpointConnectLogin": z.string().nullish(),
  "availabilityMode": z.string().nullish(),
  "failoverMode": z.string().nullish(),
  "sessionTimeout": z.number().int().nullish(),
  "primaryAllowConnections": z.string().nullish(),
  "secondaryAllowConnections": z.string().nullish(),
  "backupPriority": z.number().int().nullish(),
  "readOnlyRoutingUrl": z.string().nullish(),
  "readWriteRoutingUrl": z.string().nullish(),
  "seedingMode": z.string().nullish(),
});

const AvailabilityGroupStateCreate: z.ZodType = z.object({});

const SqlAvailabilityGroupReplicaResourcePropertiesCreate: z.ZodType = z.object(
  {
    "replicaName": z.string().nullish(),
    "replicaResourceId": z.string().nullish(),
    "configure": AvailabilityGroupConfigureCreate.nullish(),
    "state": AvailabilityGroupStateCreate.nullish(),
  },
);

const SqlServerAvailabilityGroupResourcePropertiesReplicasCreate: z.ZodType = z
  .object({
    "value": z.array(SqlAvailabilityGroupReplicaResourcePropertiesCreate)
      .nullish(),
  });

const SqlAvailabilityGroupDatabaseReplicaResourcePropertiesCreate: z.ZodType = z
  .object({
    "databaseName": z.string().nullish(),
  });

const SqlServerAvailabilityGroupResourcePropertiesDatabasesCreate: z.ZodType = z
  .object({
    "value": z.array(
      SqlAvailabilityGroupDatabaseReplicaResourcePropertiesCreate,
    ).nullish(),
  });

const SqlServerAvailabilityGroupResourcePropertiesCreate: z.ZodType = z.object({
  "info": AvailabilityGroupInfoCreate.nullish(),
  "replicas": SqlServerAvailabilityGroupResourcePropertiesReplicasCreate
    .nullish(),
  "databases": SqlServerAvailabilityGroupResourcePropertiesDatabasesCreate
    .nullish(),
});

const SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemUpdate: z.ZodType =
  z.object({
    "ipAddress": z.string().nullish(),
    "mask": z.string().nullish(),
  });

const SqlAvailabilityGroupStaticIPListenerPropertiesUpdate: z.ZodType = z
  .object({
    "dnsName": z.string().nullish(),
    "ipV4AddressesAndMasks": z.array(
      SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemUpdate,
    ).nullish(),
    "ipV6Addresses": z.array(z.string()).nullish(),
    "port": z.number().int().nullish(),
  });

const AvailabilityGroupInfoUpdate: z.ZodType = z.object({
  "failureConditionLevel": z.number().int().nullish(),
  "healthCheckTimeout": z.number().int().nullish(),
  "basicFeatures": z.boolean().nullish(),
  "dtcSupport": z.boolean().nullish(),
  "dbFailover": z.boolean().nullish(),
  "isDistributed": z.boolean().nullish(),
  "requiredSynchronizedSecondariesToCommit": z.number().int().nullish(),
  "isContained": z.boolean().nullish(),
  "listener": SqlAvailabilityGroupStaticIPListenerPropertiesUpdate.nullish(),
});

const AvailabilityGroupConfigureUpdate: z.ZodType = z.object({
  "endpointName": z.string().nullish(),
  "endpointUrl": z.string().nullish(),
  "endpointAuthenticationMode": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "endpointConnectLogin": z.string().nullish(),
  "availabilityMode": z.string().nullish(),
  "failoverMode": z.string().nullish(),
  "sessionTimeout": z.number().int().nullish(),
  "primaryAllowConnections": z.string().nullish(),
  "secondaryAllowConnections": z.string().nullish(),
  "backupPriority": z.number().int().nullish(),
  "readOnlyRoutingUrl": z.string().nullish(),
  "readWriteRoutingUrl": z.string().nullish(),
  "seedingMode": z.string().nullish(),
});

const AvailabilityGroupStateUpdate: z.ZodType = z.object({});

const SqlAvailabilityGroupReplicaResourcePropertiesUpdate: z.ZodType = z.object(
  {
    "replicaName": z.string().nullish(),
    "replicaResourceId": z.string().nullish(),
    "configure": AvailabilityGroupConfigureUpdate.nullish(),
    "state": AvailabilityGroupStateUpdate.nullish(),
  },
);

const SqlServerAvailabilityGroupResourcePropertiesReplicasUpdate: z.ZodType = z
  .object({
    "value": z.array(SqlAvailabilityGroupReplicaResourcePropertiesUpdate)
      .nullish(),
  });

const SqlAvailabilityGroupDatabaseReplicaResourcePropertiesUpdate: z.ZodType = z
  .object({
    "databaseName": z.string().nullish(),
  });

const SqlServerAvailabilityGroupResourcePropertiesDatabasesUpdate: z.ZodType = z
  .object({
    "value": z.array(
      SqlAvailabilityGroupDatabaseReplicaResourcePropertiesUpdate,
    ).nullish(),
  });

const SqlServerAvailabilityGroupResourcePropertiesUpdate: z.ZodType = z.object({
  "info": AvailabilityGroupInfoUpdate.nullish(),
  "replicas": SqlServerAvailabilityGroupResourcePropertiesReplicasUpdate
    .nullish(),
  "databases": SqlServerAvailabilityGroupResourcePropertiesDatabasesUpdate
    .nullish(),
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

const SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItem = z.looseObject({
  "ipAddress": z.string().describe("IPV4 address").nullish(),
  "mask": z.string().describe("IPV4 netmask").nullish(),
});

const SqlAvailabilityGroupStaticIPListenerProperties = z.looseObject({
  "dnsName": z.string().describe("the DNS name for the listener.").nullish(),
  "ipV4AddressesAndMasks": z.array(
    SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItem,
  ).describe("IP V4 Addresses and masks for the listener.").nullish(),
  "ipV6Addresses": z.array(z.string()).describe(
    "IP V6 Addresses for the listener",
  ).nullish(),
  "port": z.number().int().describe(
    "Network port for the listener. Default is 1433.",
  ).nullish(),
});

const AvailabilityGroupInfo = z.looseObject({
  "failureConditionLevel": z.number().int().describe(
    "User-defined failure condition level under which an automatic failover must be triggered.",
  ).nullish(),
  "healthCheckTimeout": z.number().int().describe(
    "Wait time (in milliseconds) for the sp_server_diagnostics system stored procedure to return server-health information, before the server instance is assumed to be slow or not responding.",
  ).nullish(),
  "automatedBackupPreferenceDescription": z.string().describe(
    "Preferred location for performing backups on the availability databases in this availability group.",
  ).nullish(),
  "version": z.number().int().describe(
    "SQL Server availability group current version.",
  ).nullish(),
  "basicFeatures": z.boolean().describe(
    "Specifies whether this is a basic availability group.",
  ).nullish(),
  "dtcSupport": z.boolean().describe(
    "Specifies whether DTC support has been enabled for this availability group.",
  ).nullish(),
  "dbFailover": z.boolean().describe(
    "Specifies whether the availability group supports failover for database health conditions.",
  ).nullish(),
  "isDistributed": z.boolean().describe(
    "Specifies whether this is a distributed availability group.",
  ).nullish(),
  "clusterTypeDescription": z.string().describe(
    "SQL Server availability group cluster type description",
  ).nullish(),
  "requiredSynchronizedSecondariesToCommit": z.number().int().describe(
    "The number of secondary replicas that must be in a synchronized state for a commit to complete.",
  ).nullish(),
  "isContained": z.boolean().describe(
    "SQL Server availability group contained system databases.",
  ).nullish(),
  "primaryReplica": z.string().describe(
    "Name of the server instance that is hosting the current primary replica.",
  ).nullish(),
  "primaryRecoveryHealthDescription": z.string().describe(
    "Indicates the recovery health of the primary replica.",
  ).nullish(),
  "secondaryRecoveryHealthDescription": z.string().describe(
    "Indicates the recovery health of a secondary replica.",
  ).nullish(),
  "synchronizationHealthDescription": z.string().describe(
    "Reflects a roll-up of the synchronization health of all availability replicas in the availability group.",
  ).nullish(),
  "replicationPartnerType": z.string().nullish(),
  "listener": SqlAvailabilityGroupStaticIPListenerProperties.describe(
    "The listener for the sql server availability group",
  ).nullish(),
});

const AvailabilityGroupConfigure = z.looseObject({
  "endpointName": z.string().describe("Name of the mirroring endpoint URL")
    .nullish(),
  "endpointUrl": z.string().describe(
    "Mirroring endpoint URL of availability group replica",
  ).nullish(),
  "endpointAuthenticationMode": z.string().describe(
    "Permitted authentication modes for the mirroring endpoint.",
  ).nullish(),
  "certificateName": z.string().describe(
    "Name of certificate to use for authentication. Required if any CERTIFICATE authentication modes are specified.",
  ).nullish(),
  "endpointConnectLogin": z.string().describe(
    "The login which will connect to the mirroring endpoint.",
  ).nullish(),
  "availabilityMode": z.string().describe(
    "Property that determines whether a given availability replica can run in synchronous-commit mode",
  ).nullish(),
  "availabilityModeDescription": z.string().describe(
    "The Availability Synchronization mode of the availability group replica.",
  ).nullish(),
  "failoverMode": z.string().describe(
    "Property to set the failover mode of the availability group replica",
  ).nullish(),
  "failoverModeDescription": z.string().describe(
    "The failover mode of the availability group replica.",
  ).nullish(),
  "sessionTimeout": z.number().int().describe(
    "The time-out period of availability group session replica, in seconds.",
  ).nullish(),
  "primaryAllowConnections": z.string().describe(
    "Whether the primary replica should allow all connections or only READ_WRITE connections (disallowing ReadOnly connections)",
  ).nullish(),
  "primaryRoleAllowConnectionsDescription": z.string().describe(
    "Whether the availability allows all connections or only read-write connections.",
  ).nullish(),
  "secondaryAllowConnections": z.string().describe(
    "Whether the secondary replica should allow all connections, no connections, or only ReadOnly connections.",
  ).nullish(),
  "secondaryRoleAllowConnectionsDescription": z.string().describe(
    "Whether an availability replica that is performing the secondary role (that is, a secondary replica) can accept connections from clients.",
  ).nullish(),
  "replicaCreateDate": z.string().describe("Date that the replica was created.")
    .nullish(),
  "replicaModifyDate": z.string().describe(
    "Date that the replica was modified.",
  ).nullish(),
  "backupPriority": z.number().int().describe(
    "Represents the user-specified priority for performing backups on this replica relative to the other replicas in the same availability group.",
  ).nullish(),
  "readOnlyRoutingUrl": z.string().describe(
    "Connectivity endpoint (URL) of the read only availability replica.",
  ).nullish(),
  "readWriteRoutingUrl": z.string().describe(
    "Connectivity endpoint (URL) of the read write availability replica.",
  ).nullish(),
  "seedingMode": z.string().describe(
    "Specifies how the secondary replica will be initially seeded. AUTOMATIC enables direct seeding. This method will seed the secondary replica over the network. This method does not require you to backup and restore a copy of the primary database on the replica. MANUAL specifies manual seeding (default). This method requires you to create a backup of the database on the primary replica and manually restore that backup on the secondary replica.",
  ).nullish(),
  "seedingModeDescription": z.string().describe("Describes seeding mode.")
    .nullish(),
});

const AvailabilityGroupState = z.looseObject({
  "availabilityGroupReplicaRole": z.string().describe(
    "Current Always On availability groups role of the availability group replica.",
  ).nullish(),
  "operationalStateDescription": z.string().describe(
    "Current operational state of the availability group replica",
  ).nullish(),
  "recoveryHealthDescription": z.string().describe(
    "Recovery health of the availability group replica.",
  ).nullish(),
  "synchronizationHealthDescription": z.string().describe(
    "Reflects a rollup of the database synchronization state (synchronization_state) of all joined availability databases (also known as replicas) and the availability mode of the replica (synchronous-commit or asynchronous-commit mode). The rollup will reflect the least healthy accumulated state the databases on the replica.",
  ).nullish(),
  "connectedStateDescription": z.string().describe(
    "Whether a secondary replica is currently connected to the primary replica.",
  ).nullish(),
  "lastConnectErrorDescription": z.string().describe(
    "Text description of the last connection error of the availability group replica.",
  ).nullish(),
  "lastConnectErrorTimestamp": z.string().describe(
    "Date and time timestamp indicating when the last connect error occurred.",
  ).nullish(),
});

const SqlAvailabilityGroupReplicaResourceProperties = z.looseObject({
  "replicaId": z.string().describe("ID GUID of the availability group.")
    .nullish(),
  "replicaName": z.string().describe("The replica name.").nullish(),
  "replicaResourceId": z.string().describe(
    "Resource id of this replica. This is required for a distributed availability group, in which case it describes the location of the availability group that hosts one replica in the DAG. In a non-distributed availability group this field is optional but can be used to store the Azure resource id for AG.",
  ).nullish(),
  "configure": AvailabilityGroupConfigure.describe("null").nullish(),
  "state": AvailabilityGroupState.describe("null").nullish(),
});

const SqlServerAvailabilityGroupResourcePropertiesReplicas = z.looseObject({
  "value": z.array(SqlAvailabilityGroupReplicaResourceProperties).describe(
    "Array of Availability Group Replicas.",
  ).nullish(),
  "nextLink": z.string().describe("Link to retrieve next page of results.")
    .nullish(),
});

const SqlAvailabilityGroupDatabaseReplicaResourceProperties = z.looseObject({
  "databaseName": z.string().describe("the database name.").nullish(),
  "replicaName": z.string().describe("the database replica name.").nullish(),
  "isLocal": z.boolean().describe("Whether the availability database is local.")
    .nullish(),
  "isPrimaryReplica": z.boolean().describe(
    "Returns 1 if the replica is primary, or 0 if it is a secondary replica.",
  ).nullish(),
  "synchronizationStateDescription": z.string().describe(
    "Description of the data-movement state.",
  ).nullish(),
  "isCommitParticipant": z.boolean().describe(
    "Whether this replica is transaction committer.",
  ).nullish(),
  "synchronizationHealthDescription": z.string().describe(
    "Description of the health of database.",
  ).nullish(),
  "databaseStateDescription": z.string().describe(
    "Description of the database state of the availability replica.",
  ).nullish(),
  "isSuspended": z.boolean().describe(
    "Whether this data movement is suspended.",
  ).nullish(),
  "suspendReasonDescription": z.string().describe(
    "Description of the database suspended state reason.",
  ).nullish(),
});

const SqlServerAvailabilityGroupResourcePropertiesDatabases = z.looseObject({
  "value": z.array(SqlAvailabilityGroupDatabaseReplicaResourceProperties)
    .describe("Array of Availability Group Database Replicas.").nullish(),
  "nextLink": z.string().describe("Link to retrieve next page of results.")
    .nullish(),
});

const SqlServerAvailabilityGroupResourceProperties = z.looseObject({
  "availabilityGroupId": z.string().describe(
    "ID GUID of the availability group.",
  ).nullish(),
  "serverName": z.string().describe("the SQL server name.").nullish(),
  "instanceName": z.string().describe("the SQL Server Instance name.")
    .nullish(),
  "vmId": z.string().describe(
    "The unique ID of the hybrid machine that this resource belongs to.",
  ).nullish(),
  "collectionTimestamp": z.string().describe(
    "Timestamp for when the data was collected from the client machine.",
  ).nullish(),
  "info": AvailabilityGroupInfo.describe("Availability Group Info").nullish(),
  "replicas": SqlServerAvailabilityGroupResourcePropertiesReplicas.describe(
    "A list of Availability Group Replicas.",
  ).nullish(),
  "databases": SqlServerAvailabilityGroupResourcePropertiesDatabases.describe(
    "A list of Availability Group Database Replicas.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Arc-enabled SQL Server availability group resource.",
  ).nullish(),
});

const SqlServerAvailabilityGroupResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of SQL Availability Group").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SqlServerAvailabilityGroupResourceProperties.describe(
    "Properties of Arc Sql Server availability group",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlServerAvailabilityGroupResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SqlServerAvailabilityGroupResourcePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "sqlServerInstanceName": z.string().describe(
    "Path parameter sqlServerInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sql-server-instance-availability-group (path parameter availabilityGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlServerAvailabilityGroupResourcePropertiesInput.describe(
    "Properties of Arc Sql Server availability group",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/sqlServerInstances/availabilityGroups. Registered at `@swamp/azure/azurearcdata/sql-server-instance-availability-group`. */
export const model = {
  type: "@swamp/azure/azurearcdata/sql-server-instance-availability-group",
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
        "Microsoft.AzureArcData/sqlServerInstances/availabilityGroups as last read from Azure",
      schema: SqlServerAvailabilityGroupResource,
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
        "A sql-server-instance-availability-group found by list, named from its ARM ID",
      schema: SqlServerAvailabilityGroupResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-server-instance-availability-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves an Arc Sql Server availability group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-server-instance-availability-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing Availability Group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Arc Sql Server availability group resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-server-instance-availability-group resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "detailView": {
      description: "Retrieves detailed properties of the Availability Group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detailView"],
          "detailView",
          args,
          true,
        ),
    },
    "failover": {
      description:
        "Request manual failover of the availability group to this server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "forceFailoverAllowDataLoss": {
      description:
        "Request forced failover of the availability group to this server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceFailoverAllowDataLoss"],
          "forceFailoverAllowDataLoss",
          args,
          true,
        ),
    },
    "addDatabases": {
      description:
        "Request adding database(s) to an existing availability group.",
      arguments: z.object({
        "values": z.array(z.string()).describe("List of database names.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addDatabases"],
          "addDatabases",
          args,
          true,
        ),
    },
    "failoverMiLink": {
      description:
        "Request failover of Arc Sql Server to Azure Managed Instance.",
      arguments: z.object({
        "managedInstanceId": z.string().describe(
          "Azure resource id for the sql managed instance.",
        ).nullish(),
        "force": z.boolean().describe(
          "Whether to perform a Force Failover as opposed to just a regular Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverMiLink"],
          "failoverMiLink",
          args,
          true,
        ),
    },
    "deleteMiLink": {
      description:
        "Deletes the MI Link between an Azure Arc-enabled SQL Server and an Azure SQL Managed Instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteMiLink"],
          "deleteMiLink",
          args,
          true,
        ),
    },
    "removeDatabases": {
      description:
        "Request removing database(s) from an existing availability group.",
      arguments: z.object({
        "values": z.array(z.string()).describe("List of database names.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeDatabases"],
          "removeDatabases",
          args,
          true,
        ),
    },
  },
};
