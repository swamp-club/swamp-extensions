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

// Auto-generated extension model for @swamp/azure/labservices/labaccount-lab-environmentsetting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labaccounts/labs/environmentsettings.
 *
 * Get environment setting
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "claimAny": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/claimAny",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "publish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/publish",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "useExistingImage",
        "wire": "useExistingImage",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labaccounts/labs/environmentsettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labAccountName": "labAccountName",
      "labName": "labName",
      "environmentSettingName": "name",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReferenceVmInput = z.object({
  "userName": z.string().describe("The username of the virtual machine"),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the virtual machine. This will be set to null in GET resource API",
  ).nullish(),
});

const ResourceSettingsInput = z.object({
  "galleryImageResourceId": z.string().describe(
    "The resource id of the gallery image used for creating the virtual machine",
  ).nullish(),
  "size": z.string().describe(
    "The size of the virtual machine Known values: Basic, Standard, Performance.",
  ).nullish(),
  "referenceVm": ReferenceVmInput.describe("Details specific to Reference Vm"),
});

const EnvironmentSettingPropertiesInput = z.object({
  "configurationState": z.string().describe(
    "Describes the user's progress in configuring their environment setting Known values: NotApplicable, Completed.",
  ).nullish(),
  "description": z.string().describe(
    "Describes the environment and its resource settings",
  ).nullish(),
  "title": z.string().describe(
    "Brief title describing the environment and its resource settings",
  ).nullish(),
  "resourceSettings": ResourceSettingsInput.describe(
    "The resource specific settings",
  ),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const ReferenceVmCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
});

const ResourceSettingsCreate: z.ZodType = z.object({
  "galleryImageResourceId": z.string().nullish(),
  "size": z.string().nullish(),
  "referenceVm": ReferenceVmCreate.nullish(),
});

const EnvironmentSettingPropertiesCreate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
  "description": z.string().nullish(),
  "title": z.string().nullish(),
  "resourceSettings": ResourceSettingsCreate.nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const ReferenceVmFragmentUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
});

const ResourceSettingsFragmentUpdate: z.ZodType = z.object({
  "galleryImageResourceId": z.string().nullish(),
  "size": z.string().nullish(),
  "referenceVm": ReferenceVmFragmentUpdate.nullish(),
});

const EnvironmentSettingPropertiesFragmentUpdate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
  "description": z.string().nullish(),
  "title": z.string().nullish(),
  "resourceSettings": ResourceSettingsFragmentUpdate.nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const VmStateDetails = z.looseObject({
  "rdpAuthority": z.string().describe(
    "The RdpAuthority property is a server DNS host name or IP address followed by the service port number for RDP (Remote Desktop Protocol).",
  ).nullish(),
  "sshAuthority": z.string().describe(
    "The SshAuthority property is a server DNS host name or IP address followed by the service port number for SSH.",
  ).nullish(),
  "powerState": z.string().describe(
    "The power state of the reference virtual machine.",
  ).nullish(),
  "lastKnownPowerState": z.string().describe(
    "Last known compute power state captured in DTL",
  ).nullish(),
});

const ReferenceVm = z.looseObject({
  "userName": z.string().describe("The username of the virtual machine")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the virtual machine. This will be set to null in GET resource API",
  ).nullish(),
  "vmStateDetails": VmStateDetails.describe(
    "The state details for the reference virtual machine.",
  ).nullish(),
  "vmResourceId": z.string().describe("VM resource Id for the environment")
    .nullish(),
});

const ResourceSettings = z.looseObject({
  "id": z.string().describe("The unique id of the resource setting").nullish(),
  "galleryImageResourceId": z.string().describe(
    "The resource id of the gallery image used for creating the virtual machine",
  ).nullish(),
  "imageName": z.string().describe(
    "The name of the image used to created the environment setting",
  ).nullish(),
  "size": z.string().describe("The size of the virtual machine").nullish(),
  "cores": z.number().int().describe(
    "The translated compute cores of the virtual machine",
  ).nullish(),
  "referenceVm": ReferenceVm.describe("Details specific to Reference Vm")
    .nullish(),
});

