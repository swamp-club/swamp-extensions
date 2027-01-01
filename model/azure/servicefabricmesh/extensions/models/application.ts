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

// Auto-generated extension model for @swamp/azure/servicefabricmesh/application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabricMesh/applications.
 *
 * Gets the information about the application resource with the given name. The information include the description and other properties of the application.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabricMesh/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabricMesh",
    "resourceType": "applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applicationResourceName": "name",
    },
    "knownApiVersions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.services[].properties.codePackages[].volumes",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].name",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].readOnly",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].destinationPath",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].creationParameters",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].creationParameters.kind",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].volumes[].creationParameters.description",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].reliableCollectionsRefs",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].reliableCollectionsRefs[].name",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.codePackages[].reliableCollectionsRefs[].doNotPersistState",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.networkRefs[].endpointRefs",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.networkRefs[].endpointRefs[].name",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies[].name",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies[].trigger",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies[].trigger.kind",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies[].mechanism",
        "2018-09-01-preview",
        null,
      ],
      [
        "properties.services[].properties.autoScalingPolicies[].mechanism.kind",
        "2018-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImageRegistryCredentialInput = z.object({
  "server": z.string().describe(
    "Docker image registry server, without protocol such as `http` and `https`.",
  ),
  "username": z.string().describe("The username for the private registry."),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the private registry. The password is required for create or update operations, however it is not returned in the get or list operations.",
  ).nullish(),
});

const EnvironmentVariableInput = z.object({
  "name": z.string().describe("The name of the environment variable.")
    .nullish(),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
});

const SettingInput = z.object({
  "name": z.string().describe("The name of the setting.").nullish(),
  "value": z.string().describe("The value of the setting.").nullish(),
});

const ContainerLabelInput = z.object({
  "name": z.string().describe("The name of the container label."),
  "value": z.string().describe("The value of the container label."),
});

const EndpointPropertiesInput = z.object({
  "name": z.string().describe("The name of the endpoint."),
  "port": z.number().int().describe("Port used by the container.").nullish(),
});

const ResourceRequestsInput = z.object({
  "memoryInGB": z.number().describe(
    "The memory request in GB for this container.",
  ),
  "cpu": z.number().describe(
    "Requested number of CPU cores. At present, only full cores are supported.",
  ),
});

const ResourceLimitsInput = z.object({
  "memoryInGB": z.number().describe("The memory limit in GB.").nullish(),
  "cpu": z.number().describe(
    "CPU limits in cores. At present, only full cores are supported.",
  ).nullish(),
});

const ResourceRequirementsInput = z.object({
  "requests": ResourceRequestsInput.describe(
    "Describes the requested resources for a given container.",
  ),
  "limits": ResourceLimitsInput.describe(
    "Describes the maximum limits on the resources for a given container.",
  ).nullish(),
});

const VolumeReferenceInput = z.object({
  "name": z.string().describe("Name of the volume being referenced."),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume is read only. Default is 'false'.",
  ).nullish(),
  "destinationPath": z.string().describe(
    "The path within the container at which the volume should be mounted. Only valid path characters are allowed.",
  ),
});

const ApplicationScopedVolumeCreationParametersInput = z.looseObject({
  "kind": z.string().describe(
    "Specifies the application-scoped volume kind. Known values: ServiceFabricVolumeDisk.",
  ),
  "description": z.string().describe("User readable description of the volume.")
    .nullish(),
});

const ApplicationScopedVolumeInput = z.object({
  "name": z.string().describe("Name of the volume being referenced."),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume is read only. Default is 'false'.",
  ).nullish(),
  "destinationPath": z.string().describe(
    "The path within the container at which the volume should be mounted. Only valid path characters are allowed.",
  ),
  "creationParameters": ApplicationScopedVolumeCreationParametersInput.describe(
    "Describes parameters for creating application-scoped volumes.",
  ),
});

const DiagnosticsRefInput = z.object({
  "enabled": z.boolean().describe("Status of whether or not sinks are enabled.")
    .nullish(),
  "sinkRefs": z.array(z.string()).describe(
    "List of sinks to be used if enabled. References the list of sinks in DiagnosticsDescription.",
  ).nullish(),
});

