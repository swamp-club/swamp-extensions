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

// Auto-generated extension model for @swamp/azure/datareplication/replication-vault-protected-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataReplication/replicationVaults/protectedItems.
 *
 * Protected item model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems",
    "lro": false,
    "query": [
      {
        "arg": "odataOptions",
        "wire": "odataOptions",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "plannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}/plannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataReplication",
    "resourceType": "replicationVaults/protectedItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/protectedItems/{protectedItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "protectedItemName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "properties",
        "2024-09-01",
        null,
      ],
      [
        "properties.policyName",
        "2024-09-01",
        null,
      ],
      [
        "properties.replicationExtensionName",
        "2024-09-01",
        null,
      ],
      [
        "properties.customProperties",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiskControllerInputsInput = z.object({
  "controllerName": z.string().describe(
    "Gets or sets the controller name (IDE,SCSI).",
  ),
  "controllerId": z.number().int().describe("Gets or sets the controller ID."),
  "controllerLocation": z.number().int().describe(
    "Gets or sets the controller Location.",
  ),
});

const HyperVToAzStackHCIDiskInputInput = z.object({
  "diskId": z.string().describe("Gets or sets the disk Id."),
  "storageContainerId": z.string().describe(
    "Gets or sets the target storage account ARM Id.",
  ).nullish(),
  "isDynamic": z.boolean().describe(
    "Gets or sets a value indicating whether dynamic sizing is enabled on the virtual hard disk.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk size in GB."),
  "diskFileFormat": z.string().describe(
    "Gets or sets the type of the virtual hard disk, vhd or vhdx.",
  ),
  "isOsDisk": z.boolean().describe(
    "Gets or sets a value indicating whether disk is os disk.",
  ),
  "diskBlockSize": z.number().int().describe(
    "Gets or sets a value of disk block size.",
  ).nullish(),
  "diskLogicalSectorSize": z.number().int().describe(
    "Gets or sets a value of disk logical sector size.",
  ).nullish(),
  "diskPhysicalSectorSize": z.number().int().describe(
    "Gets or sets a value of disk physical sector size.",
  ).nullish(),
  "diskIdentifier": z.string().describe(
    "Gets or sets a value of disk identifier.",
  ).nullish(),
  "diskController": DiskControllerInputsInput.describe("Disk controller.")
    .nullish(),
});

const VMwareToAzStackHCIDiskInputInput = z.object({
  "diskId": z.string().describe("Gets or sets the disk Id."),
  "storageContainerId": z.string().describe(
    "Gets or sets the target storage account ARM Id.",
  ).nullish(),
  "isDynamic": z.boolean().describe(
    "Gets or sets a value indicating whether dynamic sizing is enabled on the virtual hard disk.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk size in GB."),
  "diskFileFormat": z.string().describe(
    "Gets or sets the type of the virtual hard disk, vhd or vhdx.",
  ),
  "isOsDisk": z.boolean().describe(
    "Gets or sets a value indicating whether disk is os disk.",
  ),
  "diskBlockSize": z.number().int().describe(
    "Gets or sets a value of disk block size.",
  ).nullish(),
  "diskLogicalSectorSize": z.number().int().describe(
    "Gets or sets a value of disk logical sector size.",
  ).nullish(),
  "diskPhysicalSectorSize": z.number().int().describe(
    "Gets or sets a value of disk physical sector size.",
  ).nullish(),
  "diskIdentifier": z.string().describe(
    "Gets or sets a value of disk identifier.",
  ).nullish(),
  "diskController": DiskControllerInputsInput.describe("Disk controller.")
    .nullish(),
});

const HyperVToAzStackHCINicInputInput = z.object({
  "nicId": z.string().describe("Gets or sets the NIC Id."),
  "targetNetworkId": z.string().describe(
    "Gets or sets the target network Id within AzStackHCI Cluster.",
  ).nullish(),
  "testNetworkId": z.string().describe(
    "Gets or sets the target test network Id within AzStackHCI Cluster.",
  ).nullish(),
  "selectionTypeForFailover": z.string().describe(
    "Gets or sets the selection type of the NIC. Known values: NotSelected, SelectedByUser, SelectedByDefault, SelectedByUserOverride.",
  ),
  "isStaticIpMigrationEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether static ip migration is enabled.",
  ).nullish(),
  "isMacMigrationEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether mac address migration is enabled.",
  ).nullish(),
});