const LatestOperationResult = z.looseObject({
  "status": z.string().describe("The current status of the operation.")
    .nullish(),
  "errorCode": z.string().describe("Error code on failure.").nullish(),
  "errorMessage": z.string().describe("The error message.").nullish(),
  "requestUri": z.string().describe("Request URI of the operation.").nullish(),
  "httpMethod": z.string().describe(
    "The HttpMethod - PUT/POST/DELETE for the operation.",
  ).nullish(),
  "operationUrl": z.string().describe(
    "The URL to use to check long-running operation status",
  ).nullish(),
});

const EnvironmentSettingProperties = z.looseObject({
  "publishingState": z.string().describe(
    "Describes the readiness of this environment setting",
  ).nullish(),
  "configurationState": z.string().describe(
    "Describes the user's progress in configuring their environment setting",
  ).nullish(),
  "description": z.string().describe(
    "Describes the environment and its resource settings",
  ).nullish(),
  "title": z.string().describe(
    "Brief title describing the environment and its resource settings",
  ).nullish(),
  "resourceSettings": ResourceSettings.describe(
    "The resource specific settings",
  ).nullish(),
  "lastChanged": z.string().describe(
    "Time when the template VM was last changed.",
  ).nullish(),
  "lastPublished": z.string().describe(
    "Time when the template VM was last sent for publishing.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
  "latestOperationResult": LatestOperationResult.describe(
    "The details of the latest operation. ex: status, error",
  ).nullish(),
});

const EnvironmentSetting = z.looseObject({
  "id": z.string().describe("The identifier of the resource.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": EnvironmentSettingProperties.describe(
    "The properties of the Environment Setting resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": EnvironmentSettingPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": EnvironmentSettingPropertiesFragmentUpdate.nullish(),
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
  "labAccountName": z.string().describe("Path parameter labAccountName.")
    .optional(),
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe(
    "Name of the labaccount-lab-environmentsetting (path parameter environmentSettingName).",
  ).optional(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": z.object({
    "configurationState": z.string().describe(
      "Describes the user's progress in configuring their environment setting Known values: NotApplicable, Completed.",
    ).nullish(),
    "description": z.string().describe(
      "Describes the environment and its resource settings",
    ).nullish(),
    "title": z.string().describe(
      "Brief title describing the environment and its resource settings",
    ).nullish(),
    "resourceSettings": z.object({
      "galleryImageResourceId": z.string().describe(
        "The resource id of the gallery image used for creating the virtual machine",
      ).nullish(),
      "size": z.string().describe(
        "The size of the virtual machine Known values: Basic, Standard, Performance.",
      ).nullish(),
      "referenceVm": z.object({
        "userName": z.string().describe("The username of the virtual machine")
          .nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The password of the virtual machine. This will be set to null in GET resource API",
        ).nullish(),
      }).describe("Details specific to Reference Vm").nullish(),
    }).describe("The resource specific settings").nullish(),
    "provisioningState": z.string().describe(
      "The provisioning status of the resource.",
    ).nullish(),
    "uniqueIdentifier": z.string().describe(
      "The unique immutable identifier of a resource (Guid).",
    ).nullish(),
  }).describe("The properties of the Environment Setting resource").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labaccounts/labs/environmentsettings. Registered at `@swamp/azure/labservices/labaccount-lab-environmentsetting`. */
export const model = {
  type: "@swamp/azure/labservices/labaccount-lab-environmentsetting",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.LabServices/labaccounts/labs/environmentsettings as last read from Azure",
      schema: EnvironmentSetting,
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
        "A labaccount-lab-environmentsetting found by list, named from its ARM ID",
      schema: EnvironmentSetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the labaccount-lab-environmentsetting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get environment setting",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=publishingState)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the labaccount-lab-environmentsetting is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=publishingState)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Modify properties of environment setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete environment setting. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List labaccount-lab-environmentsetting resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=publishingState)'",
        ).optional(),
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation.",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation.",
        ).optional(),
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
    "claimAny": {
      description:
        "Claims a random environment for a user in an environment settings",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["claimAny"], "claimAny", args, true),
    },
    "publish": {
      description:
        "Provisions/deprovisions required resources for an environment setting based on current state of the lab/environment setting.",
      arguments: z.object({
        "useExistingImage": z.boolean().describe(
          "Whether to use existing VM custom image when publishing.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["publish"], "publish", args, true),
    },
    "start": {
      description:
        "Starts a template by starting all resources inside the template. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Starts a template by starting all resources inside the template. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
