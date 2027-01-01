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

// Auto-generated extension model for @swamp/azure/botservice/bot-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService/botServices.
 *
 * Bot resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BotService/botServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "createSignInUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/createEmailSignInUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
    ],
  },
  "listByBotResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BotService",
    "resourceType": "botServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-15-preview",
        null,
      ],
      [
        "properties.allSettings",
        "2021-03-01",
        null,
      ],
      [
        "properties.parameters",
        "2021-03-01",
        null,
      ],
      [
        "properties.manifestUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.msaAppType",
        "2021-03-01",
        null,
      ],
      [
        "properties.msaAppTenantId",
        "2021-03-01",
        null,
      ],
      [
        "properties.msaAppMSIResourceId",
        "2021-03-01",
        null,
      ],
      [
        "properties.isCmekEnabled",
        "2020-06-02",
        null,
      ],
      [
        "properties.cmekKeyVaultUrl",
        "2020-06-02",
        null,
      ],
      [
        "properties.tenantId",
        "2021-03-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-03-01",
        null,
      ],
      [
        "properties.isStreamingSupported",
        "2021-03-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-03-01",
        null,
      ],
      [
        "properties.schemaTransformationVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.storageResourceId",
        "2021-03-01",
        null,
      ],
      [
        "properties.openWithHint",
        "2021-03-01",
        null,
      ],
      [
        "properties.appPasswordHint",
        "2021-03-01",
        null,
      ],
      [
        "properties.publishingCredentials",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BotPropertiesInput = z.object({
  "displayName": z.string().describe("The Name of the bot"),
  "description": z.string().describe("The description of the bot").nullish(),
  "iconUrl": z.string().describe("The Icon Url of the bot").nullish(),
  "endpoint": z.string().nullable().describe("The bot's endpoint"),
  "allSettings": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource all settings defined as key/value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource parameters defined as key/value pairs.",
  ).nullish(),
  "manifestUrl": z.string().describe("The bot's manifest url").nullish(),
  "msaAppType": z.string().describe(
    "Microsoft App Type for the bot Known values: UserAssignedMSI, SingleTenant, MultiTenant.",
  ).nullish(),
  "msaAppId": z.string().describe(
    "Microsoft App Id for the bot Set at create; cannot change.",
  ),
  "msaAppTenantId": z.string().describe(
    "Microsoft App Tenant Id for the bot Set at create; cannot change.",
  ).nullish(),
  "msaAppMSIResourceId": z.string().describe(
    "Microsoft App Managed Identity Resource Id for the bot",
  ).nullish(),
  "developerAppInsightKey": z.string().describe("The Application Insights key")
    .nullish(),
  "developerAppInsightsApiKey": z.string().describe(
    "The Application Insights Api Key",
  ).nullish(),
  "developerAppInsightsApplicationId": z.string().describe(
    "The Application Insights App Id",
  ).nullish(),
  "luisAppIds": z.array(z.string()).describe("Collection of LUIS App Ids")
    .nullish(),
  "luisKey": z.string().describe("The LUIS Key").nullish(),
  "isCmekEnabled": z.boolean().describe("Whether Cmek is enabled").nullish(),
  "cmekKeyVaultUrl": z.string().describe("The CMK Url").nullish(),
  "tenantId": z.string().describe(
    "The Tenant Id for the bot Set at create; cannot change.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether the bot is in an isolated network Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "isStreamingSupported": z.boolean().describe(
    "Whether the bot is streaming supported",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Opt-out of local authentication and ensure only MSI and AAD can be used exclusively for authentication.",
  ).nullish(),
  "schemaTransformationVersion": z.string().nullable().describe(
    "The channel schema transformation version for the bot",
  ).nullish(),
  "storageResourceId": z.string().describe("The storage resourceId for the bot")
    .nullish(),
  "openWithHint": z.string().describe(
    "The hint to browser (e.g. protocol handler) on how to open the bot for authoring",
  ).nullish(),
  "appPasswordHint": z.string().describe(
    "The hint (e.g. keyVault secret resourceId) on how to fetch the app secret",
  ).nullish(),
  "publishingCredentials": z.string().describe(
    "Publishing credentials of the resource",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The sku name Known values: F0, S1."),
});

const BotPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "iconUrl": z.string().nullish(),
  "endpoint": z.string().nullable().nullish(),
  "allSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "manifestUrl": z.string().nullish(),
  "msaAppType": z.string().nullish(),
  "msaAppId": z.string().nullish(),
  "msaAppTenantId": z.string().nullish(),
  "msaAppMSIResourceId": z.string().nullish(),
  "developerAppInsightKey": z.string().nullish(),
  "developerAppInsightsApiKey": z.string().nullish(),
  "developerAppInsightsApplicationId": z.string().nullish(),
  "luisAppIds": z.array(z.string()).nullish(),
  "luisKey": z.string().nullish(),
  "isCmekEnabled": z.boolean().nullish(),
  "cmekKeyVaultUrl": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "isStreamingSupported": z.boolean().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "schemaTransformationVersion": z.string().nullable().nullish(),
  "storageResourceId": z.string().nullish(),
  "openWithHint": z.string().nullish(),
  "appPasswordHint": z.string().nullish(),
  "publishingCredentials": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const BotPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "iconUrl": z.string().nullish(),
  "endpoint": z.string().nullable().nullish(),
  "allSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "manifestUrl": z.string().nullish(),
  "msaAppType": z.string().nullish(),
  "msaAppMSIResourceId": z.string().nullish(),
  "developerAppInsightKey": z.string().nullish(),
  "developerAppInsightsApiKey": z.string().nullish(),
  "developerAppInsightsApplicationId": z.string().nullish(),
  "luisAppIds": z.array(z.string()).nullish(),
  "luisKey": z.string().nullish(),
  "isCmekEnabled": z.boolean().nullish(),
  "cmekKeyVaultUrl": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "isStreamingSupported": z.boolean().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "schemaTransformationVersion": z.string().nullable().nullish(),
  "storageResourceId": z.string().nullish(),
  "openWithHint": z.string().nullish(),
  "appPasswordHint": z.string().nullish(),
  "publishingCredentials": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("Group ids").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection associated with the Azure resource",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const NspAccessRulePropertiesSubscriptionsItem = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of subscription")
    .nullish(),
});

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "perimeterGuid": z.string().describe("Guid of the Network Security Perimeter")
    .nullish(),
  "location": z.string().describe("Location of the Network Security Perimeter")
    .nullish(),
});

