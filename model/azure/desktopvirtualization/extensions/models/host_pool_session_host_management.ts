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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool-session-host-management
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostManagements.
 *
 * Schema for SessionHostManagement properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "list:listByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/initiateSessionHostUpdate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scheduledDateTime",
        "wire": "scheduledDateTime",
      },
      {
        "arg": "scheduledDateTimeZone",
        "wire": "scheduledDateTimeZone",
      },
      {
        "arg": "update",
        "wire": "update",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "controlSessionHostUpdatePost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/controlSessionHostUpdate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "cancelMessage",
        "wire": "cancelMessage",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "controlSessionHostProvisioningPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/controlSessionHostProvisioning",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "cancelMessage",
        "wire": "cancelMessage",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
    ],
  },
  "sessionHostManagementUpdateStatusesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostUpdateStatuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
    ],
  },
  "sessionHostManagementProvisioningStatusesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostProvisioningStatuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "hostPools/sessionHostManagements",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hostPoolName": "hostPoolName",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "properties",
        "2026-04-16",
        null,
      ],
      [
        "properties.scheduledDateTimeZone",
        "2026-04-16",
        null,
      ],
      [
        "properties.update",
        "2026-04-16",
        null,
      ],
      [
        "properties.update.deleteOriginalVm",
        "2026-04-16",
        null,
      ],
      [
        "properties.update.maxVmsRemoved",
        "2026-04-16",
        null,
      ],
      [
        "properties.update.logOffDelayMinutes",
        "2026-04-16",
        null,
      ],
      [
        "properties.update.logOffMessage",
        "2026-04-16",
        null,
      ],
      [
        "properties.provisioning",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.provisioning.setDrainMode",
        "2026-04-16",
        null,
      ],
      [
        "properties.provisioning.instanceCount",
        "2026-04-16",
        null,
      ],
      [
        "properties.provisioning.canaryPolicy",
        "2026-04-16",
        null,
      ],
      [
        "properties.failedSessionHostCleanupPolicy",
        "2026-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HostPoolUpdateConfigurationPropertiesCreate: z.ZodType = z.object({
  "deleteOriginalVm": z.boolean().nullish(),
  "maxVmsRemoved": z.number().int().nullish(),
  "logOffDelayMinutes": z.number().int().nullish(),
  "logOffMessage": z.string().nullish(),
});

const SessionHostProvisioningConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "setDrainMode": z.boolean().nullish(),
    "instanceCount": z.number().int().nullish(),
    "canaryPolicy": z.string().nullish(),
  });

const SessionHostManagementPropertiesCreate: z.ZodType = z.object({
  "scheduledDateTimeZone": z.string().nullish(),
  "update": HostPoolUpdateConfigurationPropertiesCreate.nullish(),
  "provisioning": SessionHostProvisioningConfigurationPropertiesCreate
    .nullish(),
  "failedSessionHostCleanupPolicy": z.string().nullish(),
});

const HostPoolUpdateConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "deleteOriginalVm": z.boolean().nullish(),
  "maxVmsRemoved": z.number().int().nullish(),
  "logOffDelayMinutes": z.number().int().nullish(),
  "logOffMessage": z.string().nullish(),
});

const SessionHostProvisioningConfigurationPatchPropertiesUpdate: z.ZodType = z
  .object({
    "setDrainMode": z.boolean().nullish(),
    "instanceCount": z.number().int().nullish(),
    "canaryPolicy": z.string().nullish(),
  });

const SessionHostManagementPatchPropertiesUpdate: z.ZodType = z.object({
  "scheduledDateTimeZone": z.string().nullish(),
  "update": HostPoolUpdateConfigurationPatchPropertiesUpdate.nullish(),
  "provisioning": SessionHostProvisioningConfigurationPatchPropertiesUpdate
    .nullish(),
  "failedSessionHostCleanupPolicy": z.string().nullish(),
});

