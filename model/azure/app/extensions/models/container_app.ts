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

// Auto-generated extension model for @swamp/azure/app/container-app
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps.
 *
 * Container App.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.App/containerApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "listCustomHostNameAnalysis": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/listCustomHostNameAnalysis",
    "lro": false,
    "query": [
      {
        "arg": "customHostname",
        "wire": "customHostname",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "getAuthToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/getAuthtoken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
    ],
  },
  "listByContainerApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "listRevisions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/detectorProperties/revisionsApi/revisions/",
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
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2022-03-01",
        null,
      ],
      [
        "location",
        "2022-03-01",
        null,
      ],
      [
        "properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.managedEnvironmentId",
        "2022-03-01",
        null,
      ],
      [
        "properties.environmentId",
        "2022-10-01",
        null,
      ],
      [
        "properties.networking",
        "2026-07-01",
        null,
      ],
      [
        "properties.networking.outboundVnetSubnetId",
        "2026-01-01",
        null,
      ],
      [
        "properties.workloadProfileName",
        "2023-05-01",
        null,
      ],
      [
        "properties.patchingConfiguration",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.patchingConfiguration.patchingMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.secrets",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.secrets[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.secrets[].value",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.secrets[].identity",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.secrets[].keyVaultUrl",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.activeRevisionsMode",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.targetLabel",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.configuration.ingress",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.external",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.targetPort",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.exposedPort",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.transport",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.traffic",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.traffic[].revisionName",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.traffic[].weight",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.traffic[].latestRevision",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.traffic[].label",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.customDomains",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.customDomains[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.customDomains[].bindingType",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.customDomains[].certificateId",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.allowInsecure",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.ipSecurityRestrictions",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.ipSecurityRestrictions[].name",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.ipSecurityRestrictions[].description",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.ipSecurityRestrictions[].ipAddressRange",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.ipSecurityRestrictions[].action",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.stickySessions",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.ingress.stickySessions.affinity",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.ingress.clientCertificateMode",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.allowedOrigins",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.allowedMethods",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.allowedHeaders",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.exposeHeaders",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.maxAge",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.corsPolicy.allowCredentials",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.ingress.additionalPortMappings",
        "2024-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.additionalPortMappings[].external",
        "2024-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.additionalPortMappings[].targetPort",
        "2024-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.additionalPortMappings[].exposedPort",
        "2024-03-01",
        null,
      ],
      [
        "properties.configuration.ingress.targetPortHttpScheme",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.configuration.registries",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.registries[].server",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.registries[].username",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.registries[].passwordSecretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.registries[].identity",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr.appId",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr.appProtocol",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr.appPort",
        "2022-03-01",
        null,
      ],
      [
        "properties.configuration.dapr.httpReadBufferSize",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.dapr.httpMaxRequestSize",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.dapr.logLevel",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.dapr.enableApiLogging",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth.enabled",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth.path",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth.probeIntervalSeconds",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth.probeTimeoutMilliseconds",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.appHealth.threshold",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.dapr.maxConcurrency",
        "2025-07-01",
        null,
      ],
      [
        "properties.configuration.runtime",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.enableMetrics",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.javaAgent",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.configuration.runtime.java.javaAgent.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.javaAgent.logging",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.javaAgent.logging.loggerSettings",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.javaAgent.logging.loggerSettings[].logger",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.java.javaAgent.logging.loggerSettings[].level",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.runtime.dotnet",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.configuration.runtime.dotnet.autoConfigureDataProtection",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.maxInactiveRevisions",
        "2022-10-01",
        null,
      ],
      [
        "properties.configuration.revisionTransitionThreshold",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.configuration.service",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.service.type",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.identitySettings",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.identitySettings[].identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.identitySettings[].lifecycle",
        "2025-01-01",
        null,
      ],
      [
        "properties.template",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.revisionSuffix",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.terminationGracePeriodSeconds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].image",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].imageType",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.initContainers[].name",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].command",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].args",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].env",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].name",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].value",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].secretRef",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.cpu",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.memory",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.gpu",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.initContainers[].volumeMounts",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].volumeName",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].mountPath",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].subPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].image",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].imageType",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.containers[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].command",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].args",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].env",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].env[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].env[].value",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].env[].secretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].resources",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].resources.cpu",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].resources.memory",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].resources.gpu",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.containers[].volumeMounts",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].volumeName",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].mountPath",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].subPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].failureThreshold",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.host",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders[].value",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.path",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.port",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.scheme",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].initialDelaySeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].periodSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].successThreshold",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket.host",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket.port",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].terminationGracePeriodSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].timeoutSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].type",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.minReplicas",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.maxReplicas",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.cooldownPeriod",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.pollingInterval",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.allowScalingRuleOverride",
        "2026-07-01",
        null,
      ],
      [
        "properties.template.scale.rules",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.accountName",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.queueName",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.queueLength",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.auth",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.auth[].secretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.auth[].triggerParameter",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].azureQueue.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.type",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.metadata",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.auth",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.auth[].secretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.auth[].triggerParameter",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].custom.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http.metadata",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http.auth",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http.auth[].secretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http.auth[].triggerParameter",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.scale.rules[].http.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp.metadata",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp.auth",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp.auth[].secretRef",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp.auth[].triggerParameter",
        "2022-10-01",
        null,
      ],
      [
        "properties.template.scale.rules[].tcp.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.template.volumes",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.volumes[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.volumes[].storageType",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.volumes[].storageName",
        "2022-03-01",
        null,
      ],
      [
        "properties.template.volumes[].secrets",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].secrets[].secretRef",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].secrets[].path",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].mountOptions",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.serviceBinds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.serviceBinds[].serviceId",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.serviceBinds[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.serviceBinds[].clientType",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.serviceBinds[].customizedKeys",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "extendedLocation",
        "2022-10-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2022-10-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2022-10-01",
        null,
      ],
      [
        "identity",
        "2022-03-01",
        null,
      ],
      [
        "identity.type",
        "2022-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-03-01",
        null,
      ],
      [
        "managedBy",
        "2023-05-01",
        null,
      ],
      [
        "kind",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContainerAppNetworkingConfigurationInput = z.object({
  "outboundVnetSubnetId": z.string().describe(
    "Resource ID of a subnet used for outbound (egress) traffic from this Container App. Only supported for Container Apps in an Express managed environment. Mutually exclusive with the environment-level VNet configuration and immutable after the Container App is created. Set at create; cannot change.",
  ).nullish(),
});

const ContainerAppPropertiesPatchingConfigurationInput = z.object({
  "patchingMode": z.string().describe(
    "Patching mode for the container app. Null or default in this field will be interpreted as Automatic by RP. Automatic mode will automatically apply available patches. Manual mode will require the user to manually apply patches. Disabled mode will stop patch detection and auto patching. Known values: Automatic, Manual, Disabled.",
  ).nullish(),
});

const SecretInput = z.object({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "Azure Key Vault URL pointing to the secret referenced by the container app.",
  ).nullish(),
});

const TrafficWeightInput = z.object({
  "revisionName": z.string().describe("Name of a revision").nullish(),
  "weight": z.number().int().describe("Traffic weight assigned to a revision")
    .nullish(),
  "latestRevision": z.boolean().describe(
    "Indicates that the traffic weight belongs to a latest stable revision",
  ).nullish(),
  "label": z.string().describe("Associates a traffic label with a revision")
    .nullish(),
});

