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

// Auto-generated extension model for @swamp/azure/servicefabricmesh/application-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabricMesh/applications/services.
 *
 * Gets the information about the service resource with the given name. The information include the description and other properties of the service.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}/services/{serviceResourceName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}/services",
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
    "resourceType": "applications/services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/applications/{applicationResourceName}/services/{serviceResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applicationResourceName": "applicationResourceName",
      "serviceResourceName": "name",
    },
    "knownApiVersions": [
      "2018-09-01-preview",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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
  "applicationResourceName": z.string().describe(
    "Path parameter applicationResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the application-service (path parameter serviceResourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ServiceFabricMesh/applications/services. Registered at `@swamp/azure/servicefabricmesh/application-service`. */
export const model = {
  type: "@swamp/azure/servicefabricmesh/application-service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, applicationResourceName, name",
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
        "Microsoft.ServiceFabricMesh/applications/services as last read from Azure",
      schema: ServiceResourceDescription,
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
      description: "A application-service found by list, named from its ARM ID",
      schema: ServiceResourceDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the information about the service resource with the given name. The information include the description and other properties of the service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the application-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List application-service resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
