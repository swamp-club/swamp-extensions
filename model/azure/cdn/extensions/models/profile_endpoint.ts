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

// Auto-generated extension model for @swamp/azure/cdn/profile-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/endpoints.
 *
 * CDN endpoint is the entity within a CDN profile containing configuration information such as origin, protocol, content caching and delivery behavior. The CDN endpoint uses the URL format <endpointname>.azureedge.net.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "purgeContent": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/purge",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "contentPaths",
        "wire": "contentPaths",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "loadContent": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/load",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "contentPaths",
        "wire": "contentPaths",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "validateCustomDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/validateCustomDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "hostName",
        "wire": "hostName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "listResourceUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/checkResourceUsage",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.optimizationType",
        "2016-10-02",
        null,
      ],
      [
        "properties.probePath",
        "2017-04-02",
        null,
      ],
      [
        "properties.geoFilters",
        "2016-10-02",
        null,
      ],
      [
        "properties.geoFilters[].relativePath",
        "2016-10-02",
        null,
      ],
      [
        "properties.geoFilters[].action",
        "2016-10-02",
        null,
      ],
      [
        "properties.geoFilters[].countryCodes",
        "2016-10-02",
        null,
      ],
      [
        "properties.defaultOriginGroup",
        "2019-12-31",
        null,
      ],
      [
        "properties.defaultOriginGroup.id",
        "2019-12-31",
        null,
      ],
      [
        "properties.urlSigningKeys",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keyId",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.typeName",
        "2021-06-01",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.subscriptionId",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.resourceGroupName",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.vaultName",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.secretName",
        "2020-03-31",
        null,
      ],
      [
        "properties.urlSigningKeys[].keySourceParameters.secretVersion",
        "2020-03-31",
        null,
      ],
      [
        "properties.deliveryPolicy",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.description",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].name",
        "2019-04-15",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].order",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].conditions",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].conditions[].name",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].actions",
        "2017-10-12",
        null,
      ],
      [
        "properties.deliveryPolicy.rules[].actions[].name",
        "2017-10-12",
        null,
      ],
      [
        "properties.webApplicationFirewallPolicyLink",
        "2019-06-15",
        null,
      ],
      [
        "properties.webApplicationFirewallPolicyLink.id",
        "2019-06-15",
        null,
      ],
      [
        "properties.origins[].properties.originHostHeader",
        "2019-12-31",
        null,
      ],
      [
        "properties.origins[].properties.priority",
        "2019-12-31",
        null,
      ],
      [
        "properties.origins[].properties.weight",
        "2019-12-31",
        null,
      ],
      [
        "properties.origins[].properties.enabled",
        "2019-12-31",
        null,
      ],
      [
        "properties.origins[].properties.privateLinkAlias",
        "2020-04-15",
        null,
      ],
      [
        "properties.origins[].properties.privateLinkResourceId",
        "2020-04-15",
        null,
      ],
      [
        "properties.origins[].properties.privateLinkLocation",
        "2020-04-15",
        null,
      ],
      [
        "properties.origins[].properties.privateLinkApprovalMessage",
        "2020-04-15",
        null,
      ],
      [
        "properties.originGroups",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].name",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.healthProbeSettings",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.healthProbeSettings.probePath",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.healthProbeSettings.probeRequestType",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.healthProbeSettings.probeProtocol",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.healthProbeSettings.probeIntervalInSeconds",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.origins",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.origins[].id",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.trafficRestorationTimeToHealedOrNewEndpointsInMinutes",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings.responseBasedDetectedErrorTypes",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings.responseBasedFailoverThresholdPercentage",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings.httpErrorRanges",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings.httpErrorRanges[].begin",
        "2019-12-31",
        null,
      ],
      [
        "properties.originGroups[].properties.responseBasedOriginErrorDetectionSettings.httpErrorRanges[].end",
        "2019-12-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GeoFilterInput = z.object({
  "relativePath": z.string().describe(
    "Relative path applicable to geo filter. (e.g. '/mypictures', '/mypicture/kitty.jpg', and etc.)",
  ),
  "action": z.enum(["Block", "Allow"]).describe(
    "Action of the geo filter, i.e. allow or block access.",
  ),
  "countryCodes": z.array(z.string()).describe(
    "Two letter country or region codes defining user country or region access in a geo filter, e.g. AU, MX, US.",
  ),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const KeyVaultSigningKeyParametersInput = z.object({
  "typeName": z.string().describe(
    "Known values: KeyVaultSigningKeyParameters.",
  ),
  "subscriptionId": z.string().describe(
    "Subscription Id of the user's Key Vault containing the secret",
  ),
  "resourceGroupName": z.string().describe(
    "Resource group of the user's Key Vault containing the secret",
  ),
  "vaultName": z.string().describe(
    "The name of the user's Key Vault containing the secret",
  ),
  "secretName": z.string().describe("The name of secret in Key Vault."),
  "secretVersion": z.string().describe(
    "The version(GUID) of secret in Key Vault.",
  ),
});

const UrlSigningKeyInput = z.object({
  "keyId": z.string().describe(
    "Defines the customer defined key Id. This id will exist in the incoming request to indicate the key used to form the hash.",
  ),
  "keySourceParameters": KeyVaultSigningKeyParametersInput.describe(
    "Defines the parameters for using customer key vault for Url Signing Key.",
  ),
});

const DeliveryRuleConditionInput = z.looseObject({
  "name": z.string().describe(
    "The name of the condition for the delivery rule. Known values: RemoteAddress, RequestMethod, QueryString, PostArgs, RequestUri, RequestHeader, RequestBody, RequestScheme, UrlPath, UrlFileExtension, UrlFileName, HttpVersion, Cookies, IsDevice, SocketAddr, ClientPort, ServerPort, HostName, SslProtocol.",
  ),
});

const DeliveryRuleActionInput = z.looseObject({
  "name": z.string().describe(
    "The name of the action for the delivery rule. Known values: CacheExpiration, CacheKeyQueryString, ModifyRequestHeader, ModifyResponseHeader, UrlRedirect, UrlRewrite, UrlSigning, OriginGroupOverride, RouteConfigurationOverride, EdgeAction, AfdUrlSigning.",
  ),
});

const DeliveryRuleInput = z.object({
  "name": z.string().describe("Name of the rule").nullish(),
  "order": z.number().int().describe(
    "The order in which the rules are applied for the endpoint. Possible values {0,1,2,3,………}. A rule with a lesser order will be applied before a rule with a greater order. Rule with order 0 is a special rule. It does not require any condition and actions listed in it will always be applied.",
  ),
  "conditions": z.array(DeliveryRuleConditionInput).describe(
    "A list of conditions that must be matched for the actions to be executed",
  ).nullish(),
  "actions": z.array(DeliveryRuleActionInput).describe(
    "A list of actions that are executed when all the conditions of a rule are satisfied.",
  ),
});

const EndpointPropertiesUpdateParametersDeliveryPolicyInput = z.object({
  "description": z.string().describe("User-friendly description of the policy.")
    .nullish(),
  "rules": z.array(DeliveryRuleInput).describe("A list of the delivery rules."),
});

const EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkInput =
  z.object({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const DeepCreatedOriginPropertiesInput = z.object({
  "hostName": z.string().describe(
    "The address of the origin. It can be a domain name, IPv4 address, or IPv6 address. This should be unique across all origins in an endpoint.",
  ),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Origin is enabled for load balancing or not. By default, origin is always enabled.",
  ).nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this origin is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link.",
  ).nullish(),
});

const DeepCreatedOriginInput = z.object({
  "name": z.string().describe(
    "Origin name which must be unique within the endpoint.",
  ),
  "properties": DeepCreatedOriginPropertiesInput.describe(
    "Properties of the origin created on the CDN endpoint.",
  ).nullish(),
});

const HealthProbeParametersInput = z.object({
  "probePath": z.string().describe(
    "The path relative to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "probeRequestType": z.enum(["NotSet", "GET", "HEAD"]).describe(
    "The type of health probe request that is made.",
  ).nullish(),
  "probeProtocol": z.enum(["NotSet", "Http", "Https", "Grpc"]).describe(
    "Protocol to use for health probe.",
  ).nullish(),
  "probeIntervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.Default is 240sec.",
  ).nullish(),
});

