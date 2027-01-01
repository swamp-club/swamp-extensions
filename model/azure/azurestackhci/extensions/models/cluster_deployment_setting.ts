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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-deployment-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/deploymentSettings.
 *
 * Edge device resource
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/deploymentSettings/{deploymentSettingsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/deploymentSettings/{deploymentSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/deploymentSettings/{deploymentSettingsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
    ],
  },
  "list:listByClusters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/deploymentSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/deploymentSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/deploymentSettings/{deploymentSettingsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "deploymentSettingsName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.arcNodeResourceIds",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentMode",
        "2024-01-01",
        null,
      ],
      [
        "properties.operationType",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.version",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.hvciProtection",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.drtmProtection",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.driftControlEnforced",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.credentialGuardEnforced",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.smbSigningEnforced",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.smbClusterEncryption",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.sideChannelMitigationEnforced",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.bitlockerBootVolume",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.bitlockerDataVolumes",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.securitySettings.wdacEnforced",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.observability",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.observability.streamingDataClient",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.observability.euLocation",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.observability.episodicDataUpload",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.name",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.witnessType",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.witnessPath",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.cloudAccountName",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.azureServiceEndpoint",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.clusterPattern",
        "2025-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.witnessLunId",
        "2027-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.cluster.useManagedIdentityForWitness",
        "2027-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.identityProvider",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.configurationMode",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.storageType",
        "2026-04-30",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.s2d",
        "2026-04-30",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.s2d.volumeType",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.s2d.overprovisioningRatio",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.san",
        "2026-04-30",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.san.infraVolLunId",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storage.san.infraPerfLunId",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.namingPrefix",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.domainFqdn",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].subnetMask",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].gateway",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].ipPools",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].ipPools[].startingAddress",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].ipPools[].endingAddress",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].dnsServerConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].dnsZones",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].dnsZones[].dnsZoneName",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].dnsZones[].dnsForwarder",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].dnsServers",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.infrastructureNetwork[].useDhcp",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.physicalNodes",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.physicalNodes[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.physicalNodes[].ipv4Address",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].trafficType",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].adapter",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].overrideVirtualSwitchConfiguration",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].virtualSwitchConfigurationOverrides",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].virtualSwitchConfigurationOverrides.enableIov",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].virtualSwitchConfigurationOverrides.loadBalancingAlgorithm",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].overrideQosPolicy",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].qosPolicyOverrides",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].qosPolicyOverrides.priorityValue8021Action_Cluster",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].qosPolicyOverrides.priorityValue8021Action_SMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].qosPolicyOverrides.bandwidthPercentage_SMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].overrideAdapterProperty",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].adapterPropertyOverrides",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].adapterPropertyOverrides.jumboPacket",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].adapterPropertyOverrides.networkDirect",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.intents[].adapterPropertyOverrides.networkDirectTechnology",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].networkAdapterName",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].vlanId",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].storageAdapterIPInfo",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].storageAdapterIPInfo[].physicalNode",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].storageAdapterIPInfo[].ipv4Address",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageNetworks[].storageAdapterIPInfo[].subnetMask",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks",
        "2026-04-30",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterProperties",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterProperties.priorityValue8021ActionCluster",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterProperties.priorityValue8021ActionSmb",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterProperties.bandwidthPercentageSmb",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterProperties.jumboPacket",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterIPConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterIPConfig[].name",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterIPConfig[].networkAdapterName",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterIPConfig[].vlanId",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.sanNetworks.clusterNetworkConfig.adapterIPConfig[].addressPrefix",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.storageConnectivitySwitchless",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.hostNetwork.enableStorageAutoIp",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.sdnIntegration",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.sdnIntegration.networkController",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.sdnIntegration.networkController.macAddressPoolStart",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.sdnIntegration.networkController.macAddressPoolStop",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.sdnIntegration.networkController.networkVirtualizationEnabled",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.isManagementCluster",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.managementClusterType",
        "2027-01-15-preview",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.adouPath",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secretsLocation",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].secretName",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].eceSecretName",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].secretLocation",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.customLocation",
        "2024-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.capacityPolicy",
        "2027-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.capacityPolicy.cpuOvercommitRatio",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.capacityPolicy.systemReservationRatio",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.capacityPolicy.failureDomainReservationCount",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.capacityPolicy.reservedNodes",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.optionalServices.confidentialVmIntent",
        "2027-01-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.localAvailabilityZones",
        "2025-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.localAvailabilityZones[].localAvailabilityZoneName",
        "2025-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.localAvailabilityZones[].nodes",
        "2025-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.assemblyInfo",
        "2025-10-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo.version",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo.family",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo.publisher",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo.sbeManifestSource",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.sbeDeploymentInfo.sbeManifestCreationDate",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.partnerProperties",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.partnerProperties[].name",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.partnerProperties[].value",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.credentialList",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.credentialList[].secretName",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.credentialList[].eceSecretName",
        "2024-04-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].sbePartnerInfo.credentialList[].secretLocation",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeploymentSecuritySettingsInput: z.ZodType = z.object({
  "hvciProtection": z.boolean().describe(
    "By default, Hypervisor-protected Code Integrity is enabled on your Azure HCI cluster.",
  ).nullish(),
  "drtmProtection": z.boolean().describe(
    "By default, Secure Boot is enabled on your Azure HCI cluster. This setting is hardware dependent.",
  ).nullish(),
  "driftControlEnforced": z.boolean().describe(
    "When set to true, the security baseline is re-applied regularly.",
  ).nullish(),
  "credentialGuardEnforced": z.boolean().describe(
    "When set to true, Credential Guard is enabled.",
  ).nullish(),
  "smbSigningEnforced": z.boolean().describe(
    "When set to true, the SMB default instance requires sign in for the client and server services.",
  ).nullish(),
  "smbClusterEncryption": z.boolean().describe(
    "When set to true, cluster east-west traffic is encrypted.",
  ).nullish(),
  "sideChannelMitigationEnforced": z.boolean().describe(
    "When set to true, all the side channel mitigations are enabled",
  ).nullish(),
  "bitlockerBootVolume": z.boolean().describe(
    "When set to true, BitLocker XTS_AES 256-bit encryption is enabled for all data-at-rest on the OS volume of your Azure Stack HCI cluster. This setting is TPM-hardware dependent.",
  ).nullish(),
  "bitlockerDataVolumes": z.boolean().describe(
    "When set to true, BitLocker XTS-AES 256-bit encryption is enabled for all data-at-rest on your Azure Stack HCI cluster shared volumes.",
  ).nullish(),
  "wdacEnforced": z.boolean().describe(
    "WDAC is enabled by default and limits the applications and the code that you can run on your Azure Stack HCI cluster.",
  ).nullish(),
});

const ObservabilityInput: z.ZodType = z.object({
  "streamingDataClient": z.boolean().describe(
    "Enables telemetry data to be sent to Microsoft",
  ).nullish(),
  "euLocation": z.boolean().describe(
    "Location of your cluster. The log and diagnostic data is sent to the appropriate diagnostics servers depending upon where your cluster resides. Setting this to false results in all data sent to Microsoft to be stored outside of the EU.",
  ).nullish(),
  "episodicDataUpload": z.boolean().describe(
    "When set to true, collects log data to facilitate quicker issue resolution.",
  ).nullish(),
});

const DeploymentClusterInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The cluster name provided when preparing Active Directory.",
  ).nullish(),
  "witnessType": z.string().describe(
    "Use a cloud witness if you have internet access and if you use an Azure Storage account to provide a vote on cluster quorum. A cloud witness uses Azure Blob Storage to read or write a blob file and then uses it to arbitrate in split-brain resolution. Only allowed values are 'Cloud', 'FileShare'.",
  ).nullish(),
  "witnessPath": z.string().describe(
    "Specify the fileshare path for the local witness for your Azure Stack HCI cluster.",
  ).nullish(),
  "cloudAccountName": z.string().describe(
    "Specify the Azure Storage account name for cloud witness for your Azure Stack HCI cluster.",
  ).nullish(),
  "azureServiceEndpoint": z.string().describe(
    "For Azure blob service endpoint type, select either Default or Custom domain. If you selected **Custom domain, enter the domain for the blob service in this format core.windows.net.",
  ).nullish(),
  "clusterPattern": z.string().describe(
    "Cluster Pattern supported. Known values: Standard, RackAware.",
  ).nullish(),
  "witnessLunId": z.string().describe(
    "Witness volume LUN ID (e.g. PURE1234567890ABCDEF). Required when witnessType is ClusterWitnessDisk. Minimum LUN size is 1 GB.",
  ).nullish(),
  "useManagedIdentityForWitness": z.boolean().describe(
    "Indicates the cluster's cloud witness authenticates using each node's managed identity (MSI) instead of a storage account access key. Set by the resource provider from the Validated Solution Recipe; read by the device to configure the witness in identity (passwordless) mode.",
  ).nullish(),
});

const StorageS2dConfigInput: z.ZodType = z.object({
  "volumeType": z.string().describe(
    "Volume provisioning type. Allowed values are 'Fixed', 'ThinProvisioned'. Known values: Fixed, ThinProvisioned.",
  ).nullish(),
  "overprovisioningRatio": z.string().describe(
    "Overprovisioning ratio for S2D storage. Allowed values are '0', '1', '2'. Known values: 0, 1, 2.",
  ).nullish(),
});

const StorageSanConfigInput: z.ZodType = z.object({
  "infraVolLunId": z.string().describe(
    "Infrastructure volume LUN ID (e.g. PURE1234567890ABCDEF).",
  ).nullish(),
  "infraPerfLunId": z.string().describe("Infrastructure performance LUN ID.")
    .nullish(),
});

const StorageInput: z.ZodType = z.object({
  "configurationMode": z.string().describe(
    "By default, this mode is set to Express and your storage is configured as per best practices based on the number of nodes in the cluster. Allowed values are 'Express','InfraOnly', 'KeepStorage'",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type for the HCI Cluster. Allowed values are 'S2D', 'SAN', 'SANS2D'. Known values: S2D, SAN, SANS2D.",
  ).nullish(),
  "s2d": StorageS2dConfigInput.describe(
    "S2D (Storage Spaces Direct) configuration. Applicable when StorageType is 'S2D' or 'SANS2D'.",
  ).nullish(),
  "san": StorageSanConfigInput.describe(
    "SAN (Storage Area Network) configuration. Applicable when StorageType is 'SAN' or 'SANS2D'.",
  ).nullish(),
});

const IpPoolsInput: z.ZodType = z.object({
  "startingAddress": z.string().describe(
    "Starting IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
  "endingAddress": z.string().describe(
    "Ending IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
});

const DnsZonesInput: z.ZodType = z.object({
  "dnsZoneName": z.string().describe("Name of the DNS Zone to be configured.")
    .nullish(),
  "dnsForwarder": z.array(z.string()).describe(
    "Forwarder details of the DNS Zone to be configured.",
  ).nullish(),
});

const InfrastructureNetworkInput: z.ZodType = z.object({
  "subnetMask": z.string().describe(
    "Subnet mask that matches the provided IP address space.",
  ).nullish(),
  "gateway": z.string().describe(
    "Default gateway that should be used for the provided IP address space.",
  ).nullish(),
  "ipPools": z.array(IpPoolsInput).describe(
    "Range of IP addresses from which addresses are allocated for nodes within a subnet.",
  ).nullish(),
  "dnsServerConfig": z.string().describe(
    "Specifies how DNS servers are configured for the infrastructure network. Allowed values are 'UseDnsServer' to use the provided DNS servers, and 'UseForwarder' to use DNS forwarders. Known values: UseDnsServer, UseForwarder.",
  ).nullish(),
  "dnsZones": z.array(DnsZonesInput).describe(
    "Details of the DNS Zones to be configured.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "IPv4 address of the DNS servers in your environment.",
  ).nullish(),
  "useDhcp": z.boolean().describe(
    "Allows customers to use DHCP for Hosts and Cluster IPs. If not declared, the deployment will default to static IPs. When true, GW and DNS servers are not required",
  ).nullish(),
});

const PhysicalNodesInput: z.ZodType = z.object({
  "name": z.string().describe(
    "NETBIOS name of each physical server on your Azure Stack HCI cluster.",
  ).nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each physical server on your Azure Stack HCI cluster.",
  ).nullish(),
});

const DeploymentSettingVirtualSwitchConfigurationOverridesInput: z.ZodType = z
  .object({
    "enableIov": z.string().describe("Enable IoV for Virtual Switch").nullish(),
    "loadBalancingAlgorithm": z.string().describe(
      "Load Balancing Algorithm for Virtual Switch",
    ).nullish(),
  });

const QosPolicyOverridesInput: z.ZodType = z.object({
  "priorityValue8021Action_Cluster": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "priorityValue8021Action_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "bandwidthPercentage_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
});

const DeploymentSettingAdapterPropertyOverridesInput: z.ZodType = z.object({
  "jumboPacket": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirect": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirectTechnology": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation. Expected values are 'iWARP', 'RoCEv2', 'RoCE'",
  ).nullish(),
});

const DeploymentSettingIntentsInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the network intent you wish to create.")
    .nullish(),
  "trafficType": z.array(z.string()).describe(
    "List of network traffic types. Only allowed values are 'Compute', 'Storage', 'Management'.",
  ).nullish(),
  "adapter": z.array(z.string()).describe(
    "Array of network interfaces used for the network intent.",
  ).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "virtualSwitchConfigurationOverrides":
    DeploymentSettingVirtualSwitchConfigurationOverridesInput.describe(
      "Set virtualSwitch ConfigurationOverrides for cluster.",
    ).nullish(),
  "overrideQosPolicy": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "qosPolicyOverrides": QosPolicyOverridesInput.describe(
    "Set QoS PolicyOverrides for cluster.",
  ).nullish(),
  "overrideAdapterProperty": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "adapterPropertyOverrides": DeploymentSettingAdapterPropertyOverridesInput
    .describe("Set Adapter PropertyOverrides for cluster.").nullish(),
});

const DeploymentSettingStorageAdapterIPInfoInput: z.ZodType = z.object({
  "physicalNode": z.string().describe("storage adapter physical node name.")
    .nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "The SubnetMask address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
});

const DeploymentSettingStorageNetworksInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the storage network.").nullish(),
  "networkAdapterName": z.string().describe(
    "Name of the storage network adapter.",
  ).nullish(),
  "vlanId": z.string().describe(
    "ID specified for the VLAN storage network. This setting is applied to the network interfaces that route the storage and VM migration traffic.",
  ).nullish(),
  "storageAdapterIPInfo": z.array(DeploymentSettingStorageAdapterIPInfoInput)
    .describe(
      "List of Storage adapter physical nodes config to deploy AzureStackHCI Cluster.",
    ).nullish(),
});

const SanAdapterPropertiesInput: z.ZodType = z.object({
  "priorityValue8021ActionCluster": z.number().int().describe(
    "802.1p priority value for cluster traffic.",
  ).nullish(),
  "priorityValue8021ActionSmb": z.number().int().describe(
    "802.1p priority value for SMB traffic.",
  ).nullish(),
  "bandwidthPercentageSmb": z.number().int().describe(
    "SMB bandwidth percentage (1-97).",
  ).nullish(),
  "jumboPacket": z.number().int().describe("Jumbo frame size in bytes.")
    .nullish(),
});

const SanAdapterIPConfigInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Logical name of the adapter IP configuration (e.g., clusterNetwork-A).",
  ).nullish(),
  "networkAdapterName": z.string().describe(
    "Physical NIC name (e.g., ethernet 3).",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN ID (0-4095). Value of 0 or omitted means untagged.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "Subnet address prefix in CIDR notation (e.g., 10.10.30.0/24).",
  ).nullish(),
});

const SanClusterNetworkConfigInput: z.ZodType = z.object({
  "adapterProperties": SanAdapterPropertiesInput.describe(
    "QoS and adapter overrides for the cluster network.",
  ).nullish(),
  "adapterIPConfig": z.array(SanAdapterIPConfigInput).describe(
    "Per-adapter IP configuration for the cluster network.",
  ).nullish(),
});

const SanNetworksInput: z.ZodType = z.object({
  "clusterNetworkConfig": SanClusterNetworkConfigInput.describe(
    "Cluster (CSV/LiveMig) network configuration for SAN deployments.",
  ).nullish(),
});

