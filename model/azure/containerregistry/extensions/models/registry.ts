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

// Auto-generated extension model for @swamp/azure/containerregistry/registry
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries.
 *
 * An object that represents a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerRegistry/registries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "importImage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importImage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "source",
        "wire": "source",
      },
      {
        "arg": "targetTags",
        "wire": "targetTags",
      },
      {
        "arg": "untaggedTargetRepositories",
        "wire": "untaggedTargetRepositories",
      },
      {
        "arg": "mode",
        "wire": "mode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/listUsages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "listCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/listCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "regenerateCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/regenerateCredential",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
  },
  "generateCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/generateCredentials",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "tokenId",
        "wire": "tokenId",
      },
      {
        "arg": "expiry",
        "wire": "expiry",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
  "getBuildSourceUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/listBuildSourceUploadUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "listPolicies": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/listPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
  "scheduleRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/scheduleRun",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "isArchiveEnabled",
        "wire": "isArchiveEnabled",
      },
      {
        "arg": "agentPoolName",
        "wire": "agentPoolName",
      },
      {
        "arg": "logTemplate",
        "wire": "logTemplate",
      },
      {
        "arg": "imageNames",
        "wire": "imageNames",
      },
      {
        "arg": "isPushEnabled",
        "wire": "isPushEnabled",
      },
      {
        "arg": "noCache",
        "wire": "noCache",
      },
      {
        "arg": "dockerFilePath",
        "wire": "dockerFilePath",
      },
      {
        "arg": "target",
        "wire": "target",
      },
      {
        "arg": "arguments",
        "wire": "arguments",
      },
      {
        "arg": "timeout",
        "wire": "timeout",
      },
      {
        "arg": "platform",
        "wire": "platform",
      },
      {
        "arg": "agentConfiguration",
        "wire": "agentConfiguration",
      },
      {
        "arg": "sourceLocation",
        "wire": "sourceLocation",
      },
      {
        "arg": "credentials",
        "wire": "credentials",
      },
      {
        "arg": "encodedTaskContent",
        "wire": "encodedTaskContent",
      },
      {
        "arg": "encodedValuesContent",
        "wire": "encodedValuesContent",
      },
      {
        "arg": "values",
        "wire": "values",
      },
      {
        "arg": "taskFilePath",
        "wire": "taskFilePath",
      },
      {
        "arg": "valuesFilePath",
        "wire": "valuesFilePath",
      },
      {
        "arg": "taskId",
        "wire": "taskId",
      },
      {
        "arg": "overrideTaskStepProperties",
        "wire": "overrideTaskStepProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "updatePolicies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/updatePolicies",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "quarantinePolicy",
        "wire": "quarantinePolicy",
      },
      {
        "arg": "trustPolicy",
        "wire": "trustPolicy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
      "2017-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "properties.networkRuleSet",
        "2017-10-01",
        null,
      ],
      [
        "properties.networkRuleSet.defaultAction",
        "2017-10-01",
        null,
      ],
      [
        "properties.networkRuleSet.virtualNetworkRules",
        "2026-11-01",
        null,
      ],
      [
        "properties.networkRuleSet.virtualNetworkRules[].action",
        "2017-10-01",
        null,
      ],
      [
        "properties.networkRuleSet.virtualNetworkRules[].virtualNetworkSubnetResourceId",
        "2025-11-01",
        null,
      ],
      [
        "properties.networkRuleSet.ipRules",
        "2017-10-01",
        null,
      ],
      [
        "properties.networkRuleSet.ipRules[].action",
        "2017-10-01",
        null,
      ],
      [
        "properties.networkRuleSet.ipRules[].value",
        "2017-10-01",
        null,
      ],
      [
        "properties.policies",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.quarantinePolicy",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.quarantinePolicy.status",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.trustPolicy",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.trustPolicy.type",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.trustPolicy.status",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.retentionPolicy",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.retentionPolicy.days",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.retentionPolicy.status",
        "2019-05-01",
        null,
      ],
      [
        "properties.policies.exportPolicy",
        "2021-09-01",
        null,
      ],
      [
        "properties.policies.exportPolicy.status",
        "2021-09-01",
        null,
      ],
      [
        "properties.policies.azureADAuthenticationAsArmPolicy",
        "2025-04-01",
        null,
      ],
      [
        "properties.policies.azureADAuthenticationAsArmPolicy.status",
        "2025-04-01",
        null,
      ],
      [
        "properties.policies.softDeletePolicy",
        "2026-11-01",
        null,
      ],
      [
        "properties.policies.softDeletePolicy.retentionDays",
        "2025-11-01",
        null,
      ],
      [
        "properties.policies.softDeletePolicy.status",
        "2025-11-01",
        null,
      ],
      [
        "properties.encryption",
        "2021-09-01",
        null,
      ],
      [
        "properties.encryption.status",
        "2021-09-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2021-09-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyIdentifier",
        "2021-09-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.identity",
        "2021-09-01",
        null,
      ],
      [
        "properties.dataEndpointEnabled",
        "2021-09-01",
        null,
      ],
      [
        "properties.regionalEndpoints",
        "2026-11-01",
        null,
      ],
      [
        "properties.gaEndpointProtocol",
        "2026-11-01",
        null,
      ],
      [
        "properties.endpointProtocol",
        "2026-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-09-01",
        null,
      ],
      [
        "properties.networkRuleBypassOptions",
        "2021-09-01",
        null,
      ],
      [
        "properties.networkRuleBypassAllowedForTasks",
        "2025-11-01",
        null,
      ],
      [
        "properties.zoneRedundancy",
        "2021-09-01",
        null,
      ],
      [
        "properties.anonymousPullEnabled",
        "2025-04-01",
        null,
      ],
      [
        "properties.metadataSearch",
        "2026-11-01",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2026-11-01",
        null,
      ],
      [
        "properties.writableCacheRepos",
        "2026-11-01",
        null,
      ],
      [
        "properties.roleAssignmentMode",
        "2025-11-01",
        null,
      ],
      [
        "identity",
        "2021-09-01",
        null,
      ],
      [
        "identity.type",
        "2021-09-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkRuleInput = z.object({
  "action": z.string().describe(
    "The action of virtual network rule. Known values: Allow.",
  ).nullish(),
  "virtualNetworkSubnetResourceId": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ),
});