const VMwareToAzStackHCINicInputInput = z.object({
  "nicId": z.string().describe("Gets or sets the NIC Id."),
  "label": z.string().describe("Gets or sets the NIC label."),
  "targetNetworkId": z.string().describe(
    "Gets or sets the target network Id within AzStackHCI Cluster.",
  ).nullish(),
  "testNetworkId": z.string().describe(
    "Gets or sets the target test network Id within AzStackHCI Cluster.",
  ).nullish(),
  "selectionTypeForFailover": z.string().describe(
    "Gets or sets the selection type of the NIC. Known values: NotSelected, SelectedByUser, SelectedByDefault, SelectedByUserOverride.",
  ),
  "isStaticIpMigrationEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether static ip migration is enabled.",
  ).nullish(),
  "isMacMigrationEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether mac address migration is enabled.",
  ).nullish(),
});

const ProtectedItemDynamicMemoryConfigInput = z.object({
  "maximumMemoryInMegaBytes": z.number().int().describe(
    "Gets or sets maximum memory in MB.",
  ),
  "minimumMemoryInMegaBytes": z.number().int().describe(
    "Gets or sets minimum memory in MB.",
  ),
  "targetMemoryBufferPercentage": z.number().int().describe(
    "Gets or sets target memory buffer in %.",
  ),
});

const DiskControllerInputsCreate: z.ZodType = z.object({
  "controllerName": z.string().nullish(),
  "controllerId": z.number().int().nullish(),
  "controllerLocation": z.number().int().nullish(),
});

const HyperVToAzStackHCIDiskInputCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "storageContainerId": z.string().nullish(),
  "isDynamic": z.boolean().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "diskFileFormat": z.string().nullish(),
  "isOsDisk": z.boolean().nullish(),
  "diskBlockSize": z.number().int().nullish(),
  "diskLogicalSectorSize": z.number().int().nullish(),
  "diskPhysicalSectorSize": z.number().int().nullish(),
  "diskIdentifier": z.string().nullish(),
  "diskController": DiskControllerInputsCreate.nullish(),
});

const HyperVToAzStackHCINicInputCreate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "selectionTypeForFailover": z.string().nullish(),
  "isStaticIpMigrationEnabled": z.boolean().nullish(),
  "isMacMigrationEnabled": z.boolean().nullish(),
});

const ProtectedItemDynamicMemoryConfigCreate: z.ZodType = z.object({
  "maximumMemoryInMegaBytes": z.number().int().nullish(),
  "minimumMemoryInMegaBytes": z.number().int().nullish(),
  "targetMemoryBufferPercentage": z.number().int().nullish(),
});

const HyperVToAzStackHCIProtectedItemModelCustomPropertiesCreate: z.ZodType = z
  .object({
    "targetHciClusterId": z.string().nullish(),
    "targetArcClusterCustomLocationId": z.string().nullish(),
    "fabricDiscoveryMachineId": z.string().nullish(),
    "disksToInclude": z.array(HyperVToAzStackHCIDiskInputCreate).nullish(),
    "nicsToInclude": z.array(HyperVToAzStackHCINicInputCreate).nullish(),
    "targetVmName": z.string().nullish(),
    "targetResourceGroupId": z.string().nullish(),
    "storageContainerId": z.string().nullish(),
    "hyperVGeneration": z.string().nullish(),
    "targetNetworkId": z.string().nullish(),
    "testNetworkId": z.string().nullish(),
    "targetCpuCores": z.number().int().nullish(),
    "isDynamicRam": z.boolean().nullish(),
    "dynamicMemoryConfig": ProtectedItemDynamicMemoryConfigCreate.nullish(),
    "targetMemoryInMegaBytes": z.number().int().nullish(),
    "runAsAccountId": z.string().nullish(),
    "sourceFabricAgentName": z.string().nullish(),
    "targetFabricAgentName": z.string().nullish(),
    "customLocationRegion": z.string().nullish(),
    "instanceType": z.literal("HyperVToAzStackHCI"),
    "securityOption": z.string().nullish(),
    "convertToGen2": z.boolean().nullish(),
    "migrateAsArcVM": z.boolean().nullish(),
  });

const VMwareToAzStackHCIDiskInputCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "storageContainerId": z.string().nullish(),
  "isDynamic": z.boolean().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "diskFileFormat": z.string().nullish(),
  "isOsDisk": z.boolean().nullish(),
  "diskBlockSize": z.number().int().nullish(),
  "diskLogicalSectorSize": z.number().int().nullish(),
  "diskPhysicalSectorSize": z.number().int().nullish(),
  "diskIdentifier": z.string().nullish(),
  "diskController": DiskControllerInputsCreate.nullish(),
});

const VMwareToAzStackHCINicInputCreate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "label": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "selectionTypeForFailover": z.string().nullish(),
  "isStaticIpMigrationEnabled": z.boolean().nullish(),
  "isMacMigrationEnabled": z.boolean().nullish(),
});

const VMwareToAzStackHCIProtectedItemModelCustomPropertiesCreate: z.ZodType = z
  .object({
    "targetHciClusterId": z.string().nullish(),
    "targetArcClusterCustomLocationId": z.string().nullish(),
    "storageContainerId": z.string().nullish(),
    "targetResourceGroupId": z.string().nullish(),
    "customLocationRegion": z.string().nullish(),
    "disksToInclude": z.array(VMwareToAzStackHCIDiskInputCreate).nullish(),
    "nicsToInclude": z.array(VMwareToAzStackHCINicInputCreate).nullish(),
    "targetVmName": z.string().nullish(),
    "hyperVGeneration": z.string().nullish(),
    "targetNetworkId": z.string().nullish(),
    "testNetworkId": z.string().nullish(),
    "targetCpuCores": z.number().int().nullish(),
    "isDynamicRam": z.boolean().nullish(),
    "dynamicMemoryConfig": ProtectedItemDynamicMemoryConfigCreate.nullish(),
    "targetMemoryInMegaBytes": z.number().int().nullish(),
    "fabricDiscoveryMachineId": z.string().nullish(),
    "runAsAccountId": z.string().nullish(),
    "sourceFabricAgentName": z.string().nullish(),
    "targetFabricAgentName": z.string().nullish(),
    "performAutoResync": z.boolean().nullish(),
    "instanceType": z.literal("VMwareToAzStackHCI"),
    "securityOption": z.string().nullish(),
    "convertToGen2": z.boolean().nullish(),
    "migrateAsArcVM": z.boolean().nullish(),
  });

const ProtectedItemModelCustomPropertiesCreate: z.ZodType = z.union([
  HyperVToAzStackHCIProtectedItemModelCustomPropertiesCreate,
  VMwareToAzStackHCIProtectedItemModelCustomPropertiesCreate,
  z.object({}),
]);

const ProtectedItemModelPropertiesCreate: z.ZodType = z.object({
  "policyName": z.string().nullish(),
  "replicationExtensionName": z.string().nullish(),
  "customProperties": ProtectedItemModelCustomPropertiesCreate.nullish(),
});

const HyperVToAzStackHCINicInputUpdate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "selectionTypeForFailover": z.string().nullish(),
  "isStaticIpMigrationEnabled": z.boolean().nullish(),
  "isMacMigrationEnabled": z.boolean().nullish(),
});

const ProtectedItemDynamicMemoryConfigUpdate: z.ZodType = z.object({
  "maximumMemoryInMegaBytes": z.number().int().nullish(),
  "minimumMemoryInMegaBytes": z.number().int().nullish(),
  "targetMemoryBufferPercentage": z.number().int().nullish(),
});

