// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/batch/batch-account-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Batch/batchAccounts/pools.
 *
 * Contains information about a pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "list:listByBatchAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools",
    "lro": false,
    "query": [
      {
        "arg": "maxresults",
        "wire": "maxresults",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "disableAutoScale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}/disableAutoScale",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "stopResize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}/stopResize",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Batch",
    "resourceType": "batchAccounts/pools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/pools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties.vmSkuProfile",
        "2026-10-01",
        null,
      ],
      [
        "properties.vmSkuProfile.vmSizes",
        "2024-07-01",
        null,
      ],
      [
        "properties.vmSkuProfile.vmSizes[].name",
        "2024-07-01",
        null,
      ],
      [
        "properties.vmSkuProfile.vmSizes[].rank",
        "2024-07-01",
        null,
      ],
      [
        "properties.vmSkuProfile.allocationStrategy",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.imageReference.sharedGalleryImageId",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.imageReference.communityGalleryImageId",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].storageAccountType",
        null,
        "2025-06-01",
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.storageAccountType",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.securityProfile",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.securityProfile.securityEncryptionType",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.securityProfile.diskEncryptionSet",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.securityProfile.diskEncryptionSet.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.diskEncryptionSet",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.dataDisks[].managedDisk.diskEncryptionSet.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.type",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerImageNames",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries[].username",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries[].password",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries[].registryServer",
        "2018-12-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries[].identityReference",
        "2021-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.containerConfiguration.containerRegistries[].identityReference.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration",
        "2020-03-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.targets",
        "2020-03-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.customerManagedKey",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.customerManagedKey.keyUrl",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.customerManagedKey.rotationToLatestKeyVersionEnabled",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.customerManagedKey.identityReference",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.diskEncryptionConfiguration.customerManagedKey.identityReference.resourceId",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.nodePlacementConfiguration",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.nodePlacementConfiguration.policy",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].name",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].publisher",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].type",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].typeHandlerVersion",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].autoUpgradeMinorVersion",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].enableAutomaticUpgrade",
        "2023-05-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].settings",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].protectedSettings",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.extensions[].provisionAfterExtensions",
        "2021-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.ephemeralOSDiskSettings",
        "2021-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.ephemeralOSDiskSettings.placement",
        "2021-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.storageAccountType",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.securityProfile",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.securityProfile.securityEncryptionType",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.securityProfile.diskEncryptionSet",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.securityProfile.diskEncryptionSet.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.diskEncryptionSet",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.managedDisk.diskEncryptionSet.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.diskSizeGB",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.osDisk.writeAcceleratorEnabled",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.securityType",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.encryptionAtHost",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.uefiSettings",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.uefiSettings.secureBootEnabled",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.uefiSettings.vTpmEnabled",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings",
        "2025-06-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.enabled",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.imds",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.imds.mode",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.imds.inVMAccessControlProfileReferenceId",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.wireServer",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.wireServer.mode",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.securityProfile.proxyAgentSettings.wireServer.inVMAccessControlProfileReferenceId",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.serviceArtifactReference",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.serviceArtifactReference.id",
        "2023-11-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.hardwareProfile",
        "2026-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.hardwareProfile.vmSizeProperties",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.hardwareProfile.vmSizeProperties.vCPUsAvailable",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.hardwareProfile.vmSizeProperties.vCPUsPerCore",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.placement",
        "2026-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.placement.zonePlacementPolicy",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy",
        "2026-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy.zoneAllocationPolicy",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy.zoneAllocationPolicy.maxZoneCount",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy.enabled",
        "2024-07-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.virtualMachineConfiguration.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy.value",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.dynamicVnetAssignmentScope",
        "2022-10-01",
        null,
      ],
      [
        "properties.networkConfiguration.endpointConfiguration.inboundNatPools[].networkSecurityGroupRules[].sourcePortRanges",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.provision",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.ipAddressIds",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.ipFamilies",
        "2025-06-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.ipTags",
        "2025-06-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.ipTags[].ipTagType",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.publicIPAddressConfiguration.ipTags[].tag",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.enableAcceleratedNetworking",
        "2023-05-01",
        null,
      ],
      [
        "properties.taskSlotsPerNode",
        "2020-09-01",
        null,
      ],
      [
        "properties.taskSchedulingPolicy.jobDefaultOrder",
        "2025-06-01",
        null,
      ],
      [
        "properties.userAccounts[].windowsUserConfiguration",
        "2018-12-01",
        null,
      ],
      [
        "properties.userAccounts[].windowsUserConfiguration.loginMode",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].autoStorageContainerName",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].storageContainerUrl",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].httpUrl",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].blobPrefix",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].identityReference",
        "2021-06-01",
        null,
      ],
      [
        "properties.startTask.resourceFiles[].identityReference.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.startTask.containerSettings",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.containerRunOptions",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.imageName",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry.username",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry.password",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry.registryServer",
        "2018-12-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry.identityReference",
        "2021-06-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.registry.identityReference.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.workingDirectory",
        "2019-08-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.containerHostBatchBindMounts",
        "2024-07-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.containerHostBatchBindMounts[].source",
        "2024-07-01",
        null,
      ],
      [
        "properties.startTask.containerSettings.containerHostBatchBindMounts[].isReadOnly",
        "2024-07-01",
        null,
      ],
      [
        "properties.certificates",
        null,
        "2025-06-01",
      ],
      [
        "properties.applicationLicenses",
        null,
        "2025-06-01",
      ],
      [
        "properties.mountConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.accountName",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.containerName",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.accountKey",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.sasKey",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.blobfuseOptions",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.relativeMountPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.identityReference",
        "2021-06-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureBlobFileSystemConfiguration.identityReference.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.mountConfiguration[].nfsMountConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].nfsMountConfiguration.source",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].nfsMountConfiguration.relativeMountPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].nfsMountConfiguration.mountOptions",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration.userName",
        "2022-10-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration.source",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration.relativeMountPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration.mountOptions",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].cifsMountConfiguration.password",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration.accountName",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration.azureFileUrl",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration.accountKey",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration.relativeMountPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.mountConfiguration[].azureFileShareConfiguration.mountOptions",
        "2019-08-01",
        null,
      ],
      [
        "properties.targetNodeCommunicationMode",
        "2022-10-01",
        "2025-06-01",
      ],
      [
        "properties.upgradePolicy",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.mode",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.disableAutomaticRollback",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.enableAutomaticOSUpgrade",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.useRollingUpgradePolicy",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.osRollingUpgradeDeferral",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.enableCrossZoneUpgrade",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxBatchInstancePercent",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxUnhealthyInstancePercent",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxUnhealthyUpgradedInstancePercent",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.pauseTimeBetweenBatches",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.prioritizeUnhealthyInstances",
        "2024-02-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.rollbackFailedInstancesOnPolicyBreach",
        "2024-02-01",
        null,
      ],
      [
        "properties.resourceTags",
        "2023-11-01",
        "2025-06-01",
      ],
      [
        "identity",
        "2021-01-01",
        null,
      ],
      [
        "identity.type",
        "2021-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-01-01",
        null,
      ],
      [
        "tags",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualMachineSkuProfileVmSizeInput: z.ZodType = z.object({
  "name": z.string().describe(
    'The name of the VM size (for example, "Standard_D8s_v5").',
  ),
  "rank": z.number().int().describe(
    "The 0-based rank (a.k.a. priority) associated with this VM size. Lower values indicate higher priority. Rank is required only when the allocation strategy is 'Prioritized' and must be omitted otherwise.",
  ).nullish(),
});

const VirtualMachineSkuProfileInput: z.ZodType = z.object({
  "vmSizes": z.array(VirtualMachineSkuProfileVmSizeInput).describe(
    "The list of VM sizes (up to 5) that may be allocated for the Pool. VM sizes may span the supported A, B, D, E, and F VM families, but must have the same vCPU count and CPU architecture and compatible VM capabilities. This must be specified when the vmSkuProfile is provided during Pool creation.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy used to select VM sizes from vmSizes. Defaults to LowestPrice when not specified. Known values: LowestPrice, CapacityOptimized, Prioritized.",
  ).nullish(),
});

const ImageReferenceInput: z.ZodType = z.object({
  "publisher": z.string().describe(
    "For example, Canonical or MicrosoftWindowsServer.",
  ).nullish(),
  "offer": z.string().describe("For example, UbuntuServer or WindowsServer.")
    .nullish(),
  "sku": z.string().describe("For example, 18.04-LTS or 2022-datacenter.")
    .nullish(),
  "version": z.string().describe(
    "A value of 'latest' can be specified to select the latest version of an image. If omitted, the default is 'latest'.",
  ).nullish(),
  "id": z.string().describe(
    "This property is mutually exclusive with other properties. The Azure Compute Gallery Image must have replicas in the same region as the Azure Batch account. For information about the firewall settings for the Batch node agent to communicate with the Batch service see https://learn.microsoft.com/azure/batch/batch-api-basics#virtual-network-vnet-and-firewall-configuration.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "This property is mutually exclusive with other properties and can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "This property is mutually exclusive with other properties and can be fetched from community gallery image GET call.",
  ).nullish(),
});

const WindowsConfigurationInput: z.ZodType = z.object({
  "enableAutomaticUpdates": z.boolean().describe(
    "If omitted, the default value is true.",
  ).nullish(),
});

const DiskEncryptionSetParametersInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The ARM resource id of the disk encryption set. The resource should be in the same subscription as the Batch account.",
  ),
});

const VMDiskSecurityProfileInput: z.ZodType = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob. **Note**: It can be set for only Confidential VMs and required when using Confidential VMs. Known values: NonPersistedTPM, VMGuestStateOnly, DiskWithVMGuestState.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob. It can be set only in UserSubscription mode.",
  ).nullish(),
});

const ManagedDiskInput: z.ZodType = z.object({
  "storageAccountType": z.enum([
    "Standard_LRS",
    "Premium_LRS",
    "StandardSSD_LRS",
  ]).describe(
    "The storage account type for use in creating data disks or OS disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile settings for the managed disk. **Note**: It can only be set for Confidential VMs and is required when using Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk. It can be set only in UserSubscription mode.",
  ).nullish(),
});

const DataDiskInput: z.ZodType = z.object({
  "lun": z.number().int().describe(
    "The lun is used to uniquely identify each data disk. If attaching multiple disks, each should have a distinct lun. The value must be between 0 and 63, inclusive.",
  ),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Values are:\n\nnone - The caching mode for the disk is not enabled.\nreadOnly - The caching mode for the disk is read only.\nreadWrite - The caching mode for the disk is read and write.\n\nThe default value for caching is none. For information about the caching options see: https://blogs.msdn.microsoft.com/windowsazurestorage/2012/06/27/exploring-windows-azure-drives-disks-and-images/.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "The initial disk size in GB when creating new data disk.",
  ),
  "storageAccountType": z.enum([
    "Standard_LRS",
    "Premium_LRS",
    "StandardSSD_LRS",
  ]).describe(
    'If omitted, the default is "Standard_LRS". Values are:\n\nStandard_LRS - The data disk should use standard locally redundant storage.\nPremium_LRS - The data disk should use premium locally redundant storage.',
  ).nullish(),
  "managedDisk": ManagedDiskInput.describe("The managed disk parameters.")
    .nullish(),
});

const ComputeNodeIdentityReferenceInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "The ARM resource id of the user assigned identity.",
  ).nullish(),
});

const ContainerRegistryInput: z.ZodType = z.object({
  "username": z.string().describe(
    "The user name to log into the registry server.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to log into the registry server.",
  ).nullish(),
  "registryServer": z.string().describe(
    'If omitted, the default is "docker.io".',
  ).nullish(),
  "identityReference": ComputeNodeIdentityReferenceInput.describe(
    "The reference to a user assigned identity associated with the Batch pool which a compute node will use.",
  ).nullish(),
});

const ContainerConfigurationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The container technology to be used. Known values: DockerCompatible, CriCompatible.",
  ),
  "containerImageNames": z.array(z.string()).describe(
    'This is the full image reference, as would be specified to "docker pull". An image will be sourced from the default Docker registry unless the image is fully qualified with an alternative registry.',
  ).nullish(),
  "containerRegistries": z.array(ContainerRegistryInput).describe(
    "If any images must be downloaded from a private registry which requires credentials, then those credentials must be provided here.",
  ).nullish(),
});

const DiskCustomerManagedKeyInput: z.ZodType = z.object({
  "keyUrl": z.string().describe(
    "Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.",
  ).nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Set this flag to true to enable auto-updating of the Disk Encryption to the latest key version. Default is false.",
  ).nullish(),
  "identityReference": ComputeNodeIdentityReferenceInput.describe(
    "The reference of one of the pool identities to encrypt Disk. This identity will be used to access the KeyVault.",
  ).nullish(),
});

const DiskEncryptionConfigurationInput: z.ZodType = z.object({
  "targets": z.array(z.enum(["OsDisk", "TemporaryDisk"])).describe(
    'On Linux pool, only "TemporaryDisk" is supported; on Windows pool, "OsDisk" and "TemporaryDisk" must be specified.',
  ).nullish(),
  "customerManagedKey": DiskCustomerManagedKeyInput.describe(
    "Customer Managed Key will encrypt OS Disk by EncryptionAtRest, and by default we will encrypt the data disk as well. It can be used only when the pool is configured with an identity and OsDisk is set as one of the targets of DiskEncryption.",
  ).nullish(),
});

const NodePlacementConfigurationInput: z.ZodType = z.object({
  "policy": z.enum(["Regional", "Zonal"]).describe(
    "Allocation policy used by Batch Service to provision the nodes. If not specified, Batch will use the regional policy.",
  ).nullish(),
});

const VMExtensionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the virtual machine extension."),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ),
  "type": z.string().describe("The type of the extensions."),
  "typeHandlerVersion": z.string().describe("The version of script handler.")
    .nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.unknown().describe(
    "JSON formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const DiffDiskSettingsInput: z.ZodType = z.object({
  "placement": z.enum(["CacheDisk"]).describe(
    "This property can be used by user in the request to choose which location the operating system should be in. e.g., cache disk space for Ephemeral OS disk provisioning. For more information on Ephemeral OS disk size requirements, please refer to Ephemeral OS disk size requirements for Windows VMs at https://learn.microsoft.com/azure/virtual-machines/windows/ephemeral-os-disks#size-requirements and Linux VMs at https://learn.microsoft.com/azure/virtual-machines/linux/ephemeral-os-disks#size-requirements.",
  ).nullish(),
});

const OSDiskInput: z.ZodType = z.object({
  "ephemeralOSDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "The type of caching to enable for the disk.",
  ).nullish(),
  "managedDisk": ManagedDiskInput.describe("The managed disk parameters.")
    .nullish(),
  "diskSizeGB": z.number().int().describe(
    "The initial disk size in GB when creating new OS disk.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
});

const UefiSettingsInput: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine.",
  ).nullish(),
});

const HostEndpointSettingsInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Specifies the access control policy execution mode. Known values: Audit, Enforce.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the reference to the InVMAccessControlProfileVersion resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}.",
  ).nullish(),
});

const ProxyAgentSettingsInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether Metadata Security Protocol feature should be enabled on the virtual machine or virtual machine scale set. Default is False.",
  ).nullish(),
  "imds": HostEndpointSettingsInput.describe("Settings for the IMDS endpoint.")
    .nullish(),
  "wireServer": HostEndpointSettingsInput.describe(
    "Settings for the WireServer endpoint.",
  ).nullish(),
});

