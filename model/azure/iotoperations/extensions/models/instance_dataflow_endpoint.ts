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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-dataflow-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/dataflowEndpoints.
 *
 * Instance dataflowEndpoint resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowEndpoints/{dataflowEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowEndpoints/{dataflowEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowEndpoints/{dataflowEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/dataflowEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowEndpoints/{dataflowEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "dataflowEndpointName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.endpointType",
        "2024-11-01",
        null,
      ],
      [
        "properties.hostType",
        "2025-10-01",
        null,
      ],
      [
        "properties.dataExplorerSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.systemAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.systemAssignedManagedIdentitySettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.userAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.userAssignedManagedIdentitySettings.clientId",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.userAssignedManagedIdentitySettings.scope",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.authentication.userAssignedManagedIdentitySettings.tenantId",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.database",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.batching",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.batching.latencySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataExplorerSettings.batching.maxMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.accessTokenSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.accessTokenSettings.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.systemAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.systemAssignedManagedIdentitySettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.userAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.userAssignedManagedIdentitySettings.clientId",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.userAssignedManagedIdentitySettings.scope",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.authentication.userAssignedManagedIdentitySettings.tenantId",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.batching",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.batching.latencySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataLakeStorageSettings.batching.maxMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.systemAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.systemAssignedManagedIdentitySettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.userAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.userAssignedManagedIdentitySettings.clientId",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.userAssignedManagedIdentitySettings.scope",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.authentication.userAssignedManagedIdentitySettings.tenantId",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.names",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.names.lakehouseName",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.names.workspaceName",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.oneLakePathType",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.batching",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.batching.latencySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.fabricOneLakeSettings.batching.maxMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.systemAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.systemAssignedManagedIdentitySettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.userAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.userAssignedManagedIdentitySettings.clientId",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.userAssignedManagedIdentitySettings.scope",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.userAssignedManagedIdentitySettings.tenantId",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.saslSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.saslSettings.saslType",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.saslSettings.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.x509CertificateSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.authentication.x509CertificateSettings.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.consumerGroupId",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.batching",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.batching.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.batching.latencyMs",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.batching.maxBytes",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.batching.maxMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.copyMqttProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.compression",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.kafkaAcks",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.partitionStrategy",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.tls",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.tls.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.tls.trustedCaCertificateConfigMapRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.kafkaSettings.cloudEventAttributes",
        "2024-11-01",
        null,
      ],
      [
        "properties.localStorageSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.localStorageSettings.persistentVolumeClaimRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.systemAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.systemAssignedManagedIdentitySettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.userAssignedManagedIdentitySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.userAssignedManagedIdentitySettings.clientId",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.userAssignedManagedIdentitySettings.scope",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.userAssignedManagedIdentitySettings.tenantId",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.serviceAccountTokenSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.serviceAccountTokenSettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.x509CertificateSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.authentication.x509CertificateSettings.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.clientIdPrefix",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.protocol",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.keepAliveSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.retain",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.maxInflightMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.qos",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.sessionExpirySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.tls",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.tls.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.tls.trustedCaCertificateConfigMapRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttSettings.cloudEventAttributes",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings",
        "2025-10-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.batching",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.batching.latencySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.batching.maxMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.tls",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.tls.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.tls.trustedCaCertificateConfigMapRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.openTelemetrySettings.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput = z
  .object({
    "audience": z.string().describe(
      "Audience of the service to authenticate against. Optional; defaults to the audience for Service host configuration.",
    ).nullish(),
  });

const DataflowEndpointAuthenticationUserAssignedManagedIdentityInput = z.object(
  {
    "clientId": z.string().describe(
      "Client ID for the user-assigned managed identity.",
    ),
    "scope": z.string().describe(
      "Resource identifier (application ID URI) of the resource, affixed with the .default suffix.",
    ).nullish(),
    "tenantId": z.string().describe("Tenant ID."),
  },
);

const DataflowEndpointDataExplorerAuthenticationInput = z.object({
  "method": z.string().describe(
    "Mode of Authentication. Known values: SystemAssignedManagedIdentity, UserAssignedManagedIdentity.",
  ),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityInput.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const BatchingConfigurationInput = z.object({
  "latencySeconds": z.number().int().describe("Batching latency in seconds.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "Maximum number of messages in a batch.",
  ).nullish(),
});

const DataflowEndpointDataExplorerInput = z.object({
  "authentication": DataflowEndpointDataExplorerAuthenticationInput.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ),
  "database": z.string().describe("Database name."),
  "host": z.string().describe(
    "Host of the Azure Data Explorer in the form of <cluster>.<region>.kusto.windows.net (Azure Public) or <cluster>.<region>.kusto.usgovcloudapi.net (Azure US Government). This will be validated by the regex `.*\\.*\\.kusto\\.(windows\\.net|usgovcloudapi\\.net)`.",
  ),
  "batching": BatchingConfigurationInput.describe(
    "Azure Data Explorer endpoint batching configuration.",
  ).nullish(),
});

const DataflowEndpointAuthenticationAccessTokenInput = z.object({
  "secretRef": z.string().describe("Token secret name."),
});

const DataflowEndpointDataLakeStorageAuthenticationInput = z.object({
  "method": z.union([z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ),
  "accessTokenSettings": DataflowEndpointAuthenticationAccessTokenInput
    .describe("SAS token authentication.").nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityInput.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const DataflowEndpointDataLakeStorageInput = z.object({
  "authentication": DataflowEndpointDataLakeStorageAuthenticationInput.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ),
  "host": z.string().describe(
    "Host of the Azure Data Lake in the form of <account>.blob.core.windows.net (Azure Public) or <account>.blob.core.usgovcloudapi.net (Azure US Government). This will be validated by the regex `.*\\.blob\\.core\\.(windows\\.net|usgovcloudapi\\.net)`.",
  ),
  "batching": BatchingConfigurationInput.describe(
    "Azure Data Lake endpoint batching configuration.",
  ).nullish(),
});

const DataflowEndpointFabricOneLakeAuthenticationInput = z.object({
  "method": z.string().describe(
    "Mode of Authentication. Known values: SystemAssignedManagedIdentity, UserAssignedManagedIdentity.",
  ),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityInput.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const DataflowEndpointFabricOneLakeNamesInput = z.object({
  "lakehouseName": z.string().describe("Lakehouse name."),
  "workspaceName": z.string().describe("Workspace name."),
});

const DataflowEndpointFabricOneLakeInput = z.object({
  "authentication": DataflowEndpointFabricOneLakeAuthenticationInput.describe(
    "Authentication configuration. NOTE - only one authentication property is allowed per entry.",
  ),
  "names": DataflowEndpointFabricOneLakeNamesInput.describe(
    "Names of the workspace and lakehouse.",
  ),
  "oneLakePathType": z.string().describe(
    "Type of location of the data in the workspace. Can be either tables or files. Known values: Files, Tables.",
  ),
  "host": z.string().describe(
    "Host of the Microsoft Fabric in the form of https://<host>.fabric.microsoft.com (Azure Public) or https://<host>.fabric.microsoft.us (Azure US Government). This will be validated by the regex `.*\\.fabric\\.microsoft\\.(com|us)`.",
  ),
  "batching": BatchingConfigurationInput.describe("Batching configuration.")
    .nullish(),
});

const DataflowEndpointAuthenticationSaslInput = z.object({
  "saslType": z.string().describe(
    "Type of SASL authentication. Can be PLAIN, SCRAM-SHA-256, or SCRAM-SHA-512. Known values: Plain, ScramSha256, ScramSha512.",
  ),
  "secretRef": z.string().describe("Token secret name."),
});

const DataflowEndpointAuthenticationX509Input = z.object({
  "secretRef": z.string().describe(
    "Secret reference of the X.509 certificate.",
  ),
});

const DataflowEndpointKafkaAuthenticationInput = z.object({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityInput.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
  "saslSettings": DataflowEndpointAuthenticationSaslInput.describe(
    "SASL authentication.",
  ).nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509Input.describe(
    "X.509 certificate authentication.",
  ).nullish(),
});

const DataflowEndpointKafkaBatchingInput = z.object({
  "mode": z.string().describe(
    "Mode for batching. Known values: Enabled, Disabled.",
  ).nullish(),
  "latencyMs": z.number().int().describe("Batching latency in milliseconds.")
    .nullish(),
  "maxBytes": z.number().int().describe("Maximum number of bytes in a batch.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "Maximum number of messages in a batch.",
  ).nullish(),
});

const TlsPropertiesInput = z.object({
  "mode": z.string().describe("Mode for TLS. Known values: Enabled, Disabled.")
    .nullish(),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "Trusted CA certificate config map.",
  ).nullish(),
});

const DataflowEndpointKafkaInput = z.object({
  "authentication": DataflowEndpointKafkaAuthenticationInput.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ),
  "consumerGroupId": z.string().describe("Consumer group ID.").nullish(),
  "host": z.string().describe("Kafka endpoint host."),
  "batching": DataflowEndpointKafkaBatchingInput.describe(
    "Batching configuration.",
  ).nullish(),
  "copyMqttProperties": z.string().describe(
    "Copy Broker properties. No effect if the endpoint is used as a source or if the dataflow doesn't have an Broker source. Known values: Enabled, Disabled.",
  ).nullish(),
  "compression": z.string().describe(
    "Compression. Can be none, gzip, lz4, or snappy. No effect if the endpoint is used as a source. Known values: None, Gzip, Snappy, Lz4.",
  ).nullish(),
  "kafkaAcks": z.string().describe(
    "Kafka acks. Can be all, one, or zero. No effect if the endpoint is used as a source. Known values: Zero, One, All.",
  ).nullish(),
  "partitionStrategy": z.string().describe(
    "Partition handling strategy. Can be default or static. No effect if the endpoint is used as a source. Known values: Default, Static, Topic, Property.",
  ).nullish(),
  "tls": TlsPropertiesInput.describe("TLS configuration.").nullish(),
  "cloudEventAttributes": z.string().describe(
    "Cloud event mapping config. Known values: Propagate, CreateOrRemap.",
  ).nullish(),
});

const DataflowEndpointLocalStorageInput = z.object({
  "persistentVolumeClaimRef": z.string().describe(
    "Persistent volume claim name.",
  ),
});

const DataflowEndpointAuthenticationServiceAccountTokenInput = z.object({
  "audience": z.string().describe(
    "Audience of the service account. Optional, defaults to the broker internal service account audience.",
  ),
});

const DataflowEndpointMqttAuthenticationInput = z.object({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityInput.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityInput.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
  "serviceAccountTokenSettings":
    DataflowEndpointAuthenticationServiceAccountTokenInput.describe(
      "Kubernetes service account token authentication. Default audience if not set is aio-internal",
    ).nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509Input.describe(
    "X.509 certificate authentication.",
  ).nullish(),
});

const DataflowEndpointMqttInput = z.object({
  "authentication": DataflowEndpointMqttAuthenticationInput.describe(
    "authentication properties. DEFAULT: kubernetes.audience=aio-internal. NOTE - Enum field only property is allowed",
  ),
  "clientIdPrefix": z.string().describe(
    "Client ID prefix. Client ID generated by the dataflow is <prefix>-TBD. Optional; no prefix if omitted.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Broker in the form of <hostname>:<port>. Optional; connects to Broker if omitted.",
  ).nullish(),
  "protocol": z.string().describe(
    "Enable or disable websockets. Known values: Mqtt, WebSockets.",
  ).nullish(),
  "keepAliveSeconds": z.number().int().describe(
    "Broker KeepAlive for connection in seconds.",
  ).nullish(),
  "retain": z.string().describe(
    "Whether or not to keep the retain setting. Known values: Keep, Never.",
  ).nullish(),
  "maxInflightMessages": z.number().int().describe(
    "The max number of messages to keep in flight. For subscribe, this is the receive maximum. For publish, this is the maximum number of messages to send before waiting for an ack.",
  ).nullish(),
  "qos": z.number().int().describe("Qos for Broker connection.").nullish(),
  "sessionExpirySeconds": z.number().int().describe(
    "Session expiry in seconds.",
  ).nullish(),
  "tls": TlsPropertiesInput.describe("TLS configuration.").nullish(),
  "cloudEventAttributes": z.string().describe(
    "Cloud event mapping config. Known values: Propagate, CreateOrRemap.",
  ).nullish(),
});

const DataflowOpenTelemetryAuthenticationInput = z.looseObject({
  "method": z.string().describe(
    "The authentication method. Known values: ServiceAccountToken, X509Certificate, Anonymous.",
  ),
});

const DataflowEndpointOpenTelemetryInput = z.object({
  "host": z.string().describe(
    "Host of the OpenTelemetry in the form of <host>:<port>.",
  ),
  "batching": BatchingConfigurationInput.describe("Batching configuration.")
    .nullish(),
  "tls": TlsPropertiesInput.describe("TLS configuration.").nullish(),
  "authentication": DataflowOpenTelemetryAuthenticationInput.describe(
    "Authentication properties for OpenTelemetry endpoints",
  ),
});

const DataflowEndpointPropertiesInput = z.object({
  "endpointType": z.string().describe(
    "Endpoint Type. Known values: DataExplorer, DataLakeStorage, FabricOneLake, Kafka, LocalStorage, Mqtt, OpenTelemetry.",
  ),
  "hostType": z.string().describe(
    "The type of the Kafka host. E.g FabricRT, EventGrid. Known values: FabricRT, EventGrid, LocalBroker, Eventhub, CustomMqtt, CustomKafka.",
  ).nullish(),
  "dataExplorerSettings": DataflowEndpointDataExplorerInput.describe(
    "Azure Data Explorer endpoint.",
  ).nullish(),
  "dataLakeStorageSettings": DataflowEndpointDataLakeStorageInput.describe(
    "Azure Data Lake endpoint.",
  ).nullish(),
  "fabricOneLakeSettings": DataflowEndpointFabricOneLakeInput.describe(
    "Microsoft Fabric endpoint.",
  ).nullish(),
  "kafkaSettings": DataflowEndpointKafkaInput.describe("Kafka endpoint.")
    .nullish(),
  "localStorageSettings": DataflowEndpointLocalStorageInput.describe(
    "Local persistent volume endpoint.",
  ).nullish(),
  "mqttSettings": DataflowEndpointMqttInput.describe("Broker endpoint.")
    .nullish(),
  "openTelemetrySettings": DataflowEndpointOpenTelemetryInput.describe(
    "OpenTelemetry endpoint.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate:
  z.ZodType = z.object({
    "audience": z.string().nullish(),
  });

const DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate:
  z.ZodType = z.object({
    "clientId": z.string().nullish(),
    "scope": z.string().nullish(),
    "tenantId": z.string().nullish(),
  });

const DataflowEndpointDataExplorerAuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate.nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate.nullish(),
});

const BatchingConfigurationCreate: z.ZodType = z.object({
  "latencySeconds": z.number().int().nullish(),
  "maxMessages": z.number().int().nullish(),
});

const DataflowEndpointDataExplorerCreate: z.ZodType = z.object({
  "authentication": DataflowEndpointDataExplorerAuthenticationCreate.nullish(),
  "database": z.string().nullish(),
  "host": z.string().nullish(),
  "batching": BatchingConfigurationCreate.nullish(),
});

const DataflowEndpointAuthenticationAccessTokenCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const DataflowEndpointDataLakeStorageAuthenticationCreate: z.ZodType = z.object(
  {
    "method": z.union([z.string(), z.string()]).nullish(),
    "accessTokenSettings": DataflowEndpointAuthenticationAccessTokenCreate
      .nullish(),
    "systemAssignedManagedIdentitySettings":
      DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate
        .nullish(),
    "userAssignedManagedIdentitySettings":
      DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate.nullish(),
  },
);

const DataflowEndpointDataLakeStorageCreate: z.ZodType = z.object({
  "authentication": DataflowEndpointDataLakeStorageAuthenticationCreate
    .nullish(),
  "host": z.string().nullish(),
  "batching": BatchingConfigurationCreate.nullish(),
});

const DataflowEndpointFabricOneLakeAuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate.nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate.nullish(),
});

const DataflowEndpointFabricOneLakeNamesCreate: z.ZodType = z.object({
  "lakehouseName": z.string().nullish(),
  "workspaceName": z.string().nullish(),
});

const DataflowEndpointFabricOneLakeCreate: z.ZodType = z.object({
  "authentication": DataflowEndpointFabricOneLakeAuthenticationCreate.nullish(),
  "names": DataflowEndpointFabricOneLakeNamesCreate.nullish(),
  "oneLakePathType": z.string().nullish(),
  "host": z.string().nullish(),
  "batching": BatchingConfigurationCreate.nullish(),
});

const DataflowEndpointAuthenticationSaslCreate: z.ZodType = z.object({
  "saslType": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const DataflowEndpointAuthenticationX509Create: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const DataflowEndpointKafkaAuthenticationCreate: z.ZodType = z.object({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate.nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate.nullish(),
  "saslSettings": DataflowEndpointAuthenticationSaslCreate.nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509Create.nullish(),
});

const DataflowEndpointKafkaBatchingCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "latencyMs": z.number().int().nullish(),
  "maxBytes": z.number().int().nullish(),
  "maxMessages": z.number().int().nullish(),
});

const TlsPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "trustedCaCertificateConfigMapRef": z.string().nullish(),
});

const DataflowEndpointKafkaCreate: z.ZodType = z.object({
  "authentication": DataflowEndpointKafkaAuthenticationCreate.nullish(),
  "consumerGroupId": z.string().nullish(),
  "host": z.string().nullish(),
  "batching": DataflowEndpointKafkaBatchingCreate.nullish(),
  "copyMqttProperties": z.string().nullish(),
  "compression": z.string().nullish(),
  "kafkaAcks": z.string().nullish(),
  "partitionStrategy": z.string().nullish(),
  "tls": TlsPropertiesCreate.nullish(),
  "cloudEventAttributes": z.string().nullish(),
});

const DataflowEndpointLocalStorageCreate: z.ZodType = z.object({
  "persistentVolumeClaimRef": z.string().nullish(),
});

const DataflowEndpointAuthenticationServiceAccountTokenCreate: z.ZodType = z
  .object({
    "audience": z.string().nullish(),
  });

const DataflowEndpointMqttAuthenticationCreate: z.ZodType = z.object({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentityCreate.nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentityCreate.nullish(),
  "serviceAccountTokenSettings":
    DataflowEndpointAuthenticationServiceAccountTokenCreate.nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509Create.nullish(),
});

const DataflowEndpointMqttCreate: z.ZodType = z.object({
  "authentication": DataflowEndpointMqttAuthenticationCreate.nullish(),
  "clientIdPrefix": z.string().nullish(),
  "host": z.string().nullish(),
  "protocol": z.string().nullish(),
  "keepAliveSeconds": z.number().int().nullish(),
  "retain": z.string().nullish(),
  "maxInflightMessages": z.number().int().nullish(),
  "qos": z.number().int().nullish(),
  "sessionExpirySeconds": z.number().int().nullish(),
  "tls": TlsPropertiesCreate.nullish(),
  "cloudEventAttributes": z.string().nullish(),
});

const DataflowOpenTelemetryServiceAccountAuthenticationCreate: z.ZodType = z
  .object({
    "method": z.literal("ServiceAccountToken"),
    "serviceAccountTokenSettings":
      DataflowEndpointAuthenticationServiceAccountTokenCreate.nullish(),
  });

const DataflowOpenTelemetryX509CertificateAuthenticationCreate: z.ZodType = z
  .object({
    "method": z.literal("X509Certificate"),
    "x509CertificateSettings": DataflowEndpointAuthenticationX509Create
      .nullish(),
  });

const DataflowOpenTelemetryAnonymousAuthenticationCreate: z.ZodType = z.object({
  "method": z.literal("Anonymous"),
  "anonymousSettings": z.unknown().nullish(),
});

const DataflowOpenTelemetryAuthenticationCreate: z.ZodType = z.union([
  DataflowOpenTelemetryServiceAccountAuthenticationCreate,
  DataflowOpenTelemetryX509CertificateAuthenticationCreate,
  DataflowOpenTelemetryAnonymousAuthenticationCreate,
  z.object({
    "method": z.string().nullish(),
  }),
]);

const DataflowEndpointOpenTelemetryCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "batching": BatchingConfigurationCreate.nullish(),
  "tls": TlsPropertiesCreate.nullish(),
  "authentication": DataflowOpenTelemetryAuthenticationCreate.nullish(),
});

const DataflowEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "hostType": z.string().nullish(),
  "dataExplorerSettings": DataflowEndpointDataExplorerCreate.nullish(),
  "dataLakeStorageSettings": DataflowEndpointDataLakeStorageCreate.nullish(),
  "fabricOneLakeSettings": DataflowEndpointFabricOneLakeCreate.nullish(),
  "kafkaSettings": DataflowEndpointKafkaCreate.nullish(),
  "localStorageSettings": DataflowEndpointLocalStorageCreate.nullish(),
  "mqttSettings": DataflowEndpointMqttCreate.nullish(),
  "openTelemetrySettings": DataflowEndpointOpenTelemetryCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const DataflowEndpointAuthenticationSystemAssignedManagedIdentity = z
  .looseObject({
    "audience": z.string().describe(
      "Audience of the service to authenticate against. Optional; defaults to the audience for Service host configuration.",
    ).nullish(),
  });

const DataflowEndpointAuthenticationUserAssignedManagedIdentity = z.looseObject(
  {
    "clientId": z.string().describe(
      "Client ID for the user-assigned managed identity.",
    ).nullish(),
    "scope": z.string().describe(
      "Resource identifier (application ID URI) of the resource, affixed with the .default suffix.",
    ).nullish(),
    "tenantId": z.string().describe("Tenant ID.").nullish(),
  },
);

const DataflowEndpointDataExplorerAuthentication = z.looseObject({
  "method": z.string().describe("Mode of Authentication.").nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentity.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentity.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const BatchingConfiguration = z.looseObject({
  "latencySeconds": z.number().int().describe("Batching latency in seconds.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "Maximum number of messages in a batch.",
  ).nullish(),
});

const DataflowEndpointDataExplorer = z.looseObject({
  "authentication": DataflowEndpointDataExplorerAuthentication.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ).nullish(),
  "database": z.string().describe("Database name.").nullish(),
  "host": z.string().describe(
    "Host of the Azure Data Explorer in the form of <cluster>.<region>.kusto.windows.net (Azure Public) or <cluster>.<region>.kusto.usgovcloudapi.net (Azure US Government). This will be validated by the regex `.*\\.*\\.kusto\\.(windows\\.net|usgovcloudapi\\.net)`.",
  ).nullish(),
  "batching": BatchingConfiguration.describe(
    "Azure Data Explorer endpoint batching configuration.",
  ).nullish(),
});

const DataflowEndpointAuthenticationAccessToken = z.looseObject({
  "secretRef": z.string().describe("Token secret name.").nullish(),
});

const DataflowEndpointDataLakeStorageAuthentication = z.looseObject({
  "method": z.union([z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ).nullish(),
  "accessTokenSettings": DataflowEndpointAuthenticationAccessToken.describe(
    "SAS token authentication.",
  ).nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentity.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentity.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const DataflowEndpointDataLakeStorage = z.looseObject({
  "authentication": DataflowEndpointDataLakeStorageAuthentication.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Azure Data Lake in the form of <account>.blob.core.windows.net (Azure Public) or <account>.blob.core.usgovcloudapi.net (Azure US Government). This will be validated by the regex `.*\\.blob\\.core\\.(windows\\.net|usgovcloudapi\\.net)`.",
  ).nullish(),
  "batching": BatchingConfiguration.describe(
    "Azure Data Lake endpoint batching configuration.",
  ).nullish(),
});

const DataflowEndpointFabricOneLakeAuthentication = z.looseObject({
  "method": z.string().describe("Mode of Authentication.").nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentity.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentity.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
});

const DataflowEndpointFabricOneLakeNames = z.looseObject({
  "lakehouseName": z.string().describe("Lakehouse name.").nullish(),
  "workspaceName": z.string().describe("Workspace name.").nullish(),
});

const DataflowEndpointFabricOneLake = z.looseObject({
  "authentication": DataflowEndpointFabricOneLakeAuthentication.describe(
    "Authentication configuration. NOTE - only one authentication property is allowed per entry.",
  ).nullish(),
  "names": DataflowEndpointFabricOneLakeNames.describe(
    "Names of the workspace and lakehouse.",
  ).nullish(),
  "oneLakePathType": z.string().describe(
    "Type of location of the data in the workspace. Can be either tables or files.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Microsoft Fabric in the form of https://<host>.fabric.microsoft.com (Azure Public) or https://<host>.fabric.microsoft.us (Azure US Government). This will be validated by the regex `.*\\.fabric\\.microsoft\\.(com|us)`.",
  ).nullish(),
  "batching": BatchingConfiguration.describe("Batching configuration.")
    .nullish(),
});

const DataflowEndpointAuthenticationSasl = z.looseObject({
  "saslType": z.string().describe(
    "Type of SASL authentication. Can be PLAIN, SCRAM-SHA-256, or SCRAM-SHA-512.",
  ).nullish(),
  "secretRef": z.string().describe("Token secret name.").nullish(),
});

const DataflowEndpointAuthenticationX509 = z.looseObject({
  "secretRef": z.string().describe("Secret reference of the X.509 certificate.")
    .nullish(),
});

const DataflowEndpointKafkaAuthentication = z.looseObject({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ).nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentity.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentity.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
  "saslSettings": DataflowEndpointAuthenticationSasl.describe(
    "SASL authentication.",
  ).nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509.describe(
    "X.509 certificate authentication.",
  ).nullish(),
});

const DataflowEndpointKafkaBatching = z.looseObject({
  "mode": z.string().describe("Mode for batching.").nullish(),
  "latencyMs": z.number().int().describe("Batching latency in milliseconds.")
    .nullish(),
  "maxBytes": z.number().int().describe("Maximum number of bytes in a batch.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "Maximum number of messages in a batch.",
  ).nullish(),
});

const TlsProperties = z.looseObject({
  "mode": z.string().describe("Mode for TLS.").nullish(),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "Trusted CA certificate config map.",
  ).nullish(),
});

const DataflowEndpointKafka = z.looseObject({
  "authentication": DataflowEndpointKafkaAuthentication.describe(
    "Authentication configuration. NOTE - only authentication property is allowed per entry.",
  ).nullish(),
  "consumerGroupId": z.string().describe("Consumer group ID.").nullish(),
  "host": z.string().describe("Kafka endpoint host.").nullish(),
  "batching": DataflowEndpointKafkaBatching.describe("Batching configuration.")
    .nullish(),
  "copyMqttProperties": z.string().describe(
    "Copy Broker properties. No effect if the endpoint is used as a source or if the dataflow doesn't have an Broker source.",
  ).nullish(),
  "compression": z.string().describe(
    "Compression. Can be none, gzip, lz4, or snappy. No effect if the endpoint is used as a source.",
  ).nullish(),
  "kafkaAcks": z.string().describe(
    "Kafka acks. Can be all, one, or zero. No effect if the endpoint is used as a source.",
  ).nullish(),
  "partitionStrategy": z.string().describe(
    "Partition handling strategy. Can be default or static. No effect if the endpoint is used as a source.",
  ).nullish(),
  "tls": TlsProperties.describe("TLS configuration.").nullish(),
  "cloudEventAttributes": z.string().describe("Cloud event mapping config.")
    .nullish(),
});

const DataflowEndpointLocalStorage = z.looseObject({
  "persistentVolumeClaimRef": z.string().describe(
    "Persistent volume claim name.",
  ).nullish(),
});

const DataflowEndpointAuthenticationServiceAccountToken = z.looseObject({
  "audience": z.string().describe(
    "Audience of the service account. Optional, defaults to the broker internal service account audience.",
  ).nullish(),
});

const DataflowEndpointMqttAuthentication = z.looseObject({
  "method": z.union([z.string(), z.string(), z.string(), z.string()]).describe(
    "Mode of Authentication.",
  ).nullish(),
  "systemAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationSystemAssignedManagedIdentity.describe(
      "System-assigned managed identity authentication.",
    ).nullish(),
  "userAssignedManagedIdentitySettings":
    DataflowEndpointAuthenticationUserAssignedManagedIdentity.describe(
      "User-assigned managed identity authentication.",
    ).nullish(),
  "serviceAccountTokenSettings":
    DataflowEndpointAuthenticationServiceAccountToken.describe(
      "Kubernetes service account token authentication. Default audience if not set is aio-internal",
    ).nullish(),
  "x509CertificateSettings": DataflowEndpointAuthenticationX509.describe(
    "X.509 certificate authentication.",
  ).nullish(),
});

const DataflowEndpointMqtt = z.looseObject({
  "authentication": DataflowEndpointMqttAuthentication.describe(
    "authentication properties. DEFAULT: kubernetes.audience=aio-internal. NOTE - Enum field only property is allowed",
  ).nullish(),
  "clientIdPrefix": z.string().describe(
    "Client ID prefix. Client ID generated by the dataflow is <prefix>-TBD. Optional; no prefix if omitted.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Broker in the form of <hostname>:<port>. Optional; connects to Broker if omitted.",
  ).nullish(),
  "protocol": z.string().describe("Enable or disable websockets.").nullish(),
  "keepAliveSeconds": z.number().int().describe(
    "Broker KeepAlive for connection in seconds.",
  ).nullish(),
  "retain": z.string().describe("Whether or not to keep the retain setting.")
    .nullish(),
  "maxInflightMessages": z.number().int().describe(
    "The max number of messages to keep in flight. For subscribe, this is the receive maximum. For publish, this is the maximum number of messages to send before waiting for an ack.",
  ).nullish(),
  "qos": z.number().int().describe("Qos for Broker connection.").nullish(),
  "sessionExpirySeconds": z.number().int().describe(
    "Session expiry in seconds.",
  ).nullish(),
  "tls": TlsProperties.describe("TLS configuration.").nullish(),
  "cloudEventAttributes": z.string().describe("Cloud event mapping config.")
    .nullish(),
});

const DataflowOpenTelemetryAuthentication = z.looseObject({
  "method": z.string().describe("The authentication method.").nullish(),
});

const DataflowEndpointOpenTelemetry = z.looseObject({
  "host": z.string().describe(
    "Host of the OpenTelemetry in the form of <host>:<port>.",
  ).nullish(),
  "batching": BatchingConfiguration.describe("Batching configuration.")
    .nullish(),
  "tls": TlsProperties.describe("TLS configuration.").nullish(),
  "authentication": DataflowOpenTelemetryAuthentication.describe(
    "Authentication properties for OpenTelemetry endpoints",
  ).nullish(),
});

const DataflowEndpointProperties = z.looseObject({
  "endpointType": z.string().describe("Endpoint Type.").nullish(),
  "hostType": z.string().describe(
    "The type of the Kafka host. E.g FabricRT, EventGrid.",
  ).nullish(),
  "dataExplorerSettings": DataflowEndpointDataExplorer.describe(
    "Azure Data Explorer endpoint.",
  ).nullish(),
  "dataLakeStorageSettings": DataflowEndpointDataLakeStorage.describe(
    "Azure Data Lake endpoint.",
  ).nullish(),
  "fabricOneLakeSettings": DataflowEndpointFabricOneLake.describe(
    "Microsoft Fabric endpoint.",
  ).nullish(),
  "kafkaSettings": DataflowEndpointKafka.describe("Kafka endpoint.").nullish(),
  "localStorageSettings": DataflowEndpointLocalStorage.describe(
    "Local persistent volume endpoint.",
  ).nullish(),
  "mqttSettings": DataflowEndpointMqtt.describe("Broker endpoint.").nullish(),
  "openTelemetrySettings": DataflowEndpointOpenTelemetry.describe(
    "OpenTelemetry endpoint.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DataflowEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Instance dataflowEndpoint resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataflowEndpointProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataflowEndpointPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the instance-dataflow-endpoint (path parameter dataflowEndpointName).",
  ).optional(),
  "properties": DataflowEndpointPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/dataflowEndpoints. Registered at `@swamp/azure/iotoperations/instance-dataflow-endpoint`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-dataflow-endpoint",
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
        "Microsoft.IoTOperations/instances/dataflowEndpoints as last read from Azure",
      schema: DataflowEndpointResource,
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
        "A instance-dataflow-endpoint found by list, named from its ARM ID",
      schema: DataflowEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-dataflow-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataflowEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-dataflow-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DataflowEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-dataflow-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
  },
};