const HttpErrorRangeParametersInput = z.object({
  "begin": z.number().int().describe(
    "The inclusive start of the http status code range.",
  ).nullish(),
  "end": z.number().int().describe(
    "The inclusive end of the http status code range.",
  ).nullish(),
});

const ResponseBasedOriginErrorDetectionParametersInput = z.object({
  "responseBasedDetectedErrorTypes": z.enum([
    "None",
    "TcpErrorsOnly",
    "TcpAndHttpErrors",
  ]).describe(
    "Type of response errors for real user requests for which origin will be deemed unhealthy",
  ).nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().describe(
    "The percentage of failed requests in the sample where failover should trigger.",
  ).nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParametersInput).describe(
    "The list of Http status code ranges that are considered as server errors for origin and it is marked as unhealthy.",
  ).nullish(),
});

const DeepCreatedOriginGroupPropertiesInput = z.object({
  "healthProbeSettings": HealthProbeParametersInput.describe(
    "Health probe settings to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "origins": z.array(ResourceReferenceInput).describe(
    "The source of the content being delivered via CDN within given origin group.",
  ),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .describe(
      "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
    ).nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParametersInput.describe(
      "The JSON object that contains the properties to determine origin health using real requests/responses.This property is currently not supported.",
    ).nullish(),
});

const DeepCreatedOriginGroupInput = z.object({
  "name": z.string().describe(
    "Origin group name which must be unique within the endpoint.",
  ),
  "properties": DeepCreatedOriginGroupPropertiesInput.describe(
    "Properties of the origin group created on the CDN endpoint.",
  ).nullish(),
});

const EndpointPropertiesInput = z.object({
  "originPath": z.string().describe(
    "A directory path on the origin that CDN can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
  ).nullish(),
  "contentTypesToCompress": z.array(z.string()).describe(
    "List of content types on which compression applies. The value should be a valid MIME type.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. This property at Endpoint is only allowed when endpoint uses single origin and can be overridden by the same property specified at origin.If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default.",
  ).nullish(),
  "isCompressionEnabled": z.boolean().describe(
    "Indicates whether content compression is enabled on CDN. Default value is false. If compression is enabled, content will be served as compressed if user requests for a compressed version. Content won't be compressed on CDN when requested content is smaller than 1 byte or larger than 1 MB.",
  ).nullish(),
  "isHttpAllowed": z.boolean().describe(
    "Indicates whether HTTP traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
  ).nullish(),
  "isHttpsAllowed": z.boolean().describe(
    "Indicates whether HTTPS traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
  ).nullish(),
  "queryStringCachingBehavior": z.enum([
    "IgnoreQueryString",
    "BypassCaching",
    "UseQueryString",
    "NotSet",
  ]).describe(
    "Defines how CDN caches requests that include query strings. You can ignore any query strings when caching, bypass caching to prevent requests that contain query strings from being cached, or cache every request with a unique URL.",
  ).nullish(),
  "optimizationType": z.string().describe(
    "Specifies what scenario the customer wants this CDN endpoint to optimize for, e.g. Download, Media services. With this information, CDN can apply scenario driven optimization. Known values: GeneralWebDelivery, GeneralMediaStreaming, VideoOnDemandMediaStreaming, LargeFileDownload, DynamicSiteAcceleration.",
  ).nullish(),
  "probePath": z.string().describe(
    "Path to a file hosted on the origin which helps accelerate delivery of the dynamic content and calculate the most optimal routes for the CDN. This is relative to the origin path. This property is only relevant when using a single origin.",
  ).nullish(),
  "geoFilters": z.array(GeoFilterInput).describe(
    "List of rules defining the user's geo access within a CDN endpoint. Each geo filter defines an access rule to a specified path or content, e.g. block APAC for path /pictures/",
  ).nullish(),
  "defaultOriginGroup": ResourceReferenceInput.describe(
    "A reference to the origin group.",
  ).nullish(),
  "urlSigningKeys": z.array(UrlSigningKeyInput).describe(
    "List of keys used to validate the signed URL hashes.",
  ).nullish(),
  "deliveryPolicy": EndpointPropertiesUpdateParametersDeliveryPolicyInput
    .describe(
      "A policy that specifies the delivery rules to be used for an endpoint.",
    ).nullish(),
  "webApplicationFirewallPolicyLink":
    EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkInput
      .describe(
        "Defines the Web Application Firewall policy for the endpoint (if applicable)",
      ).nullish(),
  "origins": z.array(DeepCreatedOriginInput).describe(
    "The source of the content being delivered via CDN.",
  ),
  "originGroups": z.array(DeepCreatedOriginGroupInput).describe(
    "The origin groups comprising of origins that are used for load balancing the traffic based on availability.",
  ).nullish(),
});