const SecurityProfileInput: z.ZodType = z.object({
  "securityType": z.enum(["trustedLaunch", "confidentialVM"]).describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself.",
  ).nullish(),
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies ProxyAgent settings while creating the virtual machine.",
  ).nullish(),
});

const ServiceArtifactReferenceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ),
});

const VmSizePropertiesInput: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size.",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size. **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfileInput: z.ZodType = z.object({
  "vmSizeProperties": VmSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine.",
  ).nullish(),
});

const PlacementInput: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().describe(
    "Auto delegates zone selection and balancing to the virtual machine scale set. Known values: Auto.",
  ),
});

const MaxInstancePercentPerZonePolicyInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether the maximum instance percentage policy is enabled.",
  ).nullish(),
  "value": z.number().int().describe(
    "The maximum percentage of pool instances that may be allocated in a single availability zone.",
  ),
});

const ZoneAllocationPolicyInput: z.ZodType = z.object({
  "maxZoneCount": z.number().int().describe(
    "The maximum number of availability zones that may be used. The value cannot exceed the number of zones supported by the region.",
  ).nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyInput
    .describe(
      "The policy that limits the percentage of pool instances that may be allocated in a single availability zone.",
    ).nullish(),
});

const ResiliencyPolicyInput: z.ZodType = z.object({
  "zoneAllocationPolicy": ZoneAllocationPolicyInput.describe(
    "The policy that controls allocation across availability zones.",
  ),
});

const VirtualMachineConfigurationInput: z.ZodType = z.object({
  "imageReference": ImageReferenceInput.describe(
    "A reference to an Azure Virtual Machines Marketplace image or the Azure Image resource of a custom Virtual Machine. To get the list of all imageReferences verified by Azure Batch, see the 'List supported node agent SKUs' operation.",
  ),
  "nodeAgentSkuId": z.string().describe(
    "The Batch node agent is a program that runs on each node in the pool, and provides the command-and-control interface between the node and the Batch service. There are different implementations of the node agent, known as SKUs, for different operating systems. You must specify a node agent SKU which matches the selected image reference. To get the list of supported node agent SKUs along with their list of verified image references, see the 'List supported node agent SKUs' operation.",
  ),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "This property must not be specified if the imageReference specifies a Linux OS image.",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "This property must be specified if the compute nodes in the pool need to have empty data disks attached to them.",
  ).nullish(),
  "licenseType": z.string().describe(
    "This only applies to images that contain the Windows operating system, and should only be used when you hold valid on-premises licenses for the nodes which will be deployed. If omitted, no on-premises licensing discount is applied. Values are:\n\nWindows_Server - The on-premises license is for Windows Server.\nWindows_Client - The on-premises license is for Windows Client.",
  ).nullish(),
  "containerConfiguration": ContainerConfigurationInput.describe(
    "If specified, setup is performed on each node in the pool to allow tasks to run in containers. All regular tasks and job manager tasks run on this pool must specify the containerSettings property, and all other tasks may specify it.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationInput.describe(
    "If specified, encryption is performed on each node in the pool during node provisioning.",
  ).nullish(),
  "nodePlacementConfiguration": NodePlacementConfigurationInput.describe(
    "This configuration will specify rules on how nodes in the pool will be physically allocated.",
  ).nullish(),
  "extensions": z.array(VMExtensionInput).describe(
    "If specified, the extensions mentioned in this configuration will be installed on each node.",
  ).nullish(),
  "osDisk": OSDiskInput.describe(
    "Contains configuration for ephemeral OSDisk settings.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the security profile settings for the virtual machine or virtual machine scale set.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceInput.describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware settings for the compute nodes.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "The availability zone placement policy for compute nodes in the pool. Set zonePlacementPolicy to Auto to delegate availability zone selection and balancing to the virtual machine scale set.\nOn pool creation, if placement is omitted, Batch uses nodePlacementConfiguration when it is specified; otherwise, the pool uses Regional placement, which provides no availability zone distribution guarantee. This property cannot be combined with nodePlacementConfiguration.\nOn PATCH, omitting placement preserves the existing placement policy, including when virtualMachineConfiguration is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting placement clears the placement policy.",
  ).nullish(),
  "resiliencyPolicy": ResiliencyPolicyInput.describe(
    "The resiliency policy for compute nodes in the pool. This property requires placement.zonePlacementPolicy to be Auto.\nOn PATCH, omitting resiliencyPolicy preserves the existing resiliency policy independently of whether placement is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting resiliencyPolicy clears the resiliency policy.",
  ).nullish(),
});

const DeploymentConfigurationInput: z.ZodType = z.object({
  "virtualMachineConfiguration": VirtualMachineConfigurationInput.describe(
    "The configuration for compute nodes in a pool based on the Azure Virtual Machines infrastructure.",
  ).nullish(),
});

const FixedScaleSettingsInput: z.ZodType = z.object({
  "resizeTimeout": z.string().describe(
    "The default value is 15 minutes. Timeout values use ISO 8601 format. For example, use PT10M for 10 minutes. The minimum value is 5 minutes. If you specify a value less than 5 minutes, the Batch service rejects the request with an error; if you are calling the REST API directly, the HTTP status code is 400 (Bad Request).",
  ).nullish(),
  "targetDedicatedNodes": z.number().int().describe(
    "At least one of targetDedicatedNodes, targetLowPriorityNodes must be set.",
  ).nullish(),
  "targetLowPriorityNodes": z.number().int().describe(
    "At least one of targetDedicatedNodes, targetLowPriorityNodes must be set.",
  ).nullish(),
  "nodeDeallocationOption": z.enum(["Requeue", "Terminate", "TaskCompletion"])
    .describe("If omitted, the default value is Requeue.").nullish(),
});

const AutoScaleSettingsInput: z.ZodType = z.object({
  "formula": z.string().describe(
    "A formula for the desired number of compute nodes in the pool.",
  ),
  "evaluationInterval": z.string().describe(
    "If omitted, the default value is 15 minutes (PT15M).",
  ).nullish(),
});

const ScaleSettingsInput: z.ZodType = z.object({
  "fixedScale": FixedScaleSettingsInput.describe(
    "This property and autoScale are mutually exclusive and one of the properties must be specified.",
  ).nullish(),
  "autoScale": AutoScaleSettingsInput.describe(
    "This property and fixedScale are mutually exclusive and one of the properties must be specified.",
  ).nullish(),
});

const NetworkSecurityGroupRuleInput: z.ZodType = z.object({
  "priority": z.number().int().describe(
    "Priorities within a pool must be unique and are evaluated in order of priority. The lower the number the higher the priority. For example, rules could be specified with order numbers of 150, 250, and 350. The rule with the order number of 150 takes precedence over the rule that has an order of 250. Allowed priorities are 150 to 4096. If any reserved or duplicate values are provided the request fails with HTTP status code 400.",
  ),
  "access": z.enum(["Allow", "Deny"]).describe(
    "The action that should be taken for a specified IP address, subnet range or tag.",
  ),
  "sourceAddressPrefix": z.string().describe(
    "Valid values are a single IP address (i.e. 10.10.10.10), IP subnet (i.e. 192.168.1.0/24), default tag, or * (for all addresses).  If any other values are provided the request fails with HTTP status code 400.",
  ),
  "sourcePortRanges": z.array(z.string()).describe(
    "Valid values are '*' (for all ports 0 - 65535) or arrays of ports or port ranges (i.e. 100-200). The ports should in the range of 0 to 65535 and the port ranges or ports can't overlap. If any other values are provided the request fails with HTTP status code 400. Default value will be *.",
  ).nullish(),
});

const InboundNatPoolInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name must be unique within a Batch pool, can contain letters, numbers, underscores, periods, and hyphens. Names must start with a letter or number, must end with a letter, number, or underscore, and cannot exceed 77 characters.  If any invalid values are provided the request fails with HTTP status code 400.",
  ),
  "protocol": z.enum(["TCP", "UDP"]).describe("The protocol of the endpoint."),
  "backendPort": z.number().int().describe(
    "This must be unique within a Batch pool. Acceptable values are between 1 and 65535 except for 29876 and 29877 as these are reserved. If any reserved values are provided the request fails with HTTP status code 400.",
  ),
  "frontendPortRangeStart": z.number().int().describe(
    "Acceptable values range between 1 and 65534 except ports from 50000 to 55000 which are reserved. All ranges within a pool must be distinct and cannot overlap. If any reserved or overlapping values are provided the request fails with HTTP status code 400.",
  ),
  "frontendPortRangeEnd": z.number().int().describe(
    "Acceptable values range between 1 and 65534 except ports from 50000 to 55000 which are reserved by the Batch service. All ranges within a pool must be distinct and cannot overlap. If any reserved or overlapping values are provided the request fails with HTTP status code 400.",
  ),
  "networkSecurityGroupRules": z.array(NetworkSecurityGroupRuleInput).describe(
    "The maximum number of rules that can be specified across all the endpoints on a Batch pool is 25. If no network security group rules are specified, a default rule will be created to allow inbound access to the specified backendPort. If the maximum number of network security group rules is exceeded the request fails with HTTP status code 400.",
  ).nullish(),
});

const PoolEndpointConfigurationInput: z.ZodType = z.object({
  "inboundNatPools": z.array(InboundNatPoolInput).describe(
    "The maximum number of inbound NAT pools per Batch pool is 5. If the maximum number of inbound NAT pools is exceeded the request fails with HTTP status code 400. This cannot be specified if the IPAddressProvisioningType is NoPublicIPAddresses.",
  ),
});

const IPTagInput: z.ZodType = z.object({
  "ipTagType": z.string().describe("Example: FirstPartyUsage.").nullish(),
  "tag": z.string().describe("Example: SQL.").nullish(),
});

const PublicIPAddressConfigurationInput: z.ZodType = z.object({
  "provision": z.enum(["BatchManaged", "UserManaged", "NoPublicIPAddresses"])
    .describe("The default value is BatchManaged").nullish(),
  "ipAddressIds": z.array(z.string()).describe(
    "The number of IPs specified here limits the maximum size of the Pool - 100 dedicated nodes or 100 Spot/low-priority nodes can be allocated for each public IP. For example, a pool needing 250 dedicated VMs would need at least 3 public IPs specified. Each element of this collection is of the form: /subscriptions/{subscription}/resourceGroups/{group}/providers/Microsoft.Network/publicIPAddresses/{ip}.",
  ).nullish(),
  "ipFamilies": z.array(z.string()).describe(
    "IP families are used to determine single-stack or dual-stack pools. For single-stack, the expected value is IPv4. For dual-stack, the expected values are IPv4 and IPv6.",
  ).nullish(),
  "ipTags": z.array(IPTagInput).describe(
    "IP Tags that will applied to new Public IPs that Batch creates.",
  ).nullish(),
});

const NetworkConfigurationInput: z.ZodType = z.object({
  "subnetId": z.string().describe(
    "The virtual network must be in the same region and subscription as the Azure Batch account. The specified subnet should have enough free IP addresses to accommodate the number of nodes in the pool. If the subnet doesn't have enough free IP addresses, the pool will partially allocate compute nodes and a resize error will occur. The 'MicrosoftAzureBatch' service principal must have the 'Classic Virtual Machine Contributor' Role-Based Access Control (RBAC) role for the specified VNet. The specified subnet must allow communication from the Azure Batch service to be able to schedule tasks on the compute nodes. This can be verified by checking if the specified VNet has any associated Network Security Groups (NSG). If communication to the compute nodes in the specified subnet is denied by an NSG, then the Batch service will set the state of the compute nodes to unusable. If the specified VNet has any associated Network Security Groups (NSG), then a few reserved system ports must be enabled for inbound communication，including ports 29876 and 29877. Also enable outbound connections to Azure Storage on port 443. For more details see: https://learn.microsoft.com/azure/batch/batch-api-basics#virtual-network-vnet-and-firewall-configuration",
  ).nullish(),
  "dynamicVnetAssignmentScope": z.enum(["none", "job"]).describe(
    "The scope of dynamic vnet assignment.",
  ).nullish(),
  "endpointConfiguration": PoolEndpointConfigurationInput.describe(
    "The endpoint configuration for a pool.",
  ).nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfigurationInput.describe(
    "The public IP Address configuration of the networking configuration of a Pool.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Accelerated networking enables single root I/O virtualization (SR-IOV) to a VM, which may lead to improved networking performance. For more details, see: https://learn.microsoft.com/azure/virtual-network/accelerated-networking-overview.",
  ).nullish(),
});

const TaskSchedulingPolicyInput: z.ZodType = z.object({
  "jobDefaultOrder": z.string().describe(
    "The order for scheduling tasks from different jobs with the same priority. Known values: None, CreationTime.",
  ).nullish(),
  "nodeFillType": z.enum(["Spread", "Pack"]).describe(
    "How tasks should be distributed across compute nodes.",
  ),
});

const LinuxUserConfigurationInput: z.ZodType = z.object({
  "uid": z.number().int().describe(
    "The uid and gid properties must be specified together or not at all. If not specified the underlying operating system picks the uid.",
  ).nullish(),
  "gid": z.number().int().describe(
    "The uid and gid properties must be specified together or not at all. If not specified the underlying operating system picks the gid.",
  ).nullish(),
  "sshPrivateKey": z.string().meta({ sensitive: true }).describe(
    "The private key must not be password protected. The private key is used to automatically configure asymmetric-key based authentication for SSH between nodes in a Linux pool when the pool's enableInterNodeCommunication property is true (it is ignored if enableInterNodeCommunication is false). It does this by placing the key pair into the user's .ssh directory. If not specified, password-less SSH is not configured between nodes (no modification of the user's .ssh directory is done).",
  ).nullish(),
});

const WindowsUserConfigurationInput: z.ZodType = z.object({
  "loginMode": z.enum(["Batch", "Interactive"]).describe(
    "Specifies login mode for the user. The default value is Interactive.",
  ).nullish(),
});

const UserAccountInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the user account. Names can contain any Unicode characters up to a maximum length of 20.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user account.",
  ),
  "elevationLevel": z.enum(["NonAdmin", "Admin"]).describe(
    "nonAdmin - The auto user is a standard user without elevated access. admin - The auto user is a user with elevated access and operates with full Administrator permissions. The default value is nonAdmin.",
  ).nullish(),
  "linuxUserConfiguration": LinuxUserConfigurationInput.describe(
    "This property is ignored if specified on a Windows pool. If not specified, the user is created with the default options.",
  ).nullish(),
  "windowsUserConfiguration": WindowsUserConfigurationInput.describe(
    "This property can only be specified if the user is on a Windows pool. If not specified and on a Windows pool, the user is created with the default options.",
  ).nullish(),
});

const MetadataItemInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the metadata item."),
  "value": z.string().describe("The value of the metadata item."),
});

