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

// Auto-generated extension model for @swamp/azure/app/session-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/sessionPools.
 *
 * Container App session pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}",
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
      "2024-02-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}",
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
      "2024-02-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}",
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
      "2024-02-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}",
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
      "2024-02-02-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools",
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
      "2024-02-02-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.App/sessionPools",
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
      "2024-02-02-preview",
    ],
  },
  "fetchMcpServerCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}/fetchMcpServerCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
    ],
  },
  "rotateMcpServerCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}/rotateMcpServerCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "sessionPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/sessionPools/{sessionPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sessionPoolName": "name",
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
      "2024-02-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2025-01-01",
        null,
      ],
      [
        "location",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2025-01-01",
        null,
      ],
      [
        "properties.environmentId",
        "2025-01-01",
        null,
      ],
      [
        "properties.containerType",
        "2025-01-01",
        null,
      ],
      [
        "properties.poolManagementType",
        "2025-01-01",
        null,
      ],
      [
        "properties.scaleConfiguration",
        "2025-01-01",
        null,
      ],
      [
        "properties.scaleConfiguration.maxConcurrentSessions",
        "2025-01-01",
        null,
      ],
      [
        "properties.scaleConfiguration.readySessionInstances",
        "2025-01-01",
        null,
      ],
      [
        "properties.secrets",
        "2025-01-01",
        null,
      ],
      [
        "properties.secrets[].name",
        "2025-01-01",
        null,
      ],
      [
        "properties.secrets[].value",
        "2025-01-01",
        null,
      ],
      [
        "properties.dynamicPoolConfiguration",
        "2025-01-01",
        null,
      ],
      [
        "properties.dynamicPoolConfiguration.lifecycleConfiguration",
        "2025-01-01",
        null,
      ],
      [
        "properties.dynamicPoolConfiguration.lifecycleConfiguration.lifecycleType",
        "2025-01-01",
        null,
      ],
      [
        "properties.dynamicPoolConfiguration.lifecycleConfiguration.cooldownPeriodInSeconds",
        "2025-01-01",
        null,
      ],
      [
        "properties.dynamicPoolConfiguration.lifecycleConfiguration.maxAlivePeriodInSeconds",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.registryCredentials",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.registryCredentials.server",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.registryCredentials.username",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.registryCredentials.passwordSecretRef",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.registryCredentials.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].image",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].name",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].command",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].args",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].env",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].env[].name",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].env[].value",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].env[].secretRef",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].resources",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].resources.cpu",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].resources.memory",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes",
        "2026-07-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].type",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.host",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.httpHeaders",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.httpHeaders[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.httpHeaders[].value",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.path",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.port",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].httpGet.scheme",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].tcpSocket",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].tcpSocket.host",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].tcpSocket.port",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].failureThreshold",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].initialDelaySeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].periodSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].successThreshold",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].terminationGracePeriodSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.containers[].probes[].timeoutSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.ingress",
        "2025-01-01",
        null,
      ],
      [
        "properties.customContainerTemplate.ingress.targetPort",
        "2025-01-01",
        null,
      ],
      [
        "properties.sessionNetworkConfiguration",
        "2025-01-01",
        null,
      ],
      [
        "properties.sessionNetworkConfiguration.status",
        "2025-01-01",
        null,
      ],
      [
        "properties.managedIdentitySettings",
        "2025-01-01",
        null,
      ],
      [
        "properties.managedIdentitySettings[].identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.managedIdentitySettings[].lifecycle",
        "2025-01-01",
        null,
      ],
      [
        "properties.mcpServerSettings",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.mcpServerSettings.isMcpServerEnabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.mcpServerSettings.isMcpServerApiKeyDisabled",
        "2026-01-01",
        null,
      ],
      [
        "identity",
        "2025-01-01",
        null,
      ],
      [
        "identity.type",
        "2025-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScaleConfigurationInput = z.object({
  "maxConcurrentSessions": z.number().int().describe(
    "The maximum count of sessions at the same time.",
  ).nullish(),
  "readySessionInstances": z.number().int().describe(
    "The minimum count of ready session instances.",
  ).nullish(),
});