const GeoFilterCreate: z.ZodType = z.object({
  "relativePath": z.string().nullish(),
  "action": z.string().nullish(),
  "countryCodes": z.array(z.string()).nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultSigningKeyParametersCreate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "vaultName": z.string().nullish(),
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const UrlSigningKeyCreate: z.ZodType = z.object({
  "keyId": z.string().nullish(),
  "keySourceParameters": KeyVaultSigningKeyParametersCreate.nullish(),
});

const RemoteAddressMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRemoteAddressConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRemoteAddressConditionCreate: z.ZodType = z.object({
  "name": z.literal("RemoteAddress"),
  "parameters": RemoteAddressMatchConditionParametersCreate.nullish(),
});

const RequestMethodMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestMethodConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestMethodConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestMethod"),
  "parameters": RequestMethodMatchConditionParametersCreate.nullish(),
});

const QueryStringMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleQueryStringConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleQueryStringConditionCreate: z.ZodType = z.object({
  "name": z.literal("QueryString"),
  "parameters": QueryStringMatchConditionParametersCreate.nullish(),
});

const PostArgsMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRulePostArgsConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRulePostArgsConditionCreate: z.ZodType = z.object({
  "name": z.literal("PostArgs"),
  "parameters": PostArgsMatchConditionParametersCreate.nullish(),
});

const RequestUriMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestUriConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestUriConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestUri"),
  "parameters": RequestUriMatchConditionParametersCreate.nullish(),
});

const RequestHeaderMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestHeaderConditionParameters")
    .nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestHeaderConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestHeader"),
  "parameters": RequestHeaderMatchConditionParametersCreate.nullish(),
});

const RequestBodyMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestBodyConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestBodyConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestBody"),
  "parameters": RequestBodyMatchConditionParametersCreate.nullish(),
});

const RequestSchemeMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestSchemeConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestSchemeConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestScheme"),
  "parameters": RequestSchemeMatchConditionParametersCreate.nullish(),
});

const UrlPathMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlPathMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlPathConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlPath"),
  "parameters": UrlPathMatchConditionParametersCreate.nullish(),
});

const UrlFileExtensionMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFileExtensionMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileExtensionConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlFileExtension"),
  "parameters": UrlFileExtensionMatchConditionParametersCreate.nullish(),
});

const UrlFileNameMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFilenameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileNameConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlFileName"),
  "parameters": UrlFileNameMatchConditionParametersCreate.nullish(),
});

const HttpVersionMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHttpVersionConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHttpVersionConditionCreate: z.ZodType = z.object({
  "name": z.literal("HttpVersion"),
  "parameters": HttpVersionMatchConditionParametersCreate.nullish(),
});

const CookiesMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCookiesConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleCookiesConditionCreate: z.ZodType = z.object({
  "name": z.literal("Cookies"),
  "parameters": CookiesMatchConditionParametersCreate.nullish(),
});

const IsDeviceMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleIsDeviceConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleIsDeviceConditionCreate: z.ZodType = z.object({
  "name": z.literal("IsDevice"),
  "parameters": IsDeviceMatchConditionParametersCreate.nullish(),
});

const SocketAddrMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSocketAddrConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSocketAddrConditionCreate: z.ZodType = z.object({
  "name": z.literal("SocketAddr"),
  "parameters": SocketAddrMatchConditionParametersCreate.nullish(),
});

const ClientPortMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleClientPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleClientPortConditionCreate: z.ZodType = z.object({
  "name": z.literal("ClientPort"),
  "parameters": ClientPortMatchConditionParametersCreate.nullish(),
});

const ServerPortMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleServerPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleServerPortConditionCreate: z.ZodType = z.object({
  "name": z.literal("ServerPort"),
  "parameters": ServerPortMatchConditionParametersCreate.nullish(),
});

const HostNameMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHostNameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHostNameConditionCreate: z.ZodType = z.object({
  "name": z.literal("HostName"),
  "parameters": HostNameMatchConditionParametersCreate.nullish(),
});

const SslProtocolMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSslProtocolConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSslProtocolConditionCreate: z.ZodType = z.object({
  "name": z.literal("SslProtocol"),
  "parameters": SslProtocolMatchConditionParametersCreate.nullish(),
});

const DeliveryRuleConditionCreate: z.ZodType = z.union([
  DeliveryRuleRemoteAddressConditionCreate,
  DeliveryRuleRequestMethodConditionCreate,
  DeliveryRuleQueryStringConditionCreate,
  DeliveryRulePostArgsConditionCreate,
  DeliveryRuleRequestUriConditionCreate,
  DeliveryRuleRequestHeaderConditionCreate,
  DeliveryRuleRequestBodyConditionCreate,
  DeliveryRuleRequestSchemeConditionCreate,
  DeliveryRuleUrlPathConditionCreate,
  DeliveryRuleUrlFileExtensionConditionCreate,
  DeliveryRuleUrlFileNameConditionCreate,
  DeliveryRuleHttpVersionConditionCreate,
  DeliveryRuleCookiesConditionCreate,
  DeliveryRuleIsDeviceConditionCreate,
  DeliveryRuleSocketAddrConditionCreate,
  DeliveryRuleClientPortConditionCreate,
  DeliveryRuleServerPortConditionCreate,
  DeliveryRuleHostNameConditionCreate,
  DeliveryRuleSslProtocolConditionCreate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const UrlSigningParamIdentifierCreate: z.ZodType = z.object({
  "paramIndicator": z.string().nullish(),
  "paramName": z.string().nullish(),
});

const AfdUrlSigningActionParametersCreate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "keyGroupReference": ResourceReferenceCreate.nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierCreate).nullish(),
});

const AfdUrlSigningActionCreate: z.ZodType = z.object({
  "name": z.literal("AfdUrlSigning"),
  "parameters": AfdUrlSigningActionParametersCreate.nullish(),
});

const UrlRedirectActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRedirectActionParameters").nullish(),
  "redirectType": z.string().nullish(),
  "destinationProtocol": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customHostname": z.string().nullish(),
  "customQueryString": z.string().nullish(),
  "customFragment": z.string().nullish(),
});

const UrlRedirectActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlRedirect"),
  "parameters": UrlRedirectActionParametersCreate.nullish(),
});

const UrlSigningActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlSigningActionParameters").nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierCreate).nullish(),
});

const UrlSigningActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlSigning"),
  "parameters": UrlSigningActionParametersCreate.nullish(),
});

const OriginGroupOverrideActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleOriginGroupOverrideActionParameters")
    .nullish(),
  "originGroup": ResourceReferenceCreate.nullish(),
});

const OriginGroupOverrideActionCreate: z.ZodType = z.object({
  "name": z.literal("OriginGroupOverride"),
  "parameters": OriginGroupOverrideActionParametersCreate.nullish(),
});

const DeliveryRuleEdgeActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleEdgeActionParameters").nullish(),
  "edgeActionReference": ResourceReferenceCreate.nullish(),
  "invocationPoint": z.string().nullish(),
});

const EdgeActionCreate: z.ZodType = z.object({
  "name": z.literal("EdgeAction"),
  "parameters": DeliveryRuleEdgeActionParametersCreate.nullish(),
});

const UrlRewriteActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRewriteActionParameters").nullish(),
  "sourcePattern": z.string().nullish(),
  "destination": z.string().nullish(),
  "preserveUnmatchedPath": z.boolean().nullish(),
});

const UrlRewriteActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlRewrite"),
  "parameters": UrlRewriteActionParametersCreate.nullish(),
});

const HeaderActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHeaderActionParameters").nullish(),
  "headerAction": z.string().nullish(),
  "headerName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DeliveryRuleRequestHeaderActionCreate: z.ZodType = z.object({
  "name": z.literal("ModifyRequestHeader"),
  "parameters": HeaderActionParametersCreate.nullish(),
});

const DeliveryRuleResponseHeaderActionCreate: z.ZodType = z.object({
  "name": z.literal("ModifyResponseHeader"),
  "parameters": HeaderActionParametersCreate.nullish(),
});

const CacheExpirationActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCacheExpirationActionParameters")
    .nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheType": z.string().nullish(),
  "cacheDuration": z.string().nullable().nullish(),
});

const DeliveryRuleCacheExpirationActionCreate: z.ZodType = z.object({
  "name": z.literal("CacheExpiration"),
  "parameters": CacheExpirationActionParametersCreate.nullish(),
});

const CacheKeyQueryStringActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleCacheKeyQueryStringBehaviorActionParameters",
  ).nullish(),
  "queryStringBehavior": z.string().nullish(),
  "queryParameters": z.string().nullable().nullish(),
});

const DeliveryRuleCacheKeyQueryStringActionCreate: z.ZodType = z.object({
  "name": z.literal("CacheKeyQueryString"),
  "parameters": CacheKeyQueryStringActionParametersCreate.nullish(),
});

const OriginGroupOverrideCreate: z.ZodType = z.object({
  "originGroup": ResourceReferenceCreate.nullish(),
  "forwardingProtocol": z.string().nullish(),
});

const CacheConfigurationCreate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "isCompressionEnabled": z.string().nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const RouteConfigurationOverrideActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleRouteConfigurationOverrideActionParameters",
  ).nullish(),
  "originGroupOverride": OriginGroupOverrideCreate.nullish(),
  "cacheConfiguration": CacheConfigurationCreate.nullish(),
});

const DeliveryRuleRouteConfigurationOverrideActionCreate: z.ZodType = z.object({
  "name": z.literal("RouteConfigurationOverride"),
  "parameters": RouteConfigurationOverrideActionParametersCreate.nullish(),
});

const DeliveryRuleActionCreate: z.ZodType = z.union([
  AfdUrlSigningActionCreate,
  UrlRedirectActionCreate,
  UrlSigningActionCreate,
  OriginGroupOverrideActionCreate,
  EdgeActionCreate,
  UrlRewriteActionCreate,
  DeliveryRuleRequestHeaderActionCreate,
  DeliveryRuleResponseHeaderActionCreate,
  DeliveryRuleCacheExpirationActionCreate,
  DeliveryRuleCacheKeyQueryStringActionCreate,
  DeliveryRuleRouteConfigurationOverrideActionCreate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const DeliveryRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "order": z.number().int().nullish(),
  "conditions": z.array(DeliveryRuleConditionCreate).nullish(),
  "actions": z.array(DeliveryRuleActionCreate).nullish(),
});

const EndpointPropertiesUpdateParametersDeliveryPolicyCreate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "rules": z.array(DeliveryRuleCreate).nullish(),
  });

const EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkCreate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const DeepCreatedOriginPropertiesCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "originHostHeader": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "privateLinkAlias": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkLocation": z.string().nullish(),
  "privateLinkApprovalMessage": z.string().nullish(),
});

const DeepCreatedOriginCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": DeepCreatedOriginPropertiesCreate.nullish(),
});

const HealthProbeParametersCreate: z.ZodType = z.object({
  "probePath": z.string().nullish(),
  "probeRequestType": z.string().nullish(),
  "probeProtocol": z.string().nullish(),
  "probeIntervalInSeconds": z.number().int().nullish(),
});

const HttpErrorRangeParametersCreate: z.ZodType = z.object({
  "begin": z.number().int().nullish(),
  "end": z.number().int().nullish(),
});

const ResponseBasedOriginErrorDetectionParametersCreate: z.ZodType = z.object({
  "responseBasedDetectedErrorTypes": z.string().nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParametersCreate).nullish(),
});

const DeepCreatedOriginGroupPropertiesCreate: z.ZodType = z.object({
  "healthProbeSettings": HealthProbeParametersCreate.nullish(),
  "origins": z.array(ResourceReferenceCreate).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParametersCreate.nullish(),
});

const DeepCreatedOriginGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": DeepCreatedOriginGroupPropertiesCreate.nullish(),
});

const EndpointPropertiesCreate: z.ZodType = z.object({
  "originPath": z.string().nullish(),
  "contentTypesToCompress": z.array(z.string()).nullish(),
  "originHostHeader": z.string().nullish(),
  "isCompressionEnabled": z.boolean().nullish(),
  "isHttpAllowed": z.boolean().nullish(),
  "isHttpsAllowed": z.boolean().nullish(),
  "queryStringCachingBehavior": z.string().nullish(),
  "optimizationType": z.string().nullish(),
  "probePath": z.string().nullish(),
  "geoFilters": z.array(GeoFilterCreate).nullish(),
  "defaultOriginGroup": ResourceReferenceCreate.nullish(),
  "urlSigningKeys": z.array(UrlSigningKeyCreate).nullish(),
  "deliveryPolicy": EndpointPropertiesUpdateParametersDeliveryPolicyCreate
    .nullish(),
  "webApplicationFirewallPolicyLink":
    EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkCreate
      .nullish(),
  "origins": z.array(DeepCreatedOriginCreate).nullish(),
  "originGroups": z.array(DeepCreatedOriginGroupCreate).nullish(),
});

