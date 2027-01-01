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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backup-fabric-protection-container
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers.
 *
 * Base class for container with backup items. Containers with specific workloads are derived from this class.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
  },
  "inquire": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/inquire",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
  },
  "backupWorkloadItemsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/items",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupFabrics/protectionContainers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "fabricName": "fabricName",
      "containerName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01",
        null,
      ],
      [
        "properties",
        "2016-12-01",
        null,
      ],
      [
        "properties.friendlyName",
        "2016-12-01",
        null,
      ],
      [
        "properties.backupManagementType",
        "2016-12-01",
        null,
      ],
      [
        "properties.registrationStatus",
        "2016-12-01",
        null,
      ],
      [
        "properties.healthStatus",
        "2016-12-01",
        null,
      ],
      [
        "properties.containerType",
        "2016-12-01",
        null,
      ],
      [
        "properties.protectableObjectType",
        "2021-10-01",
        null,
      ],
      [
        "tags",
        "2016-12-01",
        null,
      ],
      [
        "location",
        "2016-12-01",
        null,
      ],
      [
        "eTag",
        "2016-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProtectionContainerInput = z.looseObject({
  "friendlyName": z.string().describe("Friendly name of the container.")
    .nullish(),
  "backupManagementType": z.string().describe(
    "Type of backup management for the container. Known values: Invalid, AzureIaasVM, MAB, DPM, AzureBackupServer, AzureSql, AzureStorage, AzureWorkload, DefaultBackup.",
  ).nullish(),
  "registrationStatus": z.string().describe(
    "Status of registration of the container with the Recovery Services Vault.",
  ).nullish(),
  "healthStatus": z.string().describe("Status of health of the container.")
    .nullish(),
  "containerType": z.enum([
    "Invalid",
    "Unknown",
    "IaasVMContainer",
    "IaasVMServiceContainer",
    "DPMContainer",
    "AzureBackupServerContainer",
    "MABContainer",
    "Cluster",
    "AzureSqlContainer",
    "Windows",
    "VCenter",
    "VMAppContainer",
    "SQLAGWorkLoadContainer",
    "StorageContainer",
    "GenericContainer",
    "Microsoft.ClassicCompute/virtualMachines",
    "Microsoft.Compute/virtualMachines",
    "AzureWorkloadContainer",
  ]).describe(
    "Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.\nClassic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is\nWindows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload\nBackup is VMAppContainer",
  ),
  "protectableObjectType": z.string().describe(
    "Type of the protectable object associated with this container",
  ).nullish(),
});

const DPMContainerExtendedInfoCreate: z.ZodType = z.object({
  "lastRefreshedAt": z.string().nullish(),
});

const AzureBackupServerContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("AzureBackupServerContainer"),
  "protectableObjectType": z.string().nullish(),
  "canReRegister": z.boolean().nullish(),
  "containerId": z.string().nullish(),
  "protectedItemCount": z.number().int().nullish(),
  "dpmAgentVersion": z.string().nullish(),
  "dpmServers": z.array(z.string()).nullish(),
  "upgradeAvailable": z.boolean().nullish(),
  "protectionStatus": z.string().nullish(),
  "extendedInfo": DPMContainerExtendedInfoCreate.nullish(),
});

const DpmContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("DPMContainer"),
  "protectableObjectType": z.string().nullish(),
  "canReRegister": z.boolean().nullish(),
  "containerId": z.string().nullish(),
  "protectedItemCount": z.number().int().nullish(),
  "dpmAgentVersion": z.string().nullish(),
  "dpmServers": z.array(z.string()).nullish(),
  "upgradeAvailable": z.boolean().nullish(),
  "protectionStatus": z.string().nullish(),
  "extendedInfo": DPMContainerExtendedInfoCreate.nullish(),
});

const AzureIaaSClassicComputeVMContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("Microsoft.ClassicCompute/virtualMachines"),
  "protectableObjectType": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
  "virtualMachineVersion": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
});

const IaaSVMContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("IaasVMContainer"),
  "protectableObjectType": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
  "virtualMachineVersion": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
});

const AzureIaaSComputeVMContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("Microsoft.Compute/virtualMachines"),
  "protectableObjectType": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
  "virtualMachineVersion": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({});

const InquiryValidationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "errorDetail": ErrorDetailCreate.nullish(),
});

const WorkloadInquiryDetailsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "itemCount": z.number().int().nullish(),
  "inquiryValidation": InquiryValidationCreate.nullish(),
});

const InquiryInfoCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "errorDetail": ErrorDetailCreate.nullish(),
  "inquiryDetails": z.array(WorkloadInquiryDetailsCreate).nullish(),
});

const DistributedNodesInfoCreate: z.ZodType = z.object({
  "nodeName": z.string().nullish(),
  "status": z.string().nullish(),
  "errorDetail": ErrorDetailCreate.nullish(),
  "sourceResourceId": z.string().nullish(),
});

const AzureWorkloadContainerExtendedInfoCreate: z.ZodType = z.object({
  "hostServerName": z.string().nullish(),
  "inquiryInfo": InquiryInfoCreate.nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
});

const AzureSQLAGWorkloadContainerProtectionContainerCreate: z.ZodType = z
  .object({
    "friendlyName": z.string().nullish(),
    "backupManagementType": z.string().nullish(),
    "registrationStatus": z.string().nullish(),
    "healthStatus": z.string().nullish(),
    "containerType": z.literal("SQLAGWorkLoadContainer"),
    "protectableObjectType": z.string().nullish(),
    "sourceResourceId": z.string().nullish(),
    "lastUpdatedTime": z.string().nullish(),
    "extendedInfo": AzureWorkloadContainerExtendedInfoCreate.nullish(),
    "workloadType": z.string().nullish(),
    "operationType": z.string().nullish(),
  });

const AzureWorkloadContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("AzureWorkloadContainer"),
  "protectableObjectType": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "extendedInfo": AzureWorkloadContainerExtendedInfoCreate.nullish(),
  "workloadType": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const AzureSqlContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("AzureSqlContainer"),
  "protectableObjectType": z.string().nullish(),
});

const IdentityInfoCreate: z.ZodType = z.object({
  "isSystemAssignedIdentity": z.boolean().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
});

const AzureStorageContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("StorageContainer"),
  "protectableObjectType": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "storageAccountVersion": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "protectedItemCount": z.number().int().nullish(),
  "acquireStorageAccountLock": z.string().nullish(),
  "operationType": z.string().nullish(),
  "accessType": z.string().nullish(),
  "identityInfo": IdentityInfoCreate.nullish(),
});

const AzureVMAppContainerProtectionContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("VMAppContainer"),
  "protectableObjectType": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "extendedInfo": AzureWorkloadContainerExtendedInfoCreate.nullish(),
  "workloadType": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const ContainerIdentityInfoCreate: z.ZodType = z.object({
  "uniqueName": z.string().nullish(),
  "aadTenantId": z.string().nullish(),
  "servicePrincipalClientId": z.string().nullish(),
  "audience": z.string().nullish(),
});

const GenericContainerExtendedInfoCreate: z.ZodType = z.object({
  "rawCertData": z.string().nullish(),
  "containerIdentityInfo": ContainerIdentityInfoCreate.nullish(),
  "serviceEndpoints": z.record(z.string(), z.string().nullable()).nullish(),
});

const GenericContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("GenericContainer"),
  "protectableObjectType": z.string().nullish(),
  "fabricName": z.string().nullish(),
  "extendedInformation": GenericContainerExtendedInfoCreate.nullish(),
});

const MabContainerExtendedInfoCreate: z.ZodType = z.object({
  "lastRefreshedAt": z.string().nullish(),
  "backupItemType": z.string().nullish(),
  "backupItems": z.array(z.string()).nullish(),
  "policyName": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
});