const SessionPoolSecretInput = z.object({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const LifecycleConfigurationInput = z.object({
  "lifecycleType": z.string().describe(
    "The lifecycle type of the session pool. Known values: Timed, OnContainerExit.",
  ).nullish(),
  "cooldownPeriodInSeconds": z.number().int().describe(
    "The cooldown period of a session in seconds when the lifecycle type is 'Timed'.",
  ).nullish(),
  "maxAlivePeriodInSeconds": z.number().int().describe(
    "The maximum alive period of a session in seconds when the lifecycle type is 'OnContainerExit'.",
  ).nullish(),
});

const DynamicPoolConfigurationInput = z.object({
  "lifecycleConfiguration": LifecycleConfigurationInput.describe(
    "The lifecycle configuration of a session in the dynamic session pool",
  ).nullish(),
});

const SessionRegistryCredentialsInput = z.object({
  "server": z.string().describe("Container registry server.").nullish(),
  "username": z.string().describe("Container registry username.").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the secret that contains the registry login password",
  ).nullish(),
  "identity": z.string().describe(
    "A Managed Identity to use to authenticate with Azure Container Registry. For user-assigned identities, use the full user-assigned identity Resource ID. For system-assigned identities, use 'system'",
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

const SessionContainerResourcesInput = z.object({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
});

const SessionProbeHttpGetHttpHeadersItemInput = z.object({
  "name": z.string().describe("The header field name"),
  "value": z.string().describe("The header field value"),
});

const SessionProbeHttpGetInput = z.object({
  "host": z.string().describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ).nullish(),
  "httpHeaders": z.array(SessionProbeHttpGetHttpHeadersItemInput).describe(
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

const SessionProbeTcpSocketInput = z.object({
  "host": z.string().describe(
    "Optional: Host name to connect to, defaults to the pod IP.",
  ).nullish(),
  "port": z.number().int().describe(
    "Number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ),
});

const SessionProbeInput = z.object({
  "type": z.string().describe(
    "Denotes the type of probe. Can be Liveness or Startup, Readiness probe is not supported in sessions. Type must be unique for each probe within the context of a list of probes (SessionProbes). Known values: Liveness, Startup.",
  ).nullish(),
  "httpGet": SessionProbeHttpGetInput.describe(
    "HTTPGet specifies the http request to perform.",
  ).nullish(),
  "tcpSocket": SessionProbeTcpSocketInput.describe(
    "TCPSocket specifies an action involving a TCP port. TCP hooks not yet supported.",
  ).nullish(),
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1. Maximum value is 10.",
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
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is an alpha field and requires enabling ProbeTerminationGracePeriod feature gate. Maximum value is 3600 seconds (1 hour)",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
});

const SessionContainerInput = z.object({
  "image": z.string().describe("Container image tag.").nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVarInput).describe(
    "Container environment variables.",
  ).nullish(),
  "resources": SessionContainerResourcesInput.describe(
    "Container resource requirements.",
  ).nullish(),
  "probes": z.array(SessionProbeInput).describe(
    "List of probes for the container.",
  ).nullish(),
});

const SessionIngressInput = z.object({
  "targetPort": z.number().int().describe(
    "Target port in containers for traffic from ingress",
  ).nullish(),
});

const CustomContainerTemplateInput = z.object({
  "registryCredentials": SessionRegistryCredentialsInput.describe(
    "Private container registry credentials for containers used by the sessions of the session pool.",
  ).nullish(),
  "containers": z.array(SessionContainerInput).describe(
    "List of container definitions for the sessions of the session pool.",
  ).nullish(),
  "ingress": SessionIngressInput.describe("Session pool ingress configuration.")
    .nullish(),
});

const SessionNetworkConfigurationInput = z.object({
  "status": z.string().describe(
    "Network status for the sessions. Known values: EgressEnabled, EgressDisabled.",
  ).nullish(),
});

const ManagedIdentitySettingInput = z.object({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Session Pool, or 'system' for system-assigned identity.",
  ),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Session Pool during which the Managed Identity should be available. Known values: None, Main.",
  ).nullish(),
});

const McpServerSettingsInput = z.object({
  "isMcpServerEnabled": z.boolean().describe(
    "Indicates whether the MCP server is enabled.",
  ).nullish(),
  "isMcpServerApiKeyDisabled": z.boolean().describe(
    "Indicates whether the MCP server API key is disabled.",
  ).nullish(),
});

const SessionPoolPropertiesInput = z.object({
  "environmentId": z.string().describe(
    "Resource ID of the session pool's environment. Set at create; cannot change.",
  ).nullish(),
  "containerType": z.string().describe(
    "The container type of the sessions. You can use your own container to build the session pool, or you can use a predefined container to run workload with specific language. Known values: CustomContainer, PythonLTS, Shell, NodeLTS.",
  ).nullish(),
  "poolManagementType": z.string().describe(
    "The pool management type of the session pool. Known values: Manual, Dynamic.",
  ).nullish(),
  "scaleConfiguration": ScaleConfigurationInput.describe(
    "The scale configuration of the session pool.",
  ).nullish(),
  "secrets": z.array(SessionPoolSecretInput).describe(
    "The secrets of the session pool.",
  ).nullish(),
  "dynamicPoolConfiguration": DynamicPoolConfigurationInput.describe(
    "The pool configuration if the poolManagementType is dynamic.",
  ).nullish(),
  "customContainerTemplate": CustomContainerTemplateInput.describe(
    "The custom container configuration if the containerType is CustomContainer.",
  ).nullish(),
  "sessionNetworkConfiguration": SessionNetworkConfigurationInput.describe(
    "The network configuration of the sessions in the session pool.",
  ).nullish(),
  "managedIdentitySettings": z.array(ManagedIdentitySettingInput).describe(
    "Optional settings for a Managed Identity that is assigned to the Session pool.",
  ).nullish(),
  "mcpServerSettings": McpServerSettingsInput.describe(
    "The MCP (Model Context Protocol) server settings of the session pool.",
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

const ScaleConfigurationCreate: z.ZodType = z.object({
  "maxConcurrentSessions": z.number().int().nullish(),
  "readySessionInstances": z.number().int().nullish(),
});

const SessionPoolSecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const LifecycleConfigurationCreate: z.ZodType = z.object({
  "lifecycleType": z.string().nullish(),
  "cooldownPeriodInSeconds": z.number().int().nullish(),
  "maxAlivePeriodInSeconds": z.number().int().nullish(),
});

const DynamicPoolConfigurationCreate: z.ZodType = z.object({
  "lifecycleConfiguration": LifecycleConfigurationCreate.nullish(),
});

const SessionRegistryCredentialsCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const EnvironmentVarCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const SessionContainerResourcesCreate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
});

const SessionProbeHttpGetHttpHeadersItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SessionProbeHttpGetCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "httpHeaders": z.array(SessionProbeHttpGetHttpHeadersItemCreate).nullish(),
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
  "scheme": z.string().nullish(),
});

const SessionProbeTcpSocketCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const SessionProbeCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "httpGet": SessionProbeHttpGetCreate.nullish(),
  "tcpSocket": SessionProbeTcpSocketCreate.nullish(),
  "failureThreshold": z.number().int().nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
});

const SessionContainerCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarCreate).nullish(),
  "resources": SessionContainerResourcesCreate.nullish(),
  "probes": z.array(SessionProbeCreate).nullish(),
});