const ResourceFileInput: z.ZodType = z.object({
  "autoStorageContainerName": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified.",
  ).nullish(),
  "storageContainerUrl": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified. This URL must be readable and listable from compute nodes. Do not embed credentials in the URL. For Azure Blob Storage, use a managed identity with read and list permissions on the container and specify it using identityReference.",
  ).nullish(),
  "httpUrl": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified. If the URL points to Azure Blob Storage, it must be readable from compute nodes. Do not embed credentials in the URL. For Azure Blob Storage, use a managed identity with read permission on the blob and specify it using identityReference.",
  ).nullish(),
  "blobPrefix": z.string().describe(
    "The property is valid only when autoStorageContainerName or storageContainerUrl is used. This prefix can be a partial filename or a subdirectory. If a prefix is not specified, all the files in the container will be downloaded.",
  ).nullish(),
  "filePath": z.string().describe(
    "If the httpUrl property is specified, the filePath is required and describes the path which the file will be downloaded to, including the filename. Otherwise, if the autoStorageContainerName or storageContainerUrl property is specified, filePath is optional and is the directory to download the files to. In the case where filePath is used as a directory, any directory structure already associated with the input data will be retained in full and appended to the specified filePath directory. The specified relative path cannot break out of the task's working directory (for example by using '..').",
  ).nullish(),
  "fileMode": z.string().describe(
    "This property applies only to files being downloaded to Linux compute nodes. It will be ignored if it is specified for a resourceFile which will be downloaded to a Windows node. If this property is not specified for a Linux node, then a default value of 0770 is applied to the file.",
  ).nullish(),
  "identityReference": ComputeNodeIdentityReferenceInput.describe(
    "The reference to a user assigned identity associated with the Batch pool which a compute node will use.",
  ).nullish(),
});

const EnvironmentSettingInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the environment variable."),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
});

const AutoUserSpecificationInput: z.ZodType = z.object({
  "scope": z.enum(["Task", "Pool"]).describe(
    "The default value is Pool. If the pool is running Windows a value of Task should be specified if stricter isolation between tasks is required. For example, if the task mutates the registry in a way which could impact other tasks, or if certificates have been specified on the pool which should not be accessible by normal tasks but should be accessible by start tasks.",
  ).nullish(),
  "elevationLevel": z.enum(["NonAdmin", "Admin"]).describe(
    "The default value is nonAdmin.",
  ).nullish(),
});

const UserIdentityInput: z.ZodType = z.object({
  "userName": z.string().describe(
    "The userName and autoUser properties are mutually exclusive; you must specify one but not both.",
  ).nullish(),
  "autoUser": AutoUserSpecificationInput.describe(
    "The userName and autoUser properties are mutually exclusive; you must specify one but not both.",
  ).nullish(),
});

const ContainerHostBatchBindMountEntryInput: z.ZodType = z.object({
  "source": z.string().describe(
    "The paths which will be mounted to container task's container. Known values: Shared, Startup, VfsMounts, Task, JobPrep, Applications.",
  ).nullish(),
  "isReadOnly": z.boolean().describe(
    "For Linux, if you mount this path as a read/write mode, this does not mean that all users in container have the read/write access for the path, it depends on the access in host VM. If this path is mounted read-only, all users within the container will not be able to modify the path.",
  ).nullish(),
});

const TaskContainerSettingsInput: z.ZodType = z.object({
  "containerRunOptions": z.string().describe(
    'These additional options are supplied as arguments to the "docker create" command, in addition to those controlled by the Batch Service.',
  ).nullish(),
  "imageName": z.string().describe(
    'This is the full image reference, as would be specified to "docker pull". If no tag is provided as part of the image name, the tag ":latest" is used as a default.',
  ),
  "registry": ContainerRegistryInput.describe(
    "This setting can be omitted if was already provided at pool creation.",
  ).nullish(),
  "workingDirectory": z.enum(["TaskWorkingDirectory", "ContainerImageDefault"])
    .describe(
      "A flag to indicate where the container task working directory is. The default is 'taskWorkingDirectory'.",
    ).nullish(),
  "containerHostBatchBindMounts": z.array(ContainerHostBatchBindMountEntryInput)
    .describe(
      "If this array is null or be not present, container task will mount entire temporary disk drive in windows (or AZ_BATCH_NODE_ROOT_DIR in Linux). It won't' mount any data paths into container if this array is set as empty.",
    ).nullish(),
});

const StartTaskInput: z.ZodType = z.object({
  "commandLine": z.string().describe(
    'The command line does not run under a shell, and therefore cannot take advantage of shell features such as environment variable expansion. If you want to take advantage of such features, you should invoke the shell in the command line, for example using "cmd /c MyCommand" in Windows or "/bin/sh -c MyCommand" in Linux. Required if any other properties of the startTask are specified.',
  ).nullish(),
  "resourceFiles": z.array(ResourceFileInput).describe(
    "A list of files that the Batch service will download to the compute node before running the command line.",
  ).nullish(),
  "environmentSettings": z.array(EnvironmentSettingInput).describe(
    "A list of environment variable settings for the start task.",
  ).nullish(),
  "userIdentity": UserIdentityInput.describe(
    "If omitted, the task runs as a non-administrative user unique to the task.",
  ).nullish(),
  "maxTaskRetryCount": z.number().int().describe(
    "The Batch service retries a task if its exit code is nonzero. Note that this value specifically controls the number of retries. The Batch service will try the task once, and may then retry up to this limit. For example, if the maximum retry count is 3, Batch tries the task up to 4 times (one initial try and 3 retries). If the maximum retry count is 0, the Batch service does not retry the task. If the maximum retry count is -1, the Batch service retries the task without limit. Default is 0",
  ).nullish(),
  "waitForSuccess": z.boolean().describe(
    "If true and the start task fails on a compute node, the Batch service retries the start task up to its maximum retry count (maxTaskRetryCount). If the task has still not completed successfully after all retries, then the Batch service marks the compute node unusable, and will not schedule tasks to it. This condition can be detected via the node state and scheduling error detail. If false, the Batch service will not wait for the start task to complete. In this case, other tasks can start executing on the compute node while the start task is still running; and even if the start task fails, new tasks will continue to be scheduled on the node. The default is true.",
  ).nullish(),
  "containerSettings": TaskContainerSettingsInput.describe(
    "When this is specified, all directories recursively below the AZ_BATCH_NODE_ROOT_DIR (the root of Azure Batch directories on the node) are mapped into the container, all task environment variables are mapped into the container, and the task command line is executed in the container.",
  ).nullish(),
});

const CertificateReferenceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The fully qualified ID of the certificate to install on the pool. This must be inside the same batch account as the pool.",
  ),
  "storeLocation": z.enum(["CurrentUser", "LocalMachine"]).describe(
    "The default value is currentUser. This property is applicable only for pools configured with Windows compute nodes. For Linux compute nodes, the certificates are stored in a directory inside the task working directory and an environment variable AZ_BATCH_CERTIFICATES_DIR is supplied to the task to query for this location. For certificates with visibility of 'remoteUser', a 'certs' directory is created in the user's home directory (e.g., /home/{user-name}/certs) and certificates are placed in that directory.",
  ).nullish(),
  "storeName": z.string().describe(
    "This property is applicable only for pools configured with Windows compute nodes. Common store names include: My, Root, CA, Trust, Disallowed, TrustedPeople, TrustedPublisher, AuthRoot, AddressBook, but any custom store name can also be used. The default value is My.",
  ).nullish(),
  "visibility": z.array(z.enum(["StartTask", "Task", "RemoteUser"])).describe(
    "Which user accounts on the compute node should have access to the private data of the certificate.",
  ).nullish(),
});

const ApplicationPackageReferenceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The ID of the application package to install. This must be inside the same batch account as the pool. This can either be a reference to a specific version or the default version if one exists.",
  ),
  "version": z.string().describe(
    "If this is omitted, and no default version is specified for this application, the request fails with the error code InvalidApplicationPackageReferences. If you are calling the REST API directly, the HTTP status code is 409.",
  ).nullish(),
});

const AzureBlobFileSystemConfigurationInput: z.ZodType = z.object({
  "accountName": z.string().describe("The Azure Storage Account name."),
  "containerName": z.string().describe(
    "The Azure Blob Storage Container name.",
  ),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "This property is mutually exclusive with both sasKey and identity; exactly one must be specified.",
  ).nullish(),
  "sasKey": z.string().meta({ sensitive: true }).describe(
    "This property is mutually exclusive with both accountKey and identity; exactly one must be specified.",
  ).nullish(),
  "blobfuseOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ),
  "identityReference": ComputeNodeIdentityReferenceInput.describe(
    "This property is mutually exclusive with both accountKey and sasKey; exactly one must be specified.",
  ).nullish(),
});

const NFSMountConfigurationInput: z.ZodType = z.object({
  "source": z.string().describe("The URI of the file system to mount."),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
});

const CifsMountConfigurationInput: z.ZodType = z.object({
  "userName": z.string().describe(
    "The user to use for authentication against the CIFS file system.",
  ),
  "source": z.string().describe("The URI of the file system to mount."),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to use for authentication against the CIFS file system.",
  ),
});

const AzureFileShareConfigurationInput: z.ZodType = z.object({
  "accountName": z.string().describe("The Azure Storage account name."),
  "azureFileUrl": z.string().describe(
    "This is of the form 'https://{account}.file.core.windows.net/'.",
  ),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The Azure Storage account key.",
  ),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
});

const MountConfigurationInput: z.ZodType = z.object({
  "azureBlobFileSystemConfiguration": AzureBlobFileSystemConfigurationInput
    .describe("This property is mutually exclusive with all other properties.")
    .nullish(),
  "nfsMountConfiguration": NFSMountConfigurationInput.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
  "cifsMountConfiguration": CifsMountConfigurationInput.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
  "azureFileShareConfiguration": AzureFileShareConfigurationInput.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
});

const AutomaticOSUpgradePolicyInput: z.ZodType = z.object({
  "disableAutomaticRollback": z.boolean().describe(
    "Whether OS image rollback feature should be disabled.",
  ).nullish(),
  "enableAutomaticOSUpgrade": z.boolean().describe(
    "Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. <br /><br /> If this is set to true for Windows based pools, [WindowsConfiguration.enableAutomaticUpdates](https://learn.microsoft.com/rest/api/batchmanagement/pool/create?tabs=HTTP#windowsconfiguration) cannot be set to true.",
  ).nullish(),
  "useRollingUpgradePolicy": z.boolean().describe(
    "Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.",
  ).nullish(),
  "osRollingUpgradeDeferral": z.boolean().describe(
    "Defer OS upgrades on the TVMs if they are running tasks.",
  ).nullish(),
});

const RollingUpgradePolicyInput: z.ZodType = z.object({
  "enableCrossZoneUpgrade": z.boolean().describe(
    "Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size. If this field is not set, Azure Azure Batch will not set its default value. The value of enableCrossZoneUpgrade on the created VirtualMachineScaleSet will be decided by the default configurations on VirtualMachineScaleSet. This field can be set to true or false only when nodePlacementConfiguration.policy is Zonal or placement.zonePlacementPolicy is Auto.",
  ).nullish(),
  "maxBatchInstancePercent": z.number().int().describe(
    "The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The value of this field should be between 5 and 100, inclusive. If both maxBatchInstancePercent and maxUnhealthyInstancePercent are assigned with value, the value of maxBatchInstancePercent should not be more than maxUnhealthyInstancePercent.",
  ).nullish(),
  "maxUnhealthyInstancePercent": z.number().int().describe(
    "The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The value of this field should be between 5 and 100, inclusive. If both maxBatchInstancePercent and maxUnhealthyInstancePercent are assigned with value, the value of maxBatchInstancePercent should not be more than maxUnhealthyInstancePercent.",
  ).nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().describe(
    "The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The value of this field should be between 0 and 100, inclusive.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format.",
  ).nullish(),
  "prioritizeUnhealthyInstances": z.boolean().describe(
    "Upgrade all unhealthy instances in a scale set before any healthy instances.",
  ).nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().describe(
    "Rollback failed instances to previous model if the Rolling Upgrade policy is violated.",
  ).nullish(),
});

const UpgradePolicyInput: z.ZodType = z.object({
  "mode": z.enum(["automatic", "manual", "rolling"]).describe(
    "Specifies the mode of an upgrade to virtual machines in the scale set.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.<br /><br /> **Automatic** - All virtual machines in the scale set are automatically updated at the same time.<br /><br /> **Rolling** - Scale set performs updates in batches with an optional pause time in between.",
  ),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyInput.describe(
    "The configuration parameters used for performing automatic OS upgrade.",
  ).nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyInput.describe(
    "The configuration parameters used while performing a rolling upgrade.",
  ).nullish(),
});

const PoolPropertiesInput: z.ZodType = z.object({
  "displayName": z.string().describe(
    "The display name need not be unique and can contain any Unicode characters up to a maximum length of 1024.",
  ).nullish(),
  "vmSize": z.string().describe(
    "For information about available VM sizes, see Sizes for Virtual Machines in Azure (https://learn.microsoft.com/azure/virtual-machines/sizes/overview). Batch supports all Azure VM sizes except STANDARD_A0 and those with premium storage (STANDARD_GS, STANDARD_DS, and STANDARD_DSV2 series).",
  ).nullish(),
  "vmSkuProfile": VirtualMachineSkuProfileInput.describe(
    'Specifies the profile of VM sizes and the allocation strategy used to allocate compute nodes for an Instance Mix pool. When specified, vmSize must be "Mix". This property can only be changed while the pool has no compute nodes.',
  ).nullish(),
  "deploymentConfiguration": DeploymentConfigurationInput.describe(
    "Deployment configuration properties.",
  ).nullish(),
  "scaleSettings": ScaleSettingsInput.describe(
    "Defines the desired size of the pool. This can either be 'fixedScale' where the requested targetDedicatedNodes is specified, or 'autoScale' which defines a formula which is periodically reevaluated. If this property is not specified, the pool will have a fixed scale with 0 targetDedicatedNodes.",
  ).nullish(),
  "interNodeCommunication": z.enum(["Enabled", "Disabled"]).describe(
    "This imposes restrictions on which nodes can be assigned to the pool. Enabling this value can reduce the chance of the requested number of nodes to be allocated in the pool. If not specified, this value defaults to 'Disabled'.",
  ).nullish(),
  "networkConfiguration": NetworkConfigurationInput.describe(
    "The network configuration for a pool.",
  ).nullish(),
  "taskSlotsPerNode": z.number().int().describe(
    "The default value is 1. The maximum value is the smaller of 4 times the number of cores of the vmSize of the pool or 256.",
  ).nullish(),
  "taskSchedulingPolicy": TaskSchedulingPolicyInput.describe(
    "If not specified, the default is spread.",
  ).nullish(),
  "userAccounts": z.array(UserAccountInput).describe(
    "The list of user accounts to be created on each node in the pool.",
  ).nullish(),
  "metadata": z.array(MetadataItemInput).describe(
    "The Batch service does not assign any meaning to metadata; it is solely for the use of user code.",
  ).nullish(),
  "startTask": StartTaskInput.describe(
    "In an PATCH (update) operation, this property can be set to an empty object to remove the start task from the pool.",
  ).nullish(),
  "certificates": z.array(CertificateReferenceInput).describe(
    "For Windows compute nodes, the Batch service installs the certificates to the specified certificate store and location. For Linux compute nodes, the certificates are stored in a directory inside the task working directory and an environment variable AZ_BATCH_CERTIFICATES_DIR is supplied to the task to query for this location. For certificates with visibility of 'remoteUser', a 'certs' directory is created in the user's home directory (e.g., /home/{user-name}/certs) and certificates are placed in that directory.\n\nWarning: This property is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
  ).nullish(),
  "applicationPackages": z.array(ApplicationPackageReferenceInput).describe(
    "Changes to application package references affect all new compute nodes joining the pool, but do not affect compute nodes that are already in the pool until they are rebooted or reimaged. There is a maximum of 10 application package references on any given pool.",
  ).nullish(),
  "applicationLicenses": z.array(z.string()).describe(
    "The list of application licenses must be a subset of available Batch service application licenses. If a license is requested which is not supported, pool creation will fail.",
  ).nullish(),
  "mountConfiguration": z.array(MountConfigurationInput).describe(
    "This supports Azure Files, NFS, CIFS/SMB, and Blobfuse.",
  ).nullish(),
  "targetNodeCommunicationMode": z.enum(["Default", "Classic", "Simplified"])
    .describe("If omitted, the default value is Default.").nullish(),
  "upgradePolicy": UpgradePolicyInput.describe(
    "Describes an upgrade policy - automatic, manual, or rolling.",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "The user-defined tags to be associated with the Azure Batch Pool. When specified, these tags are propagated to the backing Azure resources associated with the pool. This property can only be specified when the Batch account was created with the poolAllocationMode property set to 'UserSubscription'.",
  ).nullish(),
});

