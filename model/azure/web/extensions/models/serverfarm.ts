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

// Auto-generated extension model for @swamp/azure/web/serverfarm
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/serverfarms.
 *
 * App Service plan.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/serverfarms",
    "lro": false,
    "query": [
      {
        "arg": "detailed",
        "wire": "detailed",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "getServerFarmRdpPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/getrdppassword",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
    ],
  },
  "recycleManagedInstanceWorker": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/recycleinstance",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
    ],
    "pathArgs": {
      "workerName": "workerName",
    },
  },
  "getServerFarmInstanceDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/listinstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
    ],
  },
  "listCapabilities": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "listHybridConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/hybridConnectionRelays",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "restartWebApps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/restartSites",
    "lro": false,
    "query": [
      {
        "arg": "softRestart",
        "wire": "softRestart",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "startWebApps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/startSites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
    ],
  },
  "stopWebApps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/stopSites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
    ],
  },
  "listWebApps": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/sites",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "getServerFarmSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/usages",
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
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "rebootWorker": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/reboot",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "workerName": "workerName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "serverfarms",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.elasticScaleEnabled",
        "2021-01-15",
        null,
      ],
      [
        "properties.maximumElasticWorkerCount",
        "2018-02-01",
        null,
      ],
      [
        "properties.isSpot",
        "2016-09-01",
        null,
      ],
      [
        "properties.spotExpirationTime",
        "2016-09-01",
        null,
      ],
      [
        "properties.freeOfferExpirationTime",
        "2018-02-01",
        null,
      ],
      [
        "properties.isXenon",
        "2018-02-01",
        null,
      ],
      [
        "properties.hyperV",
        "2018-02-01",
        null,
      ],
      [
        "properties.targetWorkerCount",
        "2016-09-01",
        null,
      ],
      [
        "properties.targetWorkerSizeId",
        "2016-09-01",
        null,
      ],
      [
        "properties.kubeEnvironmentProfile",
        "2020-12-01",
        null,
      ],
      [
        "properties.kubeEnvironmentProfile.id",
        "2020-12-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2021-02-01",
        null,
      ],
      [
        "properties.asyncScalingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.planDefaultIdentity",
        "2025-03-01",
        null,
      ],
      [
        "properties.planDefaultIdentity.identityType",
        "2025-03-01",
        null,
      ],
      [
        "properties.planDefaultIdentity.userAssignedIdentityResourceId",
        "2025-03-01",
        null,
      ],
      [
        "properties.isCustomMode",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters[].registryKey",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters[].type",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters[].keyVaultSecretReference",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters[].keyVaultSecretReference.secretUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.registryAdapters[].keyVaultSecretReference.referenceStatus",
        "2025-03-01",
        null,
      ],
      [
        "properties.installScripts",
        "2025-03-01",
        null,
      ],
      [
        "properties.installScripts[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.installScripts[].source",
        "2025-03-01",
        null,
      ],
      [
        "properties.installScripts[].source.sourceUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.installScripts[].source.type",
        "2025-03-01",
        null,
      ],
      [
        "properties.network",
        "2025-03-01",
        null,
      ],
      [
        "properties.network.virtualNetworkSubnetId",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].type",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].source",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].destinationPath",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].credentialsKeyVaultReference",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].credentialsKeyVaultReference.secretUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageMounts[].credentialsKeyVaultReference.referenceStatus",
        "2025-03-01",
        null,
      ],
      [
        "properties.rdpEnabled",
        "2025-03-01",
        null,
      ],
      [
        "sku.skuCapacity",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.minimum",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.maximum",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.elasticMaximum",
        "2020-12-01",
        null,
      ],
      [
        "sku.skuCapacity.default",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.scaleType",
        "2016-09-01",
        null,
      ],
      [
        "sku.locations",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].name",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].value",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].reason",
        "2016-09-01",
        null,
      ],
      [
        "extendedLocation",
        "2021-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2021-01-01",
        null,
      ],
      [
        "identity",
        "2025-03-01",
        null,
      ],
      [
        "identity.type",
        "2025-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HostingEnvironmentProfileInput = z.object({
  "id": z.string().describe("Resource ID of the App Service Environment.")
    .nullish(),
});

