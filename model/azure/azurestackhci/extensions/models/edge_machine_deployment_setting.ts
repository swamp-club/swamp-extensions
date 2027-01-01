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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-deployment-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/deploymentSettings.
 *
 * Deployment setting resource for an Edge Machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/deploymentSettings/{deploymentSettingName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/deploymentSettings/{deploymentSettingName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/deploymentSettings/{deploymentSettingName}",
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
    ],
  },
  "list:listByEdgeMachine": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/deploymentSettings",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/deploymentSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/deploymentSettings/{deploymentSettingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "deploymentSettingName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.version",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.storageType",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterProperties",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterProperties.priorityValue8021ActionIscsi",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterProperties.bandwidthPercentageIscsi",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterProperties.jumboPacket",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].networkAdapterName",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].vlanId",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].addressPrefix",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].targetPortalAddresses",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].targetPortalAddresses[].ipAddress",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.iScsiNetworkConfig.adapterIPConfig[].targetPortalAddresses[].nextHop",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.chapSettings",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.chapSettings.chapType",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.iScsiConfig.initiatorIqn",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].secretName",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].eceSecretName",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentConfiguration.scaleUnits[].deploymentData.secrets[].secretLocation",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IscsiAdapterPropertiesInput: z.ZodType = z.object({
  "priorityValue8021ActionIscsi": z.number().int().describe(
    "802.1p priority value for iSCSI traffic.",
  ).nullish(),
  "bandwidthPercentageIscsi": z.number().int().describe(
    "iSCSI bandwidth percentage.",
  ).nullish(),
  "jumboPacket": z.number().int().describe("Jumbo frame size in bytes.")
    .nullish(),
});

const IscsiTargetPortalAddressInput: z.ZodType = z.object({
  "ipAddress": z.string().describe("IP address of the iSCSI target portal.")
    .nullish(),
  "nextHop": z.string().describe(
    "Next hop IP address used to reach the target portal.",
  ).nullish(),
});

const IscsiAdapterIPConfigInput: z.ZodType = z.object({
  "networkAdapterName": z.string().describe(
    "Name of the iSCSI network adapter.",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN ID associated with the iSCSI network adapter.",
  ).nullish(),
  "addressPrefix": z.string().describe("Address prefix in CIDR notation.")
    .nullish(),
  "targetPortalAddresses": z.array(IscsiTargetPortalAddressInput).describe(
    "Target portal addresses reachable through this adapter.",
  ).nullish(),
});

const IscsiNetworkConfigInput: z.ZodType = z.object({
  "adapterProperties": IscsiAdapterPropertiesInput.describe(
    "Common adapter properties applied to all iSCSI network adapters.",
  ).nullish(),
  "adapterIPConfig": z.array(IscsiAdapterIPConfigInput).describe(
    "Per-adapter IP configuration for the iSCSI network adapters.",
  ).nullish(),
});

const IscsiChapSettingsInput: z.ZodType = z.object({
  "chapType": z.string().describe(
    "The CHAP authentication mode to use. Known values: NoChap, OneWay, Bidirectional.",
  ).nullish(),
});

const IscsiConfigInput: z.ZodType = z.object({
  "iScsiNetworkConfig": IscsiNetworkConfigInput.describe(
    "iSCSI network configuration.",
  ).nullish(),
  "chapSettings": IscsiChapSettingsInput.describe(
    "CHAP authentication settings.",
  ).nullish(),
  "initiatorIqn": z.string().describe("iSCSI Qualified Name of the initiator.")
    .nullish(),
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

const EdgeMachineDeploymentDataInput: z.ZodType = z.object({
  "storageType": z.string().describe(
    "Storage type for the edge machine node. Known values: S2D, SANISCSI, SANFC.",
  ),
  "iScsiConfig": IscsiConfigInput.describe(
    "iSCSI configuration for the edge machine.",
  ).nullish(),
  "secrets": z.array(EceDeploymentSecretsInput).describe(
    "Protected parameters stored in Key Vault and applied during edge machine node preparation.",
  ).nullish(),
});

const EdgeMachineScaleUnitsInput: z.ZodType = z.object({
  "deploymentData": EdgeMachineDeploymentDataInput.describe(
    "Deployment data to configure the edge machine.",
  ),
});

const EdgeMachineDeploymentConfigurationInput: z.ZodType = z.object({
  "version": z.string().describe("Deployment template version.").nullish(),
  "scaleUnits": z.array(EdgeMachineScaleUnitsInput).describe(
    "The list of deployment data.",
  ),
});

const EdgeMachineDeploymentSettingPropertiesInput: z.ZodType = z.object({
  "deploymentConfiguration": EdgeMachineDeploymentConfigurationInput.describe(
    "The deployment configuration for the edge machine.",
  ),
});

const IscsiAdapterPropertiesCreate: z.ZodType = z.object({
  "priorityValue8021ActionIscsi": z.number().int().nullish(),
  "bandwidthPercentageIscsi": z.number().int().nullish(),
  "jumboPacket": z.number().int().nullish(),
});

const IscsiTargetPortalAddressCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "nextHop": z.string().nullish(),
});

const IscsiAdapterIPConfigCreate: z.ZodType = z.object({
  "networkAdapterName": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "addressPrefix": z.string().nullish(),
  "targetPortalAddresses": z.array(IscsiTargetPortalAddressCreate).nullish(),
});

const IscsiNetworkConfigCreate: z.ZodType = z.object({
  "adapterProperties": IscsiAdapterPropertiesCreate.nullish(),
  "adapterIPConfig": z.array(IscsiAdapterIPConfigCreate).nullish(),
});

const IscsiChapSettingsCreate: z.ZodType = z.object({
  "chapType": z.string().nullish(),
});

