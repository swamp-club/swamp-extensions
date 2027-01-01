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

// Auto-generated extension model for @swamp/azure/containerinstance/container-group-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerInstance/containerGroupProfiles.
 *
 * A container group profile object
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles/{containerGroupProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles/{containerGroupProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles/{containerGroupProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles/{containerGroupProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/containerGroupProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "containerGroupProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroupProfiles/{containerGroupProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerGroupProfileName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.sku",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryptionProperties",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryptionProperties.vaultBaseUrl",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyName",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyVersion",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryptionProperties.identity",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.image",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.command",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.ports",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.ports[].protocol",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.ports[].port",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.environmentVariables",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.environmentVariables[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.environmentVariables[].value",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.environmentVariables[].secureValue",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.environmentVariables[].secureValueReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests.memoryInGB",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests.cpu",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests.gpu",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests.gpu.count",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.requests.gpu.sku",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits.memoryInGB",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits.cpu",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits.gpu",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits.gpu.count",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.resources.limits.gpu.sku",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.volumeMounts",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.volumeMounts[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.volumeMounts[].mountPath",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.volumeMounts[].readOnly",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.exec",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.exec.command",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.path",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.port",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.scheme",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.httpHeaders",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.httpHeaders[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.httpGet.httpHeaders[].value",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.initialDelaySeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.periodSeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.failureThreshold",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.successThreshold",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.livenessProbe.timeoutSeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.exec",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.exec.command",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.path",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.port",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.scheme",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.httpHeaders",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.httpHeaders[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.httpGet.httpHeaders[].value",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.initialDelaySeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.periodSeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.failureThreshold",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.successThreshold",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.readinessProbe.timeoutSeconds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.privileged",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.allowPrivilegeEscalation",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.capabilities",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.capabilities.add",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.capabilities.drop",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.runAsGroup",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.runAsUser",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.securityContext.seccompProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.configMap",
        "2025-09-01",
        null,
      ],
      [
        "properties.containers[].properties.configMap.keyValuePairs",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.image",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.command",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.environmentVariables",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.environmentVariables[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.environmentVariables[].value",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.environmentVariables[].secureValue",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.environmentVariables[].secureValueReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.volumeMounts",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.volumeMounts[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.volumeMounts[].mountPath",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.volumeMounts[].readOnly",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.privileged",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.allowPrivilegeEscalation",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.capabilities",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.capabilities.add",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.capabilities.drop",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.runAsGroup",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.runAsUser",
        "2025-09-01",
        null,
      ],
      [
        "properties.initContainers[].properties.securityContext.seccompProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].properties.extensionType",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].properties.version",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].properties.settings",
        "2025-09-01",
        null,
      ],
      [
        "properties.extensions[].properties.protectedSettings",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].server",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].username",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].password",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].passwordReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].identity",
        "2025-09-01",
        null,
      ],
      [
        "properties.imageRegistryCredentials[].identityUrl",
        "2025-09-01",
        null,
      ],
      [
        "properties.restartPolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.shutdownGracePeriod",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.ports",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.ports[].protocol",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.ports[].port",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.type",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.ip",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.dnsNameLabel",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipAddress.autoGeneratedDomainNameLabelScope",
        "2025-09-01",
        null,
      ],
      [
        "properties.timeToLive",
        "2025-09-01",
        null,
      ],
      [
        "properties.osType",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.shareName",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.readOnly",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.storageAccountName",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.storageAccountKey",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.storageAccountKeyReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].azureFile.userManagedIdentityClientId",
        "2026-07-01",
        null,
      ],
      [
        "properties.volumes[].emptyDir",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].secret",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].secretReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].gitRepo",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].gitRepo.directory",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].gitRepo.repository",
        "2025-09-01",
        null,
      ],
      [
        "properties.volumes[].gitRepo.revision",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics.workspaceId",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics.workspaceKey",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics.logType",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics.metadata",
        "2025-09-01",
        null,
      ],
      [
        "properties.diagnostics.logAnalytics.workspaceResourceId",
        "2025-09-01",
        null,
      ],
      [
        "properties.priority",
        "2025-09-01",
        null,
      ],
      [
        "properties.confidentialComputeProperties",
        "2025-09-01",
        null,
      ],
      [
        "properties.confidentialComputeProperties.ccePolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.privileged",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.allowPrivilegeEscalation",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.capabilities",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.capabilities.add",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.capabilities.drop",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.runAsGroup",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.runAsUser",
        "2025-09-01",
        null,
      ],
      [
        "properties.securityContext.seccompProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.useKrypton",
        "2025-09-01",
        null,
      ],
      [
        "tags",
        "2025-09-01",
        null,
      ],
      [
        "location",
        "2025-09-01",
        null,
      ],
      [
        "zones",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EncryptionPropertiesInput = z.object({
  "vaultBaseUrl": z.string().describe("The keyvault base url."),
  "keyName": z.string().describe("The encryption key name."),
  "keyVersion": z.string().describe("The encryption key version."),
  "identity": z.string().describe("The keyvault managed identity.").nullish(),
});

const ContainerPortInput = z.object({
  "protocol": z.string().describe(
    "The protocol associated with the port. Known values: TCP, UDP.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port number exposed within the container group.",
  ),
});

const EnvironmentVariableInput = z.object({
  "name": z.string().describe("The name of the environment variable."),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
  "secureValue": z.string().meta({ sensitive: true }).describe(
    "The value of the secure environment variable.",
  ).nullish(),
  "secureValueReference": z.string().describe(
    "The reference of the secure environment variable.",
  ).nullish(),
});

const GpuResourceInput = z.object({
  "count": z.number().int().describe("The count of the GPU resource."),
  "sku": z.string().describe(
    "The SKU of the GPU resource. Known values: K80, P100, V100.",
  ),
});

const ResourceRequestsInput = z.object({
  "memoryInGB": z.number().describe(
    "The memory request in GB of this container instance.",
  ),
  "cpu": z.number().describe("The CPU request of this container instance."),
  "gpu": GpuResourceInput.describe(
    "The GPU request of this container instance.",
  ).nullish(),
});

const ResourceLimitsInput = z.object({
  "memoryInGB": z.number().describe(
    "The memory limit in GB of this container instance.",
  ).nullish(),
  "cpu": z.number().describe("The CPU limit of this container instance.")
    .nullish(),
  "gpu": GpuResourceInput.describe("The GPU limit of this container instance.")
    .nullish(),
});

const ResourceRequirementsInput = z.object({
  "requests": ResourceRequestsInput.describe(
    "The resource requests of this container instance.",
  ),
  "limits": ResourceLimitsInput.describe(
    "The resource limits of this container instance.",
  ).nullish(),
});

const VolumeMountInput = z.object({
  "name": z.string().describe("The name of the volume mount."),
  "mountPath": z.string().describe(
    "The path within the container where the volume should be mounted. Must not contain colon (:).",
  ),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume mount is read-only.",
  ).nullish(),
});

