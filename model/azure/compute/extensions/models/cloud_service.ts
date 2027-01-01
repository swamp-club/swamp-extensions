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

// Auto-generated extension model for @swamp/azure/compute/cloud-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/cloudServices.
 *
 * Display information about a cloud service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/cloudServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "deleteInstances": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/delete",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "roleInstances",
        "wire": "roleInstances",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "getInstanceView": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/instanceView",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/poweroff",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "rebuild": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/rebuild",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "roleInstances",
        "wire": "roleInstances",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "roleInstances",
        "wire": "roleInstances",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "roleInstances",
        "wire": "roleInstances",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "cloudServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudServiceName": "name",
    },
    "knownApiVersions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2021-03-01",
        null,
      ],
      [
        "tags",
        "2021-03-01",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.packageUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.configuration",
        "2021-03-01",
        null,
      ],
      [
        "properties.configurationUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.startCloudService",
        "2021-03-01",
        null,
      ],
      [
        "properties.allowModelOverride",
        "2021-03-01",
        null,
      ],
      [
        "properties.upgradeMode",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles[].sku",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles[].sku.name",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles[].sku.tier",
        "2021-03-01",
        null,
      ],
      [
        "properties.roleProfile.roles[].sku.capacity",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets[].sourceVault",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets[].sourceVault.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets[].vaultCertificates",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets[].vaultCertificates[].certificateUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.secrets[].vaultCertificates[].isBootstrapCertificate",
        "2024-11-04",
        null,
      ],
      [
        "properties.networkProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].name",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties.publicIPAddress",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties.publicIPAddress.id",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties.subnet",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties.subnet.id",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerConfigurations[].properties.frontendIpConfigurations[].properties.privateIPAddress",
        "2022-09-04",
        null,
      ],
      [
        "properties.networkProfile.slotType",
        "2022-04-04",
        null,
      ],
      [
        "properties.networkProfile.swappableCloudService",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.swappableCloudService.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.publisher",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.type",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.typeHandlerVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.autoUpgradeMinorVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.settings",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.protectedSettings",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.sourceVault",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.sourceVault.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.secretUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.forceUpdateTag",
        "2021-03-01",
        null,
      ],
      [
        "properties.extensionProfile.extensions[].properties.rolesAppliedTo",
        "2021-03-01",
        null,
      ],
      [
        "zones",
        "2022-09-04",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudServiceRoleSkuInput = z.object({
  "name": z.string().describe(
    "The sku name. NOTE: If the new SKU is not supported on the hardware the cloud service is currently on, you need to delete and recreate the cloud service or move back to the old sku.",
  ).nullish(),
  "tier": z.string().describe(
    "Specifies the tier of the cloud service. Possible Values are <br /><br /> **Standard** <br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of role instances in the cloud service.",
  ).nullish(),
});

const CloudServiceRoleProfilePropertiesInput = z.object({
  "name": z.string().describe("Resource name.").nullish(),
  "sku": CloudServiceRoleSkuInput.describe(
    "Describes the cloud service role sku.",
  ).nullish(),
});

const CloudServiceRoleProfileInput = z.object({
  "roles": z.array(CloudServiceRoleProfilePropertiesInput).describe(
    "List of roles for the cloud service.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const CloudServiceVaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret.",
  ).nullish(),
  "isBootstrapCertificate": z.boolean().describe(
    "Flag indicating if the certificate provided is a bootstrap certificate to be used by the Key Vault Extension to fetch the remaining certificates. ",
  ).nullish(),
});

const CloudServiceVaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(CloudServiceVaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const CloudServiceOsProfileInput = z.object({
  "secrets": z.array(CloudServiceVaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the role instances.",
  ).nullish(),
});

const LoadBalancerFrontendIpConfigurationPropertiesInput = z.object({
  "publicIPAddress": SubResourceInput.describe(
    "The reference to the public ip address resource.",
  ).nullish(),
  "subnet": SubResourceInput.describe(
    "The reference to the virtual network subnet resource.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "The virtual network private IP address of the IP configuration.",
  ).nullish(),
});

const LoadBalancerFrontendIpConfigurationInput = z.object({
  "name": z.string().describe(
    "The name of the resource that is unique within the set of frontend IP configurations used by the load balancer. This name can be used to access the resource.",
  ),
  "properties": LoadBalancerFrontendIpConfigurationPropertiesInput.describe(
    "Properties of load balancer frontend ip configuration.",
  ),
});

const LoadBalancerConfigurationPropertiesInput = z.object({
  "frontendIpConfigurations": z.array(LoadBalancerFrontendIpConfigurationInput)
    .describe(
      "Specifies the frontend IP to be used for the load balancer. Only IPv4 frontend IP address is supported. Each load balancer configuration must have exactly one frontend IP configuration.",
    ),
});

const LoadBalancerConfigurationInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("The name of the Load balancer"),
  "properties": LoadBalancerConfigurationPropertiesInput.describe(
    "Properties of the load balancer configuration.",
  ),
});