const IPRuleInput = z.object({
  "action": z.string().describe(
    "The action of IP ACL rule. Known values: Allow.",
  ).nullish(),
  "value": z.string().describe(
    "Specifies the IP or IP range in CIDR format. Only IPV4 address is allowed.",
  ),
});

const NetworkRuleSetInput = z.object({
  "defaultAction": z.string().describe(
    "The default action of allow or deny when no other rules match. Known values: Allow, Deny.",
  ),
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "The virtual network rules.",
  ).nullish(),
  "ipRules": z.array(IPRuleInput).describe("The IP ACL rules.").nullish(),
});

const QuarantinePolicyInput = z.object({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const TrustPolicyInput = z.object({
  "type": z.string().describe("The type of trust policy. Known values: Notary.")
    .nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const RetentionPolicyInput = z.object({
  "days": z.number().int().describe(
    "The number of days to retain an untagged manifest after which it gets purged.",
  ).nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const ExportPolicyInput = z.object({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const AzureADAuthenticationAsArmPolicyInput = z.object({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const SoftDeletePolicyInput = z.object({
  "retentionDays": z.number().int().describe(
    "The number of days after which a soft-deleted item is permanently deleted.",
  ).nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const PoliciesInput = z.object({
  "quarantinePolicy": QuarantinePolicyInput.describe(
    "The quarantine policy for a container registry.",
  ).nullish(),
  "trustPolicy": TrustPolicyInput.describe(
    "The content trust policy for a container registry.",
  ).nullish(),
  "retentionPolicy": RetentionPolicyInput.describe(
    "The retention policy for a container registry.",
  ).nullish(),
  "exportPolicy": ExportPolicyInput.describe(
    "The export policy for a container registry.",
  ).nullish(),
  "azureADAuthenticationAsArmPolicy": AzureADAuthenticationAsArmPolicyInput
    .describe(
      "The policy for using Azure Resource Manager audience token for a container registry.",
    ).nullish(),
  "softDeletePolicy": SoftDeletePolicyInput.describe(
    "The soft delete policy for a container registry.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyIdentifier": z.string().describe(
    "Key vault uri to access the encryption key.",
  ).nullish(),
  "identity": z.string().describe(
    "The client id of the identity which will be used to access key vault.",
  ).nullish(),
});

const EncryptionPropertyInput = z.object({
  "status": z.string().describe(
    "Indicates whether or not the encryption is enabled for container registry. Known values: enabled, disabled.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Key vault properties.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The SKU name of the container registry. Required for registry creation. Known values: Classic, Basic, Standard, Premium.",
  ),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "virtualNetworkSubnetResourceId": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "value": z.string().nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
});

const QuarantinePolicyCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const TrustPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "status": z.string().nullish(),
});

const RetentionPolicyCreate: z.ZodType = z.object({
  "days": z.number().int().nullish(),
  "status": z.string().nullish(),
});

const ExportPolicyCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const AzureADAuthenticationAsArmPolicyCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const SoftDeletePolicyCreate: z.ZodType = z.object({
  "retentionDays": z.number().int().nullish(),
  "status": z.string().nullish(),
});

const PoliciesCreate: z.ZodType = z.object({
  "quarantinePolicy": QuarantinePolicyCreate.nullish(),
  "trustPolicy": TrustPolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
  "exportPolicy": ExportPolicyCreate.nullish(),
  "azureADAuthenticationAsArmPolicy": AzureADAuthenticationAsArmPolicyCreate
    .nullish(),
  "softDeletePolicy": SoftDeletePolicyCreate.nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "identity": z.string().nullish(),
});

const EncryptionPropertyCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
});

const RegistryPropertiesCreate: z.ZodType = z.object({
  "adminUserEnabled": z.boolean().nullish(),
  "networkRuleSet": NetworkRuleSetCreate.nullish(),
  "policies": PoliciesCreate.nullish(),
  "encryption": EncryptionPropertyCreate.nullish(),
  "dataEndpointEnabled": z.boolean().nullish(),
  "regionalEndpoints": z.string().nullish(),
  "gaEndpointProtocol": z.string().nullish(),
  "endpointProtocol": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleBypassOptions": z.string().nullish(),
  "networkRuleBypassAllowedForTasks": z.boolean().nullish(),
  "zoneRedundancy": z.string().nullish(),
  "anonymousPullEnabled": z.boolean().nullish(),
  "metadataSearch": z.string().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
  "writableCacheRepos": z.string().nullish(),
  "roleAssignmentMode": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "virtualNetworkSubnetResourceId": z.string().nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "value": z.string().nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
});

const QuarantinePolicyUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const TrustPolicyUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "status": z.string().nullish(),
});

const RetentionPolicyUpdate: z.ZodType = z.object({
  "days": z.number().int().nullish(),
  "status": z.string().nullish(),
});

const ExportPolicyUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const AzureADAuthenticationAsArmPolicyUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const SoftDeletePolicyUpdate: z.ZodType = z.object({
  "retentionDays": z.number().int().nullish(),
  "status": z.string().nullish(),
});

const PoliciesUpdate: z.ZodType = z.object({
  "quarantinePolicy": QuarantinePolicyUpdate.nullish(),
  "trustPolicy": TrustPolicyUpdate.nullish(),
  "retentionPolicy": RetentionPolicyUpdate.nullish(),
  "exportPolicy": ExportPolicyUpdate.nullish(),
  "azureADAuthenticationAsArmPolicy": AzureADAuthenticationAsArmPolicyUpdate
    .nullish(),
  "softDeletePolicy": SoftDeletePolicyUpdate.nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "identity": z.string().nullish(),
});

const EncryptionPropertyUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
});

const RegistryPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "adminUserEnabled": z.boolean().nullish(),
  "networkRuleSet": NetworkRuleSetUpdate.nullish(),
  "policies": PoliciesUpdate.nullish(),
  "encryption": EncryptionPropertyUpdate.nullish(),
  "dataEndpointEnabled": z.boolean().nullish(),
  "regionalEndpoints": z.string().nullish(),
  "endpointProtocol": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleBypassOptions": z.string().nullish(),
  "networkRuleBypassAllowedForTasks": z.boolean().nullish(),
  "anonymousPullEnabled": z.boolean().nullish(),
  "metadataSearch": z.string().nullish(),
  "writableCacheRepos": z.string().nullish(),
  "roleAssignmentMode": z.string().nullish(),
});

const ImportSourceCredentialsInput = z.object({
  "username": z.string().describe(
    "The username to authenticate with the source registry.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password used to authenticate with the source registry.",
  ),
});

const ImportSourceInput = z.object({
  "resourceId": z.string().describe(
    "The resource identifier of the source Azure Container Registry.",
  ).nullish(),
  "registryUri": z.string().describe(
    "The address of the source registry (e.g. 'mcr.microsoft.com').",
  ).nullish(),
  "credentials": ImportSourceCredentialsInput.describe(
    "Credentials used when importing from a registry uri.",
  ).nullish(),
  "sourceImage": z.string().describe(
    "Repository name of the source image.\nSpecify an image by repository ('hello-world'). This will use the 'latest' tag.\nSpecify an image by tag ('hello-world:latest').\nSpecify an image by sha256-based manifest digest ('hello-world@sha256:abc123').",
  ),
});

const ArgumentInput = z.object({
  "name": z.string().describe("The name of the argument."),
  "value": z.string().describe("The value of the argument."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the argument represents a secret and want to be removed from build logs.",
  ).nullish(),
});

const PlatformPropertiesInput = z.object({
  "os": z.string().describe(
    "The operating system type required for the run. Known values: Windows, Linux.",
  ),
  "architecture": z.string().describe(
    "The OS architecture. Known values: amd64, x86, 386, arm, arm64.",
  ).nullish(),
  "variant": z.string().describe(
    "Variant of the CPU. Known values: v6, v7, v8.",
  ).nullish(),
});

const AgentPropertiesInput = z.object({
  "cpu": z.number().int().describe(
    "The CPU configuration in terms of number of cores required for the run.",
  ).nullish(),
});

const SourceRegistryCredentialsInput = z.object({
  "identity": z.string().describe(
    "The Entra identity used for source registry login.\nThe value is `[system]` for system-assigned managed identity, `[caller]` for caller identity,\nand client ID for user-assigned managed identity.",
  ).nullish(),
  "loginMode": z.string().describe(
    "The authentication mode which determines the source registry login scope. The credentials for the source registry\nwill be generated using the given scope. These credentials will be used to login to\nthe source registry during the run. Known values: None, Default.",
  ).nullish(),
});

const SecretObjectInput = z.object({
  "value": z.string().describe(
    "The value of the secret. The format of this value will be determined\nbased on the type of the secret object. If the type is Opaque, the value will be\nused as is without any modification.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the secret object which determines how the value of the secret object has to be\ninterpreted. Known values: Opaque, Vaultsecret.",
  ).nullish(),
});

const CustomRegistryCredentialsInput = z.object({
  "userName": SecretObjectInput.describe(
    "The username for logging into the custom registry.",
  ).nullish(),
  "password": SecretObjectInput.describe(
    "The password for logging into the custom registry. The password is a secret\nobject that allows multiple ways of providing the value for it.",
  ).nullish(),
  "identity": z.string().describe(
    "Indicates the managed identity assigned to the custom credential. If a user-assigned identity\nthis value is the Client ID. If a system-assigned identity, the value will be `system`. In\nthe case of a system-assigned identity, the Client ID will be determined by the runner. This\nidentity may be used to authenticate to key vault to retrieve credentials or it may be the only\nsource of authentication used for accessing the registry.",
  ).nullish(),
});

const CredentialsInput = z.object({
  "sourceRegistry": SourceRegistryCredentialsInput.describe(
    "Describes the credential parameters for accessing the source registry.",
  ).nullish(),
  "customRegistries": z.record(
    z.string(),
    CustomRegistryCredentialsInput.nullable(),
  ).describe(
    "Describes the credential parameters for accessing other custom registries. The key\nfor the dictionary item will be the registry login server (myregistry.azurecr.io) and\nthe value of the item will be the registry credentials for accessing the registry.",
  ).nullish(),
});

const SetValueInput = z.object({
  "name": z.string().describe("The name of the overridable value."),
  "value": z.string().describe("The overridable value."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the value represents a secret or not.",
  ).nullish(),
});

const OverrideTaskStepPropertiesInput = z.object({
  "contextPath": z.string().describe(
    "The source context against which run has to be queued.",
  ).nullish(),
  "file": z.string().describe("The file against which run has to be queued.")
    .nullish(),
  "arguments": z.array(ArgumentInput).describe(
    "Gets or sets the collection of override arguments to be used when\nexecuting a build step.",
  ).nullish(),
  "target": z.string().describe(
    "The name of the target build stage for the docker build.",
  ).nullish(),
  "values": z.array(SetValueInput).describe(
    "The collection of overridable values that can be passed when running a Task.",
  ).nullish(),
  "updateTriggerToken": z.string().describe(
    "Base64 encoded update trigger token that will be attached with the base image trigger webhook.",
  ).nullish(),
});

const QuarantinePolicyInput2 = z.object({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
  ).nullish(),
});

const TrustPolicyInput2 = z.object({
  "type": z.string().describe("The type of trust policy. Known values: Notary.")
    .nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not. Known values: enabled, disabled.",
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

const Status = z.looseObject({
  "displayStatus": z.string().describe("The short label for the status.")
    .nullish(),
  "message": z.string().describe(
    "The detailed message for the status, including alerts and error messages.",
  ).nullish(),
  "timestamp": z.string().describe(
    "The timestamp when the status was changed to the current value.",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "action": z.string().describe("The action of virtual network rule.")
    .nullish(),
  "virtualNetworkSubnetResourceId": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ).nullish(),
});

const IPRule = z.looseObject({
  "action": z.string().describe("The action of IP ACL rule.").nullish(),
  "value": z.string().describe(
    "Specifies the IP or IP range in CIDR format. Only IPV4 address is allowed.",
  ).nullish(),
});

const NetworkRuleSet = z.looseObject({
  "defaultAction": z.string().describe(
    "The default action of allow or deny when no other rules match.",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The virtual network rules.",
  ).nullish(),
  "ipRules": z.array(IPRule).describe("The IP ACL rules.").nullish(),
});

const QuarantinePolicy = z.looseObject({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const TrustPolicy = z.looseObject({
  "type": z.string().describe("The type of trust policy.").nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const RetentionPolicy = z.looseObject({
  "days": z.number().int().describe(
    "The number of days to retain an untagged manifest after which it gets purged.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "The timestamp when the policy was last updated.",
  ).nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const ExportPolicy = z.looseObject({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const AzureADAuthenticationAsArmPolicy = z.looseObject({
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const SoftDeletePolicy = z.looseObject({
  "retentionDays": z.number().int().describe(
    "The number of days after which a soft-deleted item is permanently deleted.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "The timestamp when the policy was last updated.",
  ).nullish(),
  "status": z.string().describe(
    "The value that indicates whether the policy is enabled or not.",
  ).nullish(),
});

const Policies = z.looseObject({
  "quarantinePolicy": QuarantinePolicy.describe(
    "The quarantine policy for a container registry.",
  ).nullish(),
  "trustPolicy": TrustPolicy.describe(
    "The content trust policy for a container registry.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "The retention policy for a container registry.",
  ).nullish(),
  "exportPolicy": ExportPolicy.describe(
    "The export policy for a container registry.",
  ).nullish(),
  "azureADAuthenticationAsArmPolicy": AzureADAuthenticationAsArmPolicy.describe(
    "The policy for using Azure Resource Manager audience token for a container registry.",
  ).nullish(),
  "softDeletePolicy": SoftDeletePolicy.describe(
    "The soft delete policy for a container registry.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyIdentifier": z.string().describe(
    "Key vault uri to access the encryption key.",
  ).nullish(),
  "versionedKeyIdentifier": z.string().describe(
    "The fully qualified key identifier that includes the version of the key that is actually used for encryption.",
  ).nullish(),
  "identity": z.string().describe(
    "The client id of the identity which will be used to access key vault.",
  ).nullish(),
  "keyRotationEnabled": z.boolean().describe(
    "Auto key rotation status for a CMK enabled registry.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "Timestamp of the last successful key rotation.",
  ).nullish(),
});

const EncryptionProperty = z.looseObject({
  "status": z.string().describe(
    "Indicates whether or not the encryption is enabled for container registry.",
  ).nullish(),
  "keyVaultProperties": KeyVaultProperties.describe("Key vault properties.")
    .nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "This is private endpoint resource created with Microsoft.Network resource provider.",
  ).nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The description for connection status. For example if connection is rejected it can indicate reason for rejection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private endpoint.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties of a private endpoint connection.",
  ).nullish(),
});

const RegistryProperties = z.looseObject({
  "loginServer": z.string().describe(
    "The URL that can be used to log into the container registry.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The creation date of the container registry in ISO8601 format.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the container registry at the time the operation was called.",
  ).nullish(),
  "status": Status.describe(
    "The status of the container registry at the time the operation was called.",
  ).nullish(),
  "adminUserEnabled": z.boolean().describe(
    "The value that indicates whether the admin user is enabled.",
  ).nullish(),
  "networkRuleSet": NetworkRuleSet.describe(
    "The network rule set for a container registry.",
  ).nullish(),
  "policies": Policies.describe("The policies for a container registry.")
    .nullish(),
  "encryption": EncryptionProperty.describe(
    "The encryption settings of container registry.",
  ).nullish(),
  "dataEndpointEnabled": z.boolean().describe(
    "Enable a single data endpoint per region for serving data.",
  ).nullish(),
  "dataEndpointHostNames": z.array(z.string()).describe(
    "List of host names that will serve data when dataEndpointEnabled is true.",
  ).nullish(),
  "regionalEndpoints": z.string().describe(
    "Enable per-region endpoints for accessing registry.",
  ).nullish(),
  "regionalEndpointHostNames": z.array(z.string()).describe(
    "List of host names that will serve registry when RegionalEndpoints is enabled.",
  ).nullish(),
  "gaEndpointProtocol": z.string().describe(
    "The connectivity protocol for the registry, such as IPv4 or dual stack (IPv4 and IPv6).",
  ).nullish(),
  "endpointProtocol": z.string().describe(
    "The connectivity protocol for the registry, such as IPv4 or dual stack (IPv4 and IPv6).",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections for a container registry.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for the container registry.",
  ).nullish(),
  "networkRuleBypassOptions": z.string().describe(
    "Whether to allow trusted Azure services to access a network restricted registry.",
  ).nullish(),
  "networkRuleBypassAllowedForTasks": z.boolean().describe(
    "Whether or not Tasks allowed to bypass the network rules for this container registry.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "Whether or not zone redundancy is enabled for this container registry",
  ).nullish(),
  "anonymousPullEnabled": z.boolean().describe(
    "Enables registry-wide pull from unauthenticated clients.",
  ).nullish(),
  "metadataSearch": z.string().describe(
    "Determines whether registry artifacts are indexed for metadata search.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "Determines the domain name label reuse scope.",
  ).nullish(),
  "writableCacheRepos": z.string().describe(
    "Whether to allow cache operations that write to repositories in this registry.",
  ).nullish(),
  "roleAssignmentMode": z.string().describe(
    "Determines registry role assignment mode.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The SKU name of the container registry. Required for registry creation.",
  ).nullish(),
  "tier": z.string().describe("The SKU tier based on the SKU name.").nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Registry = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the container registry.").nullish(),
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
  "properties": RegistryProperties.describe(
    "The properties of the container registry.",
  ).nullish(),
  "sku": Sku.describe("The SKU of the container registry.").nullish(),
  "identity": IdentityProperties.describe(
    "The identity of the container registry.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RegistryPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "properties": RegistryPropertiesUpdateParametersUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the registry (path parameter registryName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "adminUserEnabled": z.boolean().describe(
      "The value that indicates whether the admin user is enabled.",
    ).nullish(),
    "networkRuleSet": NetworkRuleSetInput.describe(
      "The network rule set for a container registry.",
    ).nullish(),
    "policies": PoliciesInput.describe("The policies for a container registry.")
      .nullish(),
    "encryption": EncryptionPropertyInput.describe(
      "The encryption settings of container registry.",
    ).nullish(),
    "dataEndpointEnabled": z.boolean().describe(
      "Enable a single data endpoint per region for serving data.",
    ).nullish(),
    "regionalEndpoints": z.string().describe(
      "Enable per-region endpoints for accessing registry. Known values: Enabled, Disabled.",
    ).nullish(),
    "gaEndpointProtocol": z.string().describe(
      "The connectivity protocol for the registry, such as IPv4 or dual stack (IPv4 and IPv6). Known values: IPv4, IPv4AndIPv6.",
    ).nullish(),
    "endpointProtocol": z.string().describe(
      "The connectivity protocol for the registry, such as IPv4 or dual stack (IPv4 and IPv6). Known values: IPv4, IPv4AndIPv6.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for the container registry. Known values: Enabled, Disabled.",
    ).nullish(),
    "networkRuleBypassOptions": z.string().describe(
      "Whether to allow trusted Azure services to access a network restricted registry. Known values: AzureServices, None.",
    ).nullish(),
    "networkRuleBypassAllowedForTasks": z.boolean().describe(
      "Whether or not Tasks allowed to bypass the network rules for this container registry.",
    ).nullish(),
    "zoneRedundancy": z.string().describe(
      "Whether or not zone redundancy is enabled for this container registry Known values: Enabled, Disabled.",
    ).nullish(),
    "anonymousPullEnabled": z.boolean().describe(
      "Enables registry-wide pull from unauthenticated clients.",
    ).nullish(),
    "metadataSearch": z.string().describe(
      "Determines whether registry artifacts are indexed for metadata search. Known values: Enabled, Disabled.",
    ).nullish(),
    "autoGeneratedDomainNameLabelScope": z.string().describe(
      "Determines the domain name label reuse scope. Known values: Unsecure, TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
    ).nullish(),
    "writableCacheRepos": z.string().describe(
      "Whether to allow cache operations that write to repositories in this registry. Known values: Enabled, Disabled.",
    ).nullish(),
    "roleAssignmentMode": z.string().describe(
      "Determines registry role assignment mode. Known values: AbacRepositoryPermissions, LegacyRegistryPermissions.",
    ).nullish(),
  }).describe("The properties of the container registry.").nullish(),
  "sku": SkuInput.describe("The SKU of the container registry.").nullish(),
  "identity": IdentityPropertiesInput.describe(
    "The identity of the container registry.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries. Registered at `@swamp/azure/containerregistry/registry`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: getBuildSourceUploadUrl, listPolicies, scheduleRun, updatePolicies",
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
        "Microsoft.ContainerRegistry/registries as last read from Azure",
      schema: Registry,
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
      description: "A registry found by list, named from its ARM ID",
      schema: Registry,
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
        "Create the registry, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a container registry with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "importImage": {
      description:
        "Copies an image to this container registry from the specified container registry.",
      arguments: z.object({
        "source": ImportSourceInput.describe("The source of the image.")
          .nullish(),
        "targetTags": z.array(z.string()).describe(
          "List of strings of the form repo[:tag]. When tag is omitted the source will be used (or 'latest' if source tag is also omitted).",
        ).nullish(),
        "untaggedTargetRepositories": z.array(z.string()).describe(
          "List of strings of repository names to do a manifest only copy. No tag will be created.",
        ).nullish(),
        "mode": z.string().describe(
          "When Force, any existing target tags will be overwritten. When NoForce, any existing target tags will fail the operation before any copying begins. Known values: NoForce, Force.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importImage"],
          "importImage",
          args,
          true,
        ),
    },
    "listUsages": {
      description:
        "Gets the quota usages for the specified container registry.",
      arguments: z.object({}),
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
    "listCredentials": {
      description:
        "Lists the login credentials for the specified container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateCredential": {
      description:
        "Regenerates one of the login credentials for the specified container registry.",
      arguments: z.object({
        "nameArg": z.enum(["password", "password2"]).describe(
          "Specifies name of the password which should be regenerated -- password or password2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateCredential"],
          "regenerateCredential",
          args,
          true,
          "secretResult",
        ),
    },
    "generateCredentials": {
      description:
        "Generate keys for a token of a specified container registry.",
      arguments: z.object({
        "tokenId": z.string().describe(
          "The resource ID of the token for which credentials have to be generated.",
        ).nullish(),
        "expiry": z.string().describe(
          "The expiry date of the generated credentials after which the credentials become invalid.",
        ).nullish(),
        "nameArg": z.string().describe(
          "Specifies name of the password which should be regenerated if any -- password1 or password2. Known values: password1, password2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateCredentials"],
          "generateCredentials",
          args,
          true,
          "secretResult",
        ),
    },
    "getBuildSourceUploadUrl": {
      description:
        "Get the upload location for the user to be able to upload the source.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBuildSourceUploadUrl"],
          "getBuildSourceUploadUrl",
          args,
          false,
        ),
    },
    "listPolicies": {
      description: "Lists the policies for the specified container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPolicies"],
          "listPolicies",
          args,
          false,
        ),
    },
    "scheduleRun": {
      description:
        "Schedules a new run based on the request parameters and add it to the run queue.",
      arguments: z.object({
        "type": z.string().describe("The type of the run request.").nullish(),
        "isArchiveEnabled": z.boolean().describe(
          "The value that indicates whether archiving is enabled for the run or not.",
        ).nullish(),
        "agentPoolName": z.string().describe(
          "The dedicated agent pool for the run.",
        ).nullish(),
        "logTemplate": z.string().describe(
          "The template that describes the repository and tag information for run log artifact.",
        ).nullish(),
        "imageNames": z.array(z.string()).describe(
          "The fully qualified image names including the repository and tag.",
        ).nullish(),
        "isPushEnabled": z.boolean().describe(
          "The value of this property indicates whether the image built should be pushed to the registry or not.",
        ).nullish(),
        "noCache": z.boolean().describe(
          "The value of this property indicates whether the image cache is enabled or not.",
        ).nullish(),
        "dockerFilePath": z.string().describe(
          "The Docker file path relative to the source location.",
        ).nullish(),
        "target": z.string().describe(
          "The name of the target build stage for the docker build.",
        ).nullish(),
        "arguments": z.array(ArgumentInput).describe(
          "The collection of override arguments to be used when executing the run.",
        ).nullish(),
        "timeout": z.number().int().describe("Run timeout in seconds.")
          .nullish(),
        "platform": PlatformPropertiesInput.describe(
          "The platform properties against which the run has to happen.",
        ).nullish(),
        "agentConfiguration": AgentPropertiesInput.describe(
          "The machine configuration of the run agent.",
        ).nullish(),
        "sourceLocation": z.string().describe(
          "The URL(absolute or relative) of the source context. It can be an URL to a tar or git repository.\nIf it is relative URL, the relative path should be obtained from calling listBuildSourceUploadUrl API.",
        ).nullish(),
        "credentials": CredentialsInput.describe(
          "The properties that describes a set of credentials that will be used when this run is invoked.",
        ).nullish(),
        "encodedTaskContent": z.string().describe(
          "Base64 encoded value of the template/definition file content.",
        ).nullish(),
        "encodedValuesContent": z.string().describe(
          "Base64 encoded value of the parameters/values file content.",
        ).nullish(),
        "values": z.array(SetValueInput).describe(
          "The collection of overridable values that can be passed when running a task.",
        ).nullish(),
        "taskFilePath": z.string().describe(
          "The template/definition file path relative to the source.",
        ).nullish(),
        "valuesFilePath": z.string().describe(
          "The values/parameters file path relative to the source.",
        ).nullish(),
        "taskId": z.string().describe(
          "The resource ID of task against which run has to be queued.",
        ).nullish(),
        "overrideTaskStepProperties": OverrideTaskStepPropertiesInput.describe(
          "Set of overridable parameters that can be passed when running a Task.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scheduleRun"],
          "scheduleRun",
          args,
          true,
        ),
    },
    "updatePolicies": {
      description: "Updates the policies for the specified container registry.",
      arguments: z.object({
        "quarantinePolicy": QuarantinePolicyInput2.describe(
          "An object that represents quarantine policy for a container registry.",
        ).nullish(),
        "trustPolicy": TrustPolicyInput2.describe(
          "An object that represents content trust policy for a container registry.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updatePolicies"],
          "updatePolicies",
          args,
          true,
        ),
    },
  },
};
