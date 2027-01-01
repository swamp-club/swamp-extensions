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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts.
 *
 * Cognitive Services account is an Azure resource representing the provisioned account, it's type, location and SKU.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CognitiveServices/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
    ],
  },
  "listModels": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/models",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
    ],
  },
  "privateLinkResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
    ],
  },
  "evaluateDeploymentPolicies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/evaluateDeploymentPolicies",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "deployments",
        "wire": "deployments",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "testRaiExternalSafetyProviderCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/testRaiExternalSafetyProvider/{safetyProviderName}",
    "lro": false,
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
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
    "pathArgs": {
      "safetyProviderName": "safetyProviderName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
      "2021-04-30",
      "2017-04-18",
      "2016-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2017-04-18",
        null,
      ],
      [
        "properties.migrationToken",
        "2021-04-30",
        null,
      ],
      [
        "properties.customSubDomainName",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.defaultAction",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.bypass",
        "2024-10-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].value",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].id",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].state",
        "2017-04-18",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].ignoreMissingVnetServiceEndpoint",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyName",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVersion",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVaultUri",
        "2017-04-18",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.identityClientId",
        "2021-04-30",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2017-04-18",
        null,
      ],
      [
        "properties.userOwnedStorage",
        "2017-04-18",
        null,
      ],
      [
        "properties.userOwnedStorage[].resourceId",
        "2017-04-18",
        null,
      ],
      [
        "properties.userOwnedStorage[].identityClientId",
        "2021-04-30",
        null,
      ],
      [
        "properties.amlWorkspace",
        "2024-10-01",
        null,
      ],
      [
        "properties.amlWorkspace.resourceId",
        "2024-10-01",
        null,
      ],
      [
        "properties.amlWorkspace.identityClientId",
        "2024-10-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.qnaRuntimeEndpoint",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.qnaAzureSearchEndpointKey",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.qnaAzureSearchEndpointId",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.statisticsEnabled",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.eventHubConnectionString",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.storageAccountConnectionString",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.aadClientId",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.aadTenantId",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.superUser",
        "2017-04-18",
        null,
      ],
      [
        "properties.apiProperties.websiteName",
        "2017-04-18",
        null,
      ],
      [
        "properties.dynamicThrottlingEnabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.storedCompletionsDisabled",
        "2025-09-01",
        null,
      ],
      [
        "properties.a365LoggingEnabled",
        "2026-09-01",
        null,
      ],
      [
        "properties.restrictOutboundNetworkAccess",
        "2021-04-30",
        null,
      ],
      [
        "properties.allowedFqdnList",
        "2021-04-30",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-04-30",
        null,
      ],
      [
        "properties.restore",
        "2021-04-30",
        null,
      ],
      [
        "properties.locations",
        "2022-12-01",
        null,
      ],
      [
        "properties.locations.routingMethod",
        "2022-12-01",
        null,
      ],
      [
        "properties.locations.regions",
        "2022-12-01",
        null,
      ],
      [
        "properties.locations.regions[].name",
        "2022-12-01",
        null,
      ],
      [
        "properties.locations.regions[].value",
        "2022-12-01",
        null,
      ],
      [
        "properties.locations.regions[].customsubdomain",
        "2022-12-01",
        null,
      ],
      [
        "properties.raiMonitorConfig",
        "2024-10-01",
        null,
      ],
      [
        "properties.raiMonitorConfig.adxStorageResourceId",
        "2024-10-01",
        null,
      ],
      [
        "properties.raiMonitorConfig.identityClientId",
        "2024-10-01",
        null,
      ],
      [
        "properties.networkInjections",
        "2025-06-01",
        null,
      ],
      [
        "properties.networkInjections[].scenario",
        "2025-06-01",
        null,
      ],
      [
        "properties.networkInjections[].subnetArmId",
        "2025-06-01",
        null,
      ],
      [
        "properties.networkInjections[].useMicrosoftManagedNetwork",
        "2025-06-01",
        null,
      ],
      [
        "properties.foundryAutoUpgrade",
        "2026-03-01",
        null,
      ],
      [
        "properties.foundryAutoUpgrade.mode",
        "2025-12-01",
        null,
      ],
      [
        "properties.foundryAutoUpgrade.plannedByMicrosoft",
        "2025-12-01",
        null,
      ],
      [
        "properties.foundryAutoUpgrade.statusReason",
        "2025-12-01",
        null,
      ],
      [
        "properties.foundryAutoUpgrade.scheduledAt",
        "2025-12-01",
        null,
      ],
      [
        "properties.allowProjectManagement",
        "2025-06-01",
        null,
      ],
      [
        "properties.defaultProject",
        "2025-06-01",
        null,
      ],
      [
        "properties.associatedProjects",
        "2025-06-01",
        null,
      ],
      [
        "properties.capabilitySettings",
        "2026-09-01",
        null,
      ],
      [
        "properties.capabilitySettings.documentStore",
        "2025-12-01",
        null,
      ],
      [
        "properties.capabilitySettings.vectorStore",
        "2025-12-01",
        null,
      ],
      [
        "properties.capabilitySettings.blobStore",
        "2025-12-01",
        null,
      ],
      [
        "properties.agentHostingConfigurations",
        "2026-09-01",
        null,
      ],
      [
        "properties.agentHostingConfigurations[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.agentHostingConfigurations[].hostingType",
        "2025-12-01",
        null,
      ],
      [
        "properties.trustedCertificateSources",
        "2026-11-01",
        null,
      ],
      [
        "properties.costControlConnections",
        "2026-11-15-preview",
        null,
      ],
      [
        "tags",
        "2017-04-18",
        null,
      ],
      [
        "location",
        "2017-04-18",
        null,
      ],
      [
        "kind",
        "2017-04-18",
        null,
      ],
      [
        "sku",
        "2017-04-18",
        null,
      ],
      [
        "sku.name",
        "2017-04-18",
        null,
      ],
      [
        "sku.tier",
        "2021-04-30",
        null,
      ],
      [
        "sku.size",
        "2021-04-30",
        null,
      ],
      [
        "sku.family",
        "2021-04-30",
        null,
      ],
      [
        "sku.capacity",
        "2021-04-30",
        null,
      ],
      [
        "identity",
        "2017-04-18",
        null,
      ],
      [
        "identity.type",
        "2017-04-18",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2017-04-18",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpRuleInput = z.object({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ),
});

const VirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ),
  "state": z.string().describe("Gets the state of virtual network rule.")
    .nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Ignore missing vnet service endpoint or not.",
  ).nullish(),
});

const NetworkRuleSetInput = z.object({
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated. Known values: Allow, Deny.",
  ).nullish(),
  "bypass": z.string().describe(
    "Setting for trusted services. Known values: None, AzureServices.",
  ).nullish(),
  "ipRules": z.array(IpRuleInput).describe("The list of IP address rules.")
    .nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("Name of the Key from KeyVault").nullish(),
  "keyVersion": z.string().describe("Version of the Key from KeyVault")
    .nullish(),
  "keyVaultUri": z.string().describe("Uri of KeyVault").nullish(),
  "identityClientId": z.string().nullish(),
});

const EncryptionInput = z.object({
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Properties of KeyVault",
  ).nullish(),
  "keySource": z.string().describe(
    "Enumerates the possible value of keySource for Encryption Known values: Microsoft.CognitiveServices, Microsoft.KeyVault.",
  ).nullish(),
});

const UserOwnedStorageInput = z.object({
  "resourceId": z.string().describe(
    "Full resource id of a Microsoft.Storage resource.",
  ).nullish(),
  "identityClientId": z.string().nullish(),
});

const UserOwnedAmlWorkspaceInput = z.object({
  "resourceId": z.string().describe(
    "Full resource id of a AML account resource.",
  ).nullish(),
  "identityClientId": z.string().describe(
    "Identity Client id of a AML account resource.",
  ).nullish(),
});

const ApiPropertiesInput = z.looseObject({
  "qnaRuntimeEndpoint": z.string().describe(
    "(QnAMaker Only) The runtime endpoint of QnAMaker.",
  ).nullish(),
  "qnaAzureSearchEndpointKey": z.string().meta({ sensitive: true }).describe(
    "(QnAMaker Only) The Azure Search endpoint key of QnAMaker.",
  ).nullish(),
  "qnaAzureSearchEndpointId": z.string().describe(
    "(QnAMaker Only) The Azure Search endpoint id of QnAMaker.",
  ).nullish(),
  "statisticsEnabled": z.boolean().describe(
    "(Bing Search Only) The flag to enable statistics of Bing Search.",
  ).nullish(),
  "eventHubConnectionString": z.string().meta({ sensitive: true }).describe(
    "(Personalization Only) The flag to enable statistics of Bing Search.",
  ).nullish(),
  "storageAccountConnectionString": z.string().meta({ sensitive: true })
    .describe("(Personalization Only) The storage account connection string.")
    .nullish(),
  "aadClientId": z.string().describe(
    "(Metrics Advisor Only) The Azure AD Client Id (Application Id).",
  ).nullish(),
  "aadTenantId": z.string().describe(
    "(Metrics Advisor Only) The Azure AD Tenant Id.",
  ).nullish(),
  "superUser": z.string().describe(
    "(Metrics Advisor Only) The super user of Metrics Advisor.",
  ).nullish(),
  "websiteName": z.string().describe(
    "(Metrics Advisor Only) The website name of Metrics Advisor.",
  ).nullish(),
});

const RegionSettingInput = z.object({
  "name": z.string().describe("Name of the region.").nullish(),
  "value": z.number().describe(
    "A value for priority or weighted routing methods.",
  ).nullish(),
  "customsubdomain": z.string().describe(
    "Maps the region to the regional custom subdomain.",
  ).nullish(),
});

const MultiRegionSettingsInput = z.object({
  "routingMethod": z.string().describe(
    "Multiregion routing methods. Known values: Priority, Weighted, Performance.",
  ).nullish(),
  "regions": z.array(RegionSettingInput).nullish(),
});

const RaiMonitorConfigInput = z.object({
  "adxStorageResourceId": z.string().describe("The storage resource Id.")
    .nullish(),
  "identityClientId": z.string().describe(
    "The identity client Id to access the storage.",
  ).nullish(),
});

const NetworkInjectionInput = z.object({
  "scenario": z.string().describe(
    "Specifies what features in AI Foundry network injection applies to. Currently only supports 'agent' for agent scenarios. 'none' means no network injection. Known values: none, agent.",
  ).nullish(),
  "subnetArmId": z.string().describe(
    "Specify the subnet for which your Agent Client is injected into.",
  ).nullish(),
  "useMicrosoftManagedNetwork": z.boolean().describe(
    "Boolean to enable Microsoft Managed Network for subnet delegation",
  ).nullish(),
});

