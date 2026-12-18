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

// Auto-generated extension model for @swamp/azure/networkcloud/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/clusters.
 *
 * Cluster represents the on-premises Network Cloud cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/clusters",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "continueUpdateVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/continueUpdateVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machineGroupTargetingMode",
        "wire": "machineGroupTargetingMode",
      },
      {
        "arg": "safeguardMode",
        "wire": "safeguardMode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
    ],
  },
  "deploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/deploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skipValidationsForMachines",
        "wire": "skipValidationsForMachines",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "inspect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/inspect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "additionalActions",
        "wire": "additionalActions",
      },
      {
        "arg": "filterDevices",
        "wire": "filterDevices",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "rotateCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/rotateCredential",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "credentials",
        "wire": "credentials",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
    ],
  },
  "scanRuntime": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/scanRuntime",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "scanActivity",
        "wire": "scanActivity",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
    ],
  },
  "updateVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/updateVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "safeguardMode",
        "wire": "safeguardMode",
      },
      {
        "arg": "targetClusterVersion",
        "wire": "targetClusterVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.analyticsOutputSettings",
        "2025-02-01",
        null,
      ],
      [
        "properties.analyticsOutputSettings.analyticsWorkspaceId",
        "2025-02-01",
        null,
      ],
      [
        "properties.analyticsOutputSettings.associatedIdentity",
        "2025-02-01",
        null,
      ],
      [
        "properties.analyticsOutputSettings.associatedIdentity.identityType",
        "2025-02-01",
        null,
      ],
      [
        "properties.analyticsOutputSettings.associatedIdentity.userAssignedIdentityResourceId",
        "2025-02-01",
        null,
      ],
      [
        "properties.commandOutputSettings",
        "2024-07-01",
        null,
      ],
      [
        "properties.commandOutputSettings.associatedIdentity",
        "2024-07-01",
        null,
      ],
      [
        "properties.commandOutputSettings.associatedIdentity.identityType",
        "2024-07-01",
        null,
      ],
      [
        "properties.commandOutputSettings.associatedIdentity.userAssignedIdentityResourceId",
        "2024-07-01",
        null,
      ],
      [
        "properties.commandOutputSettings.containerUrl",
        "2024-07-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides",
        "2025-09-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides[].associatedIdentity",
        "2025-09-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides[].associatedIdentity.identityType",
        "2025-09-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides[].associatedIdentity.userAssignedIdentityResourceId",
        "2025-09-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides[].commandOutputType",
        "2025-09-01",
        null,
      ],
      [
        "properties.commandOutputSettings.overrides[].containerUrl",
        "2025-09-01",
        null,
      ],
      [
        "properties.runtimeProtectionConfiguration",
        "2024-07-01",
        null,
      ],
      [
        "properties.runtimeProtectionConfiguration.definitionUpdateMode",
        "2026-07-01",
        null,
      ],
      [
        "properties.runtimeProtectionConfiguration.enforcementLevel",
        "2024-07-01",
        null,
      ],
      [
        "properties.secretArchive",
        "2024-07-01",
        null,
      ],
      [
        "properties.secretArchive.keyVaultId",
        "2024-07-01",
        null,
      ],
      [
        "properties.secretArchive.useKeyVault",
        "2024-07-01",
        null,
      ],
      [
        "properties.secretArchiveSettings",
        "2025-02-01",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity",
        "2025-02-01",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity.identityType",
        "2025-02-01",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity.userAssignedIdentityResourceId",
        "2025-02-01",
        null,
      ],
      [
        "properties.secretArchiveSettings.encryptionPublicKey",
        "2026-08-01-preview",
        null,
      ],
      [
        "properties.secretArchiveSettings.providerConfiguration",
        "2026-08-01-preview",
        null,
      ],
      [
        "properties.secretArchiveSettings.providerConfiguration.provider",
        "2025-09-01",
        null,
      ],
      [
        "properties.secretArchiveSettings.vaultUri",
        "2025-02-01",
        null,
      ],
      [
        "properties.updateStrategy",
        "2024-07-01",
        null,
      ],
      [
        "properties.updateStrategy.maxUnavailable",
        "2024-07-01",
        null,
      ],
      [
        "properties.updateStrategy.strategyType",
        "2024-07-01",
        null,
      ],
      [
        "properties.updateStrategy.thresholdType",
        "2024-07-01",
        null,
      ],
      [
        "properties.updateStrategy.thresholdValue",
        "2024-07-01",
        null,
      ],
      [
        "properties.updateStrategy.waitTimeMinutes",
        "2024-07-01",
        null,
      ],
      [
        "properties.vulnerabilityScanningSettings",
        "2025-02-01",
        null,
      ],
      [
        "properties.vulnerabilityScanningSettings.containerScan",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2024-07-01",
        null,
      ],
      [
        "identity.type",
        "2024-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-07-01",
        null,
      ],
      [
        "kind",
        "2026-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdministrativeCredentialsInput = z.object({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ),
});