const ReliableCollectionsRefInput = z.object({
  "name": z.string().describe(
    "Name of ReliableCollection resource. Right now it's not used and you can use any string.",
  ),
  "doNotPersistState": z.boolean().describe(
    "False (the default) if ReliableCollections state is persisted to disk as usual. True if you do not want to persist state, in which case replication is still enabled and you can use ReliableCollections as distributed cache.",
  ).nullish(),
});

const ContainerCodePackagePropertiesInput = z.object({
  "name": z.string().describe("The name of the code package."),
  "image": z.string().describe("The Container image to use."),
  "imageRegistryCredential": ImageRegistryCredentialInput.describe(
    "Image registry credential.",
  ).nullish(),
  "entrypoint": z.string().describe(
    "Override for the default entry point in the container.",
  ).nullish(),
  "commands": z.array(z.string()).describe(
    "Command array to execute within the container in exec form.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariableInput).describe(
    "The environment variables to set in this container",
  ).nullish(),
  "settings": z.array(SettingInput).describe(
    'The settings to set in this container. The setting file path can be fetched from environment variable "Fabric_SettingPath". The path for Windows container is "C:\\\\secrets". The path for Linux container is "/var/secrets".',
  ).nullish(),
  "labels": z.array(ContainerLabelInput).describe(
    "The labels to set in this container.",
  ).nullish(),
  "endpoints": z.array(EndpointPropertiesInput).describe(
    "The endpoints exposed by this container.",
  ).nullish(),
  "resources": ResourceRequirementsInput.describe(
    "The resources required by this container.",
  ),
  "volumeRefs": z.array(VolumeReferenceInput).describe(
    "Volumes to be attached to the container. The lifetime of these volumes is independent of the application's lifetime.",
  ).nullish(),
  "volumes": z.array(ApplicationScopedVolumeInput).describe(
    "Volumes to be attached to the container. The lifetime of these volumes is scoped to the application's lifetime.",
  ).nullish(),
  "diagnostics": DiagnosticsRefInput.describe(
    "Reference to sinks in DiagnosticsDescription.",
  ).nullish(),
  "reliableCollectionsRefs": z.array(ReliableCollectionsRefInput).describe(
    "A list of ReliableCollection resources used by this particular code package. Please refer to ReliableCollectionsRef for more details.",
  ).nullish(),
});

const EndpointRefInput = z.object({
  "name": z.string().describe("Name of the endpoint.").nullish(),
});

const NetworkRefInput = z.object({
  "name": z.string().describe("Name of the network").nullish(),
  "endpointRefs": z.array(EndpointRefInput).describe(
    "A list of endpoints that are exposed on this network.",
  ).nullish(),
});

const AutoScalingTriggerInput = z.looseObject({
  "kind": z.string().describe(
    "The type of auto scaling trigger Known values: AverageLoad.",
  ),
});

const AutoScalingMechanismInput = z.looseObject({
  "kind": z.string().describe(
    "The type of auto scaling mechanism. Known values: AddRemoveReplica.",
  ),
});

const AutoScalingPolicyInput = z.object({
  "name": z.string().describe("The name of the auto scaling policy."),
  "trigger": AutoScalingTriggerInput.describe(
    "Determines when auto scaling operation will be invoked.",
  ),
  "mechanism": AutoScalingMechanismInput.describe(
    "The mechanism that is used to scale when auto scaling operation is invoked.",
  ),
});

const ServiceResourcePropertiesInput = z.object({
  "osType": z.string().describe(
    "The operation system required by the code in service. Known values: Linux, Windows.",
  ),
  "codePackages": z.array(ContainerCodePackagePropertiesInput).describe(
    "Describes the set of code packages that forms the service. A code package describes the container and the properties for running it. All the code packages are started together on the same host and share the same context (network, process etc.).",
  ),
  "networkRefs": z.array(NetworkRefInput).describe(
    "The names of the private networks that this service needs to be part of.",
  ).nullish(),
  "diagnostics": DiagnosticsRefInput.describe(
    "Reference to sinks in DiagnosticsDescription.",
  ).nullish(),
  "description": z.string().describe(
    "User readable description of the service.",
  ).nullish(),
  "replicaCount": z.number().int().describe(
    "The number of replicas of the service to create. Defaults to 1 if not specified.",
  ).nullish(),
  "autoScalingPolicies": z.array(AutoScalingPolicyInput).describe(
    "Auto scaling policies",
  ).nullish(),
});

