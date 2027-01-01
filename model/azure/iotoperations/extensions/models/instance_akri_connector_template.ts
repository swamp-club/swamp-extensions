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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-akri-connector-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/akriConnectorTemplates.
 *
 * AkriConnectorTemplate resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriConnectorTemplates/{akriConnectorTemplateName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriConnectorTemplates/{akriConnectorTemplateName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriConnectorTemplates/{akriConnectorTemplateName}",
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
    ],
  },
  "list:listByInstanceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriConnectorTemplates",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/akriConnectorTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/akriConnectorTemplates/{akriConnectorTemplateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "akriConnectorTemplateName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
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
        "properties.aioMetadata",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioMetadata.aioMinVersion",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioMetadata.aioMaxVersion",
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
        "properties.deviceInboundEndpointTypes",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].description",
        "2024-11-01",
        "2025-10-01",
      ],
      [
        "properties.deviceInboundEndpointTypes[].displayName",
        "2025-10-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].endpointType",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].version",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs",
        "2024-11-01",
        "2025-10-01",
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs.defaultDatasetConfigSchemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs.defaultEventsConfigSchemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs.defaultProcessControlConfigSchemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs.defaultStreamsConfigSchemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.deviceInboundEndpointTypes[].configurationSchemaRefs.additionalConfigSchemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.protocol",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.keepAliveSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.maxInflightMessages",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.sessionExpirySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.tls",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.tls.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.mqttConnectionConfiguration.tls.trustedCaCertificateConfigMapRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.connectorMetadataRef",
        "2025-10-01",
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

const AkriConnectorTemplateAioMetadataInput = z.object({
  "aioMinVersion": z.string().describe(
    "The minimum version of AIO required for the connector.",
  ).nullish(),
  "aioMaxVersion": z.string().describe(
    "The maximum version of AIO required for the connector.",
  ).nullish(),
});

const AkriConnectorTemplateRuntimeConfigurationInput = z.looseObject({
  "runtimeConfigurationType": z.string().describe(
    "Runtime configuration type for the Connector template. Known values: HelmConfiguration, ManagedConfiguration.",
  ),
});

const AkriConnectorsDiagnosticsLogsInput = z.object({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const AkriConnectorTemplateDiagnosticsInput = z.object({
  "logs": AkriConnectorsDiagnosticsLogsInput.describe(
    "The log settings for the Connector template.",
  ),
});

const AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefsInput = z
  .object({
    "defaultDatasetConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for datasets.",
    ).nullish(),
    "defaultEventsConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for events.",
    ).nullish(),
    "defaultProcessControlConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for process control.",
    ).nullish(),
    "defaultStreamsConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for streams.",
    ).nullish(),
    "additionalConfigSchemaRef": z.string().describe(
      "The additional configuration schema reference.",
    ).nullish(),
  });

const AkriConnectorTemplateDeviceInboundEndpointTypeInput = z.object({
  "description": z.string().describe(
    "A description of the device inbound endpoint.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the device inbound endpoint.",
  ).nullish(),
  "endpointType": z.string().describe(
    "The type of the device inbound endpoint.",
  ),
  "version": z.string().describe("The version of the device inbound endpoint.")
    .nullish(),
  "configurationSchemaRefs":
    AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefsInput
      .describe(
        "The configuration schema references for the device inbound endpoint.",
      ).nullish(),
});

const AkriConnectorsMqttAuthenticationInput = z.looseObject({
  "method": z.string().describe(
    "The authentication method for the MQTT connection. Known values: ServiceAccountToken.",
  ),
});

const TlsPropertiesInput = z.object({
  "mode": z.string().describe("Mode for TLS. Known values: Enabled, Disabled.")
    .nullish(),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "Trusted CA certificate config map.",
  ).nullish(),
});