const CustomDomainInput = z.object({
  "name": z.string().describe("Hostname."),
  "bindingType": z.string().describe(
    "Custom Domain binding type. Known values: Disabled, SniEnabled, Auto.",
  ).nullish(),
  "certificateId": z.string().describe(
    "Resource Id of the Certificate to be bound to this hostname. Must exist in the Managed Environment.",
  ).nullish(),
});

const IpSecurityRestrictionRuleInput = z.object({
  "name": z.string().describe("Name for the IP restriction rule."),
  "description": z.string().describe(
    "Describe the IP restriction rule that is being sent to the container-app. This is an optional field.",
  ).nullish(),
  "ipAddressRange": z.string().describe(
    "CIDR notation to match incoming IP address",
  ),
  "action": z.string().describe(
    "Allow or Deny rules to determine for incoming IP. Note: Rules can only consist of ALL Allow or ALL Deny Known values: Allow, Deny.",
  ),
});

const IngressStickySessionsInput = z.object({
  "affinity": z.string().describe(
    "Sticky Session Affinity Known values: sticky, none.",
  ).nullish(),
});

const CorsPolicyInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-origins header",
  ),
  "allowedMethods": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-methods header",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-headers header",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-expose-headers header",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "Specifies the content for the access-control-max-age header",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Specifies whether the resource allows credentials",
  ).nullish(),
});

const IngressPortMappingInput = z.object({
  "external": z.boolean().describe(
    "Specifies whether the app port is accessible outside of the environment",
  ),
  "targetPort": z.number().int().describe(
    "Specifies the port user's container listens on",
  ),
  "exposedPort": z.number().int().describe(
    "Specifies the exposed port for the target port. If not specified, it defaults to target port",
  ).nullish(),
});

const IngressInput = z.object({
  "external": z.boolean().describe(
    "Bool indicating if app exposes an external http endpoint",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Target Port in containers for traffic from ingress",
  ).nullish(),
  "exposedPort": z.number().int().describe(
    "Exposed Port in containers for TCP traffic from ingress",
  ).nullish(),
  "transport": z.string().describe(
    "Ingress transport protocol Known values: auto, http, http2, tcp.",
  ).nullish(),
  "traffic": z.array(TrafficWeightInput).describe(
    "Traffic weights for app's revisions",
  ).nullish(),
  "customDomains": z.array(CustomDomainInput).describe(
    "custom domain bindings for Container Apps' hostnames.",
  ).nullish(),
  "allowInsecure": z.boolean().describe(
    "Bool indicating if HTTP connections to is allowed. If set to false HTTP connections are automatically redirected to HTTPS connections",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionRuleInput).describe(
    "Rules to restrict incoming IP address.",
  ).nullish(),
  "stickySessions": IngressStickySessionsInput.describe(
    "Sticky Sessions for Single Revision Mode",
  ).nullish(),
  "clientCertificateMode": z.string().describe(
    "Client certificate mode for mTLS authentication. Ignore indicates server drops client certificate on forwarding. Accept indicates server forwards client certificate but does not require a client certificate. Require indicates server requires a client certificate. Known values: ignore, accept, require.",
  ).nullish(),
  "corsPolicy": CorsPolicyInput.describe("CORS policy for container app")
    .nullish(),
  "additionalPortMappings": z.array(IngressPortMappingInput).describe(
    "Settings to expose additional ports on container app",
  ).nullish(),
  "targetPortHttpScheme": z.string().describe(
    "Whether an http app listens on http or https Known values: http, https.",
  ).nullish(),
});

const RegistryCredentialsInput = z.object({
  "server": z.string().describe("Container Registry Server").nullish(),
  "username": z.string().describe("Container Registry Username").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the Secret that contains the registry login password",
  ).nullish(),
  "identity": z.string().describe(
    "A Managed Identity to use to authenticate with Azure Container Registry. For user-assigned identities, use the full user-assigned identity Resource ID. For system-assigned identities, use 'system'",
  ).nullish(),
});

const DaprAppHealthInput = z.object({
  "enabled": z.boolean().describe(
    "Boolean indicating if the health probe is enabled",
  ).nullish(),
  "path": z.string().describe("Path for the health probe").nullish(),
  "probeIntervalSeconds": z.number().int().describe(
    "Interval for the health probe in seconds",
  ).nullish(),
  "probeTimeoutMilliseconds": z.number().int().describe(
    "Timeout for the health probe in milliseconds",
  ).nullish(),
  "threshold": z.number().int().describe("Threshold for the health probe")
    .nullish(),
});

const DaprInput = z.object({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appProtocol": z.string().describe(
    "Tells Dapr which protocol your application is using. Valid options are http and grpc. Default is http Known values: http, grpc.",
  ).nullish(),
  "appPort": z.number().int().describe(
    "Tells Dapr which port your application is listening on",
  ).nullish(),
  "httpReadBufferSize": z.number().int().describe(
    "Dapr max size of http header read buffer in KB to handle when sending multi-KB headers. Default is 65KB.",
  ).nullish(),
  "httpMaxRequestSize": z.number().int().describe(
    "Increasing max size of request body http and grpc servers parameter in MB to handle uploading of big files. Default is 4 MB.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Sets the log level for the Dapr sidecar. Allowed values are debug, info, warn, error. Default is info. Known values: info, debug, warn, error.",
  ).nullish(),
  "enableApiLogging": z.boolean().describe(
    "Enables API logging for the Dapr sidecar",
  ).nullish(),
  "appHealth": DaprAppHealthInput.describe(
    "Dapr application health check configuration",
  ).nullish(),
  "maxConcurrency": z.number().int().describe(
    "Maximum number of concurrent requests, events handled by the Dapr sidecar",
  ).nullish(),
});

const LoggerSettingInput = z.object({
  "logger": z.string().describe("Logger name."),
  "level": z.string().describe(
    "The specified logger's log level. Known values: off, error, info, debug, trace, warn.",
  ),
});

const RuntimeJavaJavaAgentLoggingInput = z.object({
  "loggerSettings": z.array(LoggerSettingInput).describe(
    "Settings of the logger for the java app.",
  ).nullish(),
});

const RuntimeJavaJavaAgentInput = z.object({
  "enabled": z.boolean().describe(
    "Enable java agent injection for the java app.",
  ).nullish(),
  "logging": RuntimeJavaJavaAgentLoggingInput.describe(
    "Capabilities on the java logging scenario.",
  ).nullish(),
});

const RuntimeJavaInput = z.object({
  "enableMetrics": z.boolean().describe(
    "Enable jmx core metrics for the java app",
  ).nullish(),
  "javaAgent": RuntimeJavaJavaAgentInput.describe(
    "Diagnostic capabilities achieved by java agent",
  ).nullish(),
});

const RuntimeDotnetInput = z.object({
  "autoConfigureDataProtection": z.boolean().describe(
    "Auto configure the ASP.NET Core Data Protection feature",
  ).nullish(),
});

const RuntimeInput = z.object({
  "java": RuntimeJavaInput.describe("Java app configuration").nullish(),
  "dotnet": RuntimeDotnetInput.describe(".NET app configuration").nullish(),
});

const ServiceInput = z.object({
  "type": z.string().describe("Dev ContainerApp service type"),
});

const IdentitySettingsInput = z.object({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Container App during which the Managed Identity should be available. Known values: None, Main, Init, All.",
  ).nullish(),
});