const UserAssignedIdentitiesInput: z.ZodType = z.object({});

const BatchPoolIdentityInput: z.ZodType = z.object({
  "type": z.enum(["UserAssigned", "None"]).describe(
    "The type of identity used for the Batch Pool.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesInput.nullable(),
  ).describe("The list of user identities associated with the Batch pool.")
    .nullish(),
});

const VirtualMachineSkuProfileVmSizeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const VirtualMachineSkuProfileCreate: z.ZodType = z.object({
  "vmSizes": z.array(VirtualMachineSkuProfileVmSizeCreate).nullish(),
  "allocationStrategy": z.string().nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "id": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const WindowsConfigurationCreate: z.ZodType = z.object({
  "enableAutomaticUpdates": z.boolean().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const ManagedDiskCreate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "managedDisk": ManagedDiskCreate.nullish(),
});

const ComputeNodeIdentityReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ContainerRegistryCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "registryServer": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceCreate.nullish(),
});

const ContainerConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "containerImageNames": z.array(z.string()).nullish(),
  "containerRegistries": z.array(ContainerRegistryCreate).nullish(),
});

const DiskCustomerManagedKeyCreate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
  "identityReference": ComputeNodeIdentityReferenceCreate.nullish(),
});

const DiskEncryptionConfigurationCreate: z.ZodType = z.object({
  "targets": z.array(z.string()).nullish(),
  "customerManagedKey": DiskCustomerManagedKeyCreate.nullish(),
});

const NodePlacementConfigurationCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const VMExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
});

const DiffDiskSettingsCreate: z.ZodType = z.object({
  "placement": z.string().nullish(),
});

const OSDiskCreate: z.ZodType = z.object({
  "ephemeralOSDiskSettings": DiffDiskSettingsCreate.nullish(),
  "caching": z.string().nullish(),
  "managedDisk": ManagedDiskCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
});

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const HostEndpointSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
});

const ProxyAgentSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "imds": HostEndpointSettingsCreate.nullish(),
  "wireServer": HostEndpointSettingsCreate.nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "securityType": z.string().nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "uefiSettings": UefiSettingsCreate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsCreate.nullish(),
});

const ServiceArtifactReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VmSizePropertiesCreate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "vmSizeProperties": VmSizePropertiesCreate.nullish(),
});

const PlacementCreate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
});

const MaxInstancePercentPerZonePolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "value": z.number().int().nullish(),
});

const ZoneAllocationPolicyCreate: z.ZodType = z.object({
  "maxZoneCount": z.number().int().nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyCreate
    .nullish(),
});

const ResiliencyPolicyCreate: z.ZodType = z.object({
  "zoneAllocationPolicy": ZoneAllocationPolicyCreate.nullish(),
});

const VirtualMachineConfigurationCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "nodeAgentSkuId": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
  "licenseType": z.string().nullish(),
  "containerConfiguration": ContainerConfigurationCreate.nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationCreate.nullish(),
  "nodePlacementConfiguration": NodePlacementConfigurationCreate.nullish(),
  "extensions": z.array(VMExtensionCreate).nullish(),
  "osDisk": OSDiskCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "placement": PlacementCreate.nullish(),
  "resiliencyPolicy": ResiliencyPolicyCreate.nullish(),
});

const DeploymentConfigurationCreate: z.ZodType = z.object({
  "virtualMachineConfiguration": VirtualMachineConfigurationCreate.nullish(),
});

const FixedScaleSettingsCreate: z.ZodType = z.object({
  "resizeTimeout": z.string().nullish(),
  "targetDedicatedNodes": z.number().int().nullish(),
  "targetLowPriorityNodes": z.number().int().nullish(),
  "nodeDeallocationOption": z.string().nullish(),
});

const AutoScaleSettingsCreate: z.ZodType = z.object({
  "formula": z.string().nullish(),
  "evaluationInterval": z.string().nullish(),
});

const ScaleSettingsCreate: z.ZodType = z.object({
  "fixedScale": FixedScaleSettingsCreate.nullish(),
  "autoScale": AutoScaleSettingsCreate.nullish(),
});

const NetworkSecurityGroupRuleCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "access": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
});

const InboundNatPoolCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "protocol": z.string().nullish(),
  "backendPort": z.number().int().nullish(),
  "frontendPortRangeStart": z.number().int().nullish(),
  "frontendPortRangeEnd": z.number().int().nullish(),
  "networkSecurityGroupRules": z.array(NetworkSecurityGroupRuleCreate)
    .nullish(),
});

const PoolEndpointConfigurationCreate: z.ZodType = z.object({
  "inboundNatPools": z.array(InboundNatPoolCreate).nullish(),
});

const IPTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const PublicIPAddressConfigurationCreate: z.ZodType = z.object({
  "provision": z.string().nullish(),
  "ipAddressIds": z.array(z.string()).nullish(),
  "ipFamilies": z.array(z.string()).nullish(),
  "ipTags": z.array(IPTagCreate).nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "dynamicVnetAssignmentScope": z.string().nullish(),
  "endpointConfiguration": PoolEndpointConfigurationCreate.nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfigurationCreate.nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
});

const TaskSchedulingPolicyCreate: z.ZodType = z.object({
  "jobDefaultOrder": z.string().nullish(),
  "nodeFillType": z.string().nullish(),
});

const LinuxUserConfigurationCreate: z.ZodType = z.object({
  "uid": z.number().int().nullish(),
  "gid": z.number().int().nullish(),
  "sshPrivateKey": z.string().nullish(),
});

const WindowsUserConfigurationCreate: z.ZodType = z.object({
  "loginMode": z.string().nullish(),
});

const UserAccountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "password": z.string().nullish(),
  "elevationLevel": z.string().nullish(),
  "linuxUserConfiguration": LinuxUserConfigurationCreate.nullish(),
  "windowsUserConfiguration": WindowsUserConfigurationCreate.nullish(),
});

const MetadataItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ResourceFileCreate: z.ZodType = z.object({
  "autoStorageContainerName": z.string().nullish(),
  "storageContainerUrl": z.string().nullish(),
  "httpUrl": z.string().nullish(),
  "blobPrefix": z.string().nullish(),
  "filePath": z.string().nullish(),
  "fileMode": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceCreate.nullish(),
});

const EnvironmentSettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AutoUserSpecificationCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "elevationLevel": z.string().nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "autoUser": AutoUserSpecificationCreate.nullish(),
});

const ContainerHostBatchBindMountEntryCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "isReadOnly": z.boolean().nullish(),
});

const TaskContainerSettingsCreate: z.ZodType = z.object({
  "containerRunOptions": z.string().nullish(),
  "imageName": z.string().nullish(),
  "registry": ContainerRegistryCreate.nullish(),
  "workingDirectory": z.string().nullish(),
  "containerHostBatchBindMounts": z.array(
    ContainerHostBatchBindMountEntryCreate,
  ).nullish(),
});

const StartTaskCreate: z.ZodType = z.object({
  "commandLine": z.string().nullish(),
  "resourceFiles": z.array(ResourceFileCreate).nullish(),
  "environmentSettings": z.array(EnvironmentSettingCreate).nullish(),
  "userIdentity": UserIdentityCreate.nullish(),
  "maxTaskRetryCount": z.number().int().nullish(),
  "waitForSuccess": z.boolean().nullish(),
  "containerSettings": TaskContainerSettingsCreate.nullish(),
});

const CertificateReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "storeLocation": z.string().nullish(),
  "storeName": z.string().nullish(),
  "visibility": z.array(z.string()).nullish(),
});

const ApplicationPackageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "version": z.string().nullish(),
});

const AzureBlobFileSystemConfigurationCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "sasKey": z.string().nullish(),
  "blobfuseOptions": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceCreate.nullish(),
});

const NFSMountConfigurationCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const CifsMountConfigurationCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "source": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
  "password": z.string().nullish(),
});

const AzureFileShareConfigurationCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "azureFileUrl": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const MountConfigurationCreate: z.ZodType = z.object({
  "azureBlobFileSystemConfiguration": AzureBlobFileSystemConfigurationCreate
    .nullish(),
  "nfsMountConfiguration": NFSMountConfigurationCreate.nullish(),
  "cifsMountConfiguration": CifsMountConfigurationCreate.nullish(),
  "azureFileShareConfiguration": AzureFileShareConfigurationCreate.nullish(),
});

const AutomaticOSUpgradePolicyCreate: z.ZodType = z.object({
  "disableAutomaticRollback": z.boolean().nullish(),
  "enableAutomaticOSUpgrade": z.boolean().nullish(),
  "useRollingUpgradePolicy": z.boolean().nullish(),
  "osRollingUpgradeDeferral": z.boolean().nullish(),
});

const RollingUpgradePolicyCreate: z.ZodType = z.object({
  "enableCrossZoneUpgrade": z.boolean().nullish(),
  "maxBatchInstancePercent": z.number().int().nullish(),
  "maxUnhealthyInstancePercent": z.number().int().nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "prioritizeUnhealthyInstances": z.boolean().nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().nullish(),
});

const UpgradePolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyCreate.nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyCreate.nullish(),
});

const PoolPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "vmSkuProfile": VirtualMachineSkuProfileCreate.nullish(),
  "deploymentConfiguration": DeploymentConfigurationCreate.nullish(),
  "scaleSettings": ScaleSettingsCreate.nullish(),
  "interNodeCommunication": z.string().nullish(),
  "networkConfiguration": NetworkConfigurationCreate.nullish(),
  "taskSlotsPerNode": z.number().int().nullish(),
  "taskSchedulingPolicy": TaskSchedulingPolicyCreate.nullish(),
  "userAccounts": z.array(UserAccountCreate).nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
  "startTask": StartTaskCreate.nullish(),
  "certificates": z.array(CertificateReferenceCreate).nullish(),
  "applicationPackages": z.array(ApplicationPackageReferenceCreate).nullish(),
  "applicationLicenses": z.array(z.string()).nullish(),
  "mountConfiguration": z.array(MountConfigurationCreate).nullish(),
  "targetNodeCommunicationMode": z.string().nullish(),
  "upgradePolicy": UpgradePolicyCreate.nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UserAssignedIdentitiesCreate: z.ZodType = z.object({});

const BatchPoolIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentitiesUpdate: z.ZodType = z.object({});

const BatchPoolIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesUpdate.nullable(),
  ).nullish(),
});

const VirtualMachineSkuProfileVmSizeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const VirtualMachineSkuProfileUpdate: z.ZodType = z.object({
  "vmSizes": z.array(VirtualMachineSkuProfileVmSizeUpdate).nullish(),
  "allocationStrategy": z.string().nullish(),
});

const FixedScaleSettingsUpdate: z.ZodType = z.object({
  "resizeTimeout": z.string().nullish(),
  "targetDedicatedNodes": z.number().int().nullish(),
  "targetLowPriorityNodes": z.number().int().nullish(),
  "nodeDeallocationOption": z.string().nullish(),
});

const AutoScaleSettingsUpdate: z.ZodType = z.object({
  "formula": z.string().nullish(),
  "evaluationInterval": z.string().nullish(),
});

const ScaleSettingsUpdate: z.ZodType = z.object({
  "fixedScale": FixedScaleSettingsUpdate.nullish(),
  "autoScale": AutoScaleSettingsUpdate.nullish(),
});

const NetworkSecurityGroupRuleUpdate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "access": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
});

const InboundNatPoolUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "protocol": z.string().nullish(),
  "backendPort": z.number().int().nullish(),
  "frontendPortRangeStart": z.number().int().nullish(),
  "frontendPortRangeEnd": z.number().int().nullish(),
  "networkSecurityGroupRules": z.array(NetworkSecurityGroupRuleUpdate)
    .nullish(),
});

const PoolEndpointConfigurationUpdate: z.ZodType = z.object({
  "inboundNatPools": z.array(InboundNatPoolUpdate).nullish(),
});

const IPTagUpdate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const PublicIPAddressConfigurationUpdate: z.ZodType = z.object({
  "provision": z.string().nullish(),
  "ipAddressIds": z.array(z.string()).nullish(),
  "ipFamilies": z.array(z.string()).nullish(),
  "ipTags": z.array(IPTagUpdate).nullish(),
});

const NetworkConfigurationUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "dynamicVnetAssignmentScope": z.string().nullish(),
  "endpointConfiguration": PoolEndpointConfigurationUpdate.nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfigurationUpdate.nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
});

const TaskSchedulingPolicyUpdate: z.ZodType = z.object({
  "jobDefaultOrder": z.string().nullish(),
  "nodeFillType": z.string().nullish(),
});

const LinuxUserConfigurationUpdate: z.ZodType = z.object({
  "uid": z.number().int().nullish(),
  "gid": z.number().int().nullish(),
  "sshPrivateKey": z.string().nullish(),
});

const WindowsUserConfigurationUpdate: z.ZodType = z.object({
  "loginMode": z.string().nullish(),
});

const UserAccountUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "password": z.string().nullish(),
  "elevationLevel": z.string().nullish(),
  "linuxUserConfiguration": LinuxUserConfigurationUpdate.nullish(),
  "windowsUserConfiguration": WindowsUserConfigurationUpdate.nullish(),
});

const MetadataItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ComputeNodeIdentityReferenceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ResourceFileUpdate: z.ZodType = z.object({
  "autoStorageContainerName": z.string().nullish(),
  "storageContainerUrl": z.string().nullish(),
  "httpUrl": z.string().nullish(),
  "blobPrefix": z.string().nullish(),
  "filePath": z.string().nullish(),
  "fileMode": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceUpdate.nullish(),
});

const EnvironmentSettingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AutoUserSpecificationUpdate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "elevationLevel": z.string().nullish(),
});

const UserIdentityUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "autoUser": AutoUserSpecificationUpdate.nullish(),
});

const ContainerRegistryUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "registryServer": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceUpdate.nullish(),
});

const ContainerHostBatchBindMountEntryUpdate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "isReadOnly": z.boolean().nullish(),
});

const TaskContainerSettingsUpdate: z.ZodType = z.object({
  "containerRunOptions": z.string().nullish(),
  "imageName": z.string().nullish(),
  "registry": ContainerRegistryUpdate.nullish(),
  "workingDirectory": z.string().nullish(),
  "containerHostBatchBindMounts": z.array(
    ContainerHostBatchBindMountEntryUpdate,
  ).nullish(),
});