const CloudServiceNetworkProfileInput = z.object({
  "loadBalancerConfigurations": z.array(LoadBalancerConfigurationInput)
    .describe(
      "List of Load balancer configurations. Cloud service can have up to two load balancer configurations, corresponding to a Public Load Balancer and an Internal Load Balancer.",
    ).nullish(),
  "slotType": z.string().describe(
    "Slot type for the cloud service.\r\nPossible values are <br /><br />**Production**<br /><br />**Staging**<br /><br />\r\nIf not specified, the default value is Production. Known values: Production, Staging.",
  ).nullish(),
  "swappableCloudService": SubResourceInput.describe(
    "The id reference of the cloud service containing the target IP with which the subject cloud service can perform a swap. This property cannot be updated once it is set. The swappable cloud service referred by this id must be present otherwise an error will be thrown.",
  ).nullish(),
});

const CloudServiceVaultAndSecretReferenceInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The ARM Resource ID of the Key Vault",
  ).nullish(),
  "secretUrl": z.string().describe(
    "Secret URL which contains the protected settings of the extension",
  ).nullish(),
});

const CloudServiceExtensionPropertiesInput = z.object({
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe("Specifies the type of the extension.").nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the extension. Specifies the version of the extension. If this element is not specified or an asterisk (*) is used as the value, the latest version of the extension is used. If the value is specified with a major version number and an asterisk as the minor version number (X.), the latest minor version of the specified major version is selected. If a major version number and a minor version number are specified (X.Y), the specific extension version is selected. If a version is specified, an auto-upgrade is performed on the role instance.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Explicitly specify whether platform can automatically upgrade typeHandlerVersion to higher minor versions when they become available.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Public settings for the extension. For JSON extensions, this is the JSON settings for the extension. For XML Extension (like RDP), this is the XML setting for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().describe(
    "Protected settings for the extension which are encrypted before sent to the role instance.",
  ).nullish(),
  "protectedSettingsFromKeyVault": CloudServiceVaultAndSecretReferenceInput
    .describe(
      "Protected settings for the extension, referenced using KeyVault which are encrypted before sent to the role instance.",
    ).nullish(),
  "forceUpdateTag": z.string().describe(
    "Tag to force apply the provided public and protected settings.\r\nChanging the tag value allows for re-running the extension without changing any of the public or protected settings.\r\nIf forceUpdateTag is not changed, updates to public or protected settings would still be applied by the handler.\r\nIf neither forceUpdateTag nor any of public or protected settings change, extension would flow to the role instance with the same sequence-number, and\r\nit is up to handler implementation whether to re-run it or not",
  ).nullish(),
  "rolesAppliedTo": z.array(z.string()).describe(
    "Optional list of roles to apply this extension. If property is not specified or '*' is specified, extension is applied to all roles in the cloud service.",
  ).nullish(),
});

const ExtensionInput = z.object({
  "name": z.string().describe("The name of the extension.").nullish(),
  "properties": CloudServiceExtensionPropertiesInput.describe(
    "Extension Properties.",
  ).nullish(),
});

