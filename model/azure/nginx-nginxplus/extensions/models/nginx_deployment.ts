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

// Auto-generated extension model for @swamp/azure/nginx-nginxplus/nginx-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Nginx.NginxPlus/nginxDeployments.
 *
 * Nginx Deployment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Nginx.NginxPlus/nginxDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "wafPolicyList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
  },
  "defaultWafPolicyList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/listDefaultWafPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Nginx.NginxPlus",
    "resourceType": "nginxDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "tags",
        "2022-08-01",
        null,
      ],
      [
        "location",
        "2022-08-01",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.publicIPAddresses",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.publicIPAddresses[].id",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.privateIPAddresses",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.privateIPAddresses[].privateIPAddress",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.privateIPAddresses[].privateIPAllocationMethod",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.frontEndIPConfiguration.privateIPAddresses[].subnetId",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfiguration",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfiguration.subnetId",
        "2022-08-01",
        null,
      ],
      [
        "properties.enableDiagnosticsSupport",
        "2022-08-01",
        null,
      ],
      [
        "properties.logging",
        "2022-08-01",
        null,
      ],
      [
        "properties.logging.storageAccount",
        "2022-08-01",
        null,
      ],
      [
        "properties.logging.storageAccount.accountName",
        "2022-08-01",
        null,
      ],
      [
        "properties.logging.storageAccount.containerName",
        "2022-08-01",
        null,
      ],
      [
        "properties.scalingProperties",
        "2023-04-01",
        null,
      ],
      [
        "properties.scalingProperties.capacity",
        "2023-04-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings",
        "2025-11-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings.profiles",
        "2025-11-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings.profiles[].name",
        "2025-11-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings.profiles[].capacity",
        "2025-11-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings.profiles[].capacity.min",
        "2025-11-01",
        null,
      ],
      [
        "properties.scalingProperties.autoScaleSettings.profiles[].capacity.max",
        "2025-11-01",
        null,
      ],
      [
        "properties.autoUpgradeProfile",
        "2025-11-01",
        null,
      ],
      [
        "properties.autoUpgradeProfile.upgradeChannel",
        "2025-11-01",
        null,
      ],
      [
        "properties.userProfile",
        "2023-04-01",
        null,
      ],
      [
        "properties.userProfile.preferredEmail",
        "2023-04-01",
        null,
      ],
      [
        "properties.nginxAppProtect",
        "2025-11-01",
        null,
      ],
      [
        "properties.nginxAppProtect.webApplicationFirewallSettings",
        "2025-11-01",
        null,
      ],
      [
        "properties.nginxAppProtect.webApplicationFirewallSettings.activationState",
        "2025-11-01",
        null,
      ],
      [
        "identity",
        "2022-08-01",
        null,
      ],
      [
        "identity.type",
        "2022-08-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-08-01",
        null,
      ],
      [
        "sku",
        "2022-08-01",
        null,
      ],
      [
        "sku.name",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NginxPublicIPAddressInput = z.object({
  "id": z.string().nullish(),
});

const NginxPrivateIPAddressInput = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "Nginx Private IP Allocation Method Known values: Static, Dynamic.",
  ).nullish(),
  "subnetId": z.string().nullish(),
});

const NginxFrontendIPConfigurationInput = z.object({
  "publicIPAddresses": z.array(NginxPublicIPAddressInput).nullish(),
  "privateIPAddresses": z.array(NginxPrivateIPAddressInput).nullish(),
});

const NginxNetworkInterfaceConfigurationInput = z.object({
  "subnetId": z.string().nullish(),
});

const NginxNetworkProfileInput = z.object({
  "frontEndIPConfiguration": NginxFrontendIPConfigurationInput.describe(
    "Nginx Frontend IP Configuration",
  ).nullish(),
  "networkInterfaceConfiguration": NginxNetworkInterfaceConfigurationInput
    .describe("Nginx Network Interface Configuration").nullish(),
});