const ConfigurationInput = z.object({
  "secrets": z.array(SecretInput).describe(
    "Collection of secrets used by a Container app",
  ).nullish(),
  "activeRevisionsMode": z.string().describe(
    "ActiveRevisionsMode controls how active revisions are handled for the Container app:\n<list><item>Multiple: multiple revisions can be active.</item><item>Single: Only one revision can be active at a time. Revision weights can not be used in this mode. If no value if provided, this is the default.</item></list> Known values: Multiple, Single, Labels.",
  ).nullish(),
  "targetLabel": z.string().describe(
    "Required in labels revisions mode. Label to apply to newly created revision.",
  ).nullish(),
  "ingress": IngressInput.describe("Ingress configurations.").nullish(),
  "registries": z.array(RegistryCredentialsInput).describe(
    "Collection of private container registry credentials for containers used by the Container app",
  ).nullish(),
  "dapr": DaprInput.describe("Dapr configuration for the Container App.")
    .nullish(),
  "runtime": RuntimeInput.describe(
    "App runtime configuration for the Container App.",
  ).nullish(),
  "maxInactiveRevisions": z.number().int().describe(
    "Optional. Max inactive revisions a Container App can have.",
  ).nullish(),
  "revisionTransitionThreshold": z.number().int().describe(
    "Optional. The percent of the total number of replicas that must be brought up before revision transition occurs. Defaults to 100 when none is given. Value must be greater than 0 and less than or equal to 100.",
  ).nullish(),
  "service": ServiceInput.describe(
    "Container App to be a dev Container App Service",
  ).nullish(),
  "identitySettings": z.array(IdentitySettingsInput).describe(
    "Optional settings for Managed Identities that are assigned to the Container App. If a Managed Identity is not specified here, default settings will be used.",
  ).nullish(),
});

const EnvironmentVarInput = z.object({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the environment variable value.",
  ).nullish(),
});

const ContainerResourcesInput = z.object({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
  "gpu": z.number().describe(
    "Required GPU in cores for GPU based app, e.g. 1.0",
  ).nullish(),
});

const VolumeMountInput = z.object({
  "volumeName": z.string().describe("This must match the Name of a Volume.")
    .nullish(),
  "mountPath": z.string().describe(
    "Path within the container at which the volume should be mounted.Must not contain ':'.",
  ).nullish(),
  "subPath": z.string().describe(
    "Path within the volume from which the container's volume should be mounted. Defaults to \"\" (volume's root).",
  ).nullish(),
});

const InitContainerInput = z.object({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image. Known values: CloudBuild, ContainerImage.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVarInput).describe(
    "Container environment variables.",
  ).nullish(),
  "resources": ContainerResourcesInput.describe(
    "Container resource requirements.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMountInput).describe("Container volume mounts.")
    .nullish(),
});

const ContainerAppProbeHttpGetHttpHeadersItemInput = z.object({
  "name": z.string().describe("The header field name"),
  "value": z.string().describe("The header field value"),
});

const ContainerAppProbeHttpGetInput = z.object({
  "host": z.string().describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ).nullish(),
  "httpHeaders": z.array(ContainerAppProbeHttpGetHttpHeadersItemInput).describe(
    "Custom headers to set in the request. HTTP allows repeated headers.",
  ).nullish(),
  "path": z.string().describe("Path to access on the HTTP server.").nullish(),
  "port": z.number().int().describe(
    "Name or number of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ),
  "scheme": z.string().describe(
    "Scheme to use for connecting to the host. Defaults to HTTP. Known values: HTTP, HTTPS.",
  ).nullish(),
});