const CloudServiceExtensionProfileInput = z.object({
  "extensions": z.array(ExtensionInput).describe(
    "List of extensions for the cloud service.",
  ).nullish(),
});

const CloudServicePropertiesInput = z.object({
  "packageUrl": z.string().describe(
    "Specifies a URL that refers to the location of the service package in the Blob service. The service package URL can be Shared Access Signature (SAS) URI from any storage account.\r\nThis is a write-only property and is not returned in GET calls.",
  ).nullish(),
  "configuration": z.string().describe(
    "Specifies the XML service configuration (.cscfg) for the cloud service.",
  ).nullish(),
  "configurationUrl": z.string().describe(
    "Specifies a URL that refers to the location of the service configuration in the Blob service. The service package URL  can be Shared Access Signature (SAS) URI from any storage account.\r\nThis is a write-only property and is not returned in GET calls.",
  ).nullish(),
  "startCloudService": z.boolean().describe(
    "(Optional) Indicates whether to start the cloud service immediately after it is created. The default value is `true`.\r\nIf false, the service model is still deployed, but the code is not run immediately. Instead, the service is PoweredOff until you call Start, at which time the service will be started. A deployed service still incurs charges, even if it is poweredoff.",
  ).nullish(),
  "allowModelOverride": z.boolean().describe(
    "(Optional) Indicates whether the role sku properties (roleProfile.roles.sku) specified in the model/template should override the role instance count and vm size specified in the .cscfg and .csdef respectively.\r\nThe default value is `false`.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "Update mode for the cloud service. Role instances are allocated to update domains when the service is deployed. Updates can be initiated manually in each update domain or initiated automatically in all update domains.\r\nPossible Values are <br /><br />**Auto**<br /><br />**Manual** <br /><br />**Simultaneous**<br /><br />\r\nIf not specified, the default value is Auto. If set to Manual, PUT UpdateDomain must be called to apply the update. If set to Auto, the update is automatically applied to each update domain in sequence. Known values: Auto, Manual, Simultaneous.",
  ).nullish(),
  "roleProfile": CloudServiceRoleProfileInput.describe(
    "Describes the role profile for the cloud service.",
  ).nullish(),
  "osProfile": CloudServiceOsProfileInput.describe(
    "Describes the OS profile for the cloud service.",
  ).nullish(),
  "networkProfile": CloudServiceNetworkProfileInput.describe(
    "Network Profile for the cloud service.",
  ).nullish(),
  "extensionProfile": CloudServiceExtensionProfileInput.describe(
    "Describes a cloud service extension profile.",
  ).nullish(),
});

const CloudServiceRoleSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const CloudServiceRoleProfilePropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "sku": CloudServiceRoleSkuCreate.nullish(),
});

const CloudServiceRoleProfileCreate: z.ZodType = z.object({
  "roles": z.array(CloudServiceRoleProfilePropertiesCreate).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CloudServiceVaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "isBootstrapCertificate": z.boolean().nullish(),
});

const CloudServiceVaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(CloudServiceVaultCertificateCreate).nullish(),
});

const CloudServiceOsProfileCreate: z.ZodType = z.object({
  "secrets": z.array(CloudServiceVaultSecretGroupCreate).nullish(),
});

const LoadBalancerFrontendIpConfigurationPropertiesCreate: z.ZodType = z.object(
  {
    "publicIPAddress": SubResourceCreate.nullish(),
    "subnet": SubResourceCreate.nullish(),
    "privateIPAddress": z.string().nullish(),
  },
);

const LoadBalancerFrontendIpConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": LoadBalancerFrontendIpConfigurationPropertiesCreate.nullish(),
});

const LoadBalancerConfigurationPropertiesCreate: z.ZodType = z.object({
  "frontendIpConfigurations": z.array(LoadBalancerFrontendIpConfigurationCreate)
    .nullish(),
});

const LoadBalancerConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": LoadBalancerConfigurationPropertiesCreate.nullish(),
});