const ServiceResourceDescriptionInput = z.object({
  "name": z.string().describe("The name of the resource").nullish(),
  "properties": ServiceResourcePropertiesInput.describe(
    "This type describes properties of a service resource.",
  ),
});

const DiagnosticsSinkPropertiesInput = z.looseObject({
  "kind": z.string().describe(
    "The kind of DiagnosticsSink. Known values: Invalid, AzureInternalMonitoringPipeline.",
  ),
  "name": z.string().describe(
    "Name of the sink. This value is referenced by DiagnosticsReferenceDescription",
  ).nullish(),
  "description": z.string().describe("A description of the sink.").nullish(),
});

const DiagnosticsDescriptionInput = z.object({
  "sinks": z.array(DiagnosticsSinkPropertiesInput).describe(
    "List of supported sinks that can be referenced.",
  ).nullish(),
  "enabled": z.boolean().describe("Status of whether or not sinks are enabled.")
    .nullish(),
  "defaultSinkRefs": z.array(z.string()).describe(
    "The sinks to be used if diagnostics is enabled. Sink choices can be overridden at the service and code package level.",
  ).nullish(),
});

const ApplicationResourcePropertiesInput = z.object({
  "description": z.string().describe(
    "User readable description of the application.",
  ).nullish(),
  "services": z.array(ServiceResourceDescriptionInput).describe(
    "Describes the services in the application. This property is used to create or modify services of the application. On get only the name of the service is returned. The service description can be obtained by querying for the service resource.",
  ).nullish(),
  "diagnostics": DiagnosticsDescriptionInput.describe(
    "Describes the diagnostics definition and usage for an application resource.",
  ).nullish(),
  "debugParams": z.string().describe(
    "Internal - used by Visual Studio to setup the debugging session on the local development environment.",
  ).nullish(),
});

const ImageRegistryCredentialCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContainerLabelCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const ResourceRequestsCreate: z.ZodType = z.object({
  "memoryInGB": z.number().nullish(),
  "cpu": z.number().nullish(),
});

const ResourceLimitsCreate: z.ZodType = z.object({
  "memoryInGB": z.number().nullish(),
  "cpu": z.number().nullish(),
});

const ResourceRequirementsCreate: z.ZodType = z.object({
  "requests": ResourceRequestsCreate.nullish(),
  "limits": ResourceLimitsCreate.nullish(),
});

const VolumeReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "destinationPath": z.string().nullish(),
});

const ApplicationScopedVolumeCreationParametersServiceFabricVolumeDiskCreate:
  z.ZodType = z.looseObject({
    "kind": z.literal("ServiceFabricVolumeDisk"),
    "description": z.string().nullish(),
    "sizeDisk": z.string().nullish(),
  });

const ApplicationScopedVolumeCreationParametersCreate: z.ZodType = z.union([
  ApplicationScopedVolumeCreationParametersServiceFabricVolumeDiskCreate,
  z.object({
    "kind": z.string().nullish(),
    "description": z.string().nullish(),
  }),
]);

const ApplicationScopedVolumeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "destinationPath": z.string().nullish(),
  "creationParameters": ApplicationScopedVolumeCreationParametersCreate
    .nullish(),
});

const DiagnosticsRefCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "sinkRefs": z.array(z.string()).nullish(),
});

const ReliableCollectionsRefCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "doNotPersistState": z.boolean().nullish(),
});

const ContainerCodePackagePropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "image": z.string().nullish(),
  "imageRegistryCredential": ImageRegistryCredentialCreate.nullish(),
  "entrypoint": z.string().nullish(),
  "commands": z.array(z.string()).nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "settings": z.array(SettingCreate).nullish(),
  "labels": z.array(ContainerLabelCreate).nullish(),
  "endpoints": z.array(EndpointPropertiesCreate).nullish(),
  "resources": ResourceRequirementsCreate.nullish(),
  "volumeRefs": z.array(VolumeReferenceCreate).nullish(),
  "volumes": z.array(ApplicationScopedVolumeCreate).nullish(),
  "diagnostics": DiagnosticsRefCreate.nullish(),
  "reliableCollectionsRefs": z.array(ReliableCollectionsRefCreate).nullish(),
});

const EndpointRefCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NetworkRefCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "endpointRefs": z.array(EndpointRefCreate).nullish(),
});

const AutoScalingResourceMetricCreate: z.ZodType = z.looseObject({
  "kind": z.literal("Resource"),
  "name": z.string().nullish(),
});

const AutoScalingMetricCreate: z.ZodType = z.union([
  AutoScalingResourceMetricCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const AverageLoadScalingTriggerCreate: z.ZodType = z.looseObject({
  "kind": z.literal("AverageLoad"),
  "metric": AutoScalingMetricCreate.nullish(),
  "lowerLoadThreshold": z.number().nullish(),
  "upperLoadThreshold": z.number().nullish(),
  "scaleIntervalInSeconds": z.number().int().nullish(),
});

const AutoScalingTriggerCreate: z.ZodType = z.union([
  AverageLoadScalingTriggerCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const AddRemoveReplicaScalingMechanismCreate: z.ZodType = z.looseObject({
  "kind": z.literal("AddRemoveReplica"),
  "minCount": z.number().int().nullish(),
  "maxCount": z.number().int().nullish(),
  "scaleIncrement": z.number().int().nullish(),
});

const AutoScalingMechanismCreate: z.ZodType = z.union([
  AddRemoveReplicaScalingMechanismCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const AutoScalingPolicyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "trigger": AutoScalingTriggerCreate.nullish(),
  "mechanism": AutoScalingMechanismCreate.nullish(),
});

const ServiceResourcePropertiesCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "codePackages": z.array(ContainerCodePackagePropertiesCreate).nullish(),
  "networkRefs": z.array(NetworkRefCreate).nullish(),
  "diagnostics": DiagnosticsRefCreate.nullish(),
  "description": z.string().nullish(),
  "replicaCount": z.number().int().nullish(),
  "autoScalingPolicies": z.array(AutoScalingPolicyCreate).nullish(),
});

const ServiceResourceDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ServiceResourcePropertiesCreate.nullish(),
});

const AzureInternalMonitoringPipelineSinkDescriptionCreate: z.ZodType = z
  .looseObject({
    "kind": z.literal("AzureInternalMonitoringPipeline"),
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "accountName": z.string().nullish(),
    "namespace": z.string().nullish(),
    "maConfigUrl": z.string().nullish(),
    "fluentdConfigUrl": z.unknown().nullish(),
    "autoKeyConfigUrl": z.string().nullish(),
  });

const DiagnosticsSinkPropertiesCreate: z.ZodType = z.union([
  AzureInternalMonitoringPipelineSinkDescriptionCreate,
  z.object({
    "kind": z.string().nullish(),
    "name": z.string().nullish(),
    "description": z.string().nullish(),
  }),
]);

const DiagnosticsDescriptionCreate: z.ZodType = z.object({
  "sinks": z.array(DiagnosticsSinkPropertiesCreate).nullish(),
  "enabled": z.boolean().nullish(),
  "defaultSinkRefs": z.array(z.string()).nullish(),
});

const ApplicationResourcePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "services": z.array(ServiceResourceDescriptionCreate).nullish(),
  "diagnostics": DiagnosticsDescriptionCreate.nullish(),
  "debugParams": z.string().nullish(),
});

const ImageRegistryCredential = z.looseObject({
  "server": z.string().describe(
    "Docker image registry server, without protocol such as `http` and `https`.",
  ).nullish(),
  "username": z.string().describe("The username for the private registry.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the private registry. The password is required for create or update operations, however it is not returned in the get or list operations.",
  ).nullish(),
});