const BareMetalMachineConfigurationDataInput = z.object({
  "bmcCredentials": AdministrativeCredentialsInput.describe(
    "The credentials of the baseboard management controller on this bare metal machine. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ),
  "bmcMacAddress": z.string().describe(
    "The MAC address of the BMC for this machine.",
  ),
  "bootMacAddress": z.string().describe(
    "The MAC address associated with the PXE NIC card.",
  ),
  "machineDetails": z.string().describe(
    "The free-form additional information about the machine, e.g. an asset tag.",
  ).nullish(),
  "machineName": z.string().describe(
    "The user-provided name for the bare metal machine created from this specification. If not provided, the machine name will be generated programmatically.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot the physical machine is in the rack based on the BOM configuration.",
  ),
  "serialNumber": z.string().describe(
    "The serial number of the machine. Hardware suppliers may use an alternate value. For example, service tag.",
  ),
});

const StorageApplianceConfigurationDataInput = z.object({
  "adminCredentials": AdministrativeCredentialsInput.describe(
    "The credentials of the administrative interface on this storage appliance. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ),
  "rackSlot": z.number().int().describe(
    "The slot that storage appliance is in the rack based on the BOM configuration.",
  ),
  "serialNumber": z.string().describe("The serial number of the appliance."),
  "storageApplianceName": z.string().describe(
    "The user-provided name for the storage appliance that will be created from this specification.",
  ).nullish(),
});

const RackDefinitionInput = z.object({
  "availabilityZone": z.string().describe(
    "The zone name used for this rack when created. Availability zones are used for workload placement.",
  ).nullish(),
  "bareMetalMachineConfigurationData": z.array(
    BareMetalMachineConfigurationDataInput,
  ).describe("The unordered list of bare metal machine configuration.")
    .nullish(),
  "networkRackId": z.string().describe(
    "The resource ID of the network rack that matches this rack definition.",
  ),
  "rackLocation": z.string().describe(
    "The free-form description of the rack's location.",
  ).nullish(),
  "rackSerialNumber": z.string().describe(
    "The unique identifier for the rack within Network Cloud cluster. An alternate unique alphanumeric value other than a serial number may be provided if desired.",
  ),
  "rackSkuId": z.string().describe(
    "The resource ID of the sku for the rack being added.",
  ),
  "storageApplianceConfigurationData": z.array(
    StorageApplianceConfigurationDataInput,
  ).describe("The list of storage appliance configuration data for this rack.")
    .nullish(),
});

const IdentitySelectorInput = z.object({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const AnalyticsOutputSettingsInput = z.object({
  "analyticsWorkspaceId": z.string().describe(
    "The resource ID of the analytics workspace that is to be used by the specified identity.",
  ).nullish(),
  "associatedIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this analytics workspace. The identity type must be either system assigned or user assigned.",
  ).nullish(),
});

const ServicePrincipalInformationInput = z.object({
  "applicationId": z.string().describe(
    "The application ID, also known as client ID, of the service principal.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the service principal.",
  ),
  "principalId": z.string().describe(
    "The principal ID, also known as the object ID, of the service principal.",
  ),
  "tenantId": z.string().describe(
    "The tenant ID, also known as the directory ID, of the tenant in which the service principal is created.",
  ),
});

const CommandOutputOverrideInput = z.object({
  "associatedIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this storage account container. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "commandOutputType": z.string().describe(
    "The type of command output for the override. Known values: BareMetalMachineRunCommand, BareMetalMachineRunDataExtracts, BareMetalMachineRunReadCommands, ClusterSupportAdministrativeActions, StorageRunReadCommands, BareMetalMachineRunDataExtractsRestricted.",
  ).nullish(),
  "containerUrl": z.string().describe(
    "The URL of the storage account container that is to be used by the specified identities.",
  ).nullish(),
});

const CommandOutputSettingsInput = z.object({
  "associatedIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this storage account container. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "containerUrl": z.string().describe(
    "The URL of the storage account container that is to be used by the specified identities.",
  ).nullish(),
  "overrides": z.array(CommandOutputOverrideInput).describe(
    "The list of optional overrides allowing for association of storage containers and identities to specific types of command output. If a type is not overridden, the default identity and storage container will be utilized.",
  ).nullish(),
});

const ValidationThresholdInput = z.object({
  "grouping": z.string().describe(
    "Selection of how the type evaluation is applied to the cluster calculation. Known values: PerCluster, PerRack.",
  ),
  "type": z.string().describe(
    "Selection of how the threshold should be evaluated. Known values: CountSuccess, PercentSuccess.",
  ),
  "value": z.number().int().describe("The numeric threshold value."),
});

const ManagedResourceGroupConfigurationInput = z.object({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated. Set at create; cannot change.",
  ).nullish(),
});

const RuntimeProtectionConfigurationInput = z.object({
  "definitionUpdateMode": z.string().describe(
    "The definition update mode for runtime protection. Known values: Automatic, None.",
  ).nullish(),
  "enforcementLevel": z.string().describe(
    "The mode of operation for runtime protection. Known values: Audit, Disabled, OnDemand, Passive, RealTime.",
  ).nullish(),
});

const ClusterSecretArchiveInput = z.object({
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault to archive the secrets of the cluster.",
  ),
  "useKeyVault": z.string().describe(
    "The indicator if the specified key vault should be used to archive the secrets of the cluster. Known values: True, False.",
  ).nullish(),
});

const SecretArchiveProviderConfigurationInput = z.looseObject({
  "provider": z.string().describe(
    "The provider of the secret archive. Known values: CyberArk, HashiCorpVault, OpenBao.",
  ),
});

const SecretArchiveSettingsInput = z.object({
  "associatedIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this vault URI. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "encryptionPublicKey": z.string().describe(
    "The public key used to encrypt secrets before they are written to the secret archive. Expected encoding is a PEM-encoded RSA public key with a minimum key size of 3072 bits. Additional key formats or sizes may be supported in future versions.",
  ).nullish(),
  "providerConfiguration": SecretArchiveProviderConfigurationInput.describe(
    "The configuration indicating the use of self-supplied secret archive software. Specification of a provider configuration indicates that the provided configuration will be used. Exclusion of any providerConfiguration indicates the use of Azure Key Vault. If providerConfiguration is included in a PATCH, the body must be a complete, valid configuration for the chosen provider, including all fields required for that provider; omit providerConfiguration from PATCH bodies that do not change it.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI of the secret archive endpoint. The URI must use the `https://` scheme.",
  ).nullish(),
});

const ClusterUpdateStrategyInput = z.object({
  "maxUnavailable": z.number().int().describe(
    "The maximum number of worker nodes that can be offline within the increment of update, e.g., rack-by-rack. Limited by the maximum number of machines in the increment. Defaults to the whole increment size.",
  ).nullish(),
  "strategyType": z.string().describe(
    "The strategy for updating the cluster. Known values: Rack, PauseAfterRack.",
  ),
  "thresholdType": z.string().describe(
    "Selection of how the threshold should be evaluated. Known values: CountSuccess, PercentSuccess.",
  ),
  "thresholdValue": z.number().int().describe("The numeric threshold value."),
  "waitTimeMinutes": z.number().int().describe(
    "The time to wait between the increments of update defined by the strategy.",
  ).nullish(),
});