const ContainerExecInput = z.object({
  "command": z.array(z.string()).describe(
    "The commands to execute within the container.",
  ).nullish(),
});

const HttpHeaderInput = z.object({
  "name": z.string().describe("The header name.").nullish(),
  "value": z.string().describe("The header value.").nullish(),
});

const ContainerHttpGetInput = z.object({
  "path": z.string().describe("The path to probe.").nullish(),
  "port": z.number().int().describe("The port number to probe."),
  "scheme": z.string().describe("The scheme. Known values: http, https.")
    .nullish(),
  "httpHeaders": z.array(HttpHeaderInput).describe("The HTTP headers.")
    .nullish(),
});

const ContainerProbeInput = z.object({
  "exec": ContainerExecInput.describe("The execution command to probe")
    .nullish(),
  "httpGet": ContainerHttpGetInput.describe("The Http Get settings to probe")
    .nullish(),
  "initialDelaySeconds": z.number().int().describe("The initial delay seconds.")
    .nullish(),
  "periodSeconds": z.number().int().describe("The period seconds.").nullish(),
  "failureThreshold": z.number().int().describe("The failure threshold.")
    .nullish(),
  "successThreshold": z.number().int().describe("The success threshold.")
    .nullish(),
  "timeoutSeconds": z.number().int().describe("The timeout seconds.").nullish(),
});

const SecurityContextCapabilitiesDefinitionInput = z.object({
  "add": z.array(z.string()).describe(
    "The capabilities to add to the container.",
  ).nullish(),
  "drop": z.array(z.string()).describe(
    "The capabilities to drop from the container.",
  ).nullish(),
});

const SecurityContextDefinitionInput = z.object({
  "privileged": z.boolean().describe(
    "The flag to determine if the container permissions is elevated to Privileged.",
  ).nullish(),
  "allowPrivilegeEscalation": z.boolean().describe(
    "A boolean value indicating whether the init process can elevate its privileges",
  ).nullish(),
  "capabilities": SecurityContextCapabilitiesDefinitionInput.describe(
    "The capabilities to add or drop from a container.",
  ).nullish(),
  "runAsGroup": z.number().int().describe(
    "Sets the User GID for the container.",
  ).nullish(),
  "runAsUser": z.number().int().describe("Sets the User UID for the container.")
    .nullish(),
  "seccompProfile": z.string().describe(
    "a base64 encoded string containing the contents of the JSON in the seccomp profile",
  ).nullish(),
});

const ConfigMapInput = z.object({
  "keyValuePairs": z.record(z.string(), z.string().nullable()).describe(
    "The key value pairs dictionary in the config map.",
  ).nullish(),
});

const ContainerPropertiesInput = z.object({
  "image": z.string().describe(
    "The name of the image used to create the container instance.",
  ).nullish(),
  "command": z.array(z.string()).describe(
    "The commands to execute within the container instance in exec form.",
  ).nullish(),
  "ports": z.array(ContainerPortInput).describe(
    "The exposed ports on the container instance.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariableInput).describe(
    "The environment variables to set in the container instance.",
  ).nullish(),
  "resources": ResourceRequirementsInput.describe(
    "The resource requirements of the container instance.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMountInput).describe(
    "The volume mounts available to the container instance.",
  ).nullish(),
  "livenessProbe": ContainerProbeInput.describe("The liveness probe.")
    .nullish(),
  "readinessProbe": ContainerProbeInput.describe("The readiness probe.")
    .nullish(),
  "securityContext": SecurityContextDefinitionInput.describe(
    "The container security properties.",
  ).nullish(),
  "configMap": ConfigMapInput.describe("The config map.").nullish(),
});