const HyperVToAzStackHCIProtectedItemModelCustomPropertiesUpdateUpdate:
  z.ZodType = z.object({
    "nicsToInclude": z.array(HyperVToAzStackHCINicInputUpdate).nullish(),
    "targetCpuCores": z.number().int().nullish(),
    "isDynamicRam": z.boolean().nullish(),
    "dynamicMemoryConfig": ProtectedItemDynamicMemoryConfigUpdate.nullish(),
    "targetMemoryInMegaBytes": z.number().int().nullish(),
    "instanceType": z.literal("HyperVToAzStackHCI"),
    "osType": z.string().nullish(),
    "securityOption": z.string().nullish(),
    "convertToGen2": z.boolean().nullish(),
    "migrateAsArcVM": z.boolean().nullish(),
  });

const VMwareToAzStackHCINicInputUpdate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "label": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "selectionTypeForFailover": z.string().nullish(),
  "isStaticIpMigrationEnabled": z.boolean().nullish(),
  "isMacMigrationEnabled": z.boolean().nullish(),
});

const VMwareToAzStackHCIProtectedItemModelCustomPropertiesUpdateUpdate:
  z.ZodType = z.object({
    "nicsToInclude": z.array(VMwareToAzStackHCINicInputUpdate).nullish(),
    "targetCpuCores": z.number().int().nullish(),
    "isDynamicRam": z.boolean().nullish(),
    "dynamicMemoryConfig": ProtectedItemDynamicMemoryConfigUpdate.nullish(),
    "targetMemoryInMegaBytes": z.number().int().nullish(),
    "instanceType": z.literal("VMwareToAzStackHCI"),
    "osType": z.string().nullish(),
    "securityOption": z.string().nullish(),
    "convertToGen2": z.boolean().nullish(),
    "migrateAsArcVM": z.boolean().nullish(),
  });

const ProtectedItemModelCustomPropertiesUpdateUpdate: z.ZodType = z.union([
  HyperVToAzStackHCIProtectedItemModelCustomPropertiesUpdateUpdate,
  VMwareToAzStackHCIProtectedItemModelCustomPropertiesUpdateUpdate,
  z.object({}),
]);

const ProtectedItemModelPropertiesUpdateUpdate: z.ZodType = z.object({
  "customProperties": ProtectedItemModelCustomPropertiesUpdateUpdate.nullish(),
});

const PlannedFailoverModelCustomPropertiesInput = z.looseObject({});