const EnvironmentVariable = z.looseObject({
  "name": z.string().describe("The name of the environment variable.")
    .nullish(),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
});

const Setting = z.looseObject({
  "name": z.string().describe("The name of the setting.").nullish(),
  "value": z.string().describe("The value of the setting.").nullish(),
});

const ContainerLabel = z.looseObject({
  "name": z.string().describe("The name of the container label.").nullish(),
  "value": z.string().describe("The value of the container label.").nullish(),
});

const EndpointProperties = z.looseObject({
  "name": z.string().describe("The name of the endpoint.").nullish(),
  "port": z.number().int().describe("Port used by the container.").nullish(),
});

const ResourceRequests = z.looseObject({
  "memoryInGB": z.number().describe(
    "The memory request in GB for this container.",
  ).nullish(),
  "cpu": z.number().describe(
    "Requested number of CPU cores. At present, only full cores are supported.",
  ).nullish(),
});

const ResourceLimits = z.looseObject({
  "memoryInGB": z.number().describe("The memory limit in GB.").nullish(),
  "cpu": z.number().describe(
    "CPU limits in cores. At present, only full cores are supported.",
  ).nullish(),
});

const ResourceRequirements = z.looseObject({
  "requests": ResourceRequests.describe(
    "Describes the requested resources for a given container.",
  ).nullish(),
  "limits": ResourceLimits.describe(
    "Describes the maximum limits on the resources for a given container.",
  ).nullish(),
});

const VolumeReference = z.looseObject({
  "name": z.string().describe("Name of the volume being referenced.").nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume is read only. Default is 'false'.",
  ).nullish(),
  "destinationPath": z.string().describe(
    "The path within the container at which the volume should be mounted. Only valid path characters are allowed.",
  ).nullish(),
});

const ApplicationScopedVolumeCreationParameters = z.looseObject({
  "kind": z.string().describe("Specifies the application-scoped volume kind.")
    .nullish(),
  "description": z.string().describe("User readable description of the volume.")
    .nullish(),
});

const ApplicationScopedVolume = z.looseObject({
  "name": z.string().describe("Name of the volume being referenced.").nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume is read only. Default is 'false'.",
  ).nullish(),
  "destinationPath": z.string().describe(
    "The path within the container at which the volume should be mounted. Only valid path characters are allowed.",
  ).nullish(),
  "creationParameters": ApplicationScopedVolumeCreationParameters.describe(
    "Describes parameters for creating application-scoped volumes.",
  ).nullish(),
});

const DiagnosticsRef = z.looseObject({
  "enabled": z.boolean().describe("Status of whether or not sinks are enabled.")
    .nullish(),
  "sinkRefs": z.array(z.string()).describe(
    "List of sinks to be used if enabled. References the list of sinks in DiagnosticsDescription.",
  ).nullish(),
});

const ReliableCollectionsRef = z.looseObject({
  "name": z.string().describe(
    "Name of ReliableCollection resource. Right now it's not used and you can use any string.",
  ).nullish(),
  "doNotPersistState": z.boolean().describe(
    "False (the default) if ReliableCollections state is persisted to disk as usual. True if you do not want to persist state, in which case replication is still enabled and you can use ReliableCollections as distributed cache.",
  ).nullish(),
});

const ContainerState = z.looseObject({
  "state": z.string().describe("The state of this container").nullish(),
  "startTime": z.string().describe(
    "Date/time when the container state started.",
  ).nullish(),
  "exitCode": z.string().describe("The container exit code.").nullish(),
  "finishTime": z.string().describe(
    "Date/time when the container state finished.",
  ).nullish(),
  "detailStatus": z.string().describe("Human-readable status of this state.")
    .nullish(),
});

const ContainerEvent = z.looseObject({
  "name": z.string().describe("The name of the container event.").nullish(),
  "count": z.number().int().describe("The count of the event.").nullish(),
  "firstTimestamp": z.string().describe("Date/time of the first event.")
    .nullish(),
  "lastTimestamp": z.string().describe("Date/time of the last event.")
    .nullish(),
  "message": z.string().describe("The event message").nullish(),
  "type": z.string().describe("The event type.").nullish(),
});