const ContainerInput = z.object({
  "name": z.string().describe(
    "The user-provided name of the container instance.",
  ),
  "properties": ContainerPropertiesInput.describe(
    "The properties of the container instance.",
  ),
});

const InitContainerPropertiesDefinitionInput = z.object({
  "image": z.string().describe("The image of the init container.").nullish(),
  "command": z.array(z.string()).describe(
    "The command to execute within the init container in exec form.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariableInput).describe(
    "The environment variables to set in the init container.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMountInput).describe(
    "The volume mounts available to the init container.",
  ).nullish(),
  "securityContext": SecurityContextDefinitionInput.describe(
    "The container security properties.",
  ).nullish(),
});

const InitContainerDefinitionInput = z.object({
  "name": z.string().describe("The name for the init container."),
  "properties": InitContainerPropertiesDefinitionInput.describe(
    "The properties for the init container.",
  ),
});

const DeploymentExtensionSpecPropertiesInput = z.object({
  "extensionType": z.string().describe("Type of extension to be added."),
  "version": z.string().describe("Version of the extension being used."),
  "settings": z.unknown().describe("Settings for the extension.").nullish(),
  "protectedSettings": z.unknown().describe(
    "Protected settings for the extension.",
  ).nullish(),
});

const DeploymentExtensionSpecInput = z.object({
  "name": z.string().describe("Name of the extension."),
  "properties": DeploymentExtensionSpecPropertiesInput.describe(
    "Extension specific properties",
  ).nullish(),
});

const ImageRegistryCredentialInput = z.object({
  "server": z.string().describe(
    'The Docker image registry server without a protocol such as "http" and "https".',
  ),
  "username": z.string().describe("The username for the private registry.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the private registry.",
  ).nullish(),
  "passwordReference": z.string().describe(
    "The reference for the private registry password.",
  ).nullish(),
  "identity": z.string().describe("The identity for the private registry.")
    .nullish(),
  "identityUrl": z.string().describe(
    "The identity URL for the private registry.",
  ).nullish(),
});

const PortInput = z.object({
  "protocol": z.string().describe(
    "The protocol associated with the port. Known values: TCP, UDP.",
  ).nullish(),
  "port": z.number().int().describe("The port number."),
});

const IpAddressInput = z.object({
  "ports": z.array(PortInput).describe(
    "The list of ports exposed on the container group.",
  ),
  "type": z.string().describe(
    "Specifies if the IP is exposed to the public internet or private VNET. Known values: Public, Private.",
  ),
  "ip": z.string().describe("The IP exposed to the public internet.").nullish(),
  "dnsNameLabel": z.string().describe("The Dns name label for the IP.")
    .nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "The value representing the security enum. The 'Unsecure' value is the default value if not selected and means the object's domain name label is not secured against subdomain takeover. The 'TenantReuse' value is the default value if selected and means the object's domain name label can be reused within the same tenant. The 'SubscriptionReuse' value means the object's domain name label can be reused within the same subscription. The 'ResourceGroupReuse' value means the object's domain name label can be reused within the same resource group. The 'NoReuse' value means the object's domain name label cannot be reused within the same resource group, subscription, or tenant. Known values: Unsecure, TenantReuse, SubscriptionReuse, ResourceGroupReuse, Noreuse.",
  ).nullish(),
});

const AzureFileVolumeInput = z.object({
  "shareName": z.string().describe(
    "The name of the Azure File share to be mounted as a volume.",
  ),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the Azure File shared mounted as a volume is read-only.",
  ).nullish(),
  "storageAccountName": z.string().describe(
    "The name of the storage account that contains the Azure File share.",
  ),
  "storageAccountKey": z.string().meta({ sensitive: true }).describe(
    "The storage account access key used to access the Azure File share.",
  ).nullish(),
  "storageAccountKeyReference": z.string().describe(
    "The reference to the storage account access key used to access the Azure File share.",
  ).nullish(),
  "userManagedIdentityClientId": z.string().describe(
    "The client id of the user-assigned managed identity that has access to the Azure File share.",
  ).nullish(),
});

const GitRepoVolumeInput = z.object({
  "directory": z.string().describe(
    "Target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
  ).nullish(),
  "repository": z.string().describe("Repository URL"),
  "revision": z.string().describe("Commit hash for the specified revision.")
    .nullish(),
});

const VolumeInput = z.object({
  "name": z.string().describe("The name of the volume."),
  "azureFile": AzureFileVolumeInput.describe("The Azure File volume.")
    .nullish(),
  "emptyDir": z.unknown().describe("The empty directory volume.").nullish(),
  "secret": z.record(z.string(), z.string().nullable()).describe(
    "Defines files for a secret volume. Dictionary keys are file names and values are Base64-encoded secret data used as file contents. The values are sensitive, and the service does not return the contents of this property in GET responses.",
  ).nullish(),
  "secretReference": z.record(z.string(), z.string().nullable()).describe(
    "Defines files for a secret reference volume. Dictionary keys are file names and values identify entries in the container group's secretReferences collection. This property contains reference names rather than secret values.",
  ).nullish(),
  "gitRepo": GitRepoVolumeInput.describe("The git repo volume.").nullish(),
});

