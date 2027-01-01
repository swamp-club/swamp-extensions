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

// Auto-generated extension model for @swamp/azure/app/job-detector-property
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/jobs/detectorProperties.
 *
 * Container App Job
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/detectorProperties/{apiName}",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "jobs/detectorProperties",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/detectorProperties/{apiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "jobName",
      "apiName": "name",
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

const JobConfigurationManualTriggerConfig = z.looseObject({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
  ).nullish(),
});

const JobConfigurationScheduleTriggerConfig = z.looseObject({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "cronExpression": z.string().describe(
    'Cron formatted repeating schedule ("* * * * *") of a Cron Job.',
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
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

const JobScaleRule = z.looseObject({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "type": z.string().describe(
    "Type of the scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "Metadata properties to describe the scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the job, or 'system' for system-assigned identity.",
  ).nullish(),
});

const JobScale = z.looseObject({
  "pollingInterval": z.number().int().describe(
    "Interval to check each event source in seconds. Defaults to 30s",
  ).nullish(),
  "minExecutions": z.number().int().describe(
    "Minimum number of job executions that are created for a trigger, default 0",
  ).nullish(),
  "maxExecutions": z.number().int().describe(
    "Maximum number of job executions that are created for a trigger, default 100.",
  ).nullish(),
  "rules": z.array(JobScaleRule).describe("Scaling rules.").nullish(),
});

const JobConfigurationEventTriggerConfig = z.looseObject({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
  ).nullish(),
  "scale": JobScale.describe("Scaling configurations for event driven jobs.")
    .nullish(),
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

const IdentitySettings = z.looseObject({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Container App during which the Managed Identity should be available.",
  ).nullish(),
});

const JobConfiguration = z.looseObject({
  "secrets": z.array(Secret).describe(
    "Collection of secrets used by a Container Apps Job",
  ).nullish(),
  "triggerType": z.string().describe("Trigger type of the job").nullish(),
  "replicaTimeout": z.number().int().describe(
    "Maximum number of seconds a replica is allowed to run.",
  ).nullish(),
  "replicaRetryLimit": z.number().int().describe(
    "Maximum number of retries before failing the job.",
  ).nullish(),
  "manualTriggerConfig": JobConfigurationManualTriggerConfig.describe(
    "Manual trigger configuration for a single execution job. Properties replicaCompletionCount and parallelism would be set to 1 by default",
  ).nullish(),
  "scheduleTriggerConfig": JobConfigurationScheduleTriggerConfig.describe(
    'Cron formatted repeating trigger schedule ("* * * * *") for cronjobs. Properties completions and parallelism would be set to 1 by default',
  ).nullish(),
  "eventTriggerConfig": JobConfigurationEventTriggerConfig.describe(
    "Trigger configuration of an event driven job.",
  ).nullish(),
  "registries": z.array(RegistryCredentials).describe(
    "Collection of private container registry credentials used by a Container apps job",
  ).nullish(),
  "identitySettings": z.array(IdentitySettings).describe(
    "Optional settings for Managed Identities that are assigned to the Container App Job. If a Managed Identity is not specified here, default settings will be used.",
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

const JobTemplate = z.looseObject({
  "initContainers": z.array(InitContainer).describe(
    "List of specialized containers that run before app containers.",
  ).nullish(),
  "containers": z.array(Container).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "volumes": z.array(Volume).describe(
    "List of volume definitions for the Container App.",
  ).nullish(),
});

const JobProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Container Apps Job.",
  ).nullish(),
  "runningState": z.string().describe("Current running state of the job")
    .nullish(),
  "environmentId": z.string().describe("Resource ID of environment.").nullish(),
  "workloadProfileName": z.string().describe(
    "Workload profile name to pin for container apps job execution.",
  ).nullish(),
  "configuration": JobConfiguration.describe(
    "Container Apps Job configuration properties.",
  ).nullish(),
  "template": JobTemplate.describe("Container Apps job definition.").nullish(),
  "outboundIpAddresses": z.array(z.string()).describe(
    "Outbound IP Addresses of a container apps job.",
  ).nullish(),
  "eventStreamEndpoint": z.string().describe(
    "The endpoint of the eventstream of the container apps job.",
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

const Job = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Job Name").nullish(),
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
  "properties": JobProperties.describe(
    "Container Apps Job resource specific properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The complex type of the extended location.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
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
  "jobName": z.string().describe("Path parameter jobName.").optional(),
  "name": z.string().describe(
    "Name of the job-detector-property (path parameter apiName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.App/jobs/detectorProperties. Registered at `@swamp/azure/app/job-detector-property`. */
export const model = {
  type: "@swamp/azure/app/job-detector-property",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, jobName, name",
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
        "Microsoft.App/jobs/detectorProperties as last read from Azure",
      schema: Job,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the properties for a given Container App Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job-detector-property is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