const NginxStorageAccountInput = z.object({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const NginxLoggingInput = z.object({
  "storageAccount": NginxStorageAccountInput.describe("Nginx Storage Account")
    .nullish(),
});

const ScaleProfileCapacityInput = z.object({
  "min": z.number().int().describe(
    "The minimum number of NCUs the deployment can be autoscaled to.",
  ),
  "max": z.number().int().describe(
    "The maximum number of NCUs the deployment can be autoscaled to.",
  ),
});

const ScaleProfileInput = z.object({
  "name": z.string(),
  "capacity": ScaleProfileCapacityInput.describe(
    "The capacity parameters of the profile.",
  ),
});

const NginxDeploymentScalingPropertiesAutoScaleSettingsInput = z.object({
  "profiles": z.array(ScaleProfileInput),
});

const NginxDeploymentScalingPropertiesInput = z.object({
  "capacity": z.number().int().nullish(),
  "autoScaleSettings": NginxDeploymentScalingPropertiesAutoScaleSettingsInput
    .describe(
      "The settings for enabling automatic scaling of the deployment. If this field is specified, 'scale.capacity' must be empty.",
    ).nullish(),
});

const AutoUpgradeProfileInput = z.object({
  "upgradeChannel": z.string().describe("Channel used for autoupgrade."),
});

const NginxDeploymentUserProfileInput = z.object({
  "preferredEmail": z.string().describe(
    "The preferred support contact email address of the user used for sending alerts and notification. Can be an empty string or a valid email address.",
  ).nullish(),
});

const WebApplicationFirewallSettingsInput = z.object({
  "activationState": z.string().describe(
    "The activation state of the WAF. Use 'Enabled' to enable the WAF and 'Disabled' to disable it. Known values: Enabled, Disabled.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.string().describe(
    "Identity Type Known values: SystemAssigned, UserAssigned, SystemAssigned, UserAssigned, None.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe("Dictionary of <UserIdentityProperties>").nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe("Name of the SKU."),
});

const NginxPublicIPAddressCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NginxPrivateIPAddressCreate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "subnetId": z.string().nullish(),
});

const NginxFrontendIPConfigurationCreate: z.ZodType = z.object({
  "publicIPAddresses": z.array(NginxPublicIPAddressCreate).nullish(),
  "privateIPAddresses": z.array(NginxPrivateIPAddressCreate).nullish(),
});

const NginxNetworkInterfaceConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const NginxNetworkProfileCreate: z.ZodType = z.object({
  "frontEndIPConfiguration": NginxFrontendIPConfigurationCreate.nullish(),
  "networkInterfaceConfiguration": NginxNetworkInterfaceConfigurationCreate
    .nullish(),
});

const NginxStorageAccountCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const NginxLoggingCreate: z.ZodType = z.object({
  "storageAccount": NginxStorageAccountCreate.nullish(),
});

const ScaleProfileCapacityCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const ScaleProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": ScaleProfileCapacityCreate.nullish(),
});

const NginxDeploymentScalingPropertiesAutoScaleSettingsCreate: z.ZodType = z
  .object({
    "profiles": z.array(ScaleProfileCreate).nullish(),
  });

const NginxDeploymentScalingPropertiesCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "autoScaleSettings": NginxDeploymentScalingPropertiesAutoScaleSettingsCreate
    .nullish(),
});

const AutoUpgradeProfileCreate: z.ZodType = z.object({
  "upgradeChannel": z.string().nullish(),
});

const NginxDeploymentUserProfileCreate: z.ZodType = z.object({
  "preferredEmail": z.string().nullish(),
});

const WebApplicationFirewallSettingsCreate: z.ZodType = z.object({
  "activationState": z.string().nullish(),
});

const NginxDeploymentPropertiesNginxAppProtectCreate: z.ZodType = z.object({
  "webApplicationFirewallSettings": WebApplicationFirewallSettingsCreate
    .nullish(),
});