const FoundryAutoUpgradeInput = z.object({
  "mode": z.string().describe(
    "Gets or sets the auto-upgrade mode. Known values: Enabled, Disabled.",
  ).nullish(),
  "plannedByMicrosoft": z.boolean().describe(
    "Gets or sets a value indicating whether the auto-upgrade is planned by Microsoft.",
  ).nullish(),
  "statusReason": z.string().describe(
    "Gets or sets the status reason for the auto-upgrade configuration.",
  ).nullish(),
  "scheduledAt": z.string().describe(
    "Gets or sets the scheduled time for the auto-upgrade.",
  ).nullish(),
});

const CapabilitySettingsInput = z.object({
  "documentStore": z.string().describe(
    "Azure resource ID of the document store used by agent runtime state.",
  ).nullish(),
  "vectorStore": z.string().describe(
    "Azure resource ID of the vector store used by agent retrieval and indexing.",
  ).nullish(),
  "blobStore": z.string().describe(
    "Azure resource ID of the blob store used by agent file and artifact storage.",
  ).nullish(),
});

const AgentHostingConfigurationInput = z.looseObject({
  "name": z.string().describe(
    "Unique name of the hosting configuration within the Foundry account.",
  ),
  "hostingType": z.string().describe(
    "Type of infrastructure used to host Foundry agents. Known values: ManagedCluster.",
  ),
});

const CertificateBundleReferenceInput = z.object({
  "secretName": z.string().describe(
    "Name of the Key Vault secret containing the CA certificate or certificate bundle.",
  ),
  "secretVersion": z.string().describe(
    "Required, pinned version of the Key Vault secret. Newer secret versions are not followed automatically. To rotate a bundle, update this value and resubmit the complete account trust configuration.",
  ),
});

const TrustedCertificateSourceInput = z.object({
  "type": z.string().describe(
    "Type of resource containing the certificate bundles. Currently only AzureKeyVault is supported. Known values: AzureKeyVault.",
  ),
  "resourceId": z.string().describe(
    "Azure resource ID of the Key Vault containing the referenced secrets. The account identity must have permission to read these secrets.",
  ),
  "certificateBundleReferences": z.array(CertificateBundleReferenceInput)
    .describe(
      "References to secrets containing one or more PEM-encoded CA certificates. Each secret name and version pair must be unique within the source, using case-insensitive comparison. The same secret name can be referenced with different versions.",
    ),
});

const CostControlConnectionsInput = z.object({
  "appInsightsConnectionId": z.string().nullable().describe(
    "The full resource ID of the optional Application Insights connection. Set to null in an account update to remove it.",
  ).nullish(),
});

const AccountPropertiesInput = z.object({
  "migrationToken": z.string().meta({ sensitive: true }).describe(
    "Resource migration token.",
  ).nullish(),
  "customSubDomainName": z.string().describe(
    "Optional subdomain name used for token-based authentication.",
  ).nullish(),
  "networkAcls": NetworkRuleSetInput.describe(
    "A collection of rules governing the accessibility from specific network locations.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "The encryption properties for this resource.",
  ).nullish(),
  "userOwnedStorage": z.array(UserOwnedStorageInput).describe(
    "The storage accounts for this resource.",
  ).nullish(),
  "amlWorkspace": UserOwnedAmlWorkspaceInput.describe(
    "The user owned AML account properties.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this account. Known values: Enabled, Disabled.",
  ).nullish(),
  "apiProperties": ApiPropertiesInput.describe(
    "The api properties for special APIs.",
  ).nullish(),
  "dynamicThrottlingEnabled": z.boolean().describe(
    "The flag to enable dynamic throttling.",
  ).nullish(),
  "storedCompletionsDisabled": z.boolean().describe(
    "The flag to disable stored completions.",
  ).nullish(),
  "a365LoggingEnabled": z.boolean().describe(
    "Specifies whether A365 logging is enabled. Defaults to true. Set to false to opt out.",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.boolean().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "restore": z.boolean().nullish(),
  "locations": MultiRegionSettingsInput.describe(
    "The multiregion settings of Cognitive Services account.",
  ).nullish(),
  "raiMonitorConfig": RaiMonitorConfigInput.describe(
    "Cognitive Services Rai Monitor Config.",
  ).nullish(),
  "networkInjections": z.array(NetworkInjectionInput).nullish(),
  "foundryAutoUpgrade": FoundryAutoUpgradeInput.describe(
    "Represents the foundry auto-upgrade configuration for a Cognitive Services account.",
  ).nullish(),
  "allowProjectManagement": z.boolean().describe(
    "Specifies whether this resource support project management as child resources, used as containers for access management, data isolation and cost in AI Foundry.",
  ).nullish(),
  "defaultProject": z.string().describe(
    "Specifies the project, by project name, that is targeted when data plane endpoints are called without a project parameter.",
  ).nullish(),
  "associatedProjects": z.array(z.string()).describe(
    "Specifies the projects, by project name, that are associated with this resource.",
  ).nullish(),
  "capabilitySettings": CapabilitySettingsInput.describe(
    "Reusable default agent capability settings inherited by child projects.",
  ).nullish(),
  "agentHostingConfigurations": z.array(AgentHostingConfigurationInput)
    .describe(
      "Customer-owned AKS hosting configurations for Foundry agents. This property can only be specified when the account is created; an existing account without a hosting configuration cannot add one later. This API version supports exactly one configuration, while the array shape is reserved for future API versions that may support multiple configurations. Once set, the configuration cannot be changed, removed, or reordered. Account update requests should omit this property or send the complete existing value unchanged. Responses only include hosting configuration types defined by the requested API version. Set at create; cannot change.",
    ).nullish(),
  "trustedCertificateSources": z.array(TrustedCertificateSourceInput).nullable()
    .describe(
      "Private CA trust sources for supported features in an AIServices account with allowProjectManagement enabled. Supports one Azure Key Vault source containing version-pinned references to secrets with PEM-encoded CA certificates or certificate bundles. On PUT or PATCH, a non-null array replaces the complete configuration, so include all references to retain. Omit this property or send null to preserve the existing configuration; send an empty array to clear it.",
    ).nullish(),
  "costControlConnections": CostControlConnectionsInput.nullable().describe(
    "Account-level cost-control telemetry connections. Application Insights is optional.\nBudget notifications use their own Event Grid connection IDs; account-level Event Grid configuration is not exposed or accepted by this API version.\nSet this object to null in an account update to clear the Application Insights connection. Existing legacy Event Grid configuration is preserved.\nThis property is available independently of Microsoft.CognitiveServices/CostControls subscription registration.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT. Known values: Free, Basic, Standard, Premium, Enterprise.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "None",
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const IpRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "state": z.string().nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "bypass": z.string().nullish(),
  "ipRules": z.array(IpRuleCreate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "keySource": z.string().nullish(),
});

const UserOwnedStorageCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const UserOwnedAmlWorkspaceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const ApiPropertiesCreate: z.ZodType = z.looseObject({
  "qnaRuntimeEndpoint": z.string().nullish(),
  "qnaAzureSearchEndpointKey": z.string().nullish(),
  "qnaAzureSearchEndpointId": z.string().nullish(),
  "statisticsEnabled": z.boolean().nullish(),
  "eventHubConnectionString": z.string().nullish(),
  "storageAccountConnectionString": z.string().nullish(),
  "aadClientId": z.string().nullish(),
  "aadTenantId": z.string().nullish(),
  "superUser": z.string().nullish(),
  "websiteName": z.string().nullish(),
});

const RegionSettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.number().nullish(),
  "customsubdomain": z.string().nullish(),
});

const MultiRegionSettingsCreate: z.ZodType = z.object({
  "routingMethod": z.string().nullish(),
  "regions": z.array(RegionSettingCreate).nullish(),
});

const RaiMonitorConfigCreate: z.ZodType = z.object({
  "adxStorageResourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const NetworkInjectionCreate: z.ZodType = z.object({
  "scenario": z.string().nullish(),
  "subnetArmId": z.string().nullish(),
  "useMicrosoftManagedNetwork": z.boolean().nullish(),
});

const FoundryAutoUpgradeCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "plannedByMicrosoft": z.boolean().nullish(),
  "statusReason": z.string().nullish(),
  "scheduledAt": z.string().nullish(),
});