const ContainerAppProbeTcpSocketInput = z.object({
  "host": z.string().describe(
    "Optional: Host name to connect to, defaults to the pod IP.",
  ).nullish(),
  "port": z.number().int().describe(
    "Number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ),
});

const ContainerAppProbeInput = z.object({
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "httpGet": ContainerAppProbeHttpGetInput.describe(
    "HTTPGet specifies the http request to perform.",
  ).nullish(),
  "initialDelaySeconds": z.number().int().describe(
    "Number of seconds after the container has started before liveness probes are initiated. Minimum value is 1. Maximum value is 60.",
  ).nullish(),
  "periodSeconds": z.number().int().describe(
    "How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "Minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "tcpSocket": ContainerAppProbeTcpSocketInput.describe(
    "TCPSocket specifies an action involving a TCP port. TCP hooks not yet supported.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is an alpha field and requires enabling ProbeTerminationGracePeriod feature gate. Maximum value is 3600 seconds (1 hour)",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "type": z.string().describe(
    "The type of probe. Known values: Liveness, Readiness, Startup.",
  ).nullish(),
});

const ContainerInput = z.object({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image. Known values: CloudBuild, ContainerImage.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVarInput).describe(
    "Container environment variables.",
  ).nullish(),
  "resources": ContainerResourcesInput.describe(
    "Container resource requirements.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMountInput).describe("Container volume mounts.")
    .nullish(),
  "probes": z.array(ContainerAppProbeInput).describe(
    "List of probes for the container.",
  ).nullish(),
});

const ScaleRuleAuthInput = z.object({
  "secretRef": z.string().describe(
    "Name of the secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRuleInput = z.object({
  "accountName": z.string().describe(
    "Storage account name. required if using managed identity to authenticate",
  ).nullish(),
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const CustomScaleRuleInput = z.object({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const HttpScaleRuleInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const TcpScaleRuleInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe tcp scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the tcp scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const ScaleRuleInput = z.object({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRuleInput.describe("Azure Queue based scaling.")
    .nullish(),
  "custom": CustomScaleRuleInput.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRuleInput.describe("HTTP requests based scaling.").nullish(),
  "tcp": TcpScaleRuleInput.describe("Tcp requests based scaling.").nullish(),
});

const ScaleInput = z.object({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "cooldownPeriod": z.number().int().describe(
    "Optional. KEDA Cooldown Period in seconds. Defaults to 300 seconds if not set.",
  ).nullish(),
  "pollingInterval": z.number().int().describe(
    "Optional. KEDA Polling Interval in seconds. Defaults to 30 seconds if not set.",
  ).nullish(),
  "allowScalingRuleOverride": z.boolean().describe(
    "Optional. Whether custom scale rules can override the automatic scale rules. This property is only applicable to Function Apps.",
  ).nullish(),
  "rules": z.array(ScaleRuleInput).describe("Scaling rules.").nullish(),
});

const SecretVolumeItemInput = z.object({
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the secret value.",
  ).nullish(),
  "path": z.string().describe(
    "Path to project secret to. If no path is provided, path defaults to name of secret listed in secretRef.",
  ).nullish(),
});

const VolumeInput = z.object({
  "name": z.string().describe("Volume name.").nullish(),
  "storageType": z.string().describe(
    "Storage type for the volume. If not provided, use EmptyDir. Known values: AzureFile, EmptyDir, Secret, NfsAzureFile, Smb.",
  ).nullish(),
  "storageName": z.string().describe(
    "Name of storage resource. No need to provide for EmptyDir and Secret.",
  ).nullish(),
  "secrets": z.array(SecretVolumeItemInput).describe(
    "List of secrets to be added in volume. If no secrets are provided, all secrets in collection will be added to volume.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "Mount options used while mounting the Azure file share or NFS Azure file share. Must be a comma-separated string.",
  ).nullish(),
});

const ServiceBindInput = z.object({
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
  "name": z.string().describe("Name of the service bind").nullish(),
  "clientType": z.string().describe(
    "Type of the client to be used to connect to the service",
  ).nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
    "Customized keys for customizing injected values to the app",
  ).nullish(),
});

const TemplateInput = z.object({
  "revisionSuffix": z.string().describe(
    "User friendly suffix that is appended to the revision name",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the Container App Instance needs to terminate gracefully. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.",
  ).nullish(),
  "initContainers": z.array(InitContainerInput).describe(
    "List of specialized containers that run before app containers.",
  ).nullish(),
  "containers": z.array(ContainerInput).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "scale": ScaleInput.describe("Scaling properties for the Container App.")
    .nullish(),
  "volumes": z.array(VolumeInput).describe(
    "List of volume definitions for the Container App.",
  ).nullish(),
  "serviceBinds": z.array(ServiceBindInput).describe(
    "List of container app services bound to the app",
  ).nullish(),
});

const ContainerAppPropertiesInput = z.object({
  "managedEnvironmentId": z.string().describe(
    "Deprecated. Resource ID of the Container App's environment. Set at create; cannot change.",
  ).nullish(),
  "environmentId": z.string().describe(
    "Resource ID of environment. Set at create; cannot change.",
  ).nullish(),
  "networking": ContainerAppNetworkingConfigurationInput.describe(
    "Networking configuration for the Container App.",
  ).nullish(),
  "workloadProfileName": z.string().describe(
    "Workload profile name to pin for container app execution.",
  ).nullish(),
  "patchingConfiguration": ContainerAppPropertiesPatchingConfigurationInput
    .describe("Container App auto patch configuration.").nullish(),
  "configuration": ConfigurationInput.describe(
    "Non versioned Container App configuration properties.",
  ).nullish(),
  "template": TemplateInput.describe(
    "Container App versioned application definition.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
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

const ContainerAppNetworkingConfigurationCreate: z.ZodType = z.object({
  "outboundVnetSubnetId": z.string().nullish(),
});

const ContainerAppPropertiesPatchingConfigurationCreate: z.ZodType = z.object({
  "patchingMode": z.string().nullish(),
});

const SecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const TrafficWeightCreate: z.ZodType = z.object({
  "revisionName": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "latestRevision": z.boolean().nullish(),
  "label": z.string().nullish(),
});

const CustomDomainCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "bindingType": z.string().nullish(),
  "certificateId": z.string().nullish(),
});

const IpSecurityRestrictionRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ipAddressRange": z.string().nullish(),
  "action": z.string().nullish(),
});

const IngressStickySessionsCreate: z.ZodType = z.object({
  "affinity": z.string().nullish(),
});

const CorsPolicyCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
  "exposeHeaders": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const IngressPortMappingCreate: z.ZodType = z.object({
  "external": z.boolean().nullish(),
  "targetPort": z.number().int().nullish(),
  "exposedPort": z.number().int().nullish(),
});

const IngressCreate: z.ZodType = z.object({
  "external": z.boolean().nullish(),
  "targetPort": z.number().int().nullish(),
  "exposedPort": z.number().int().nullish(),
  "transport": z.string().nullish(),
  "traffic": z.array(TrafficWeightCreate).nullish(),
  "customDomains": z.array(CustomDomainCreate).nullish(),
  "allowInsecure": z.boolean().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionRuleCreate).nullish(),
  "stickySessions": IngressStickySessionsCreate.nullish(),
  "clientCertificateMode": z.string().nullish(),
  "corsPolicy": CorsPolicyCreate.nullish(),
  "additionalPortMappings": z.array(IngressPortMappingCreate).nullish(),
  "targetPortHttpScheme": z.string().nullish(),
});

const RegistryCredentialsCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const DaprAppHealthCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "path": z.string().nullish(),
  "probeIntervalSeconds": z.number().int().nullish(),
  "probeTimeoutMilliseconds": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
});

const DaprCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "appId": z.string().nullish(),
  "appProtocol": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "httpReadBufferSize": z.number().int().nullish(),
  "httpMaxRequestSize": z.number().int().nullish(),
  "logLevel": z.string().nullish(),
  "enableApiLogging": z.boolean().nullish(),
  "appHealth": DaprAppHealthCreate.nullish(),
  "maxConcurrency": z.number().int().nullish(),
});

const LoggerSettingCreate: z.ZodType = z.object({
  "logger": z.string().nullish(),
  "level": z.string().nullish(),
});

const RuntimeJavaJavaAgentLoggingCreate: z.ZodType = z.object({
  "loggerSettings": z.array(LoggerSettingCreate).nullish(),
});

const RuntimeJavaJavaAgentCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "logging": RuntimeJavaJavaAgentLoggingCreate.nullish(),
});

const RuntimeJavaCreate: z.ZodType = z.object({
  "enableMetrics": z.boolean().nullish(),
  "javaAgent": RuntimeJavaJavaAgentCreate.nullish(),
});

const RuntimeDotnetCreate: z.ZodType = z.object({
  "autoConfigureDataProtection": z.boolean().nullish(),
});

const RuntimeCreate: z.ZodType = z.object({
  "java": RuntimeJavaCreate.nullish(),
  "dotnet": RuntimeDotnetCreate.nullish(),
});

const ServiceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const IdentitySettingsCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "lifecycle": z.string().nullish(),
});

const ConfigurationCreate: z.ZodType = z.object({
  "secrets": z.array(SecretCreate).nullish(),
  "activeRevisionsMode": z.string().nullish(),
  "targetLabel": z.string().nullish(),
  "ingress": IngressCreate.nullish(),
  "registries": z.array(RegistryCredentialsCreate).nullish(),
  "dapr": DaprCreate.nullish(),
  "runtime": RuntimeCreate.nullish(),
  "maxInactiveRevisions": z.number().int().nullish(),
  "revisionTransitionThreshold": z.number().int().nullish(),
  "service": ServiceCreate.nullish(),
  "identitySettings": z.array(IdentitySettingsCreate).nullish(),
});

const EnvironmentVarCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const ContainerResourcesCreate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().nullish(),
});

const VolumeMountCreate: z.ZodType = z.object({
  "volumeName": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "subPath": z.string().nullish(),
});

const InitContainerCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "imageType": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarCreate).nullish(),
  "resources": ContainerResourcesCreate.nullish(),
  "volumeMounts": z.array(VolumeMountCreate).nullish(),
});

const ContainerAppProbeHttpGetHttpHeadersItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContainerAppProbeHttpGetCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "httpHeaders": z.array(ContainerAppProbeHttpGetHttpHeadersItemCreate)
    .nullish(),
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
  "scheme": z.string().nullish(),
});

const ContainerAppProbeTcpSocketCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const ContainerAppProbeCreate: z.ZodType = z.object({
  "failureThreshold": z.number().int().nullish(),
  "httpGet": ContainerAppProbeHttpGetCreate.nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "tcpSocket": ContainerAppProbeTcpSocketCreate.nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
  "type": z.string().nullish(),
});

const ContainerCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "imageType": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarCreate).nullish(),
  "resources": ContainerResourcesCreate.nullish(),
  "volumeMounts": z.array(VolumeMountCreate).nullish(),
  "probes": z.array(ContainerAppProbeCreate).nullish(),
});

const ScaleRuleAuthCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const QueueScaleRuleCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "queueName": z.string().nullish(),
  "queueLength": z.number().int().nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
  "identity": z.string().nullish(),
});

const CustomScaleRuleCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
  "identity": z.string().nullish(),
});

const HttpScaleRuleCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
  "identity": z.string().nullish(),
});

const TcpScaleRuleCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
  "identity": z.string().nullish(),
});

const ScaleRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureQueue": QueueScaleRuleCreate.nullish(),
  "custom": CustomScaleRuleCreate.nullish(),
  "http": HttpScaleRuleCreate.nullish(),
  "tcp": TcpScaleRuleCreate.nullish(),
});

const ScaleCreate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
  "cooldownPeriod": z.number().int().nullish(),
  "pollingInterval": z.number().int().nullish(),
  "allowScalingRuleOverride": z.boolean().nullish(),
  "rules": z.array(ScaleRuleCreate).nullish(),
});

const SecretVolumeItemCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "path": z.string().nullish(),
});

const VolumeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageName": z.string().nullish(),
  "secrets": z.array(SecretVolumeItemCreate).nullish(),
  "mountOptions": z.string().nullish(),
});

const ServiceBindCreate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "name": z.string().nullish(),
  "clientType": z.string().nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).nullish(),
});

const TemplateCreate: z.ZodType = z.object({
  "revisionSuffix": z.string().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "initContainers": z.array(InitContainerCreate).nullish(),
  "containers": z.array(ContainerCreate).nullish(),
  "scale": ScaleCreate.nullish(),
  "volumes": z.array(VolumeCreate).nullish(),
  "serviceBinds": z.array(ServiceBindCreate).nullish(),
});

const ContainerAppPropertiesCreate: z.ZodType = z.object({
  "managedEnvironmentId": z.string().nullish(),
  "environmentId": z.string().nullish(),
  "networking": ContainerAppNetworkingConfigurationCreate.nullish(),
  "workloadProfileName": z.string().nullish(),
  "patchingConfiguration": ContainerAppPropertiesPatchingConfigurationCreate
    .nullish(),
  "configuration": ConfigurationCreate.nullish(),
  "template": TemplateCreate.nullish(),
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

const ContainerAppNetworkingConfigurationUpdate: z.ZodType = z.object({});

const ContainerAppPropertiesPatchingConfigurationUpdate: z.ZodType = z.object({
  "patchingMode": z.string().nullish(),
});

const SecretUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const TrafficWeightUpdate: z.ZodType = z.object({
  "revisionName": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "latestRevision": z.boolean().nullish(),
  "label": z.string().nullish(),
});

const CustomDomainUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "bindingType": z.string().nullish(),
  "certificateId": z.string().nullish(),
});

const IpSecurityRestrictionRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ipAddressRange": z.string().nullish(),
  "action": z.string().nullish(),
});

const IngressStickySessionsUpdate: z.ZodType = z.object({
  "affinity": z.string().nullish(),
});

const CorsPolicyUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
  "exposeHeaders": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const IngressPortMappingUpdate: z.ZodType = z.object({
  "external": z.boolean().nullish(),
  "targetPort": z.number().int().nullish(),
  "exposedPort": z.number().int().nullish(),
});

const IngressUpdate: z.ZodType = z.object({
  "external": z.boolean().nullish(),
  "targetPort": z.number().int().nullish(),
  "exposedPort": z.number().int().nullish(),
  "transport": z.string().nullish(),
  "traffic": z.array(TrafficWeightUpdate).nullish(),
  "customDomains": z.array(CustomDomainUpdate).nullish(),
  "allowInsecure": z.boolean().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionRuleUpdate).nullish(),
  "stickySessions": IngressStickySessionsUpdate.nullish(),
  "clientCertificateMode": z.string().nullish(),
  "corsPolicy": CorsPolicyUpdate.nullish(),
  "additionalPortMappings": z.array(IngressPortMappingUpdate).nullish(),
  "targetPortHttpScheme": z.string().nullish(),
});

const RegistryCredentialsUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const DaprAppHealthUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "path": z.string().nullish(),
  "probeIntervalSeconds": z.number().int().nullish(),
  "probeTimeoutMilliseconds": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
});

const DaprUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "appId": z.string().nullish(),
  "appProtocol": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "httpReadBufferSize": z.number().int().nullish(),
  "httpMaxRequestSize": z.number().int().nullish(),
  "logLevel": z.string().nullish(),
  "enableApiLogging": z.boolean().nullish(),
  "appHealth": DaprAppHealthUpdate.nullish(),
  "maxConcurrency": z.number().int().nullish(),
});

const LoggerSettingUpdate: z.ZodType = z.object({
  "logger": z.string().nullish(),
  "level": z.string().nullish(),
});

const RuntimeJavaJavaAgentLoggingUpdate: z.ZodType = z.object({
  "loggerSettings": z.array(LoggerSettingUpdate).nullish(),
});

const RuntimeJavaJavaAgentUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "logging": RuntimeJavaJavaAgentLoggingUpdate.nullish(),
});

const RuntimeJavaUpdate: z.ZodType = z.object({
  "enableMetrics": z.boolean().nullish(),
  "javaAgent": RuntimeJavaJavaAgentUpdate.nullish(),
});

const RuntimeDotnetUpdate: z.ZodType = z.object({
  "autoConfigureDataProtection": z.boolean().nullish(),
});

const RuntimeUpdate: z.ZodType = z.object({
  "java": RuntimeJavaUpdate.nullish(),
  "dotnet": RuntimeDotnetUpdate.nullish(),
});

const ServiceUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const IdentitySettingsUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "lifecycle": z.string().nullish(),
});

const ConfigurationUpdate: z.ZodType = z.object({
  "secrets": z.array(SecretUpdate).nullish(),
  "activeRevisionsMode": z.string().nullish(),
  "targetLabel": z.string().nullish(),
  "ingress": IngressUpdate.nullish(),
  "registries": z.array(RegistryCredentialsUpdate).nullish(),
  "dapr": DaprUpdate.nullish(),
  "runtime": RuntimeUpdate.nullish(),
  "maxInactiveRevisions": z.number().int().nullish(),
  "revisionTransitionThreshold": z.number().int().nullish(),
  "service": ServiceUpdate.nullish(),
  "identitySettings": z.array(IdentitySettingsUpdate).nullish(),
});

const EnvironmentVarUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const ContainerResourcesUpdate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().nullish(),
});

const VolumeMountUpdate: z.ZodType = z.object({
  "volumeName": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "subPath": z.string().nullish(),
});

const InitContainerUpdate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "imageType": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarUpdate).nullish(),
  "resources": ContainerResourcesUpdate.nullish(),
  "volumeMounts": z.array(VolumeMountUpdate).nullish(),
});

const ContainerAppProbeHttpGetHttpHeadersItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContainerAppProbeHttpGetUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "httpHeaders": z.array(ContainerAppProbeHttpGetHttpHeadersItemUpdate)
    .nullish(),
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
  "scheme": z.string().nullish(),
});

const ContainerAppProbeTcpSocketUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const ContainerAppProbeUpdate: z.ZodType = z.object({
  "failureThreshold": z.number().int().nullish(),
  "httpGet": ContainerAppProbeHttpGetUpdate.nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "tcpSocket": ContainerAppProbeTcpSocketUpdate.nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
  "type": z.string().nullish(),
});