const LogAnalyticsInput = z.object({
  "workspaceId": z.string().describe("The workspace id for log analytics"),
  "workspaceKey": z.string().meta({ sensitive: true }).describe(
    "The workspace key for log analytics",
  ),
  "logType": z.string().describe(
    "The log type to be used. Known values: ContainerInsights, ContainerInstanceLogs.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata for log analytics.",
  ).nullish(),
  "workspaceResourceId": z.string().meta({ sensitive: true }).describe(
    "The workspace resource id for log analytics",
  ).nullish(),
});

const ContainerGroupDiagnosticsInput = z.object({
  "logAnalytics": LogAnalyticsInput.describe(
    "Container group log analytics information.",
  ).nullish(),
});

const ConfidentialComputePropertiesInput = z.object({
  "ccePolicy": z.string().describe(
    "The base64 encoded confidential compute enforcement policy",
  ).nullish(),
});

const ContainerGroupProfilePropertiesInput = z.object({
  "sku": z.string().describe(
    "The SKU for a container group. Known values: NotSpecified, Standard, Dedicated, Confidential.",
  ).nullish(),
  "encryptionProperties": EncryptionPropertiesInput.describe(
    "The encryption properties for a container group.",
  ).nullish(),
  "containers": z.array(ContainerInput).describe(
    "The containers within the container group.",
  ),
  "initContainers": z.array(InitContainerDefinitionInput).describe(
    "The init containers for a container group.",
  ).nullish(),
  "extensions": z.array(DeploymentExtensionSpecInput).describe(
    "extensions used by virtual kubelet",
  ).nullish(),
  "imageRegistryCredentials": z.array(ImageRegistryCredentialInput).describe(
    "The image registry credentials by which the container group is created from.",
  ).nullish(),
  "restartPolicy": z.string().describe(
    "Restart policy for all containers within the container group.\n- `Always` Always restart\n- `OnFailure` Restart on failure\n- `Never` Never restart Known values: Always, OnFailure, Never.",
  ).nullish(),
  "shutdownGracePeriod": z.string().describe(
    "Shutdown grace period for containers in a container group.",
  ).nullish(),
  "ipAddress": IpAddressInput.describe(
    "The IP address type of the container group.",
  ).nullish(),
  "timeToLive": z.string().describe(
    "Post completion time to live for containers of a CG",
  ).nullish(),
  "osType": z.string().describe(
    "The operating system type required by the containers in the container group. Known values: Windows, Linux.",
  ),
  "volumes": z.array(VolumeInput).describe(
    "The list of volumes that can be mounted by containers in this container group.",
  ).nullish(),
  "diagnostics": ContainerGroupDiagnosticsInput.describe(
    "The diagnostic information for a container group.",
  ).nullish(),
  "priority": z.string().describe(
    "The priority of the container group. Known values: Regular, Spot.",
  ).nullish(),
  "confidentialComputeProperties": ConfidentialComputePropertiesInput.describe(
    "The properties for confidential container group",
  ).nullish(),
  "securityContext": SecurityContextDefinitionInput.describe(
    "The container security properties.",
  ).nullish(),
  "useKrypton": z.boolean().describe("Gets or sets Krypton use property.")
    .nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "vaultBaseUrl": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "identity": z.string().nullish(),
});

const ContainerPortCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secureValue": z.string().nullish(),
  "secureValueReference": z.string().nullish(),
});

const GpuResourceCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "sku": z.string().nullish(),
});

const ResourceRequestsCreate: z.ZodType = z.object({
  "memoryInGB": z.number().nullish(),
  "cpu": z.number().nullish(),
  "gpu": GpuResourceCreate.nullish(),
});

const ResourceLimitsCreate: z.ZodType = z.object({
  "memoryInGB": z.number().nullish(),
  "cpu": z.number().nullish(),
  "gpu": GpuResourceCreate.nullish(),
});

const ResourceRequirementsCreate: z.ZodType = z.object({
  "requests": ResourceRequestsCreate.nullish(),
  "limits": ResourceLimitsCreate.nullish(),
});

const VolumeMountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
});

const ContainerExecCreate: z.ZodType = z.object({
  "command": z.array(z.string()).nullish(),
});

const HttpHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContainerHttpGetCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
  "scheme": z.string().nullish(),
  "httpHeaders": z.array(HttpHeaderCreate).nullish(),
});

const ContainerProbeCreate: z.ZodType = z.object({
  "exec": ContainerExecCreate.nullish(),
  "httpGet": ContainerHttpGetCreate.nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "failureThreshold": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
});

const SecurityContextCapabilitiesDefinitionCreate: z.ZodType = z.object({
  "add": z.array(z.string()).nullish(),
  "drop": z.array(z.string()).nullish(),
});

const SecurityContextDefinitionCreate: z.ZodType = z.object({
  "privileged": z.boolean().nullish(),
  "allowPrivilegeEscalation": z.boolean().nullish(),
  "capabilities": SecurityContextCapabilitiesDefinitionCreate.nullish(),
  "runAsGroup": z.number().int().nullish(),
  "runAsUser": z.number().int().nullish(),
  "seccompProfile": z.string().nullish(),
});