const DeploymentSettingHostNetworkInput: z.ZodType = z.object({
  "intents": z.array(DeploymentSettingIntentsInput).describe(
    "The network intents assigned to the network reference pattern used for the deployment. Each intent will define its own name, traffic type, adapter names, and overrides as recommended by your OEM.",
  ).nullish(),
  "storageNetworks": z.array(DeploymentSettingStorageNetworksInput).describe(
    "List of StorageNetworks config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sanNetworks": SanNetworksInput.describe(
    "SAN network configuration for the host network. Applicable when StorageType is 'SAN' or 'SANS2D'.",
  ).nullish(),
  "storageConnectivitySwitchless": z.boolean().describe(
    "Defines how the storage adapters between nodes are connected either switch or switch less..",
  ).nullish(),
  "enableStorageAutoIp": z.boolean().describe(
    "Optional parameter required only for 3 Nodes Switchless deployments. This allows users to specify IPs and Mask for Storage NICs when Network ATC is not assigning the IPs for storage automatically.",
  ).nullish(),
});

const NetworkControllerInput: z.ZodType = z.object({
  "macAddressPoolStart": z.string().describe(
    "macAddressPoolStart of network controller used for SDN Integration.",
  ).nullish(),
  "macAddressPoolStop": z.string().describe(
    "macAddressPoolStop of network controller used for SDN Integration.",
  ).nullish(),
  "networkVirtualizationEnabled": z.boolean().describe(
    "NetworkVirtualizationEnabled of network controller used for SDN Integration.",
  ).nullish(),
});

const SdnIntegrationInput: z.ZodType = z.object({
  "networkController": NetworkControllerInput.describe(
    "network controller config for SDN Integration to deploy AzureStackHCI Cluster.",
  ).nullish(),
});

const EceDeploymentSecretsInput: z.ZodType = z.object({
  "secretName": z.string().describe("Secret name stored in keyvault.")
    .nullish(),
  "eceSecretName": z.string().describe(
    "Secret name expected for Enterprise Cloud Engine (ECE) deployment. Known values: AzureStackLCMUserCredential, DefaultARBApplication, LocalAdminCredential, WitnessStorageKey, chapCredential, mutualChapCredential.",
  ).nullish(),
  "secretLocation": z.string().describe("Secret URI stored in keyvault.")
    .nullish(),
});

const DeploymentCapacityPolicyInput: z.ZodType = z.object({
  "cpuOvercommitRatio": z.number().describe(
    "Cluster-wide CPU overcommit ratio used to calculate effective vCPU capacity.",
  ).nullish(),
  "systemReservationRatio": z.number().describe(
    "Cluster-wide system reservation ratio that holds back a fraction of effective\ncapacity for platform and system overhead. Default: 0.05.",
  ).nullish(),
  "failureDomainReservationCount": z.number().int().describe(
    "Number of failure domains to reserve for n+1/n+2 style placement planning.",
  ).nullish(),
  "reservedNodes": z.array(z.string()).describe(
    "Explicit node names held back from placement for upgrade or maintenance.",
  ).nullish(),
});

const OptionalServicesInput: z.ZodType = z.object({
  "customLocation": z.string().describe("The name of custom location.")
    .nullish(),
  "capacityPolicy": DeploymentCapacityPolicyInput.describe(
    "Optional Day Zero capacity policy used to seed the cluster's Capacity Settings\nsingleton during deployment. When omitted, the service uses its own defaults.",
  ).nullish(),
  "confidentialVmIntent": z.string().describe(
    "Captures the customer's intent to enable or disable Confidential VM (CVM) support on the AzureStackHCI Cluster. Known values: Enable, Disable.",
  ).nullish(),
});

const LocalAvailabilityZonesInput: z.ZodType = z.object({
  "localAvailabilityZoneName": z.string().describe(
    "Local Availability Zone name for HCI cluster",
  ).nullish(),
  "nodes": z.array(z.string()).describe("Nodes belonging to a particular zone")
    .nullish(),
});

const AssemblyInfoInput: z.ZodType = z.object({});

const DeploymentDataInput: z.ZodType = z.object({
  "securitySettings": DeploymentSecuritySettingsInput.describe(
    "SecuritySettings to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "observability": ObservabilityInput.describe(
    "Observability config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "cluster": DeploymentClusterInput.describe(
    "Observability config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "identityProvider": z.string().describe(
    "Identity Provider for the cluster Known values: ActiveDirectory, LocalIdentity.",
  ).nullish(),
  "storage": StorageInput.describe(
    "Storage config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "namingPrefix": z.string().describe("naming prefix to deploy cluster.")
    .nullish(),
  "domainFqdn": z.string().describe("FQDN to deploy cluster").nullish(),
  "infrastructureNetwork": z.array(InfrastructureNetworkInput).describe(
    "InfrastructureNetwork config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "physicalNodes": z.array(PhysicalNodesInput).describe(
    "list of physical nodes config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "hostNetwork": DeploymentSettingHostNetworkInput.describe(
    "HostNetwork config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sdnIntegration": SdnIntegrationInput.describe(
    "SDN Integration config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "isManagementCluster": z.boolean().describe(
    "Is Management Cluster, when true indicates that the cluster is used for managing other clusters",
  ).nullish(),
  "managementClusterType": z.string().describe(
    "Management cluster type. Known values: ALDO, ALDOMC.",
  ).nullish(),
  "adouPath": z.string().describe(
    "The path to the Active Directory Organizational Unit container object prepared for the deployment.",
  ).nullish(),
  "secretsLocation": z.string().describe(
    "Azure key vault endpoint. This property is deprecated from 2023-12-01-preview. Please use secrets property instead.",
  ).nullish(),
  "secrets": z.array(EceDeploymentSecretsInput).describe(
    "secrets used for cloud deployment.",
  ).nullish(),
  "optionalServices": OptionalServicesInput.describe(
    "OptionalServices config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZonesInput).describe(
    "Local Availability Zone information for HCI cluster",
  ).nullish(),
  "assemblyInfo": AssemblyInfoInput.describe(
    "Assembly Package details for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
});

const SbeDeploymentInfoInput: z.ZodType = z.object({
  "version": z.string().describe("SBE package version.").nullish(),
  "family": z.string().describe("SBE family name.").nullish(),
  "publisher": z.string().describe("SBE manifest publisher.").nullish(),
  "sbeManifestSource": z.string().describe("SBE Manifest Source.").nullish(),
  "sbeManifestCreationDate": z.string().describe("SBE Manifest Creation Date.")
    .nullish(),
});

const SbePartnerPropertiesInput: z.ZodType = z.object({
  "name": z.string().describe("SBE partner property name.").nullish(),
  "value": z.string().describe("SBE partner property value.").nullish(),
});

const SbeCredentialsInput: z.ZodType = z.object({
  "secretName": z.string().describe("secret name stored in keyvault.")
    .nullish(),
  "eceSecretName": z.string().describe(
    "secret name expected for Enterprise Cloud Engine (ECE).",
  ).nullish(),
  "secretLocation": z.string().describe("secret URI stored in keyvault.")
    .nullish(),
});

const SbePartnerInfoInput: z.ZodType = z.object({
  "sbeDeploymentInfo": SbeDeploymentInfoInput.describe(
    "SBE package and manifest information for the solution Builder Extension staged for AzureStackHCI cluster deployment.",
  ).nullish(),
  "partnerProperties": z.array(SbePartnerPropertiesInput).describe(
    "List of SBE partner properties for AzureStackHCI cluster deployment.",
  ).nullish(),
  "credentialList": z.array(SbeCredentialsInput).describe(
    "SBE credentials list for AzureStackHCI cluster deployment.",
  ).nullish(),
});

const ScaleUnitsInput: z.ZodType = z.object({
  "deploymentData": DeploymentDataInput.describe(
    "Deployment Data to deploy AzureStackHCI Cluster.",
  ),
  "sbePartnerInfo": SbePartnerInfoInput.describe(
    "Solution builder extension (SBE) partner properties",
  ).nullish(),
});

const DeploymentConfigurationInput: z.ZodType = z.object({
  "version": z.string().describe("deployment template version").nullish(),
  "scaleUnits": z.array(ScaleUnitsInput).describe(
    "Scale units will contains list of deployment data",
  ),
});

const DeploymentSettingsPropertiesInput: z.ZodType = z.object({
  "arcNodeResourceIds": z.array(z.string()).describe(
    "Azure resource ids of Arc machines to be part of cluster.",
  ),
  "deploymentMode": z.string().describe(
    "The deployment mode for cluster deployment. Known values: Validate, Deploy.",
  ),
  "operationType": z.string().describe(
    "The intended operation for a cluster. Known values: ClusterProvisioning, ClusterUpgrade.",
  ).nullish(),
  "deploymentConfiguration": DeploymentConfigurationInput.describe(
    "Scale units will contains list of deployment data",
  ),
});

const DeploymentSecuritySettingsCreate: z.ZodType = z.object({
  "hvciProtection": z.boolean().nullish(),
  "drtmProtection": z.boolean().nullish(),
  "driftControlEnforced": z.boolean().nullish(),
  "credentialGuardEnforced": z.boolean().nullish(),
  "smbSigningEnforced": z.boolean().nullish(),
  "smbClusterEncryption": z.boolean().nullish(),
  "sideChannelMitigationEnforced": z.boolean().nullish(),
  "bitlockerBootVolume": z.boolean().nullish(),
  "bitlockerDataVolumes": z.boolean().nullish(),
  "wdacEnforced": z.boolean().nullish(),
});

const ObservabilityCreate: z.ZodType = z.object({
  "streamingDataClient": z.boolean().nullish(),
  "euLocation": z.boolean().nullish(),
  "episodicDataUpload": z.boolean().nullish(),
});

const DeploymentClusterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "witnessType": z.string().nullish(),
  "witnessPath": z.string().nullish(),
  "cloudAccountName": z.string().nullish(),
  "azureServiceEndpoint": z.string().nullish(),
  "clusterPattern": z.string().nullish(),
  "witnessLunId": z.string().nullish(),
  "useManagedIdentityForWitness": z.boolean().nullish(),
});

const StorageS2dConfigCreate: z.ZodType = z.object({
  "volumeType": z.string().nullish(),
  "overprovisioningRatio": z.string().nullish(),
});

const StorageSanConfigCreate: z.ZodType = z.object({
  "infraVolLunId": z.string().nullish(),
  "infraPerfLunId": z.string().nullish(),
});

const StorageCreate: z.ZodType = z.object({
  "configurationMode": z.string().nullish(),
  "storageType": z.string().nullish(),
  "s2d": StorageS2dConfigCreate.nullish(),
  "san": StorageSanConfigCreate.nullish(),
});

const IpPoolsCreate: z.ZodType = z.object({
  "startingAddress": z.string().nullish(),
  "endingAddress": z.string().nullish(),
});

const DnsZonesCreate: z.ZodType = z.object({
  "dnsZoneName": z.string().nullish(),
  "dnsForwarder": z.array(z.string()).nullish(),
});

const InfrastructureNetworkCreate: z.ZodType = z.object({
  "subnetMask": z.string().nullish(),
  "gateway": z.string().nullish(),
  "ipPools": z.array(IpPoolsCreate).nullish(),
  "dnsServerConfig": z.string().nullish(),
  "dnsZones": z.array(DnsZonesCreate).nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "useDhcp": z.boolean().nullish(),
});

const PhysicalNodesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ipv4Address": z.string().nullish(),
});

const DeploymentSettingVirtualSwitchConfigurationOverridesCreate: z.ZodType = z
  .object({
    "enableIov": z.string().nullish(),
    "loadBalancingAlgorithm": z.string().nullish(),
  });

const QosPolicyOverridesCreate: z.ZodType = z.object({
  "priorityValue8021Action_Cluster": z.string().nullish(),
  "priorityValue8021Action_SMB": z.string().nullish(),
  "bandwidthPercentage_SMB": z.string().nullish(),
});

const DeploymentSettingAdapterPropertyOverridesCreate: z.ZodType = z.object({
  "jumboPacket": z.string().nullish(),
  "networkDirect": z.string().nullish(),
  "networkDirectTechnology": z.string().nullish(),
});

const DeploymentSettingIntentsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "trafficType": z.array(z.string()).nullish(),
  "adapter": z.array(z.string()).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().nullish(),
  "virtualSwitchConfigurationOverrides":
    DeploymentSettingVirtualSwitchConfigurationOverridesCreate.nullish(),
  "overrideQosPolicy": z.boolean().nullish(),
  "qosPolicyOverrides": QosPolicyOverridesCreate.nullish(),
  "overrideAdapterProperty": z.boolean().nullish(),
  "adapterPropertyOverrides": DeploymentSettingAdapterPropertyOverridesCreate
    .nullish(),
});

const DeploymentSettingStorageAdapterIPInfoCreate: z.ZodType = z.object({
  "physicalNode": z.string().nullish(),
  "ipv4Address": z.string().nullish(),
  "subnetMask": z.string().nullish(),
});

const DeploymentSettingStorageNetworksCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "networkAdapterName": z.string().nullish(),
  "vlanId": z.string().nullish(),
  "storageAdapterIPInfo": z.array(DeploymentSettingStorageAdapterIPInfoCreate)
    .nullish(),
});

const SanAdapterPropertiesCreate: z.ZodType = z.object({
  "priorityValue8021ActionCluster": z.number().int().nullish(),
  "priorityValue8021ActionSmb": z.number().int().nullish(),
  "bandwidthPercentageSmb": z.number().int().nullish(),
  "jumboPacket": z.number().int().nullish(),
});

const SanAdapterIPConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "networkAdapterName": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "addressPrefix": z.string().nullish(),
});

const SanClusterNetworkConfigCreate: z.ZodType = z.object({
  "adapterProperties": SanAdapterPropertiesCreate.nullish(),
  "adapterIPConfig": z.array(SanAdapterIPConfigCreate).nullish(),
});

const SanNetworksCreate: z.ZodType = z.object({
  "clusterNetworkConfig": SanClusterNetworkConfigCreate.nullish(),
});

const DeploymentSettingHostNetworkCreate: z.ZodType = z.object({
  "intents": z.array(DeploymentSettingIntentsCreate).nullish(),
  "storageNetworks": z.array(DeploymentSettingStorageNetworksCreate).nullish(),
  "sanNetworks": SanNetworksCreate.nullish(),
  "storageConnectivitySwitchless": z.boolean().nullish(),
  "enableStorageAutoIp": z.boolean().nullish(),
});

const NetworkControllerCreate: z.ZodType = z.object({
  "macAddressPoolStart": z.string().nullish(),
  "macAddressPoolStop": z.string().nullish(),
  "networkVirtualizationEnabled": z.boolean().nullish(),
});

const SdnIntegrationCreate: z.ZodType = z.object({
  "networkController": NetworkControllerCreate.nullish(),
});

const EceDeploymentSecretsCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "eceSecretName": z.string().nullish(),
  "secretLocation": z.string().nullish(),
});

const DeploymentCapacityPolicyCreate: z.ZodType = z.object({
  "cpuOvercommitRatio": z.number().nullish(),
  "systemReservationRatio": z.number().nullish(),
  "failureDomainReservationCount": z.number().int().nullish(),
  "reservedNodes": z.array(z.string()).nullish(),
});

const OptionalServicesCreate: z.ZodType = z.object({
  "customLocation": z.string().nullish(),
  "capacityPolicy": DeploymentCapacityPolicyCreate.nullish(),
  "confidentialVmIntent": z.string().nullish(),
});

const LocalAvailabilityZonesCreate: z.ZodType = z.object({
  "localAvailabilityZoneName": z.string().nullish(),
  "nodes": z.array(z.string()).nullish(),
});

const AssemblyInfoCreate: z.ZodType = z.object({});

const DeploymentDataCreate: z.ZodType = z.object({
  "securitySettings": DeploymentSecuritySettingsCreate.nullish(),
  "observability": ObservabilityCreate.nullish(),
  "cluster": DeploymentClusterCreate.nullish(),
  "identityProvider": z.string().nullish(),
  "storage": StorageCreate.nullish(),
  "namingPrefix": z.string().nullish(),
  "domainFqdn": z.string().nullish(),
  "infrastructureNetwork": z.array(InfrastructureNetworkCreate).nullish(),
  "physicalNodes": z.array(PhysicalNodesCreate).nullish(),
  "hostNetwork": DeploymentSettingHostNetworkCreate.nullish(),
  "sdnIntegration": SdnIntegrationCreate.nullish(),
  "isManagementCluster": z.boolean().nullish(),
  "managementClusterType": z.string().nullish(),
  "adouPath": z.string().nullish(),
  "secretsLocation": z.string().nullish(),
  "secrets": z.array(EceDeploymentSecretsCreate).nullish(),
  "optionalServices": OptionalServicesCreate.nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZonesCreate).nullish(),
  "assemblyInfo": AssemblyInfoCreate.nullish(),
});

const SbeDeploymentInfoCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "family": z.string().nullish(),
  "publisher": z.string().nullish(),
  "sbeManifestSource": z.string().nullish(),
  "sbeManifestCreationDate": z.string().nullish(),
});

const SbePartnerPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SbeCredentialsCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "eceSecretName": z.string().nullish(),
  "secretLocation": z.string().nullish(),
});

const SbePartnerInfoCreate: z.ZodType = z.object({
  "sbeDeploymentInfo": SbeDeploymentInfoCreate.nullish(),
  "partnerProperties": z.array(SbePartnerPropertiesCreate).nullish(),
  "credentialList": z.array(SbeCredentialsCreate).nullish(),
});

const ScaleUnitsCreate: z.ZodType = z.object({
  "deploymentData": DeploymentDataCreate.nullish(),
  "sbePartnerInfo": SbePartnerInfoCreate.nullish(),
});

const DeploymentConfigurationCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "scaleUnits": z.array(ScaleUnitsCreate).nullish(),
});