const StartTaskUpdate: z.ZodType = z.object({
  "commandLine": z.string().nullish(),
  "resourceFiles": z.array(ResourceFileUpdate).nullish(),
  "environmentSettings": z.array(EnvironmentSettingUpdate).nullish(),
  "userIdentity": UserIdentityUpdate.nullish(),
  "maxTaskRetryCount": z.number().int().nullish(),
  "waitForSuccess": z.boolean().nullish(),
  "containerSettings": TaskContainerSettingsUpdate.nullish(),
});

const ApplicationPackageReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "version": z.string().nullish(),
});

const AzureBlobFileSystemConfigurationUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "sasKey": z.string().nullish(),
  "blobfuseOptions": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "identityReference": ComputeNodeIdentityReferenceUpdate.nullish(),
});

const NFSMountConfigurationUpdate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const CifsMountConfigurationUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "source": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
  "password": z.string().nullish(),
});

const AzureFileShareConfigurationUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "azureFileUrl": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "relativeMountPath": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const MountConfigurationUpdate: z.ZodType = z.object({
  "azureBlobFileSystemConfiguration": AzureBlobFileSystemConfigurationUpdate
    .nullish(),
  "nfsMountConfiguration": NFSMountConfigurationUpdate.nullish(),
  "cifsMountConfiguration": CifsMountConfigurationUpdate.nullish(),
  "azureFileShareConfiguration": AzureFileShareConfigurationUpdate.nullish(),
});

const AutomaticOSUpgradePolicyUpdate: z.ZodType = z.object({
  "disableAutomaticRollback": z.boolean().nullish(),
  "enableAutomaticOSUpgrade": z.boolean().nullish(),
  "useRollingUpgradePolicy": z.boolean().nullish(),
  "osRollingUpgradeDeferral": z.boolean().nullish(),
});

const RollingUpgradePolicyUpdate: z.ZodType = z.object({
  "enableCrossZoneUpgrade": z.boolean().nullish(),
  "maxBatchInstancePercent": z.number().int().nullish(),
  "maxUnhealthyInstancePercent": z.number().int().nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "prioritizeUnhealthyInstances": z.boolean().nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().nullish(),
});

const UpgradePolicyUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyUpdate.nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyUpdate.nullish(),
});

const ImageReferenceUpdate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "id": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const WindowsConfigurationUpdate: z.ZodType = z.object({
  "enableAutomaticUpdates": z.boolean().nullish(),
});

const DiskEncryptionSetParametersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileUpdate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
});

const ManagedDiskUpdate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "securityProfile": VMDiskSecurityProfileUpdate.nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
});

const DataDiskUpdate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "managedDisk": ManagedDiskUpdate.nullish(),
});

const ContainerConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "containerImageNames": z.array(z.string()).nullish(),
  "containerRegistries": z.array(ContainerRegistryUpdate).nullish(),
});

const DiskCustomerManagedKeyUpdate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
  "identityReference": ComputeNodeIdentityReferenceUpdate.nullish(),
});

const DiskEncryptionConfigurationUpdate: z.ZodType = z.object({
  "targets": z.array(z.string()).nullish(),
  "customerManagedKey": DiskCustomerManagedKeyUpdate.nullish(),
});

const NodePlacementConfigurationUpdate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const VMExtensionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
});

const DiffDiskSettingsUpdate: z.ZodType = z.object({
  "placement": z.string().nullish(),
});

const OSDiskUpdate: z.ZodType = z.object({
  "ephemeralOSDiskSettings": DiffDiskSettingsUpdate.nullish(),
  "caching": z.string().nullish(),
  "managedDisk": ManagedDiskUpdate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
});

const UefiSettingsUpdate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const HostEndpointSettingsUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
});

const ProxyAgentSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "imds": HostEndpointSettingsUpdate.nullish(),
  "wireServer": HostEndpointSettingsUpdate.nullish(),
});

const SecurityProfileUpdate: z.ZodType = z.object({
  "securityType": z.string().nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "uefiSettings": UefiSettingsUpdate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsUpdate.nullish(),
});

const ServiceArtifactReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VmSizePropertiesUpdate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const HardwareProfileUpdate: z.ZodType = z.object({
  "vmSizeProperties": VmSizePropertiesUpdate.nullish(),
});

const PlacementPatchUpdate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
});

const MaxInstancePercentPerZonePolicyPatchUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "value": z.number().int().nullish(),
});

const ZoneAllocationPolicyPatchUpdate: z.ZodType = z.object({
  "maxZoneCount": z.number().int().nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyPatchUpdate
    .nullish(),
});

const ResiliencyPolicyPatchUpdate: z.ZodType = z.object({
  "zoneAllocationPolicy": ZoneAllocationPolicyPatchUpdate.nullish(),
});

const VirtualMachineConfigurationPatchUpdate: z.ZodType = z.object({
  "imageReference": ImageReferenceUpdate.nullish(),
  "nodeAgentSkuId": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationUpdate.nullish(),
  "dataDisks": z.array(DataDiskUpdate).nullish(),
  "licenseType": z.string().nullish(),
  "containerConfiguration": ContainerConfigurationUpdate.nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationUpdate.nullish(),
  "nodePlacementConfiguration": NodePlacementConfigurationUpdate.nullish(),
  "extensions": z.array(VMExtensionUpdate).nullish(),
  "osDisk": OSDiskUpdate.nullish(),
  "securityProfile": SecurityProfileUpdate.nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceUpdate.nullish(),
  "hardwareProfile": HardwareProfileUpdate.nullish(),
  "placement": PlacementPatchUpdate.nullish(),
  "resiliencyPolicy": ResiliencyPolicyPatchUpdate.nullish(),
});

const DeploymentConfigurationPatchUpdate: z.ZodType = z.object({
  "virtualMachineConfiguration": VirtualMachineConfigurationPatchUpdate
    .nullish(),
});

const PoolPatchPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "vmSkuProfile": VirtualMachineSkuProfileUpdate.nullish(),
  "scaleSettings": ScaleSettingsUpdate.nullish(),
  "interNodeCommunication": z.string().nullish(),
  "networkConfiguration": NetworkConfigurationUpdate.nullish(),
  "taskSchedulingPolicy": TaskSchedulingPolicyUpdate.nullish(),
  "userAccounts": z.array(UserAccountUpdate).nullish(),
  "metadata": z.array(MetadataItemUpdate).nullish(),
  "startTask": StartTaskUpdate.nullish(),
  "applicationPackages": z.array(ApplicationPackageReferenceUpdate).nullish(),
  "mountConfiguration": z.array(MountConfigurationUpdate).nullish(),
  "upgradePolicy": UpgradePolicyUpdate.nullish(),
  "deploymentConfiguration": DeploymentConfigurationPatchUpdate.nullish(),
  "taskSlotsPerNode": z.number().int().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const VirtualMachineSkuProfileVmSize: z.ZodType = z.looseObject({
  "name": z.string().describe(
    'The name of the VM size (for example, "Standard_D8s_v5").',
  ).nullish(),
  "rank": z.number().int().describe(
    "The 0-based rank (a.k.a. priority) associated with this VM size. Lower values indicate higher priority. Rank is required only when the allocation strategy is 'Prioritized' and must be omitted otherwise.",
  ).nullish(),
});

const VirtualMachineSkuProfile: z.ZodType = z.looseObject({
  "vmSizes": z.array(VirtualMachineSkuProfileVmSize).describe(
    "The list of VM sizes (up to 5) that may be allocated for the Pool. VM sizes may span the supported A, B, D, E, and F VM families, but must have the same vCPU count and CPU architecture and compatible VM capabilities. This must be specified when the vmSkuProfile is provided during Pool creation.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy used to select VM sizes from vmSizes. Defaults to LowestPrice when not specified.",
  ).nullish(),
});

const ImageReference: z.ZodType = z.looseObject({
  "publisher": z.string().describe(
    "For example, Canonical or MicrosoftWindowsServer.",
  ).nullish(),
  "offer": z.string().describe("For example, UbuntuServer or WindowsServer.")
    .nullish(),
  "sku": z.string().describe("For example, 18.04-LTS or 2022-datacenter.")
    .nullish(),
  "version": z.string().describe(
    "A value of 'latest' can be specified to select the latest version of an image. If omitted, the default is 'latest'.",
  ).nullish(),
  "id": z.string().describe(
    "This property is mutually exclusive with other properties. The Azure Compute Gallery Image must have replicas in the same region as the Azure Batch account. For information about the firewall settings for the Batch node agent to communicate with the Batch service see https://learn.microsoft.com/azure/batch/batch-api-basics#virtual-network-vnet-and-firewall-configuration.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "This property is mutually exclusive with other properties and can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "This property is mutually exclusive with other properties and can be fetched from community gallery image GET call.",
  ).nullish(),
});

const WindowsConfiguration: z.ZodType = z.looseObject({
  "enableAutomaticUpdates": z.boolean().describe(
    "If omitted, the default value is true.",
  ).nullish(),
});

const DiskEncryptionSetParameters: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id of the disk encryption set. The resource should be in the same subscription as the Batch account.",
  ).nullish(),
});

const VMDiskSecurityProfile: z.ZodType = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob. **Note**: It can be set for only Confidential VMs and required when using Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob. It can be set only in UserSubscription mode.",
  ).nullish(),
});

const ManagedDisk: z.ZodType = z.looseObject({
  "storageAccountType": z.string().describe(
    "The storage account type for use in creating data disks or OS disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile settings for the managed disk. **Note**: It can only be set for Confidential VMs and is required when using Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk. It can be set only in UserSubscription mode.",
  ).nullish(),
});

const DataDisk: z.ZodType = z.looseObject({
  "lun": z.number().int().describe(
    "The lun is used to uniquely identify each data disk. If attaching multiple disks, each should have a distinct lun. The value must be between 0 and 63, inclusive.",
  ).nullish(),
  "caching": z.string().describe(
    "Values are:\n\nnone - The caching mode for the disk is not enabled.\nreadOnly - The caching mode for the disk is read only.\nreadWrite - The caching mode for the disk is read and write.\n\nThe default value for caching is none. For information about the caching options see: https://blogs.msdn.microsoft.com/windowsazurestorage/2012/06/27/exploring-windows-azure-drives-disks-and-images/.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "The initial disk size in GB when creating new data disk.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    'If omitted, the default is "Standard_LRS". Values are:\n\nStandard_LRS - The data disk should use standard locally redundant storage.\nPremium_LRS - The data disk should use premium locally redundant storage.',
  ).nullish(),
  "managedDisk": ManagedDisk.describe("The managed disk parameters.").nullish(),
});

const ComputeNodeIdentityReference: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM resource id of the user assigned identity.",
  ).nullish(),
});

const ContainerRegistry: z.ZodType = z.looseObject({
  "username": z.string().describe(
    "The user name to log into the registry server.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to log into the registry server.",
  ).nullish(),
  "registryServer": z.string().describe(
    'If omitted, the default is "docker.io".',
  ).nullish(),
  "identityReference": ComputeNodeIdentityReference.describe(
    "The reference to a user assigned identity associated with the Batch pool which a compute node will use.",
  ).nullish(),
});

const ContainerConfiguration: z.ZodType = z.looseObject({
  "type": z.string().describe("The container technology to be used.").nullish(),
  "containerImageNames": z.array(z.string()).describe(
    'This is the full image reference, as would be specified to "docker pull". An image will be sourced from the default Docker registry unless the image is fully qualified with an alternative registry.',
  ).nullish(),
  "containerRegistries": z.array(ContainerRegistry).describe(
    "If any images must be downloaded from a private registry which requires credentials, then those credentials must be provided here.",
  ).nullish(),
});

const DiskCustomerManagedKey: z.ZodType = z.looseObject({
  "keyUrl": z.string().describe(
    "Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.",
  ).nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Set this flag to true to enable auto-updating of the Disk Encryption to the latest key version. Default is false.",
  ).nullish(),
  "identityReference": ComputeNodeIdentityReference.describe(
    "The reference of one of the pool identities to encrypt Disk. This identity will be used to access the KeyVault.",
  ).nullish(),
});

const DiskEncryptionConfiguration: z.ZodType = z.looseObject({
  "targets": z.array(z.string()).describe(
    'On Linux pool, only "TemporaryDisk" is supported; on Windows pool, "OsDisk" and "TemporaryDisk" must be specified.',
  ).nullish(),
  "customerManagedKey": DiskCustomerManagedKey.describe(
    "Customer Managed Key will encrypt OS Disk by EncryptionAtRest, and by default we will encrypt the data disk as well. It can be used only when the pool is configured with an identity and OsDisk is set as one of the targets of DiskEncryption.",
  ).nullish(),
});

const NodePlacementConfiguration: z.ZodType = z.looseObject({
  "policy": z.string().describe(
    "Allocation policy used by Batch Service to provision the nodes. If not specified, Batch will use the regional policy.",
  ).nullish(),
});

const VMExtension: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the virtual machine extension.")
    .nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe("The type of the extensions.").nullish(),
  "typeHandlerVersion": z.string().describe("The version of script handler.")
    .nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.unknown().describe(
    "JSON formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const DiffDiskSettings: z.ZodType = z.looseObject({
  "placement": z.string().describe(
    "This property can be used by user in the request to choose which location the operating system should be in. e.g., cache disk space for Ephemeral OS disk provisioning. For more information on Ephemeral OS disk size requirements, please refer to Ephemeral OS disk size requirements for Windows VMs at https://learn.microsoft.com/azure/virtual-machines/windows/ephemeral-os-disks#size-requirements and Linux VMs at https://learn.microsoft.com/azure/virtual-machines/linux/ephemeral-os-disks#size-requirements.",
  ).nullish(),
});

const OSDisk: z.ZodType = z.looseObject({
  "ephemeralOSDiskSettings": DiffDiskSettings.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "caching": z.string().describe("The type of caching to enable for the disk.")
    .nullish(),
  "managedDisk": ManagedDisk.describe("The managed disk parameters.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "The initial disk size in GB when creating new OS disk.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
});

const UefiSettings: z.ZodType = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine.",
  ).nullish(),
});

const HostEndpointSettings: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "Specifies the access control policy execution mode.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the reference to the InVMAccessControlProfileVersion resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}.",
  ).nullish(),
});

const ProxyAgentSettings: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether Metadata Security Protocol feature should be enabled on the virtual machine or virtual machine scale set. Default is False.",
  ).nullish(),
  "imds": HostEndpointSettings.describe("Settings for the IMDS endpoint.")
    .nullish(),
  "wireServer": HostEndpointSettings.describe(
    "Settings for the WireServer endpoint.",
  ).nullish(),
});

const SecurityProfile: z.ZodType = z.looseObject({
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself.",
  ).nullish(),
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies ProxyAgent settings while creating the virtual machine.",
  ).nullish(),
});

const ServiceArtifactReference: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
});

const VmSizeProperties: z.ZodType = z.looseObject({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size.",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size. **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfile: z.ZodType = z.looseObject({
  "vmSizeProperties": VmSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine.",
  ).nullish(),
});

const Placement: z.ZodType = z.looseObject({
  "zonePlacementPolicy": z.string().describe(
    "Auto delegates zone selection and balancing to the virtual machine scale set.",
  ).nullish(),
});

