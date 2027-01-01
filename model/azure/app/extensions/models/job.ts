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

// Auto-generated extension model for @swamp/azure/app/job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/jobs.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs",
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
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.App/jobs",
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
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "containers",
        "wire": "containers",
      },
      {
        "arg": "initContainers",
        "wire": "initContainers",
      },
    ],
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
    ],
  },
  "stopMultipleExecutions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/stop",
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
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/listSecrets",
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
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}/suspend",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2023-05-01",
        null,
      ],
      [
        "location",
        "2023-05-01",
        null,
      ],
      [
        "properties",
        "2023-05-01",
        null,
      ],
      [
        "properties.environmentId",
        "2023-05-01",
        null,
      ],
      [
        "properties.workloadProfileName",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.secrets",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.secrets[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.secrets[].value",
        "2023-05-01",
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
        "properties.configuration.triggerType",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.replicaTimeout",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.replicaRetryLimit",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.manualTriggerConfig",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.manualTriggerConfig.replicaCompletionCount",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.manualTriggerConfig.parallelism",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.scheduleTriggerConfig",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.scheduleTriggerConfig.replicaCompletionCount",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.scheduleTriggerConfig.cronExpression",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.scheduleTriggerConfig.parallelism",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.replicaCompletionCount",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.parallelism",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.pollingInterval",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.minExecutions",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.maxExecutions",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].type",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].metadata",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].auth",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].auth[].secretRef",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].auth[].triggerParameter",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.eventTriggerConfig.scale.rules[].identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.configuration.registries",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.registries[].server",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.registries[].username",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.registries[].passwordSecretRef",
        "2023-05-01",
        null,
      ],
      [
        "properties.configuration.registries[].identity",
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
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].image",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].imageType",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.initContainers[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].command",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].args",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].env",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].value",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].env[].secretRef",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.cpu",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.memory",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].resources.gpu",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.initContainers[].volumeMounts",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].volumeName",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].mountPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.initContainers[].volumeMounts[].subPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].image",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].imageType",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.containers[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].command",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].args",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].env",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].env[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].env[].value",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].env[].secretRef",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].resources",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].resources.cpu",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].resources.memory",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].resources.gpu",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.template.containers[].volumeMounts",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].volumeName",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].mountPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].volumeMounts[].subPath",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].failureThreshold",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.host",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.httpHeaders[].value",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.path",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.port",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].httpGet.scheme",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].initialDelaySeconds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].periodSeconds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].successThreshold",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket.host",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].tcpSocket.port",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].terminationGracePeriodSeconds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].timeoutSeconds",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.containers[].probes[].type",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].storageType",
        "2023-05-01",
        null,
      ],
      [
        "properties.template.volumes[].storageName",
        "2023-05-01",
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
        "extendedLocation",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "extendedLocation.name",
        "2026-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2026-01-01",
        null,
      ],
      [
        "identity",
        "2023-05-01",
        null,
      ],
      [
        "identity.type",
        "2023-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const JobConfigurationManualTriggerConfigInput = z.object({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
  ).nullish(),
});