const NspAccessRuleProperties = z.looseObject({
  "direction": z.string().describe("Direction of Access Rule").nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Address prefixes in the CIDR format for inbound rules",
  ).nullish(),
  "subscriptions": z.array(NspAccessRulePropertiesSubscriptionsItem).describe(
    "Subscriptions for inbound rules",
  ).nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeter).describe(
    "NetworkSecurityPerimeters for inbound rules",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "FQDN for outbound rules",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Email addresses for outbound rules",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Phone numbers for outbound rules",
  ).nullish(),
});

const NspAccessRule = z.looseObject({
  "name": z.string().describe("Name of the access rule").nullish(),
  "properties": NspAccessRuleProperties.describe("Properties of Access Rule")
    .nullish(),
});

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Type of Issue").nullish(),
  "severity": z.string().describe(
    "Provisioning state of Network Security Perimeter configuration propagation",
  ).nullish(),
  "description": z.string().describe("Description of the issue").nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "ARM IDs of resources that can be associated to the same perimeter to remediate the issue.",
  ).nullish(),
  "suggestedAccessRules": z.array(NspAccessRule).describe(
    "Access rules that can be added to the same profile to remediate the issue.",
  ).nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the issue").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Properties of Provisioning Issue",
  ).nullish(),
});

const ResourceAssociation = z.looseObject({
  "name": z.string().describe("Name of the resource association").nullish(),
  "accessMode": z.string().describe("Access Mode of the resource association")
    .nullish(),
});

const Profile = z.looseObject({
  "name": z.string().describe("Name of the profile").nullish(),
  "accessRulesVersion": z.number().int().describe(
    "Current access rules version",
  ).nullish(),
  "accessRules": z.array(NspAccessRule).describe("List of Access Rules")
    .nullish(),
  "diagnosticSettingsVersion": z.number().int().describe(
    "Current diagnostic settings version",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe("List of log categories")
    .nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "List of Provisioning Issues if any",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "Information about Network Security Perimeter",
  ).nullish(),
  "resourceAssociation": ResourceAssociation.describe(
    "Information about resource association",
  ).nullish(),
  "profile": Profile.describe("Information about profile").nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The resource association Name. Composed of parameter guid and association name.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Properties of the Network Security Perimeter configuration",
  ).nullish(),
});