const CloudServiceNetworkProfileCreate: z.ZodType = z.object({
  "loadBalancerConfigurations": z.array(LoadBalancerConfigurationCreate)
    .nullish(),
  "slotType": z.string().nullish(),
  "swappableCloudService": SubResourceCreate.nullish(),
});

const CloudServiceVaultAndSecretReferenceCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "secretUrl": z.string().nullish(),
});

const CloudServiceExtensionPropertiesCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "protectedSettingsFromKeyVault": CloudServiceVaultAndSecretReferenceCreate
    .nullish(),
  "forceUpdateTag": z.string().nullish(),
  "rolesAppliedTo": z.array(z.string()).nullish(),
});

const ExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CloudServiceExtensionPropertiesCreate.nullish(),
});

const CloudServiceExtensionProfileCreate: z.ZodType = z.object({
  "extensions": z.array(ExtensionCreate).nullish(),
});

const CloudServicePropertiesCreate: z.ZodType = z.object({
  "packageUrl": z.string().nullish(),
  "configuration": z.string().nullish(),
  "configurationUrl": z.string().nullish(),
  "startCloudService": z.boolean().nullish(),
  "allowModelOverride": z.boolean().nullish(),
  "upgradeMode": z.string().nullish(),
  "roleProfile": CloudServiceRoleProfileCreate.nullish(),
  "osProfile": CloudServiceOsProfileCreate.nullish(),
  "networkProfile": CloudServiceNetworkProfileCreate.nullish(),
  "extensionProfile": CloudServiceExtensionProfileCreate.nullish(),
});

const CloudServiceRoleSku = z.looseObject({
  "name": z.string().describe(
    "The sku name. NOTE: If the new SKU is not supported on the hardware the cloud service is currently on, you need to delete and recreate the cloud service or move back to the old sku.",
  ).nullish(),
  "tier": z.string().describe(
    "Specifies the tier of the cloud service. Possible Values are <br /><br /> **Standard** <br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of role instances in the cloud service.",
  ).nullish(),
});

const CloudServiceRoleProfileProperties = z.looseObject({
  "name": z.string().describe("Resource name.").nullish(),
  "sku": CloudServiceRoleSku.describe("Describes the cloud service role sku.")
    .nullish(),
});

const CloudServiceRoleProfile = z.looseObject({
  "roles": z.array(CloudServiceRoleProfileProperties).describe(
    "List of roles for the cloud service.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const CloudServiceVaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret.",
  ).nullish(),
  "isBootstrapCertificate": z.boolean().describe(
    "Flag indicating if the certificate provided is a bootstrap certificate to be used by the Key Vault Extension to fetch the remaining certificates. ",
  ).nullish(),
});

const CloudServiceVaultSecretGroup = z.looseObject({
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(CloudServiceVaultCertificate).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const CloudServiceOsProfile = z.looseObject({
  "secrets": z.array(CloudServiceVaultSecretGroup).describe(
    "Specifies set of certificates that should be installed onto the role instances.",
  ).nullish(),
});

const LoadBalancerFrontendIpConfigurationProperties = z.looseObject({
  "publicIPAddress": SubResource.describe(
    "The reference to the public ip address resource.",
  ).nullish(),
  "subnet": SubResource.describe(
    "The reference to the virtual network subnet resource.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "The virtual network private IP address of the IP configuration.",
  ).nullish(),
});

const LoadBalancerFrontendIpConfiguration = z.looseObject({
  "name": z.string().describe(
    "The name of the resource that is unique within the set of frontend IP configurations used by the load balancer. This name can be used to access the resource.",
  ).nullish(),
  "properties": LoadBalancerFrontendIpConfigurationProperties.describe(
    "Properties of load balancer frontend ip configuration.",
  ).nullish(),
});

const LoadBalancerConfigurationProperties = z.looseObject({
  "frontendIpConfigurations": z.array(LoadBalancerFrontendIpConfiguration)
    .describe(
      "Specifies the frontend IP to be used for the load balancer. Only IPv4 frontend IP address is supported. Each load balancer configuration must have exactly one frontend IP configuration.",
    ).nullish(),
});

const LoadBalancerConfiguration = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("The name of the Load balancer").nullish(),
  "properties": LoadBalancerConfigurationProperties.describe(
    "Properties of the load balancer configuration.",
  ).nullish(),
});

