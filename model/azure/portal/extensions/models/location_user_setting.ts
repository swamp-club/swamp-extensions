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

// Auto-generated extension model for @swamp/azure/portal/location-user-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Portal/locations/userSettings.
 *
 * Get current user settings for current signed in user. This operation returns settings for the user's cloud shell preferences including preferred location, storage profile, shell type, font and size settings.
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
      "/providers/Microsoft.Portal/locations/{location}/userSettings/{userSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Portal/locations/{location}/userSettings/{userSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Portal/locations/{location}/userSettings/{userSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Portal/locations/{location}/userSettings/{userSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Portal",
    "resourceType": "locations/userSettings",
    "instancePath":
      "/providers/Microsoft.Portal/locations/{location}/userSettings/{userSettingsName}",
    "pathParams": {
      "location": "location",
      "userSettingsName": "name",
    },
    "knownApiVersions": [
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageProfileInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "Full resource ID of storage account.",
  ).nullish(),
  "fileShareName": z.string().describe(
    "Name of the mounted file share. 63 characters or less, lowercase alphabet, numbers, and -",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("Size of file share").nullish(),
});

const TerminalSettingsInput = z.object({
  "fontSize": z.string().describe(
    "Size of terminal font. Known values: NotSpecified, Small, Medium, Large.",
  ).nullish(),
  "fontStyle": z.string().describe(
    "Style of terminal font. Known values: NotSpecified, Monospace, Courier.",
  ).nullish(),
});

const UserPropertiesInput = z.object({
  "preferredOsType": z.string().describe(
    "The operating system type of the cloud shell. Deprecated, use preferredShellType. Known values: Windows, Linux.",
  ),
  "preferredLocation": z.string().describe(
    "The preferred location of the cloud shell.",
  ),
  "storageProfile": StorageProfileInput.describe(
    "The storage profile of the user settings.",
  ),
  "terminalSettings": TerminalSettingsInput.describe(
    "Settings for terminal appearance.",
  ),
  "preferredShellType": z.string().describe(
    "The shell type of the cloud shell. Known values: bash, pwsh, powershell.",
  ),
});

const StorageProfileCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "fileShareName": z.string().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const TerminalSettingsCreate: z.ZodType = z.object({
  "fontSize": z.string().nullish(),
  "fontStyle": z.string().nullish(),
});

const UserPropertiesCreate: z.ZodType = z.object({
  "preferredOsType": z.string().nullish(),
  "preferredLocation": z.string().nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "terminalSettings": TerminalSettingsCreate.nullish(),
  "preferredShellType": z.string().nullish(),
});

const StorageProfileUpdate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "fileShareName": z.string().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const TerminalSettingsUpdate: z.ZodType = z.object({
  "fontSize": z.string().nullish(),
  "fontStyle": z.string().nullish(),
});

const UserPropertiesUpdate: z.ZodType = z.object({
  "preferredOsType": z.string().nullish(),
  "preferredLocation": z.string().nullish(),
  "storageProfile": StorageProfileUpdate.nullish(),
  "terminalSettings": TerminalSettingsUpdate.nullish(),
  "preferredShellType": z.string().nullish(),
});

const StorageProfile = z.looseObject({
  "storageAccountResourceId": z.string().describe(
    "Full resource ID of storage account.",
  ).nullish(),
  "fileShareName": z.string().describe(
    "Name of the mounted file share. 63 characters or less, lowercase alphabet, numbers, and -",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("Size of file share").nullish(),
});

const TerminalSettings = z.looseObject({
  "fontSize": z.string().describe("Size of terminal font.").nullish(),
  "fontStyle": z.string().describe("Style of terminal font.").nullish(),
});

const UserProperties = z.looseObject({
  "preferredOsType": z.string().describe(
    "The operating system type of the cloud shell. Deprecated, use preferredShellType.",
  ).nullish(),
  "preferredLocation": z.string().describe(
    "The preferred location of the cloud shell.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "The storage profile of the user settings.",
  ).nullish(),
  "terminalSettings": TerminalSettings.describe(
    "Settings for terminal appearance.",
  ).nullish(),
  "preferredShellType": z.string().describe(
    "The shell type of the cloud shell.",
  ).nullish(),
});

const UserSettingsResponse = z.looseObject({
  "properties": UserProperties.describe(
    "The cloud shell user settings properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": UserPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UserPropertiesUpdate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-user-setting (path parameter userSettingsName).",
  ).optional(),
  "properties": UserPropertiesInput.describe(
    "The cloud shell user settings properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Portal/locations/userSettings. Registered at `@swamp/azure/portal/location-user-setting`. */
export const model = {
  type: "@swamp/azure/portal/location-user-setting",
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
        "Microsoft.Portal/locations/userSettings as last read from Azure",
      schema: UserSettingsResponse,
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
    create: {
      description:
        "Create the location-user-setting, or converge it to the definition (PUT is idempotent).",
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
        "Get current user settings for current signed in user. This operation returns settings for the user's cloud shell preferences including preferred location, storage profile, shell type, font and size settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-user-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch cloud shell settings for current signed in user",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete cloud shell settings for current signed in user",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