const GeoFilterUpdate: z.ZodType = z.object({
  "relativePath": z.string().nullish(),
  "action": z.string().nullish(),
  "countryCodes": z.array(z.string()).nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultSigningKeyParametersUpdate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "vaultName": z.string().nullish(),
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const UrlSigningKeyUpdate: z.ZodType = z.object({
  "keyId": z.string().nullish(),
  "keySourceParameters": KeyVaultSigningKeyParametersUpdate.nullish(),
});

const RemoteAddressMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRemoteAddressConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRemoteAddressConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RemoteAddress"),
  "parameters": RemoteAddressMatchConditionParametersUpdate.nullish(),
});

const RequestMethodMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestMethodConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestMethodConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestMethod"),
  "parameters": RequestMethodMatchConditionParametersUpdate.nullish(),
});

const QueryStringMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleQueryStringConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleQueryStringConditionUpdate: z.ZodType = z.object({
  "name": z.literal("QueryString"),
  "parameters": QueryStringMatchConditionParametersUpdate.nullish(),
});

const PostArgsMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRulePostArgsConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRulePostArgsConditionUpdate: z.ZodType = z.object({
  "name": z.literal("PostArgs"),
  "parameters": PostArgsMatchConditionParametersUpdate.nullish(),
});

const RequestUriMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestUriConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestUriConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestUri"),
  "parameters": RequestUriMatchConditionParametersUpdate.nullish(),
});

const RequestHeaderMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestHeaderConditionParameters")
    .nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestHeaderConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestHeader"),
  "parameters": RequestHeaderMatchConditionParametersUpdate.nullish(),
});

const RequestBodyMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestBodyConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestBodyConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestBody"),
  "parameters": RequestBodyMatchConditionParametersUpdate.nullish(),
});

const RequestSchemeMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestSchemeConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestSchemeConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestScheme"),
  "parameters": RequestSchemeMatchConditionParametersUpdate.nullish(),
});

const UrlPathMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlPathMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlPathConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlPath"),
  "parameters": UrlPathMatchConditionParametersUpdate.nullish(),
});

const UrlFileExtensionMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFileExtensionMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileExtensionConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlFileExtension"),
  "parameters": UrlFileExtensionMatchConditionParametersUpdate.nullish(),
});

const UrlFileNameMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFilenameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileNameConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlFileName"),
  "parameters": UrlFileNameMatchConditionParametersUpdate.nullish(),
});

const HttpVersionMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHttpVersionConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHttpVersionConditionUpdate: z.ZodType = z.object({
  "name": z.literal("HttpVersion"),
  "parameters": HttpVersionMatchConditionParametersUpdate.nullish(),
});

const CookiesMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCookiesConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleCookiesConditionUpdate: z.ZodType = z.object({
  "name": z.literal("Cookies"),
  "parameters": CookiesMatchConditionParametersUpdate.nullish(),
});

const IsDeviceMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleIsDeviceConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleIsDeviceConditionUpdate: z.ZodType = z.object({
  "name": z.literal("IsDevice"),
  "parameters": IsDeviceMatchConditionParametersUpdate.nullish(),
});

const SocketAddrMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSocketAddrConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSocketAddrConditionUpdate: z.ZodType = z.object({
  "name": z.literal("SocketAddr"),
  "parameters": SocketAddrMatchConditionParametersUpdate.nullish(),
});

const ClientPortMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleClientPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleClientPortConditionUpdate: z.ZodType = z.object({
  "name": z.literal("ClientPort"),
  "parameters": ClientPortMatchConditionParametersUpdate.nullish(),
});

const ServerPortMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleServerPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleServerPortConditionUpdate: z.ZodType = z.object({
  "name": z.literal("ServerPort"),
  "parameters": ServerPortMatchConditionParametersUpdate.nullish(),
});

const HostNameMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHostNameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHostNameConditionUpdate: z.ZodType = z.object({
  "name": z.literal("HostName"),
  "parameters": HostNameMatchConditionParametersUpdate.nullish(),
});

const SslProtocolMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSslProtocolConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSslProtocolConditionUpdate: z.ZodType = z.object({
  "name": z.literal("SslProtocol"),
  "parameters": SslProtocolMatchConditionParametersUpdate.nullish(),
});

const DeliveryRuleConditionUpdate: z.ZodType = z.union([
  DeliveryRuleRemoteAddressConditionUpdate,
  DeliveryRuleRequestMethodConditionUpdate,
  DeliveryRuleQueryStringConditionUpdate,
  DeliveryRulePostArgsConditionUpdate,
  DeliveryRuleRequestUriConditionUpdate,
  DeliveryRuleRequestHeaderConditionUpdate,
  DeliveryRuleRequestBodyConditionUpdate,
  DeliveryRuleRequestSchemeConditionUpdate,
  DeliveryRuleUrlPathConditionUpdate,
  DeliveryRuleUrlFileExtensionConditionUpdate,
  DeliveryRuleUrlFileNameConditionUpdate,
  DeliveryRuleHttpVersionConditionUpdate,
  DeliveryRuleCookiesConditionUpdate,
  DeliveryRuleIsDeviceConditionUpdate,
  DeliveryRuleSocketAddrConditionUpdate,
  DeliveryRuleClientPortConditionUpdate,
  DeliveryRuleServerPortConditionUpdate,
  DeliveryRuleHostNameConditionUpdate,
  DeliveryRuleSslProtocolConditionUpdate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const UrlSigningParamIdentifierUpdate: z.ZodType = z.object({
  "paramIndicator": z.string().nullish(),
  "paramName": z.string().nullish(),
});

const AfdUrlSigningActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "keyGroupReference": ResourceReferenceUpdate.nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierUpdate).nullish(),
});

const AfdUrlSigningActionUpdate: z.ZodType = z.object({
  "name": z.literal("AfdUrlSigning"),
  "parameters": AfdUrlSigningActionParametersUpdate.nullish(),
});

const UrlRedirectActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRedirectActionParameters").nullish(),
  "redirectType": z.string().nullish(),
  "destinationProtocol": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customHostname": z.string().nullish(),
  "customQueryString": z.string().nullish(),
  "customFragment": z.string().nullish(),
});

const UrlRedirectActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlRedirect"),
  "parameters": UrlRedirectActionParametersUpdate.nullish(),
});

const UrlSigningActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlSigningActionParameters").nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierUpdate).nullish(),
});

const UrlSigningActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlSigning"),
  "parameters": UrlSigningActionParametersUpdate.nullish(),
});

const OriginGroupOverrideActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleOriginGroupOverrideActionParameters")
    .nullish(),
  "originGroup": ResourceReferenceUpdate.nullish(),
});