const VulnerabilityScanningSettingsInput = z.object({
  "containerScan": z.string().describe(
    "The mode selection for container vulnerability scanning. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ClusterPropertiesInput = z.object({
  "aggregatorOrSingleRackDefinition": RackDefinitionInput.describe(
    "The rack definition that is intended to reflect only a single rack in a single rack cluster, or an aggregator rack in a multi-rack cluster.",
  ),
  "analyticsOutputSettings": AnalyticsOutputSettingsInput.describe(
    "The settings for the log analytics workspace used for output of logs from this cluster.",
  ).nullish(),
  "analyticsWorkspaceId": z.string().describe(
    "Field Deprecated. The resource ID of the Log Analytics Workspace that will be used for storing relevant logs. Set at create; cannot change.",
  ).nullish(),
  "clusterLocation": z.string().describe(
    "The customer-provided location information to identify where the cluster resides.",
  ).nullish(),
  "clusterServicePrincipal": ServicePrincipalInformationInput.describe(
    "Field Deprecated: Use managed identity to provide cluster privileges. The service principal to be used by the cluster during Arc Appliance installation.",
  ).nullish(),
  "clusterType": z.string().describe(
    "The type of rack configuration for the cluster. Known values: SingleRack, MultiRack.",
  ),
  "clusterVersion": z.string().describe(
    "The current runtime version of the cluster.",
  ),
  "commandOutputSettings": CommandOutputSettingsInput.describe(
    "The settings for commands run in this cluster, such as bare metal machine run read only commands and data extracts.",
  ).nullish(),
  "computeDeploymentThreshold": ValidationThresholdInput.describe(
    "The validation threshold indicating the allowable failures of compute machines during environment validation and deployment.",
  ).nullish(),
  "computeRackDefinitions": z.array(RackDefinitionInput).describe(
    "The list of rack definitions for the compute racks in a multi-rack cluster, or an empty list in a single-rack cluster.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "networkFabricId": z.string().describe(
    "The resource ID of the Network Fabric associated with the cluster. Set at create; cannot change.",
  ),
  "runtimeProtectionConfiguration": RuntimeProtectionConfigurationInput
    .describe("The settings for cluster runtime protection.").nullish(),
  "secretArchive": ClusterSecretArchiveInput.describe(
    "The configuration for use of a key vault to store secrets for later retrieval by the operator.",
  ).nullish(),
  "secretArchiveSettings": SecretArchiveSettingsInput.describe(
    "The settings for the secret archive used to hold credentials for the cluster.",
  ).nullish(),
  "updateStrategy": ClusterUpdateStrategyInput.describe(
    "The strategy for updating the cluster.",
  ).nullish(),
  "vulnerabilityScanningSettings": VulnerabilityScanningSettingsInput.describe(
    "The settings for how security vulnerability scanning is applied to the cluster.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AdministrativeCredentialsPatchInput = z.object({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ).nullish(),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ).nullish(),
});

const BareMetalMachineConfigurationDataPatchInput = z.object({
  "bmcCredentials": AdministrativeCredentialsPatchInput.describe(
    "The credentials of the baseboard management controller on this bare metal machine. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ).nullish(),
  "bmcMacAddress": z.string().describe(
    "The MAC address of the BMC for this machine.",
  ).nullish(),
  "bootMacAddress": z.string().describe(
    "The MAC address associated with the PXE NIC card.",
  ).nullish(),
  "machineDetails": z.string().describe(
    "The free-form additional information about the machine, e.g. an asset tag.",
  ).nullish(),
  "machineName": z.string().describe(
    "The user-provided name for the bare metal machine created from this specification. If not provided, the machine name will be generated programmatically.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot the physical machine is in the rack based on the BOM configuration.",
  ).nullish(),
  "serialNumber": z.string().describe(
    "The serial number of the machine. Hardware suppliers may use an alternate value. For example, service tag.",
  ).nullish(),
});

const StorageApplianceConfigurationDataPatchInput = z.object({
  "adminCredentials": AdministrativeCredentialsPatchInput.describe(
    "The credentials of the administrative interface on this storage appliance. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot that storage appliance is in the rack based on the BOM configuration.",
  ).nullish(),
  "serialNumber": z.string().describe("The serial number of the appliance.")
    .nullish(),
  "storageApplianceName": z.string().describe(
    "The user-provided name for the storage appliance that will be created from this specification.",
  ).nullish(),
});

const RackDefinitionPatchInput = z.object({
  "availabilityZone": z.string().describe(
    "The zone name used for this rack when created. Availability zones are used for workload placement.",
  ).nullish(),
  "bareMetalMachineConfigurationData": z.array(
    BareMetalMachineConfigurationDataPatchInput,
  ).describe("The unordered list of bare metal machine configuration.")
    .nullish(),
  "networkRackId": z.string().describe(
    "The resource ID of the network rack that matches this rack definition.",
  ).nullish(),
  "rackLocation": z.string().describe(
    "The free-form description of the rack's location.",
  ).nullish(),
  "rackSerialNumber": z.string().describe(
    "The unique identifier for the rack within Network Cloud cluster. An alternate unique alphanumeric value other than a serial number may be provided if desired.",
  ).nullish(),
  "rackSkuId": z.string().describe(
    "The resource ID of the sku for the rack being added.",
  ).nullish(),
  "storageApplianceConfigurationData": z.array(
    StorageApplianceConfigurationDataPatchInput,
  ).describe("The list of storage appliance configuration data for this rack.")
    .nullish(),
});

const AdministrativeCredentialsCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "username": z.string().nullish(),
});

const BareMetalMachineConfigurationDataCreate: z.ZodType = z.object({
  "bmcCredentials": AdministrativeCredentialsCreate.nullish(),
  "bmcMacAddress": z.string().nullish(),
  "bootMacAddress": z.string().nullish(),
  "machineDetails": z.string().nullish(),
  "machineName": z.string().nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
});

const StorageApplianceConfigurationDataCreate: z.ZodType = z.object({
  "adminCredentials": AdministrativeCredentialsCreate.nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
  "storageApplianceName": z.string().nullish(),
});

const RackDefinitionCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "bareMetalMachineConfigurationData": z.array(
    BareMetalMachineConfigurationDataCreate,
  ).nullish(),
  "networkRackId": z.string().nullish(),
  "rackLocation": z.string().nullish(),
  "rackSerialNumber": z.string().nullish(),
  "rackSkuId": z.string().nullish(),
  "storageApplianceConfigurationData": z.array(
    StorageApplianceConfigurationDataCreate,
  ).nullish(),
});

const IdentitySelectorCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const AnalyticsOutputSettingsCreate: z.ZodType = z.object({
  "analyticsWorkspaceId": z.string().nullish(),
  "associatedIdentity": IdentitySelectorCreate.nullish(),
});

const ServicePrincipalInformationCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "password": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const CommandOutputOverrideCreate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorCreate.nullish(),
  "commandOutputType": z.string().nullish(),
  "containerUrl": z.string().nullish(),
});

const CommandOutputSettingsCreate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorCreate.nullish(),
  "containerUrl": z.string().nullish(),
  "overrides": z.array(CommandOutputOverrideCreate).nullish(),
});

const ValidationThresholdCreate: z.ZodType = z.object({
  "grouping": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.number().int().nullish(),
});

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "name": z.string().nullish(),
});

const RuntimeProtectionConfigurationCreate: z.ZodType = z.object({
  "definitionUpdateMode": z.string().nullish(),
  "enforcementLevel": z.string().nullish(),
});

const ClusterSecretArchiveCreate: z.ZodType = z.object({
  "keyVaultId": z.string().nullish(),
  "useKeyVault": z.string().nullish(),
});

const CyberArkSecretArchiveProviderConfigurationCreate: z.ZodType = z.object({
  "provider": z.literal("CyberArk"),
  "applicationId": z.string().nullish(),
  "safeName": z.string().nullish(),
  "folderName": z.string().nullish(),
  "objectNameTemplate": z.string().nullish(),
});

const HashiCorpVaultSecretArchiveProviderConfigurationCreate: z.ZodType = z
  .object({
    "provider": z.literal("HashiCorpVault"),
    "mountPath": z.string().nullish(),
    "keyValueVersion": z.string().nullish(),
    "namespace": z.string().nullish(),
    "pathTemplate": z.string().nullish(),
    "authenticationMethod": z.string().nullish(),
    "applicationRoleId": z.string().nullish(),
    "authenticationMountPath": z.string().nullish(),
  });