const ContainerInstanceView = z.looseObject({
  "restartCount": z.number().int().describe(
    "The number of times the container has been restarted.",
  ).nullish(),
  "currentState": ContainerState.describe("Current container instance state.")
    .nullish(),
  "previousState": ContainerState.describe("Previous container instance state.")
    .nullish(),
  "events": z.array(ContainerEvent).describe(
    "The events of this container instance.",
  ).nullish(),
});

const ContainerCodePackageProperties = z.looseObject({
  "name": z.string().describe("The name of the code package.").nullish(),
  "image": z.string().describe("The Container image to use.").nullish(),
  "imageRegistryCredential": ImageRegistryCredential.describe(
    "Image registry credential.",
  ).nullish(),
  "entrypoint": z.string().describe(
    "Override for the default entry point in the container.",
  ).nullish(),
  "commands": z.array(z.string()).describe(
    "Command array to execute within the container in exec form.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariable).describe(
    "The environment variables to set in this container",
  ).nullish(),
  "settings": z.array(Setting).describe(
    'The settings to set in this container. The setting file path can be fetched from environment variable "Fabric_SettingPath". The path for Windows container is "C:\\\\secrets". The path for Linux container is "/var/secrets".',
  ).nullish(),
  "labels": z.array(ContainerLabel).describe(
    "The labels to set in this container.",
  ).nullish(),
  "endpoints": z.array(EndpointProperties).describe(
    "The endpoints exposed by this container.",
  ).nullish(),
  "resources": ResourceRequirements.describe(
    "The resources required by this container.",
  ).nullish(),
  "volumeRefs": z.array(VolumeReference).describe(
    "Volumes to be attached to the container. The lifetime of these volumes is independent of the application's lifetime.",
  ).nullish(),
  "volumes": z.array(ApplicationScopedVolume).describe(
    "Volumes to be attached to the container. The lifetime of these volumes is scoped to the application's lifetime.",
  ).nullish(),
  "diagnostics": DiagnosticsRef.describe(
    "Reference to sinks in DiagnosticsDescription.",
  ).nullish(),
  "reliableCollectionsRefs": z.array(ReliableCollectionsRef).describe(
    "A list of ReliableCollection resources used by this particular code package. Please refer to ReliableCollectionsRef for more details.",
  ).nullish(),
  "instanceView": ContainerInstanceView.describe(
    "Runtime information of a container instance.",
  ).nullish(),
});

const EndpointRef = z.looseObject({
  "name": z.string().describe("Name of the endpoint.").nullish(),
});

const NetworkRef = z.looseObject({
  "name": z.string().describe("Name of the network").nullish(),
  "endpointRefs": z.array(EndpointRef).describe(
    "A list of endpoints that are exposed on this network.",
  ).nullish(),
});

const AutoScalingTrigger = z.looseObject({
  "kind": z.string().describe("The type of auto scaling trigger").nullish(),
});

const AutoScalingMechanism = z.looseObject({
  "kind": z.string().describe("The type of auto scaling mechanism.").nullish(),
});

const AutoScalingPolicy = z.looseObject({
  "name": z.string().describe("The name of the auto scaling policy.").nullish(),
  "trigger": AutoScalingTrigger.describe(
    "Determines when auto scaling operation will be invoked.",
  ).nullish(),
  "mechanism": AutoScalingMechanism.describe(
    "The mechanism that is used to scale when auto scaling operation is invoked.",
  ).nullish(),
});

const ServiceResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the resource.").nullish(),
  "osType": z.string().describe(
    "The operation system required by the code in service.",
  ).nullish(),
  "codePackages": z.array(ContainerCodePackageProperties).describe(
    "Describes the set of code packages that forms the service. A code package describes the container and the properties for running it. All the code packages are started together on the same host and share the same context (network, process etc.).",
  ).nullish(),
  "networkRefs": z.array(NetworkRef).describe(
    "The names of the private networks that this service needs to be part of.",
  ).nullish(),
  "diagnostics": DiagnosticsRef.describe(
    "Reference to sinks in DiagnosticsDescription.",
  ).nullish(),
  "description": z.string().describe(
    "User readable description of the service.",
  ).nullish(),
  "replicaCount": z.number().int().describe(
    "The number of replicas of the service to create. Defaults to 1 if not specified.",
  ).nullish(),
  "autoScalingPolicies": z.array(AutoScalingPolicy).describe(
    "Auto scaling policies",
  ).nullish(),
  "status": z.string().describe("Status of the service.").nullish(),
  "statusDetails": z.string().describe(
    "Gives additional information about the current status of the service.",
  ).nullish(),
  "healthState": z.string().describe(
    "Describes the health state of an application resource.",
  ).nullish(),
  "unhealthyEvaluation": z.string().describe(
    "When the service's health state is not 'Ok', this additional details from service fabric Health Manager for the user to know why the service is marked unhealthy.",
  ).nullish(),
});

const ServiceResourceDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified identifier for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "properties": ServiceResourceProperties.describe(
    "This type describes properties of a service resource.",
  ).nullish(),
});

const DiagnosticsSinkProperties = z.looseObject({
  "kind": z.string().describe("The kind of DiagnosticsSink.").nullish(),
  "name": z.string().describe(
    "Name of the sink. This value is referenced by DiagnosticsReferenceDescription",
  ).nullish(),
  "description": z.string().describe("A description of the sink.").nullish(),
});

const DiagnosticsDescription = z.looseObject({
  "sinks": z.array(DiagnosticsSinkProperties).describe(
    "List of supported sinks that can be referenced.",
  ).nullish(),
  "enabled": z.boolean().describe("Status of whether or not sinks are enabled.")
    .nullish(),
  "defaultSinkRefs": z.array(z.string()).describe(
    "The sinks to be used if diagnostics is enabled. Sink choices can be overridden at the service and code package level.",
  ).nullish(),
});

const ApplicationResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the resource.").nullish(),
  "description": z.string().describe(
    "User readable description of the application.",
  ).nullish(),
  "services": z.array(ServiceResourceDescription).describe(
    "Describes the services in the application. This property is used to create or modify services of the application. On get only the name of the service is returned. The service description can be obtained by querying for the service resource.",
  ).nullish(),
  "diagnostics": DiagnosticsDescription.describe(
    "Describes the diagnostics definition and usage for an application resource.",
  ).nullish(),
  "debugParams": z.string().describe(
    "Internal - used by Visual Studio to setup the debugging session on the local development environment.",
  ).nullish(),
  "serviceNames": z.array(z.string()).describe(
    "Names of the services in the application.",
  ).nullish(),
  "status": z.string().describe("Status of the application.").nullish(),
  "statusDetails": z.string().describe(
    "Gives additional information about the current status of the application.",
  ).nullish(),
  "healthState": z.string().describe(
    "Describes the health state of an application resource.",
  ).nullish(),
  "unhealthyEvaluation": z.string().describe(
    "When the application's health state is not 'Ok', this additional details from service fabric Health Manager for the user to know why the application is marked unhealthy.",
  ).nullish(),
});

const ApplicationResourceDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified identifier for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ApplicationResourceProperties.describe(
    "This type describes properties of an application resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ApplicationResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "name": z.string().describe(
    "Name of the application (path parameter applicationResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ApplicationResourcePropertiesInput.describe(
    "This type describes properties of an application resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabricMesh/applications. Registered at `@swamp/azure/servicefabricmesh/application`. */
export const model = {
  type: "@swamp/azure/servicefabricmesh/application",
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
        "Microsoft.ServiceFabricMesh/applications as last read from Azure",
      schema: ApplicationResourceDescription,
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
      description: "A application found by list, named from its ARM ID",
      schema: ApplicationResourceDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the application, or converge it to the definition (PUT is idempotent).",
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
        "Gets the information about the application resource with the given name. The information include the description and other properties of the application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the application resource identified by the name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List application resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