const OriginGroupOverrideActionUpdate: z.ZodType = z.object({
  "name": z.literal("OriginGroupOverride"),
  "parameters": OriginGroupOverrideActionParametersUpdate.nullish(),
});

const DeliveryRuleEdgeActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleEdgeActionParameters").nullish(),
  "edgeActionReference": ResourceReferenceUpdate.nullish(),
  "invocationPoint": z.string().nullish(),
});

const EdgeActionUpdate: z.ZodType = z.object({
  "name": z.literal("EdgeAction"),
  "parameters": DeliveryRuleEdgeActionParametersUpdate.nullish(),
});

const UrlRewriteActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRewriteActionParameters").nullish(),
  "sourcePattern": z.string().nullish(),
  "destination": z.string().nullish(),
  "preserveUnmatchedPath": z.boolean().nullish(),
});

const UrlRewriteActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlRewrite"),
  "parameters": UrlRewriteActionParametersUpdate.nullish(),
});

const HeaderActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHeaderActionParameters").nullish(),
  "headerAction": z.string().nullish(),
  "headerName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DeliveryRuleRequestHeaderActionUpdate: z.ZodType = z.object({
  "name": z.literal("ModifyRequestHeader"),
  "parameters": HeaderActionParametersUpdate.nullish(),
});

const DeliveryRuleResponseHeaderActionUpdate: z.ZodType = z.object({
  "name": z.literal("ModifyResponseHeader"),
  "parameters": HeaderActionParametersUpdate.nullish(),
});

const CacheExpirationActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCacheExpirationActionParameters")
    .nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheType": z.string().nullish(),
  "cacheDuration": z.string().nullable().nullish(),
});

const DeliveryRuleCacheExpirationActionUpdate: z.ZodType = z.object({
  "name": z.literal("CacheExpiration"),
  "parameters": CacheExpirationActionParametersUpdate.nullish(),
});

const CacheKeyQueryStringActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleCacheKeyQueryStringBehaviorActionParameters",
  ).nullish(),
  "queryStringBehavior": z.string().nullish(),
  "queryParameters": z.string().nullable().nullish(),
});

const DeliveryRuleCacheKeyQueryStringActionUpdate: z.ZodType = z.object({
  "name": z.literal("CacheKeyQueryString"),
  "parameters": CacheKeyQueryStringActionParametersUpdate.nullish(),
});

const OriginGroupOverrideUpdate: z.ZodType = z.object({
  "originGroup": ResourceReferenceUpdate.nullish(),
  "forwardingProtocol": z.string().nullish(),
});

const CacheConfigurationUpdate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "isCompressionEnabled": z.string().nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const RouteConfigurationOverrideActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleRouteConfigurationOverrideActionParameters",
  ).nullish(),
  "originGroupOverride": OriginGroupOverrideUpdate.nullish(),
  "cacheConfiguration": CacheConfigurationUpdate.nullish(),
});

const DeliveryRuleRouteConfigurationOverrideActionUpdate: z.ZodType = z.object({
  "name": z.literal("RouteConfigurationOverride"),
  "parameters": RouteConfigurationOverrideActionParametersUpdate.nullish(),
});

const DeliveryRuleActionUpdate: z.ZodType = z.union([
  AfdUrlSigningActionUpdate,
  UrlRedirectActionUpdate,
  UrlSigningActionUpdate,
  OriginGroupOverrideActionUpdate,
  EdgeActionUpdate,
  UrlRewriteActionUpdate,
  DeliveryRuleRequestHeaderActionUpdate,
  DeliveryRuleResponseHeaderActionUpdate,
  DeliveryRuleCacheExpirationActionUpdate,
  DeliveryRuleCacheKeyQueryStringActionUpdate,
  DeliveryRuleRouteConfigurationOverrideActionUpdate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const DeliveryRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "order": z.number().int().nullish(),
  "conditions": z.array(DeliveryRuleConditionUpdate).nullish(),
  "actions": z.array(DeliveryRuleActionUpdate).nullish(),
});

const EndpointPropertiesUpdateParametersDeliveryPolicyUpdate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "rules": z.array(DeliveryRuleUpdate).nullish(),
  });

const EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkUpdate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const EndpointPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "originPath": z.string().nullish(),
  "contentTypesToCompress": z.array(z.string()).nullish(),
  "originHostHeader": z.string().nullish(),
  "isCompressionEnabled": z.boolean().nullish(),
  "isHttpAllowed": z.boolean().nullish(),
  "isHttpsAllowed": z.boolean().nullish(),
  "queryStringCachingBehavior": z.string().nullish(),
  "optimizationType": z.string().nullish(),
  "probePath": z.string().nullish(),
  "geoFilters": z.array(GeoFilterUpdate).nullish(),
  "defaultOriginGroup": ResourceReferenceUpdate.nullish(),
  "urlSigningKeys": z.array(UrlSigningKeyUpdate).nullish(),
  "deliveryPolicy": EndpointPropertiesUpdateParametersDeliveryPolicyUpdate
    .nullish(),
  "webApplicationFirewallPolicyLink":
    EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkUpdate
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