const CloudServiceNetworkProfile = z.looseObject({
  "loadBalancerConfigurations": z.array(LoadBalancerConfiguration).describe(
    "List of Load balancer configurations. Cloud service can have up to two load balancer configurations, corresponding to a Public Load Balancer and an Internal Load Balancer.",
  ).nullish(),
  "slotType": z.string().describe(
    "Slot type for the cloud service.\r\nPossible values are <br /><br />**Production**<br /><br />**Staging**<br /><br />\r\nIf not specified, the default value is Production.",
  ).nullish(),
  "swappableCloudService": SubResource.describe(
    "The id reference of the cloud service containing the target IP with which the subject cloud service can perform a swap. This property cannot be updated once it is set. The swappable cloud service referred by this id must be present otherwise an error will be thrown.",
  ).nullish(),
});

const CloudServiceVaultAndSecretReference = z.looseObject({
  "sourceVault": SubResource.describe("The ARM Resource ID of the Key Vault")
    .nullish(),
  "secretUrl": z.string().describe(
    "Secret URL which contains the protected settings of the extension",
  ).nullish(),
});

const CloudServiceExtensionProperties = z.looseObject({
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe("Specifies the type of the extension.").nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the extension. Specifies the version of the extension. If this element is not specified or an asterisk (*) is used as the value, the latest version of the extension is used. If the value is specified with a major version number and an asterisk as the minor version number (X.), the latest minor version of the specified major version is selected. If a major version number and a minor version number are specified (X.Y), the specific extension version is selected. If a version is specified, an auto-upgrade is performed on the role instance.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Explicitly specify whether platform can automatically upgrade typeHandlerVersion to higher minor versions when they become available.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Public settings for the extension. For JSON extensions, this is the JSON settings for the extension. For XML Extension (like RDP), this is the XML setting for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().describe(
    "Protected settings for the extension which are encrypted before sent to the role instance.",
  ).nullish(),
  "protectedSettingsFromKeyVault": CloudServiceVaultAndSecretReference.describe(
    "Protected settings for the extension, referenced using KeyVault which are encrypted before sent to the role instance.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "Tag to force apply the provided public and protected settings.\r\nChanging the tag value allows for re-running the extension without changing any of the public or protected settings.\r\nIf forceUpdateTag is not changed, updates to public or protected settings would still be applied by the handler.\r\nIf neither forceUpdateTag nor any of public or protected settings change, extension would flow to the role instance with the same sequence-number, and\r\nit is up to handler implementation whether to re-run it or not",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "rolesAppliedTo": z.array(z.string()).describe(
    "Optional list of roles to apply this extension. If property is not specified or '*' is specified, extension is applied to all roles in the cloud service.",
  ).nullish(),
});

const Extension = z.looseObject({
  "name": z.string().describe("The name of the extension.").nullish(),
  "properties": CloudServiceExtensionProperties.describe(
    "Extension Properties.",
  ).nullish(),
});

const CloudServiceExtensionProfile = z.looseObject({
  "extensions": z.array(Extension).describe(
    "List of extensions for the cloud service.",
  ).nullish(),
});

