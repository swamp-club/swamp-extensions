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

// Auto-generated extension model for @swamp/azure/intune/location-android-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Intune/locations/androidPolicies.
 *
 * Returns AndroidMAMPolicy with given name.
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
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "list:getMAMPolicies": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "getAppForMAMPolicy": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/AndroidPolicies/{policyName}/apps",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "getGroupsForMAMPolicy": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}/groups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "deleteAppForMAMPolicy": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}/apps/{appName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "pathArgs": {
      "appName": "appName",
    },
  },
  "addAppForMAMPolicy": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}/apps/{appName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "pathArgs": {
      "appName": "appName",
    },
  },
  "deleteGroupForMAMPolicy": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}/groups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "addGroupForMAMPolicy": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}/groups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Intune",
    "resourceType": "locations/androidPolicies",
    "instancePath":
      "/providers/Microsoft.Intune/locations/{hostName}/androidPolicies/{policyName}",
    "pathParams": {
      "hostName": "hostName",
      "policyName": "name",
    },
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AndroidMAMPolicyPropertiesInput = z.object({
  "friendlyName": z.string(),
  "description": z.string().nullish(),
  "appSharingFromLevel": z.string().describe(
    "Known values: none, policyManagedApps, allApps.",
  ).nullish(),
  "appSharingToLevel": z.string().describe(
    "Known values: none, policyManagedApps, allApps.",
  ).nullish(),
  "authentication": z.string().describe("Known values: required, notRequired.")
    .nullish(),
  "clipboardSharingLevel": z.string().describe(
    "Known values: blocked, policyManagedApps, policyManagedAppsWithPasteIn, allApps.",
  ).nullish(),
  "dataBackup": z.string().describe("Known values: allow, block.").nullish(),
  "fileSharingSaveAs": z.string().describe("Known values: allow, block.")
    .nullish(),
  "pin": z.string().describe("Known values: required, notRequired.").nullish(),
  "pinNumRetry": z.number().int().nullish(),
  "deviceCompliance": z.string().describe("Known values: enable, disable.")
    .nullish(),
  "managedBrowser": z.string().describe("Known values: required, notRequired.")
    .nullish(),
  "accessRecheckOfflineTimeout": z.string().nullish(),
  "accessRecheckOnlineTimeout": z.string().nullish(),
  "offlineWipeTimeout": z.string().nullish(),
  "screenCapture": z.string().describe("Known values: allow, block.").nullish(),
  "fileEncryption": z.string().describe("Known values: required, notRequired.")
    .nullish(),
});

const AndroidMAMPolicyPropertiesCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "appSharingFromLevel": z.string().nullish(),
  "appSharingToLevel": z.string().nullish(),
  "authentication": z.string().nullish(),
  "clipboardSharingLevel": z.string().nullish(),
  "dataBackup": z.string().nullish(),
  "fileSharingSaveAs": z.string().nullish(),
  "pin": z.string().nullish(),
  "pinNumRetry": z.number().int().nullish(),
  "deviceCompliance": z.string().nullish(),
  "managedBrowser": z.string().nullish(),
  "accessRecheckOfflineTimeout": z.string().nullish(),
  "accessRecheckOnlineTimeout": z.string().nullish(),
  "offlineWipeTimeout": z.string().nullish(),
  "screenCapture": z.string().nullish(),
  "fileEncryption": z.string().nullish(),
});

const AndroidMAMPolicyPropertiesUpdate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "appSharingFromLevel": z.string().nullish(),
  "appSharingToLevel": z.string().nullish(),
  "authentication": z.string().nullish(),
  "clipboardSharingLevel": z.string().nullish(),
  "dataBackup": z.string().nullish(),
  "fileSharingSaveAs": z.string().nullish(),
  "pin": z.string().nullish(),
  "pinNumRetry": z.number().int().nullish(),
  "deviceCompliance": z.string().nullish(),
  "managedBrowser": z.string().nullish(),
  "accessRecheckOfflineTimeout": z.string().nullish(),
  "accessRecheckOnlineTimeout": z.string().nullish(),
  "offlineWipeTimeout": z.string().nullish(),
  "screenCapture": z.string().nullish(),
  "fileEncryption": z.string().nullish(),
});

const MAMPolicyAppOrGroupIdPropertiesInput = z.object({
  "url": z.string(),
});