const HostPoolUpdateConfigurationPatchPropertiesInput = z.object({
  "deleteOriginalVm": z.boolean().describe(
    "Whether not to save original disk. False by default.",
  ).nullish(),
  "maxVmsRemoved": z.number().int().describe(
    "The maximum number of virtual machines to be removed during hostpool update.",
  ).nullish(),
  "logOffDelayMinutes": z.number().int().describe(
    "Grace period before logging off users in minutes.",
  ).nullish(),
  "logOffMessage": z.string().describe(
    "Log off message sent to user for logoff. Default value is an empty string.",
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

const HostPoolUpdateConfigurationProperties = z.looseObject({
  "deleteOriginalVm": z.boolean().describe(
    "Whether not to save original disk. False by default.",
  ).nullish(),
  "maxVmsRemoved": z.number().int().describe(
    "The maximum number of virtual machines to be removed during hostpool update.",
  ).nullish(),
  "logOffDelayMinutes": z.number().int().describe(
    "Grace period before logging off users in minutes.",
  ).nullish(),
  "logOffMessage": z.string().describe(
    "Log off message sent to user for logoff. Default value is an empty string.",
  ).nullish(),
});

const SessionHostProvisioningConfigurationProperties = z.looseObject({
  "setDrainMode": z.boolean().describe(
    "Whether the session host should be set in drain mode following provisioning.",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "The number of session hosts to exist in the Host Pool.",
  ).nullish(),
  "canaryPolicy": z.string().describe(
    "Policy on whether a Canary VM(a single VM to validate the configuration) should be provisioned during a session host provisioning operation.",
  ).nullish(),
});

const SessionHostManagementProperties = z.looseObject({
  "scheduledDateTimeZone": z.string().describe(
    "Time zone for sessionHostManagement operations as defined in https://docs.microsoft.com/dotnet/api/system.timezoneinfo.findsystemtimezonebyid. Must be set if useLocalTime is true.",
  ).nullish(),
  "update": HostPoolUpdateConfigurationProperties.describe(
    "Parameters for a hostpool update.",
  ).nullish(),
  "provisioning": SessionHostProvisioningConfigurationProperties.describe(
    "Parameters that apply when session hosts are provisioned.",
  ).nullish(),
  "failedSessionHostCleanupPolicy": z.string().describe(
    "The policy that should be applied when the Session Host provisioning operation fails.",
  ).nullish(),
});

const SessionHostManagement = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the sessionHostManagement")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SessionHostManagementProperties.describe(
    "Detailed properties for SessionHostManagement",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SessionHostManagementPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SessionHostManagementPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "hostPoolName": z.string().describe("Path parameter hostPoolName.")
    .optional(),
  "properties": z.object({
    "scheduledDateTimeZone": z.string().describe(
      "Time zone for sessionHostManagement operations as defined in https://docs.microsoft.com/dotnet/api/system.timezoneinfo.findsystemtimezonebyid. Must be set if useLocalTime is true.",
    ).nullish(),
    "update": z.object({
      "deleteOriginalVm": z.boolean().describe(
        "Whether not to save original disk. False by default.",
      ).nullish(),
      "maxVmsRemoved": z.number().int().describe(
        "The maximum number of virtual machines to be removed during hostpool update.",
      ).nullish(),
      "logOffDelayMinutes": z.number().int().describe(
        "Grace period before logging off users in minutes.",
      ).nullish(),
      "logOffMessage": z.string().describe(
        "Log off message sent to user for logoff. Default value is an empty string.",
      ).nullish(),
    }).describe("Parameters for a hostpool update.").nullish(),
    "provisioning": z.object({
      "setDrainMode": z.boolean().describe(
        "Whether the session host should be set in drain mode following provisioning.",
      ).nullish(),
      "instanceCount": z.number().int().describe(
        "The number of session hosts to exist in the Host Pool.",
      ).nullish(),
      "canaryPolicy": z.string().describe(
        "Policy on whether a Canary VM(a single VM to validate the configuration) should be provisioned during a session host provisioning operation. Known values: Auto, Never, Always.",
      ).nullish(),
    }).describe("Parameters that apply when session hosts are provisioned.")
      .nullish(),
    "failedSessionHostCleanupPolicy": z.string().describe(
      "The policy that should be applied when the Session Host provisioning operation fails. Known values: KeepAll, KeepOne, KeepNone.",
    ).nullish(),
  }).describe("Detailed properties for SessionHostManagement").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostManagements. Registered at `@swamp/azure/desktopvirtualization/host-pool-session-host-management`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/host-pool-session-host-management",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, hostPoolName, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: sessionHostManagementUpdateStatusesGet, sessionHostManagementProvisioningStatusesGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.DesktopVirtualization/hostPools/sessionHostManagements as last read from Azure",
      schema: SessionHostManagement,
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
        "A host-pool-session-host-management found by list, named from its ARM ID",
      schema: SessionHostManagement,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the host-pool-session-host-management, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SessionHostManagement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool-session-host-management is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SessionHostManagement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List host-pool-session-host-management resources; each is stored as an item named from its ARM ID. Operations: listByHostPool.",
      arguments: z.object({
        listOperation: z.enum(["listByHostPool"]).default("listByHostPool")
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
    "post": {
      description:
        "Initiates a hostpool update or schedule an update for the future.",
      arguments: z.object({
        "scheduledDateTime": z.string().describe(
          "The timestamp that the update validation is scheduled for. If none is provided, the update will be executed immediately",
        ).nullish(),
        "scheduledDateTimeZone": z.string().describe(
          "The timeZone as defined in https://docs.microsoft.com/dotnet/api/system.timezoneinfo.findsystemtimezonebyid.",
        ).nullish(),
        "update": HostPoolUpdateConfigurationPatchPropertiesInput.describe(
          "settings for management information for the hostpool update operation. If none is provided the update will use the settings saved in the sessionHostManagement object.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "controlSessionHostUpdatePost": {
      description: "Control actions on a session host update.",
      arguments: z.object({
        "action": z.string().describe(
          "Action types for controlling hostpool update. Known values: Start, Pause, Cancel, Retry, Resume.",
        ).nullish(),
        "cancelMessage": z.string().describe(
          "The cancel message sent to the user on the session host. This is can only be specified if the action is 'Cancel'.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["controlSessionHostUpdatePost"],
          "controlSessionHostUpdatePost",
          args,
          true,
        ),
    },
    "controlSessionHostProvisioningPost": {
      description: "Control provisioning of a hostpool.",
      arguments: z.object({
        "action": z.string().describe(
          "Action types for controlling hostpool update. Known values: Cancel.",
        ).nullish(),
        "cancelMessage": z.string().describe(
          "The cancel message sent to the user on the session host.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["controlSessionHostProvisioningPost"],
          "controlSessionHostProvisioningPost",
          args,
          true,
        ),
    },
    "sessionHostManagementUpdateStatusesGet": {
      description: "Get a SessionHostManagementUpdateStatus.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sessionHostManagementUpdateStatusesGet"],
          "sessionHostManagementUpdateStatusesGet",
          args,
          false,
        ),
    },
    "sessionHostManagementProvisioningStatusesGet": {
      description:
        "Get the session host provisioning status for a given hostpool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sessionHostManagementProvisioningStatusesGet"],
          "sessionHostManagementProvisioningStatusesGet",
          args,
          false,
        ),
    },
  },
};