const GeoFilter = z.looseObject({
  "relativePath": z.string().describe(
    "Relative path applicable to geo filter. (e.g. '/mypictures', '/mypicture/kitty.jpg', and etc.)",
  ).nullish(),
  "action": z.string().describe(
    "Action of the geo filter, i.e. allow or block access.",
  ).nullish(),
  "countryCodes": z.array(z.string()).describe(
    "Two letter country or region codes defining user country or region access in a geo filter, e.g. AU, MX, US.",
  ).nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const KeyVaultSigningKeyParameters = z.looseObject({
  "typeName": z.string().nullish(),
  "subscriptionId": z.string().describe(
    "Subscription Id of the user's Key Vault containing the secret",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Resource group of the user's Key Vault containing the secret",
  ).nullish(),
  "vaultName": z.string().describe(
    "The name of the user's Key Vault containing the secret",
  ).nullish(),
  "secretName": z.string().describe("The name of secret in Key Vault.")
    .nullish(),
  "secretVersion": z.string().describe(
    "The version(GUID) of secret in Key Vault.",
  ).nullish(),
});

const UrlSigningKey = z.looseObject({
  "keyId": z.string().describe(
    "Defines the customer defined key Id. This id will exist in the incoming request to indicate the key used to form the hash.",
  ).nullish(),
  "keySourceParameters": KeyVaultSigningKeyParameters.describe(
    "Defines the parameters for using customer key vault for Url Signing Key.",
  ).nullish(),
});

const DeliveryRuleCondition = z.looseObject({
  "name": z.string().describe(
    "The name of the condition for the delivery rule.",
  ).nullish(),
});

const DeliveryRuleAction = z.looseObject({
  "name": z.string().describe("The name of the action for the delivery rule.")
    .nullish(),
});

const DeliveryRule = z.looseObject({
  "name": z.string().describe("Name of the rule").nullish(),
  "order": z.number().int().describe(
    "The order in which the rules are applied for the endpoint. Possible values {0,1,2,3,………}. A rule with a lesser order will be applied before a rule with a greater order. Rule with order 0 is a special rule. It does not require any condition and actions listed in it will always be applied.",
  ).nullish(),
  "conditions": z.array(DeliveryRuleCondition).describe(
    "A list of conditions that must be matched for the actions to be executed",
  ).nullish(),
  "actions": z.array(DeliveryRuleAction).describe(
    "A list of actions that are executed when all the conditions of a rule are satisfied.",
  ).nullish(),
});

const EndpointPropertiesUpdateParametersDeliveryPolicy = z.looseObject({
  "description": z.string().describe("User-friendly description of the policy.")
    .nullish(),
  "rules": z.array(DeliveryRule).describe("A list of the delivery rules.")
    .nullish(),
});

const EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLink = z
  .looseObject({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const DeepCreatedOriginProperties = z.looseObject({
  "hostName": z.string().describe(
    "The address of the origin. It can be a domain name, IPv4 address, or IPv6 address. This should be unique across all origins in an endpoint.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Origin is enabled for load balancing or not. By default, origin is always enabled.",
  ).nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this origin is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link.",
  ).nullish(),
  "privateEndpointStatus": z.string().describe(
    "The approval status for the connection to the Private Link",
  ).nullish(),
});

const DeepCreatedOrigin = z.looseObject({
  "name": z.string().describe(
    "Origin name which must be unique within the endpoint.",
  ).nullish(),
  "properties": DeepCreatedOriginProperties.describe(
    "Properties of the origin created on the CDN endpoint.",
  ).nullish(),
});

const HealthProbeParameters = z.looseObject({
  "probePath": z.string().describe(
    "The path relative to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "probeRequestType": z.string().describe(
    "The type of health probe request that is made.",
  ).nullish(),
  "probeProtocol": z.string().describe("Protocol to use for health probe.")
    .nullish(),
  "probeIntervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.Default is 240sec.",
  ).nullish(),
});

const HttpErrorRangeParameters = z.looseObject({
  "begin": z.number().int().describe(
    "The inclusive start of the http status code range.",
  ).nullish(),
  "end": z.number().int().describe(
    "The inclusive end of the http status code range.",
  ).nullish(),
});

const ResponseBasedOriginErrorDetectionParameters = z.looseObject({
  "responseBasedDetectedErrorTypes": z.string().describe(
    "Type of response errors for real user requests for which origin will be deemed unhealthy",
  ).nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().describe(
    "The percentage of failed requests in the sample where failover should trigger.",
  ).nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParameters).describe(
    "The list of Http status code ranges that are considered as server errors for origin and it is marked as unhealthy.",
  ).nullish(),
});

const DeepCreatedOriginGroupProperties = z.looseObject({
  "healthProbeSettings": HealthProbeParameters.describe(
    "Health probe settings to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "origins": z.array(ResourceReference).describe(
    "The source of the content being delivered via CDN within given origin group.",
  ).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .describe(
      "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
    ).nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParameters.describe(
      "The JSON object that contains the properties to determine origin health using real requests/responses.This property is currently not supported.",
    ).nullish(),
});

const DeepCreatedOriginGroup = z.looseObject({
  "name": z.string().describe(
    "Origin group name which must be unique within the endpoint.",
  ).nullish(),
  "properties": DeepCreatedOriginGroupProperties.describe(
    "Properties of the origin group created on the CDN endpoint.",
  ).nullish(),
});

const DeepCreatedCustomDomainProperties = z.looseObject({
  "hostName": z.string().describe(
    "The host name of the custom domain. Must be a domain name.",
  ).nullish(),
  "validationData": z.string().describe(
    "Special validation or data may be required when delivering CDN to some regions due to local compliance reasons. E.g. ICP license number of a custom domain is required to deliver content in China.",
  ).nullish(),
});

const DeepCreatedCustomDomain = z.looseObject({
  "name": z.string().describe("Custom domain name.").nullish(),
  "properties": DeepCreatedCustomDomainProperties.describe(
    "Properties of the custom domain created on the CDN endpoint.",
  ).nullish(),
});

const EndpointProperties = z.looseObject({
  "originPath": z.string().describe(
    "A directory path on the origin that CDN can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
  ).nullish(),
  "contentTypesToCompress": z.array(z.string()).describe(
    "List of content types on which compression applies. The value should be a valid MIME type.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. This property at Endpoint is only allowed when endpoint uses single origin and can be overridden by the same property specified at origin.If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default.",
  ).nullish(),
  "isCompressionEnabled": z.boolean().describe(
    "Indicates whether content compression is enabled on CDN. Default value is false. If compression is enabled, content will be served as compressed if user requests for a compressed version. Content won't be compressed on CDN when requested content is smaller than 1 byte or larger than 1 MB.",
  ).nullish(),
  "isHttpAllowed": z.boolean().describe(
    "Indicates whether HTTP traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
  ).nullish(),
  "isHttpsAllowed": z.boolean().describe(
    "Indicates whether HTTPS traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
  ).nullish(),
  "queryStringCachingBehavior": z.string().describe(
    "Defines how CDN caches requests that include query strings. You can ignore any query strings when caching, bypass caching to prevent requests that contain query strings from being cached, or cache every request with a unique URL.",
  ).nullish(),
  "optimizationType": z.string().describe(
    "Specifies what scenario the customer wants this CDN endpoint to optimize for, e.g. Download, Media services. With this information, CDN can apply scenario driven optimization.",
  ).nullish(),
  "probePath": z.string().describe(
    "Path to a file hosted on the origin which helps accelerate delivery of the dynamic content and calculate the most optimal routes for the CDN. This is relative to the origin path. This property is only relevant when using a single origin.",
  ).nullish(),
  "geoFilters": z.array(GeoFilter).describe(
    "List of rules defining the user's geo access within a CDN endpoint. Each geo filter defines an access rule to a specified path or content, e.g. block APAC for path /pictures/",
  ).nullish(),
  "defaultOriginGroup": ResourceReference.describe(
    "A reference to the origin group.",
  ).nullish(),
  "urlSigningKeys": z.array(UrlSigningKey).describe(
    "List of keys used to validate the signed URL hashes.",
  ).nullish(),
  "deliveryPolicy": EndpointPropertiesUpdateParametersDeliveryPolicy.describe(
    "A policy that specifies the delivery rules to be used for an endpoint.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLink.describe(
      "Defines the Web Application Firewall policy for the endpoint (if applicable)",
    ).nullish(),
  "hostName": z.string().describe(
    "The host name of the endpoint structured as {endpointName}.{DNSZone}, e.g. contoso.azureedge.net",
  ).nullish(),
  "origins": z.array(DeepCreatedOrigin).describe(
    "The source of the content being delivered via CDN.",
  ).nullish(),
  "originGroups": z.array(DeepCreatedOriginGroup).describe(
    "The origin groups comprising of origins that are used for load balancing the traffic based on availability.",
  ).nullish(),
  "customDomains": z.array(DeepCreatedCustomDomain).describe(
    "The custom domains under the endpoint.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the endpoint.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of the endpoint.",
  ).nullish(),
});

const Endpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the endpoint under the profile which is unique globally.",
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
  "properties": EndpointProperties.describe(
    "The JSON object that contains the properties required to create an endpoint.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": EndpointPropertiesUpdateParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-endpoint (path parameter endpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "originPath": z.string().describe(
      "A directory path on the origin that CDN can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
    ).nullish(),
    "contentTypesToCompress": z.array(z.string()).describe(
      "List of content types on which compression applies. The value should be a valid MIME type.",
    ).nullish(),
    "originHostHeader": z.string().describe(
      "The host header value sent to the origin with each request. This property at Endpoint is only allowed when endpoint uses single origin and can be overridden by the same property specified at origin.If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default.",
    ).nullish(),
    "isCompressionEnabled": z.boolean().describe(
      "Indicates whether content compression is enabled on CDN. Default value is false. If compression is enabled, content will be served as compressed if user requests for a compressed version. Content won't be compressed on CDN when requested content is smaller than 1 byte or larger than 1 MB.",
    ).nullish(),
    "isHttpAllowed": z.boolean().describe(
      "Indicates whether HTTP traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
    ).nullish(),
    "isHttpsAllowed": z.boolean().describe(
      "Indicates whether HTTPS traffic is allowed on the endpoint. Default value is true. At least one protocol (HTTP or HTTPS) must be allowed.",
    ).nullish(),
    "queryStringCachingBehavior": z.enum([
      "IgnoreQueryString",
      "BypassCaching",
      "UseQueryString",
      "NotSet",
    ]).describe(
      "Defines how CDN caches requests that include query strings. You can ignore any query strings when caching, bypass caching to prevent requests that contain query strings from being cached, or cache every request with a unique URL.",
    ).nullish(),
    "optimizationType": z.string().describe(
      "Specifies what scenario the customer wants this CDN endpoint to optimize for, e.g. Download, Media services. With this information, CDN can apply scenario driven optimization. Known values: GeneralWebDelivery, GeneralMediaStreaming, VideoOnDemandMediaStreaming, LargeFileDownload, DynamicSiteAcceleration.",
    ).nullish(),
    "probePath": z.string().describe(
      "Path to a file hosted on the origin which helps accelerate delivery of the dynamic content and calculate the most optimal routes for the CDN. This is relative to the origin path. This property is only relevant when using a single origin.",
    ).nullish(),
    "geoFilters": z.array(GeoFilterInput).describe(
      "List of rules defining the user's geo access within a CDN endpoint. Each geo filter defines an access rule to a specified path or content, e.g. block APAC for path /pictures/",
    ).nullish(),
    "defaultOriginGroup": ResourceReferenceInput.describe(
      "A reference to the origin group.",
    ).nullish(),
    "urlSigningKeys": z.array(UrlSigningKeyInput).describe(
      "List of keys used to validate the signed URL hashes.",
    ).nullish(),
    "deliveryPolicy": EndpointPropertiesUpdateParametersDeliveryPolicyInput
      .describe(
        "A policy that specifies the delivery rules to be used for an endpoint.",
      ).nullish(),
    "webApplicationFirewallPolicyLink":
      EndpointPropertiesUpdateParametersWebApplicationFirewallPolicyLinkInput
        .describe(
          "Defines the Web Application Firewall policy for the endpoint (if applicable)",
        ).nullish(),
    "origins": z.array(DeepCreatedOriginInput).describe(
      "The source of the content being delivered via CDN.",
    ).nullish(),
    "originGroups": z.array(DeepCreatedOriginGroupInput).describe(
      "The origin groups comprising of origins that are used for load balancing the traffic based on availability.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties required to create an endpoint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/endpoints. Registered at `@swamp/azure/cdn/profile-endpoint`. */
export const model = {
  type: "@swamp/azure/cdn/profile-endpoint",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Cdn/profiles/endpoints as last read from Azure",
      schema: Endpoint,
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
      description: "A profile-endpoint found by list, named from its ARM ID",
      schema: Endpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-endpoint, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing CDN endpoint with the specified endpoint name under the specified subscription, resource group and profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing CDN endpoint with the specified endpoint name under the specified subscription, resource group and profile. Only tags can be updated after creating an endpoint. To update origins, use the Update Origin operation. To update origin groups, use the Update Origin group operation. To update custom domains, use the Update Custom Domain operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing CDN endpoint with the specified endpoint name under the specified subscription, resource group and profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
    "start": {
      description:
        "Starts an existing CDN endpoint that is on a stopped state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops an existing running CDN endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "purgeContent": {
      description: "Removes a content from CDN.",
      arguments: z.object({
        "contentPaths": z.array(z.string()).describe(
          "The path to the content to be purged. Can describe a file path or a wild card directory.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["purgeContent"],
          "purgeContent",
          args,
          true,
        ),
    },
    "loadContent": {
      description:
        "Pre-loads a content to CDN. Available for Verizon Profiles.",
      arguments: z.object({
        "contentPaths": z.array(z.string()).describe(
          "The path to the content to be loaded. Path should be a relative file URL of the origin.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["loadContent"],
          "loadContent",
          args,
          true,
        ),
    },
    "validateCustomDomain": {
      description:
        "Validates the custom domain mapping to ensure it maps to the correct CDN endpoint in DNS.",
      arguments: z.object({
        "hostName": z.string().describe(
          "The host name of the custom domain. Must be a domain name.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateCustomDomain"],
          "validateCustomDomain",
          args,
          true,
        ),
    },
    "listResourceUsage": {
      description:
        "Checks the quota and usage of geo filters and custom domains under the given endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listResourceUsage"],
          "listResourceUsage",
          args,
          false,
        ),
    },
  },
};