const AkriConnectorsMqttConnectionConfigurationInput = z.object({
  "authentication": AkriConnectorsMqttAuthenticationInput.describe(
    "Authentication properties.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Broker in the form of <hostname>:<port>.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for the connection. Currently only `mqtt` is supported. Known values: Mqtt.",
  ).nullish(),
  "keepAliveSeconds": z.number().int().describe(
    "KeepAlive for connection in seconds.",
  ).nullish(),
  "maxInflightMessages": z.number().int().describe(
    "The max number of messages to keep in flight. For subscribe, this is the receive maximum. For publish, this is the maximum number of messages to send before waiting for an ack.",
  ).nullish(),
  "sessionExpirySeconds": z.number().int().describe(
    "Session expiry in seconds.",
  ).nullish(),
  "tls": TlsPropertiesInput.describe("TLS configuration.").nullish(),
});

const AkriConnectorTemplatePropertiesInput = z.object({
  "aioMetadata": AkriConnectorTemplateAioMetadataInput.describe(
    "Metadata about AIO.",
  ).nullish(),
  "runtimeConfiguration": AkriConnectorTemplateRuntimeConfigurationInput
    .describe("The runtime configuration for the Connector template."),
  "diagnostics": AkriConnectorTemplateDiagnosticsInput.describe(
    "Diagnostics settings for the Connector template.",
  ).nullish(),
  "deviceInboundEndpointTypes": z.array(
    AkriConnectorTemplateDeviceInboundEndpointTypeInput,
  ).describe("Device inbound endpoint types."),
  "mqttConnectionConfiguration": AkriConnectorsMqttConnectionConfigurationInput
    .describe("Mqtt connection configuration settings.").nullish(),
  "connectorMetadataRef": z.string().describe(
    "A reference to a connector metadata document reference in a container registry.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const AkriConnectorTemplateAioMetadataCreate: z.ZodType = z.object({
  "aioMinVersion": z.string().nullish(),
  "aioMaxVersion": z.string().nullish(),
});

const AkriConnectorTemplateHelmRegistryEndpointRefCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("RegistryEndpointRef"),
  "registryEndpointRef": z.string().nullish(),
});

const AkriConnectorTemplateHelmAuthSecretRefCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "passwordKey": z.string().nullish(),
  "usernameKey": z.string().nullish(),
});

const AkriConnectorTemplateHelmContainerRegistrySettingsCreate: z.ZodType = z
  .object({
    "registry": z.string().nullish(),
    "authSecretRef": AkriConnectorTemplateHelmAuthSecretRefCreate.nullish(),
  });

const AkriConnectorTemplateHelmContainerRegistryCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("ContainerRegistry"),
  "containerRegistrySettings":
    AkriConnectorTemplateHelmContainerRegistrySettingsCreate.nullish(),
});

const AkriConnectorTemplateHelmRegistrySettingsCreate: z.ZodType = z.union([
  AkriConnectorTemplateHelmRegistryEndpointRefCreate,
  AkriConnectorTemplateHelmContainerRegistryCreate,
  z.object({
    "registrySettingsType": z.string().nullish(),
  }),
]);

const AkriConnectorTemplateHelmDeleteConfigurationCreate: z.ZodType = z.object({
  "timeout": z.number().int().nullish(),
  "waitForJobs": z.boolean().nullish(),
  "atomic": z.boolean().nullish(),
  "disableHooks": z.boolean().nullish(),
  "wait": z.boolean().nullish(),
});

const AkriConnectorTemplateHelmInstallConfigurationCreate: z.ZodType = z.object(
  {
    "timeout": z.number().int().nullish(),
    "waitForJobs": z.boolean().nullish(),
    "atomic": z.boolean().nullish(),
    "disableHooks": z.boolean().nullish(),
    "wait": z.boolean().nullish(),
  },
);

const AkriConnectorTemplateHelmUpgradeConfigurationCreate: z.ZodType = z.object(
  {
    "timeout": z.number().int().nullish(),
    "waitForJobs": z.boolean().nullish(),
    "atomic": z.boolean().nullish(),
    "disableHooks": z.boolean().nullish(),
    "wait": z.boolean().nullish(),
  },
);