const NginxDeploymentPropertiesCreate: z.ZodType = z.object({
  "networkProfile": NginxNetworkProfileCreate.nullish(),
  "enableDiagnosticsSupport": z.boolean().nullish(),
  "logging": NginxLoggingCreate.nullish(),
  "scalingProperties": NginxDeploymentScalingPropertiesCreate.nullish(),
  "autoUpgradeProfile": AutoUpgradeProfileCreate.nullish(),
  "userProfile": NginxDeploymentUserProfileCreate.nullish(),
  "nginxAppProtect": NginxDeploymentPropertiesNginxAppProtectCreate.nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NginxStorageAccountUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const NginxLoggingUpdate: z.ZodType = z.object({
  "storageAccount": NginxStorageAccountUpdate.nullish(),
});

const ScaleProfileCapacityUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const ScaleProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": ScaleProfileCapacityUpdate.nullish(),
});

const NginxDeploymentScalingPropertiesAutoScaleSettingsUpdate: z.ZodType = z
  .object({
    "profiles": z.array(ScaleProfileUpdate).nullish(),
  });

const NginxDeploymentScalingPropertiesUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "autoScaleSettings": NginxDeploymentScalingPropertiesAutoScaleSettingsUpdate
    .nullish(),
});

const NginxDeploymentUserProfileUpdate: z.ZodType = z.object({
  "preferredEmail": z.string().nullish(),
});

const NginxPublicIPAddressUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NginxPrivateIPAddressUpdate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "subnetId": z.string().nullish(),
});

const NginxFrontendIPConfigurationUpdate: z.ZodType = z.object({
  "publicIPAddresses": z.array(NginxPublicIPAddressUpdate).nullish(),
  "privateIPAddresses": z.array(NginxPrivateIPAddressUpdate).nullish(),
});

const NginxNetworkInterfaceConfigurationUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const NginxNetworkProfileUpdate: z.ZodType = z.object({
  "frontEndIPConfiguration": NginxFrontendIPConfigurationUpdate.nullish(),
  "networkInterfaceConfiguration": NginxNetworkInterfaceConfigurationUpdate
    .nullish(),
});

const AutoUpgradeProfileUpdate: z.ZodType = z.object({
  "upgradeChannel": z.string().nullish(),
});

const WebApplicationFirewallSettingsUpdate: z.ZodType = z.object({
  "activationState": z.string().nullish(),
});

const NginxDeploymentUpdatePropertiesNginxAppProtectUpdate: z.ZodType = z
  .object({
    "webApplicationFirewallSettings": WebApplicationFirewallSettingsUpdate
      .nullish(),
  });