const OpenBaoSecretArchiveProviderConfigurationCreate: z.ZodType = z.object({
  "provider": z.literal("OpenBao"),
  "mountPath": z.string().nullish(),
  "keyValueVersion": z.string().nullish(),
  "namespace": z.string().nullish(),
  "pathTemplate": z.string().nullish(),
  "authenticationMethod": z.string().nullish(),
  "applicationRoleId": z.string().nullish(),
  "authenticationMountPath": z.string().nullish(),
});

const SecretArchiveProviderConfigurationCreate: z.ZodType = z.union([
  CyberArkSecretArchiveProviderConfigurationCreate,
  HashiCorpVaultSecretArchiveProviderConfigurationCreate,
  OpenBaoSecretArchiveProviderConfigurationCreate,
  z.object({
    "provider": z.string().nullish(),
  }),
]);

const SecretArchiveSettingsCreate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorCreate.nullish(),
  "encryptionPublicKey": z.string().nullish(),
  "providerConfiguration": SecretArchiveProviderConfigurationCreate.nullish(),
  "vaultUri": z.string().nullish(),
});

const ClusterUpdateStrategyCreate: z.ZodType = z.object({
  "maxUnavailable": z.number().int().nullish(),
  "strategyType": z.string().nullish(),
  "thresholdType": z.string().nullish(),
  "thresholdValue": z.number().int().nullish(),
  "waitTimeMinutes": z.number().int().nullish(),
});

const VulnerabilityScanningSettingsCreate: z.ZodType = z.object({
  "containerScan": z.string().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "aggregatorOrSingleRackDefinition": RackDefinitionCreate.nullish(),
  "analyticsOutputSettings": AnalyticsOutputSettingsCreate.nullish(),
  "analyticsWorkspaceId": z.string().nullish(),
  "clusterLocation": z.string().nullish(),
  "clusterServicePrincipal": ServicePrincipalInformationCreate.nullish(),
  "clusterType": z.string().nullish(),
  "clusterVersion": z.string().nullish(),
  "commandOutputSettings": CommandOutputSettingsCreate.nullish(),
  "computeDeploymentThreshold": ValidationThresholdCreate.nullish(),
  "computeRackDefinitions": z.array(RackDefinitionCreate).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "networkFabricId": z.string().nullish(),
  "runtimeProtectionConfiguration": RuntimeProtectionConfigurationCreate
    .nullish(),
  "secretArchive": ClusterSecretArchiveCreate.nullish(),
  "secretArchiveSettings": SecretArchiveSettingsCreate.nullish(),
  "updateStrategy": ClusterUpdateStrategyCreate.nullish(),
  "vulnerabilityScanningSettings": VulnerabilityScanningSettingsCreate
    .nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const AdministrativeCredentialsPatchUpdate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "username": z.string().nullish(),
});

const BareMetalMachineConfigurationDataPatchUpdate: z.ZodType = z.object({
  "bmcCredentials": AdministrativeCredentialsPatchUpdate.nullish(),
  "bmcMacAddress": z.string().nullish(),
  "bootMacAddress": z.string().nullish(),
  "machineDetails": z.string().nullish(),
  "machineName": z.string().nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
});

const StorageApplianceConfigurationDataPatchUpdate: z.ZodType = z.object({
  "adminCredentials": AdministrativeCredentialsPatchUpdate.nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
  "storageApplianceName": z.string().nullish(),
});

const RackDefinitionPatchUpdate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "bareMetalMachineConfigurationData": z.array(
    BareMetalMachineConfigurationDataPatchUpdate,
  ).nullish(),
  "networkRackId": z.string().nullish(),
  "rackLocation": z.string().nullish(),
  "rackSerialNumber": z.string().nullish(),
  "rackSkuId": z.string().nullish(),
  "storageApplianceConfigurationData": z.array(
    StorageApplianceConfigurationDataPatchUpdate,
  ).nullish(),
});

const IdentitySelectorUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const AnalyticsOutputSettingsUpdate: z.ZodType = z.object({
  "analyticsWorkspaceId": z.string().nullish(),
  "associatedIdentity": IdentitySelectorUpdate.nullish(),
});

const ServicePrincipalInformationPatchUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "password": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const CommandOutputOverrideUpdate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorUpdate.nullish(),
  "commandOutputType": z.string().nullish(),
  "containerUrl": z.string().nullish(),
});

const CommandOutputSettingsUpdate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorUpdate.nullish(),
  "containerUrl": z.string().nullish(),
  "overrides": z.array(CommandOutputOverrideUpdate).nullish(),
});

const ValidationThresholdPatchUpdate: z.ZodType = z.object({
  "grouping": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.number().int().nullish(),
});

const RuntimeProtectionConfigurationPatchUpdate: z.ZodType = z.object({
  "definitionUpdateMode": z.string().nullish(),
  "enforcementLevel": z.string().nullish(),
});

const ClusterSecretArchivePatchUpdate: z.ZodType = z.object({
  "keyVaultId": z.string().nullish(),
  "useKeyVault": z.string().nullish(),
});

const CyberArkSecretArchiveProviderConfigurationUpdate: z.ZodType = z.object({
  "provider": z.literal("CyberArk"),
  "applicationId": z.string().nullish(),
  "safeName": z.string().nullish(),
  "folderName": z.string().nullish(),
  "objectNameTemplate": z.string().nullish(),
});

const HashiCorpVaultSecretArchiveProviderConfigurationUpdate: z.ZodType = z
  .object({
    "provider": z.literal("HashiCorpVault"),
    "mountPath": z.string().nullish(),
    "keyValueVersion": z.string().nullish(),
    "namespace": z.string().nullish(),
    "pathTemplate": z.string().nullish(),
    "authenticationMethod": z.string().nullish(),
    "applicationRoleId": z.string().nullish(),
    "authenticationMountPath": z.string().nullish(),
  });

const OpenBaoSecretArchiveProviderConfigurationUpdate: z.ZodType = z.object({
  "provider": z.literal("OpenBao"),
  "mountPath": z.string().nullish(),
  "keyValueVersion": z.string().nullish(),
  "namespace": z.string().nullish(),
  "pathTemplate": z.string().nullish(),
  "authenticationMethod": z.string().nullish(),
  "applicationRoleId": z.string().nullish(),
  "authenticationMountPath": z.string().nullish(),
});

const SecretArchiveProviderConfigurationUpdate: z.ZodType = z.union([
  CyberArkSecretArchiveProviderConfigurationUpdate,
  HashiCorpVaultSecretArchiveProviderConfigurationUpdate,
  OpenBaoSecretArchiveProviderConfigurationUpdate,
  z.object({
    "provider": z.string().nullish(),
  }),
]);

const SecretArchiveSettingsUpdate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorUpdate.nullish(),
  "encryptionPublicKey": z.string().nullish(),
  "providerConfiguration": SecretArchiveProviderConfigurationUpdate.nullish(),
  "vaultUri": z.string().nullish(),
});