const AkriConnectorTemplateHelmAdvancedConfigurationCreate: z.ZodType = z
  .object({
    "delete": AkriConnectorTemplateHelmDeleteConfigurationCreate.nullish(),
    "install": AkriConnectorTemplateHelmInstallConfigurationCreate.nullish(),
    "upgrade": AkriConnectorTemplateHelmUpgradeConfigurationCreate.nullish(),
  });

const AkriConnectorTemplateHelmConfigurationSettingsCreate: z.ZodType = z
  .object({
    "registrySettings": AkriConnectorTemplateHelmRegistrySettingsCreate
      .nullish(),
    "releaseName": z.string().nullish(),
    "repositoryName": z.string().nullish(),
    "version": z.string().nullish(),
    "advancedConfiguration":
      AkriConnectorTemplateHelmAdvancedConfigurationCreate.nullish(),
    "values": z.record(z.string(), z.string().nullable()).nullish(),
  });

const AkriConnectorTemplateHelmConfigurationCreate: z.ZodType = z.object({
  "runtimeConfigurationType": z.literal("HelmConfiguration"),
  "helmConfigurationSettings":
    AkriConnectorTemplateHelmConfigurationSettingsCreate.nullish(),
});

const AkriConnectorTemplateBucketizedAllocationCreate: z.ZodType = z.object({
  "policy": z.literal("Bucketized"),
  "bucketSize": z.number().int().nullish(),
});

const AkriConnectorTemplateAllocationCreate: z.ZodType = z.union([
  AkriConnectorTemplateBucketizedAllocationCreate,
  z.object({
    "policy": z.string().nullish(),
  }),
]);

const AkriConnectorTemplatePersistentVolumeClaimCreate: z.ZodType = z.object({
  "claimName": z.string().nullish(),
  "mountPath": z.string().nullish(),
});

const AkriConnectorsSecretCreate: z.ZodType = z.object({
  "secretKey": z.string().nullish(),
  "secretAlias": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const AkriConnectorTemplateTrustListCreate: z.ZodType = z.object({
  "trustListSecretRef": z.string().nullish(),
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

const AkriConnectorsRegistryEndpointRefCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("RegistryEndpointRef"),
  "registryEndpointRef": z.string().nullish(),
});

const AkriConnectorsImagePullSecretCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const AkriConnectorsContainerRegistrySettingsCreate: z.ZodType = z.object({
  "registry": z.string().nullish(),
  "imagePullSecrets": z.array(AkriConnectorsImagePullSecretCreate).nullish(),
});

const AkriConnectorsContainerRegistryCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("ContainerRegistry"),
  "containerRegistrySettings": AkriConnectorsContainerRegistrySettingsCreate
    .nullish(),
});

const AkriConnectorsRegistrySettingsCreate: z.ZodType = z.union([
  AkriConnectorsRegistryEndpointRefCreate,
  AkriConnectorsContainerRegistryCreate,
  z.object({
    "registrySettingsType": z.string().nullish(),
  }),
]);

const AkriConnectorsTagCreate: z.ZodType = z.object({
  "tagDigestType": z.literal("Tag"),
  "tag": z.string().nullish(),
});

const AkriConnectorsDigestCreate: z.ZodType = z.object({
  "tagDigestType": z.literal("Digest"),
  "digest": z.string().nullish(),
});

const AkriConnectorsTagDigestSettingsCreate: z.ZodType = z.union([
  AkriConnectorsTagCreate,
  AkriConnectorsDigestCreate,
  z.object({
    "tagDigestType": z.string().nullish(),
  }),
]);