const NginxDeploymentUpdatePropertiesUpdate: z.ZodType = z.object({
  "enableDiagnosticsSupport": z.boolean().nullish(),
  "logging": NginxLoggingUpdate.nullish(),
  "scalingProperties": NginxDeploymentScalingPropertiesUpdate.nullish(),
  "userProfile": NginxDeploymentUserProfileUpdate.nullish(),
  "networkProfile": NginxNetworkProfileUpdate.nullish(),
  "autoUpgradeProfile": AutoUpgradeProfileUpdate.nullish(),
  "nginxAppProtect": NginxDeploymentUpdatePropertiesNginxAppProtectUpdate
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

const NginxPublicIPAddress = z.looseObject({
  "id": z.string().nullish(),
});

const NginxPrivateIPAddress = z.looseObject({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "Nginx Private IP Allocation Method",
  ).nullish(),
  "subnetId": z.string().nullish(),
});

const NginxFrontendIPConfiguration = z.looseObject({
  "publicIPAddresses": z.array(NginxPublicIPAddress).nullish(),
  "privateIPAddresses": z.array(NginxPrivateIPAddress).nullish(),
});

const NginxNetworkInterfaceConfiguration = z.looseObject({
  "subnetId": z.string().nullish(),
});

const NginxNetworkProfile = z.looseObject({
  "frontEndIPConfiguration": NginxFrontendIPConfiguration.describe(
    "Nginx Frontend IP Configuration",
  ).nullish(),
  "networkInterfaceConfiguration": NginxNetworkInterfaceConfiguration.describe(
    "Nginx Network Interface Configuration",
  ).nullish(),
});

const NginxStorageAccount = z.looseObject({
  "accountName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const NginxLogging = z.looseObject({
  "storageAccount": NginxStorageAccount.describe("Nginx Storage Account")
    .nullish(),
});

const ScaleProfileCapacity = z.looseObject({
  "min": z.number().int().describe(
    "The minimum number of NCUs the deployment can be autoscaled to.",
  ).nullish(),
  "max": z.number().int().describe(
    "The maximum number of NCUs the deployment can be autoscaled to.",
  ).nullish(),
});

const ScaleProfile = z.looseObject({
  "name": z.string().nullish(),
  "capacity": ScaleProfileCapacity.describe(
    "The capacity parameters of the profile.",
  ).nullish(),
});

const NginxDeploymentScalingPropertiesAutoScaleSettings = z.looseObject({
  "profiles": z.array(ScaleProfile).nullish(),
});

const NginxDeploymentScalingProperties = z.looseObject({
  "capacity": z.number().int().nullish(),
  "autoScaleSettings": NginxDeploymentScalingPropertiesAutoScaleSettings
    .describe(
      "The settings for enabling automatic scaling of the deployment. If this field is specified, 'scale.capacity' must be empty.",
    ).nullish(),
});

const AutoUpgradeProfile = z.looseObject({
  "upgradeChannel": z.string().describe("Channel used for autoupgrade.")
    .nullish(),
});

const NginxDeploymentUserProfile = z.looseObject({
  "preferredEmail": z.string().describe(
    "The preferred support contact email address of the user used for sending alerts and notification. Can be an empty string or a valid email address.",
  ).nullish(),
});

const WebApplicationFirewallSettings = z.looseObject({
  "activationState": z.string().describe(
    "The activation state of the WAF. Use 'Enabled' to enable the WAF and 'Disabled' to disable it.",
  ).nullish(),
});

const WebApplicationFirewallPackage = z.looseObject({
  "version": z.string().describe(
    "The version of the NGINX App Protect Web Application Firewall (WAF) package.",
  ).nullish(),
  "revisionDatetime": z.string().describe(
    "The date and time of the package revision.",
  ).nullish(),
});

const WebApplicationFirewallComponentVersions = z.looseObject({
  "wafEngineVersion": z.string().describe(
    "The version of the NGINX App Protect Web Application Firewall (WAF) engine.",
  ).nullish(),
  "wafNginxVersion": z.string().describe(
    "The version of the NGINX App Protect Web Application Firewall (WAF) module for NGINX.",
  ).nullish(),
});

const WebApplicationFirewallStatus = z.looseObject({
  "wafRelease": z.string().describe("NGINX App Protect WAF release version")
    .nullish(),
  "attackSignaturesPackage": WebApplicationFirewallPackage.describe(
    "Package containing attack signatures for the NGINX App Protect Web Application Firewall (WAF).",
  ).nullish(),
  "botSignaturesPackage": WebApplicationFirewallPackage.describe(
    "Package containing bot signatures for the NGINX App Protect Web Application Firewall (WAF).",
  ).nullish(),
  "threatCampaignsPackage": WebApplicationFirewallPackage.describe(
    "Package containing threat campaigns for the NGINX App Protect Web Application Firewall (WAF).",
  ).nullish(),
  "componentVersions": WebApplicationFirewallComponentVersions.describe(
    "Versions of the NGINX App Protect Web Application Firewall (WAF) components.",
  ).nullish(),
});

const NginxDeploymentPropertiesNginxAppProtect = z.looseObject({
  "webApplicationFirewallSettings": WebApplicationFirewallSettings.describe(
    "Settings for the NGINX App Protect Web Application Firewall (WAF)",
  ).nullish(),
  "webApplicationFirewallStatus": WebApplicationFirewallStatus.describe(
    "The status of the NGINX App Protect Web Application Firewall",
  ).nullish(),
});

const NginxDeploymentProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State").nullish(),
  "nginxVersion": z.string().nullish(),
  "networkProfile": NginxNetworkProfile.describe("Nginx Network Profile")
    .nullish(),
  "ipAddress": z.string().describe("The IP address of the deployment.")
    .nullish(),
  "enableDiagnosticsSupport": z.boolean().nullish(),
  "logging": NginxLogging.describe("Nginx Logging").nullish(),
  "scalingProperties": NginxDeploymentScalingProperties.describe(
    "Information on how the deployment will be scaled.",
  ).nullish(),
  "autoUpgradeProfile": AutoUpgradeProfile.describe(
    "Autoupgrade settings of a deployment.",
  ).nullish(),
  "userProfile": NginxDeploymentUserProfile.describe(
    "Nginx Deployment User Profile",
  ).nullish(),
  "nginxAppProtect": NginxDeploymentPropertiesNginxAppProtect.describe(
    "Settings for NGINX App Protect (NAP)",
  ).nullish(),
  "dataplaneApiEndpoint": z.string().describe(
    "Dataplane API endpoint for the caller to update the NGINX state of the deployment.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().describe("Identity Type").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe("Dictionary of <UserIdentityProperties>").nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe("Name of the SKU.").nullish(),
});

const NginxDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of targeted NGINX deployment")
    .nullish(),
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
  "properties": NginxDeploymentProperties.describe(
    "Nginx Deployment Properties",
  ).nullish(),
  "identity": IdentityProperties.describe("Identity Properties").nullish(),
  "sku": ResourceSku.describe("Resource Sku").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NginxDeploymentPropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": ResourceSkuUpdate.nullish(),
  "properties": NginxDeploymentUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the nginx-deployment (path parameter deploymentName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "networkProfile": NginxNetworkProfileInput.describe("Nginx Network Profile")
      .nullish(),
    "enableDiagnosticsSupport": z.boolean().nullish(),
    "logging": NginxLoggingInput.describe("Nginx Logging").nullish(),
    "scalingProperties": NginxDeploymentScalingPropertiesInput.describe(
      "Information on how the deployment will be scaled.",
    ).nullish(),
    "autoUpgradeProfile": AutoUpgradeProfileInput.describe(
      "Autoupgrade settings of a deployment.",
    ).nullish(),
    "userProfile": NginxDeploymentUserProfileInput.describe(
      "Nginx Deployment User Profile",
    ).nullish(),
    "nginxAppProtect": z.object({
      "webApplicationFirewallSettings": WebApplicationFirewallSettingsInput
        .describe(
          "Settings for the NGINX App Protect Web Application Firewall (WAF)",
        ).nullish(),
    }).describe("Settings for NGINX App Protect (NAP)").nullish(),
  }).describe("Nginx Deployment Properties").nullish(),
  "identity": IdentityPropertiesInput.describe("Identity Properties").nullish(),
  "sku": ResourceSkuInput.describe("Resource Sku").nullish(),
});

/** Swamp extension model for Nginx.NginxPlus/nginxDeployments. Registered at `@swamp/azure/nginx-nginxplus/nginx-deployment`. */
export const model = {
  type: "@swamp/azure/nginx-nginxplus/nginx-deployment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, sku",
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
      description: "Nginx.NginxPlus/nginxDeployments as last read from Azure",
      schema: NginxDeployment,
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
      description: "A nginx-deployment found by list, named from its ARM ID",
      schema: NginxDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the nginx-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the NGINX deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the nginx-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the NGINX deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the NGINX deployment resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List nginx-deployment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "wafPolicyList": {
      description: "List Waf Policies of given Nginx deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["wafPolicyList"],
          "wafPolicyList",
          args,
          false,
        ),
    },
    "defaultWafPolicyList": {
      description: "Get the Nginx Waf Policy of given Nginx deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["defaultWafPolicyList"],
          "defaultWafPolicyList",
          args,
          true,
        ),
    },
  },
};
