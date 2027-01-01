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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-task-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/taskRuns.
 *
 * The task run that has the ARM resource and properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "getDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}/listDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/taskRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/taskRuns/{taskRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "taskRunName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArgumentInput = z.object({
  "name": z.string().describe("The name of the argument."),
  "value": z.string().describe("The value of the argument."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the argument represents a secret and want to be removed from build logs.",
  ).nullish(),
});

const PlatformPropertiesInput = z.object({
  "os": z.string().describe(
    "The operating system type required for the run. Known values: Windows, Linux.",
  ),
  "architecture": z.string().describe(
    "The OS architecture. Known values: amd64, x86, 386, arm, arm64.",
  ).nullish(),
  "variant": z.string().describe(
    "Variant of the CPU. Known values: v6, v7, v8.",
  ).nullish(),
});

const AgentPropertiesInput = z.object({
  "cpu": z.number().int().describe(
    "The CPU configuration in terms of number of cores required for the run.",
  ).nullish(),
});

const SourceRegistryCredentialsInput = z.object({
  "identity": z.string().describe(
    "The Entra identity used for source registry login.\nThe value is `[system]` for system-assigned managed identity, `[caller]` for caller identity,\nand client ID for user-assigned managed identity.",
  ).nullish(),
  "loginMode": z.string().describe(
    "The authentication mode which determines the source registry login scope. The credentials for the source registry\nwill be generated using the given scope. These credentials will be used to login to\nthe source registry during the run. Known values: None, Default.",
  ).nullish(),
});

const SecretObjectInput = z.object({
  "value": z.string().describe(
    "The value of the secret. The format of this value will be determined\nbased on the type of the secret object. If the type is Opaque, the value will be\nused as is without any modification.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the secret object which determines how the value of the secret object has to be\ninterpreted. Known values: Opaque, Vaultsecret.",
  ).nullish(),
});

const CustomRegistryCredentialsInput = z.object({
  "userName": SecretObjectInput.describe(
    "The username for logging into the custom registry.",
  ).nullish(),
  "password": SecretObjectInput.describe(
    "The password for logging into the custom registry. The password is a secret\nobject that allows multiple ways of providing the value for it.",
  ).nullish(),
  "identity": z.string().describe(
    "Indicates the managed identity assigned to the custom credential. If a user-assigned identity\nthis value is the Client ID. If a system-assigned identity, the value will be `system`. In\nthe case of a system-assigned identity, the Client ID will be determined by the runner. This\nidentity may be used to authenticate to key vault to retrieve credentials or it may be the only\nsource of authentication used for accessing the registry.",
  ).nullish(),
});

const CredentialsInput = z.object({
  "sourceRegistry": SourceRegistryCredentialsInput.describe(
    "Describes the credential parameters for accessing the source registry.",
  ).nullish(),
  "customRegistries": z.record(
    z.string(),
    CustomRegistryCredentialsInput.nullable(),
  ).describe(
    "Describes the credential parameters for accessing other custom registries. The key\nfor the dictionary item will be the registry login server (myregistry.azurecr.io) and\nthe value of the item will be the registry credentials for accessing the registry.",
  ).nullish(),
});

const SetValueInput = z.object({
  "name": z.string().describe("The name of the overridable value."),
  "value": z.string().describe("The overridable value."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the value represents a secret or not.",
  ).nullish(),
});

const OverrideTaskStepPropertiesInput = z.object({
  "contextPath": z.string().describe(
    "The source context against which run has to be queued.",
  ).nullish(),
  "file": z.string().describe("The file against which run has to be queued.")
    .nullish(),
  "arguments": z.array(ArgumentInput).describe(
    "Gets or sets the collection of override arguments to be used when\nexecuting a build step.",
  ).nullish(),
  "target": z.string().describe(
    "The name of the target build stage for the docker build.",
  ).nullish(),
  "values": z.array(SetValueInput).describe(
    "The collection of overridable values that can be passed when running a Task.",
  ).nullish(),
  "updateTriggerToken": z.string().describe(
    "Base64 encoded update trigger token that will be attached with the base image trigger webhook.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ArgumentCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const PlatformPropertiesCreate: z.ZodType = z.object({
  "os": z.string().nullish(),
  "architecture": z.string().nullish(),
  "variant": z.string().nullish(),
});

const AgentPropertiesCreate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
});

const SourceRegistryCredentialsCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "loginMode": z.string().nullish(),
});

const SecretObjectCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "type": z.string().nullish(),
});

const CustomRegistryCredentialsCreate: z.ZodType = z.object({
  "userName": SecretObjectCreate.nullish(),
  "password": SecretObjectCreate.nullish(),
  "identity": z.string().nullish(),
});

const CredentialsCreate: z.ZodType = z.object({
  "sourceRegistry": SourceRegistryCredentialsCreate.nullish(),
  "customRegistries": z.record(
    z.string(),
    CustomRegistryCredentialsCreate.nullable(),
  ).nullish(),
});

const DockerBuildRequestCreate: z.ZodType = z.object({
  "type": z.literal("DockerBuildRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "imageNames": z.array(z.string()).nullish(),
  "isPushEnabled": z.boolean().nullish(),
  "noCache": z.boolean().nullish(),
  "dockerFilePath": z.string().nullish(),
  "target": z.string().nullish(),
  "arguments": z.array(ArgumentCreate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesCreate.nullish(),
  "agentConfiguration": AgentPropertiesCreate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsCreate.nullish(),
});

const SetValueCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const FileTaskRunRequestCreate: z.ZodType = z.object({
  "type": z.literal("FileTaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "taskFilePath": z.string().nullish(),
  "valuesFilePath": z.string().nullish(),
  "values": z.array(SetValueCreate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesCreate.nullish(),
  "agentConfiguration": AgentPropertiesCreate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsCreate.nullish(),
});

const OverrideTaskStepPropertiesCreate: z.ZodType = z.object({
  "contextPath": z.string().nullish(),
  "file": z.string().nullish(),
  "arguments": z.array(ArgumentCreate).nullish(),
  "target": z.string().nullish(),
  "values": z.array(SetValueCreate).nullish(),
  "updateTriggerToken": z.string().nullish(),
});

const TaskRunRequestCreate: z.ZodType = z.object({
  "type": z.literal("TaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "taskId": z.string().nullish(),
  "overrideTaskStepProperties": OverrideTaskStepPropertiesCreate.nullish(),
});

const EncodedTaskRunRequestCreate: z.ZodType = z.object({
  "type": z.literal("EncodedTaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "encodedTaskContent": z.string().nullish(),
  "encodedValuesContent": z.string().nullish(),
  "values": z.array(SetValueCreate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesCreate.nullish(),
  "agentConfiguration": AgentPropertiesCreate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsCreate.nullish(),
});

const RunRequestCreate: z.ZodType = z.union([
  DockerBuildRequestCreate,
  FileTaskRunRequestCreate,
  TaskRunRequestCreate,
  EncodedTaskRunRequestCreate,
  z.object({
    "type": z.string().nullish(),
    "isArchiveEnabled": z.boolean().nullish(),
    "agentPoolName": z.string().nullish(),
    "logTemplate": z.string().nullish(),
  }),
]);

const TaskRunPropertiesCreate: z.ZodType = z.object({
  "runRequest": RunRequestCreate.nullish(),
  "forceUpdateTag": z.string().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const ArgumentUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const PlatformPropertiesUpdate: z.ZodType = z.object({
  "os": z.string().nullish(),
  "architecture": z.string().nullish(),
  "variant": z.string().nullish(),
});

const AgentPropertiesUpdate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
});

const SourceRegistryCredentialsUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "loginMode": z.string().nullish(),
});

const SecretObjectUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "type": z.string().nullish(),
});

const CustomRegistryCredentialsUpdate: z.ZodType = z.object({
  "userName": SecretObjectUpdate.nullish(),
  "password": SecretObjectUpdate.nullish(),
  "identity": z.string().nullish(),
});

const CredentialsUpdate: z.ZodType = z.object({
  "sourceRegistry": SourceRegistryCredentialsUpdate.nullish(),
  "customRegistries": z.record(
    z.string(),
    CustomRegistryCredentialsUpdate.nullable(),
  ).nullish(),
});

const DockerBuildRequestUpdate: z.ZodType = z.object({
  "type": z.literal("DockerBuildRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "imageNames": z.array(z.string()).nullish(),
  "isPushEnabled": z.boolean().nullish(),
  "noCache": z.boolean().nullish(),
  "dockerFilePath": z.string().nullish(),
  "target": z.string().nullish(),
  "arguments": z.array(ArgumentUpdate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesUpdate.nullish(),
  "agentConfiguration": AgentPropertiesUpdate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsUpdate.nullish(),
});

const SetValueUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const FileTaskRunRequestUpdate: z.ZodType = z.object({
  "type": z.literal("FileTaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "taskFilePath": z.string().nullish(),
  "valuesFilePath": z.string().nullish(),
  "values": z.array(SetValueUpdate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesUpdate.nullish(),
  "agentConfiguration": AgentPropertiesUpdate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsUpdate.nullish(),
});

const OverrideTaskStepPropertiesUpdate: z.ZodType = z.object({
  "contextPath": z.string().nullish(),
  "file": z.string().nullish(),
  "arguments": z.array(ArgumentUpdate).nullish(),
  "target": z.string().nullish(),
  "values": z.array(SetValueUpdate).nullish(),
  "updateTriggerToken": z.string().nullish(),
});

const TaskRunRequestUpdate: z.ZodType = z.object({
  "type": z.literal("TaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "taskId": z.string().nullish(),
  "overrideTaskStepProperties": OverrideTaskStepPropertiesUpdate.nullish(),
});

const EncodedTaskRunRequestUpdate: z.ZodType = z.object({
  "type": z.literal("EncodedTaskRunRequest"),
  "isArchiveEnabled": z.boolean().nullish(),
  "agentPoolName": z.string().nullish(),
  "logTemplate": z.string().nullish(),
  "encodedTaskContent": z.string().nullish(),
  "encodedValuesContent": z.string().nullish(),
  "values": z.array(SetValueUpdate).nullish(),
  "timeout": z.number().int().nullish(),
  "platform": PlatformPropertiesUpdate.nullish(),
  "agentConfiguration": AgentPropertiesUpdate.nullish(),
  "sourceLocation": z.string().nullish(),
  "credentials": CredentialsUpdate.nullish(),
});

const RunRequestUpdate: z.ZodType = z.union([
  DockerBuildRequestUpdate,
  FileTaskRunRequestUpdate,
  TaskRunRequestUpdate,
  EncodedTaskRunRequestUpdate,
  z.object({
    "type": z.string().nullish(),
    "isArchiveEnabled": z.boolean().nullish(),
    "agentPoolName": z.string().nullish(),
    "logTemplate": z.string().nullish(),
  }),
]);

const TaskRunPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "runRequest": RunRequestUpdate.nullish(),
  "forceUpdateTag": z.string().nullish(),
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

const RunRequest = z.looseObject({
  "type": z.string().describe("The type of the run request.").nullish(),
  "isArchiveEnabled": z.boolean().describe(
    "The value that indicates whether archiving is enabled for the run or not.",
  ).nullish(),
  "agentPoolName": z.string().describe("The dedicated agent pool for the run.")
    .nullish(),
  "logTemplate": z.string().describe(
    "The template that describes the repository and tag information for run log artifact.",
  ).nullish(),
});

const ImageDescriptor = z.looseObject({
  "registry": z.string().describe("The registry login server.").nullish(),
  "repository": z.string().describe("The repository name.").nullish(),
  "tag": z.string().describe("The tag name.").nullish(),
  "digest": z.string().describe(
    "The sha256-based digest of the image manifest.",
  ).nullish(),
});

const ImageUpdateTrigger = z.looseObject({
  "id": z.string().describe("The unique ID of the trigger.").nullish(),
  "timestamp": z.string().describe(
    "The timestamp when the image update happened.",
  ).nullish(),
  "images": z.array(ImageDescriptor).describe(
    "The list of image updates that caused the build.",
  ).nullish(),
});

const SourceTriggerDescriptor = z.looseObject({
  "id": z.string().describe("The unique ID of the trigger.").nullish(),
  "eventType": z.string().describe("The event type of the trigger.").nullish(),
  "commitId": z.string().describe("The unique ID that identifies a commit.")
    .nullish(),
  "pullRequestId": z.string().describe(
    "The unique ID that identifies pull request.",
  ).nullish(),
  "repositoryUrl": z.string().describe("The repository URL.").nullish(),
  "branchName": z.string().describe("The branch name in the repository.")
    .nullish(),
  "providerType": z.string().describe("The source control provider type.")
    .nullish(),
});

const TimerTriggerDescriptor = z.looseObject({
  "timerTriggerName": z.string().describe(
    "The timer trigger name that caused the run.",
  ).nullish(),
  "scheduleOccurrence": z.string().describe(
    "The occurrence that triggered the run.",
  ).nullish(),
});

const PlatformProperties = z.looseObject({
  "os": z.string().describe("The operating system type required for the run.")
    .nullish(),
  "architecture": z.string().describe("The OS architecture.").nullish(),
  "variant": z.string().describe("Variant of the CPU.").nullish(),
});

const AgentProperties = z.looseObject({
  "cpu": z.number().int().describe(
    "The CPU configuration in terms of number of cores required for the run.",
  ).nullish(),
});

const RunProperties = z.looseObject({
  "runId": z.string().describe("The unique identifier for the run.").nullish(),
  "status": z.string().describe("The current status of the run.").nullish(),
  "lastUpdatedTime": z.string().describe("The last updated time for the run.")
    .nullish(),
  "runType": z.string().describe("The type of run.").nullish(),
  "agentPoolName": z.string().describe("The dedicated agent pool for the run.")
    .nullish(),
  "createTime": z.string().describe("The time the run was scheduled.")
    .nullish(),
  "startTime": z.string().describe("The time the run started.").nullish(),
  "finishTime": z.string().describe("The time the run finished.").nullish(),
  "outputImages": z.array(ImageDescriptor).describe(
    "The list of all images that were generated from the run. This is applicable if the run generates base image dependencies.",
  ).nullish(),
  "task": z.string().describe("The task against which run was scheduled.")
    .nullish(),
  "imageUpdateTrigger": ImageUpdateTrigger.describe(
    "The image update trigger that caused the run. This is applicable if the task has base image trigger configured.",
  ).nullish(),
  "sourceTrigger": SourceTriggerDescriptor.describe(
    "The source trigger that caused the run.",
  ).nullish(),
  "timerTrigger": TimerTriggerDescriptor.describe(
    "The timer trigger that caused the run.",
  ).nullish(),
  "platform": PlatformProperties.describe(
    "The platform properties against which the run will happen.",
  ).nullish(),
  "agentConfiguration": AgentProperties.describe(
    "The machine configuration of the run agent.",
  ).nullish(),
  "sourceRegistryAuth": z.string().describe(
    "The scope of the credentials that were used to login to the source registry during this run.",
  ).nullish(),
  "customRegistries": z.array(z.string()).describe(
    "The list of custom registries that were logged in during this run.",
  ).nullish(),
  "runErrorMessage": z.string().describe(
    "The error message received from backend systems after the run is scheduled.",
  ).nullish(),
  "updateTriggerToken": z.string().describe(
    "The update trigger token passed for the Run.",
  ).nullish(),
  "logArtifact": ImageDescriptor.describe(
    "The image description for the log artifact.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state of a run.")
    .nullish(),
  "isArchiveEnabled": z.boolean().describe(
    "The value that indicates whether archiving is enabled or not.",
  ).nullish(),
});

const Run = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The run ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RunProperties.describe("The properties of a run.").nullish(),
});

const TaskRunProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of this task run",
  ).nullish(),
  "runRequest": RunRequest.describe("The request (parameters) for the run")
    .nullish(),
  "runResult": Run.describe("The result of this task run").nullish(),
  "forceUpdateTag": z.string().describe(
    "How the run should be forced to rerun even if the run request configuration has not changed",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const TaskRun = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the task run.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TaskRunProperties.describe(
    "The properties associated with the task run, i.e., request and result of the run",
  ).nullish(),
  "identity": IdentityProperties.describe("Identity for the resource.")
    .nullish(),
  "location": z.string().describe("The location of the resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TaskRunPropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityPropertiesUpdate.nullish(),
  "properties": TaskRunPropertiesUpdateParametersUpdate.nullish(),
  "location": z.string().nullish(),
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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-task-run (path parameter taskRunName).",
  ).optional(),
  "properties": z.object({
    "runRequest": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("DockerBuildRequest"),
        z.literal("FileTaskRunRequest"),
        z.literal("TaskRunRequest"),
        z.literal("EncodedTaskRunRequest"),
      ]).describe("The type of the run request.").nullish(),
      "isArchiveEnabled": z.boolean().describe(
        "The value that indicates whether archiving is enabled for the run or not.",
      ).nullish(),
      "agentPoolName": z.string().describe(
        "The dedicated agent pool for the run.",
      ).nullish(),
      "logTemplate": z.string().describe(
        "The template that describes the repository and tag information for run log artifact.",
      ).nullish(),
      "imageNames": z.array(z.string()).describe(
        "The fully qualified image names including the repository and tag.",
      ).nullish(),
      "isPushEnabled": z.boolean().describe(
        "The value of this property indicates whether the image built should be pushed to the registry or not.",
      ).nullish(),
      "noCache": z.boolean().describe(
        "The value of this property indicates whether the image cache is enabled or not.",
      ).nullish(),
      "dockerFilePath": z.string().describe(
        "The Docker file path relative to the source location.",
      ).nullish(),
      "target": z.string().describe(
        "The name of the target build stage for the docker build.",
      ).nullish(),
      "arguments": z.array(ArgumentInput).describe(
        "The collection of override arguments to be used when executing the run.",
      ).nullish(),
      "timeout": z.number().int().describe("Run timeout in seconds.").nullish(),
      "platform": PlatformPropertiesInput.describe(
        "The platform properties against which the run has to happen.",
      ).nullish(),
      "agentConfiguration": AgentPropertiesInput.describe(
        "The machine configuration of the run agent.",
      ).nullish(),
      "sourceLocation": z.string().describe(
        "The URL(absolute or relative) of the source context. It can be an URL to a tar or git repository.\nIf it is relative URL, the relative path should be obtained from calling listBuildSourceUploadUrl API.",
      ).nullish(),
      "credentials": CredentialsInput.describe(
        "The properties that describes a set of credentials that will be used when this run is invoked.",
      ).nullish(),
      "taskFilePath": z.string().describe(
        "The template/definition file path relative to the source.",
      ).nullish(),
      "valuesFilePath": z.string().describe(
        "The values/parameters file path relative to the source.",
      ).nullish(),
      "values": z.array(SetValueInput).describe(
        "The collection of overridable values that can be passed when running a task.",
      ).nullish(),
      "taskId": z.string().describe(
        "The resource ID of task against which run has to be queued.",
      ).nullish(),
      "overrideTaskStepProperties": OverrideTaskStepPropertiesInput.describe(
        "Set of overridable parameters that can be passed when running a Task.",
      ).nullish(),
      "encodedTaskContent": z.string().describe(
        "Base64 encoded value of the template/definition file content.",
      ).nullish(),
      "encodedValuesContent": z.string().describe(
        "Base64 encoded value of the parameters/values file content.",
      ).nullish(),
    }).describe("The request (parameters) for the run").nullish(),
    "forceUpdateTag": z.string().describe(
      "How the run should be forced to rerun even if the run request configuration has not changed",
    ).nullish(),
  }).describe(
    "The properties associated with the task run, i.e., request and result of the run",
  ).nullish(),
  "identity": IdentityPropertiesInput.describe("Identity for the resource.")
    .nullish(),
  "location": z.string().describe("The location of the resource").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The ARM resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/taskRuns. Registered at `@swamp/azure/containerregistry/registry-task-run`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-task-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, registryName, name, properties, identity, location, tags",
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
        "Microsoft.ContainerRegistry/registries/taskRuns as last read from Azure",
      schema: TaskRun,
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
      description: "A registry-task-run found by list, named from its ARM ID",
      schema: TaskRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-task-run, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the detailed information for a given task run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-task-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a task run with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified task run resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-task-run resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "getDetails": {
      description:
        "Gets the detailed information for a given task run that includes all secrets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDetails"],
          "getDetails",
          args,
          false,
        ),
    },
  },
};