const AkriConnectorTemplateRuntimeImageConfigurationSettingsCreate: z.ZodType =
  z.object({
    "imageName": z.string().nullish(),
    "imagePullPolicy": z.string().nullish(),
    "readinessProbe": AkriConnectorTemplateReadinessProbeCreate.nullish(),
    "replicas": z.number().int().nullish(),
    "registrySettings": AkriConnectorsRegistrySettingsCreate.nullish(),
    "tagDigestSettings": AkriConnectorsTagDigestSettingsCreate.nullish(),
  });

const AkriConnectorTemplateRuntimeImageConfigurationCreate: z.ZodType = z
  .object({
    "managedConfigurationType": z.literal("ImageConfiguration"),
    "allocation": AkriConnectorTemplateAllocationCreate.nullish(),
    "persistentVolumeClaims": z.array(
      AkriConnectorTemplatePersistentVolumeClaimCreate,
    ).nullish(),
    "additionalConfiguration": z.record(z.string(), z.string().nullable())
      .nullish(),
    "persistentVolumeClaimTemplates": z.array(
      z.record(z.string(), z.unknown().nullable()),
    ).nullish(),
    "secrets": z.array(AkriConnectorsSecretCreate).nullish(),
    "trustSettings": AkriConnectorTemplateTrustListCreate.nullish(),
    "imageConfigurationSettings":
      AkriConnectorTemplateRuntimeImageConfigurationSettingsCreate.nullish(),
  });

const AkriConnectorTemplateRuntimeStatefulSetConfigurationCreate: z.ZodType = z
  .object({
    "managedConfigurationType": z.literal("StatefulSetConfiguration"),
    "allocation": AkriConnectorTemplateAllocationCreate.nullish(),
    "persistentVolumeClaims": z.array(
      AkriConnectorTemplatePersistentVolumeClaimCreate,
    ).nullish(),
    "additionalConfiguration": z.record(z.string(), z.string().nullable())
      .nullish(),
    "persistentVolumeClaimTemplates": z.array(
      z.record(z.string(), z.unknown().nullable()),
    ).nullish(),
    "secrets": z.array(AkriConnectorsSecretCreate).nullish(),
    "trustSettings": AkriConnectorTemplateTrustListCreate.nullish(),
    "statefulSetConfigurationSettings": z.record(
      z.string(),
      z.unknown().nullable(),
    ).nullish(),
  });

const AkriConnectorTemplateManagedConfigurationSettingsCreate: z.ZodType = z
  .union([
    AkriConnectorTemplateRuntimeImageConfigurationCreate,
    AkriConnectorTemplateRuntimeStatefulSetConfigurationCreate,
    z.object({
      "managedConfigurationType": z.string().nullish(),
      "allocation": AkriConnectorTemplateAllocationCreate.nullish(),
      "persistentVolumeClaims": z.array(
        AkriConnectorTemplatePersistentVolumeClaimCreate,
      ).nullish(),
      "additionalConfiguration": z.record(z.string(), z.string().nullable())
        .nullish(),
      "persistentVolumeClaimTemplates": z.array(
        z.record(z.string(), z.unknown().nullable()),
      ).nullish(),
      "secrets": z.array(AkriConnectorsSecretCreate).nullish(),
      "trustSettings": AkriConnectorTemplateTrustListCreate.nullish(),
    }),
  ]);

const AkriConnectorTemplateManagedConfigurationCreate: z.ZodType = z.object({
  "runtimeConfigurationType": z.literal("ManagedConfiguration"),
  "managedConfigurationSettings":
    AkriConnectorTemplateManagedConfigurationSettingsCreate.nullish(),
});

const AkriConnectorTemplateRuntimeConfigurationCreate: z.ZodType = z.union([
  AkriConnectorTemplateHelmConfigurationCreate,
  AkriConnectorTemplateManagedConfigurationCreate,
  z.object({
    "runtimeConfigurationType": z.string().nullish(),
  }),
]);

const AkriConnectorsDiagnosticsLogsCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
});