const DeploymentSettingsPropertiesCreate: z.ZodType = z.object({
  "arcNodeResourceIds": z.array(z.string()).nullish(),
  "deploymentMode": z.string().nullish(),
  "operationType": z.string().nullish(),
  "deploymentConfiguration": DeploymentConfigurationCreate.nullish(),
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

const DeploymentSecuritySettings: z.ZodType = z.looseObject({
  "hvciProtection": z.boolean().describe(
    "By default, Hypervisor-protected Code Integrity is enabled on your Azure HCI cluster.",
  ).nullish(),
  "drtmProtection": z.boolean().describe(
    "By default, Secure Boot is enabled on your Azure HCI cluster. This setting is hardware dependent.",
  ).nullish(),
  "driftControlEnforced": z.boolean().describe(
    "When set to true, the security baseline is re-applied regularly.",
  ).nullish(),
  "credentialGuardEnforced": z.boolean().describe(
    "When set to true, Credential Guard is enabled.",
  ).nullish(),
  "smbSigningEnforced": z.boolean().describe(
    "When set to true, the SMB default instance requires sign in for the client and server services.",
  ).nullish(),
  "smbClusterEncryption": z.boolean().describe(
    "When set to true, cluster east-west traffic is encrypted.",
  ).nullish(),
  "sideChannelMitigationEnforced": z.boolean().describe(
    "When set to true, all the side channel mitigations are enabled",
  ).nullish(),
  "bitlockerBootVolume": z.boolean().describe(
    "When set to true, BitLocker XTS_AES 256-bit encryption is enabled for all data-at-rest on the OS volume of your Azure Stack HCI cluster. This setting is TPM-hardware dependent.",
  ).nullish(),
  "bitlockerDataVolumes": z.boolean().describe(
    "When set to true, BitLocker XTS-AES 256-bit encryption is enabled for all data-at-rest on your Azure Stack HCI cluster shared volumes.",
  ).nullish(),
  "wdacEnforced": z.boolean().describe(
    "WDAC is enabled by default and limits the applications and the code that you can run on your Azure Stack HCI cluster.",
  ).nullish(),
});

const Observability: z.ZodType = z.looseObject({
  "streamingDataClient": z.boolean().describe(
    "Enables telemetry data to be sent to Microsoft",
  ).nullish(),
  "euLocation": z.boolean().describe(
    "Location of your cluster. The log and diagnostic data is sent to the appropriate diagnostics servers depending upon where your cluster resides. Setting this to false results in all data sent to Microsoft to be stored outside of the EU.",
  ).nullish(),
  "episodicDataUpload": z.boolean().describe(
    "When set to true, collects log data to facilitate quicker issue resolution.",
  ).nullish(),
});

const DeploymentCluster: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The cluster name provided when preparing Active Directory.",
  ).nullish(),
  "witnessType": z.string().describe(
    "Use a cloud witness if you have internet access and if you use an Azure Storage account to provide a vote on cluster quorum. A cloud witness uses Azure Blob Storage to read or write a blob file and then uses it to arbitrate in split-brain resolution. Only allowed values are 'Cloud', 'FileShare'.",
  ).nullish(),
  "witnessPath": z.string().describe(
    "Specify the fileshare path for the local witness for your Azure Stack HCI cluster.",
  ).nullish(),
  "cloudAccountName": z.string().describe(
    "Specify the Azure Storage account name for cloud witness for your Azure Stack HCI cluster.",
  ).nullish(),
  "azureServiceEndpoint": z.string().describe(
    "For Azure blob service endpoint type, select either Default or Custom domain. If you selected **Custom domain, enter the domain for the blob service in this format core.windows.net.",
  ).nullish(),
  "hardwareClass": z.string().describe("Hardware class of the cluster.")
    .nullish(),
  "clusterPattern": z.string().describe("Cluster Pattern supported.").nullish(),
  "witnessLunId": z.string().describe(
    "Witness volume LUN ID (e.g. PURE1234567890ABCDEF). Required when witnessType is ClusterWitnessDisk. Minimum LUN size is 1 GB.",
  ).nullish(),
  "useManagedIdentityForWitness": z.boolean().describe(
    "Indicates the cluster's cloud witness authenticates using each node's managed identity (MSI) instead of a storage account access key. Set by the resource provider from the Validated Solution Recipe; read by the device to configure the witness in identity (passwordless) mode.",
  ).nullish(),
});

const StorageS2dConfig: z.ZodType = z.looseObject({
  "volumeType": z.string().describe(
    "Volume provisioning type. Allowed values are 'Fixed', 'ThinProvisioned'.",
  ).nullish(),
  "overprovisioningRatio": z.string().describe(
    "Overprovisioning ratio for S2D storage. Allowed values are '0', '1', '2'.",
  ).nullish(),
});

const StorageSanConfig: z.ZodType = z.looseObject({
  "infraVolLunId": z.string().describe(
    "Infrastructure volume LUN ID (e.g. PURE1234567890ABCDEF).",
  ).nullish(),
  "infraPerfLunId": z.string().describe("Infrastructure performance LUN ID.")
    .nullish(),
});

const Storage: z.ZodType = z.looseObject({
  "configurationMode": z.string().describe(
    "By default, this mode is set to Express and your storage is configured as per best practices based on the number of nodes in the cluster. Allowed values are 'Express','InfraOnly', 'KeepStorage'",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type for the HCI Cluster. Allowed values are 'S2D', 'SAN', 'SANS2D'.",
  ).nullish(),
  "s2d": StorageS2dConfig.describe(
    "S2D (Storage Spaces Direct) configuration. Applicable when StorageType is 'S2D' or 'SANS2D'.",
  ).nullish(),
  "san": StorageSanConfig.describe(
    "SAN (Storage Area Network) configuration. Applicable when StorageType is 'SAN' or 'SANS2D'.",
  ).nullish(),
});

const IpPools: z.ZodType = z.looseObject({
  "startingAddress": z.string().describe(
    "Starting IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
  "endingAddress": z.string().describe(
    "Ending IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
});

const DnsZones: z.ZodType = z.looseObject({
  "dnsZoneName": z.string().describe("Name of the DNS Zone to be configured.")
    .nullish(),
  "dnsForwarder": z.array(z.string()).describe(
    "Forwarder details of the DNS Zone to be configured.",
  ).nullish(),
});

const InfrastructureNetwork: z.ZodType = z.looseObject({
  "subnetMask": z.string().describe(
    "Subnet mask that matches the provided IP address space.",
  ).nullish(),
  "gateway": z.string().describe(
    "Default gateway that should be used for the provided IP address space.",
  ).nullish(),
  "ipPools": z.array(IpPools).describe(
    "Range of IP addresses from which addresses are allocated for nodes within a subnet.",
  ).nullish(),
  "dnsServerConfig": z.string().describe(
    "Specifies how DNS servers are configured for the infrastructure network. Allowed values are 'UseDnsServer' to use the provided DNS servers, and 'UseForwarder' to use DNS forwarders.",
  ).nullish(),
  "dnsZones": z.array(DnsZones).describe(
    "Details of the DNS Zones to be configured.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "IPv4 address of the DNS servers in your environment.",
  ).nullish(),
  "useDhcp": z.boolean().describe(
    "Allows customers to use DHCP for Hosts and Cluster IPs. If not declared, the deployment will default to static IPs. When true, GW and DNS servers are not required",
  ).nullish(),
});

const PhysicalNodes: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "NETBIOS name of each physical server on your Azure Stack HCI cluster.",
  ).nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each physical server on your Azure Stack HCI cluster.",
  ).nullish(),
});

const DeploymentSettingVirtualSwitchConfigurationOverrides: z.ZodType = z
  .looseObject({
    "enableIov": z.string().describe("Enable IoV for Virtual Switch").nullish(),
    "loadBalancingAlgorithm": z.string().describe(
      "Load Balancing Algorithm for Virtual Switch",
    ).nullish(),
  });

const QosPolicyOverrides: z.ZodType = z.looseObject({
  "priorityValue8021Action_Cluster": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "priorityValue8021Action_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "bandwidthPercentage_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
});

const DeploymentSettingAdapterPropertyOverrides: z.ZodType = z.looseObject({
  "jumboPacket": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirect": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirectTechnology": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation. Expected values are 'iWARP', 'RoCEv2', 'RoCE'",
  ).nullish(),
});

const DeploymentSettingIntents: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the network intent you wish to create.")
    .nullish(),
  "trafficType": z.array(z.string()).describe(
    "List of network traffic types. Only allowed values are 'Compute', 'Storage', 'Management'.",
  ).nullish(),
  "adapter": z.array(z.string()).describe(
    "Array of network interfaces used for the network intent.",
  ).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "virtualSwitchConfigurationOverrides":
    DeploymentSettingVirtualSwitchConfigurationOverrides.describe(
      "Set virtualSwitch ConfigurationOverrides for cluster.",
    ).nullish(),
  "overrideQosPolicy": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "qosPolicyOverrides": QosPolicyOverrides.describe(
    "Set QoS PolicyOverrides for cluster.",
  ).nullish(),
  "overrideAdapterProperty": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "adapterPropertyOverrides": DeploymentSettingAdapterPropertyOverrides
    .describe("Set Adapter PropertyOverrides for cluster.").nullish(),
});