const JobConfigurationScheduleTriggerConfigInput = z.object({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "cronExpression": z.string().describe(
    'Cron formatted repeating schedule ("* * * * *") of a Cron Job.',
  ),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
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

const JobScaleRuleInput = z.object({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "type": z.string().describe(
    "Type of the scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "Metadata properties to describe the scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the job, or 'system' for system-assigned identity.",
  ).nullish(),
});

const JobScaleInput = z.object({
  "pollingInterval": z.number().int().describe(
    "Interval to check each event source in seconds. Defaults to 30s",
  ).nullish(),
  "minExecutions": z.number().int().describe(
    "Minimum number of job executions that are created for a trigger, default 0",
  ).nullish(),
  "maxExecutions": z.number().int().describe(
    "Maximum number of job executions that are created for a trigger, default 100.",
  ).nullish(),
  "rules": z.array(JobScaleRuleInput).describe("Scaling rules.").nullish(),
});

const JobConfigurationEventTriggerConfigInput = z.object({
  "replicaCompletionCount": z.number().int().describe(
    "Minimum number of successful replica completions before overall job completion.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Number of parallel replicas of a job that can run at a given time.",
  ).nullish(),
  "scale": JobScaleInput.describe(
    "Scaling configurations for event driven jobs.",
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

const IdentitySettingsInput = z.object({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Container App during which the Managed Identity should be available. Known values: None, Main, Init, All.",
  ).nullish(),
});

const JobConfigurationInput = z.object({
  "secrets": z.array(SecretInput).describe(
    "Collection of secrets used by a Container Apps Job",
  ).nullish(),
  "triggerType": z.string().describe(
    "Trigger type of the job Known values: Schedule, Event, Manual.",
  ),
  "replicaTimeout": z.number().int().describe(
    "Maximum number of seconds a replica is allowed to run.",
  ),
  "replicaRetryLimit": z.number().int().describe(
    "Maximum number of retries before failing the job.",
  ).nullish(),
  "manualTriggerConfig": JobConfigurationManualTriggerConfigInput.describe(
    "Manual trigger configuration for a single execution job. Properties replicaCompletionCount and parallelism would be set to 1 by default",
  ).nullish(),
  "scheduleTriggerConfig": JobConfigurationScheduleTriggerConfigInput.describe(
    'Cron formatted repeating trigger schedule ("* * * * *") for cronjobs. Properties completions and parallelism would be set to 1 by default',
  ).nullish(),
  "eventTriggerConfig": JobConfigurationEventTriggerConfigInput.describe(
    "Trigger configuration of an event driven job.",
  ).nullish(),
  "registries": z.array(RegistryCredentialsInput).describe(
    "Collection of private container registry credentials used by a Container apps job",
  ).nullish(),
  "identitySettings": z.array(IdentitySettingsInput).describe(
    "Optional settings for Managed Identities that are assigned to the Container App Job. If a Managed Identity is not specified here, default settings will be used.",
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

const JobTemplateInput = z.object({
  "initContainers": z.array(InitContainerInput).describe(
    "List of specialized containers that run before app containers.",
  ).nullish(),
  "containers": z.array(ContainerInput).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "volumes": z.array(VolumeInput).describe(
    "List of volume definitions for the Container App.",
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

const SecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const JobConfigurationManualTriggerConfigCreate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "parallelism": z.number().int().nullish(),
});

const JobConfigurationScheduleTriggerConfigCreate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "cronExpression": z.string().nullish(),
  "parallelism": z.number().int().nullish(),
});

const ScaleRuleAuthCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const JobScaleRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
  "identity": z.string().nullish(),
});

const JobScaleCreate: z.ZodType = z.object({
  "pollingInterval": z.number().int().nullish(),
  "minExecutions": z.number().int().nullish(),
  "maxExecutions": z.number().int().nullish(),
  "rules": z.array(JobScaleRuleCreate).nullish(),
});

const JobConfigurationEventTriggerConfigCreate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "parallelism": z.number().int().nullish(),
  "scale": JobScaleCreate.nullish(),
});

const RegistryCredentialsCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const IdentitySettingsCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "lifecycle": z.string().nullish(),
});

const JobConfigurationCreate: z.ZodType = z.object({
  "secrets": z.array(SecretCreate).nullish(),
  "triggerType": z.string().nullish(),
  "replicaTimeout": z.number().int().nullish(),
  "replicaRetryLimit": z.number().int().nullish(),
  "manualTriggerConfig": JobConfigurationManualTriggerConfigCreate.nullish(),
  "scheduleTriggerConfig": JobConfigurationScheduleTriggerConfigCreate
    .nullish(),
  "eventTriggerConfig": JobConfigurationEventTriggerConfigCreate.nullish(),
  "registries": z.array(RegistryCredentialsCreate).nullish(),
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

const JobTemplateCreate: z.ZodType = z.object({
  "initContainers": z.array(InitContainerCreate).nullish(),
  "containers": z.array(ContainerCreate).nullish(),
  "volumes": z.array(VolumeCreate).nullish(),
});

const JobPropertiesCreate: z.ZodType = z.object({
  "environmentId": z.string().nullish(),
  "workloadProfileName": z.string().nullish(),
  "configuration": JobConfigurationCreate.nullish(),
  "template": JobTemplateCreate.nullish(),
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

const SecretUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const JobConfigurationManualTriggerConfigUpdate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "parallelism": z.number().int().nullish(),
});

const JobConfigurationScheduleTriggerConfigUpdate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "cronExpression": z.string().nullish(),
  "parallelism": z.number().int().nullish(),
});