const ClusterUpdateStrategyPatchUpdate: z.ZodType = z.object({
  "maxUnavailable": z.number().int().nullish(),
  "strategyType": z.string().nullish(),
  "thresholdType": z.string().nullish(),
  "thresholdValue": z.number().int().nullish(),
  "waitTimeMinutes": z.number().int().nullish(),
});

const VulnerabilityScanningSettingsPatchUpdate: z.ZodType = z.object({
  "containerScan": z.string().nullish(),
});

const ClusterPatchPropertiesUpdate: z.ZodType = z.object({
  "aggregatorOrSingleRackDefinition": RackDefinitionPatchUpdate.nullish(),
  "analyticsOutputSettings": AnalyticsOutputSettingsUpdate.nullish(),
  "clusterLocation": z.string().nullish(),
  "clusterServicePrincipal": ServicePrincipalInformationPatchUpdate.nullish(),
  "commandOutputSettings": CommandOutputSettingsUpdate.nullish(),
  "computeDeploymentThreshold": ValidationThresholdPatchUpdate.nullish(),
  "computeRackDefinitions": z.array(RackDefinitionPatchUpdate).nullish(),
  "runtimeProtectionConfiguration": RuntimeProtectionConfigurationPatchUpdate
    .nullish(),
  "secretArchive": ClusterSecretArchivePatchUpdate.nullish(),
  "secretArchiveSettings": SecretArchiveSettingsUpdate.nullish(),
  "updateStrategy": ClusterUpdateStrategyPatchUpdate.nullish(),
  "vulnerabilityScanningSettings": VulnerabilityScanningSettingsPatchUpdate
    .nullish(),
});

const FilterDevicesInput = z.object({
  "bareMetalMachineNames": z.array(z.string()).describe(
    "The list of bare metal machine names to include in the inspection.",
  ).nullish(),
  "rackNames": z.array(z.string()).describe(
    "The list of rack names to include in the inspection.",
  ).nullish(),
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

const AdministrativeCredentials = z.looseObject({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ).nullish(),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ).nullish(),
});

const BareMetalMachineConfigurationData = z.looseObject({
  "bmcConnectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string for the baseboard management controller including IP address and protocol.",
  ).nullish(),
  "bmcCredentials": AdministrativeCredentials.describe(
    "The credentials of the baseboard management controller on this bare metal machine. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ).nullish(),
  "bmcMacAddress": z.string().describe(
    "The MAC address of the BMC for this machine.",
  ).nullish(),
  "bootMacAddress": z.string().describe(
    "The MAC address associated with the PXE NIC card.",
  ).nullish(),
  "machineDetails": z.string().describe(
    "The free-form additional information about the machine, e.g. an asset tag.",
  ).nullish(),
  "machineName": z.string().describe(
    "The user-provided name for the bare metal machine created from this specification. If not provided, the machine name will be generated programmatically.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot the physical machine is in the rack based on the BOM configuration.",
  ).nullish(),
  "serialNumber": z.string().describe(
    "The serial number of the machine. Hardware suppliers may use an alternate value. For example, service tag.",
  ).nullish(),
});

const StorageApplianceConfigurationData = z.looseObject({
  "adminCredentials": AdministrativeCredentials.describe(
    "The credentials of the administrative interface on this storage appliance. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot that storage appliance is in the rack based on the BOM configuration.",
  ).nullish(),
  "serialNumber": z.string().describe("The serial number of the appliance.")
    .nullish(),
  "storageApplianceName": z.string().describe(
    "The user-provided name for the storage appliance that will be created from this specification.",
  ).nullish(),
});

const RackDefinition = z.looseObject({
  "availabilityZone": z.string().describe(
    "The zone name used for this rack when created. Availability zones are used for workload placement.",
  ).nullish(),
  "bareMetalMachineConfigurationData": z.array(
    BareMetalMachineConfigurationData,
  ).describe("The unordered list of bare metal machine configuration.")
    .nullish(),
  "networkRackId": z.string().describe(
    "The resource ID of the network rack that matches this rack definition.",
  ).nullish(),
  "rackLocation": z.string().describe(
    "The free-form description of the rack's location.",
  ).nullish(),
  "rackSerialNumber": z.string().describe(
    "The unique identifier for the rack within Network Cloud cluster. An alternate unique alphanumeric value other than a serial number may be provided if desired.",
  ).nullish(),
  "rackSkuId": z.string().describe(
    "The resource ID of the sku for the rack being added.",
  ).nullish(),
  "storageApplianceConfigurationData": z.array(
    StorageApplianceConfigurationData,
  ).describe("The list of storage appliance configuration data for this rack.")
    .nullish(),
});

const IdentitySelector = z.looseObject({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const AnalyticsOutputSettings = z.looseObject({
  "analyticsWorkspaceId": z.string().describe(
    "The resource ID of the analytics workspace that is to be used by the specified identity.",
  ).nullish(),
  "associatedIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this analytics workspace. The identity type must be either system assigned or user assigned.",
  ).nullish(),
});

const ServicePrincipalInformation = z.looseObject({
  "applicationId": z.string().describe(
    "The application ID, also known as client ID, of the service principal.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the service principal.",
  ).nullish(),
  "principalId": z.string().describe(
    "The principal ID, also known as the object ID, of the service principal.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID, also known as the directory ID, of the tenant in which the service principal is created.",
  ).nullish(),
});

const CommandOutputOverride = z.looseObject({
  "associatedIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this storage account container. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "commandOutputType": z.string().describe(
    "The type of command output for the override.",
  ).nullish(),
  "containerUrl": z.string().describe(
    "The URL of the storage account container that is to be used by the specified identities.",
  ).nullish(),
});

const CommandOutputSettings = z.looseObject({
  "associatedIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this storage account container. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "containerUrl": z.string().describe(
    "The URL of the storage account container that is to be used by the specified identities.",
  ).nullish(),
  "overrides": z.array(CommandOutputOverride).describe(
    "The list of optional overrides allowing for association of storage containers and identities to specific types of command output. If a type is not overridden, the default identity and storage container will be utilized.",
  ).nullish(),
});

const ValidationThreshold = z.looseObject({
  "grouping": z.string().describe(
    "Selection of how the type evaluation is applied to the cluster calculation.",
  ).nullish(),
  "type": z.string().describe(
    "Selection of how the threshold should be evaluated.",
  ).nullish(),
  "value": z.number().int().describe("The numeric threshold value.").nullish(),
});

const ManagedResourceGroupConfiguration = z.looseObject({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated.",
  ).nullish(),
});

const RuntimeProtectionConfiguration = z.looseObject({
  "definitionUpdateMode": z.string().describe(
    "The definition update mode for runtime protection.",
  ).nullish(),
  "enforcementLevel": z.string().describe(
    "The mode of operation for runtime protection.",
  ).nullish(),
});

