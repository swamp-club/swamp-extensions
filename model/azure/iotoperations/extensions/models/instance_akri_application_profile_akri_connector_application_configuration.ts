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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-akri-application-profile-akri-connector-application-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/akriApplicationProfiles/akriConnectorApplicationConfigurations.
 *
 * AioConnectorApplicationConfiguration resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "list:listByAioApplicationProfileResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType":
      "instances/akriApplicationProfiles/akriConnectorApplicationConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriApplicationProfiles/{aioApplicationProfileName}/akriConnectorApplicationConfigurations/{aioConnectorApplicationConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "aioApplicationProfileName": "aioApplicationProfileName",
      "aioConnectorApplicationConfigurationName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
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
        "properties.configuration",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.logs",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.logs.level",
        "2024-11-01",
        null,
      ],
      [
        "properties.services",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].serviceType",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].ports",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].ports[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].ports[].port",
        "2024-11-01",
        null,
      ],
      [
        "properties.services[].ports[].protocol",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioIntegration",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioIntegration.mqttBroker",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioIntegration.mqttBroker.accessMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioIntegration.stateStore",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioIntegration.stateStore.accessMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.runtimeConfiguration",
        "2024-11-01",
        null,
      ],
      [
        "properties.runtimeConfiguration.runtimeConfigurationType",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.allocation",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.allocation.policy",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.deviceInboundEndpointTypes",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.deviceInboundEndpointTypes[].displayName",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.deviceInboundEndpointTypes[].endpointType",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceConfiguration.deviceInboundEndpointTypes[].version",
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

const AkriConnectorsDiagnosticsLogsInput = z.object({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const AioApplicationConfigurationDiagnosticsInput = z.object({
  "logs": AkriConnectorsDiagnosticsLogsInput.describe(
    "The log settings for the application.",
  ),
});

const AioApplicationExposedServicePortInput = z.object({
  "name": z.string().describe(
    "The name of the service port. Must be unique within the service.",
  ),
  "port": z.number().int().describe("The port exposed by the service."),
  "protocol": z.string().describe(
    "The protocol spoken on the port. Known values: Http, Https, Grpc, Mrpc.",
  ).nullish(),
});

const AioApplicationExposedServiceInput = z.object({
  "name": z.string().describe(
    "The name of the service. Must be unique within the application.",
  ),
  "serviceType": z.string().describe(
    "Kubernetes Service type of this service. Known values: ClusterIp, LoadBalancer, NodePort.",
  ).nullish(),
  "ports": z.array(AioApplicationExposedServicePortInput).describe(
    "The ports exposed by the service.",
  ),
});

const AioApplicationMqttBrokerAccessInput = z.looseObject({
  "accessMode": z.string().describe(
    "The level of access granted to customer-defined MQTT topics. Known values: NotAllowed, All, Specific.",
  ),
});

const AioApplicationStateStoreAccessInput = z.looseObject({
  "accessMode": z.string().describe(
    "The level of access granted to customer-defined State Store keys. Known values: NotAllowed, All, Specific.",
  ),
});

const AioApplicationIntegrationInput = z.object({
  "mqttBroker": AioApplicationMqttBrokerAccessInput.describe(
    "Access to MQTT topics beyond the topics that are implicitly available to\nthe application.",
  ).nullish(),
  "stateStore": AioApplicationStateStoreAccessInput.describe(
    "Access to State Store keys beyond the keys that are implicitly available\nto the application.",
  ).nullish(),
});

const AioApplicationRuntimeConfigurationInput = z.looseObject({
  "runtimeConfigurationType": z.string().describe(
    "The runtime configuration type. Known values: ImageConfiguration.",
  ),
});

const AioConnectorApplicationAllocationInput = z.looseObject({
  "policy": z.string().describe(
    "The allocation policy type. Known values: Bucketized.",
  ),
});

const AioConnectorApplicationDeviceInboundEndpointTypeInput = z.object({
  "displayName": z.string().describe(
    "The display name of the device inbound endpoint.",
  ).nullish(),
  "endpointType": z.string().describe(
    "The type of the device inbound endpoint.",
  ),
  "version": z.string().describe("The version of the device inbound endpoint.")
    .nullish(),
});

const AioConnectorApplicationDeviceConfigurationInput = z.object({
  "allocation": AioConnectorApplicationAllocationInput.describe(
    "How device inbound endpoints are distributed across application instances.",
  ),
  "deviceInboundEndpointTypes": z.array(
    AioConnectorApplicationDeviceInboundEndpointTypeInput,
  ).describe("The device inbound endpoint types served by the application."),
});

const AioConnectorApplicationConfigurationPropertiesInput = z.object({
  "configuration": z.record(z.string(), z.unknown().nullable()).describe(
    "Application-defined configuration supplied to every application instance.",
  ).nullish(),
  "diagnostics": AioApplicationConfigurationDiagnosticsInput.describe(
    "Diagnostics settings for the application.",
  ).nullish(),
  "services": z.array(AioApplicationExposedServiceInput).describe(
    "The network services that expose the application inside the cluster. The\noperator creates a Kubernetes service for each entry.",
  ).nullish(),
  "aioIntegration": AioApplicationIntegrationInput.describe(
    "Access to customer-defined MQTT topics and State Store keys.",
  ).nullish(),
  "runtimeConfiguration": AioApplicationRuntimeConfigurationInput.describe(
    "The runtime configuration for the application.",
  ),
  "deviceConfiguration": AioConnectorApplicationDeviceConfigurationInput
    .describe(
      "The device inbound endpoints served by the application and their allocation.",
    ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const AkriConnectorsDiagnosticsLogsCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
});

const AioApplicationConfigurationDiagnosticsCreate: z.ZodType = z.object({
  "logs": AkriConnectorsDiagnosticsLogsCreate.nullish(),
});

const AioApplicationExposedServicePortCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "port": z.number().int().nullish(),
  "protocol": z.string().nullish(),
});

const AioApplicationExposedServiceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceType": z.string().nullish(),
  "ports": z.array(AioApplicationExposedServicePortCreate).nullish(),
});

const AioApplicationMqttBrokerNotAllowedAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("NotAllowed"),
});

const AioApplicationMqttBrokerAllAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("All"),
});

const AioApplicationMqttBrokerSpecificAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("Specific"),
  "allowedTopics": z.array(z.string()).nullish(),
});

const AioApplicationMqttBrokerAccessCreate: z.ZodType = z.union([
  AioApplicationMqttBrokerNotAllowedAccessCreate,
  AioApplicationMqttBrokerAllAccessCreate,
  AioApplicationMqttBrokerSpecificAccessCreate,
  z.object({
    "accessMode": z.string().nullish(),
  }),
]);

const AioApplicationStateStoreNotAllowedAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("NotAllowed"),
});

const AioApplicationStateStoreAllAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("All"),
});

const AioApplicationStateStoreSpecificAccessCreate: z.ZodType = z.object({
  "accessMode": z.literal("Specific"),
  "allowedKeys": z.array(z.string()).nullish(),
});

const AioApplicationStateStoreAccessCreate: z.ZodType = z.union([
  AioApplicationStateStoreNotAllowedAccessCreate,
  AioApplicationStateStoreAllAccessCreate,
  AioApplicationStateStoreSpecificAccessCreate,
  z.object({
    "accessMode": z.string().nullish(),
  }),
]);

const AioApplicationIntegrationCreate: z.ZodType = z.object({
  "mqttBroker": AioApplicationMqttBrokerAccessCreate.nullish(),
  "stateStore": AioApplicationStateStoreAccessCreate.nullish(),
});

const AioApplicationPersistentVolumeClaimCreate: z.ZodType = z.object({
  "claimName": z.string().nullish(),
  "mountPath": z.string().nullish(),
});

const AkriConnectorTemplateExecActionCreate: z.ZodType = z.object({
  "command": z.array(z.string()).nullish(),
});

const AkriConnectorTemplateReadinessProbeCreate: z.ZodType = z.object({
  "exec": AkriConnectorTemplateExecActionCreate.nullish(),
  "failureThreshold": z.number().int().nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
});

const AioApplicationResourceQuantitiesCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const AioApplicationConfigurationResourcesCreate: z.ZodType = z.object({
  "limits": AioApplicationResourceQuantitiesCreate.nullish(),
});