const AkriConnectorTemplateDiagnosticsCreate: z.ZodType = z.object({
  "logs": AkriConnectorsDiagnosticsLogsCreate.nullish(),
});

const AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefsCreate:
  z.ZodType = z.object({
    "defaultDatasetConfigSchemaRef": z.string().nullish(),
    "defaultEventsConfigSchemaRef": z.string().nullish(),
    "defaultProcessControlConfigSchemaRef": z.string().nullish(),
    "defaultStreamsConfigSchemaRef": z.string().nullish(),
    "additionalConfigSchemaRef": z.string().nullish(),
  });

const AkriConnectorTemplateDeviceInboundEndpointTypeCreate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "displayName": z.string().nullish(),
    "endpointType": z.string().nullish(),
    "version": z.string().nullish(),
    "configurationSchemaRefs":
      AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefsCreate
        .nullish(),
  });

const AkriConnectorsServiceAccountTokenSettingsCreate: z.ZodType = z.object({
  "audience": z.string().nullish(),
});

const AkriConnectorsServiceAccountAuthenticationCreate: z.ZodType = z.object({
  "method": z.literal("ServiceAccountToken"),
  "serviceAccountTokenSettings": AkriConnectorsServiceAccountTokenSettingsCreate
    .nullish(),
});

const AkriConnectorsMqttAuthenticationCreate: z.ZodType = z.union([
  AkriConnectorsServiceAccountAuthenticationCreate,
  z.object({
    "method": z.string().nullish(),
  }),
]);

const TlsPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "trustedCaCertificateConfigMapRef": z.string().nullish(),
});

const AkriConnectorsMqttConnectionConfigurationCreate: z.ZodType = z.object({
  "authentication": AkriConnectorsMqttAuthenticationCreate.nullish(),
  "host": z.string().nullish(),
  "protocol": z.string().nullish(),
  "keepAliveSeconds": z.number().int().nullish(),
  "maxInflightMessages": z.number().int().nullish(),
  "sessionExpirySeconds": z.number().int().nullish(),
  "tls": TlsPropertiesCreate.nullish(),
});

const AkriConnectorTemplatePropertiesCreate: z.ZodType = z.object({
  "aioMetadata": AkriConnectorTemplateAioMetadataCreate.nullish(),
  "runtimeConfiguration": AkriConnectorTemplateRuntimeConfigurationCreate
    .nullish(),
  "diagnostics": AkriConnectorTemplateDiagnosticsCreate.nullish(),
  "deviceInboundEndpointTypes": z.array(
    AkriConnectorTemplateDeviceInboundEndpointTypeCreate,
  ).nullish(),
  "mqttConnectionConfiguration": AkriConnectorsMqttConnectionConfigurationCreate
    .nullish(),
  "connectorMetadataRef": z.string().nullish(),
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

const AkriConnectorTemplateAioMetadata = z.looseObject({
  "aioMinVersion": z.string().describe(
    "The minimum version of AIO required for the connector.",
  ).nullish(),
  "aioMaxVersion": z.string().describe(
    "The maximum version of AIO required for the connector.",
  ).nullish(),
});

const AkriConnectorTemplateRuntimeConfiguration = z.looseObject({
  "runtimeConfigurationType": z.string().describe(
    "Runtime configuration type for the Connector template.",
  ).nullish(),
});

const AkriConnectorsDiagnosticsLogs = z.looseObject({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const AkriConnectorTemplateDiagnostics = z.looseObject({
  "logs": AkriConnectorsDiagnosticsLogs.describe(
    "The log settings for the Connector template.",
  ).nullish(),
});

const AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefs = z
  .looseObject({
    "defaultDatasetConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for datasets.",
    ).nullish(),
    "defaultEventsConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for events.",
    ).nullish(),
    "defaultProcessControlConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for process control.",
    ).nullish(),
    "defaultStreamsConfigSchemaRef": z.string().describe(
      "The default configuration schema reference for streams.",
    ).nullish(),
    "additionalConfigSchemaRef": z.string().describe(
      "The additional configuration schema reference.",
    ).nullish(),
  });

const AkriConnectorTemplateDeviceInboundEndpointType = z.looseObject({
  "description": z.string().describe(
    "A description of the device inbound endpoint.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the device inbound endpoint.",
  ).nullish(),
  "endpointType": z.string().describe(
    "The type of the device inbound endpoint.",
  ).nullish(),
  "version": z.string().describe("The version of the device inbound endpoint.")
    .nullish(),
  "configurationSchemaRefs":
    AkriConnectorTemplateDeviceInboundEndpointConfigurationSchemaRefs.describe(
      "The configuration schema references for the device inbound endpoint.",
    ).nullish(),
});

const AkriConnectorsMqttAuthentication = z.looseObject({
  "method": z.string().describe(
    "The authentication method for the MQTT connection.",
  ).nullish(),
});

const TlsProperties = z.looseObject({
  "mode": z.string().describe("Mode for TLS.").nullish(),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "Trusted CA certificate config map.",
  ).nullish(),
});