const ContainerUpdate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "imageType": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarUpdate).nullish(),
  "resources": ContainerResourcesUpdate.nullish(),
  "volumeMounts": z.array(VolumeMountUpdate).nullish(),
  "probes": z.array(ContainerAppProbeUpdate).nullish(),
});

const ScaleRuleAuthUpdate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const QueueScaleRuleUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "queueName": z.string().nullish(),
  "queueLength": z.number().int().nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
  "identity": z.string().nullish(),
});

const CustomScaleRuleUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
  "identity": z.string().nullish(),
});

const HttpScaleRuleUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
  "identity": z.string().nullish(),
});

const TcpScaleRuleUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
  "identity": z.string().nullish(),
});

const ScaleRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureQueue": QueueScaleRuleUpdate.nullish(),
  "custom": CustomScaleRuleUpdate.nullish(),
  "http": HttpScaleRuleUpdate.nullish(),
  "tcp": TcpScaleRuleUpdate.nullish(),
});

const ScaleUpdate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
  "cooldownPeriod": z.number().int().nullish(),
  "pollingInterval": z.number().int().nullish(),
  "allowScalingRuleOverride": z.boolean().nullish(),
  "rules": z.array(ScaleRuleUpdate).nullish(),
});

const SecretVolumeItemUpdate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "path": z.string().nullish(),
});

const VolumeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageName": z.string().nullish(),
  "secrets": z.array(SecretVolumeItemUpdate).nullish(),
  "mountOptions": z.string().nullish(),
});

const ServiceBindUpdate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "name": z.string().nullish(),
  "clientType": z.string().nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).nullish(),
});

const TemplateUpdate: z.ZodType = z.object({
  "revisionSuffix": z.string().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "initContainers": z.array(InitContainerUpdate).nullish(),
  "containers": z.array(ContainerUpdate).nullish(),
  "scale": ScaleUpdate.nullish(),
  "volumes": z.array(VolumeUpdate).nullish(),
  "serviceBinds": z.array(ServiceBindUpdate).nullish(),
});

const ContainerAppPropertiesUpdate: z.ZodType = z.object({
  "networking": ContainerAppNetworkingConfigurationUpdate.nullish(),
  "workloadProfileName": z.string().nullish(),
  "patchingConfiguration": ContainerAppPropertiesPatchingConfigurationUpdate
    .nullish(),
  "configuration": ConfigurationUpdate.nullish(),
  "template": TemplateUpdate.nullish(),
});

const ExtendedLocationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const ContainerAppNetworkingConfiguration = z.looseObject({
  "outboundVnetSubnetId": z.string().describe(
    "Resource ID of a subnet used for outbound (egress) traffic from this Container App. Only supported for Container Apps in an Express managed environment. Mutually exclusive with the environment-level VNet configuration and immutable after the Container App is created.",
  ).nullish(),
});

const ContainerAppPropertiesPatchingConfiguration = z.looseObject({
  "patchingMode": z.string().describe(
    "Patching mode for the container app. Null or default in this field will be interpreted as Automatic by RP. Automatic mode will automatically apply available patches. Manual mode will require the user to manually apply patches. Disabled mode will stop patch detection and auto patching.",
  ).nullish(),
});

const Secret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "Azure Key Vault URL pointing to the secret referenced by the container app.",
  ).nullish(),
});

const TrafficWeight = z.looseObject({
  "revisionName": z.string().describe("Name of a revision").nullish(),
  "weight": z.number().int().describe("Traffic weight assigned to a revision")
    .nullish(),
  "latestRevision": z.boolean().describe(
    "Indicates that the traffic weight belongs to a latest stable revision",
  ).nullish(),
  "label": z.string().describe("Associates a traffic label with a revision")
    .nullish(),
});

const CustomDomain = z.looseObject({
  "name": z.string().describe("Hostname.").nullish(),
  "bindingType": z.string().describe("Custom Domain binding type.").nullish(),
  "certificateId": z.string().describe(
    "Resource Id of the Certificate to be bound to this hostname. Must exist in the Managed Environment.",
  ).nullish(),
});

const IpSecurityRestrictionRule = z.looseObject({
  "name": z.string().describe("Name for the IP restriction rule.").nullish(),
  "description": z.string().describe(
    "Describe the IP restriction rule that is being sent to the container-app. This is an optional field.",
  ).nullish(),
  "ipAddressRange": z.string().describe(
    "CIDR notation to match incoming IP address",
  ).nullish(),
  "action": z.string().describe(
    "Allow or Deny rules to determine for incoming IP. Note: Rules can only consist of ALL Allow or ALL Deny",
  ).nullish(),
});

const IngressStickySessions = z.looseObject({
  "affinity": z.string().describe("Sticky Session Affinity").nullish(),
});

const CorsPolicy = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-origins header",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-methods header",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-headers header",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-expose-headers header",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "Specifies the content for the access-control-max-age header",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Specifies whether the resource allows credentials",
  ).nullish(),
});

const IngressPortMapping = z.looseObject({
  "external": z.boolean().describe(
    "Specifies whether the app port is accessible outside of the environment",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Specifies the port user's container listens on",
  ).nullish(),
  "exposedPort": z.number().int().describe(
    "Specifies the exposed port for the target port. If not specified, it defaults to target port",
  ).nullish(),
});

const Ingress = z.looseObject({
  "fqdn": z.string().describe("Hostname.").nullish(),
  "external": z.boolean().describe(
    "Bool indicating if app exposes an external http endpoint",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Target Port in containers for traffic from ingress",
  ).nullish(),
  "exposedPort": z.number().int().describe(
    "Exposed Port in containers for TCP traffic from ingress",
  ).nullish(),
  "transport": z.string().describe("Ingress transport protocol").nullish(),
  "traffic": z.array(TrafficWeight).describe(
    "Traffic weights for app's revisions",
  ).nullish(),
  "customDomains": z.array(CustomDomain).describe(
    "custom domain bindings for Container Apps' hostnames.",
  ).nullish(),
  "allowInsecure": z.boolean().describe(
    "Bool indicating if HTTP connections to is allowed. If set to false HTTP connections are automatically redirected to HTTPS connections",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionRule).describe(
    "Rules to restrict incoming IP address.",
  ).nullish(),
  "stickySessions": IngressStickySessions.describe(
    "Sticky Sessions for Single Revision Mode",
  ).nullish(),
  "clientCertificateMode": z.string().describe(
    "Client certificate mode for mTLS authentication. Ignore indicates server drops client certificate on forwarding. Accept indicates server forwards client certificate but does not require a client certificate. Require indicates server requires a client certificate.",
  ).nullish(),
  "corsPolicy": CorsPolicy.describe("CORS policy for container app").nullish(),
  "additionalPortMappings": z.array(IngressPortMapping).describe(
    "Settings to expose additional ports on container app",
  ).nullish(),
  "targetPortHttpScheme": z.string().describe(
    "Whether an http app listens on http or https",
  ).nullish(),
});

const RegistryCredentials = z.looseObject({
  "server": z.string().describe("Container Registry Server").nullish(),
  "username": z.string().describe("Container Registry Username").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the Secret that contains the registry login password",
  ).nullish(),
  "identity": z.string().describe(
    "A Managed Identity to use to authenticate with Azure Container Registry. For user-assigned identities, use the full user-assigned identity Resource ID. For system-assigned identities, use 'system'",
  ).nullish(),
});