const KubeEnvironmentProfileInput = z.object({
  "id": z.string().describe("Resource ID of the Kubernetes Environment.")
    .nullish(),
});

const DefaultIdentityInput = z.object({
  "identityType": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const KeyVaultReferenceWithStatusInput = z.object({
  "secretUri": z.string().describe("Key vault secret URI.").nullish(),
  "referenceStatus": z.string().describe(
    "Reference status of the key vault secret.",
  ).nullish(),
});

const RegistryAdapterInput = z.object({
  "registryKey": z.string().describe("Registry key for the adapter.").nullish(),
  "type": z.string().describe(
    "Type of the registry adapter. Known values: Binary, String, Expand_String, Multi_String, DWord, QWord.",
  ).nullish(),
  "keyVaultSecretReference": KeyVaultReferenceWithStatusInput.describe(
    "Key vault reference to the value that will be placed in the registry location",
  ).nullish(),
});

const InstallScriptSourceInput = z.object({
  "sourceUri": z.string().describe(
    "Install script source URI where the install script file will be fetched from.",
  ).nullish(),
  "type": z.string().describe(
    "Type of the install script. Known values: RemoteAzureBlob, PlatformStorage.",
  ).nullish(),
});

const InstallScriptInput = z.object({
  "name": z.string().describe("Name of the install script.").nullish(),
  "source": InstallScriptSourceInput.describe("Source of the install script.")
    .nullish(),
});

const ServerFarmNetworkSettingsInput = z.object({
  "virtualNetworkSubnetId": z.string().describe(
    "Azure Resource Manager ID of the Virtual network and subnet to be joined by Regional VNET Integration. This must be of the form /subscriptions/{subscriptionName}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}",
  ).nullish(),
});

const StorageMountInput = z.object({
  "name": z.string().describe("Name of the storage mount.").nullish(),
  "type": z.string().describe(
    "Type of the storage mount. Known values: AzureFiles, LocalStorage, FileShare.",
  ).nullish(),
  "source": z.string().describe("Source of the fileshare/storage.").nullish(),
  "destinationPath": z.string().describe(
    "Path on worker where storage will be mounted.",
  ).nullish(),
  "credentialsKeyVaultReference": KeyVaultReferenceWithStatusInput.describe(
    "KV reference to the credentials to connect to the share.",
  ).nullish(),
});

const AppServicePlanPropertiesInput = z.object({
  "workerTierName": z.string().describe(
    "Target worker tier assigned to the App Service plan.",
  ).nullish(),
  "hostingEnvironmentProfile": HostingEnvironmentProfileInput.describe(
    "Specification for the App Service Environment to use for the App Service plan. Set at create; cannot change.",
  ).nullish(),
  "perSiteScaling": z.boolean().describe(
    "If <code>true</code>, apps assigned to this App Service plan can be scaled independently.\nIf <code>false</code>, apps assigned to this App Service plan will scale to all instances of the plan.",
  ).nullish(),
  "elasticScaleEnabled": z.boolean().describe(
    "ServerFarm supports ElasticScale. Apps in this plan will scale as if the ServerFarm was ElasticPremium sku",
  ).nullish(),
  "maximumElasticWorkerCount": z.number().int().describe(
    "Maximum number of total workers allowed for this ElasticScaleEnabled App Service Plan",
  ).nullish(),
  "isSpot": z.boolean().describe(
    "If <code>true</code>, this App Service Plan owns spot instances.",
  ).nullish(),
  "spotExpirationTime": z.string().describe(
    "The time when the server farm expires. Valid only if it is a spot server farm.",
  ).nullish(),
  "freeOfferExpirationTime": z.string().describe(
    "The time when the server farm free offer expires.",
  ).nullish(),
  "reserved": z.boolean().describe(
    "If Linux app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
  ).nullish(),
  "isXenon": z.boolean().describe(
    "Obsolete: If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
  ).nullish(),
  "hyperV": z.boolean().describe(
    "If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
  ).nullish(),
  "targetWorkerCount": z.number().int().describe("Scaling worker count.")
    .nullish(),
  "targetWorkerSizeId": z.number().int().describe("Scaling worker size ID.")
    .nullish(),
  "kubeEnvironmentProfile": KubeEnvironmentProfileInput.describe(
    "Specification for the Kubernetes Environment to use for the App Service plan.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "If <code>true</code>, this App Service Plan will perform availability zone balancing.\nIf <code>false</code>, this App Service Plan will not perform availability zone balancing.",
  ).nullish(),
  "asyncScalingEnabled": z.boolean().describe(
    "If <code>true</code>, this App Service Plan will attempt to scale asynchronously if there are insufficient workers to scale synchronously.\nIf <code>false</code>, this App Service Plan will only attempt sync scaling.",
  ).nullish(),
  "planDefaultIdentity": DefaultIdentityInput.describe(
    "Identity to use by platform for various features and integrations using managed identity.",
  ).nullish(),
  "isCustomMode": z.boolean().describe(
    "Whether this server farm is in custom mode.",
  ).nullish(),
  "registryAdapters": z.array(RegistryAdapterInput).describe(
    "Registry adapters associated with this App Service plan.",
  ).nullish(),
  "installScripts": z.array(InstallScriptInput).describe(
    "Install scripts associated with this App Service plan.",
  ).nullish(),
  "network": ServerFarmNetworkSettingsInput.describe(
    "All network settings for the server farm.",
  ).nullish(),
  "storageMounts": z.array(StorageMountInput).describe(
    "Storage mounts associated with this App Service plan.",
  ).nullish(),
  "rdpEnabled": z.boolean().describe(
    "If <code>true</code>, RDP access is enabled for this App Service plan. Only applicable for IsCustomMode ASPs.\nIf <code>false</code>, RDP access is disabled.",
  ).nullish(),
});

const SkuCapacityInput = z.object({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const CapabilityInput = z.object({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescriptionInput = z.object({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacityInput.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(CapabilityInput).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("Name of extended location.").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const HostingEnvironmentProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KubeEnvironmentProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DefaultIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const KeyVaultReferenceWithStatusCreate: z.ZodType = z.object({
  "secretUri": z.string().nullish(),
  "referenceStatus": z.string().nullish(),
});

const RegistryAdapterCreate: z.ZodType = z.object({
  "registryKey": z.string().nullish(),
  "type": z.string().nullish(),
  "keyVaultSecretReference": KeyVaultReferenceWithStatusCreate.nullish(),
});

const InstallScriptSourceCreate: z.ZodType = z.object({
  "sourceUri": z.string().nullish(),
  "type": z.string().nullish(),
});

const InstallScriptCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "source": InstallScriptSourceCreate.nullish(),
});

const ServerFarmNetworkSettingsCreate: z.ZodType = z.object({
  "virtualNetworkSubnetId": z.string().nullish(),
});

const StorageMountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "source": z.string().nullish(),
  "destinationPath": z.string().nullish(),
  "credentialsKeyVaultReference": KeyVaultReferenceWithStatusCreate.nullish(),
});

const AppServicePlanPropertiesCreate: z.ZodType = z.object({
  "workerTierName": z.string().nullish(),
  "hostingEnvironmentProfile": HostingEnvironmentProfileCreate.nullish(),
  "perSiteScaling": z.boolean().nullish(),
  "elasticScaleEnabled": z.boolean().nullish(),
  "maximumElasticWorkerCount": z.number().int().nullish(),
  "isSpot": z.boolean().nullish(),
  "spotExpirationTime": z.string().nullish(),
  "freeOfferExpirationTime": z.string().nullish(),
  "reserved": z.boolean().nullish(),
  "isXenon": z.boolean().nullish(),
  "hyperV": z.boolean().nullish(),
  "targetWorkerCount": z.number().int().nullish(),
  "targetWorkerSizeId": z.number().int().nullish(),
  "kubeEnvironmentProfile": KubeEnvironmentProfileCreate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "asyncScalingEnabled": z.boolean().nullish(),
  "planDefaultIdentity": DefaultIdentityCreate.nullish(),
  "isCustomMode": z.boolean().nullish(),
  "registryAdapters": z.array(RegistryAdapterCreate).nullish(),
  "installScripts": z.array(InstallScriptCreate).nullish(),
  "network": ServerFarmNetworkSettingsCreate.nullish(),
  "storageMounts": z.array(StorageMountCreate).nullish(),
  "rdpEnabled": z.boolean().nullish(),
});

const SkuCapacityCreate: z.ZodType = z.object({
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
  "elasticMaximum": z.number().int().nullish(),
  "default": z.number().int().nullish(),
  "scaleType": z.string().nullish(),
});

const CapabilityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "reason": z.string().nullish(),
});

const SkuDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "skuCapacity": SkuCapacityCreate.nullish(),
  "locations": z.array(z.string()).nullish(),
  "capabilities": z.array(CapabilityCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const KubeEnvironmentProfileUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AppServicePlanPatchResourcePropertiesUpdate: z.ZodType = z.object({
  "workerTierName": z.string().nullish(),
  "perSiteScaling": z.boolean().nullish(),
  "elasticScaleEnabled": z.boolean().nullish(),
  "maximumElasticWorkerCount": z.number().int().nullish(),
  "isSpot": z.boolean().nullish(),
  "spotExpirationTime": z.string().nullish(),
  "freeOfferExpirationTime": z.string().nullish(),
  "targetWorkerCount": z.number().int().nullish(),
  "targetWorkerSizeId": z.number().int().nullish(),
  "kubeEnvironmentProfile": KubeEnvironmentProfileUpdate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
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

const HostingEnvironmentProfile = z.looseObject({
  "id": z.string().describe("Resource ID of the App Service Environment.")
    .nullish(),
  "name": z.string().describe("Name of the App Service Environment.").nullish(),
  "type": z.string().describe("Resource type of the App Service Environment.")
    .nullish(),
});

const KubeEnvironmentProfile = z.looseObject({
  "id": z.string().describe("Resource ID of the Kubernetes Environment.")
    .nullish(),
  "name": z.string().describe("Name of the Kubernetes Environment.").nullish(),
  "type": z.string().describe("Resource type of the Kubernetes Environment.")
    .nullish(),
});

const DefaultIdentity = z.looseObject({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const KeyVaultReferenceWithStatus = z.looseObject({
  "secretUri": z.string().describe("Key vault secret URI.").nullish(),
  "referenceStatus": z.string().describe(
    "Reference status of the key vault secret.",
  ).nullish(),
});

const RegistryAdapter = z.looseObject({
  "registryKey": z.string().describe("Registry key for the adapter.").nullish(),
  "type": z.string().describe("Type of the registry adapter.").nullish(),
  "keyVaultSecretReference": KeyVaultReferenceWithStatus.describe(
    "Key vault reference to the value that will be placed in the registry location",
  ).nullish(),
});

const InstallScriptSource = z.looseObject({
  "sourceUri": z.string().describe(
    "Install script source URI where the install script file will be fetched from.",
  ).nullish(),
  "type": z.string().describe("Type of the install script.").nullish(),
});

const InstallScript = z.looseObject({
  "name": z.string().describe("Name of the install script.").nullish(),
  "source": InstallScriptSource.describe("Source of the install script.")
    .nullish(),
});

const ServerFarmNetworkSettings = z.looseObject({
  "virtualNetworkSubnetId": z.string().describe(
    "Azure Resource Manager ID of the Virtual network and subnet to be joined by Regional VNET Integration. This must be of the form /subscriptions/{subscriptionName}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}",
  ).nullish(),
});

const StorageMount = z.looseObject({
  "name": z.string().describe("Name of the storage mount.").nullish(),
  "type": z.string().describe("Type of the storage mount.").nullish(),
  "source": z.string().describe("Source of the fileshare/storage.").nullish(),
  "destinationPath": z.string().describe(
    "Path on worker where storage will be mounted.",
  ).nullish(),
  "credentialsKeyVaultReference": KeyVaultReferenceWithStatus.describe(
    "KV reference to the credentials to connect to the share.",
  ).nullish(),
});

const AppServicePlanProperties = z.looseObject({
  "workerTierName": z.string().describe(
    "Target worker tier assigned to the App Service plan.",
  ).nullish(),
  "status": z.string().describe("App Service plan status.").nullish(),
  "subscription": z.string().describe("App Service plan subscription.")
    .nullish(),
  "hostingEnvironmentProfile": HostingEnvironmentProfile.describe(
    "Specification for the App Service Environment to use for the App Service plan.",
  ).nullish(),
  "maximumNumberOfWorkers": z.number().int().describe(
    "Maximum number of instances that can be assigned to this App Service plan.",
  ).nullish(),
  "numberOfWorkers": z.number().int().describe(
    "The number of instances that are assigned to this App Service plan.",
  ).nullish(),
  "geoRegion": z.string().describe(
    "Geographical location for the App Service plan.",
  ).nullish(),
  "perSiteScaling": z.boolean().describe(
    "If <code>true</code>, apps assigned to this App Service plan can be scaled independently.\nIf <code>false</code>, apps assigned to this App Service plan will scale to all instances of the plan.",
  ).nullish(),
  "elasticScaleEnabled": z.boolean().describe(
    "ServerFarm supports ElasticScale. Apps in this plan will scale as if the ServerFarm was ElasticPremium sku",
  ).nullish(),
  "maximumElasticWorkerCount": z.number().int().describe(
    "Maximum number of total workers allowed for this ElasticScaleEnabled App Service Plan",
  ).nullish(),
  "numberOfSites": z.number().int().describe(
    "Number of apps assigned to this App Service plan.",
  ).nullish(),
  "isSpot": z.boolean().describe(
    "If <code>true</code>, this App Service Plan owns spot instances.",
  ).nullish(),
  "spotExpirationTime": z.string().describe(
    "The time when the server farm expires. Valid only if it is a spot server farm.",
  ).nullish(),
  "freeOfferExpirationTime": z.string().describe(
    "The time when the server farm free offer expires.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Resource group of the App Service plan.",
  ).nullish(),
  "reserved": z.boolean().describe(
    "If Linux app service plan <code>true</code>, <code>false</code> otherwise.",
  ).nullish(),
  "isXenon": z.boolean().describe(
    "Obsolete: If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise.",
  ).nullish(),
  "hyperV": z.boolean().describe(
    "If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise.",
  ).nullish(),
  "targetWorkerCount": z.number().int().describe("Scaling worker count.")
    .nullish(),
  "targetWorkerSizeId": z.number().int().describe("Scaling worker size ID.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the App Service Plan.",
  ).nullish(),
  "kubeEnvironmentProfile": KubeEnvironmentProfile.describe(
    "Specification for the Kubernetes Environment to use for the App Service plan.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "If <code>true</code>, this App Service Plan will perform availability zone balancing.\nIf <code>false</code>, this App Service Plan will not perform availability zone balancing.",
  ).nullish(),
  "asyncScalingEnabled": z.boolean().describe(
    "If <code>true</code>, this App Service Plan will attempt to scale asynchronously if there are insufficient workers to scale synchronously.\nIf <code>false</code>, this App Service Plan will only attempt sync scaling.",
  ).nullish(),
  "planDefaultIdentity": DefaultIdentity.describe(
    "Identity to use by platform for various features and integrations using managed identity.",
  ).nullish(),
  "isCustomMode": z.boolean().describe(
    "Whether this server farm is in custom mode.",
  ).nullish(),
  "registryAdapters": z.array(RegistryAdapter).describe(
    "Registry adapters associated with this App Service plan.",
  ).nullish(),
  "installScripts": z.array(InstallScript).describe(
    "Install scripts associated with this App Service plan.",
  ).nullish(),
  "network": ServerFarmNetworkSettings.describe(
    "All network settings for the server farm.",
  ).nullish(),
  "storageMounts": z.array(StorageMount).describe(
    "Storage mounts associated with this App Service plan.",
  ).nullish(),
  "rdpEnabled": z.boolean().describe(
    "If <code>true</code>, RDP access is enabled for this App Service plan. Only applicable for IsCustomMode ASPs.\nIf <code>false</code>, RDP access is disabled.",
  ).nullish(),
});

const SkuCapacity = z.looseObject({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const Capability = z.looseObject({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescription = z.looseObject({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacity.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(Capability).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("Name of extended location.").nullish(),
  "type": z.string().describe("Type of extended location.").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "tenantId": z.string().describe("Tenant of managed service identity.")
    .nullish(),
  "principalId": z.string().describe(
    "Principal Id of managed service identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const AppServicePlan = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the App Service plan.").nullish(),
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
  "properties": AppServicePlanProperties.describe(
    "AppServicePlan resource specific properties",
  ).nullish(),
  "sku": SkuDescription.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("Extended Location.").nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Managed service identity.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppServicePlanPropertiesCreate.nullish(),
  "sku": SkuDescriptionCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": AppServicePlanPatchResourcePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe("Name of the serverfarm (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "workerTierName": z.string().describe(
      "Target worker tier assigned to the App Service plan.",
    ).nullish(),
    "hostingEnvironmentProfile": HostingEnvironmentProfileInput.describe(
      "Specification for the App Service Environment to use for the App Service plan. Set at create; cannot change.",
    ).nullish(),
    "perSiteScaling": z.boolean().describe(
      "If <code>true</code>, apps assigned to this App Service plan can be scaled independently.\nIf <code>false</code>, apps assigned to this App Service plan will scale to all instances of the plan.",
    ).nullish(),
    "elasticScaleEnabled": z.boolean().describe(
      "ServerFarm supports ElasticScale. Apps in this plan will scale as if the ServerFarm was ElasticPremium sku",
    ).nullish(),
    "maximumElasticWorkerCount": z.number().int().describe(
      "Maximum number of total workers allowed for this ElasticScaleEnabled App Service Plan",
    ).nullish(),
    "isSpot": z.boolean().describe(
      "If <code>true</code>, this App Service Plan owns spot instances.",
    ).nullish(),
    "spotExpirationTime": z.string().describe(
      "The time when the server farm expires. Valid only if it is a spot server farm.",
    ).nullish(),
    "freeOfferExpirationTime": z.string().describe(
      "The time when the server farm free offer expires.",
    ).nullish(),
    "reserved": z.boolean().describe(
      "If Linux app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
    ).nullish(),
    "isXenon": z.boolean().describe(
      "Obsolete: If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
    ).nullish(),
    "hyperV": z.boolean().describe(
      "If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise. Set at create; cannot change.",
    ).nullish(),
    "targetWorkerCount": z.number().int().describe("Scaling worker count.")
      .nullish(),
    "targetWorkerSizeId": z.number().int().describe("Scaling worker size ID.")
      .nullish(),
    "kubeEnvironmentProfile": KubeEnvironmentProfileInput.describe(
      "Specification for the Kubernetes Environment to use for the App Service plan.",
    ).nullish(),
    "zoneRedundant": z.boolean().describe(
      "If <code>true</code>, this App Service Plan will perform availability zone balancing.\nIf <code>false</code>, this App Service Plan will not perform availability zone balancing.",
    ).nullish(),
    "asyncScalingEnabled": z.boolean().describe(
      "If <code>true</code>, this App Service Plan will attempt to scale asynchronously if there are insufficient workers to scale synchronously.\nIf <code>false</code>, this App Service Plan will only attempt sync scaling.",
    ).nullish(),
    "planDefaultIdentity": DefaultIdentityInput.describe(
      "Identity to use by platform for various features and integrations using managed identity.",
    ).nullish(),
    "isCustomMode": z.boolean().describe(
      "Whether this server farm is in custom mode.",
    ).nullish(),
    "registryAdapters": z.array(RegistryAdapterInput).describe(
      "Registry adapters associated with this App Service plan.",
    ).nullish(),
    "installScripts": z.array(InstallScriptInput).describe(
      "Install scripts associated with this App Service plan.",
    ).nullish(),
    "network": ServerFarmNetworkSettingsInput.describe(
      "All network settings for the server farm.",
    ).nullish(),
    "storageMounts": z.array(StorageMountInput).describe(
      "Storage mounts associated with this App Service plan.",
    ).nullish(),
    "rdpEnabled": z.boolean().describe(
      "If <code>true</code>, RDP access is enabled for this App Service plan. Only applicable for IsCustomMode ASPs.\nIf <code>false</code>, RDP access is disabled.",
    ).nullish(),
  }).describe("AppServicePlan resource specific properties").nullish(),
  "sku": SkuDescriptionInput.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe("Extended Location.")
    .nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe("Managed service identity.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Web/serverfarms. Registered at `@swamp/azure/web/serverfarm`. */
export const model = {
  type: "@swamp/azure/web/serverfarm",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Web/serverfarms as last read from Azure",
      schema: AppServicePlan,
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
      description: "A serverfarm found by list, named from its ARM ID",
      schema: AppServicePlan,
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
        "Create the serverfarm, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Get an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the serverfarm is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Description for Creates or updates an App Service Plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Delete an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List serverfarm resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "detailed": z.boolean().describe(
          "Specify <code>true</code> to return all App Service plan properties. The default is <code>false</code>, which returns a subset of the properties.\nRetrieval of all properties may increase the API latency.",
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
    "getServerFarmRdpPassword": {
      description:
        "Description for Get the RDP password for an IsCustomMode ServerFarm.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getServerFarmRdpPassword"],
          "getServerFarmRdpPassword",
          args,
          false,
          "secretResult",
        ),
    },
    "recycleManagedInstanceWorker": {
      description:
        "Description for Recycles a managed instance worker machine.",
      arguments: z.object({
        "workerName": z.string().describe("Path parameter workerName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recycleManagedInstanceWorker"],
          "recycleManagedInstanceWorker",
          args,
          true,
        ),
    },
    "getServerFarmInstanceDetails": {
      description:
        "Description for Get the instance details for an app service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getServerFarmInstanceDetails"],
          "getServerFarmInstanceDetails",
          args,
          false,
        ),
    },
    "listCapabilities": {
      description:
        "Description for List all capabilities of an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCapabilities"],
          "listCapabilities",
          args,
          false,
        ),
    },
    "listHybridConnections": {
      description:
        "Description for Retrieve all Hybrid Connections in use in an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHybridConnections"],
          "listHybridConnections",
          args,
          false,
        ),
    },
    "restartWebApps": {
      description: "Description for Restart all apps in an App Service plan.",
      arguments: z.object({
        "softRestart": z.boolean().describe(
          "Specify <code>true</code> to perform a soft restart, applies the configuration settings and restarts the apps if necessary. The default is <code>false</code>, which always restarts and reprovisions the apps",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartWebApps"],
          "restartWebApps",
          args,
          true,
        ),
    },
    "startWebApps": {
      description: "Description for Start all apps in an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startWebApps"],
          "startWebApps",
          args,
          true,
        ),
    },
    "stopWebApps": {
      description: "Description for Stop all apps in an App Service plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopWebApps"],
          "stopWebApps",
          args,
          true,
        ),
    },
    "listWebApps": {
      description:
        "Description for Get all apps associated with an App Service plan.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "Skip to a web app in the list of webapps associated with app service plan. If specified, the resulting list will contain web apps starting from (including) the skipToken. Otherwise, the resulting list contains web apps from the start of the list",
        ).optional(),
        "$filter": z.string().describe(
          "Supported filter: $filter=state eq running. Returns only web apps that are currently running",
        ).optional(),
        "$top": z.string().describe(
          "List page size. If specified, results are paged.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWebApps"],
          "listWebApps",
          args,
          false,
          "secretResult",
        ),
    },
    "getServerFarmSkus": {
      description:
        "Description for Gets all selectable SKUs for a given App Service Plan",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getServerFarmSkus"],
          "getServerFarmSkus",
          args,
          false,
        ),
    },
    "listUsages": {
      description: "Description for Gets server farm usage information",
      arguments: z.object({
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2').",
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
    "rebootWorker": {
      description:
        "Description for Reboot a worker machine in an App Service plan.",
      arguments: z.object({
        "workerName": z.string().describe("Path parameter workerName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rebootWorker"],
          "rebootWorker",
          args,
          true,
        ),
    },
  },
};