const ScaleRuleAuthUpdate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const JobScaleRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
  "identity": z.string().nullish(),
});

const JobScaleUpdate: z.ZodType = z.object({
  "pollingInterval": z.number().int().nullish(),
  "minExecutions": z.number().int().nullish(),
  "maxExecutions": z.number().int().nullish(),
  "rules": z.array(JobScaleRuleUpdate).nullish(),
});

const JobConfigurationEventTriggerConfigUpdate: z.ZodType = z.object({
  "replicaCompletionCount": z.number().int().nullish(),
  "parallelism": z.number().int().nullish(),
  "scale": JobScaleUpdate.nullish(),
});

const RegistryCredentialsUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
  "identity": z.string().nullish(),
});

const IdentitySettingsUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "lifecycle": z.string().nullish(),
});

const JobConfigurationUpdate: z.ZodType = z.object({
  "secrets": z.array(SecretUpdate).nullish(),
  "triggerType": z.string().nullish(),
  "replicaTimeout": z.number().int().nullish(),
  "replicaRetryLimit": z.number().int().nullish(),
  "manualTriggerConfig": JobConfigurationManualTriggerConfigUpdate.nullish(),
  "scheduleTriggerConfig": JobConfigurationScheduleTriggerConfigUpdate
    .nullish(),
  "eventTriggerConfig": JobConfigurationEventTriggerConfigUpdate.nullish(),
  "registries": z.array(RegistryCredentialsUpdate).nullish(),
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

const JobTemplateUpdate: z.ZodType = z.object({
  "initContainers": z.array(InitContainerUpdate).nullish(),
  "containers": z.array(ContainerUpdate).nullish(),
  "volumes": z.array(VolumeUpdate).nullish(),
});

const JobPatchPropertiesPropertiesUpdate: z.ZodType = z.object({
  "environmentId": z.string().nullish(),
  "configuration": JobConfigurationUpdate.nullish(),
  "template": JobTemplateUpdate.nullish(),
  "outboundIpAddresses": z.array(z.string()).nullish(),
  "eventStreamEndpoint": z.string().nullish(),
});

const JobExecutionContainerInput = z.object({
  "image": z.string().describe("Container image tag.").nullish(),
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

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": JobPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "extendedLocation": ExtendedLocationUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": JobPatchPropertiesPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the job (path parameter jobName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "environmentId": z.string().describe(
      "Resource ID of environment. Set at create; cannot change.",
    ).nullish(),
    "workloadProfileName": z.string().describe(
      "Workload profile name to pin for container apps job execution.",
    ).nullish(),
    "configuration": JobConfigurationInput.describe(
      "Container Apps Job configuration properties.",
    ).nullish(),
    "template": JobTemplateInput.describe("Container Apps job definition.")
      .nullish(),
    "outboundIpAddresses": z.array(z.string()).describe(
      "Outbound IP Addresses of a container apps job.",
    ).nullish(),
    "eventStreamEndpoint": z.string().describe(
      "The endpoint of the eventstream of the container apps job.",
    ).nullish(),
  }).describe("Container Apps Job resource specific properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The complex type of the extended location.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/jobs. Registered at `@swamp/azure/app/job`. */
export const model = {
  type: "@swamp/azure/app/job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, extendedLocation, identity",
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
      description: "Microsoft.App/jobs as last read from Azure",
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
    item: {
      description: "A job found by list, named from its ARM ID",
      schema: Job,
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
        "Create the job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a Container Apps Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a Container Apps Job using JSON Merge Patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Container Apps Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List job resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "start": {
      description: "Start a Container Apps Job",
      arguments: z.object({
        "containers": z.array(JobExecutionContainerInput).describe(
          "List of container definitions for the Container Apps Job.",
        ).nullish(),
        "initContainers": z.array(JobExecutionContainerInput).describe(
          "List of specialized containers that run before job containers.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stopMultipleExecutions": {
      description: "Terminates execution of a running container apps job",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopMultipleExecutions"],
          "stopMultipleExecutions",
          args,
          true,
        ),
    },
    "listSecrets": {
      description: "List secrets for a container apps job",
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
    "resume": {
      description: "Resumes execution for a suspended Container Apps job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resume"],
          "resume",
          args,
          true,
          "secretResult",
        ),
    },
    "suspend": {
      description: "Suspends execution for a running Container Apps job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["suspend"],
          "suspend",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
