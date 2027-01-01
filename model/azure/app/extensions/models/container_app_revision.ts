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

// Auto-generated extension model for @swamp/azure/app/container-app-revision
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/revisions.
 *
 * Container App Revision.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}",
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
  "list:listRevisions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions",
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
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "activateRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/activate",
    "lro": false,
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
  "deactivateRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/deactivate",
    "lro": false,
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
  "restartRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/restart",
    "lro": false,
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
  "invokeFunctionsHost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/providers/Microsoft.App/functions/{functionAppName}/invoke",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
    "pathArgs": {
      "functionAppName": "functionAppName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/revisions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
      "revisionName": "name",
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
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const RevisionProperties = z.looseObject({
  "createdTime": z.string().describe(
    "Timestamp describing when the revision was created\nby controller",
  ).nullish(),
  "lastActiveTime": z.string().describe(
    "Timestamp describing when the revision was last active. Only meaningful when revision is inactive",
  ).nullish(),
  "fqdn": z.string().describe("Fully qualified domain name of the revision")
    .nullish(),
  "template": Template.describe(
    "Container App Revision Template with all possible settings and the\ndefaults if user did not provide them. The defaults are populated\nas they were at the creation time",
  ).nullish(),
  "active": z.boolean().describe("Boolean describing if the Revision is Active")
    .nullish(),
  "replicas": z.number().int().describe(
    "Number of pods currently running for this revision",
  ).nullish(),
  "trafficWeight": z.number().int().describe(
    "Traffic weight assigned to this revision",
  ).nullish(),
  "labels": z.array(z.string()).describe(
    "List of labels assigned to this revision.",
  ).nullish(),
  "provisioningError": z.string().describe(
    "Optional Field - Platform Error Message",
  ).nullish(),
  "healthState": z.string().describe("Current health State of the revision")
    .nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning State of the revision",
  ).nullish(),
  "runningState": z.string().describe("Current running state of the revision")
    .nullish(),
});

const Revision = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Container App Revision.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RevisionProperties.describe(
    "Revision resource specific properties",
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
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
  "name": z.string().describe(
    "Name of the container-app-revision (path parameter revisionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.App/containerApps/revisions. Registered at `@swamp/azure/app/container-app-revision`. */
export const model = {
  type: "@swamp/azure/app/container-app-revision",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, containerAppName, name",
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
        "Microsoft.App/containerApps/revisions as last read from Azure",
      schema: Revision,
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
        "A container-app-revision found by list, named from its ARM ID",
      schema: Revision,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a revision of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-revision is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List container-app-revision resources; each is stored as an item named from its ARM ID. Operations: listRevisions.",
      arguments: z.object({
        listOperation: z.enum(["listRevisions"]).default("listRevisions")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
    "activateRevision": {
      description: "Activates a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["activateRevision"],
          "activateRevision",
          args,
          true,
        ),
    },
    "deactivateRevision": {
      description: "Deactivates a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deactivateRevision"],
          "deactivateRevision",
          args,
          true,
        ),
    },
    "restartRevision": {
      description: "Restarts a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartRevision"],
          "restartRevision",
          args,
          true,
        ),
    },
    "invokeFunctionsHost": {
      description:
        "Proxies a Functions host call to the function app backed by the container app.",
      arguments: z.object({
        "functionAppName": z.string().describe(
          "Path parameter functionAppName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeFunctionsHost"],
          "invokeFunctionsHost",
          args,
          true,
        ),
    },
  },
};