const ConfigMapCreate: z.ZodType = z.object({
  "keyValuePairs": z.record(z.string(), z.string().nullable()).nullish(),
});

const ContainerPropertiesCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "ports": z.array(ContainerPortCreate).nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "resources": ResourceRequirementsCreate.nullish(),
  "volumeMounts": z.array(VolumeMountCreate).nullish(),
  "livenessProbe": ContainerProbeCreate.nullish(),
  "readinessProbe": ContainerProbeCreate.nullish(),
  "securityContext": SecurityContextDefinitionCreate.nullish(),
  "configMap": ConfigMapCreate.nullish(),
});

const ContainerCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ContainerPropertiesCreate.nullish(),
});

const InitContainerPropertiesDefinitionCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "volumeMounts": z.array(VolumeMountCreate).nullish(),
  "securityContext": SecurityContextDefinitionCreate.nullish(),
});

const InitContainerDefinitionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InitContainerPropertiesDefinitionCreate.nullish(),
});

const DeploymentExtensionSpecPropertiesCreate: z.ZodType = z.object({
  "extensionType": z.string().nullish(),
  "version": z.string().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
});

const DeploymentExtensionSpecCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": DeploymentExtensionSpecPropertiesCreate.nullish(),
});

const ImageRegistryCredentialCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "passwordReference": z.string().nullish(),
  "identity": z.string().nullish(),
  "identityUrl": z.string().nullish(),
});

const PortCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const IpAddressCreate: z.ZodType = z.object({
  "ports": z.array(PortCreate).nullish(),
  "type": z.string().nullish(),
  "ip": z.string().nullish(),
  "dnsNameLabel": z.string().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
});

const AzureFileVolumeCreate: z.ZodType = z.object({
  "shareName": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageAccountKeyReference": z.string().nullish(),
  "userManagedIdentityClientId": z.string().nullish(),
});

const GitRepoVolumeCreate: z.ZodType = z.object({
  "directory": z.string().nullish(),
  "repository": z.string().nullish(),
  "revision": z.string().nullish(),
});

const VolumeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureFile": AzureFileVolumeCreate.nullish(),
  "emptyDir": z.unknown().nullish(),
  "secret": z.record(z.string(), z.string().nullable()).nullish(),
  "secretReference": z.record(z.string(), z.string().nullable()).nullish(),
  "gitRepo": GitRepoVolumeCreate.nullish(),
});

const LogAnalyticsCreate: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "workspaceKey": z.string().nullish(),
  "logType": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "workspaceResourceId": z.string().nullish(),
});

const ContainerGroupDiagnosticsCreate: z.ZodType = z.object({
  "logAnalytics": LogAnalyticsCreate.nullish(),
});

const ConfidentialComputePropertiesCreate: z.ZodType = z.object({
  "ccePolicy": z.string().nullish(),
});

const ContainerGroupProfilePropertiesCreate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "encryptionProperties": EncryptionPropertiesCreate.nullish(),
  "containers": z.array(ContainerCreate).nullish(),
  "initContainers": z.array(InitContainerDefinitionCreate).nullish(),
  "extensions": z.array(DeploymentExtensionSpecCreate).nullish(),
  "imageRegistryCredentials": z.array(ImageRegistryCredentialCreate).nullish(),
  "restartPolicy": z.string().nullish(),
  "shutdownGracePeriod": z.string().nullish(),
  "ipAddress": IpAddressCreate.nullish(),
  "timeToLive": z.string().nullish(),
  "osType": z.string().nullish(),
  "volumes": z.array(VolumeCreate).nullish(),
  "diagnostics": ContainerGroupDiagnosticsCreate.nullish(),
  "priority": z.string().nullish(),
  "confidentialComputeProperties": ConfidentialComputePropertiesCreate
    .nullish(),
  "securityContext": SecurityContextDefinitionCreate.nullish(),
  "useKrypton": z.boolean().nullish(),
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

const EncryptionProperties = z.looseObject({
  "vaultBaseUrl": z.string().describe("The keyvault base url.").nullish(),
  "keyName": z.string().describe("The encryption key name.").nullish(),
  "keyVersion": z.string().describe("The encryption key version.").nullish(),
  "identity": z.string().describe("The keyvault managed identity.").nullish(),
});

const ContainerPort = z.looseObject({
  "protocol": z.string().describe("The protocol associated with the port.")
    .nullish(),
  "port": z.number().int().describe(
    "The port number exposed within the container group.",
  ).nullish(),
});

const EnvironmentVariable = z.looseObject({
  "name": z.string().describe("The name of the environment variable.")
    .nullish(),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
  "secureValue": z.string().meta({ sensitive: true }).describe(
    "The value of the secure environment variable.",
  ).nullish(),
  "secureValueReference": z.string().describe(
    "The reference of the secure environment variable.",
  ).nullish(),
});

const ContainerState = z.looseObject({
  "state": z.string().describe("The state of the container instance.")
    .nullish(),
  "startTime": z.string().describe(
    "The date-time when the container instance state started.",
  ).nullish(),
  "exitCode": z.number().int().describe(
    "The container instance exit codes correspond to those from the `docker run` command.",
  ).nullish(),
  "finishTime": z.string().describe(
    "The date-time when the container instance state finished.",
  ).nullish(),
  "detailStatus": z.string().describe(
    "The human-readable status of the container instance state.",
  ).nullish(),
});

