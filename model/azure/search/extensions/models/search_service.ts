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

// Auto-generated extension model for @swamp/azure/search/search-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Search/searchServices.
 *
 * Describes an Azure AI Search service and its current state.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
      "2015-02-28",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
      "2015-02-28",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
      "2015-02-28",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Search/searchServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "adminKeysGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/listAdminKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
      "2015-02-28",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "regenerate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/regenerateAdminKey/{keyKind}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "pathArgs": {
      "keyKind": "keyKind",
    },
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "listBySearchService": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/listQueryKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "queryKeysDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/deleteQueryKey/{key}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "pathArgs": {
      "key": "key",
    },
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
    ],
  },
  "listSupported": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "listBySearchServiceGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/listQueryKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-19",
      "2015-02-28",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "queryKeysCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/createQueryKey/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "pathArgs": {
      "name": "nameArg",
    },
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Search",
    "resourceType": "searchServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "searchServiceName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.endpoint",
        "2025-05-01",
        null,
      ],
      [
        "properties.computeType",
        "2025-05-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-03-13",
        null,
      ],
      [
        "properties.networkRuleSet",
        "2020-03-13",
        null,
      ],
      [
        "properties.networkRuleSet.ipRules",
        "2020-03-13",
        null,
      ],
      [
        "properties.networkRuleSet.ipRules[].value",
        "2020-03-13",
        null,
      ],
      [
        "properties.networkRuleSet.bypass",
        "2025-05-01",
        null,
      ],
      [
        "properties.dataExfiltrationProtections",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk",
        "2022-09-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.enforcement",
        "2022-09-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.keyVaultKeyName",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.keyVaultKeyVersion",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.keyVaultUri",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.identity",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.accessCredentials",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.accessCredentials.applicationId",
        "2025-05-01",
        null,
      ],
      [
        "properties.encryptionWithCmk.serviceLevelEncryptionKey.accessCredentials.applicationSecret",
        "2025-05-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2022-09-01",
        null,
      ],
      [
        "properties.authOptions",
        "2022-09-01",
        null,
      ],
      [
        "properties.authOptions.apiKeyOnly",
        "2022-09-01",
        null,
      ],
      [
        "properties.authOptions.aadOrApiKey",
        "2022-09-01",
        null,
      ],
      [
        "properties.authOptions.aadOrApiKey.aadAuthFailureMode",
        "2022-09-01",
        null,
      ],
      [
        "properties.semanticSearch",
        "2023-11-01",
        null,
      ],
      [
        "properties.knowledgeRetrieval",
        "2026-11-01",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.upgradeAvailable",
        "2025-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpRuleInput = z.object({
  "value": z.string().describe(
    "Value corresponding to a single IPv4 address (eg., 123.1.2.3) or an IP range in CIDR format (eg., 123.1.2.3/24) to be allowed.",
  ).nullish(),
});

const NetworkRuleSetInput = z.object({
  "ipRules": z.array(IpRuleInput).describe(
    "A list of IP restriction rules that defines the inbound network(s) with allowing access to the search service endpoint. At the meantime, all other public IP networks are blocked by the firewall. These restriction rules are applied only when the 'publicNetworkAccess' of the search service is 'enabled'; otherwise, traffic over public interface is not allowed even with any public IP rules, and private endpoint connections would be the exclusive access method.",
  ).nullish(),
  "bypass": z.string().describe(
    "Possible origins of inbound traffic that can bypass the rules defined in the 'ipRules' section. Known values: None, AzurePortal, AzureServices.",
  ).nullish(),
});

const DataIdentityInput = z.looseObject({
  "@odata.type": z.string().describe(
    "A URI fragment specifying the type of identity.",
  ),
});

const AzureActiveDirectoryApplicationCredentialsInput = z.object({
  "applicationId": z.string().describe(
    "The application (client) ID of an App Registration in the tenant.",
  ).nullish(),
  "applicationSecret": z.string().meta({ sensitive: true }).describe(
    "An AAD client secret that was generated for the App Registration used to authenticate with Azure Key Vault.",
  ).nullish(),
});