const MAMPolicyAppOrGroupIdPropertiesInput2 = z.object({
  "url": z.string(),
});

const AndroidMAMPolicyProperties = z.looseObject({
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "appSharingFromLevel": z.string().nullish(),
  "appSharingToLevel": z.string().nullish(),
  "authentication": z.string().nullish(),
  "clipboardSharingLevel": z.string().nullish(),
  "dataBackup": z.string().nullish(),
  "fileSharingSaveAs": z.string().nullish(),
  "pin": z.string().nullish(),
  "pinNumRetry": z.number().int().nullish(),
  "deviceCompliance": z.string().nullish(),
  "managedBrowser": z.string().nullish(),
  "accessRecheckOfflineTimeout": z.string().nullish(),
  "accessRecheckOnlineTimeout": z.string().nullish(),
  "offlineWipeTimeout": z.string().nullish(),
  "numOfApps": z.number().int().nullish(),
  "groupStatus": z.string().nullish(),
  "lastModifiedTime": z.string().nullish(),
  "screenCapture": z.string().nullish(),
  "fileEncryption": z.string().nullish(),
});

const AndroidMAMPolicy = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "properties": AndroidMAMPolicyProperties.describe(
    "Intune MAM iOS Policy Properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AndroidMAMPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AndroidMAMPolicyPropertiesUpdate.nullish(),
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
  "hostName": z.string().describe("Path parameter hostName.").optional(),
  "name": z.string().describe(
    "Name of the location-android-policy (path parameter policyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "properties": AndroidMAMPolicyPropertiesInput.describe(
    "Intune MAM iOS Policy Properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Intune/locations/androidPolicies. Registered at `@swamp/azure/intune/location-android-policy`. */
export const model = {
  type: "@swamp/azure/intune/location-android-policy",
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
      description:
        "Methods added: deleteAppForMAMPolicy, addAppForMAMPolicy, deleteGroupForMAMPolicy, addGroupForMAMPolicy",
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
        "Microsoft.Intune/locations/androidPolicies as last read from Azure",
      schema: AndroidMAMPolicy,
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
        "A location-android-policy found by list, named from its ARM ID",
      schema: AndroidMAMPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-android-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns AndroidMAMPolicy with given name.",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-android-policy is gone.",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch AndroidMAMPolicy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Android Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-android-policy resources; each is stored as an item named from its ARM ID. Operations: getMAMPolicies.",
      arguments: z.object({
        listOperation: z.enum(["getMAMPolicies"]).default("getMAMPolicies")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$select": z.string().describe("select specific fields in entity.")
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
    "getAppForMAMPolicy": {
      description: "Get apps for an AndroidMAMPolicy.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAppForMAMPolicy"],
          "getAppForMAMPolicy",
          args,
          false,
        ),
    },
    "getGroupsForMAMPolicy": {
      description: "Returns groups for a given AndroidMAMPolicy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getGroupsForMAMPolicy"],
          "getGroupsForMAMPolicy",
          args,
          false,
        ),
    },
    "deleteAppForMAMPolicy": {
      description: "Delete App for Android Policy",
      arguments: z.object({
        "appName": z.string().describe("Path parameter appName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteAppForMAMPolicy"],
          "deleteAppForMAMPolicy",
          args,
          true,
        ),
    },
    "addAppForMAMPolicy": {
      description: "Add app to an AndroidMAMPolicy.",
      arguments: z.object({
        "appName": z.string().describe("Path parameter appName."),
        "propertiesArg": MAMPolicyAppOrGroupIdPropertiesInput.describe(
          "Android Policy request body for Intune MAM.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addAppForMAMPolicy"],
          "addAppForMAMPolicy",
          args,
          true,
        ),
    },
    "deleteGroupForMAMPolicy": {
      description: "Delete Group for Android Policy",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteGroupForMAMPolicy"],
          "deleteGroupForMAMPolicy",
          args,
          true,
        ),
    },
    "addGroupForMAMPolicy": {
      description: "Add group to an AndroidMAMPolicy.",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
        "propertiesArg": MAMPolicyAppOrGroupIdPropertiesInput2.describe(
          "Android Policy request body for Intune MAM.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addGroupForMAMPolicy"],
          "addGroupForMAMPolicy",
          args,
          true,
        ),
    },
  },
};