const DaprAppHealth = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the health probe is enabled",
  ).nullish(),
  "path": z.string().describe("Path for the health probe").nullish(),
  "probeIntervalSeconds": z.number().int().describe(
    "Interval for the health probe in seconds",
  ).nullish(),
  "probeTimeoutMilliseconds": z.number().int().describe(
    "Timeout for the health probe in milliseconds",
  ).nullish(),
  "threshold": z.number().int().describe("Threshold for the health probe")
    .nullish(),
});

const Dapr = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appProtocol": z.string().describe(
    "Tells Dapr which protocol your application is using. Valid options are http and grpc. Default is http",
  ).nullish(),
  "appPort": z.number().int().describe(
    "Tells Dapr which port your application is listening on",
  ).nullish(),
  "httpReadBufferSize": z.number().int().describe(
    "Dapr max size of http header read buffer in KB to handle when sending multi-KB headers. Default is 65KB.",
  ).nullish(),
  "httpMaxRequestSize": z.number().int().describe(
    "Increasing max size of request body http and grpc servers parameter in MB to handle uploading of big files. Default is 4 MB.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Sets the log level for the Dapr sidecar. Allowed values are debug, info, warn, error. Default is info.",
  ).nullish(),
  "enableApiLogging": z.boolean().describe(
    "Enables API logging for the Dapr sidecar",
  ).nullish(),
  "appHealth": DaprAppHealth.describe(
    "Dapr application health check configuration",
  ).nullish(),
  "maxConcurrency": z.number().int().describe(
    "Maximum number of concurrent requests, events handled by the Dapr sidecar",
  ).nullish(),
});

const LoggerSetting = z.looseObject({
  "logger": z.string().describe("Logger name.").nullish(),
  "level": z.string().describe("The specified logger's log level.").nullish(),
});

const RuntimeJavaJavaAgentLogging = z.looseObject({
  "loggerSettings": z.array(LoggerSetting).describe(
    "Settings of the logger for the java app.",
  ).nullish(),
});

const RuntimeJavaJavaAgent = z.looseObject({
  "enabled": z.boolean().describe(
    "Enable java agent injection for the java app.",
  ).nullish(),
  "logging": RuntimeJavaJavaAgentLogging.describe(
    "Capabilities on the java logging scenario.",
  ).nullish(),
});

const RuntimeJava = z.looseObject({
  "enableMetrics": z.boolean().describe(
    "Enable jmx core metrics for the java app",
  ).nullish(),
  "javaAgent": RuntimeJavaJavaAgent.describe(
    "Diagnostic capabilities achieved by java agent",
  ).nullish(),
});

const RuntimeDotnet = z.looseObject({
  "autoConfigureDataProtection": z.boolean().describe(
    "Auto configure the ASP.NET Core Data Protection feature",
  ).nullish(),
});

const Runtime = z.looseObject({
  "java": RuntimeJava.describe("Java app configuration").nullish(),
  "dotnet": RuntimeDotnet.describe(".NET app configuration").nullish(),
});

const Service = z.looseObject({
  "type": z.string().describe("Dev ContainerApp service type").nullish(),
});

const IdentitySettings = z.looseObject({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Container App during which the Managed Identity should be available.",
  ).nullish(),
});

const Configuration = z.looseObject({
  "secrets": z.array(Secret).describe(
    "Collection of secrets used by a Container app",
  ).nullish(),
  "activeRevisionsMode": z.string().describe(
    "ActiveRevisionsMode controls how active revisions are handled for the Container app:\n<list><item>Multiple: multiple revisions can be active.</item><item>Single: Only one revision can be active at a time. Revision weights can not be used in this mode. If no value if provided, this is the default.</item></list>",
  ).nullish(),
  "targetLabel": z.string().describe(
    "Required in labels revisions mode. Label to apply to newly created revision.",
  ).nullish(),
  "ingress": Ingress.describe("Ingress configurations.").nullish(),
  "registries": z.array(RegistryCredentials).describe(
    "Collection of private container registry credentials for containers used by the Container app",
  ).nullish(),
  "dapr": Dapr.describe("Dapr configuration for the Container App.").nullish(),
  "runtime": Runtime.describe(
    "App runtime configuration for the Container App.",
  ).nullish(),
  "maxInactiveRevisions": z.number().int().describe(
    "Optional. Max inactive revisions a Container App can have.",
  ).nullish(),
  "revisionTransitionThreshold": z.number().int().describe(
    "Optional. The percent of the total number of replicas that must be brought up before revision transition occurs. Defaults to 100 when none is given. Value must be greater than 0 and less than or equal to 100.",
  ).nullish(),
  "service": Service.describe("Container App to be a dev Container App Service")
    .nullish(),
  "identitySettings": z.array(IdentitySettings).describe(
    "Optional settings for Managed Identities that are assigned to the Container App. If a Managed Identity is not specified here, default settings will be used.",
  ).nullish(),
});

const EnvironmentVar = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the environment variable value.",
  ).nullish(),
});

const ContainerResources = z.looseObject({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
  "ephemeralStorage": z.string().describe('Ephemeral Storage, e.g. "1Gi"')
    .nullish(),
  "gpu": z.number().describe(
    "Required GPU in cores for GPU based app, e.g. 1.0",
  ).nullish(),
});

const VolumeMount = z.looseObject({
  "volumeName": z.string().describe("This must match the Name of a Volume.")
    .nullish(),
  "mountPath": z.string().describe(
    "Path within the container at which the volume should be mounted.Must not contain ':'.",
  ).nullish(),
  "subPath": z.string().describe(
    "Path within the volume from which the container's volume should be mounted. Defaults to \"\" (volume's root).",
  ).nullish(),
});

const InitContainer = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": ContainerResources.describe("Container resource requirements.")
    .nullish(),
  "volumeMounts": z.array(VolumeMount).describe("Container volume mounts.")
    .nullish(),
});

const ContainerAppProbeHttpGetHttpHeadersItem = z.looseObject({
  "name": z.string().describe("The header field name").nullish(),
  "value": z.string().describe("The header field value").nullish(),
});

const ContainerAppProbeHttpGet = z.looseObject({
  "host": z.string().describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ).nullish(),
  "httpHeaders": z.array(ContainerAppProbeHttpGetHttpHeadersItem).describe(
    "Custom headers to set in the request. HTTP allows repeated headers.",
  ).nullish(),
  "path": z.string().describe("Path to access on the HTTP server.").nullish(),
  "port": z.number().int().describe(
    "Name or number of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ).nullish(),
  "scheme": z.string().describe(
    "Scheme to use for connecting to the host. Defaults to HTTP.",
  ).nullish(),
});