const BotProperties = z.looseObject({
  "displayName": z.string().describe("The Name of the bot").nullish(),
  "description": z.string().describe("The description of the bot").nullish(),
  "iconUrl": z.string().describe("The Icon Url of the bot").nullish(),
  "endpoint": z.string().nullable().describe("The bot's endpoint").nullish(),
  "endpointVersion": z.string().describe("The bot's endpoint version")
    .nullish(),
  "allSettings": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource all settings defined as key/value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource parameters defined as key/value pairs.",
  ).nullish(),
  "manifestUrl": z.string().describe("The bot's manifest url").nullish(),
  "msaAppType": z.string().describe("Microsoft App Type for the bot").nullish(),
  "msaAppId": z.string().describe("Microsoft App Id for the bot").nullish(),
  "msaAppTenantId": z.string().describe("Microsoft App Tenant Id for the bot")
    .nullish(),
  "msaAppMSIResourceId": z.string().describe(
    "Microsoft App Managed Identity Resource Id for the bot",
  ).nullish(),
  "configuredChannels": z.array(z.string()).describe(
    "Collection of channels for which the bot is configured",
  ).nullish(),
  "enabledChannels": z.array(z.string()).describe(
    "Collection of channels for which the bot is enabled",
  ).nullish(),
  "developerAppInsightKey": z.string().describe("The Application Insights key")
    .nullish(),
  "developerAppInsightsApiKey": z.string().describe(
    "The Application Insights Api Key",
  ).nullish(),
  "developerAppInsightsApplicationId": z.string().describe(
    "The Application Insights App Id",
  ).nullish(),
  "luisAppIds": z.array(z.string()).describe("Collection of LUIS App Ids")
    .nullish(),
  "luisKey": z.string().describe("The LUIS Key").nullish(),
  "isCmekEnabled": z.boolean().describe("Whether Cmek is enabled").nullish(),
  "cmekKeyVaultUrl": z.string().describe("The CMK Url").nullish(),
  "cmekEncryptionStatus": z.string().describe("The CMK encryption status")
    .nullish(),
  "tenantId": z.string().describe("The Tenant Id for the bot").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether the bot is in an isolated network",
  ).nullish(),
  "isStreamingSupported": z.boolean().describe(
    "Whether the bot is streaming supported",
  ).nullish(),
  "isDeveloperAppInsightsApiKeySet": z.boolean().describe(
    "Whether the bot is developerAppInsightsApiKey set",
  ).nullish(),
  "migrationToken": z.string().describe(
    "Token used to migrate non Azure bot to azure subscription",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Opt-out of local authentication and ensure only MSI and AAD can be used exclusively for authentication.",
  ).nullish(),
  "schemaTransformationVersion": z.string().nullable().describe(
    "The channel schema transformation version for the bot",
  ).nullish(),
  "storageResourceId": z.string().describe("The storage resourceId for the bot")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of Private Endpoint Connections configured for the bot",
  ).nullish(),
  "networkSecurityPerimeterConfigurations": z.array(
    NetworkSecurityPerimeterConfiguration,
  ).describe("List of Network Security Perimeter configurations for the bot")
    .nullish(),
  "openWithHint": z.string().describe(
    "The hint to browser (e.g. protocol handler) on how to open the bot for authoring",
  ).nullish(),
  "appPasswordHint": z.string().describe(
    "The hint (e.g. keyVault secret resourceId) on how to fetch the app secret",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
  "publishingCredentials": z.string().describe(
    "Publishing credentials of the resource",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The sku name").nullish(),
  "tier": z.string().describe(
    "Gets the sku tier. This is based on the SKU name.",
  ).nullish(),
});

const Bot = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Bot resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BotProperties.describe(
    "The set of properties specific to bot resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
  "zones": z.array(z.string()).describe("Entity zones").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BotPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BotPropertiesUpdate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the bot-service (path parameter resourceName).",
  ).optional(),
  "properties": BotPropertiesInput.describe(
    "The set of properties specific to bot resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": SkuInput.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource. Known values: sdk, designer, bot, function, azurebot.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
});

/** Swamp extension model for Microsoft.BotService/botServices. Registered at `@swamp/azure/botservice/bot-service`. */
export const model = {
  type: "@swamp/azure/botservice/bot-service",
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
      description: "Microsoft.BotService/botServices as last read from Azure",
      schema: Bot,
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
      description: "A bot-service found by list, named from its ARM ID",
      schema: Bot,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the bot-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a BotService specified by the parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bot-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Bot Service from the resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bot-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "createSignInUrl": {
      description: "Creates an email channel sign in url for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createSignInUrl"],
          "createSignInUrl",
          args,
          true,
        ),
    },
    "listByBotResource": {
      description:
        "Gets the private link resources that need to be created for a Bot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByBotResource"],
          "listByBotResource",
          args,
          false,
        ),
    },
  },
};