const CapabilitySettingsCreate: z.ZodType = z.object({
  "documentStore": z.string().nullish(),
  "vectorStore": z.string().nullish(),
  "blobStore": z.string().nullish(),
});

const ManagedClusterAgentHostingConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "hostingType": z.literal("ManagedCluster"),
  "hostingManagementIdentityResourceId": z.string().nullish(),
  "workloadIdentityResourceId": z.string().nullish(),
  "clusterResourceId": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
});

const AgentHostingConfigurationCreate: z.ZodType = z.union([
  ManagedClusterAgentHostingConfigurationCreate,
  z.object({
    "name": z.string().nullish(),
    "hostingType": z.string().nullish(),
  }),
]);

const CertificateBundleReferenceCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const TrustedCertificateSourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "certificateBundleReferences": z.array(CertificateBundleReferenceCreate)
    .nullish(),
});

const CostControlConnectionsCreate: z.ZodType = z.object({
  "appInsightsConnectionId": z.string().nullable().nullish(),
});

const AccountPropertiesCreate: z.ZodType = z.object({
  "migrationToken": z.string().nullish(),
  "customSubDomainName": z.string().nullish(),
  "networkAcls": NetworkRuleSetCreate.nullish(),
  "encryption": EncryptionCreate.nullish(),
  "userOwnedStorage": z.array(UserOwnedStorageCreate).nullish(),
  "amlWorkspace": UserOwnedAmlWorkspaceCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "apiProperties": ApiPropertiesCreate.nullish(),
  "dynamicThrottlingEnabled": z.boolean().nullish(),
  "storedCompletionsDisabled": z.boolean().nullish(),
  "a365LoggingEnabled": z.boolean().nullish(),
  "restrictOutboundNetworkAccess": z.boolean().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "restore": z.boolean().nullish(),
  "locations": MultiRegionSettingsCreate.nullish(),
  "raiMonitorConfig": RaiMonitorConfigCreate.nullish(),
  "networkInjections": z.array(NetworkInjectionCreate).nullish(),
  "foundryAutoUpgrade": FoundryAutoUpgradeCreate.nullish(),
  "allowProjectManagement": z.boolean().nullish(),
  "defaultProject": z.string().nullish(),
  "associatedProjects": z.array(z.string()).nullish(),
  "capabilitySettings": CapabilitySettingsCreate.nullish(),
  "agentHostingConfigurations": z.array(AgentHostingConfigurationCreate)
    .nullish(),
  "trustedCertificateSources": z.array(TrustedCertificateSourceCreate)
    .nullable().nullish(),
  "costControlConnections": CostControlConnectionsCreate.nullable().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "state": z.string().nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "bypass": z.string().nullish(),
  "ipRules": z.array(IpRuleUpdate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
  "keySource": z.string().nullish(),
});

const UserOwnedStorageUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const UserOwnedAmlWorkspaceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const ApiPropertiesUpdate: z.ZodType = z.looseObject({
  "qnaRuntimeEndpoint": z.string().nullish(),
  "qnaAzureSearchEndpointKey": z.string().nullish(),
  "qnaAzureSearchEndpointId": z.string().nullish(),
  "statisticsEnabled": z.boolean().nullish(),
  "eventHubConnectionString": z.string().nullish(),
  "storageAccountConnectionString": z.string().nullish(),
  "aadClientId": z.string().nullish(),
  "aadTenantId": z.string().nullish(),
  "superUser": z.string().nullish(),
  "websiteName": z.string().nullish(),
});

const RegionSettingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.number().nullish(),
  "customsubdomain": z.string().nullish(),
});