const SearchResourceEncryptionKeyInput = z.object({
  "keyVaultKeyName": z.string().describe(
    "The name of your Azure Key Vault key to be used to encrypt your data at rest.",
  ).nullish(),
  "keyVaultKeyVersion": z.string().describe(
    "The version of your Azure Key Vault key to be used to encrypt your data at rest.",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "The URI of your Azure Key Vault, also referred to as DNS name, that contains the key to be used to encrypt your data at rest. An example URI might be `https://my-keyvault-name.vault.azure.net`.",
  ).nullish(),
  "identity": DataIdentityInput.nullable().describe(
    'An explicit managed identity to use for this encryption key. If not specified and the access credentials property is null, the system-assigned managed identity is used. On update to the resource, if the explicit identity is unspecified, it remains unchanged. If "none" is specified, the value of this property is cleared.',
  ).nullish(),
  "accessCredentials": AzureActiveDirectoryApplicationCredentialsInput.describe(
    "Optional Azure Active Directory credentials used for accessing your Azure Key Vault. Not required if using managed identity instead.",
  ).nullish(),
});

const EncryptionWithCmkInput = z.object({
  "enforcement": z.enum(["Disabled", "Enabled", "Unspecified"]).describe(
    "Describes how a search service should enforce compliance if it finds objects that aren't encrypted with the customer-managed key.",
  ).nullish(),
  "serviceLevelEncryptionKey": SearchResourceEncryptionKeyInput.describe(
    "Describes the customer-managed key configuration for encrypting the search service.",
  ).nullish(),
});

const DataPlaneAadOrApiKeyAuthOptionInput = z.object({
  "aadAuthFailureMode": z.enum(["http403", "http401WithBearerChallenge"])
    .describe(
      "Describes what response the data plane API of a search service would send for requests that failed authentication.",
    ).nullish(),
});

const DataPlaneAuthOptionsInput = z.object({
  "apiKeyOnly": z.unknown().describe(
    "Indicates that only the API key can be used for authentication.",
  ).nullish(),
  "aadOrApiKey": DataPlaneAadOrApiKeyAuthOptionInput.describe(
    "Indicates that either the API key or an access token from a Microsoft Entra ID tenant can be used for authentication.",
  ).nullish(),
});