const IscsiConfigCreate: z.ZodType = z.object({
  "iScsiNetworkConfig": IscsiNetworkConfigCreate.nullish(),
  "chapSettings": IscsiChapSettingsCreate.nullish(),
  "initiatorIqn": z.string().nullish(),
});

const EceDeploymentSecretsCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "eceSecretName": z.string().nullish(),
  "secretLocation": z.string().nullish(),
});

const EdgeMachineDeploymentDataCreate: z.ZodType = z.object({
  "storageType": z.string().nullish(),
  "iScsiConfig": IscsiConfigCreate.nullish(),
  "secrets": z.array(EceDeploymentSecretsCreate).nullish(),
});

const EdgeMachineScaleUnitsCreate: z.ZodType = z.object({
  "deploymentData": EdgeMachineDeploymentDataCreate.nullish(),
});

const EdgeMachineDeploymentConfigurationCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "scaleUnits": z.array(EdgeMachineScaleUnitsCreate).nullish(),
});

const EdgeMachineDeploymentSettingPropertiesCreate: z.ZodType = z.object({
  "deploymentConfiguration": EdgeMachineDeploymentConfigurationCreate.nullish(),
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

const IscsiAdapterProperties: z.ZodType = z.looseObject({
  "priorityValue8021ActionIscsi": z.number().int().describe(
    "802.1p priority value for iSCSI traffic.",
  ).nullish(),
  "bandwidthPercentageIscsi": z.number().int().describe(
    "iSCSI bandwidth percentage.",
  ).nullish(),
  "jumboPacket": z.number().int().describe("Jumbo frame size in bytes.")
    .nullish(),
});

const IscsiTargetPortalAddress: z.ZodType = z.looseObject({
  "ipAddress": z.string().describe("IP address of the iSCSI target portal.")
    .nullish(),
  "nextHop": z.string().describe(
    "Next hop IP address used to reach the target portal.",
  ).nullish(),
});

const IscsiAdapterIPConfig: z.ZodType = z.looseObject({
  "networkAdapterName": z.string().describe(
    "Name of the iSCSI network adapter.",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN ID associated with the iSCSI network adapter.",
  ).nullish(),
  "addressPrefix": z.string().describe("Address prefix in CIDR notation.")
    .nullish(),
  "targetPortalAddresses": z.array(IscsiTargetPortalAddress).describe(
    "Target portal addresses reachable through this adapter.",
  ).nullish(),
});

const IscsiNetworkConfig: z.ZodType = z.looseObject({
  "adapterProperties": IscsiAdapterProperties.describe(
    "Common adapter properties applied to all iSCSI network adapters.",
  ).nullish(),
  "adapterIPConfig": z.array(IscsiAdapterIPConfig).describe(
    "Per-adapter IP configuration for the iSCSI network adapters.",
  ).nullish(),
});

const IscsiChapSettings: z.ZodType = z.looseObject({
  "chapType": z.string().describe("The CHAP authentication mode to use.")
    .nullish(),
});

const IscsiConfig: z.ZodType = z.looseObject({
  "iScsiNetworkConfig": IscsiNetworkConfig.describe(
    "iSCSI network configuration.",
  ).nullish(),
  "chapSettings": IscsiChapSettings.describe("CHAP authentication settings.")
    .nullish(),
  "initiatorIqn": z.string().describe("iSCSI Qualified Name of the initiator.")
    .nullish(),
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

const EdgeMachineDeploymentData: z.ZodType = z.looseObject({
  "storageType": z.string().describe("Storage type for the edge machine node.")
    .nullish(),
  "iScsiConfig": IscsiConfig.describe(
    "iSCSI configuration for the edge machine.",
  ).nullish(),
  "secrets": z.array(EceDeploymentSecrets).describe(
    "Protected parameters stored in Key Vault and applied during edge machine node preparation.",
  ).nullish(),
});

const EdgeMachineScaleUnits: z.ZodType = z.looseObject({
  "deploymentData": EdgeMachineDeploymentData.describe(
    "Deployment data to configure the edge machine.",
  ).nullish(),
});

const EdgeMachineDeploymentConfiguration: z.ZodType = z.looseObject({
  "version": z.string().describe("Deployment template version.").nullish(),
  "scaleUnits": z.array(EdgeMachineScaleUnits).describe(
    "The list of deployment data.",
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

const EdgeMachineDeploymentSettingProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the deployment setting resource.",
  ).nullish(),
  "deploymentConfiguration": EdgeMachineDeploymentConfiguration.describe(
    "The deployment configuration for the edge machine.",
  ).nullish(),
  "reportedProperties": EceReportedProperties.describe(
    "Deployment status reported from the edge machine.",
  ).nullish(),
});

const EdgeMachineDeploymentSetting: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Edge Machine Deployment Setting.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineDeploymentSettingProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineDeploymentSettingPropertiesCreate.nullish(),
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
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the edge-machine-deployment-setting (path parameter deploymentSettingName).",
  ).optional(),
  "properties": EdgeMachineDeploymentSettingPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/deploymentSettings. Registered at `@swamp/azure/azurestackhci/edge-machine-deployment-setting`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-deployment-setting",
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
        "Microsoft.AzureStackHCI/edgeMachines/deploymentSettings as last read from Azure",
      schema: EdgeMachineDeploymentSetting,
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
        "A edge-machine-deployment-setting found by list, named from its ARM ID",
      schema: EdgeMachineDeploymentSetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-deployment-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an Edge Machine Deployment Setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-deployment-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an Edge Machine Deployment Setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-deployment-setting resources; each is stored as an item named from its ARM ID. Operations: listByEdgeMachine.",
      arguments: z.object({
        listOperation: z.enum(["listByEdgeMachine"]).default(
          "listByEdgeMachine",
        )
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