const MABContainerHealthDetailsCreate: z.ZodType = z.object({
  "code": z.number().int().nullish(),
  "title": z.string().nullish(),
  "message": z.string().nullish(),
  "recommendations": z.array(z.string()).nullish(),
});

const MabContainerCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "backupManagementType": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "healthStatus": z.string().nullish(),
  "containerType": z.literal("Windows"),
  "protectableObjectType": z.string().nullish(),
  "canReRegister": z.boolean().nullish(),
  "containerId": z.number().int().nullish(),
  "protectedItemCount": z.number().int().nullish(),
  "agentVersion": z.string().nullish(),
  "extendedInfo": MabContainerExtendedInfoCreate.nullish(),
  "mabContainerHealthDetails": z.array(MABContainerHealthDetailsCreate)
    .nullish(),
  "containerHealthState": z.string().nullish(),
});

const ProtectionContainerCreate: z.ZodType = z.union([
  AzureBackupServerContainerCreate,
  DpmContainerCreate,
  AzureIaaSClassicComputeVMContainerCreate,
  IaaSVMContainerCreate,
  AzureIaaSComputeVMContainerCreate,
  AzureSQLAGWorkloadContainerProtectionContainerCreate,
  AzureWorkloadContainerCreate,
  AzureSqlContainerCreate,
  AzureStorageContainerCreate,
  AzureVMAppContainerProtectionContainerCreate,
  GenericContainerCreate,
  MabContainerCreate,
  z.object({
    "friendlyName": z.string().nullish(),
    "backupManagementType": z.string().nullish(),
    "registrationStatus": z.string().nullish(),
    "healthStatus": z.string().nullish(),
    "containerType": z.string().nullish(),
    "protectableObjectType": z.string().nullish(),
  }),
]);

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

const ProtectionContainer = z.looseObject({
  "friendlyName": z.string().describe("Friendly name of the container.")
    .nullish(),
  "backupManagementType": z.string().describe(
    "Type of backup management for the container.",
  ).nullish(),
  "registrationStatus": z.string().describe(
    "Status of registration of the container with the Recovery Services Vault.",
  ).nullish(),
  "healthStatus": z.string().describe("Status of health of the container.")
    .nullish(),
  "containerType": z.string().describe(
    "Type of the container. The value of this property for: 1. Compute Azure VM is Microsoft.Compute/virtualMachines 2.\nClassic Compute Azure VM is Microsoft.ClassicCompute/virtualMachines 3. Windows machines (like MAB, DPM etc) is\nWindows 4. Azure SQL instance is AzureSqlContainer. 5. Storage containers is StorageContainer. 6. Azure workload\nBackup is VMAppContainer",
  ).nullish(),
  "protectableObjectType": z.string().describe(
    "Type of the protectable object associated with this container",
  ).nullish(),
  "sourceLocation": z.string().describe("Source location of the container")
    .nullish(),
});

const ProtectionContainerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the container whose details need to be fetched.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProtectionContainer.describe(
    "ProtectionContainerResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProtectionContainerCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "name": z.string().describe(
    "Name of the vault-backup-fabric-protection-container (path parameter containerName).",
  ).optional(),
  "properties": ProtectionContainerInput.describe(
    "ProtectionContainerResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers. Registered at `@swamp/azure/recoveryservices/vault-backup-fabric-protection-container`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-backup-fabric-protection-container",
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
        "Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers as last read from Azure",
      schema: ProtectionContainerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-backup-fabric-protection-container, or converge it to the definition (PUT is idempotent).",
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
        "Gets details of the specific container registered to your Recovery Services Vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backup-fabric-protection-container is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Unregisters the given container from your Recovery Services Vault. This is an asynchronous operation. To determine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "inquire": {
      description:
        "This is an async operation and the results should be tracked using location header or Azure-async-url.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["inquire"], "inquire", args, true),
    },
    "backupWorkloadItemsList": {
      description:
        "Provides a pageable list of workload item of a specific container according to the query filter and the pagination",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupWorkloadItemsList"],
          "backupWorkloadItemsList",
          args,
          false,
        ),
    },
  },
};