const Event = z.looseObject({
  "count": z.number().int().describe("The count of the event.").nullish(),
  "firstTimestamp": z.string().describe(
    "The date-time of the earliest logged event.",
  ).nullish(),
  "lastTimestamp": z.string().describe(
    "The date-time of the latest logged event.",
  ).nullish(),
  "name": z.string().describe("The event name.").nullish(),
  "message": z.string().describe("The event message.").nullish(),
  "type": z.string().describe("The event type.").nullish(),
});

const ContainerPropertiesInstanceView = z.looseObject({
  "restartCount": z.number().int().describe(
    "The number of times that the container instance has been restarted.",
  ).nullish(),
  "currentState": ContainerState.describe("Current container instance state.")
    .nullish(),
  "previousState": ContainerState.describe("Previous container instance state.")
    .nullish(),
  "events": z.array(Event).describe("The events of the container instance.")
    .nullish(),
});

const GpuResource = z.looseObject({
  "count": z.number().int().describe("The count of the GPU resource.")
    .nullish(),
  "sku": z.string().describe("The SKU of the GPU resource.").nullish(),
});

const ResourceRequests = z.looseObject({
  "memoryInGB": z.number().describe(
    "The memory request in GB of this container instance.",
  ).nullish(),
  "cpu": z.number().describe("The CPU request of this container instance.")
    .nullish(),
  "gpu": GpuResource.describe("The GPU request of this container instance.")
    .nullish(),
});

const ResourceLimits = z.looseObject({
  "memoryInGB": z.number().describe(
    "The memory limit in GB of this container instance.",
  ).nullish(),
  "cpu": z.number().describe("The CPU limit of this container instance.")
    .nullish(),
  "gpu": GpuResource.describe("The GPU limit of this container instance.")
    .nullish(),
});

const ResourceRequirements = z.looseObject({
  "requests": ResourceRequests.describe(
    "The resource requests of this container instance.",
  ).nullish(),
  "limits": ResourceLimits.describe(
    "The resource limits of this container instance.",
  ).nullish(),
});

const VolumeMount = z.looseObject({
  "name": z.string().describe("The name of the volume mount.").nullish(),
  "mountPath": z.string().describe(
    "The path within the container where the volume should be mounted. Must not contain colon (:).",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume mount is read-only.",
  ).nullish(),
});

const ContainerExec = z.looseObject({
  "command": z.array(z.string()).describe(
    "The commands to execute within the container.",
  ).nullish(),
});

const HttpHeader = z.looseObject({
  "name": z.string().describe("The header name.").nullish(),
  "value": z.string().describe("The header value.").nullish(),
});

const ContainerHttpGet = z.looseObject({
  "path": z.string().describe("The path to probe.").nullish(),
  "port": z.number().int().describe("The port number to probe.").nullish(),
  "scheme": z.string().describe("The scheme.").nullish(),
  "httpHeaders": z.array(HttpHeader).describe("The HTTP headers.").nullish(),
});

const ContainerProbe = z.looseObject({
  "exec": ContainerExec.describe("The execution command to probe").nullish(),
  "httpGet": ContainerHttpGet.describe("The Http Get settings to probe")
    .nullish(),
  "initialDelaySeconds": z.number().int().describe("The initial delay seconds.")
    .nullish(),
  "periodSeconds": z.number().int().describe("The period seconds.").nullish(),
  "failureThreshold": z.number().int().describe("The failure threshold.")
    .nullish(),
  "successThreshold": z.number().int().describe("The success threshold.")
    .nullish(),
  "timeoutSeconds": z.number().int().describe("The timeout seconds.").nullish(),
});

const SecurityContextCapabilitiesDefinition = z.looseObject({
  "add": z.array(z.string()).describe(
    "The capabilities to add to the container.",
  ).nullish(),
  "drop": z.array(z.string()).describe(
    "The capabilities to drop from the container.",
  ).nullish(),
});

const SecurityContextDefinition = z.looseObject({
  "privileged": z.boolean().describe(
    "The flag to determine if the container permissions is elevated to Privileged.",
  ).nullish(),
  "allowPrivilegeEscalation": z.boolean().describe(
    "A boolean value indicating whether the init process can elevate its privileges",
  ).nullish(),
  "capabilities": SecurityContextCapabilitiesDefinition.describe(
    "The capabilities to add or drop from a container.",
  ).nullish(),
  "runAsGroup": z.number().int().describe(
    "Sets the User GID for the container.",
  ).nullish(),
  "runAsUser": z.number().int().describe("Sets the User UID for the container.")
    .nullish(),
  "seccompProfile": z.string().describe(
    "a base64 encoded string containing the contents of the JSON in the seccomp profile",
  ).nullish(),
});

const ConfigMap = z.looseObject({
  "keyValuePairs": z.record(z.string(), z.string().nullable()).describe(
    "The key value pairs dictionary in the config map.",
  ).nullish(),
});