const SearchServicePropertiesInput = z.object({
  "replicaCount": z.number().int().describe(
    "The number of replicas in the dedicated search service. If specified, it must be a value between 1 and 12 inclusive for standard SKUs or between 1 and 3 inclusive for basic SKU.",
  ).nullish(),
  "partitionCount": z.number().int().describe(
    "The number of partitions in the dedicated search service; if specified, it can be 1, 2, 3, 4, 6, or 12. Values greater than 1 are only valid for standard SKUs. For 'standard3' services with hostingMode set to 'highDensity', the allowed values are between 1 and 3.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The endpoint of the Azure AI Search service.",
  ).nullish(),
  "hostingMode": z.enum(["Default", "HighDensity"]).describe(
    "Applicable only for the standard3 SKU. You can set this property to enable up to 3 high density partitions that allow up to 1000 indexes, which is much higher than the maximum indexes allowed for any other SKU. For the standard3 SKU, the value is either 'Default' or 'HighDensity'. For all other SKUs, this value must be 'Default'.",
  ).nullish(),
  "computeType": z.string().describe(
    "Configure this property to support the search service using either the Default Compute or Azure Confidential Compute. Known values: Default, Confidential.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "This value can be set to 'Enabled' to avoid breaking changes on existing customer resources and templates. If set to 'Disabled', traffic over public interface is not allowed, and private endpoint connections would be the exclusive access method. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "networkRuleSet": NetworkRuleSetInput.describe(
    "Network specific rules that determine how the Azure AI Search service may be reached.",
  ).nullish(),
  "dataExfiltrationProtections": z.array(z.string()).describe(
    "A list of data exfiltration scenarios that are explicitly disallowed for the search service. Currently, the only supported value is 'All' to disable all possible data export scenarios with more fine grained controls planned for the future.",
  ).nullish(),
  "encryptionWithCmk": EncryptionWithCmkInput.describe(
    "Specifies any policy regarding encryption of resources (such as indexes) using customer manager keys within a search service.",
  ).nullish(),
  "disableLocalAuth": z.boolean().nullable().describe(
    "When set to true, calls to the search service will not be permitted to utilize API keys for authentication. This cannot be set to true if 'dataPlaneAuthOptions' are defined.",
  ).nullish(),
  "authOptions": DataPlaneAuthOptionsInput.describe(
    "Defines the options for how the data plane API of a search service authenticates requests. This cannot be set if 'disableLocalAuth' is set to true.",
  ).nullish(),
  "semanticSearch": z.string().nullable().describe(
    "Specifies the availability and billing plan for semantic search on the Azure AI Search service. This configuration is only available for certain pricing tiers in certain regions.",
  ).nullish(),
  "knowledgeRetrieval": z.string().nullable().describe(
    "Specifies the billing plan for agentic retrieval on the Azure AI Search service. This configuration is only available for certain pricing tiers in certain regions.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullable().describe(
    "Defines the level of reuse for the auto-generated domain name label for the search service (e.g. myservice-<uniqueId>.search.windows.net). If not specified, no auto-generated domain name label is created for the search service. Set at create; cannot change.",
  ).nullish(),
  "upgradeAvailable": z.string().describe(
    "Indicates if the search service has an upgrade available. Known values: notAvailable, available.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The SKU of the search service. Valid values include: 'free': Shared service. 'basic': Dedicated service with up to 3 replicas. 'standard': Dedicated service with up to 12 partitions and 12 replicas. 'standard2': Similar to standard, but with more capacity per search unit. 'standard3': The largest Standard offering with up to 12 partitions and 12 replicas (or up to 3 partitions with more indexes if you also set the hostingMode property to 'highDensity'). 'storage_optimized_l1': Supports 1TB per partition, up to 12 partitions. 'storage_optimized_l2': Supports 2TB per partition, up to 12 partitions. 'serverless': Serverless tier with auto-scaling capabilities. Known values: free, basic, standard, standard2, standard3, storage_optimized_l1, storage_optimized_l2, serverless.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an identity created by the system and a set of user assigned identities. The type 'None' will remove all identities from the service. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource IDs in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const IpRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "ipRules": z.array(IpRuleCreate).nullish(),
  "bypass": z.string().nullish(),
});

const DataNoneIdentityCreate: z.ZodType = z.object({
  "@odata.type": z.literal("#Microsoft.Azure.Search.DataNoneIdentity"),
});

const DataUserAssignedIdentityCreate: z.ZodType = z.object({
  "@odata.type": z.literal("#Microsoft.Azure.Search.DataUserAssignedIdentity"),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const DataIdentityCreate: z.ZodType = z.union([
  DataNoneIdentityCreate,
  DataUserAssignedIdentityCreate,
  z.object({
    "@odata.type": z.string().nullish(),
  }),
]);

const AzureActiveDirectoryApplicationCredentialsCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "applicationSecret": z.string().nullish(),
});

const SearchResourceEncryptionKeyCreate: z.ZodType = z.object({
  "keyVaultKeyName": z.string().nullish(),
  "keyVaultKeyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "identity": DataIdentityCreate.nullable().nullish(),
  "accessCredentials": AzureActiveDirectoryApplicationCredentialsCreate
    .nullish(),
});

const EncryptionWithCmkCreate: z.ZodType = z.object({
  "enforcement": z.string().nullish(),
  "serviceLevelEncryptionKey": SearchResourceEncryptionKeyCreate.nullish(),
});

const DataPlaneAadOrApiKeyAuthOptionCreate: z.ZodType = z.object({
  "aadAuthFailureMode": z.string().nullish(),
});

const DataPlaneAuthOptionsCreate: z.ZodType = z.object({
  "apiKeyOnly": z.unknown().nullish(),
  "aadOrApiKey": DataPlaneAadOrApiKeyAuthOptionCreate.nullish(),
});

const SearchServicePropertiesCreate: z.ZodType = z.object({
  "replicaCount": z.number().int().nullish(),
  "partitionCount": z.number().int().nullish(),
  "endpoint": z.string().nullish(),
  "hostingMode": z.string().nullish(),
  "computeType": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleSet": NetworkRuleSetCreate.nullish(),
  "dataExfiltrationProtections": z.array(z.string()).nullish(),
  "encryptionWithCmk": EncryptionWithCmkCreate.nullish(),
  "disableLocalAuth": z.boolean().nullable().nullish(),
  "authOptions": DataPlaneAuthOptionsCreate.nullish(),
  "semanticSearch": z.string().nullable().nullish(),
  "knowledgeRetrieval": z.string().nullable().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullable().nullish(),
  "upgradeAvailable": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const IpRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "ipRules": z.array(IpRuleUpdate).nullish(),
  "bypass": z.string().nullish(),
});

const DataNoneIdentityUpdate: z.ZodType = z.object({
  "@odata.type": z.literal("#Microsoft.Azure.Search.DataNoneIdentity"),
});

const DataUserAssignedIdentityUpdate: z.ZodType = z.object({
  "@odata.type": z.literal("#Microsoft.Azure.Search.DataUserAssignedIdentity"),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const DataIdentityUpdate: z.ZodType = z.union([
  DataNoneIdentityUpdate,
  DataUserAssignedIdentityUpdate,
  z.object({
    "@odata.type": z.string().nullish(),
  }),
]);

const AzureActiveDirectoryApplicationCredentialsUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "applicationSecret": z.string().nullish(),
});

const SearchResourceEncryptionKeyUpdate: z.ZodType = z.object({
  "keyVaultKeyName": z.string().nullish(),
  "keyVaultKeyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "identity": DataIdentityUpdate.nullable().nullish(),
  "accessCredentials": AzureActiveDirectoryApplicationCredentialsUpdate
    .nullish(),
});

const EncryptionWithCmkUpdate: z.ZodType = z.object({
  "enforcement": z.string().nullish(),
  "serviceLevelEncryptionKey": SearchResourceEncryptionKeyUpdate.nullish(),
});

const DataPlaneAadOrApiKeyAuthOptionUpdate: z.ZodType = z.object({
  "aadAuthFailureMode": z.string().nullish(),
});

const DataPlaneAuthOptionsUpdate: z.ZodType = z.object({
  "apiKeyOnly": z.unknown().nullish(),
  "aadOrApiKey": DataPlaneAadOrApiKeyAuthOptionUpdate.nullish(),
});

const SearchServicePropertiesUpdate: z.ZodType = z.object({
  "replicaCount": z.number().int().nullish(),
  "partitionCount": z.number().int().nullish(),
  "endpoint": z.string().nullish(),
  "hostingMode": z.string().nullish(),
  "computeType": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleSet": NetworkRuleSetUpdate.nullish(),
  "dataExfiltrationProtections": z.array(z.string()).nullish(),
  "encryptionWithCmk": EncryptionWithCmkUpdate.nullish(),
  "disableLocalAuth": z.boolean().nullable().nullish(),
  "authOptions": DataPlaneAuthOptionsUpdate.nullish(),
  "semanticSearch": z.string().nullable().nullish(),
  "knowledgeRetrieval": z.string().nullable().nullish(),
  "upgradeAvailable": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const IpRule = z.looseObject({
  "value": z.string().describe(
    "Value corresponding to a single IPv4 address (eg., 123.1.2.3) or an IP range in CIDR format (eg., 123.1.2.3/24) to be allowed.",
  ).nullish(),
});

const NetworkRuleSet = z.looseObject({
  "ipRules": z.array(IpRule).describe(
    "A list of IP restriction rules that defines the inbound network(s) with allowing access to the search service endpoint. At the meantime, all other public IP networks are blocked by the firewall. These restriction rules are applied only when the 'publicNetworkAccess' of the search service is 'enabled'; otherwise, traffic over public interface is not allowed even with any public IP rules, and private endpoint connections would be the exclusive access method.",
  ).nullish(),
  "bypass": z.string().describe(
    "Possible origins of inbound traffic that can bypass the rules defined in the 'ipRules' section.",
  ).nullish(),
});

const DataIdentity = z.looseObject({
  "@odata.type": z.string().describe(
    "A URI fragment specifying the type of identity.",
  ).nullish(),
});

const AzureActiveDirectoryApplicationCredentials = z.looseObject({
  "applicationId": z.string().describe(
    "The application (client) ID of an App Registration in the tenant.",
  ).nullish(),
  "applicationSecret": z.string().meta({ sensitive: true }).describe(
    "An AAD client secret that was generated for the App Registration used to authenticate with Azure Key Vault.",
  ).nullish(),
});

const SearchResourceEncryptionKey = z.looseObject({
  "keyVaultKeyName": z.string().describe(
    "The name of your Azure Key Vault key to be used to encrypt your data at rest.",
  ).nullish(),
  "keyVaultKeyVersion": z.string().describe(
    "The version of your Azure Key Vault key to be used to encrypt your data at rest.",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "The URI of your Azure Key Vault, also referred to as DNS name, that contains the key to be used to encrypt your data at rest. An example URI might be `https://my-keyvault-name.vault.azure.net`.",
  ).nullish(),
  "identity": DataIdentity.nullable().describe(
    'An explicit managed identity to use for this encryption key. If not specified and the access credentials property is null, the system-assigned managed identity is used. On update to the resource, if the explicit identity is unspecified, it remains unchanged. If "none" is specified, the value of this property is cleared.',
  ).nullish(),
  "accessCredentials": AzureActiveDirectoryApplicationCredentials.describe(
    "Optional Azure Active Directory credentials used for accessing your Azure Key Vault. Not required if using managed identity instead.",
  ).nullish(),
});

const EncryptionWithCmk = z.looseObject({
  "enforcement": z.string().describe(
    "Describes how a search service should enforce compliance if it finds objects that aren't encrypted with the customer-managed key.",
  ).nullish(),
  "encryptionComplianceStatus": z.string().describe(
    "Returns the status of search service compliance with respect to non-CMK-encrypted objects. If a service has more than one unencrypted object, and enforcement is enabled, the service is marked as noncompliant.",
  ).nullish(),
  "serviceLevelEncryptionKey": SearchResourceEncryptionKey.describe(
    "Describes the customer-managed key configuration for encrypting the search service.",
  ).nullish(),
});

const DataPlaneAadOrApiKeyAuthOption = z.looseObject({
  "aadAuthFailureMode": z.string().describe(
    "Describes what response the data plane API of a search service would send for requests that failed authentication.",
  ).nullish(),
});

const DataPlaneAuthOptions = z.looseObject({
  "apiKeyOnly": z.unknown().describe(
    "Indicates that only the API key can be used for authentication.",
  ).nullish(),
  "aadOrApiKey": DataPlaneAadOrApiKeyAuthOption.describe(
    "Indicates that either the API key or an access token from a Microsoft Entra ID tenant can be used for authentication.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesPrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "The resource ID of the private endpoint resource from Microsoft.Network provider.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionState = z
  .looseObject({
    "status": z.string().describe(
      "Status of the the private link service connection. Valid values are Pending, Approved, Rejected, or Disconnected.",
    ).nullish(),
    "description": z.string().describe(
      "The description for the private link service connection state.",
    ).nullish(),
    "actionsRequired": z.string().describe(
      "A description of any extra actions that may be required.",
    ).nullish(),
  });

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointConnectionPropertiesPrivateEndpoint
    .describe("The private endpoint resource from Microsoft.Network provider.")
    .nullish(),
  "privateLinkServiceConnectionState":
    PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionState
      .describe(
        "Describes the current state of an existing Azure Private Link service connection to the private endpoint.",
      ).nullish(),
  "groupId": z.string().describe(
    "The group ID of the Azure resource for which the private link service is for.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service connection. Valid values are Updating, Deleting, Failed, Succeeded, Incomplete, or Canceled.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection to the Azure AI Search service with the specified resource group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Describes the properties of an existing private endpoint connection to the Azure AI Search service.",
  ).nullish(),
});

const SharedPrivateLinkResourceProperties = z.looseObject({
  "privateLinkResourceId": z.string().describe(
    "The resource ID of the resource the shared private link resource is for.",
  ).nullish(),
  "groupId": z.string().describe(
    "The group ID from the provider of resource the shared private link resource is for.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The message for requesting approval of the shared private link resource.",
  ).nullish(),
  "resourceRegion": z.string().describe(
    "Optional. Can be used to specify the Azure Resource Manager location of the resource for which a shared private link is being created. This is only required for those resources whose DNS configuration are regional (such as Azure Kubernetes Service).",
  ).nullish(),
  "status": z.string().describe(
    "Status of the shared private link resource. Valid values are Pending, Approved, Rejected or Disconnected.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the shared private link resource. Valid values are Updating, Deleting, Failed, Succeeded or Incomplete.",
  ).nullish(),
});

const SharedPrivateLinkResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the shared private link resource managed by the Azure AI Search service within the specified resource group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedPrivateLinkResourceProperties.describe(
    "Describes the properties of a shared private link resource managed by the Azure AI Search service.",
  ).nullish(),
});

const SearchServiceProperties = z.looseObject({
  "replicaCount": z.number().int().describe(
    "The number of replicas in the dedicated search service. If specified, it must be a value between 1 and 12 inclusive for standard SKUs or between 1 and 3 inclusive for basic SKU.",
  ).nullish(),
  "partitionCount": z.number().int().describe(
    "The number of partitions in the dedicated search service; if specified, it can be 1, 2, 3, 4, 6, or 12. Values greater than 1 are only valid for standard SKUs. For 'standard3' services with hostingMode set to 'highDensity', the allowed values are between 1 and 3.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The endpoint of the Azure AI Search service.",
  ).nullish(),
  "hostingMode": z.string().describe(
    "Applicable only for the standard3 SKU. You can set this property to enable up to 3 high density partitions that allow up to 1000 indexes, which is much higher than the maximum indexes allowed for any other SKU. For the standard3 SKU, the value is either 'Default' or 'HighDensity'. For all other SKUs, this value must be 'Default'.",
  ).nullish(),
  "computeType": z.string().describe(
    "Configure this property to support the search service using either the Default Compute or Azure Confidential Compute.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "This value can be set to 'Enabled' to avoid breaking changes on existing customer resources and templates. If set to 'Disabled', traffic over public interface is not allowed, and private endpoint connections would be the exclusive access method.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the search service. Possible values include: 'running': The search service is running and no provisioning operations are underway. 'provisioning': The search service is being provisioned or scaled up or down. 'deleting': The search service is being deleted. 'degraded': The search service is degraded. This can occur when the underlying search units are not healthy. The search service is most likely operational, but performance might be slow and some requests might be dropped. 'disabled': The search service is disabled. In this state, the service will reject all API requests. 'error': The search service is in an error state. 'stopped': The search service is in a subscription that's disabled. If your service is in the degraded, disabled, or error states, it means the Azure AI Search team is actively investigating the underlying issue. Dedicated services in these states are still chargeable based on the number of search units provisioned.",
  ).nullish(),
  "statusDetails": z.string().describe(
    "The details of the search service status.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The state of the last provisioning operation performed on the search service. Provisioning is an intermediate state that occurs while service capacity is being established. After capacity is set up, provisioningState changes to either 'Succeeded' or 'Failed'. Client applications can poll provisioning status (the recommended polling interval is from 30 seconds to one minute) by using the Get Search Service operation to see when an operation is completed. If you are using the free service, this value tends to come back as 'Succeeded' directly in the call to Create search service. This is because the free service uses capacity that is already set up.",
  ).nullish(),
  "networkRuleSet": NetworkRuleSet.describe(
    "Network specific rules that determine how the Azure AI Search service may be reached.",
  ).nullish(),
  "dataExfiltrationProtections": z.array(z.string()).describe(
    "A list of data exfiltration scenarios that are explicitly disallowed for the search service. Currently, the only supported value is 'All' to disable all possible data export scenarios with more fine grained controls planned for the future.",
  ).nullish(),
  "encryptionWithCmk": EncryptionWithCmk.describe(
    "Specifies any policy regarding encryption of resources (such as indexes) using customer manager keys within a search service.",
  ).nullish(),
  "disableLocalAuth": z.boolean().nullable().describe(
    "When set to true, calls to the search service will not be permitted to utilize API keys for authentication. This cannot be set to true if 'dataPlaneAuthOptions' are defined.",
  ).nullish(),
  "authOptions": DataPlaneAuthOptions.describe(
    "Defines the options for how the data plane API of a search service authenticates requests. This cannot be set if 'disableLocalAuth' is set to true.",
  ).nullish(),
  "semanticSearch": z.string().nullable().describe(
    "Specifies the availability and billing plan for semantic search on the Azure AI Search service. This configuration is only available for certain pricing tiers in certain regions.",
  ).nullish(),
  "knowledgeRetrieval": z.string().nullable().describe(
    "Specifies the billing plan for agentic retrieval on the Azure AI Search service. This configuration is only available for certain pricing tiers in certain regions.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections to the Azure AI Search service.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullable().describe(
    "Defines the level of reuse for the auto-generated domain name label for the search service (e.g. myservice-<uniqueId>.search.windows.net). If not specified, no auto-generated domain name label is created for the search service.",
  ).nullish(),
  "sharedPrivateLinkResources": z.array(SharedPrivateLinkResource).describe(
    "The list of shared private link resources managed by the Azure AI Search service.",
  ).nullish(),
  "eTag": z.string().describe(
    "A system generated property representing the service's etag that can be for optimistic concurrency control during updates.",
  ).nullish(),
  "upgradeAvailable": z.string().describe(
    "Indicates if the search service has an upgrade available.",
  ).nullish(),
  "serviceUpgradedAt": z.string().describe(
    "The date and time the search service was last upgraded. This field will be null until the service gets upgraded for the first time.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The SKU of the search service. Valid values include: 'free': Shared service. 'basic': Dedicated service with up to 3 replicas. 'standard': Dedicated service with up to 12 partitions and 12 replicas. 'standard2': Similar to standard, but with more capacity per search unit. 'standard3': The largest Standard offering with up to 12 partitions and 12 replicas (or up to 3 partitions with more indexes if you also set the hostingMode property to 'highDensity'). 'storage_optimized_l1': Supports 1TB per partition, up to 12 partitions. 'storage_optimized_l2': Supports 2TB per partition, up to 12 partitions. 'serverless': Serverless tier with auto-scaling capabilities.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the system-assigned identity of the search service.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system-assigned identity of the search service.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an identity created by the system and a set of user assigned identities. The type 'None' will remove all identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource IDs in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SearchService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Azure AI Search service associated with the specified resource group.",
  ).nullish(),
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
  "properties": SearchServiceProperties.describe(
    "Properties of the search service.",
  ).nullish(),
  "sku": Sku.describe(
    "The SKU of the search service, which determines price tier and capacity limits. This property is required when creating a new search service.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SearchServicePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SearchServicePropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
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
    "Name of the search-service (path parameter searchServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SearchServicePropertiesInput.describe(
    "Properties of the search service.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The SKU of the search service, which determines price tier and capacity limits. This property is required when creating a new search service.",
  ).nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Search/searchServices. Registered at `@swamp/azure/search/search-service`. */
export const model = {
  type: "@swamp/azure/search/search-service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listBySearchServiceGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: queryKeysCreate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Search/searchServices as last read from Azure",
      schema: SearchService,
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
      description: "A search-service found by list, named from its ARM ID",
      schema: SearchService,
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
        "Create the search-service, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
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
      description:
        "Gets the search service with the given name in the given resource group.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the search-service is gone.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing search service in the given resource group.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a search service in the given resource group, along with its associated resources.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List search-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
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
    "adminKeysGet": {
      description:
        "Gets the primary and secondary admin API keys for the specified Azure AI Search service.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["adminKeysGet"],
          "adminKeysGet",
          args,
          true,
          "secretResult",
        ),
    },
    "regenerate": {
      description:
        "Regenerates either the primary or secondary admin API key. You can only regenerate one key at a time.",
      arguments: z.object({
        "keyKind": z.string().describe("Path parameter keyKind."),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerate"],
          "regenerate",
          args,
          true,
          "secretResult",
        ),
    },
    "listBySearchService": {
      description:
        "Returns the list of query API keys for the given Azure AI Search service.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySearchService"],
          "listBySearchService",
          args,
          false,
        ),
    },
    "queryKeysDelete": {
      description:
        "Deletes the specified query key. Unlike admin keys, query keys are not regenerated. The process for regenerating a query key is to delete and then recreate it.",
      arguments: z.object({
        "key": z.string().describe("Path parameter key."),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryKeysDelete"],
          "queryKeysDelete",
          args,
          true,
        ),
    },
    "upgrade": {
      description:
        "Upgrades the Azure AI Search service to the latest version available.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgrade"],
          "upgrade",
          args,
          true,
          "secretResult",
        ),
    },
    "listSupported": {
      description:
        "Gets a list of all supported private link resource types for the given service.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSupported"],
          "listSupported",
          args,
          false,
        ),
    },
    "listBySearchServiceGet": {
      description:
        "Returns the list of query API keys for the given Azure Cognitive Search service.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySearchServiceGet"],
          "listBySearchServiceGet",
          args,
          false,
        ),
    },
    "queryKeysCreate": {
      description:
        "Generates a new query key for the specified search service. You can create up to 50 query keys per service.",
      arguments: z.object({
        "nameArg": z.string().describe("Path parameter name."),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryKeysCreate"],
          "queryKeysCreate",
          args,
          true,
        ),
    },
  },
};