const SessionIngressCreate: z.ZodType = z.object({
  "targetPort": z.number().int().nullish(),
});

const CustomContainerTemplateCreate: z.ZodType = z.object({
  "registryCredentials": SessionRegistryCredentialsCreate.nullish(),
  "containers": z.array(SessionContainerCreate).nullish(),
  "ingress": SessionIngressCreate.nullish(),
});

const SessionNetworkConfigurationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const ManagedIdentitySettingCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "lifecycle": z.string().nullish(),
});

const McpServerSettingsCreate: z.ZodType = z.object({
  "isMcpServerEnabled": z.boolean().nullish(),
  "isMcpServerApiKeyDisabled": z.boolean().nullish(),
});

const SessionPoolPropertiesCreate: z.ZodType = z.object({
  "environmentId": z.string().nullish(),
  "containerType": z.string().nullish(),
  "poolManagementType": z.string().nullish(),
  "scaleConfiguration": ScaleConfigurationCreate.nullish(),
  "secrets": z.array(SessionPoolSecretCreate).nullish(),
  "dynamicPoolConfiguration": DynamicPoolConfigurationCreate.nullish(),
  "customContainerTemplate": CustomContainerTemplateCreate.nullish(),
  "sessionNetworkConfiguration": SessionNetworkConfigurationCreate.nullish(),
  "managedIdentitySettings": z.array(ManagedIdentitySettingCreate).nullish(),
  "mcpServerSettings": McpServerSettingsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ScaleConfigurationUpdate: z.ZodType = z.object({
  "maxConcurrentSessions": z.number().int().nullish(),
  "readySessionInstances": z.number().int().nullish(),
});

const SessionPoolSecretUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const LifecycleConfigurationUpdate: z.ZodType = z.object({
  "lifecycleType": z.string().nullish(),
  "cooldownPeriodInSeconds": z.number().int().nullish(),
  "maxAlivePeriodInSeconds": z.number().int().nullish(),
});

const DynamicPoolConfigurationUpdate: z.ZodType = z.object({
  "lifecycleConfiguration": LifecycleConfigurationUpdate.nullish(),
});

const SessionRegistryCredentialsUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const EnvironmentVarUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const SessionContainerResourcesUpdate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
});

const SessionProbeHttpGetHttpHeadersItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SessionProbeHttpGetUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "httpHeaders": z.array(SessionProbeHttpGetHttpHeadersItemUpdate).nullish(),
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
  "scheme": z.string().nullish(),
});

const SessionProbeTcpSocketUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const SessionProbeUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "httpGet": SessionProbeHttpGetUpdate.nullish(),
  "tcpSocket": SessionProbeTcpSocketUpdate.nullish(),
  "failureThreshold": z.number().int().nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
});

const SessionContainerUpdate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarUpdate).nullish(),
  "resources": SessionContainerResourcesUpdate.nullish(),
  "probes": z.array(SessionProbeUpdate).nullish(),
});

const SessionIngressUpdate: z.ZodType = z.object({
  "targetPort": z.number().int().nullish(),
});

const CustomContainerTemplateUpdate: z.ZodType = z.object({
  "registryCredentials": SessionRegistryCredentialsUpdate.nullish(),
  "containers": z.array(SessionContainerUpdate).nullish(),
  "ingress": SessionIngressUpdate.nullish(),
});

const SessionNetworkConfigurationUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const SessionPoolUpdatablePropertiesPropertiesUpdate: z.ZodType = z.object({
  "scaleConfiguration": ScaleConfigurationUpdate.nullish(),
  "secrets": z.array(SessionPoolSecretUpdate).nullish(),
  "dynamicPoolConfiguration": DynamicPoolConfigurationUpdate.nullish(),
  "customContainerTemplate": CustomContainerTemplateUpdate.nullish(),
  "sessionNetworkConfiguration": SessionNetworkConfigurationUpdate.nullish(),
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

const ScaleConfiguration = z.looseObject({
  "maxConcurrentSessions": z.number().int().describe(
    "The maximum count of sessions at the same time.",
  ).nullish(),
  "readySessionInstances": z.number().int().describe(
    "The minimum count of ready session instances.",
  ).nullish(),
});

const SessionPoolSecret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const LifecycleConfiguration = z.looseObject({
  "lifecycleType": z.string().describe(
    "The lifecycle type of the session pool.",
  ).nullish(),
  "cooldownPeriodInSeconds": z.number().int().describe(
    "The cooldown period of a session in seconds when the lifecycle type is 'Timed'.",
  ).nullish(),
  "maxAlivePeriodInSeconds": z.number().int().describe(
    "The maximum alive period of a session in seconds when the lifecycle type is 'OnContainerExit'.",
  ).nullish(),
});

const DynamicPoolConfiguration = z.looseObject({
  "lifecycleConfiguration": LifecycleConfiguration.describe(
    "The lifecycle configuration of a session in the dynamic session pool",
  ).nullish(),
});

const SessionRegistryCredentials = z.looseObject({
  "server": z.string().describe("Container registry server.").nullish(),
  "username": z.string().describe("Container registry username.").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the secret that contains the registry login password",
  ).nullish(),
  "identity": z.string().describe(
    "A Managed Identity to use to authenticate with Azure Container Registry. For user-assigned identities, use the full user-assigned identity Resource ID. For system-assigned identities, use 'system'",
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

const SessionContainerResources = z.looseObject({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
});

const SessionProbeHttpGetHttpHeadersItem = z.looseObject({
  "name": z.string().describe("The header field name").nullish(),
  "value": z.string().describe("The header field value").nullish(),
});

const SessionProbeHttpGet = z.looseObject({
  "host": z.string().describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ).nullish(),
  "httpHeaders": z.array(SessionProbeHttpGetHttpHeadersItem).describe(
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

const SessionProbeTcpSocket = z.looseObject({
  "host": z.string().describe(
    "Optional: Host name to connect to, defaults to the pod IP.",
  ).nullish(),
  "port": z.number().int().describe(
    "Number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ).nullish(),
});

const SessionProbe = z.looseObject({
  "type": z.string().describe(
    "Denotes the type of probe. Can be Liveness or Startup, Readiness probe is not supported in sessions. Type must be unique for each probe within the context of a list of probes (SessionProbes).",
  ).nullish(),
  "httpGet": SessionProbeHttpGet.describe(
    "HTTPGet specifies the http request to perform.",
  ).nullish(),
  "tcpSocket": SessionProbeTcpSocket.describe(
    "TCPSocket specifies an action involving a TCP port. TCP hooks not yet supported.",
  ).nullish(),
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1. Maximum value is 10.",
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
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is an alpha field and requires enabling ProbeTerminationGracePeriod feature gate. Maximum value is 3600 seconds (1 hour)",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
});

const SessionContainer = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": SessionContainerResources.describe(
    "Container resource requirements.",
  ).nullish(),
  "probes": z.array(SessionProbe).describe("List of probes for the container.")
    .nullish(),
});

const SessionIngress = z.looseObject({
  "targetPort": z.number().int().describe(
    "Target port in containers for traffic from ingress",
  ).nullish(),
});

const CustomContainerTemplate = z.looseObject({
  "registryCredentials": SessionRegistryCredentials.describe(
    "Private container registry credentials for containers used by the sessions of the session pool.",
  ).nullish(),
  "containers": z.array(SessionContainer).describe(
    "List of container definitions for the sessions of the session pool.",
  ).nullish(),
  "ingress": SessionIngress.describe("Session pool ingress configuration.")
    .nullish(),
});

const SessionNetworkConfiguration = z.looseObject({
  "status": z.string().describe("Network status for the sessions.").nullish(),
});

const TemplatePoolStatus = z.looseObject({
  "expectedCount": z.number().int().describe(
    "The expected count of pods in this pool",
  ).nullish(),
  "readyCount": z.number().int().describe(
    "The ready count of pods in this pool",
  ).nullish(),
  "pendingCount": z.number().int().describe(
    "The pending count of pods in this pool",
  ).nullish(),
  "imagePullFailCount": z.number().int().describe(
    "The image pull fail count of pods in this pool",
  ).nullish(),
  "crashCount": z.number().int().describe(
    "The crash count of pods in this pool",
  ).nullish(),
  "allocatedCount": z.number().int().describe(
    "The allocated count of pods in this pool",
  ).nullish(),
});

const TemplateStatus = z.looseObject({
  "details": z.string().describe("The detailed status of this template.")
    .nullish(),
  "createdTime": z.string().describe("The creation time of this template.")
    .nullish(),
  "status": TemplatePoolStatus.describe("The status of this template.")
    .nullish(),
  "containers": z.array(SessionContainer).describe(
    "List of container definitions for the sessions of this template.",
  ).nullish(),
  "ingress": SessionIngress.describe(
    "Session pool ingress configuration of this template.",
  ).nullish(),
});

const TemplateUpdateStatus = z.looseObject({
  "activeTemplate": TemplateStatus.describe(
    "The status of the current active template.",
  ).nullish(),
  "desiredTemplate": TemplateStatus.describe(
    "The status of the desired template during session pool update.",
  ).nullish(),
});

const ManagedIdentitySetting = z.looseObject({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Session Pool, or 'system' for system-assigned identity.",
  ).nullish(),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Session Pool during which the Managed Identity should be available.",
  ).nullish(),
});

const McpServerSettings = z.looseObject({
  "isMcpServerEnabled": z.boolean().describe(
    "Indicates whether the MCP server is enabled.",
  ).nullish(),
  "isMcpServerApiKeyDisabled": z.boolean().describe(
    "Indicates whether the MCP server API key is disabled.",
  ).nullish(),
  "mcpServerEndpoint": z.string().describe("The endpoint of the MCP server.")
    .nullish(),
});

const SessionPoolProperties = z.looseObject({
  "environmentId": z.string().describe(
    "Resource ID of the session pool's environment.",
  ).nullish(),
  "containerType": z.string().describe(
    "The container type of the sessions. You can use your own container to build the session pool, or you can use a predefined container to run workload with specific language.",
  ).nullish(),
  "poolManagementType": z.string().describe(
    "The pool management type of the session pool.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes the session pool is using.",
  ).nullish(),
  "scaleConfiguration": ScaleConfiguration.describe(
    "The scale configuration of the session pool.",
  ).nullish(),
  "secrets": z.array(SessionPoolSecret).describe(
    "The secrets of the session pool.",
  ).nullish(),
  "dynamicPoolConfiguration": DynamicPoolConfiguration.describe(
    "The pool configuration if the poolManagementType is dynamic.",
  ).nullish(),
  "customContainerTemplate": CustomContainerTemplate.describe(
    "The custom container configuration if the containerType is CustomContainer.",
  ).nullish(),
  "sessionNetworkConfiguration": SessionNetworkConfiguration.describe(
    "The network configuration of the sessions in the session pool.",
  ).nullish(),
  "templateUpdateStatus": TemplateUpdateStatus.describe(
    "The template status of the session pool, showing active template, or desired template during session pool update. This is only available if the containerType is CustomContainer.",
  ).nullish(),
  "poolManagementEndpoint": z.string().describe(
    "The endpoint to manage the pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the session pool.",
  ).nullish(),
  "managedIdentitySettings": z.array(ManagedIdentitySetting).describe(
    "Optional settings for a Managed Identity that is assigned to the Session pool.",
  ).nullish(),
  "mcpServerSettings": McpServerSettings.describe(
    "The MCP (Model Context Protocol) server settings of the session pool.",
  ).nullish(),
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

const SessionPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the session pool.").nullish(),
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
  "properties": SessionPoolProperties.describe(
    "Container App session pool resource specific properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SessionPoolPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": SessionPoolUpdatablePropertiesPropertiesUpdate.nullish(),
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
    "Name of the session-pool (path parameter sessionPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "environmentId": z.string().describe(
      "Resource ID of the session pool's environment. Set at create; cannot change.",
    ).nullish(),
    "containerType": z.string().describe(
      "The container type of the sessions. You can use your own container to build the session pool, or you can use a predefined container to run workload with specific language. Known values: CustomContainer, PythonLTS, Shell, NodeLTS.",
    ).nullish(),
    "poolManagementType": z.string().describe(
      "The pool management type of the session pool. Known values: Manual, Dynamic.",
    ).nullish(),
    "scaleConfiguration": ScaleConfigurationInput.describe(
      "The scale configuration of the session pool.",
    ).nullish(),
    "secrets": z.array(SessionPoolSecretInput).describe(
      "The secrets of the session pool.",
    ).nullish(),
    "dynamicPoolConfiguration": DynamicPoolConfigurationInput.describe(
      "The pool configuration if the poolManagementType is dynamic.",
    ).nullish(),
    "customContainerTemplate": CustomContainerTemplateInput.describe(
      "The custom container configuration if the containerType is CustomContainer.",
    ).nullish(),
    "sessionNetworkConfiguration": SessionNetworkConfigurationInput.describe(
      "The network configuration of the sessions in the session pool.",
    ).nullish(),
    "managedIdentitySettings": z.array(ManagedIdentitySettingInput).describe(
      "Optional settings for a Managed Identity that is assigned to the Session pool.",
    ).nullish(),
    "mcpServerSettings": McpServerSettingsInput.describe(
      "The MCP (Model Context Protocol) server settings of the session pool.",
    ).nullish(),
  }).describe("Container App session pool resource specific properties")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/sessionPools. Registered at `@swamp/azure/app/session-pool`. */
export const model = {
  type: "@swamp/azure/app/session-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.App/sessionPools as last read from Azure",
      schema: SessionPool,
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
      description: "A session-pool found by list, named from its ARM ID",
      schema: SessionPool,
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
        "Create the session-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a session pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the session-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a session pool using JSON merge patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the session pool with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List session-pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "fetchMcpServerCredentials": {
      description: "Fetch the MCP server credentials of a session pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchMcpServerCredentials"],
          "fetchMcpServerCredentials",
          args,
          true,
          "secretResult",
        ),
    },
    "rotateMcpServerCredentials": {
      description:
        "Rotate and fetch the rotated MCP server credentials of a session pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateMcpServerCredentials"],
          "rotateMcpServerCredentials",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