const CloudServiceProperties = z.looseObject({
  "packageUrl": z.string().describe(
    "Specifies a URL that refers to the location of the service package in the Blob service. The service package URL can be Shared Access Signature (SAS) URI from any storage account.\r\nThis is a write-only property and is not returned in GET calls.",
  ).nullish(),
  "configuration": z.string().describe(
    "Specifies the XML service configuration (.cscfg) for the cloud service.",
  ).nullish(),
  "configurationUrl": z.string().describe(
    "Specifies a URL that refers to the location of the service configuration in the Blob service. The service package URL  can be Shared Access Signature (SAS) URI from any storage account.\r\nThis is a write-only property and is not returned in GET calls.",
  ).nullish(),
  "startCloudService": z.boolean().describe(
    "(Optional) Indicates whether to start the cloud service immediately after it is created. The default value is `true`.\r\nIf false, the service model is still deployed, but the code is not run immediately. Instead, the service is PoweredOff until you call Start, at which time the service will be started. A deployed service still incurs charges, even if it is poweredoff.",
  ).nullish(),
  "allowModelOverride": z.boolean().describe(
    "(Optional) Indicates whether the role sku properties (roleProfile.roles.sku) specified in the model/template should override the role instance count and vm size specified in the .cscfg and .csdef respectively.\r\nThe default value is `false`.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "Update mode for the cloud service. Role instances are allocated to update domains when the service is deployed. Updates can be initiated manually in each update domain or initiated automatically in all update domains.\r\nPossible Values are <br /><br />**Auto**<br /><br />**Manual** <br /><br />**Simultaneous**<br /><br />\r\nIf not specified, the default value is Auto. If set to Manual, PUT UpdateDomain must be called to apply the update. If set to Auto, the update is automatically applied to each update domain in sequence.",
  ).nullish(),
  "roleProfile": CloudServiceRoleProfile.describe(
    "Describes the role profile for the cloud service.",
  ).nullish(),
  "osProfile": CloudServiceOsProfile.describe(
    "Describes the OS profile for the cloud service.",
  ).nullish(),
  "networkProfile": CloudServiceNetworkProfile.describe(
    "Network Profile for the cloud service.",
  ).nullish(),
  "extensionProfile": CloudServiceExtensionProfile.describe(
    "Describes a cloud service extension profile.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "uniqueId": z.string().describe(
    "The unique identifier for the cloud service.",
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

const CloudService = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": CloudServiceProperties.describe("Cloud service properties")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "List of logical availability zone of the resource. List should contain only 1 zone where cloud service should be provisioned. This field is optional.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CloudServicePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the cloud-service (path parameter cloudServiceName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": CloudServicePropertiesInput.describe("Cloud service properties")
    .nullish(),
  "zones": z.array(z.string()).describe(
    "List of logical availability zone of the resource. List should contain only 1 zone where cloud service should be provisioned. This field is optional.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/cloudServices. Registered at `@swamp/azure/compute/cloud-service`. */
export const model = {
  type: "@swamp/azure/compute/cloud-service",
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
      description: "Microsoft.Compute/cloudServices as last read from Azure",
      schema: CloudService,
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
      description: "A cloud-service found by list, named from its ARM ID",
      schema: CloudService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Display information about a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-service resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
    "deleteInstances": {
      description: "Deletes role instances in a cloud service.",
      arguments: z.object({
        "roleInstances": z.array(z.string()).describe(
          "List of cloud service role instance names. Value of '*' will signify all role instances of the cloud service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteInstances"],
          "deleteInstances",
          args,
          true,
        ),
    },
    "getInstanceView": {
      description: "Gets the status of a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInstanceView"],
          "getInstanceView",
          args,
          false,
        ),
    },
    "powerOff": {
      description:
        "Power off the cloud service. Note that resources are still attached and you are getting charged for the resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "rebuild": {
      description:
        "Rebuild Role Instances reinstalls the operating system on instances of web roles or worker roles and initializes the storage resources that are used by them. If you do not want to initialize storage resources, you can use Reimage Role Instances.",
      arguments: z.object({
        "roleInstances": z.array(z.string()).describe(
          "List of cloud service role instance names. Value of '*' will signify all role instances of the cloud service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rebuild"], "rebuild", args, true),
    },
    "reimage": {
      description:
        "Reimage asynchronous operation reinstalls the operating system on instances of web roles or worker roles.",
      arguments: z.object({
        "roleInstances": z.array(z.string()).describe(
          "List of cloud service role instance names. Value of '*' will signify all role instances of the cloud service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "restart": {
      description: "Restarts one or more role instances in a cloud service.",
      arguments: z.object({
        "roleInstances": z.array(z.string()).describe(
          "List of cloud service role instance names. Value of '*' will signify all role instances of the cloud service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Starts the cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
  },
};