const ClusterSecretArchive = z.looseObject({
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault to archive the secrets of the cluster.",
  ).nullish(),
  "useKeyVault": z.string().describe(
    "The indicator if the specified key vault should be used to archive the secrets of the cluster.",
  ).nullish(),
});

const SecretArchiveProviderConfiguration = z.looseObject({
  "provider": z.string().describe("The provider of the secret archive.")
    .nullish(),
});

const SecretArchiveSettings = z.looseObject({
  "associatedIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this vault URI. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "encryptionPublicKey": z.string().describe(
    "The public key used to encrypt secrets before they are written to the secret archive. Expected encoding is a PEM-encoded RSA public key with a minimum key size of 3072 bits. Additional key formats or sizes may be supported in future versions.",
  ).nullish(),
  "providerConfiguration": SecretArchiveProviderConfiguration.describe(
    "The configuration indicating the use of self-supplied secret archive software. Specification of a provider configuration indicates that the provided configuration will be used. Exclusion of any providerConfiguration indicates the use of Azure Key Vault. If providerConfiguration is included in a PATCH, the body must be a complete, valid configuration for the chosen provider, including all fields required for that provider; omit providerConfiguration from PATCH bodies that do not change it.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI of the secret archive endpoint. The URI must use the `https://` scheme.",
  ).nullish(),
});

const ClusterUpdateStrategy = z.looseObject({
  "maxUnavailable": z.number().int().describe(
    "The maximum number of worker nodes that can be offline within the increment of update, e.g., rack-by-rack. Limited by the maximum number of machines in the increment. Defaults to the whole increment size.",
  ).nullish(),
  "strategyType": z.string().describe("The strategy for updating the cluster.")
    .nullish(),
  "thresholdType": z.string().describe(
    "Selection of how the threshold should be evaluated.",
  ).nullish(),
  "thresholdValue": z.number().int().describe("The numeric threshold value.")
    .nullish(),
  "waitTimeMinutes": z.number().int().describe(
    "The time to wait between the increments of update defined by the strategy.",
  ).nullish(),
});

const VulnerabilityScanningSettings = z.looseObject({
  "containerScan": z.string().describe(
    "The mode selection for container vulnerability scanning.",
  ).nullish(),
});

const StepState = z.looseObject({
  "endTime": z.string().describe(
    "The timestamp for when processing of the step reached its terminal state, in ISO 8601 format.",
  ).nullish(),
  "message": z.string().describe(
    "The message providing additional context for the status value. May be empty, or contain diagnostic information in the case of a failure.",
  ).nullish(),
  "startTime": z.string().describe(
    "The timestamp for when processing of the step began, in ISO 8601 format.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the step. A value of Completed or Failed indicates a terminal state for the step.",
  ).nullish(),
  "stepName": z.string().describe("The name for the step.").nullish(),
});

const ActionState = z.looseObject({
  "actionType": z.string().describe(
    "The representation of the action for which this is a status. Matches ARM resource action format when the action is an ARM-based action.",
  ).nullish(),
  "correlationId": z.string().describe(
    "The correlation ID for the original action request. Omitted if there is no related correlation ID.",
  ).nullish(),
  "endTime": z.string().describe(
    "The timestamp of when the action reached its final, terminal state. Uses ISO 8601 format.",
  ).nullish(),
  "message": z.string().describe(
    "The description providing additional context for the status value. May be empty or contain guidance in the case of a failure.",
  ).nullish(),
  "startTime": z.string().describe(
    "The timestamp of when the action began, in ISO 8601 format.",
  ).nullish(),
  "status": z.string().describe("The status of the action.").nullish(),
  "stepStates": z.array(StepState).describe(
    "The ordered list of the individual steps which make up the action.",
  ).nullish(),
});

const ClusterAvailableUpgradeVersion = z.looseObject({
  "controlImpact": z.string().describe(
    "The indicator of whether the control plane will be impacted during the upgrade.",
  ).nullish(),
  "expectedDuration": z.string().describe(
    "The expected duration needed for this upgrade.",
  ).nullish(),
  "impactDescription": z.string().describe(
    "The impact description including the specific details and release notes.",
  ).nullish(),
  "supportExpiryDate": z.string().describe(
    "The last date the version of the platform is supported.",
  ).nullish(),
  "targetClusterVersion": z.string().describe(
    "The target version this cluster will be upgraded to.",
  ).nullish(),
  "workloadImpact": z.string().describe(
    "The indicator of whether the workload will be impacted during the upgrade.",
  ).nullish(),
});