const ContainerProperties = z.looseObject({
  "image": z.string().describe(
    "The name of the image used to create the container instance.",
  ).nullish(),
  "command": z.array(z.string()).describe(
    "The commands to execute within the container instance in exec form.",
  ).nullish(),
  "ports": z.array(ContainerPort).describe(
    "The exposed ports on the container instance.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariable).describe(
    "The environment variables to set in the container instance.",
  ).nullish(),
  "instanceView": ContainerPropertiesInstanceView.describe(
    "The instance view of the container instance. Only valid in response.",
  ).nullish(),
  "resources": ResourceRequirements.describe(
    "The resource requirements of the container instance.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMount).describe(
    "The volume mounts available to the container instance.",
  ).nullish(),
  "livenessProbe": ContainerProbe.describe("The liveness probe.").nullish(),
  "readinessProbe": ContainerProbe.describe("The readiness probe.").nullish(),
  "securityContext": SecurityContextDefinition.describe(
    "The container security properties.",
  ).nullish(),
  "configMap": ConfigMap.describe("The config map.").nullish(),
});

const Container = z.looseObject({
  "name": z.string().describe(
    "The user-provided name of the container instance.",
  ).nullish(),
  "properties": ContainerProperties.describe(
    "The properties of the container instance.",
  ).nullish(),
});

const InitContainerPropertiesDefinitionInstanceView = z.looseObject({
  "restartCount": z.number().int().describe(
    "The number of times that the init container has been restarted.",
  ).nullish(),
  "currentState": ContainerState.describe(
    "The current state of the init container.",
  ).nullish(),
  "previousState": ContainerState.describe(
    "The previous state of the init container.",
  ).nullish(),
  "events": z.array(Event).describe("The events of the init container.")
    .nullish(),
});

const InitContainerPropertiesDefinition = z.looseObject({
  "image": z.string().describe("The image of the init container.").nullish(),
  "command": z.array(z.string()).describe(
    "The command to execute within the init container in exec form.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariable).describe(
    "The environment variables to set in the init container.",
  ).nullish(),
  "instanceView": InitContainerPropertiesDefinitionInstanceView.describe(
    "The instance view of the init container. Only valid in response.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMount).describe(
    "The volume mounts available to the init container.",
  ).nullish(),
  "securityContext": SecurityContextDefinition.describe(
    "The container security properties.",
  ).nullish(),
});

const InitContainerDefinition = z.looseObject({
  "name": z.string().describe("The name for the init container.").nullish(),
  "properties": InitContainerPropertiesDefinition.describe(
    "The properties for the init container.",
  ).nullish(),
});

const DeploymentExtensionSpecProperties = z.looseObject({
  "extensionType": z.string().describe("Type of extension to be added.")
    .nullish(),
  "version": z.string().describe("Version of the extension being used.")
    .nullish(),
  "settings": z.unknown().describe("Settings for the extension.").nullish(),
  "protectedSettings": z.unknown().describe(
    "Protected settings for the extension.",
  ).nullish(),
});

const DeploymentExtensionSpec = z.looseObject({
  "name": z.string().describe("Name of the extension.").nullish(),
  "properties": DeploymentExtensionSpecProperties.describe(
    "Extension specific properties",
  ).nullish(),
});

const ImageRegistryCredential = z.looseObject({
  "server": z.string().describe(
    'The Docker image registry server without a protocol such as "http" and "https".',
  ).nullish(),
  "username": z.string().describe("The username for the private registry.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the private registry.",
  ).nullish(),
  "passwordReference": z.string().describe(
    "The reference for the private registry password.",
  ).nullish(),
  "identity": z.string().describe("The identity for the private registry.")
    .nullish(),
  "identityUrl": z.string().describe(
    "The identity URL for the private registry.",
  ).nullish(),
});

const Port = z.looseObject({
  "protocol": z.string().describe("The protocol associated with the port.")
    .nullish(),
  "port": z.number().int().describe("The port number.").nullish(),
});

const IpAddress = z.looseObject({
  "ports": z.array(Port).describe(
    "The list of ports exposed on the container group.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies if the IP is exposed to the public internet or private VNET.",
  ).nullish(),
  "ip": z.string().describe("The IP exposed to the public internet.").nullish(),
  "dnsNameLabel": z.string().describe("The Dns name label for the IP.")
    .nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "The value representing the security enum. The 'Unsecure' value is the default value if not selected and means the object's domain name label is not secured against subdomain takeover. The 'TenantReuse' value is the default value if selected and means the object's domain name label can be reused within the same tenant. The 'SubscriptionReuse' value means the object's domain name label can be reused within the same subscription. The 'ResourceGroupReuse' value means the object's domain name label can be reused within the same resource group. The 'NoReuse' value means the object's domain name label cannot be reused within the same resource group, subscription, or tenant.",
  ).nullish(),
  "fqdn": z.string().describe("The FQDN for the IP.").nullish(),
});

const AzureFileVolume = z.looseObject({
  "shareName": z.string().describe(
    "The name of the Azure File share to be mounted as a volume.",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the Azure File shared mounted as a volume is read-only.",
  ).nullish(),
  "storageAccountName": z.string().describe(
    "The name of the storage account that contains the Azure File share.",
  ).nullish(),
  "storageAccountKey": z.string().meta({ sensitive: true }).describe(
    "The storage account access key used to access the Azure File share.",
  ).nullish(),
  "storageAccountKeyReference": z.string().describe(
    "The reference to the storage account access key used to access the Azure File share.",
  ).nullish(),
  "userManagedIdentityClientId": z.string().describe(
    "The client id of the user-assigned managed identity that has access to the Azure File share.",
  ).nullish(),
});