const DeploymentSettingStorageAdapterIPInfo: z.ZodType = z.looseObject({
  "physicalNode": z.string().describe("storage adapter physical node name.")
    .nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "The SubnetMask address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
});

const DeploymentSettingStorageNetworks: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the storage network.").nullish(),
  "networkAdapterName": z.string().describe(
    "Name of the storage network adapter.",
  ).nullish(),
  "vlanId": z.string().describe(
    "ID specified for the VLAN storage network. This setting is applied to the network interfaces that route the storage and VM migration traffic.",
  ).nullish(),
  "storageAdapterIPInfo": z.array(DeploymentSettingStorageAdapterIPInfo)
    .describe(
      "List of Storage adapter physical nodes config to deploy AzureStackHCI Cluster.",
    ).nullish(),
});

const SanAdapterProperties: z.ZodType = z.looseObject({
  "priorityValue8021ActionCluster": z.number().int().describe(
    "802.1p priority value for cluster traffic.",
  ).nullish(),
  "priorityValue8021ActionSmb": z.number().int().describe(
    "802.1p priority value for SMB traffic.",
  ).nullish(),
  "bandwidthPercentageSmb": z.number().int().describe(
    "SMB bandwidth percentage (1-97).",
  ).nullish(),
  "jumboPacket": z.number().int().describe("Jumbo frame size in bytes.")
    .nullish(),
});

const SanAdapterIPConfig: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "Logical name of the adapter IP configuration (e.g., clusterNetwork-A).",
  ).nullish(),
  "networkAdapterName": z.string().describe(
    "Physical NIC name (e.g., ethernet 3).",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN ID (0-4095). Value of 0 or omitted means untagged.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "Subnet address prefix in CIDR notation (e.g., 10.10.30.0/24).",
  ).nullish(),
});

const SanClusterNetworkConfig: z.ZodType = z.looseObject({
  "adapterProperties": SanAdapterProperties.describe(
    "QoS and adapter overrides for the cluster network.",
  ).nullish(),
  "adapterIPConfig": z.array(SanAdapterIPConfig).describe(
    "Per-adapter IP configuration for the cluster network.",
  ).nullish(),
});

const SanNetworks: z.ZodType = z.looseObject({
  "clusterNetworkConfig": SanClusterNetworkConfig.describe(
    "Cluster (CSV/LiveMig) network configuration for SAN deployments.",
  ).nullish(),
});