const MaxInstancePercentPerZonePolicy: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the maximum instance percentage policy is enabled.",
  ).nullish(),
  "value": z.number().int().describe(
    "The maximum percentage of pool instances that may be allocated in a single availability zone.",
  ).nullish(),
});

const ZoneAllocationPolicy: z.ZodType = z.looseObject({
  "maxZoneCount": z.number().int().describe(
    "The maximum number of availability zones that may be used. The value cannot exceed the number of zones supported by the region.",
  ).nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicy.describe(
    "The policy that limits the percentage of pool instances that may be allocated in a single availability zone.",
  ).nullish(),
});

const ResiliencyPolicy: z.ZodType = z.looseObject({
  "zoneAllocationPolicy": ZoneAllocationPolicy.describe(
    "The policy that controls allocation across availability zones.",
  ).nullish(),
});

const VirtualMachineConfiguration: z.ZodType = z.looseObject({
  "imageReference": ImageReference.describe(
    "A reference to an Azure Virtual Machines Marketplace image or the Azure Image resource of a custom Virtual Machine. To get the list of all imageReferences verified by Azure Batch, see the 'List supported node agent SKUs' operation.",
  ).nullish(),
  "nodeAgentSkuId": z.string().describe(
    "The Batch node agent is a program that runs on each node in the pool, and provides the command-and-control interface between the node and the Batch service. There are different implementations of the node agent, known as SKUs, for different operating systems. You must specify a node agent SKU which matches the selected image reference. To get the list of supported node agent SKUs along with their list of verified image references, see the 'List supported node agent SKUs' operation.",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "This property must not be specified if the imageReference specifies a Linux OS image.",
  ).nullish(),
  "dataDisks": z.array(DataDisk).describe(
    "This property must be specified if the compute nodes in the pool need to have empty data disks attached to them.",
  ).nullish(),
  "licenseType": z.string().describe(
    "This only applies to images that contain the Windows operating system, and should only be used when you hold valid on-premises licenses for the nodes which will be deployed. If omitted, no on-premises licensing discount is applied. Values are:\n\nWindows_Server - The on-premises license is for Windows Server.\nWindows_Client - The on-premises license is for Windows Client.",
  ).nullish(),
  "containerConfiguration": ContainerConfiguration.describe(
    "If specified, setup is performed on each node in the pool to allow tasks to run in containers. All regular tasks and job manager tasks run on this pool must specify the containerSettings property, and all other tasks may specify it.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfiguration.describe(
    "If specified, encryption is performed on each node in the pool during node provisioning.",
  ).nullish(),
  "nodePlacementConfiguration": NodePlacementConfiguration.describe(
    "This configuration will specify rules on how nodes in the pool will be physically allocated.",
  ).nullish(),
  "extensions": z.array(VMExtension).describe(
    "If specified, the extensions mentioned in this configuration will be installed on each node.",
  ).nullish(),
  "osDisk": OSDisk.describe(
    "Contains configuration for ephemeral OSDisk settings.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Specifies the security profile settings for the virtual machine or virtual machine scale set.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReference.describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
  "hardwareProfile": HardwareProfile.describe(
    "Specifies the hardware settings for the compute nodes.",
  ).nullish(),
  "placement": Placement.describe(
    "The availability zone placement policy for compute nodes in the pool. Set zonePlacementPolicy to Auto to delegate availability zone selection and balancing to the virtual machine scale set.\nOn pool creation, if placement is omitted, Batch uses nodePlacementConfiguration when it is specified; otherwise, the pool uses Regional placement, which provides no availability zone distribution guarantee. This property cannot be combined with nodePlacementConfiguration.\nOn PATCH, omitting placement preserves the existing placement policy, including when virtualMachineConfiguration is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting placement clears the placement policy.",
  ).nullish(),
  "resiliencyPolicy": ResiliencyPolicy.describe(
    "The resiliency policy for compute nodes in the pool. This property requires placement.zonePlacementPolicy to be Auto.\nOn PATCH, omitting resiliencyPolicy preserves the existing resiliency policy independently of whether placement is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting resiliencyPolicy clears the resiliency policy.",
  ).nullish(),
});

const DeploymentConfiguration: z.ZodType = z.looseObject({
  "virtualMachineConfiguration": VirtualMachineConfiguration.describe(
    "The configuration for compute nodes in a pool based on the Azure Virtual Machines infrastructure.",
  ).nullish(),
});

const FixedScaleSettings: z.ZodType = z.looseObject({
  "resizeTimeout": z.string().describe(
    "The default value is 15 minutes. Timeout values use ISO 8601 format. For example, use PT10M for 10 minutes. The minimum value is 5 minutes. If you specify a value less than 5 minutes, the Batch service rejects the request with an error; if you are calling the REST API directly, the HTTP status code is 400 (Bad Request).",
  ).nullish(),
  "targetDedicatedNodes": z.number().int().describe(
    "At least one of targetDedicatedNodes, targetLowPriorityNodes must be set.",
  ).nullish(),
  "targetLowPriorityNodes": z.number().int().describe(
    "At least one of targetDedicatedNodes, targetLowPriorityNodes must be set.",
  ).nullish(),
  "nodeDeallocationOption": z.string().describe(
    "If omitted, the default value is Requeue.",
  ).nullish(),
});

const AutoScaleSettings: z.ZodType = z.looseObject({
  "formula": z.string().describe(
    "A formula for the desired number of compute nodes in the pool.",
  ).nullish(),
  "evaluationInterval": z.string().describe(
    "If omitted, the default value is 15 minutes (PT15M).",
  ).nullish(),
});

const ScaleSettings: z.ZodType = z.looseObject({
  "fixedScale": FixedScaleSettings.describe(
    "This property and autoScale are mutually exclusive and one of the properties must be specified.",
  ).nullish(),
  "autoScale": AutoScaleSettings.describe(
    "This property and fixedScale are mutually exclusive and one of the properties must be specified.",
  ).nullish(),
});

const AutoScaleRunError: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
  ).nullish(),
  "message": z.string().describe(
    "A message describing the error, intended to be suitable for display in a user interface.",
  ).nullish(),
  "details": z.array(z.lazy(() => AutoScaleRunError)).describe(
    "Additional details about the error.",
  ).nullish(),
});

const AutoScaleRun: z.ZodType = z.looseObject({
  "evaluationTime": z.string().describe(
    "The time at which the autoscale formula was last evaluated.",
  ).nullish(),
  "results": z.string().describe(
    "Each variable value is returned in the form $variable=value, and variables are separated by semicolons.",
  ).nullish(),
  "error": AutoScaleRunError.describe(
    "An error that occurred when autoscaling a pool.",
  ).nullish(),
});

const NetworkSecurityGroupRule: z.ZodType = z.looseObject({
  "priority": z.number().int().describe(
    "Priorities within a pool must be unique and are evaluated in order of priority. The lower the number the higher the priority. For example, rules could be specified with order numbers of 150, 250, and 350. The rule with the order number of 150 takes precedence over the rule that has an order of 250. Allowed priorities are 150 to 4096. If any reserved or duplicate values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "access": z.string().describe(
    "The action that should be taken for a specified IP address, subnet range or tag.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "Valid values are a single IP address (i.e. 10.10.10.10), IP subnet (i.e. 192.168.1.0/24), default tag, or * (for all addresses).  If any other values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).describe(
    "Valid values are '*' (for all ports 0 - 65535) or arrays of ports or port ranges (i.e. 100-200). The ports should in the range of 0 to 65535 and the port ranges or ports can't overlap. If any other values are provided the request fails with HTTP status code 400. Default value will be *.",
  ).nullish(),
});

const InboundNatPool: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name must be unique within a Batch pool, can contain letters, numbers, underscores, periods, and hyphens. Names must start with a letter or number, must end with a letter, number, or underscore, and cannot exceed 77 characters.  If any invalid values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "protocol": z.string().describe("The protocol of the endpoint.").nullish(),
  "backendPort": z.number().int().describe(
    "This must be unique within a Batch pool. Acceptable values are between 1 and 65535 except for 29876 and 29877 as these are reserved. If any reserved values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "Acceptable values range between 1 and 65534 except ports from 50000 to 55000 which are reserved. All ranges within a pool must be distinct and cannot overlap. If any reserved or overlapping values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "Acceptable values range between 1 and 65534 except ports from 50000 to 55000 which are reserved by the Batch service. All ranges within a pool must be distinct and cannot overlap. If any reserved or overlapping values are provided the request fails with HTTP status code 400.",
  ).nullish(),
  "networkSecurityGroupRules": z.array(NetworkSecurityGroupRule).describe(
    "The maximum number of rules that can be specified across all the endpoints on a Batch pool is 25. If no network security group rules are specified, a default rule will be created to allow inbound access to the specified backendPort. If the maximum number of network security group rules is exceeded the request fails with HTTP status code 400.",
  ).nullish(),
});

const PoolEndpointConfiguration: z.ZodType = z.looseObject({
  "inboundNatPools": z.array(InboundNatPool).describe(
    "The maximum number of inbound NAT pools per Batch pool is 5. If the maximum number of inbound NAT pools is exceeded the request fails with HTTP status code 400. This cannot be specified if the IPAddressProvisioningType is NoPublicIPAddresses.",
  ).nullish(),
});

const IPTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe("Example: FirstPartyUsage.").nullish(),
  "tag": z.string().describe("Example: SQL.").nullish(),
});

const PublicIPAddressConfiguration: z.ZodType = z.looseObject({
  "provision": z.string().describe("The default value is BatchManaged")
    .nullish(),
  "ipAddressIds": z.array(z.string()).describe(
    "The number of IPs specified here limits the maximum size of the Pool - 100 dedicated nodes or 100 Spot/low-priority nodes can be allocated for each public IP. For example, a pool needing 250 dedicated VMs would need at least 3 public IPs specified. Each element of this collection is of the form: /subscriptions/{subscription}/resourceGroups/{group}/providers/Microsoft.Network/publicIPAddresses/{ip}.",
  ).nullish(),
  "ipFamilies": z.array(z.string()).describe(
    "IP families are used to determine single-stack or dual-stack pools. For single-stack, the expected value is IPv4. For dual-stack, the expected values are IPv4 and IPv6.",
  ).nullish(),
  "ipTags": z.array(IPTag).describe(
    "IP Tags that will applied to new Public IPs that Batch creates.",
  ).nullish(),
});

const NetworkConfiguration: z.ZodType = z.looseObject({
  "subnetId": z.string().describe(
    "The virtual network must be in the same region and subscription as the Azure Batch account. The specified subnet should have enough free IP addresses to accommodate the number of nodes in the pool. If the subnet doesn't have enough free IP addresses, the pool will partially allocate compute nodes and a resize error will occur. The 'MicrosoftAzureBatch' service principal must have the 'Classic Virtual Machine Contributor' Role-Based Access Control (RBAC) role for the specified VNet. The specified subnet must allow communication from the Azure Batch service to be able to schedule tasks on the compute nodes. This can be verified by checking if the specified VNet has any associated Network Security Groups (NSG). If communication to the compute nodes in the specified subnet is denied by an NSG, then the Batch service will set the state of the compute nodes to unusable. If the specified VNet has any associated Network Security Groups (NSG), then a few reserved system ports must be enabled for inbound communication，including ports 29876 and 29877. Also enable outbound connections to Azure Storage on port 443. For more details see: https://learn.microsoft.com/azure/batch/batch-api-basics#virtual-network-vnet-and-firewall-configuration",
  ).nullish(),
  "dynamicVnetAssignmentScope": z.string().describe(
    "The scope of dynamic vnet assignment.",
  ).nullish(),
  "endpointConfiguration": PoolEndpointConfiguration.describe(
    "The endpoint configuration for a pool.",
  ).nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfiguration.describe(
    "The public IP Address configuration of the networking configuration of a Pool.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Accelerated networking enables single root I/O virtualization (SR-IOV) to a VM, which may lead to improved networking performance. For more details, see: https://learn.microsoft.com/azure/virtual-network/accelerated-networking-overview.",
  ).nullish(),
});

const TaskSchedulingPolicy: z.ZodType = z.looseObject({
  "jobDefaultOrder": z.string().describe(
    "The order for scheduling tasks from different jobs with the same priority.",
  ).nullish(),
  "nodeFillType": z.string().describe(
    "How tasks should be distributed across compute nodes.",
  ).nullish(),
});

const LinuxUserConfiguration: z.ZodType = z.looseObject({
  "uid": z.number().int().describe(
    "The uid and gid properties must be specified together or not at all. If not specified the underlying operating system picks the uid.",
  ).nullish(),
  "gid": z.number().int().describe(
    "The uid and gid properties must be specified together or not at all. If not specified the underlying operating system picks the gid.",
  ).nullish(),
  "sshPrivateKey": z.string().meta({ sensitive: true }).describe(
    "The private key must not be password protected. The private key is used to automatically configure asymmetric-key based authentication for SSH between nodes in a Linux pool when the pool's enableInterNodeCommunication property is true (it is ignored if enableInterNodeCommunication is false). It does this by placing the key pair into the user's .ssh directory. If not specified, password-less SSH is not configured between nodes (no modification of the user's .ssh directory is done).",
  ).nullish(),
});

const WindowsUserConfiguration: z.ZodType = z.looseObject({
  "loginMode": z.string().describe(
    "Specifies login mode for the user. The default value is Interactive.",
  ).nullish(),
});

const UserAccount: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the user account. Names can contain any Unicode characters up to a maximum length of 20.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user account.",
  ).nullish(),
  "elevationLevel": z.string().describe(
    "nonAdmin - The auto user is a standard user without elevated access. admin - The auto user is a user with elevated access and operates with full Administrator permissions. The default value is nonAdmin.",
  ).nullish(),
  "linuxUserConfiguration": LinuxUserConfiguration.describe(
    "This property is ignored if specified on a Windows pool. If not specified, the user is created with the default options.",
  ).nullish(),
  "windowsUserConfiguration": WindowsUserConfiguration.describe(
    "This property can only be specified if the user is on a Windows pool. If not specified and on a Windows pool, the user is created with the default options.",
  ).nullish(),
});

const MetadataItem: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the metadata item.").nullish(),
  "value": z.string().describe("The value of the metadata item.").nullish(),
});

const ResourceFile: z.ZodType = z.looseObject({
  "autoStorageContainerName": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified.",
  ).nullish(),
  "storageContainerUrl": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified. This URL must be readable and listable from compute nodes. Do not embed credentials in the URL. For Azure Blob Storage, use a managed identity with read and list permissions on the container and specify it using identityReference.",
  ).nullish(),
  "httpUrl": z.string().describe(
    "The autoStorageContainerName, storageContainerUrl and httpUrl properties are mutually exclusive and one of them must be specified. If the URL points to Azure Blob Storage, it must be readable from compute nodes. Do not embed credentials in the URL. For Azure Blob Storage, use a managed identity with read permission on the blob and specify it using identityReference.",
  ).nullish(),
  "blobPrefix": z.string().describe(
    "The property is valid only when autoStorageContainerName or storageContainerUrl is used. This prefix can be a partial filename or a subdirectory. If a prefix is not specified, all the files in the container will be downloaded.",
  ).nullish(),
  "filePath": z.string().describe(
    "If the httpUrl property is specified, the filePath is required and describes the path which the file will be downloaded to, including the filename. Otherwise, if the autoStorageContainerName or storageContainerUrl property is specified, filePath is optional and is the directory to download the files to. In the case where filePath is used as a directory, any directory structure already associated with the input data will be retained in full and appended to the specified filePath directory. The specified relative path cannot break out of the task's working directory (for example by using '..').",
  ).nullish(),
  "fileMode": z.string().describe(
    "This property applies only to files being downloaded to Linux compute nodes. It will be ignored if it is specified for a resourceFile which will be downloaded to a Windows node. If this property is not specified for a Linux node, then a default value of 0770 is applied to the file.",
  ).nullish(),
  "identityReference": ComputeNodeIdentityReference.describe(
    "The reference to a user assigned identity associated with the Batch pool which a compute node will use.",
  ).nullish(),
});

