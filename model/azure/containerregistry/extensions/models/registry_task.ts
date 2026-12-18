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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-task
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/tasks.
 *
 * The task that has the ARM resource and task properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "getDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}/listDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/tasks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tasks/{taskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "taskName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.agentPoolName",
        "2019-06-01-preview",
        null,
      ],
      [
        "properties.step.type",
        "2019-04-01",
        null,
      ],
      [
        "properties.trigger.timerTriggers",
        "2019-04-01",
        null,
      ],
      [
        "properties.trigger.timerTriggers[].schedule",
        "2019-04-01",
        null,
      ],
      [
        "properties.trigger.timerTriggers[].status",
        "2019-04-01",
        null,
      ],
      [
        "properties.trigger.timerTriggers[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.trigger.baseImageTrigger.updateTriggerEndpoint",
        "2019-06-01-preview",
        null,
      ],
      [
        "properties.trigger.baseImageTrigger.updateTriggerPayloadType",
        "2019-06-01-preview",
        null,
      ],
      [
        "properties.credentials.sourceRegistry.identity",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.logTemplate",
        "2019-06-01-preview",
        null,
      ],
      [
        "properties.isSystemTask",
        "2019-06-01-preview",
        null,
      ],
      [
        "identity",
        "2019-04-01",
        null,
      ],
      [
        "identity.type",
        "2019-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2019-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const TaskStepPropertiesInput = z.looseObject({
  "type": z.string().describe(
    "The type of the step. Known values: Docker, FileTask, EncodedTask.",
  ),
  "contextPath": z.string().describe(
    "The URL(absolute or relative) of the source context for the task step.",
  ).nullish(),
  "contextAccessToken": z.string().describe(
    "The token (git PAT or SAS token of storage account blob) associated with the context for a step.",
  ).nullish(),
});

const TimerTriggerInput = z.object({
  "schedule": z.string().describe("The CRON expression for the task schedule"),
  "status": z.string().describe(
    "The current status of trigger. Known values: Disabled, Enabled.",
  ).nullish(),
  "name": z.string().describe("The name of the trigger."),
});

const AuthInfoInput = z.object({
  "tokenType": z.string().describe(
    "The type of Auth token. Known values: PAT, OAuth.",
  ),
  "token": z.string().describe(
    "The access token used to access the source control provider.",
  ),
  "refreshToken": z.string().describe(
    "The refresh token used to refresh the access token.",
  ).nullish(),
  "scope": z.string().describe("The scope of the access token.").nullish(),
  "expiresIn": z.number().int().describe(
    "Time in seconds that the token remains valid",
  ).nullish(),
});

const SourcePropertiesInput = z.object({
  "sourceControlType": z.string().describe(
    "The type of source control service. Known values: Github, VisualStudioTeamService.",
  ),
  "repositoryUrl": z.string().describe(
    "The full URL to the source code repository",
  ),
  "branch": z.string().describe("The branch name of the source code.")
    .nullish(),
  "sourceControlAuthProperties": AuthInfoInput.describe(
    "The authorization properties for accessing the source code repository and to set up\nwebhooks for notifications.",
  ).nullish(),
});

const SourceTriggerInput = z.object({
  "sourceRepository": SourcePropertiesInput.describe(
    "The properties that describes the source(code) for the task.",
  ),
  "sourceTriggerEvents": z.array(z.string()).describe(
    "The source event corresponding to the trigger.",
  ),
  "status": z.string().describe(
    "The current status of trigger. Known values: Disabled, Enabled.",
  ).nullish(),
  "name": z.string().describe("The name of the trigger."),
});

const BaseImageTriggerInput = z.object({
  "baseImageTriggerType": z.string().describe(
    "The type of the auto trigger for base image dependency updates. Known values: All, Runtime.",
  ),
  "updateTriggerEndpoint": z.string().describe(
    "The endpoint URL for receiving update triggers.",
  ).nullish(),
  "updateTriggerPayloadType": z.string().describe(
    "Type of Payload body for Base image update triggers. Known values: Default, Token.",
  ).nullish(),
  "status": z.string().describe(
    "The current status of trigger. Known values: Disabled, Enabled.",
  ).nullish(),
  "name": z.string().describe("The name of the trigger."),
});