const DeploymentSettingHostNetwork: z.ZodType = z.looseObject({
  "intents": z.array(DeploymentSettingIntents).describe(
    "The network intents assigned to the network reference pattern used for the deployment. Each intent will define its own name, traffic type, adapter names, and overrides as recommended by your OEM.",
  ).nullish(),
  "storageNetworks": z.array(DeploymentSettingStorageNetworks).describe(
    "List of StorageNetworks config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sanNetworks": SanNetworks.describe(
    "SAN network configuration for the host network. Applicable when StorageType is 'SAN' or 'SANS2D'.",
  ).nullish(),
  "storageConnectivitySwitchless": z.boolean().describe(
    "Defines how the storage adapters between nodes are connected either switch or switch less..",
  ).nullish(),
  "enableStorageAutoIp": z.boolean().describe(
    "Optional parameter required only for 3 Nodes Switchless deployments. This allows users to specify IPs and Mask for Storage NICs when Network ATC is not assigning the IPs for storage automatically.",
  ).nullish(),
});

const NetworkController: z.ZodType = z.looseObject({
  "macAddressPoolStart": z.string().describe(
    "macAddressPoolStart of network controller used for SDN Integration.",
  ).nullish(),
  "macAddressPoolStop": z.string().describe(
    "macAddressPoolStop of network controller used for SDN Integration.",
  ).nullish(),
  "networkVirtualizationEnabled": z.boolean().describe(
    "NetworkVirtualizationEnabled of network controller used for SDN Integration.",
  ).nullish(),
});

const SdnIntegration: z.ZodType = z.looseObject({
  "networkController": NetworkController.describe(
    "network controller config for SDN Integration to deploy AzureStackHCI Cluster.",
  ).nullish(),
});

const EceDeploymentSecrets: z.ZodType = z.looseObject({
  "secretName": z.string().describe("Secret name stored in keyvault.")
    .nullish(),
  "eceSecretName": z.string().describe(
    "Secret name expected for Enterprise Cloud Engine (ECE) deployment.",
  ).nullish(),
  "secretLocation": z.string().describe("Secret URI stored in keyvault.")
    .nullish(),
});

const DeploymentCapacityPolicy: z.ZodType = z.looseObject({
  "cpuOvercommitRatio": z.number().describe(
    "Cluster-wide CPU overcommit ratio used to calculate effective vCPU capacity.",
  ).nullish(),
  "systemReservationRatio": z.number().describe(
    "Cluster-wide system reservation ratio that holds back a fraction of effective\ncapacity for platform and system overhead. Default: 0.05.",
  ).nullish(),
  "failureDomainReservationCount": z.number().int().describe(
    "Number of failure domains to reserve for n+1/n+2 style placement planning.",
  ).nullish(),
  "reservedNodes": z.array(z.string()).describe(
    "Explicit node names held back from placement for upgrade or maintenance.",
  ).nullish(),
});

const OptionalServices: z.ZodType = z.looseObject({
  "customLocation": z.string().describe("The name of custom location.")
    .nullish(),
  "capacityPolicy": DeploymentCapacityPolicy.describe(
    "Optional Day Zero capacity policy used to seed the cluster's Capacity Settings\nsingleton during deployment. When omitted, the service uses its own defaults.",
  ).nullish(),
  "confidentialVmIntent": z.string().describe(
    "Captures the customer's intent to enable or disable Confidential VM (CVM) support on the AzureStackHCI Cluster.",
  ).nullish(),
  "deployAksArc": z.boolean().describe(
    "Indicates whether to deploy AKS enabled by Azure Arc for the cluster. After an EnableAksArcDeployment job succeeds, this reflects the deployment intent acknowledged by the device, not whether AKS Arc is installed.",
  ).nullish(),
});

const LocalAvailabilityZones: z.ZodType = z.looseObject({
  "localAvailabilityZoneName": z.string().describe(
    "Local Availability Zone name for HCI cluster",
  ).nullish(),
  "nodes": z.array(z.string()).describe("Nodes belonging to a particular zone")
    .nullish(),
});

const AssemblyInfoPayload: z.ZodType = z.looseObject({
  "identifier": z.string().describe(
    "assembly identifier for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
  "hash": z.string().describe(
    "Hash of assembly package for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
  "fileName": z.string().describe(
    "File name of assembly package for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
  "url": z.string().describe(
    "Url of assembly package for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
});

const AssemblyInfo: z.ZodType = z.looseObject({
  "packageVersion": z.string().describe(
    "Assembly Package version for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
  "payload": z.array(AssemblyInfoPayload).describe(
    "Payload properties for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
});

const DeploymentData: z.ZodType = z.looseObject({
  "securitySettings": DeploymentSecuritySettings.describe(
    "SecuritySettings to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "observability": Observability.describe(
    "Observability config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "cluster": DeploymentCluster.describe(
    "Observability config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "identityProvider": z.string().describe("Identity Provider for the cluster")
    .nullish(),
  "storage": Storage.describe("Storage config to deploy AzureStackHCI Cluster.")
    .nullish(),
  "namingPrefix": z.string().describe("naming prefix to deploy cluster.")
    .nullish(),
  "domainFqdn": z.string().describe("FQDN to deploy cluster").nullish(),
  "infrastructureNetwork": z.array(InfrastructureNetwork).describe(
    "InfrastructureNetwork config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "physicalNodes": z.array(PhysicalNodes).describe(
    "list of physical nodes config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "hostNetwork": DeploymentSettingHostNetwork.describe(
    "HostNetwork config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sdnIntegration": SdnIntegration.describe(
    "SDN Integration config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "isManagementCluster": z.boolean().describe(
    "Is Management Cluster, when true indicates that the cluster is used for managing other clusters",
  ).nullish(),
  "managementClusterType": z.string().describe("Management cluster type.")
    .nullish(),
  "adouPath": z.string().describe(
    "The path to the Active Directory Organizational Unit container object prepared for the deployment.",
  ).nullish(),
  "secretsLocation": z.string().describe(
    "Azure key vault endpoint. This property is deprecated from 2023-12-01-preview. Please use secrets property instead.",
  ).nullish(),
  "secrets": z.array(EceDeploymentSecrets).describe(
    "secrets used for cloud deployment.",
  ).nullish(),
  "optionalServices": OptionalServices.describe(
    "OptionalServices config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZones).describe(
    "Local Availability Zone information for HCI cluster",
  ).nullish(),
  "assemblyInfo": AssemblyInfo.describe(
    "Assembly Package details for Validated Solution Recipe for AzureStackHCI Cluster",
  ).nullish(),
});

const SbeDeploymentInfo: z.ZodType = z.looseObject({
  "version": z.string().describe("SBE package version.").nullish(),
  "family": z.string().describe("SBE family name.").nullish(),
  "publisher": z.string().describe("SBE manifest publisher.").nullish(),
  "sbeManifestSource": z.string().describe("SBE Manifest Source.").nullish(),
  "sbeManifestCreationDate": z.string().describe("SBE Manifest Creation Date.")
    .nullish(),
});

const SbePartnerProperties: z.ZodType = z.looseObject({
  "name": z.string().describe("SBE partner property name.").nullish(),
  "value": z.string().describe("SBE partner property value.").nullish(),
});

const SbeCredentials: z.ZodType = z.looseObject({
  "secretName": z.string().describe("secret name stored in keyvault.")
    .nullish(),
  "eceSecretName": z.string().describe(
    "secret name expected for Enterprise Cloud Engine (ECE).",
  ).nullish(),
  "secretLocation": z.string().describe("secret URI stored in keyvault.")
    .nullish(),
});

const SbePartnerInfo: z.ZodType = z.looseObject({
  "sbeDeploymentInfo": SbeDeploymentInfo.describe(
    "SBE package and manifest information for the solution Builder Extension staged for AzureStackHCI cluster deployment.",
  ).nullish(),
  "partnerProperties": z.array(SbePartnerProperties).describe(
    "List of SBE partner properties for AzureStackHCI cluster deployment.",
  ).nullish(),
  "credentialList": z.array(SbeCredentials).describe(
    "SBE credentials list for AzureStackHCI cluster deployment.",
  ).nullish(),
});

const ScaleUnits: z.ZodType = z.looseObject({
  "deploymentData": DeploymentData.describe(
    "Deployment Data to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sbePartnerInfo": SbePartnerInfo.describe(
    "Solution builder extension (SBE) partner properties",
  ).nullish(),
});

const DeploymentConfiguration: z.ZodType = z.looseObject({
  "version": z.string().describe("deployment template version").nullish(),
  "scaleUnits": z.array(ScaleUnits).describe(
    "Scale units will contains list of deployment data",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const Metadata: z.ZodType = z.looseObject({
  "key": z.string().describe("The key of the metadata entry.").nullish(),
  "value": z.string().describe("The value of the metadata entry.").nullish(),
});

const DeploymentStep: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of step.").nullish(),
  "description": z.string().describe("Description of step.").nullish(),
  "fullStepIndex": z.string().describe("FullStepIndex of step.").nullish(),
  "startTimeUtc": z.string().describe("Start time of step.").nullish(),
  "endTimeUtc": z.string().describe("End time of step.").nullish(),
  "status": z.string().describe(
    "Status of step. Allowed values are 'Error', 'Success', 'InProgress'",
  ).nullish(),
  "steps": z.array(z.lazy(() => DeploymentStep)).describe(
    "List of nested steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "exception": z.array(z.string()).describe(
    "List of exceptions in AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
  "percentComplete": z.number().int().describe(
    "The progress percentage of the step.",
  ).nullish(),
  "additionalData": z.array(Metadata).describe(
    "Additional metadata associated with the step.",
  ).nullish(),
  "recommendedSteps": z.array(z.string()).describe(
    "Recommended steps to resolve failures in this step.",
  ).nullish(),
});

const EceActionStatus: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Status of ECE action AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "steps": z.array(DeploymentStep).describe(
    "List of steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
});

const EceReportedProperties: z.ZodType = z.looseObject({
  "validationStatus": EceActionStatus.describe(
    "validation status of AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "deploymentStatus": EceActionStatus.describe(
    "Deployment status of AzureStackHCI Cluster Deployment.",
  ).nullish(),
});

const DeploymentSettingsProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "DeploymentSetting provisioning state",
  ).nullish(),
  "arcNodeResourceIds": z.array(z.string()).describe(
    "Azure resource ids of Arc machines to be part of cluster.",
  ).nullish(),
  "deploymentMode": z.string().describe(
    "The deployment mode for cluster deployment.",
  ).nullish(),
  "operationType": z.string().describe("The intended operation for a cluster.")
    .nullish(),
  "deploymentConfiguration": DeploymentConfiguration.describe(
    "Scale units will contains list of deployment data",
  ).nullish(),
  "reportedProperties": EceReportedProperties.describe(
    "Deployment Status reported from cluster.",
  ).nullish(),
});

const DeploymentSetting: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Deployment Setting").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentSettingsProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentSettingsPropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-deployment-setting (path parameter deploymentSettingsName).",
  ).optional(),
  "properties": DeploymentSettingsPropertiesInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/deploymentSettings. Registered at `@swamp/azure/azurestackhci/cluster-deployment-setting`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-deployment-setting",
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
        "Microsoft.AzureStackHCI/clusters/deploymentSettings as last read from Azure",
      schema: DeploymentSetting,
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
        "A cluster-deployment-setting found by list, named from its ARM ID",
      schema: DeploymentSetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-deployment-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DeploymentSetting",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-deployment-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DeploymentSetting",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-deployment-setting resources; each is stored as an item named from its ARM ID. Operations: listByClusters.",
      arguments: z.object({
        listOperation: z.enum(["listByClusters"]).default("listByClusters")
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