const AkriConnectorsSecretCreate: z.ZodType = z.object({
  "secretKey": z.string().nullish(),
  "secretAlias": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const AioApplicationTrustListCreate: z.ZodType = z.object({
  "trustListSecretRef": z.string().nullish(),
});

const AioApplicationImageConfigurationSettingsCreate: z.ZodType = z.object({
  "imagePullPolicy": z.string().nullish(),
  "persistentVolumeClaimTemplates": z.array(
    z.record(z.string(), z.unknown().nullable()),
  ).nullish(),
  "persistentVolumeClaims": z.array(AioApplicationPersistentVolumeClaimCreate)
    .nullish(),
  "readinessProbe": AkriConnectorTemplateReadinessProbeCreate.nullish(),
  "replicas": z.number().int().nullish(),
  "resources": AioApplicationConfigurationResourcesCreate.nullish(),
  "secrets": z.array(AkriConnectorsSecretCreate).nullish(),
  "trustSettings": AioApplicationTrustListCreate.nullish(),
});

const AioApplicationImageConfigurationCreate: z.ZodType = z.object({
  "runtimeConfigurationType": z.literal("ImageConfiguration"),
  "imageConfigurationSettings": AioApplicationImageConfigurationSettingsCreate
    .nullish(),
});

const AioApplicationRuntimeConfigurationCreate: z.ZodType = z.union([
  AioApplicationImageConfigurationCreate,
  z.object({
    "runtimeConfigurationType": z.string().nullish(),
  }),
]);

const AioConnectorApplicationBucketizedAllocationCreate: z.ZodType = z.object({
  "policy": z.literal("Bucketized"),
  "bucketSize": z.number().int().nullish(),
});

const AioConnectorApplicationAllocationCreate: z.ZodType = z.union([
  AioConnectorApplicationBucketizedAllocationCreate,
  z.object({
    "policy": z.string().nullish(),
  }),
]);

const AioConnectorApplicationDeviceInboundEndpointTypeCreate: z.ZodType = z
  .object({
    "displayName": z.string().nullish(),
    "endpointType": z.string().nullish(),
    "version": z.string().nullish(),
  });

const AioConnectorApplicationDeviceConfigurationCreate: z.ZodType = z.object({
  "allocation": AioConnectorApplicationAllocationCreate.nullish(),
  "deviceInboundEndpointTypes": z.array(
    AioConnectorApplicationDeviceInboundEndpointTypeCreate,
  ).nullish(),
});

const AioConnectorApplicationConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "configuration": z.record(z.string(), z.unknown().nullable()).nullish(),
    "diagnostics": AioApplicationConfigurationDiagnosticsCreate.nullish(),
    "services": z.array(AioApplicationExposedServiceCreate).nullish(),
    "aioIntegration": AioApplicationIntegrationCreate.nullish(),
    "runtimeConfiguration": AioApplicationRuntimeConfigurationCreate.nullish(),
    "deviceConfiguration": AioConnectorApplicationDeviceConfigurationCreate
      .nullish(),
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

const AkriConnectorsDiagnosticsLogs = z.looseObject({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const AioApplicationConfigurationDiagnostics = z.looseObject({
  "logs": AkriConnectorsDiagnosticsLogs.describe(
    "The log settings for the application.",
  ).nullish(),
});

const AioApplicationExposedServicePort = z.looseObject({
  "name": z.string().describe(
    "The name of the service port. Must be unique within the service.",
  ).nullish(),
  "port": z.number().int().describe("The port exposed by the service.")
    .nullish(),
  "protocol": z.string().describe("The protocol spoken on the port.").nullish(),
});

const AioApplicationExposedService = z.looseObject({
  "name": z.string().describe(
    "The name of the service. Must be unique within the application.",
  ).nullish(),
  "serviceType": z.string().describe("Kubernetes Service type of this service.")
    .nullish(),
  "ports": z.array(AioApplicationExposedServicePort).describe(
    "The ports exposed by the service.",
  ).nullish(),
});

const AioApplicationMqttBrokerAccess = z.looseObject({
  "accessMode": z.string().describe(
    "The level of access granted to customer-defined MQTT topics.",
  ).nullish(),
});

const AioApplicationStateStoreAccess = z.looseObject({
  "accessMode": z.string().describe(
    "The level of access granted to customer-defined State Store keys.",
  ).nullish(),
});

const AioApplicationIntegration = z.looseObject({
  "mqttBroker": AioApplicationMqttBrokerAccess.describe(
    "Access to MQTT topics beyond the topics that are implicitly available to\nthe application.",
  ).nullish(),
  "stateStore": AioApplicationStateStoreAccess.describe(
    "Access to State Store keys beyond the keys that are implicitly available\nto the application.",
  ).nullish(),
});

const AioApplicationRuntimeConfiguration = z.looseObject({
  "runtimeConfigurationType": z.string().describe(
    "The runtime configuration type.",
  ).nullish(),
});

const AioConnectorApplicationAllocation = z.looseObject({
  "policy": z.string().describe("The allocation policy type.").nullish(),
});

const AioConnectorApplicationDeviceInboundEndpointType = z.looseObject({
  "displayName": z.string().describe(
    "The display name of the device inbound endpoint.",
  ).nullish(),
  "endpointType": z.string().describe(
    "The type of the device inbound endpoint.",
  ).nullish(),
  "version": z.string().describe("The version of the device inbound endpoint.")
    .nullish(),
});

const AioConnectorApplicationDeviceConfiguration = z.looseObject({
  "allocation": AioConnectorApplicationAllocation.describe(
    "How device inbound endpoints are distributed across application instances.",
  ).nullish(),
  "deviceInboundEndpointTypes": z.array(
    AioConnectorApplicationDeviceInboundEndpointType,
  ).describe("The device inbound endpoint types served by the application.")
    .nullish(),
});

const AioConnectorApplicationConfigurationProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "configuration": z.record(z.string(), z.unknown().nullable()).describe(
    "Application-defined configuration supplied to every application instance.",
  ).nullish(),
  "diagnostics": AioApplicationConfigurationDiagnostics.describe(
    "Diagnostics settings for the application.",
  ).nullish(),
  "services": z.array(AioApplicationExposedService).describe(
    "The network services that expose the application inside the cluster. The\noperator creates a Kubernetes service for each entry.",
  ).nullish(),
  "aioIntegration": AioApplicationIntegration.describe(
    "Access to customer-defined MQTT topics and State Store keys.",
  ).nullish(),
  "runtimeConfiguration": AioApplicationRuntimeConfiguration.describe(
    "The runtime configuration for the application.",
  ).nullish(),
  "deviceConfiguration": AioConnectorApplicationDeviceConfiguration.describe(
    "The device inbound endpoints served by the application and their allocation.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const AioConnectorApplicationConfigurationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the AioConnectorApplicationConfiguration resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AioConnectorApplicationConfigurationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AioConnectorApplicationConfigurationPropertiesCreate.nullish(),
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
  "aioApplicationProfileName": z.string().describe(
    "Path parameter aioApplicationProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the instance-akri-application-profile-akri-connector-application-configuration (path parameter aioConnectorApplicationConfigurationName).",
  ).optional(),
  "properties": AioConnectorApplicationConfigurationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/akriApplicationProfiles/akriConnectorApplicationConfigurations. Registered at `@swamp/azure/iotoperations/instance-akri-application-profile-akri-connector-application-configuration`. */
export const model = {
  type:
    "@swamp/azure/iotoperations/instance-akri-application-profile-akri-connector-application-configuration",
  version: "2026.12.28.1",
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
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.IoTOperations/instances/akriApplicationProfiles/akriConnectorApplicationConfigurations as last read from Azure",
      schema: AioConnectorApplicationConfigurationResource,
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
        "A instance-akri-application-profile-akri-connector-application-configuration found by list, named from its ARM ID",
      schema: AioConnectorApplicationConfigurationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-akri-application-profile-akri-connector-application-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AioConnectorApplicationConfigurationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-akri-application-profile-akri-connector-application-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AioConnectorApplicationConfigurationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-akri-application-profile-akri-connector-application-configuration resources; each is stored as an item named from its ARM ID. Operations: listByAioApplicationProfileResource.",
      arguments: z.object({
        listOperation: z.enum(["listByAioApplicationProfileResource"]).default(
          "listByAioApplicationProfileResource",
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