const ClusterCapacity = z.looseObject({
  "availableApplianceStorageGb": z.number().int().describe(
    "The remaining appliance-based storage in GB available for workload use. Measured in gibibytes.",
  ).nullish(),
  "availableCoreCount": z.number().int().describe(
    "The remaining number of cores that are available in this cluster for workload use.",
  ).nullish(),
  "availableHostStorageGb": z.number().int().describe(
    "The remaining machine or host-based storage in GB available for workload use. Measured in gibibytes.",
  ).nullish(),
  "availableMemoryGb": z.number().int().describe(
    "The remaining memory in GB that are available in this cluster for workload use. Measured in gibibytes.",
  ).nullish(),
  "totalApplianceStorageGb": z.number().int().describe(
    "The total appliance-based storage in GB supported by this cluster for workload use. Measured in gibibytes.",
  ).nullish(),
  "totalCoreCount": z.number().int().describe(
    "The total number of cores that are supported by this cluster for workload use.",
  ).nullish(),
  "totalHostStorageGb": z.number().int().describe(
    "The total machine or host-based storage in GB supported by this cluster for workload use. Measured in gibibytes.",
  ).nullish(),
  "totalMemoryGb": z.number().int().describe(
    "The total memory supported by this cluster for workload use. Measured in gibibytes.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const CertificateInfo = z.looseObject({
  "hash": z.string().describe("The hash value of the X.509 Certificate.")
    .nullish(),
  "value": z.string().describe("The textual value of the X.509 Certificate.")
    .nullish(),
});

const ClusterProperties = z.looseObject({
  "aggregatorOrSingleRackDefinition": RackDefinition.describe(
    "The rack definition that is intended to reflect only a single rack in a single rack cluster, or an aggregator rack in a multi-rack cluster.",
  ).nullish(),
  "analyticsOutputSettings": AnalyticsOutputSettings.describe(
    "The settings for the log analytics workspace used for output of logs from this cluster.",
  ).nullish(),
  "analyticsWorkspaceId": z.string().describe(
    "Field Deprecated. The resource ID of the Log Analytics Workspace that will be used for storing relevant logs.",
  ).nullish(),
  "clusterLocation": z.string().describe(
    "The customer-provided location information to identify where the cluster resides.",
  ).nullish(),
  "clusterServicePrincipal": ServicePrincipalInformation.describe(
    "Field Deprecated: Use managed identity to provide cluster privileges. The service principal to be used by the cluster during Arc Appliance installation.",
  ).nullish(),
  "clusterType": z.string().describe(
    "The type of rack configuration for the cluster.",
  ).nullish(),
  "clusterVersion": z.string().describe(
    "The current runtime version of the cluster.",
  ).nullish(),
  "commandOutputSettings": CommandOutputSettings.describe(
    "The settings for commands run in this cluster, such as bare metal machine run read only commands and data extracts.",
  ).nullish(),
  "computeDeploymentThreshold": ValidationThreshold.describe(
    "The validation threshold indicating the allowable failures of compute machines during environment validation and deployment.",
  ).nullish(),
  "computeRackDefinitions": z.array(RackDefinition).describe(
    "The list of rack definitions for the compute racks in a multi-rack cluster, or an empty list in a single-rack cluster.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "networkFabricId": z.string().describe(
    "The resource ID of the Network Fabric associated with the cluster.",
  ).nullish(),
  "runtimeProtectionConfiguration": RuntimeProtectionConfiguration.describe(
    "The settings for cluster runtime protection.",
  ).nullish(),
  "secretArchive": ClusterSecretArchive.describe(
    "The configuration for use of a key vault to store secrets for later retrieval by the operator.",
  ).nullish(),
  "secretArchiveSettings": SecretArchiveSettings.describe(
    "The settings for the secret archive used to hold credentials for the cluster.",
  ).nullish(),
  "updateStrategy": ClusterUpdateStrategy.describe(
    "The strategy for updating the cluster.",
  ).nullish(),
  "vulnerabilityScanningSettings": VulnerabilityScanningSettings.describe(
    "The settings for how security vulnerability scanning is applied to the cluster.",
  ).nullish(),
  "actionStates": z.array(ActionState).describe(
    "The current state of any in progress or completed actions. The most recent known instance of each action type is shown.",
  ).nullish(),
  "availableUpgradeVersions": z.array(ClusterAvailableUpgradeVersion).describe(
    "The list of cluster runtime version upgrades available for this cluster.",
  ).nullish(),
  "clusterCapacity": ClusterCapacity.describe(
    "The capacity supported by this cluster.",
  ).nullish(),
  "clusterConnectionStatus": z.string().describe(
    "The latest heartbeat status between the cluster manager and the cluster.",
  ).nullish(),
  "clusterExtendedLocation": ExtendedLocation.describe(
    "The extended location (custom location) that represents the cluster's control plane location. This extended location is used to route the requests of child objects of the cluster that are handled by the platform operator.",
  ).nullish(),
  "clusterManagerConnectionStatus": z.string().describe(
    "The latest connectivity status between cluster manager and the cluster.",
  ).nullish(),
  "clusterManagerId": z.string().describe(
    "The resource ID of the cluster manager that manages this cluster. This is set by the Cluster Manager when the cluster is created.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The current detailed status of the cluster.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the detailed status.",
  ).nullish(),
  "edgeManagementServiceCaCertificate": CertificateInfo.describe(
    "The CA certificate of the edge management service.",
  ).nullish(),
  "hybridAksExtendedLocation": ExtendedLocation.describe(
    "Field Deprecated. This field will not be populated in an upcoming version. The extended location (custom location) that represents the Hybrid AKS control plane location. This extended location is used when creating provisioned clusters (Hybrid AKS clusters).",
  ).nullish(),
  "lastSuccessfulVersionUpdateTime": z.string().describe(
    "The date and time of the end of the last successful version update for the cluster.",
  ).nullish(),
  "managedCredentials": z.array(z.string()).describe(
    "The list of credentials that are managed for the cluster and can be rotated on-demand.",
  ).nullish(),
  "manualActionCount": z.number().int().describe(
    "The count of Manual Action Taken (MAT) events that have not been validated.",
  ).nullish(),
  "supportExpiryDate": z.string().describe(
    "The support end date of the runtime version of the cluster.",
  ).nullish(),
  "workloadResourceIds": z.array(z.string()).describe(
    "The list of workload resource IDs that are hosted within this cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster.").nullish(),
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
  "properties": ClusterProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The type (kind) of the cluster. When specified, the value must exactly match the kind configured on the cluster manager that manages the cluster. If omitted, the service will default the value to the kind value of the cluster manager.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ClusterPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
  "name": z.string().describe(
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "aggregatorOrSingleRackDefinition": z.object({
      "availabilityZone": z.string().describe(
        "The zone name used for this rack when created. Availability zones are used for workload placement.",
      ).nullish(),
      "bareMetalMachineConfigurationData": z.union([
        z.array(BareMetalMachineConfigurationDataInput),
        z.array(BareMetalMachineConfigurationDataPatchInput),
      ]).describe("The unordered list of bare metal machine configuration.")
        .nullish(),
      "networkRackId": z.string().describe(
        "The resource ID of the network rack that matches this rack definition.",
      ).nullish(),
      "rackLocation": z.string().describe(
        "The free-form description of the rack's location.",
      ).nullish(),
      "rackSerialNumber": z.string().describe(
        "The unique identifier for the rack within Network Cloud cluster. An alternate unique alphanumeric value other than a serial number may be provided if desired.",
      ).nullish(),
      "rackSkuId": z.string().describe(
        "The resource ID of the sku for the rack being added.",
      ).nullish(),
      "storageApplianceConfigurationData": z.union([
        z.array(StorageApplianceConfigurationDataInput),
        z.array(StorageApplianceConfigurationDataPatchInput),
      ]).describe(
        "The list of storage appliance configuration data for this rack.",
      ).nullish(),
    }).describe(
      "The rack definition that is intended to reflect only a single rack in a single rack cluster, or an aggregator rack in a multi-rack cluster.",
    ).nullish(),
    "analyticsOutputSettings": AnalyticsOutputSettingsInput.describe(
      "The settings for the log analytics workspace used for output of logs from this cluster.",
    ).nullish(),
    "analyticsWorkspaceId": z.string().describe(
      "Field Deprecated. The resource ID of the Log Analytics Workspace that will be used for storing relevant logs. Set at create; cannot change.",
    ).nullish(),
    "clusterLocation": z.string().describe(
      "The customer-provided location information to identify where the cluster resides.",
    ).nullish(),
    "clusterServicePrincipal": z.object({
      "applicationId": z.string().describe(
        "The application ID, also known as client ID, of the service principal.",
      ).nullish(),
      "password": z.string().meta({ sensitive: true }).describe(
        "The password of the service principal.",
      ).nullish(),
      "principalId": z.string().describe(
        "The principal ID, also known as the object ID, of the service principal.",
      ).nullish(),
      "tenantId": z.string().describe(
        "The tenant ID, also known as the directory ID, of the tenant in which the service principal is created.",
      ).nullish(),
    }).describe(
      "Field Deprecated: Use managed identity to provide cluster privileges. The service principal to be used by the cluster during Arc Appliance installation.",
    ).nullish(),
    "clusterType": z.string().describe(
      "The type of rack configuration for the cluster. Known values: SingleRack, MultiRack.",
    ).nullish(),
    "clusterVersion": z.string().describe(
      "The current runtime version of the cluster.",
    ).nullish(),
    "commandOutputSettings": CommandOutputSettingsInput.describe(
      "The settings for commands run in this cluster, such as bare metal machine run read only commands and data extracts.",
    ).nullish(),
    "computeDeploymentThreshold": z.object({
      "grouping": z.string().describe(
        "Selection of how the type evaluation is applied to the cluster calculation. Known values: PerCluster, PerRack.",
      ).nullish(),
      "type": z.string().describe(
        "Selection of how the threshold should be evaluated. Known values: CountSuccess, PercentSuccess.",
      ).nullish(),
      "value": z.number().int().describe("The numeric threshold value.")
        .nullish(),
    }).describe(
      "The validation threshold indicating the allowable failures of compute machines during environment validation and deployment.",
    ).nullish(),
    "computeRackDefinitions": z.union([
      z.array(RackDefinitionInput),
      z.array(RackDefinitionPatchInput),
    ]).describe(
      "The list of rack definitions for the compute racks in a multi-rack cluster, or an empty list in a single-rack cluster.",
    ).nullish(),
    "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
      .describe(
        "The configuration of the managed resource group associated with the resource.",
      ).nullish(),
    "networkFabricId": z.string().describe(
      "The resource ID of the Network Fabric associated with the cluster. Set at create; cannot change.",
    ).nullish(),
    "runtimeProtectionConfiguration": z.object({
      "definitionUpdateMode": z.string().describe(
        "The definition update mode for runtime protection. Known values: Automatic, None.",
      ).nullish(),
      "enforcementLevel": z.string().describe(
        "The mode of operation for runtime protection. Known values: Audit, Disabled, OnDemand, Passive, RealTime.",
      ).nullish(),
    }).describe("The settings for cluster runtime protection.").nullish(),
    "secretArchive": z.object({
      "keyVaultId": z.string().describe(
        "The resource ID of the key vault to archive the secrets of the cluster.",
      ).nullish(),
      "useKeyVault": z.string().describe(
        "The indicator if the specified key vault should be used to archive the secrets of the cluster. Known values: True, False.",
      ).nullish(),
    }).describe(
      "The configuration for use of a key vault to store secrets for later retrieval by the operator.",
    ).nullish(),
    "secretArchiveSettings": SecretArchiveSettingsInput.describe(
      "The settings for the secret archive used to hold credentials for the cluster.",
    ).nullish(),
    "updateStrategy": z.object({
      "maxUnavailable": z.number().int().describe(
        "The maximum number of worker nodes that can be offline within the increment of update, e.g., rack-by-rack. Limited by the maximum number of machines in the increment. Defaults to the whole increment size.",
      ).nullish(),
      "strategyType": z.string().describe(
        "The strategy for updating the cluster. Known values: Rack, PauseAfterRack.",
      ).nullish(),
      "thresholdType": z.string().describe(
        "Selection of how the threshold should be evaluated. Known values: CountSuccess, PercentSuccess.",
      ).nullish(),
      "thresholdValue": z.number().int().describe(
        "The numeric threshold value.",
      ).nullish(),
      "waitTimeMinutes": z.number().int().describe(
        "The time to wait between the increments of update defined by the strategy.",
      ).nullish(),
    }).describe("The strategy for updating the cluster.").nullish(),
    "vulnerabilityScanningSettings": z.object({
      "containerScan": z.string().describe(
        "The mode selection for container vulnerability scanning. Known values: Disabled, Enabled.",
      ).nullish(),
    }).describe(
      "The settings for how security vulnerability scanning is applied to the cluster.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The type (kind) of the cluster. When specified, the value must exactly match the kind configured on the cluster manager that manages the cluster. If omitted, the service will default the value to the kind value of the cluster manager. Known values: Nexus, AzureLocal. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/clusters. Registered at `@swamp/azure/networkcloud/cluster`. */
export const model = {
  type: "@swamp/azure/networkcloud/cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.NetworkCloud/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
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
      description: "Get properties of the provided cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch the properties of the provided cluster, or update the tags associated with the cluster. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the provided cluster.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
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
    "continueUpdateVersion": {
      description:
        "Trigger the continuation of an update for a cluster with a matching update strategy that has paused after completing a segment of the update.",
      arguments: z.object({
        "machineGroupTargetingMode": z.string().describe(
          "The mode by which the cluster will target the next grouping of servers to continue the update. Known values: AlphaByRack.",
        ).nullish(),
        "safeguardMode": z.string().describe(
          "Specifies how safeguards are applied during the continue update version operation. Use All to run all pre‑operation validation checks. Use None to bypass safeguards. If not specified, the default is All. Known values: All, None.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["continueUpdateVersion"],
          "continueUpdateVersion",
          args,
          true,
        ),
    },
    "deploy": {
      description:
        "Deploy the cluster using the rack configuration provided during creation.",
      arguments: z.object({
        "skipValidationsForMachines": z.array(z.string()).describe(
          "The names of bare metal machines in the cluster that should be skipped during environment validation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["deploy"], "deploy", args, true),
    },
    "inspect": {
      description:
        "Trigger an inspection of the cluster to perform validation and optional corrective actions based on the supplied additional actions and filters.",
      arguments: z.object({
        "additionalActions": z.array(z.string()).describe(
          "Additional actions supplement the default non-disruptive cluster inspection. Additional actions may be disallowed if the cluster is in a deployed and running state.",
        ).nullish(),
        "filterDevices": FilterDevicesInput.describe(
          "Indicates which devices are included in the inspection. By default, all devices that can be targeted will be included in the inspection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["inspect"], "inspect", args, true),
    },
    "rotateCredential": {
      description: "Rotate the specified cluster credential.",
      arguments: z.object({
        "credentials": z.array(z.string()).describe(
          "The list of credential names for the credentials to rotate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateCredential"],
          "rotateCredential",
          args,
          true,
        ),
    },
    "scanRuntime": {
      description:
        "Triggers the execution of a runtime protection scan to detect and remediate detected issues, in accordance with the cluster configuration.",
      arguments: z.object({
        "scanActivity": z.string().describe(
          "The choice of if the scan operation should run the scan. Known values: Scan, Skip.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scanRuntime"],
          "scanRuntime",
          args,
          true,
        ),
    },
    "updateVersion": {
      description:
        "Update the version of the provided cluster to one of the available supported versions.",
      arguments: z.object({
        "safeguardMode": z.string().describe(
          "Specifies how safeguards are applied during the update version operation. Use All to run all pre‑operation validation checks. Use None to bypass safeguards. If not specified, the default is All. Known values: All, None.",
        ).nullish(),
        "targetClusterVersion": z.string().describe(
          "The version to be applied to the cluster during update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateVersion"],
          "updateVersion",
          args,
          true,
        ),
    },
  },
};
