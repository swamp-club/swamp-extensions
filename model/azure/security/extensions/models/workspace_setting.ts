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

// Auto-generated extension model for @swamp/azure/security/workspace-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/workspaceSettings.
 *
 * Configures where to store the OMS agent data for workspaces under a scope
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings/{workspaceSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings/{workspaceSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings/{workspaceSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings/{workspaceSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "workspaceSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/workspaceSettings/{workspaceSettingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "workspaceSettingName": "name",
    },
    "knownApiVersions": [
      "2017-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.workspaceId",
        "2026-01-01",
        null,
      ],
      [
        "properties.scope",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspaceSettingPropertiesInput = z.object({
  "workspaceId": z.string().describe(
    "The full Azure ID of the workspace to save the data in",
  ),
  "scope": z.string().describe(
    "All the VMs in this scope will send their security data to the mentioned workspace unless overridden by a setting with more specific scope",
  ),
});

const WorkspaceSettingPropertiesCreate: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "scope": z.string().nullish(),
});

const WorkspaceSettingPropertiesUpdate: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "scope": z.string().nullish(),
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

const WorkspaceSettingProperties = z.looseObject({
  "workspaceId": z.string().describe(
    "The full Azure ID of the workspace to save the data in",
  ).nullish(),
  "scope": z.string().describe(
    "All the VMs in this scope will send their security data to the mentioned workspace unless overridden by a setting with more specific scope",
  ).nullish(),
});

const WorkspaceSetting = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the security setting").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceSettingProperties.describe("Workspace setting data")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkspaceSettingPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkspaceSettingPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the workspace-setting (path parameter workspaceSettingName).",
  ).optional(),
  "properties": WorkspaceSettingPropertiesInput.describe(
    "Workspace setting data",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/workspaceSettings. Registered at `@swamp/azure/security/workspace-setting`. */
export const model = {
  type: "@swamp/azure/security/workspace-setting",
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
        "Microsoft.Security/workspaceSettings as last read from Azure",
      schema: WorkspaceSetting,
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
      description: "A workspace-setting found by list, named from its ARM ID",
      schema: WorkspaceSetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-setting, or converge it to the definition (PUT is idempotent).",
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
        "Settings about where we should store your security data and logs. If the result is empty, it means that no custom-workspace configuration was set",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Settings about where we should store your security data and logs",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the custom workspace settings for this subscription. new VMs will report to the default workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-setting resources; each is stored as an item named from its ARM ID. Operations: list.",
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