const MultiRegionSettingsUpdate: z.ZodType = z.object({
  "routingMethod": z.string().nullish(),
  "regions": z.array(RegionSettingUpdate).nullish(),
});

const RaiMonitorConfigUpdate: z.ZodType = z.object({
  "adxStorageResourceId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const NetworkInjectionUpdate: z.ZodType = z.object({
  "scenario": z.string().nullish(),
  "subnetArmId": z.string().nullish(),
  "useMicrosoftManagedNetwork": z.boolean().nullish(),
});

const FoundryAutoUpgradeUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "plannedByMicrosoft": z.boolean().nullish(),
  "statusReason": z.string().nullish(),
  "scheduledAt": z.string().nullish(),
});

const CapabilitySettingsUpdate: z.ZodType = z.object({
  "documentStore": z.string().nullish(),
  "vectorStore": z.string().nullish(),
  "blobStore": z.string().nullish(),
});

const CertificateBundleReferenceUpdate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const TrustedCertificateSourceUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "certificateBundleReferences": z.array(CertificateBundleReferenceUpdate)
    .nullish(),
});

const CostControlConnectionsUpdate: z.ZodType = z.object({
  "appInsightsConnectionId": z.string().nullable().nullish(),
});

const AccountPropertiesUpdate: z.ZodType = z.object({
  "migrationToken": z.string().nullish(),
  "customSubDomainName": z.string().nullish(),
  "networkAcls": NetworkRuleSetUpdate.nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "userOwnedStorage": z.array(UserOwnedStorageUpdate).nullish(),
  "amlWorkspace": UserOwnedAmlWorkspaceUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "apiProperties": ApiPropertiesUpdate.nullish(),
  "dynamicThrottlingEnabled": z.boolean().nullish(),
  "storedCompletionsDisabled": z.boolean().nullish(),
  "a365LoggingEnabled": z.boolean().nullish(),
  "restrictOutboundNetworkAccess": z.boolean().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "restore": z.boolean().nullish(),
  "locations": MultiRegionSettingsUpdate.nullish(),
  "raiMonitorConfig": RaiMonitorConfigUpdate.nullish(),
  "networkInjections": z.array(NetworkInjectionUpdate).nullish(),
  "foundryAutoUpgrade": FoundryAutoUpgradeUpdate.nullish(),
  "allowProjectManagement": z.boolean().nullish(),
  "defaultProject": z.string().nullish(),
  "associatedProjects": z.array(z.string()).nullish(),
  "capabilitySettings": CapabilitySettingsUpdate.nullish(),
  "trustedCertificateSources": z.array(TrustedCertificateSourceUpdate)
    .nullable().nullish(),
  "costControlConnections": CostControlConnectionsUpdate.nullable().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const DeploymentModelInput = z.object({
  "publisher": z.string().describe("Deployment model publisher.").nullish(),
  "format": z.string().describe("Deployment model format.").nullish(),
  "name": z.string().describe("Deployment model name.").nullish(),
  "version": z.string().describe(
    "Optional. Deployment model version. If version is not specified, a default version will be assigned. The default version is different for different models and might change when there is new version available for a model. Default version for a model could be found from list models API.",
  ).nullish(),
  "source": z.string().describe(
    "Optional. Deployment model source ARM resource ID.",
  ).nullish(),
  "sourceAccount": z.string().describe(
    "Optional. Source of the model, another Microsoft.CognitiveServices accounts ARM resource ID.",
  ).nullish(),
});

const EvaluateDeploymentPoliciesDeploymentPropertiesInput = z.object({
  "model": DeploymentModelInput.describe("The model to evaluate."),
  "raiPolicyName": z.string().describe(
    "The name of the RAI policy to evaluate.",
  ).nullish(),
});

const EvaluateDeploymentPoliciesDeploymentInput = z.object({
  "name": z.string().describe("The name of the hypothetical deployment."),
  "properties": EvaluateDeploymentPoliciesDeploymentPropertiesInput.describe(
    "Properties of the hypothetical deployment.",
  ),
});

const RaiExternalSafetyProviderSchemaPropertiesInput = z.object({
  "providerId": z.string().describe(
    "The unique identifier of the safety provider.",
  ).nullish(),
  "providerName": z.string().describe("Name of the safety provider.").nullish(),
  "mode": z.string().describe("Safety provider mode sync/async.").nullish(),
  "url": z.string().describe("Webhook URL for the safety provider.").nullish(),
  "secretName": z.string().describe(
    "The name of the secret in Key Vault that contains the api key to access the webhook.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    "The managed identity to access the Key Vault.",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "The Key Vault URI that contains the api key for safety provider urls.",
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

const SkuCapability = z.looseObject({
  "name": z.string().describe("The name of the SkuCapability.").nullish(),
  "value": z.string().describe("The value of the SkuCapability.").nullish(),
});

const SkuChangeInfo = z.looseObject({
  "countOfDowngrades": z.number().describe("Gets the count of downgrades.")
    .nullish(),
  "countOfUpgradesAfterDowngrades": z.number().describe(
    "Gets the count of upgrades after downgrades.",
  ).nullish(),
  "lastChangeDate": z.string().describe("Gets the last change date.").nullish(),
});

const IpRule = z.looseObject({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ).nullish(),
  "state": z.string().describe("Gets the state of virtual network rule.")
    .nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Ignore missing vnet service endpoint or not.",
  ).nullish(),
});

const NetworkRuleSet = z.looseObject({
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated.",
  ).nullish(),
  "bypass": z.string().describe("Setting for trusted services.").nullish(),
  "ipRules": z.array(IpRule).describe("The list of IP address rules.")
    .nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("Name of the Key from KeyVault").nullish(),
  "keyVersion": z.string().describe("Version of the Key from KeyVault")
    .nullish(),
  "keyVaultUri": z.string().describe("Uri of KeyVault").nullish(),
  "identityClientId": z.string().nullish(),
});

const Encryption = z.looseObject({
  "keyVaultProperties": KeyVaultProperties.describe("Properties of KeyVault")
    .nullish(),
  "keySource": z.string().describe(
    "Enumerates the possible value of keySource for Encryption",
  ).nullish(),
});

const UserOwnedStorage = z.looseObject({
  "resourceId": z.string().describe(
    "Full resource id of a Microsoft.Storage resource.",
  ).nullish(),
  "identityClientId": z.string().nullish(),
});

const UserOwnedAmlWorkspace = z.looseObject({
  "resourceId": z.string().describe(
    "Full resource id of a AML account resource.",
  ).nullish(),
  "identityClientId": z.string().describe(
    "Identity Client id of a AML account resource.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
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
  "groupIds": z.array(z.string()).describe(
    "The private link resource group ids.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection associated with the Cognitive Services Account",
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
  "etag": z.string().describe("Resource Etag.").nullish(),
  "location": z.string().describe(
    "The location of the private endpoint connection",
  ).nullish(),
});

const RequestMatchPattern = z.looseObject({
  "path": z.string().nullish(),
  "method": z.string().nullish(),
});

const ThrottlingRule = z.looseObject({
  "key": z.string().nullish(),
  "renewalPeriod": z.number().nullish(),
  "count": z.number().nullish(),
  "minCount": z.number().nullish(),
  "dynamicThrottlingEnabled": z.boolean().nullish(),
  "matchPatterns": z.array(RequestMatchPattern).nullish(),
});

const CallRateLimit = z.looseObject({
  "count": z.number().describe("The count value of Call Rate Limit.").nullish(),
  "renewalPeriod": z.number().describe(
    "The renewal period in seconds of Call Rate Limit.",
  ).nullish(),
  "rules": z.array(ThrottlingRule).nullish(),
});

const QuotaLimit = z.looseObject({
  "count": z.number().nullish(),
  "renewalPeriod": z.number().nullish(),
  "rules": z.array(ThrottlingRule).nullish(),
});

const RegionSetting = z.looseObject({
  "name": z.string().describe("Name of the region.").nullish(),
  "value": z.number().describe(
    "A value for priority or weighted routing methods.",
  ).nullish(),
  "customsubdomain": z.string().describe(
    "Maps the region to the regional custom subdomain.",
  ).nullish(),
});

const MultiRegionSettings = z.looseObject({
  "routingMethod": z.string().describe("Multiregion routing methods.")
    .nullish(),
  "regions": z.array(RegionSetting).nullish(),
});

const CommitmentPlanAssociation = z.looseObject({
  "commitmentPlanId": z.string().describe(
    "The Azure resource id of the commitment plan.",
  ).nullish(),
  "commitmentPlanLocation": z.string().describe(
    "The location of of the commitment plan.",
  ).nullish(),
});

const AbusePenalty = z.looseObject({
  "action": z.string().describe("The action of AbusePenalty.").nullish(),
  "rateLimitPercentage": z.number().describe("The percentage of rate limit.")
    .nullish(),
  "expiration": z.string().describe(
    "The datetime of expiration of the AbusePenalty.",
  ).nullish(),
});

const RaiMonitorConfig = z.looseObject({
  "adxStorageResourceId": z.string().describe("The storage resource Id.")
    .nullish(),
  "identityClientId": z.string().describe(
    "The identity client Id to access the storage.",
  ).nullish(),
});

const NetworkInjection = z.looseObject({
  "scenario": z.string().describe(
    "Specifies what features in AI Foundry network injection applies to. Currently only supports 'agent' for agent scenarios. 'none' means no network injection.",
  ).nullish(),
  "subnetArmId": z.string().describe(
    "Specify the subnet for which your Agent Client is injected into.",
  ).nullish(),
  "useMicrosoftManagedNetwork": z.boolean().describe(
    "Boolean to enable Microsoft Managed Network for subnet delegation",
  ).nullish(),
});

const FoundryAutoUpgrade = z.looseObject({
  "mode": z.string().describe("Gets or sets the auto-upgrade mode.").nullish(),
  "plannedByMicrosoft": z.boolean().describe(
    "Gets or sets a value indicating whether the auto-upgrade is planned by Microsoft.",
  ).nullish(),
  "statusReason": z.string().describe(
    "Gets or sets the status reason for the auto-upgrade configuration.",
  ).nullish(),
  "scheduledAt": z.string().describe(
    "Gets or sets the scheduled time for the auto-upgrade.",
  ).nullish(),
});

const CapabilitySettings = z.looseObject({
  "documentStore": z.string().describe(
    "Azure resource ID of the document store used by agent runtime state.",
  ).nullish(),
  "vectorStore": z.string().describe(
    "Azure resource ID of the vector store used by agent retrieval and indexing.",
  ).nullish(),
  "blobStore": z.string().describe(
    "Azure resource ID of the blob store used by agent file and artifact storage.",
  ).nullish(),
});

const AgentHostingConfiguration = z.looseObject({
  "name": z.string().describe(
    "Unique name of the hosting configuration within the Foundry account.",
  ).nullish(),
  "hostingType": z.string().describe(
    "Type of infrastructure used to host Foundry agents.",
  ).nullish(),
});

const CertificateBundleReference = z.looseObject({
  "secretName": z.string().describe(
    "Name of the Key Vault secret containing the CA certificate or certificate bundle.",
  ).nullish(),
  "secretVersion": z.string().describe(
    "Required, pinned version of the Key Vault secret. Newer secret versions are not followed automatically. To rotate a bundle, update this value and resubmit the complete account trust configuration.",
  ).nullish(),
});

const TrustedCertificateSource = z.looseObject({
  "type": z.string().describe(
    "Type of resource containing the certificate bundles. Currently only AzureKeyVault is supported.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Azure resource ID of the Key Vault containing the referenced secrets. The account identity must have permission to read these secrets.",
  ).nullish(),
  "certificateBundleReferences": z.array(CertificateBundleReference).describe(
    "References to secrets containing one or more PEM-encoded CA certificates. Each secret name and version pair must be unique within the source, using case-insensitive comparison. The same secret name can be referenced with different versions.",
  ).nullish(),
});

const CostControlConnections = z.looseObject({
  "appInsightsConnectionId": z.string().nullable().describe(
    "The full resource ID of the optional Application Insights connection. Set to null in an account update to remove it.",
  ).nullish(),
});

const ApiPropertiesRead = z.looseObject({
  "qnaRuntimeEndpoint": z.string().describe(
    "(QnAMaker Only) The runtime endpoint of QnAMaker.",
  ).nullish(),
  "qnaAzureSearchEndpointId": z.string().describe(
    "(QnAMaker Only) The Azure Search endpoint id of QnAMaker.",
  ).nullish(),
  "statisticsEnabled": z.boolean().describe(
    "(Bing Search Only) The flag to enable statistics of Bing Search.",
  ).nullish(),
  "aadClientId": z.string().describe(
    "(Metrics Advisor Only) The Azure AD Client Id (Application Id).",
  ).nullish(),
  "aadTenantId": z.string().describe(
    "(Metrics Advisor Only) The Azure AD Tenant Id.",
  ).nullish(),
  "superUser": z.string().describe(
    "(Metrics Advisor Only) The super user of Metrics Advisor.",
  ).nullish(),
  "websiteName": z.string().describe(
    "(Metrics Advisor Only) The website name of Metrics Advisor.",
  ).nullish(),
});

const AccountPropertiesRead = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets the status of the cognitive services account at the time the operation was called.",
  ).nullish(),
  "endpoint": z.string().describe("Endpoint of the created account.").nullish(),
  "internalId": z.string().describe(
    "The internal identifier (deprecated, do not use this property).",
  ).nullish(),
  "capabilities": z.array(SkuCapability).describe(
    "Gets the capabilities of the cognitive services account. Each item indicates the capability of a specific feature. The values are read-only and for reference only.",
  ).nullish(),
  "isMigrated": z.boolean().describe(
    "If the resource is migrated from an existing key.",
  ).nullish(),
  "skuChangeInfo": SkuChangeInfo.describe("Sku change info of account.")
    .nullish(),
  "customSubDomainName": z.string().describe(
    "Optional subdomain name used for token-based authentication.",
  ).nullish(),
  "networkAcls": NetworkRuleSet.describe(
    "A collection of rules governing the accessibility from specific network locations.",
  ).nullish(),
  "encryption": Encryption.describe(
    "The encryption properties for this resource.",
  ).nullish(),
  "userOwnedStorage": z.array(UserOwnedStorage).describe(
    "The storage accounts for this resource.",
  ).nullish(),
  "amlWorkspace": UserOwnedAmlWorkspace.describe(
    "The user owned AML account properties.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The private endpoint connection associated with the Cognitive Services account.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this account.",
  ).nullish(),
  "dateCreated": z.string().describe(
    "Gets the date of cognitive services account creation.",
  ).nullish(),
  "callRateLimit": CallRateLimit.describe(
    "The call rate limit Cognitive Services account.",
  ).nullish(),
  "dynamicThrottlingEnabled": z.boolean().describe(
    "The flag to enable dynamic throttling.",
  ).nullish(),
  "storedCompletionsDisabled": z.boolean().describe(
    "The flag to disable stored completions.",
  ).nullish(),
  "a365LoggingEnabled": z.boolean().describe(
    "Specifies whether A365 logging is enabled. Defaults to true. Set to false to opt out.",
  ).nullish(),
  "quotaLimit": QuotaLimit.nullish(),
  "restrictOutboundNetworkAccess": z.boolean().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "endpoints": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of <string>",
  ).nullish(),
  "restore": z.boolean().nullish(),
  "deletionDate": z.string().describe(
    "The deletion date, only available for deleted account.",
  ).nullish(),
  "scheduledPurgeDate": z.string().describe(
    "The scheduled purge date, only available for deleted account.",
  ).nullish(),
  "locations": MultiRegionSettings.describe(
    "The multiregion settings of Cognitive Services account.",
  ).nullish(),
  "commitmentPlanAssociations": z.array(CommitmentPlanAssociation).describe(
    "The commitment plan associations of Cognitive Services account.",
  ).nullish(),
  "abusePenalty": AbusePenalty.describe("The abuse penalty.").nullish(),
  "raiMonitorConfig": RaiMonitorConfig.describe(
    "Cognitive Services Rai Monitor Config.",
  ).nullish(),
  "networkInjections": z.array(NetworkInjection).nullish(),
  "foundryAutoUpgrade": FoundryAutoUpgrade.describe(
    "Represents the foundry auto-upgrade configuration for a Cognitive Services account.",
  ).nullish(),
  "allowProjectManagement": z.boolean().describe(
    "Specifies whether this resource support project management as child resources, used as containers for access management, data isolation and cost in AI Foundry.",
  ).nullish(),
  "defaultProject": z.string().describe(
    "Specifies the project, by project name, that is targeted when data plane endpoints are called without a project parameter.",
  ).nullish(),
  "associatedProjects": z.array(z.string()).describe(
    "Specifies the projects, by project name, that are associated with this resource.",
  ).nullish(),
  "capabilitySettings": CapabilitySettings.describe(
    "Reusable default agent capability settings inherited by child projects.",
  ).nullish(),
  "agentHostingConfigurations": z.array(AgentHostingConfiguration).describe(
    "Customer-owned AKS hosting configurations for Foundry agents. This property can only be specified when the account is created; an existing account without a hosting configuration cannot add one later. This API version supports exactly one configuration, while the array shape is reserved for future API versions that may support multiple configurations. Once set, the configuration cannot be changed, removed, or reordered. Account update requests should omit this property or send the complete existing value unchanged. Responses only include hosting configuration types defined by the requested API version.",
  ).nullish(),
  "trustedCertificateSources": z.array(TrustedCertificateSource).nullable()
    .describe(
      "Private CA trust sources for supported features in an AIServices account with allowProjectManagement enabled. Supports one Azure Key Vault source containing version-pinned references to secrets with PEM-encoded CA certificates or certificate bundles. On PUT or PATCH, a non-null array replaces the complete configuration, so include all references to retain. Omit this property or send null to preserve the existing configuration; send an empty array to clear it.",
    ).nullish(),
  "costControlConnections": CostControlConnections.nullable().describe(
    "Account-level cost-control telemetry connections. Application Insights is optional.\nBudget notifications use their own Event Grid connection IDs; account-level Event Grid configuration is not exposed or accepted by this API version.\nSet this object to null in an account update to clear the Application Insights connection. Existing legacy Event Grid configuration is preserved.\nThis property is available independently of Microsoft.CognitiveServices/CostControls subscription registration.",
  ).nullish(),
  "apiProperties": ApiPropertiesRead.describe(
    "The api properties for special APIs.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client App Id associated with this identity.",
  ).nullish(),
});