const TriggerPropertiesInput = z.object({
  "timerTriggers": z.array(TimerTriggerInput).describe(
    "The collection of timer triggers.",
  ).nullish(),
  "sourceTriggers": z.array(SourceTriggerInput).describe(
    "The collection of triggers based on source code repository.",
  ).nullish(),
  "baseImageTrigger": BaseImageTriggerInput.describe(
    "The trigger based on base image dependencies.",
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

const TaskPropertiesInput = z.object({
  "status": z.string().describe(
    "The current status of task. Known values: Disabled, Enabled.",
  ).nullish(),
  "platform": PlatformPropertiesInput.describe(
    "The platform properties against which the run has to happen.",
  ).nullish(),
  "agentConfiguration": AgentPropertiesInput.describe(
    "The machine configuration of the run agent.",
  ).nullish(),
  "agentPoolName": z.string().describe("The dedicated agent pool for the task.")
    .nullish(),
  "timeout": z.number().int().describe("Run timeout in seconds.").nullish(),
  "step": TaskStepPropertiesInput.describe("The properties of a task step.")
    .nullish(),
  "trigger": TriggerPropertiesInput.describe(
    "The properties that describe all triggers for the task.",
  ).nullish(),
  "credentials": CredentialsInput.describe(
    "The properties that describes a set of credentials that will be used when this run is invoked.",
  ).nullish(),
  "logTemplate": z.string().describe(
    "The template that describes the repository and tag information for run log artifact.",
  ).nullish(),
  "isSystemTask": z.boolean().describe(
    "The value of this property indicates whether the task resource is system task or not.",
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

const ArgumentInput = z.object({
  "name": z.string().describe("The name of the argument."),
  "value": z.string().describe("The value of the argument."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the argument represents a secret and want to be removed from build logs.",
  ).nullish(),
});

const SetValueInput = z.object({
  "name": z.string().describe("The name of the overridable value."),
  "value": z.string().describe("The overridable value."),
  "isSecret": z.boolean().describe(
    "Flag to indicate whether the value represents a secret or not.",
  ).nullish(),
});

const TimerTriggerUpdateParametersInput = z.object({
  "schedule": z.string().describe("The CRON expression for the task schedule")
    .nullish(),
  "status": z.string().describe(
    "The current status of trigger. Known values: Disabled, Enabled.",
  ).nullish(),
  "name": z.string().describe("The name of the trigger."),
});

const AuthInfoUpdateParametersInput = z.object({
  "tokenType": z.string().describe(
    "The type of Auth token. Known values: PAT, OAuth.",
  ).nullish(),
  "token": z.string().describe(
    "The access token used to access the source control provider.",
  ).nullish(),
  "refreshToken": z.string().describe(
    "The refresh token used to refresh the access token.",
  ).nullish(),
  "scope": z.string().describe("The scope of the access token.").nullish(),
  "expiresIn": z.number().int().describe(
    "Time in seconds that the token remains valid",
  ).nullish(),
});

const SourceUpdateParametersInput = z.object({
  "sourceControlType": z.string().describe(
    "The type of source control service. Known values: Github, VisualStudioTeamService.",
  ).nullish(),
  "repositoryUrl": z.string().describe(
    "The full URL to the source code repository",
  ).nullish(),
  "branch": z.string().describe("The branch name of the source code.")
    .nullish(),
  "sourceControlAuthProperties": AuthInfoUpdateParametersInput.describe(
    "The authorization properties for accessing the source code repository and to set up\nwebhooks for notifications.",
  ).nullish(),
});

const SourceTriggerUpdateParametersInput = z.object({
  "sourceRepository": SourceUpdateParametersInput.describe(
    "The properties that describes the source(code) for the task.",
  ).nullish(),
  "sourceTriggerEvents": z.array(z.string()).describe(
    "The source event corresponding to the trigger.",
  ).nullish(),
  "status": z.string().describe(
    "The current status of trigger. Known values: Disabled, Enabled.",
  ).nullish(),
  "name": z.string().describe("The name of the trigger."),
});

const PlatformPropertiesCreate: z.ZodType = z.object({
  "os": z.string().nullish(),
  "architecture": z.string().nullish(),
  "variant": z.string().nullish(),
});

const AgentPropertiesCreate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
});

const ArgumentCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const DockerBuildStepCreate: z.ZodType = z.object({
  "type": z.literal("Docker"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "imageNames": z.array(z.string()).nullish(),
  "isPushEnabled": z.boolean().nullish(),
  "noCache": z.boolean().nullish(),
  "dockerFilePath": z.string().nullish(),
  "target": z.string().nullish(),
  "arguments": z.array(ArgumentCreate).nullish(),
});

const SetValueCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const FileTaskStepCreate: z.ZodType = z.object({
  "type": z.literal("FileTask"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "taskFilePath": z.string().nullish(),
  "valuesFilePath": z.string().nullish(),
  "values": z.array(SetValueCreate).nullish(),
});

const EncodedTaskStepCreate: z.ZodType = z.object({
  "type": z.literal("EncodedTask"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "encodedTaskContent": z.string().nullish(),
  "encodedValuesContent": z.string().nullish(),
  "values": z.array(SetValueCreate).nullish(),
});

const TaskStepPropertiesCreate: z.ZodType = z.union([
  DockerBuildStepCreate,
  FileTaskStepCreate,
  EncodedTaskStepCreate,
  z.object({
    "type": z.string().nullish(),
    "contextPath": z.string().nullish(),
    "contextAccessToken": z.string().nullish(),
  }),
]);

const TimerTriggerCreate: z.ZodType = z.object({
  "schedule": z.string().nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const AuthInfoCreate: z.ZodType = z.object({
  "tokenType": z.string().nullish(),
  "token": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "scope": z.string().nullish(),
  "expiresIn": z.number().int().nullish(),
});

const SourcePropertiesCreate: z.ZodType = z.object({
  "sourceControlType": z.string().nullish(),
  "repositoryUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "sourceControlAuthProperties": AuthInfoCreate.nullish(),
});

const SourceTriggerCreate: z.ZodType = z.object({
  "sourceRepository": SourcePropertiesCreate.nullish(),
  "sourceTriggerEvents": z.array(z.string()).nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const BaseImageTriggerCreate: z.ZodType = z.object({
  "baseImageTriggerType": z.string().nullish(),
  "updateTriggerEndpoint": z.string().nullish(),
  "updateTriggerPayloadType": z.string().nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const TriggerPropertiesCreate: z.ZodType = z.object({
  "timerTriggers": z.array(TimerTriggerCreate).nullish(),
  "sourceTriggers": z.array(SourceTriggerCreate).nullish(),
  "baseImageTrigger": BaseImageTriggerCreate.nullish(),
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

const TaskPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "platform": PlatformPropertiesCreate.nullish(),
  "agentConfiguration": AgentPropertiesCreate.nullish(),
  "agentPoolName": z.string().nullish(),
  "timeout": z.number().int().nullish(),
  "step": TaskStepPropertiesCreate.nullish(),
  "trigger": TriggerPropertiesCreate.nullish(),
  "credentials": CredentialsCreate.nullish(),
  "logTemplate": z.string().nullish(),
  "isSystemTask": z.boolean().nullish(),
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

const PlatformUpdateParametersUpdate: z.ZodType = z.object({
  "os": z.string().nullish(),
  "architecture": z.string().nullish(),
  "variant": z.string().nullish(),
});

const AgentPropertiesUpdate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
});

const ArgumentUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const DockerBuildStepUpdateParametersUpdate: z.ZodType = z.object({
  "type": z.literal("Docker"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "imageNames": z.array(z.string()).nullish(),
  "isPushEnabled": z.boolean().nullish(),
  "noCache": z.boolean().nullish(),
  "dockerFilePath": z.string().nullish(),
  "arguments": z.array(ArgumentUpdate).nullish(),
  "target": z.string().nullish(),
});

const SetValueUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const FileTaskStepUpdateParametersUpdate: z.ZodType = z.object({
  "type": z.literal("FileTask"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "taskFilePath": z.string().nullish(),
  "valuesFilePath": z.string().nullish(),
  "values": z.array(SetValueUpdate).nullish(),
});

const EncodedTaskStepUpdateParametersUpdate: z.ZodType = z.object({
  "type": z.literal("EncodedTask"),
  "contextPath": z.string().nullish(),
  "contextAccessToken": z.string().nullish(),
  "encodedTaskContent": z.string().nullish(),
  "encodedValuesContent": z.string().nullish(),
  "values": z.array(SetValueUpdate).nullish(),
});

const TaskStepUpdateParametersUpdate: z.ZodType = z.union([
  DockerBuildStepUpdateParametersUpdate,
  FileTaskStepUpdateParametersUpdate,
  EncodedTaskStepUpdateParametersUpdate,
  z.object({
    "type": z.string().nullish(),
    "contextPath": z.string().nullish(),
    "contextAccessToken": z.string().nullish(),
  }),
]);

const TimerTriggerUpdateParametersUpdate: z.ZodType = z.object({
  "schedule": z.string().nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const AuthInfoUpdateParametersUpdate: z.ZodType = z.object({
  "tokenType": z.string().nullish(),
  "token": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "scope": z.string().nullish(),
  "expiresIn": z.number().int().nullish(),
});

const SourceUpdateParametersUpdate: z.ZodType = z.object({
  "sourceControlType": z.string().nullish(),
  "repositoryUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "sourceControlAuthProperties": AuthInfoUpdateParametersUpdate.nullish(),
});

const SourceTriggerUpdateParametersUpdate: z.ZodType = z.object({
  "sourceRepository": SourceUpdateParametersUpdate.nullish(),
  "sourceTriggerEvents": z.array(z.string()).nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const BaseImageTriggerUpdateParametersUpdate: z.ZodType = z.object({
  "baseImageTriggerType": z.string().nullish(),
  "updateTriggerEndpoint": z.string().nullish(),
  "updateTriggerPayloadType": z.string().nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
});

const TriggerUpdateParametersUpdate: z.ZodType = z.object({
  "timerTriggers": z.array(TimerTriggerUpdateParametersUpdate).nullish(),
  "sourceTriggers": z.array(SourceTriggerUpdateParametersUpdate).nullish(),
  "baseImageTrigger": BaseImageTriggerUpdateParametersUpdate.nullish(),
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

const TaskPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "platform": PlatformUpdateParametersUpdate.nullish(),
  "agentConfiguration": AgentPropertiesUpdate.nullish(),
  "agentPoolName": z.string().nullish(),
  "timeout": z.number().int().nullish(),
  "step": TaskStepUpdateParametersUpdate.nullish(),
  "trigger": TriggerUpdateParametersUpdate.nullish(),
  "credentials": CredentialsUpdate.nullish(),
  "logTemplate": z.string().nullish(),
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

const BaseImageDependency = z.looseObject({
  "type": z.string().describe("The type of the base image dependency.")
    .nullish(),
  "registry": z.string().describe("The registry login server.").nullish(),
  "repository": z.string().describe("The repository name.").nullish(),
  "tag": z.string().describe("The tag name.").nullish(),
  "digest": z.string().describe(
    "The sha256-based digest of the image manifest.",
  ).nullish(),
});

const TaskStepProperties = z.looseObject({
  "type": z.string().describe("The type of the step.").nullish(),
  "baseImageDependencies": z.array(BaseImageDependency).describe(
    "List of base image dependencies for a step.",
  ).nullish(),
  "contextPath": z.string().describe(
    "The URL(absolute or relative) of the source context for the task step.",
  ).nullish(),
  "contextAccessToken": z.string().describe(
    "The token (git PAT or SAS token of storage account blob) associated with the context for a step.",
  ).nullish(),
});

const TimerTrigger = z.looseObject({
  "schedule": z.string().describe("The CRON expression for the task schedule")
    .nullish(),
  "status": z.string().describe("The current status of trigger.").nullish(),
  "name": z.string().describe("The name of the trigger.").nullish(),
});

const AuthInfo = z.looseObject({
  "tokenType": z.string().describe("The type of Auth token.").nullish(),
  "token": z.string().describe(
    "The access token used to access the source control provider.",
  ).nullish(),
  "refreshToken": z.string().describe(
    "The refresh token used to refresh the access token.",
  ).nullish(),
  "scope": z.string().describe("The scope of the access token.").nullish(),
  "expiresIn": z.number().int().describe(
    "Time in seconds that the token remains valid",
  ).nullish(),
});

const SourceProperties = z.looseObject({
  "sourceControlType": z.string().describe(
    "The type of source control service.",
  ).nullish(),
  "repositoryUrl": z.string().describe(
    "The full URL to the source code repository",
  ).nullish(),
  "branch": z.string().describe("The branch name of the source code.")
    .nullish(),
  "sourceControlAuthProperties": AuthInfo.describe(
    "The authorization properties for accessing the source code repository and to set up\nwebhooks for notifications.",
  ).nullish(),
});

const SourceTrigger = z.looseObject({
  "sourceRepository": SourceProperties.describe(
    "The properties that describes the source(code) for the task.",
  ).nullish(),
  "sourceTriggerEvents": z.array(z.string()).describe(
    "The source event corresponding to the trigger.",
  ).nullish(),
  "status": z.string().describe("The current status of trigger.").nullish(),
  "name": z.string().describe("The name of the trigger.").nullish(),
});

const BaseImageTrigger = z.looseObject({
  "baseImageTriggerType": z.string().describe(
    "The type of the auto trigger for base image dependency updates.",
  ).nullish(),
  "updateTriggerEndpoint": z.string().describe(
    "The endpoint URL for receiving update triggers.",
  ).nullish(),
  "updateTriggerPayloadType": z.string().describe(
    "Type of Payload body for Base image update triggers.",
  ).nullish(),
  "status": z.string().describe("The current status of trigger.").nullish(),
  "name": z.string().describe("The name of the trigger.").nullish(),
});

const TriggerProperties = z.looseObject({
  "timerTriggers": z.array(TimerTrigger).describe(
    "The collection of timer triggers.",
  ).nullish(),
  "sourceTriggers": z.array(SourceTrigger).describe(
    "The collection of triggers based on source code repository.",
  ).nullish(),
  "baseImageTrigger": BaseImageTrigger.describe(
    "The trigger based on base image dependencies.",
  ).nullish(),
});

const SourceRegistryCredentials = z.looseObject({
  "identity": z.string().describe(
    "The Entra identity used for source registry login.\nThe value is `[system]` for system-assigned managed identity, `[caller]` for caller identity,\nand client ID for user-assigned managed identity.",
  ).nullish(),
  "loginMode": z.string().describe(
    "The authentication mode which determines the source registry login scope. The credentials for the source registry\nwill be generated using the given scope. These credentials will be used to login to\nthe source registry during the run.",
  ).nullish(),
});

const SecretObject = z.looseObject({
  "value": z.string().describe(
    "The value of the secret. The format of this value will be determined\nbased on the type of the secret object. If the type is Opaque, the value will be\nused as is without any modification.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the secret object which determines how the value of the secret object has to be\ninterpreted.",
  ).nullish(),
});

const CustomRegistryCredentials = z.looseObject({
  "userName": SecretObject.describe(
    "The username for logging into the custom registry.",
  ).nullish(),
  "password": SecretObject.describe(
    "The password for logging into the custom registry. The password is a secret\nobject that allows multiple ways of providing the value for it.",
  ).nullish(),
  "identity": z.string().describe(
    "Indicates the managed identity assigned to the custom credential. If a user-assigned identity\nthis value is the Client ID. If a system-assigned identity, the value will be `system`. In\nthe case of a system-assigned identity, the Client ID will be determined by the runner. This\nidentity may be used to authenticate to key vault to retrieve credentials or it may be the only\nsource of authentication used for accessing the registry.",
  ).nullish(),
});

const Credentials = z.looseObject({
  "sourceRegistry": SourceRegistryCredentials.describe(
    "Describes the credential parameters for accessing the source registry.",
  ).nullish(),
  "customRegistries": z.record(z.string(), CustomRegistryCredentials.nullable())
    .describe(
      "Describes the credential parameters for accessing other custom registries. The key\nfor the dictionary item will be the registry login server (myregistry.azurecr.io) and\nthe value of the item will be the registry credentials for accessing the registry.",
    ).nullish(),
});

const TaskProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the task.",
  ).nullish(),
  "creationDate": z.string().describe("The creation date of task.").nullish(),
  "status": z.string().describe("The current status of task.").nullish(),
  "platform": PlatformProperties.describe(
    "The platform properties against which the run has to happen.",
  ).nullish(),
  "agentConfiguration": AgentProperties.describe(
    "The machine configuration of the run agent.",
  ).nullish(),
  "agentPoolName": z.string().describe("The dedicated agent pool for the task.")
    .nullish(),
  "timeout": z.number().int().describe("Run timeout in seconds.").nullish(),
  "step": TaskStepProperties.describe("The properties of a task step.")
    .nullish(),
  "trigger": TriggerProperties.describe(
    "The properties that describe all triggers for the task.",
  ).nullish(),
  "credentials": Credentials.describe(
    "The properties that describes a set of credentials that will be used when this run is invoked.",
  ).nullish(),
  "logTemplate": z.string().describe(
    "The template that describes the repository and tag information for run log artifact.",
  ).nullish(),
  "isSystemTask": z.boolean().describe(
    "The value of this property indicates whether the task resource is system task or not.",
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

const Task = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the container registry task.")
    .nullish(),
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
  "properties": TaskProperties.describe("The properties of a task.").nullish(),
  "identity": IdentityProperties.describe("Identity for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": TaskPropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityPropertiesUpdate.nullish(),
  "properties": TaskPropertiesUpdateParametersUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-task (path parameter taskName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "status": z.string().describe(
      "The current status of task. Known values: Disabled, Enabled.",
    ).nullish(),
    "platform": z.object({
      "os": z.string().describe(
        "The operating system type required for the run. Known values: Windows, Linux.",
      ).nullish(),
      "architecture": z.string().describe(
        "The OS architecture. Known values: amd64, x86, 386, arm, arm64.",
      ).nullish(),
      "variant": z.string().describe(
        "Variant of the CPU. Known values: v6, v7, v8.",
      ).nullish(),
    }).describe("The platform properties against which the run has to happen.")
      .nullish(),
    "agentConfiguration": AgentPropertiesInput.describe(
      "The machine configuration of the run agent.",
    ).nullish(),
    "agentPoolName": z.string().describe(
      "The dedicated agent pool for the task.",
    ).nullish(),
    "timeout": z.number().int().describe("Run timeout in seconds.").nullish(),
    "step": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("Docker"),
        z.literal("FileTask"),
        z.literal("EncodedTask"),
      ]).describe(
        "The type of the step. Known values: Docker, FileTask, EncodedTask.",
      ).nullish(),
      "contextPath": z.string().describe(
        "The URL(absolute or relative) of the source context for the task step.",
      ).nullish(),
      "contextAccessToken": z.string().describe(
        "The token (git PAT or SAS token of storage account blob) associated with the context for a step.",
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
        "The Docker file path relative to the source context.",
      ).nullish(),
      "target": z.string().describe(
        "The name of the target build stage for the docker build.",
      ).nullish(),
      "arguments": z.array(ArgumentInput).describe(
        "The collection of override arguments to be used when executing this build step.",
      ).nullish(),
      "taskFilePath": z.string().describe(
        "The task template/definition file path relative to the source context.",
      ).nullish(),
      "valuesFilePath": z.string().describe(
        "The task values/parameters file path relative to the source context.",
      ).nullish(),
      "values": z.array(SetValueInput).describe(
        "The collection of overridable values that can be passed when running a task.",
      ).nullish(),
      "encodedTaskContent": z.string().describe(
        "Base64 encoded value of the template/definition file content.",
      ).nullish(),
      "encodedValuesContent": z.string().describe(
        "Base64 encoded value of the parameters/values file content.",
      ).nullish(),
    }).describe("The properties of a task step.").nullish(),
    "trigger": z.object({
      "timerTriggers": z.union([
        z.array(TimerTriggerInput),
        z.array(TimerTriggerUpdateParametersInput),
      ]).describe("The collection of timer triggers.").nullish(),
      "sourceTriggers": z.union([
        z.array(SourceTriggerInput),
        z.array(SourceTriggerUpdateParametersInput),
      ]).describe("The collection of triggers based on source code repository.")
        .nullish(),
      "baseImageTrigger": z.object({
        "baseImageTriggerType": z.string().describe(
          "The type of the auto trigger for base image dependency updates. Known values: All, Runtime.",
        ).nullish(),
        "updateTriggerEndpoint": z.string().describe(
          "The endpoint URL for receiving update triggers.",
        ).nullish(),
        "updateTriggerPayloadType": z.string().describe(
          "Type of Payload body for Base image update triggers. Known values: Default, Token.",
        ).nullish(),
        "status": z.string().describe(
          "The current status of trigger. Known values: Disabled, Enabled.",
        ).nullish(),
        "name": z.string().describe("The name of the trigger.").nullish(),
      }).describe("The trigger based on base image dependencies.").nullish(),
    }).describe("The properties that describe all triggers for the task.")
      .nullish(),
    "credentials": CredentialsInput.describe(
      "The properties that describes a set of credentials that will be used when this run is invoked.",
    ).nullish(),
    "logTemplate": z.string().describe(
      "The template that describes the repository and tag information for run log artifact.",
    ).nullish(),
    "isSystemTask": z.boolean().describe(
      "The value of this property indicates whether the task resource is system task or not.",
    ).nullish(),
  }).describe("The properties of a task.").nullish(),
  "identity": IdentityPropertiesInput.describe("Identity for the resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/tasks. Registered at `@swamp/azure/containerregistry/registry-task`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-task",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ContainerRegistry/registries/tasks as last read from Azure",
      schema: Task,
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
      description: "A registry-task found by list, named from its ARM ID",
      schema: Task,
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
        "Create the registry-task, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a specified task.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-task is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a task with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified task.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-task resources; each is stored as an item named from its ARM ID. Operations: list.",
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
        "Returns a task with extended information that includes all secrets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDetails"],
          "getDetails",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