const AkriConnectorsMqttConnectionConfiguration = z.looseObject({
  "authentication": AkriConnectorsMqttAuthentication.describe(
    "Authentication properties.",
  ).nullish(),
  "host": z.string().describe(
    "Host of the Broker in the form of <hostname>:<port>.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for the connection. Currently only `mqtt` is supported.",
  ).nullish(),
  "keepAliveSeconds": z.number().int().describe(
    "KeepAlive for connection in seconds.",
  ).nullish(),
  "maxInflightMessages": z.number().int().describe(
    "The max number of messages to keep in flight. For subscribe, this is the receive maximum. For publish, this is the maximum number of messages to send before waiting for an ack.",
  ).nullish(),
  "sessionExpirySeconds": z.number().int().describe(
    "Session expiry in seconds.",
  ).nullish(),
  "tls": TlsProperties.describe("TLS configuration.").nullish(),
});

const AkriConnectorTemplateProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "aioMetadata": AkriConnectorTemplateAioMetadata.describe(
    "Metadata about AIO.",
  ).nullish(),
  "runtimeConfiguration": AkriConnectorTemplateRuntimeConfiguration.describe(
    "The runtime configuration for the Connector template.",
  ).nullish(),
  "diagnostics": AkriConnectorTemplateDiagnostics.describe(
    "Diagnostics settings for the Connector template.",
  ).nullish(),
  "deviceInboundEndpointTypes": z.array(
    AkriConnectorTemplateDeviceInboundEndpointType,
  ).describe("Device inbound endpoint types.").nullish(),
  "mqttConnectionConfiguration": AkriConnectorsMqttConnectionConfiguration
    .describe("Mqtt connection configuration settings.").nullish(),
  "connectorMetadataRef": z.string().describe(
    "A reference to a connector metadata document reference in a container registry.",
  ).nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const AkriConnectorTemplateResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of AkriConnectorTemplate resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AkriConnectorTemplateProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AkriConnectorTemplatePropertiesCreate.nullish(),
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
    "Name of the instance-akri-connector-template (path parameter akriConnectorTemplateName).",
  ).optional(),
  "properties": AkriConnectorTemplatePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/akriConnectorTemplates. Registered at `@swamp/azure/iotoperations/instance-akri-connector-template`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-akri-connector-template",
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
        "Microsoft.IoTOperations/instances/akriConnectorTemplates as last read from Azure",
      schema: AkriConnectorTemplateResource,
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
        "A instance-akri-connector-template found by list, named from its ARM ID",
      schema: AkriConnectorTemplateResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-akri-connector-template, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AkriConnectorTemplateResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-akri-connector-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AkriConnectorTemplateResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-akri-connector-template resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
      arguments: z.object({
        listOperation: z.enum(["listByInstanceResource"]).default(
          "listByInstanceResource",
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