const Identity = z.looseObject({
  "type": z.string().describe("The identity type.").nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const Account = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of Cognitive Services account.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccountPropertiesRead.describe(
    "Properties of Cognitive Services account.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
  "kind": z.string().describe("The kind (type) of cognitive service account.")
    .nullish(),
  "sku": Sku.describe("The resource model definition representing SKU")
    .nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AccountPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AccountPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "properties": AccountPropertiesInput.describe(
    "Properties of Cognitive Services account.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "kind": z.string().describe("The kind (type) of cognitive service account.")
    .nullish(),
  "sku": SkuInput.describe("The resource model definition representing SKU")
    .nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts. Registered at `@swamp/azure/cognitiveservices/account`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account",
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
      description: "Methods added: testRaiExternalSafetyProviderCreateOrUpdate",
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
      description:
        "Microsoft.CognitiveServices/accounts as last read from Azure",
      schema: Account,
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
      description: "A account found by list, named from its ARM ID",
      schema: Account,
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
        "Create the account, or converge it to the definition (PUT is idempotent).",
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
        "Returns a Cognitive Services account specified by the parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Cognitive Services account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a Cognitive Services account from the resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listKeys": {
      description:
        "Lists the account keys for the specified Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description:
        "Regenerates the specified account key for the specified Cognitive Services account.",
      arguments: z.object({
        "keyName": z.enum(["Key1", "Key2"]).describe(
          "key name to generate (Key1|Key2)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
    "listSkus": {
      description:
        "List available SKUs for the requested Cognitive Services account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
    "listUsages": {
      description: "Get usages for the requested Cognitive Services account",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of usages to return. The supported parameter is name.value (name of the metric, can have an or of multiple names).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsages"],
          "listUsages",
          args,
          false,
        ),
    },
    "listModels": {
      description:
        "List available Models for the requested Cognitive Services account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listModels"],
          "listModels",
          args,
          false,
        ),
    },
    "privateLinkResourcesList": {
      description:
        "Gets the private link resources that need to be created for a Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesList"],
          "privateLinkResourcesList",
          args,
          false,
        ),
    },
    "evaluateDeploymentPolicies": {
      description:
        "Evaluate Azure Policy compliance for a set of hypothetical deployments without creating them.",
      arguments: z.object({
        "deployments": z.array(EvaluateDeploymentPoliciesDeploymentInput)
          .describe(
            "The list of hypothetical deployments to evaluate against Azure Policy.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["evaluateDeploymentPolicies"],
          "evaluateDeploymentPolicies",
          args,
          true,
        ),
    },
    "testRaiExternalSafetyProviderCreateOrUpdate": {
      description:
        "Test the rai safety provider associated with the subscription.",
      arguments: z.object({
        "safetyProviderName": z.string().describe(
          "Path parameter safetyProviderName.",
        ),
        "propertiesArg": RaiExternalSafetyProviderSchemaPropertiesInput
          .describe(
            "Properties of Cognitive Services Rai External Safety provider.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testRaiExternalSafetyProviderCreateOrUpdate"],
          "testRaiExternalSafetyProviderCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