const GitRepoVolume = z.looseObject({
  "directory": z.string().describe(
    "Target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
  ).nullish(),
  "repository": z.string().describe("Repository URL").nullish(),
  "revision": z.string().describe("Commit hash for the specified revision.")
    .nullish(),
});

const Volume = z.looseObject({
  "name": z.string().describe("The name of the volume.").nullish(),
  "azureFile": AzureFileVolume.describe("The Azure File volume.").nullish(),
  "emptyDir": z.unknown().describe("The empty directory volume.").nullish(),
  "secret": z.record(z.string(), z.string().nullable()).describe(
    "Defines files for a secret volume. Dictionary keys are file names and values are Base64-encoded secret data used as file contents. The values are sensitive, and the service does not return the contents of this property in GET responses.",
  ).nullish(),
  "secretReference": z.record(z.string(), z.string().nullable()).describe(
    "Defines files for a secret reference volume. Dictionary keys are file names and values identify entries in the container group's secretReferences collection. This property contains reference names rather than secret values.",
  ).nullish(),
  "gitRepo": GitRepoVolume.describe("The git repo volume.").nullish(),
});

const LogAnalytics = z.looseObject({
  "workspaceId": z.string().describe("The workspace id for log analytics")
    .nullish(),
  "workspaceKey": z.string().meta({ sensitive: true }).describe(
    "The workspace key for log analytics",
  ).nullish(),
  "logType": z.string().describe("The log type to be used.").nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata for log analytics.",
  ).nullish(),
  "workspaceResourceId": z.string().meta({ sensitive: true }).describe(
    "The workspace resource id for log analytics",
  ).nullish(),
});

const ContainerGroupDiagnostics = z.looseObject({
  "logAnalytics": LogAnalytics.describe(
    "Container group log analytics information.",
  ).nullish(),
});

const ConfidentialComputeProperties = z.looseObject({
  "ccePolicy": z.string().describe(
    "The base64 encoded confidential compute enforcement policy",
  ).nullish(),
});

const ContainerGroupProfileProperties = z.looseObject({
  "sku": z.string().describe("The SKU for a container group.").nullish(),
  "encryptionProperties": EncryptionProperties.describe(
    "The encryption properties for a container group.",
  ).nullish(),
  "containers": z.array(Container).describe(
    "The containers within the container group.",
  ).nullish(),
  "initContainers": z.array(InitContainerDefinition).describe(
    "The init containers for a container group.",
  ).nullish(),
  "extensions": z.array(DeploymentExtensionSpec).describe(
    "extensions used by virtual kubelet",
  ).nullish(),
  "imageRegistryCredentials": z.array(ImageRegistryCredential).describe(
    "The image registry credentials by which the container group is created from.",
  ).nullish(),
  "restartPolicy": z.string().describe(
    "Restart policy for all containers within the container group.\n- `Always` Always restart\n- `OnFailure` Restart on failure\n- `Never` Never restart",
  ).nullish(),
  "shutdownGracePeriod": z.string().describe(
    "Shutdown grace period for containers in a container group.",
  ).nullish(),
  "ipAddress": IpAddress.describe("The IP address type of the container group.")
    .nullish(),
  "timeToLive": z.string().describe(
    "Post completion time to live for containers of a CG",
  ).nullish(),
  "osType": z.string().describe(
    "The operating system type required by the containers in the container group.",
  ).nullish(),
  "volumes": z.array(Volume).describe(
    "The list of volumes that can be mounted by containers in this container group.",
  ).nullish(),
  "diagnostics": ContainerGroupDiagnostics.describe(
    "The diagnostic information for a container group.",
  ).nullish(),
  "priority": z.string().describe("The priority of the container group.")
    .nullish(),
  "confidentialComputeProperties": ConfidentialComputeProperties.describe(
    "The properties for confidential container group",
  ).nullish(),
  "securityContext": SecurityContextDefinition.describe(
    "The container security properties.",
  ).nullish(),
  "revision": z.number().int().describe(
    "Container group profile current revision number",
  ).nullish(),
  "registeredRevisions": z.array(z.number().int()).describe(
    "Registered revisions are calculated at request time based off the records in the table logs.",
  ).nullish(),
  "useKrypton": z.boolean().describe("Gets or sets Krypton use property.")
    .nullish(),
});

const ContainerGroupProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ContainerGroupProfile name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ContainerGroupProfileProperties.describe(
    "The container group profile properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ContainerGroupProfilePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the container-group-profile (path parameter containerGroupProfileName).",
  ).optional(),
  "properties": ContainerGroupProfilePropertiesInput.describe(
    "The container group profile properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerInstance/containerGroupProfiles. Registered at `@swamp/azure/containerinstance/container-group-profile`. */
export const model = {
  type: "@swamp/azure/containerinstance/container-group-profile",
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
        "Microsoft.ContainerInstance/containerGroupProfiles as last read from Azure",
      schema: ContainerGroupProfile,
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
        "A container-group-profile found by list, named from its ARM ID",
      schema: ContainerGroupProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-group-profile, or converge it to the definition (PUT is idempotent).",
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
        "Get the properties of the specified container group profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-group-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a specified container group profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a container group profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-group-profile resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