const EnvironmentSetting: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the environment variable.")
    .nullish(),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
});

const AutoUserSpecification: z.ZodType = z.looseObject({
  "scope": z.string().describe(
    "The default value is Pool. If the pool is running Windows a value of Task should be specified if stricter isolation between tasks is required. For example, if the task mutates the registry in a way which could impact other tasks, or if certificates have been specified on the pool which should not be accessible by normal tasks but should be accessible by start tasks.",
  ).nullish(),
  "elevationLevel": z.string().describe("The default value is nonAdmin.")
    .nullish(),
});

const UserIdentity: z.ZodType = z.looseObject({
  "userName": z.string().describe(
    "The userName and autoUser properties are mutually exclusive; you must specify one but not both.",
  ).nullish(),
  "autoUser": AutoUserSpecification.describe(
    "The userName and autoUser properties are mutually exclusive; you must specify one but not both.",
  ).nullish(),
});

const ContainerHostBatchBindMountEntry: z.ZodType = z.looseObject({
  "source": z.string().describe(
    "The paths which will be mounted to container task's container.",
  ).nullish(),
  "isReadOnly": z.boolean().describe(
    "For Linux, if you mount this path as a read/write mode, this does not mean that all users in container have the read/write access for the path, it depends on the access in host VM. If this path is mounted read-only, all users within the container will not be able to modify the path.",
  ).nullish(),
});

const TaskContainerSettings: z.ZodType = z.looseObject({
  "containerRunOptions": z.string().describe(
    'These additional options are supplied as arguments to the "docker create" command, in addition to those controlled by the Batch Service.',
  ).nullish(),
  "imageName": z.string().describe(
    'This is the full image reference, as would be specified to "docker pull". If no tag is provided as part of the image name, the tag ":latest" is used as a default.',
  ).nullish(),
  "registry": ContainerRegistry.describe(
    "This setting can be omitted if was already provided at pool creation.",
  ).nullish(),
  "workingDirectory": z.string().describe(
    "A flag to indicate where the container task working directory is. The default is 'taskWorkingDirectory'.",
  ).nullish(),
  "containerHostBatchBindMounts": z.array(ContainerHostBatchBindMountEntry)
    .describe(
      "If this array is null or be not present, container task will mount entire temporary disk drive in windows (or AZ_BATCH_NODE_ROOT_DIR in Linux). It won't' mount any data paths into container if this array is set as empty.",
    ).nullish(),
});

const StartTask: z.ZodType = z.looseObject({
  "commandLine": z.string().describe(
    'The command line does not run under a shell, and therefore cannot take advantage of shell features such as environment variable expansion. If you want to take advantage of such features, you should invoke the shell in the command line, for example using "cmd /c MyCommand" in Windows or "/bin/sh -c MyCommand" in Linux. Required if any other properties of the startTask are specified.',
  ).nullish(),
  "resourceFiles": z.array(ResourceFile).describe(
    "A list of files that the Batch service will download to the compute node before running the command line.",
  ).nullish(),
  "environmentSettings": z.array(EnvironmentSetting).describe(
    "A list of environment variable settings for the start task.",
  ).nullish(),
  "userIdentity": UserIdentity.describe(
    "If omitted, the task runs as a non-administrative user unique to the task.",
  ).nullish(),
  "maxTaskRetryCount": z.number().int().describe(
    "The Batch service retries a task if its exit code is nonzero. Note that this value specifically controls the number of retries. The Batch service will try the task once, and may then retry up to this limit. For example, if the maximum retry count is 3, Batch tries the task up to 4 times (one initial try and 3 retries). If the maximum retry count is 0, the Batch service does not retry the task. If the maximum retry count is -1, the Batch service retries the task without limit. Default is 0",
  ).nullish(),
  "waitForSuccess": z.boolean().describe(
    "If true and the start task fails on a compute node, the Batch service retries the start task up to its maximum retry count (maxTaskRetryCount). If the task has still not completed successfully after all retries, then the Batch service marks the compute node unusable, and will not schedule tasks to it. This condition can be detected via the node state and scheduling error detail. If false, the Batch service will not wait for the start task to complete. In this case, other tasks can start executing on the compute node while the start task is still running; and even if the start task fails, new tasks will continue to be scheduled on the node. The default is true.",
  ).nullish(),
  "containerSettings": TaskContainerSettings.describe(
    "When this is specified, all directories recursively below the AZ_BATCH_NODE_ROOT_DIR (the root of Azure Batch directories on the node) are mapped into the container, all task environment variables are mapped into the container, and the task command line is executed in the container.",
  ).nullish(),
});

const CertificateReference: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The fully qualified ID of the certificate to install on the pool. This must be inside the same batch account as the pool.",
  ).nullish(),
  "storeLocation": z.string().describe(
    "The default value is currentUser. This property is applicable only for pools configured with Windows compute nodes. For Linux compute nodes, the certificates are stored in a directory inside the task working directory and an environment variable AZ_BATCH_CERTIFICATES_DIR is supplied to the task to query for this location. For certificates with visibility of 'remoteUser', a 'certs' directory is created in the user's home directory (e.g., /home/{user-name}/certs) and certificates are placed in that directory.",
  ).nullish(),
  "storeName": z.string().describe(
    "This property is applicable only for pools configured with Windows compute nodes. Common store names include: My, Root, CA, Trust, Disallowed, TrustedPeople, TrustedPublisher, AuthRoot, AddressBook, but any custom store name can also be used. The default value is My.",
  ).nullish(),
  "visibility": z.array(z.string()).describe(
    "Which user accounts on the compute node should have access to the private data of the certificate.",
  ).nullish(),
});

const ApplicationPackageReference: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The ID of the application package to install. This must be inside the same batch account as the pool. This can either be a reference to a specific version or the default version if one exists.",
  ).nullish(),
  "version": z.string().describe(
    "If this is omitted, and no default version is specified for this application, the request fails with the error code InvalidApplicationPackageReferences. If you are calling the REST API directly, the HTTP status code is 409.",
  ).nullish(),
});

const ResizeError: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
  ).nullish(),
  "message": z.string().describe(
    "A message describing the error, intended to be suitable for display in a user interface.",
  ).nullish(),
  "details": z.array(z.lazy(() => ResizeError)).describe(
    "Additional details about the error.",
  ).nullish(),
});

const ResizeOperationStatus: z.ZodType = z.looseObject({
  "targetDedicatedNodes": z.number().int().describe(
    "The desired number of dedicated compute nodes in the pool.",
  ).nullish(),
  "targetLowPriorityNodes": z.number().int().describe(
    "The desired number of Spot/low-priority compute nodes in the pool.",
  ).nullish(),
  "resizeTimeout": z.string().describe(
    "The default value is 15 minutes. The minimum value is 5 minutes. If you specify a value less than 5 minutes, the Batch service returns an error; if you are calling the REST API directly, the HTTP status code is 400 (Bad Request).",
  ).nullish(),
  "nodeDeallocationOption": z.string().describe("The default value is requeue.")
    .nullish(),
  "startTime": z.string().describe(
    "The time when this resize operation was started.",
  ).nullish(),
  "errors": z.array(ResizeError).describe(
    "This property is set only if an error occurred during the last pool resize, and only when the pool allocationState is Steady.",
  ).nullish(),
});

const AzureBlobFileSystemConfiguration: z.ZodType = z.looseObject({
  "accountName": z.string().describe("The Azure Storage Account name.")
    .nullish(),
  "containerName": z.string().describe("The Azure Blob Storage Container name.")
    .nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "This property is mutually exclusive with both sasKey and identity; exactly one must be specified.",
  ).nullish(),
  "sasKey": z.string().meta({ sensitive: true }).describe(
    "This property is mutually exclusive with both accountKey and identity; exactly one must be specified.",
  ).nullish(),
  "blobfuseOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ).nullish(),
  "identityReference": ComputeNodeIdentityReference.describe(
    "This property is mutually exclusive with both accountKey and sasKey; exactly one must be specified.",
  ).nullish(),
});

const NFSMountConfiguration: z.ZodType = z.looseObject({
  "source": z.string().describe("The URI of the file system to mount.")
    .nullish(),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
});

const CifsMountConfiguration: z.ZodType = z.looseObject({
  "userName": z.string().describe(
    "The user to use for authentication against the CIFS file system.",
  ).nullish(),
  "source": z.string().describe("The URI of the file system to mount.")
    .nullish(),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to use for authentication against the CIFS file system.",
  ).nullish(),
});

const AzureFileShareConfiguration: z.ZodType = z.looseObject({
  "accountName": z.string().describe("The Azure Storage account name.")
    .nullish(),
  "azureFileUrl": z.string().describe(
    "This is of the form 'https://{account}.file.core.windows.net/'.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The Azure Storage account key.",
  ).nullish(),
  "relativeMountPath": z.string().describe(
    "All file systems are mounted relative to the Batch mounts directory, accessible via the AZ_BATCH_NODE_MOUNTS_DIR environment variable.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "These are 'net use' options in Windows and 'mount' options in Linux.",
  ).nullish(),
});

const MountConfiguration: z.ZodType = z.looseObject({
  "azureBlobFileSystemConfiguration": AzureBlobFileSystemConfiguration.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
  "nfsMountConfiguration": NFSMountConfiguration.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
  "cifsMountConfiguration": CifsMountConfiguration.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
  "azureFileShareConfiguration": AzureFileShareConfiguration.describe(
    "This property is mutually exclusive with all other properties.",
  ).nullish(),
});

const AutomaticOSUpgradePolicy: z.ZodType = z.looseObject({
  "disableAutomaticRollback": z.boolean().describe(
    "Whether OS image rollback feature should be disabled.",
  ).nullish(),
  "enableAutomaticOSUpgrade": z.boolean().describe(
    "Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. <br /><br /> If this is set to true for Windows based pools, [WindowsConfiguration.enableAutomaticUpdates](https://learn.microsoft.com/rest/api/batchmanagement/pool/create?tabs=HTTP#windowsconfiguration) cannot be set to true.",
  ).nullish(),
  "useRollingUpgradePolicy": z.boolean().describe(
    "Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.",
  ).nullish(),
  "osRollingUpgradeDeferral": z.boolean().describe(
    "Defer OS upgrades on the TVMs if they are running tasks.",
  ).nullish(),
});

const RollingUpgradePolicy: z.ZodType = z.looseObject({
  "enableCrossZoneUpgrade": z.boolean().describe(
    "Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size. If this field is not set, Azure Azure Batch will not set its default value. The value of enableCrossZoneUpgrade on the created VirtualMachineScaleSet will be decided by the default configurations on VirtualMachineScaleSet. This field can be set to true or false only when nodePlacementConfiguration.policy is Zonal or placement.zonePlacementPolicy is Auto.",
  ).nullish(),
  "maxBatchInstancePercent": z.number().int().describe(
    "The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The value of this field should be between 5 and 100, inclusive. If both maxBatchInstancePercent and maxUnhealthyInstancePercent are assigned with value, the value of maxBatchInstancePercent should not be more than maxUnhealthyInstancePercent.",
  ).nullish(),
  "maxUnhealthyInstancePercent": z.number().int().describe(
    "The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The value of this field should be between 5 and 100, inclusive. If both maxBatchInstancePercent and maxUnhealthyInstancePercent are assigned with value, the value of maxBatchInstancePercent should not be more than maxUnhealthyInstancePercent.",
  ).nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().describe(
    "The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The value of this field should be between 0 and 100, inclusive.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format.",
  ).nullish(),
  "prioritizeUnhealthyInstances": z.boolean().describe(
    "Upgrade all unhealthy instances in a scale set before any healthy instances.",
  ).nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().describe(
    "Rollback failed instances to previous model if the Rolling Upgrade policy is violated.",
  ).nullish(),
});

const UpgradePolicy: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "Specifies the mode of an upgrade to virtual machines in the scale set.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.<br /><br /> **Automatic** - All virtual machines in the scale set are automatically updated at the same time.<br /><br /> **Rolling** - Scale set performs updates in batches with an optional pause time in between.",
  ).nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicy.describe(
    "The configuration parameters used for performing automatic OS upgrade.",
  ).nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicy.describe(
    "The configuration parameters used while performing a rolling upgrade.",
  ).nullish(),
});

const PoolProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe(
    "The display name need not be unique and can contain any Unicode characters up to a maximum length of 1024.",
  ).nullish(),
  "lastModified": z.string().describe(
    "This is the last time at which the pool level data, such as the targetDedicatedNodes or autoScaleSettings, changed. It does not factor in node-level changes such as a compute node changing state.",
  ).nullish(),
  "creationTime": z.string().describe("The creation time of the pool.")
    .nullish(),
  "provisioningState": z.string().describe("The current state of the pool.")
    .nullish(),
  "provisioningStateTransitionTime": z.string().describe(
    "The time at which the pool entered its current state.",
  ).nullish(),
  "allocationState": z.string().describe("Whether the pool is resizing.")
    .nullish(),
  "allocationStateTransitionTime": z.string().describe(
    "The time at which the pool entered its current allocation state.",
  ).nullish(),
  "vmSize": z.string().describe(
    "For information about available VM sizes, see Sizes for Virtual Machines in Azure (https://learn.microsoft.com/azure/virtual-machines/sizes/overview). Batch supports all Azure VM sizes except STANDARD_A0 and those with premium storage (STANDARD_GS, STANDARD_DS, and STANDARD_DSV2 series).",
  ).nullish(),
  "vmSkuProfile": VirtualMachineSkuProfile.describe(
    'Specifies the profile of VM sizes and the allocation strategy used to allocate compute nodes for an Instance Mix pool. When specified, vmSize must be "Mix". This property can only be changed while the pool has no compute nodes.',
  ).nullish(),
  "deploymentConfiguration": DeploymentConfiguration.describe(
    "Deployment configuration properties.",
  ).nullish(),
  "currentDedicatedNodes": z.number().int().describe(
    "The number of dedicated compute nodes currently in the pool.",
  ).nullish(),
  "currentLowPriorityNodes": z.number().int().describe(
    "The number of Spot/low-priority compute nodes currently in the pool.",
  ).nullish(),
  "scaleSettings": ScaleSettings.describe(
    "Defines the desired size of the pool. This can either be 'fixedScale' where the requested targetDedicatedNodes is specified, or 'autoScale' which defines a formula which is periodically reevaluated. If this property is not specified, the pool will have a fixed scale with 0 targetDedicatedNodes.",
  ).nullish(),
  "autoScaleRun": AutoScaleRun.describe(
    "This property is set only if the pool automatically scales, i.e. autoScaleSettings are used.",
  ).nullish(),
  "interNodeCommunication": z.string().describe(
    "This imposes restrictions on which nodes can be assigned to the pool. Enabling this value can reduce the chance of the requested number of nodes to be allocated in the pool. If not specified, this value defaults to 'Disabled'.",
  ).nullish(),
  "networkConfiguration": NetworkConfiguration.describe(
    "The network configuration for a pool.",
  ).nullish(),
  "taskSlotsPerNode": z.number().int().describe(
    "The default value is 1. The maximum value is the smaller of 4 times the number of cores of the vmSize of the pool or 256.",
  ).nullish(),
  "taskSchedulingPolicy": TaskSchedulingPolicy.describe(
    "If not specified, the default is spread.",
  ).nullish(),
  "userAccounts": z.array(UserAccount).describe(
    "The list of user accounts to be created on each node in the pool.",
  ).nullish(),
  "metadata": z.array(MetadataItem).describe(
    "The Batch service does not assign any meaning to metadata; it is solely for the use of user code.",
  ).nullish(),
  "startTask": StartTask.describe(
    "In an PATCH (update) operation, this property can be set to an empty object to remove the start task from the pool.",
  ).nullish(),
  "certificates": z.array(CertificateReference).describe(
    "For Windows compute nodes, the Batch service installs the certificates to the specified certificate store and location. For Linux compute nodes, the certificates are stored in a directory inside the task working directory and an environment variable AZ_BATCH_CERTIFICATES_DIR is supplied to the task to query for this location. For certificates with visibility of 'remoteUser', a 'certs' directory is created in the user's home directory (e.g., /home/{user-name}/certs) and certificates are placed in that directory.\n\nWarning: This property is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
  ).nullish(),
  "applicationPackages": z.array(ApplicationPackageReference).describe(
    "Changes to application package references affect all new compute nodes joining the pool, but do not affect compute nodes that are already in the pool until they are rebooted or reimaged. There is a maximum of 10 application package references on any given pool.",
  ).nullish(),
  "applicationLicenses": z.array(z.string()).describe(
    "The list of application licenses must be a subset of available Batch service application licenses. If a license is requested which is not supported, pool creation will fail.",
  ).nullish(),
  "resizeOperationStatus": ResizeOperationStatus.describe(
    "Describes either the current operation (if the pool AllocationState is Resizing) or the previously completed operation (if the AllocationState is Steady).",
  ).nullish(),
  "mountConfiguration": z.array(MountConfiguration).describe(
    "This supports Azure Files, NFS, CIFS/SMB, and Blobfuse.",
  ).nullish(),
  "targetNodeCommunicationMode": z.string().describe(
    "If omitted, the default value is Default.",
  ).nullish(),
  "currentNodeCommunicationMode": z.string().nullable().describe(
    "Determines how a pool communicates with the Batch service.",
  ).nullish(),
  "upgradePolicy": UpgradePolicy.describe(
    "Describes an upgrade policy - automatic, manual, or rolling.",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "The user-defined tags to be associated with the Azure Batch Pool. When specified, these tags are propagated to the backing Azure resources associated with the pool. This property can only be specified when the Batch account was created with the poolAllocationMode property set to 'UserSubscription'.",
  ).nullish(),
});

const UserAssignedIdentities: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const BatchPoolIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of identity used for the Batch Pool.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentities.nullable(),
  ).describe("The list of user identities associated with the Batch pool.")
    .nullish(),
});

const Pool: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The pool name. This must be unique within the account.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PoolProperties.describe(
    "The properties associated with the pool.",
  ).nullish(),
  "identity": BatchPoolIdentity.describe(
    "The type of identity used for the Batch Pool.",
  ).nullish(),
  "etag": z.string().describe(
    "The ETag of the resource, used for concurrency statements.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PoolPropertiesCreate.nullish(),
  "identity": BatchPoolIdentityCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": BatchPoolIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PoolPatchPropertiesUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the batch-account-pool (path parameter poolName).",
  ).optional(),
  "properties": z.object({
    "displayName": z.string().describe(
      "The display name need not be unique and can contain any Unicode characters up to a maximum length of 1024.",
    ).nullish(),
    "vmSize": z.string().describe(
      "For information about available VM sizes, see Sizes for Virtual Machines in Azure (https://learn.microsoft.com/azure/virtual-machines/sizes/overview). Batch supports all Azure VM sizes except STANDARD_A0 and those with premium storage (STANDARD_GS, STANDARD_DS, and STANDARD_DSV2 series).",
    ).nullish(),
    "vmSkuProfile": VirtualMachineSkuProfileInput.describe(
      'Specifies the profile of VM sizes and the allocation strategy used to allocate compute nodes for an Instance Mix pool. When specified, vmSize must be "Mix". This property can only be changed while the pool has no compute nodes.',
    ).nullish(),
    "deploymentConfiguration": z.object({
      "virtualMachineConfiguration": z.object({
        "imageReference": ImageReferenceInput.describe(
          "A reference to an Azure Virtual Machines Marketplace image or the Azure Image resource of a custom Virtual Machine. To get the list of all imageReferences verified by Azure Batch, see the 'List supported node agent SKUs' operation.",
        ).nullish(),
        "nodeAgentSkuId": z.string().describe(
          "The Batch node agent is a program that runs on each node in the pool, and provides the command-and-control interface between the node and the Batch service. There are different implementations of the node agent, known as SKUs, for different operating systems. You must specify a node agent SKU which matches the selected image reference. To get the list of supported node agent SKUs along with their list of verified image references, see the 'List supported node agent SKUs' operation.",
        ).nullish(),
        "windowsConfiguration": WindowsConfigurationInput.describe(
          "This property must not be specified if the imageReference specifies a Linux OS image.",
        ).nullish(),
        "dataDisks": z.array(DataDiskInput).describe(
          "This property must be specified if the compute nodes in the pool need to have empty data disks attached to them.",
        ).nullish(),
        "licenseType": z.string().describe(
          "This only applies to images that contain the Windows operating system, and should only be used when you hold valid on-premises licenses for the nodes which will be deployed. If omitted, no on-premises licensing discount is applied. Values are:\n\nWindows_Server - The on-premises license is for Windows Server.\nWindows_Client - The on-premises license is for Windows Client.",
        ).nullish(),
        "containerConfiguration": ContainerConfigurationInput.describe(
          "If specified, setup is performed on each node in the pool to allow tasks to run in containers. All regular tasks and job manager tasks run on this pool must specify the containerSettings property, and all other tasks may specify it.",
        ).nullish(),
        "diskEncryptionConfiguration": DiskEncryptionConfigurationInput
          .describe(
            "If specified, encryption is performed on each node in the pool during node provisioning.",
          ).nullish(),
        "nodePlacementConfiguration": NodePlacementConfigurationInput.describe(
          "This configuration will specify rules on how nodes in the pool will be physically allocated.",
        ).nullish(),
        "extensions": z.array(VMExtensionInput).describe(
          "If specified, the extensions mentioned in this configuration will be installed on each node.",
        ).nullish(),
        "osDisk": OSDiskInput.describe(
          "Contains configuration for ephemeral OSDisk settings.",
        ).nullish(),
        "securityProfile": SecurityProfileInput.describe(
          "Specifies the security profile settings for the virtual machine or virtual machine scale set.",
        ).nullish(),
        "serviceArtifactReference": ServiceArtifactReferenceInput.describe(
          "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
        ).nullish(),
        "hardwareProfile": HardwareProfileInput.describe(
          "Specifies the hardware settings for the compute nodes.",
        ).nullish(),
        "placement": z.object({
          "zonePlacementPolicy": z.string().describe(
            "Auto delegates zone selection and balancing to the virtual machine scale set. Known values: Auto.",
          ).nullish(),
        }).describe(
          "The availability zone placement policy for compute nodes in the pool. Set zonePlacementPolicy to Auto to delegate availability zone selection and balancing to the virtual machine scale set.\nOn pool creation, if placement is omitted, Batch uses nodePlacementConfiguration when it is specified; otherwise, the pool uses Regional placement, which provides no availability zone distribution guarantee. This property cannot be combined with nodePlacementConfiguration.\nOn PATCH, omitting placement preserves the existing placement policy, including when virtualMachineConfiguration is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting placement clears the placement policy.",
        ).nullish(),
        "resiliencyPolicy": z.object({
          "zoneAllocationPolicy": z.object({
            "maxZoneCount": z.number().int().describe(
              "The maximum number of availability zones that may be used. The value cannot exceed the number of zones supported by the region.",
            ).nullish(),
            "maxInstancePercentPerZonePolicy": z.object({
              "enabled": z.boolean().describe(
                "Whether the maximum instance percentage policy is enabled.",
              ).nullish(),
              "value": z.number().int().describe(
                "The maximum percentage of pool instances that may be allocated in a single availability zone.",
              ).nullish(),
            }).describe(
              "The policy that limits the percentage of pool instances that may be allocated in a single availability zone.",
            ).nullish(),
          }).describe(
            "The policy that controls allocation across availability zones.",
          ).nullish(),
        }).describe(
          "The resiliency policy for compute nodes in the pool. This property requires placement.zonePlacementPolicy to be Auto.\nOn PATCH, omitting resiliencyPolicy preserves the existing resiliency policy independently of whether placement is supplied.\nOn PUT, the supplied virtual machine configuration replaces the existing policies; omitting resiliencyPolicy clears the resiliency policy.",
        ).nullish(),
      }).describe(
        "The configuration for compute nodes in a pool based on the Azure Virtual Machines infrastructure.",
      ).nullish(),
    }).describe("Deployment configuration properties.").nullish(),
    "scaleSettings": ScaleSettingsInput.describe(
      "Defines the desired size of the pool. This can either be 'fixedScale' where the requested targetDedicatedNodes is specified, or 'autoScale' which defines a formula which is periodically reevaluated. If this property is not specified, the pool will have a fixed scale with 0 targetDedicatedNodes.",
    ).nullish(),
    "interNodeCommunication": z.enum(["Enabled", "Disabled"]).describe(
      "This imposes restrictions on which nodes can be assigned to the pool. Enabling this value can reduce the chance of the requested number of nodes to be allocated in the pool. If not specified, this value defaults to 'Disabled'.",
    ).nullish(),
    "networkConfiguration": NetworkConfigurationInput.describe(
      "The network configuration for a pool.",
    ).nullish(),
    "taskSlotsPerNode": z.number().int().describe(
      "The default value is 1. The maximum value is the smaller of 4 times the number of cores of the vmSize of the pool or 256.",
    ).nullish(),
    "taskSchedulingPolicy": TaskSchedulingPolicyInput.describe(
      "If not specified, the default is spread.",
    ).nullish(),
    "userAccounts": z.array(UserAccountInput).describe(
      "The list of user accounts to be created on each node in the pool.",
    ).nullish(),
    "metadata": z.array(MetadataItemInput).describe(
      "The Batch service does not assign any meaning to metadata; it is solely for the use of user code.",
    ).nullish(),
    "startTask": StartTaskInput.describe(
      "In an PATCH (update) operation, this property can be set to an empty object to remove the start task from the pool.",
    ).nullish(),
    "certificates": z.array(CertificateReferenceInput).describe(
      "For Windows compute nodes, the Batch service installs the certificates to the specified certificate store and location. For Linux compute nodes, the certificates are stored in a directory inside the task working directory and an environment variable AZ_BATCH_CERTIFICATES_DIR is supplied to the task to query for this location. For certificates with visibility of 'remoteUser', a 'certs' directory is created in the user's home directory (e.g., /home/{user-name}/certs) and certificates are placed in that directory.\n\nWarning: This property is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
    ).nullish(),
    "applicationPackages": z.array(ApplicationPackageReferenceInput).describe(
      "Changes to application package references affect all new compute nodes joining the pool, but do not affect compute nodes that are already in the pool until they are rebooted or reimaged. There is a maximum of 10 application package references on any given pool.",
    ).nullish(),
    "applicationLicenses": z.array(z.string()).describe(
      "The list of application licenses must be a subset of available Batch service application licenses. If a license is requested which is not supported, pool creation will fail.",
    ).nullish(),
    "mountConfiguration": z.array(MountConfigurationInput).describe(
      "This supports Azure Files, NFS, CIFS/SMB, and Blobfuse.",
    ).nullish(),
    "targetNodeCommunicationMode": z.enum(["Default", "Classic", "Simplified"])
      .describe("If omitted, the default value is Default.").nullish(),
    "upgradePolicy": UpgradePolicyInput.describe(
      "Describes an upgrade policy - automatic, manual, or rolling.",
    ).nullish(),
    "resourceTags": z.record(z.string(), z.string().nullable()).describe(
      "The user-defined tags to be associated with the Azure Batch Pool. When specified, these tags are propagated to the backing Azure resources associated with the pool. This property can only be specified when the Batch account was created with the poolAllocationMode property set to 'UserSubscription'.",
    ).nullish(),
  }).describe("The properties associated with the pool.").nullish(),
  "identity": BatchPoolIdentityInput.describe(
    "The type of identity used for the Batch Pool.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Batch/batchAccounts/pools. Registered at `@swamp/azure/batch/batch-account-pool`. */
export const model = {
  type: "@swamp/azure/batch/batch-account-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Batch/batchAccounts/pools as last read from Azure",
      schema: Pool,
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
      description: "A batch-account-pool found by list, named from its ARM ID",
      schema: Pool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the batch-account-pool, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (ETag) version of the pool to update. A value of "*" can be used to apply the operation only if the pool already exists. If omitted, this operation will always be applied.',
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new pool to be created, but to prevent updating an existing pool. Other values will be ignored.",
        ).optional(),
      }),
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
      description: "Gets information about the specified pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the batch-account-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the properties of an existing pool.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (ETag) version of the pool to update. This value can be omitted or set to "*" to apply the operation unconditionally.',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List batch-account-pool resources; each is stored as an item named from its ARM ID. Operations: listByBatchAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBatchAccount"]).default(
          "listByBatchAccount",
        )
          .describe("Which list operation to call"),
        "maxresults": z.number().int().describe(
          "The maximum number of items to return in the response.",
        ).optional(),
        "$select": z.string().describe(
          'Comma separated list of properties that should be returned. e.g. "properties/provisioningState". Only top level properties under properties/ are valid for selection.',
        ).optional(),
        "$filter": z.string().describe(
          "OData filter expression. Valid properties for filtering are:\n\nname\nproperties/allocationState\nproperties/allocationStateTransitionTime\nproperties/creationTime\nproperties/provisioningState\nproperties/provisioningStateTransitionTime\nproperties/lastModified\nproperties/vmSize\nproperties/interNodeCommunication\nproperties/scaleSettings/autoScale\nproperties/scaleSettings/fixedScale",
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
    "disableAutoScale": {
      description: "Disables automatic scaling for a pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAutoScale"],
          "disableAutoScale",
          args,
          true,
          "secretResult",
        ),
    },
    "stopResize": {
      description:
        "This does not restore the pool to its previous state before the resize operation: it only stops any further changes being made, and the pool maintains its current state. After stopping, the pool stabilizes at the number of nodes it was at when the stop operation was done. During the stop operation, the pool allocation state changes first to stopping and then to steady. A resize operation need not be an explicit resize pool request; this API can also be used to halt the initial sizing of the pool when it is created.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopResize"],
          "stopResize",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