const PlannedFailoverModelPropertiesInput = z.object({
  "customProperties": PlannedFailoverModelCustomPropertiesInput.describe(
    "Planned failover model custom properties.",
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

const ProtectedItemJobProperties = z.looseObject({
  "scenarioName": z.string().describe("Gets or sets protection scenario name.")
    .nullish(),
  "id": z.string().describe("Gets or sets job Id.").nullish(),
  "name": z.string().describe("Gets or sets job name.").nullish(),
  "displayName": z.string().describe(
    "Gets or sets the job friendly display name.",
  ).nullish(),
  "state": z.string().describe("Gets or sets job state.").nullish(),
  "startTime": z.string().describe("Gets or sets start time of the job.")
    .nullish(),
  "endTime": z.string().describe("Gets or sets end time of the job.").nullish(),
});

const InnerHealthErrorModel = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to uniquely identify the count of items affected by a specific category and severity as well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const ProtectedItemModelCustomProperties = z.looseObject({});

const ProtectedItemModelProperties = z.looseObject({
  "policyName": z.string().describe("Gets or sets the policy name.").nullish(),
  "replicationExtensionName": z.string().describe(
    "Gets or sets the replication extension name.",
  ).nullish(),
  "correlationId": z.string().describe(
    "Gets or sets the protected item correlation Id.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the fabric agent.",
  ).nullish(),
  "protectionState": z.string().describe("Gets or sets the protection state.")
    .nullish(),
  "protectionStateDescription": z.string().describe(
    "Gets or sets the protection state description.",
  ).nullish(),
  "testFailoverState": z.string().describe(
    "Gets or sets the test failover state.",
  ).nullish(),
  "testFailoverStateDescription": z.string().describe(
    "Gets or sets the Test failover state description.",
  ).nullish(),
  "resynchronizationState": z.string().describe(
    "Gets or sets the resynchronization state.",
  ).nullish(),
  "fabricObjectId": z.string().describe("Gets or sets the fabric object Id.")
    .nullish(),
  "fabricObjectName": z.string().describe(
    "Gets or sets the fabric object name.",
  ).nullish(),
  "sourceFabricProviderId": z.string().describe(
    "Gets or sets the source fabric provider Id.",
  ).nullish(),
  "targetFabricProviderId": z.string().describe(
    "Gets or sets the target fabric provider Id.",
  ).nullish(),
  "fabricId": z.string().describe("Gets or sets the fabric Id.").nullish(),
  "targetFabricId": z.string().describe("Gets or sets the target fabric Id.")
    .nullish(),
  "fabricAgentId": z.string().describe("Gets or sets the fabric agent Id.")
    .nullish(),
  "targetFabricAgentId": z.string().describe(
    "Gets or sets the target fabric agent Id.",
  ).nullish(),
  "resyncRequired": z.boolean().describe(
    "Gets or sets a value indicating whether resynchronization is required or not.",
  ).nullish(),
  "lastSuccessfulPlannedFailoverTime": z.string().describe(
    "Gets or sets the Last successful planned failover time.",
  ).nullish(),
  "lastSuccessfulUnplannedFailoverTime": z.string().describe(
    "Gets or sets the Last successful unplanned failover time.",
  ).nullish(),
  "lastSuccessfulTestFailoverTime": z.string().describe(
    "Gets or sets the Last successful test failover time.",
  ).nullish(),
  "currentJob": ProtectedItemJobProperties.describe(
    "Gets or sets the current scenario.",
  ).nullish(),
  "allowedJobs": z.array(z.string()).describe(
    "Gets or sets the allowed scenarios on the protected item.",
  ).nullish(),
  "lastFailedEnableProtectionJob": ProtectedItemJobProperties.describe(
    "Gets or sets the last failed enabled protection job.",
  ).nullish(),
  "lastFailedPlannedFailoverJob": ProtectedItemJobProperties.describe(
    "Gets or sets the last failed planned failover job.",
  ).nullish(),
  "lastTestFailoverJob": ProtectedItemJobProperties.describe(
    "Gets or sets the last test failover job.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "Gets or sets protected item replication health.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the list of health errors.",
  ).nullish(),
  "customProperties": ProtectedItemModelCustomProperties.describe(
    "Protected item model custom properties.",
  ).nullish(),
});

const ProtectedItemModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The protected item name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProtectedItemModelProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProtectedItemModelPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProtectedItemModelPropertiesUpdateUpdate.nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the replication-vault-protected-item (path parameter protectedItemName).",
  ).optional(),
  "properties": z.object({
    "policyName": z.string().describe("Gets or sets the policy name.")
      .nullish(),
    "replicationExtensionName": z.string().describe(
      "Gets or sets the replication extension name.",
    ).nullish(),
    "customProperties": z.looseObject({
      "targetHciClusterId": z.string().describe(
        "Gets or sets the Target HCI Cluster ARM Id.",
      ).nullish(),
      "targetArcClusterCustomLocationId": z.string().describe(
        "Gets or sets the Target Arc Cluster Custom Location ARM Id.",
      ).nullish(),
      "fabricDiscoveryMachineId": z.string().describe(
        "Gets or sets the ARM Id of the discovered machine.",
      ).nullish(),
      "disksToInclude": z.union([
        z.array(HyperVToAzStackHCIDiskInputInput),
        z.array(VMwareToAzStackHCIDiskInputInput),
      ]).describe("Gets or sets the list of disks to replicate.").nullish(),
      "nicsToInclude": z.union([
        z.array(HyperVToAzStackHCINicInputInput),
        z.array(VMwareToAzStackHCINicInputInput),
      ]).describe("Gets or sets the list of VM NIC to replicate.").nullish(),
      "targetVmName": z.string().describe(
        "Gets or sets the target VM display name.",
      ).nullish(),
      "targetResourceGroupId": z.string().describe(
        "Gets or sets the target resource group ARM Id.",
      ).nullish(),
      "storageContainerId": z.string().describe(
        "Gets or sets the target storage container ARM Id.",
      ).nullish(),
      "hyperVGeneration": z.string().describe(
        "Gets or sets the hypervisor generation of the virtual machine.",
      ).nullish(),
      "targetNetworkId": z.string().describe(
        "Gets or sets the target network Id within AzStackHCI Cluster.",
      ).nullish(),
      "testNetworkId": z.string().describe(
        "Gets or sets the target test network Id within AzStackHCI Cluster.",
      ).nullish(),
      "targetCpuCores": z.number().int().describe(
        "Gets or sets the target CPU cores.",
      ).nullish(),
      "isDynamicRam": z.boolean().describe(
        "Gets or sets a value indicating whether memory is dynamical.",
      ).nullish(),
      "dynamicMemoryConfig": ProtectedItemDynamicMemoryConfigInput.describe(
        "Protected item dynamic memory config.",
      ).nullish(),
      "targetMemoryInMegaBytes": z.number().int().describe(
        "Gets or sets the target memory in mega-bytes.",
      ).nullish(),
      "runAsAccountId": z.string().describe(
        "Gets or sets the Run As account Id.",
      ).nullish(),
      "sourceFabricAgentName": z.string().describe(
        "Gets or sets the source fabric agent name.",
      ).nullish(),
      "targetFabricAgentName": z.string().describe(
        "Gets or sets the target fabric agent name.",
      ).nullish(),
      "customLocationRegion": z.string().describe(
        "Gets or sets the location of Azure Arc HCI custom location resource.",
      ).nullish(),
      "instanceType": z.union([
        z.literal("HyperVToAzStackHCI"),
        z.literal("VMwareToAzStackHCI"),
      ]).describe("Gets or sets the instance type.").nullish(),
      "securityOption": z.string().describe(
        "Gets or sets the security options for this VM. Known values: None, SecureBootEnabled, EnablevTPM, TrustedLaunch.",
      ).nullish(),
      "convertToGen2": z.boolean().describe(
        "Gets or sets a value indicating whether conversion to Gen 2 is required.",
      ).nullish(),
      "migrateAsArcVM": z.boolean().describe(
        "Gets or sets a value indicating whether VM is to be migrated as Arc VM.",
      ).nullish(),
      "performAutoResync": z.boolean().describe(
        "Gets or sets a value indicating whether auto resync is to be done.",
      ).nullish(),
      "osType": z.string().describe("Gets or sets the type of the OS.")
        .nullish(),
    }).describe("Protected item model custom properties.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.DataReplication/replicationVaults/protectedItems. Registered at `@swamp/azure/datareplication/replication-vault-protected-item`. */
export const model = {
  type: "@swamp/azure/datareplication/replication-vault-protected-item",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, vaultName, name, properties",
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
        "Microsoft.DataReplication/replicationVaults/protectedItems as last read from Azure",
      schema: ProtectedItemModel,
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
        "A replication-vault-protected-item found by list, named from its ARM ID",
      schema: ProtectedItemModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the replication-vault-protected-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the replication-vault-protected-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Performs update on the protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Removes the protected item.",
      arguments: z.object({
        "forceDelete": z.boolean().describe(
          "A flag indicating whether to do force delete or not.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List replication-vault-protected-item resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "odataOptions": z.string().describe("OData options.").optional(),
        "continuationToken": z.string().describe("Continuation token.")
          .optional(),
        "pageSize": z.number().int().describe("Page size.").optional(),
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
    "plannedFailover": {
      description: "Performs the planned failover on the protected item.",
      arguments: z.object({
        "propertiesArg": PlannedFailoverModelPropertiesInput.describe(
          "Planned failover model properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["plannedFailover"],
          "plannedFailover",
          args,
          true,
        ),
    },
  },
};