const ContainerAppProbeTcpSocket = z.looseObject({
  "host": z.string().describe(
    "Optional: Host name to connect to, defaults to the pod IP.",
  ).nullish(),
  "port": z.number().int().describe(
    "Number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ).nullish(),
});

const ContainerAppProbe = z.looseObject({
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "httpGet": ContainerAppProbeHttpGet.describe(
    "HTTPGet specifies the http request to perform.",
  ).nullish(),
  "initialDelaySeconds": z.number().int().describe(
    "Number of seconds after the container has started before liveness probes are initiated. Minimum value is 1. Maximum value is 60.",
  ).nullish(),
  "periodSeconds": z.number().int().describe(
    "How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "Minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "tcpSocket": ContainerAppProbeTcpSocket.describe(
    "TCPSocket specifies an action involving a TCP port. TCP hooks not yet supported.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is an alpha field and requires enabling ProbeTerminationGracePeriod feature gate. Maximum value is 3600 seconds (1 hour)",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "type": z.string().describe("The type of probe.").nullish(),
});

const Container = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": ContainerResources.describe("Container resource requirements.")
    .nullish(),
  "volumeMounts": z.array(VolumeMount).describe("Container volume mounts.")
    .nullish(),
  "probes": z.array(ContainerAppProbe).describe(
    "List of probes for the container.",
  ).nullish(),
});

const ScaleRuleAuth = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRule = z.looseObject({
  "accountName": z.string().describe(
    "Storage account name. required if using managed identity to authenticate",
  ).nullish(),
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const CustomScaleRule = z.looseObject({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const HttpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const TcpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe tcp scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the tcp scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const ScaleRule = z.looseObject({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRule.describe("Azure Queue based scaling.").nullish(),
  "custom": CustomScaleRule.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRule.describe("HTTP requests based scaling.").nullish(),
  "tcp": TcpScaleRule.describe("Tcp requests based scaling.").nullish(),
});

const Scale = z.looseObject({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "cooldownPeriod": z.number().int().describe(
    "Optional. KEDA Cooldown Period in seconds. Defaults to 300 seconds if not set.",
  ).nullish(),
  "pollingInterval": z.number().int().describe(
    "Optional. KEDA Polling Interval in seconds. Defaults to 30 seconds if not set.",
  ).nullish(),
  "allowScalingRuleOverride": z.boolean().describe(
    "Optional. Whether custom scale rules can override the automatic scale rules. This property is only applicable to Function Apps.",
  ).nullish(),
  "rules": z.array(ScaleRule).describe("Scaling rules.").nullish(),
});

const SecretVolumeItem = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the secret value.",
  ).nullish(),
  "path": z.string().describe(
    "Path to project secret to. If no path is provided, path defaults to name of secret listed in secretRef.",
  ).nullish(),
});

const Volume = z.looseObject({
  "name": z.string().describe("Volume name.").nullish(),
  "storageType": z.string().describe(
    "Storage type for the volume. If not provided, use EmptyDir.",
  ).nullish(),
  "storageName": z.string().describe(
    "Name of storage resource. No need to provide for EmptyDir and Secret.",
  ).nullish(),
  "secrets": z.array(SecretVolumeItem).describe(
    "List of secrets to be added in volume. If no secrets are provided, all secrets in collection will be added to volume.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "Mount options used while mounting the Azure file share or NFS Azure file share. Must be a comma-separated string.",
  ).nullish(),
});

const ServiceBind = z.looseObject({
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
  "name": z.string().describe("Name of the service bind").nullish(),
  "clientType": z.string().describe(
    "Type of the client to be used to connect to the service",
  ).nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
    "Customized keys for customizing injected values to the app",
  ).nullish(),
});

const Template = z.looseObject({
  "revisionSuffix": z.string().describe(
    "User friendly suffix that is appended to the revision name",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the Container App Instance needs to terminate gracefully. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.",
  ).nullish(),
  "initContainers": z.array(InitContainer).describe(
    "List of specialized containers that run before app containers.",
  ).nullish(),
  "containers": z.array(Container).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "scale": Scale.describe("Scaling properties for the Container App.")
    .nullish(),
  "volumes": z.array(Volume).describe(
    "List of volume definitions for the Container App.",
  ).nullish(),
  "serviceBinds": z.array(ServiceBind).describe(
    "List of container app services bound to the app",
  ).nullish(),
});

const ContainerAppProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Container App.",
  ).nullish(),
  "runningStatus": z.string().describe("Running status of the Container App.")
    .nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment",
  ).nullish(),
  "managedEnvironmentId": z.string().describe(
    "Deprecated. Resource ID of the Container App's environment.",
  ).nullish(),
  "environmentId": z.string().describe("Resource ID of environment.").nullish(),
  "networking": ContainerAppNetworkingConfiguration.describe(
    "Networking configuration for the Container App.",
  ).nullish(),
  "workloadProfileName": z.string().describe(
    "Workload profile name to pin for container app execution.",
  ).nullish(),
  "patchingConfiguration": ContainerAppPropertiesPatchingConfiguration.describe(
    "Container App auto patch configuration.",
  ).nullish(),
  "latestRevisionName": z.string().describe(
    "Name of the latest revision of the Container App.",
  ).nullish(),
  "latestReadyRevisionName": z.string().describe(
    "Name of the latest ready revision of the Container App.",
  ).nullish(),
  "latestRevisionFqdn": z.string().describe(
    "Fully Qualified Domain Name of the latest revision of the Container App.",
  ).nullish(),
  "customDomainVerificationId": z.string().describe(
    "Id used to verify domain name ownership",
  ).nullish(),
  "configuration": Configuration.describe(
    "Non versioned Container App configuration properties.",
  ).nullish(),
  "template": Template.describe(
    "Container App versioned application definition.",
  ).nullish(),
  "outboundIpAddresses": z.array(z.string()).describe(
    "Outbound IP Addresses for container app.",
  ).nullish(),
  "eventStreamEndpoint": z.string().describe(
    "The endpoint of the eventstream of the container app.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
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

const ContainerApp = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Container App.").nullish(),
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
  "properties": ContainerAppProperties.describe(
    "ContainerApp resource specific properties",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The complex type of the extended location.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "managed identities for the Container App to interact with other Azure services without maintaining any secrets or credentials in code.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata to represent the container app kind, representing if a container app is workflowapp or functionapp.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ContainerAppPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "managedBy": z.string().nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ContainerAppPropertiesUpdate.nullish(),
  "extendedLocation": ExtendedLocationUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "managedBy": z.string().nullish(),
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
    "Name of the container-app (path parameter containerAppName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ContainerAppPropertiesInput.describe(
    "ContainerApp resource specific properties",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The complex type of the extended location.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "managed identities for the Container App to interact with other Azure services without maintaining any secrets or credentials in code.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata to represent the container app kind, representing if a container app is workflowapp or functionapp. Known values: workflowapp, functionapp. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/containerApps. Registered at `@swamp/azure/app/container-app`. */
export const model = {
  type: "@swamp/azure/app/container-app",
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
      description: "Microsoft.App/containerApps as last read from Azure",
      schema: ContainerApp,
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
      description: "A container-app found by list, named from its ARM ID",
      schema: ContainerApp,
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
        "Create the container-app, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a Container App using JSON Merge Patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listCustomHostNameAnalysis": {
      description: "Analyzes a custom hostname for a Container App",
      arguments: z.object({
        "customHostname": z.string().describe("Custom hostname.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCustomHostNameAnalysis"],
          "listCustomHostNameAnalysis",
          args,
          false,
        ),
    },
    "listSecrets": {
      description: "List secrets for a container app",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "getAuthToken": {
      description: "Get auth token for a container app",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAuthToken"],
          "getAuthToken",
          args,
          false,
          "secretResult",
        ),
    },
    "start": {
      description: "Start a container app",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["start"],
          "start",
          args,
          true,
          "secretResult",
        ),
    },
    "stop": {
      description: "Stop a container app",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stop"],
          "stop",
          args,
          true,
          "secretResult",
        ),
    },
    "listByContainerApp": {
      description:
        "Get the Container App AuthConfigs in a given resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByContainerApp"],
          "listByContainerApp",
          args,
          false,
        ),
    },
    "listRevisions": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRevisions"],
          "listRevisions",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
