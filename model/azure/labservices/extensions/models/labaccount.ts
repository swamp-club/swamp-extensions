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

// Auto-generated extension model for @swamp/azure/labservices/labaccount
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labaccounts.
 *
 * Get lab account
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}",
    "lro": false,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LabServices/labaccounts",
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
  "createLab": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/createLab",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentSettingCreationParameters",
        "wire": "environmentSettingCreationParameters",
      },
      {
        "arg": "labCreationParameters",
        "wire": "labCreationParameters",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "getRegionalAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/getRegionalAvailability",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labaccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labAccountName": "name",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const LabAccountPropertiesCreate: z.ZodType = z.object({
  "enabledRegionSelection": z.boolean().nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const LabAccountPropertiesFragmentUpdate: z.ZodType = z.object({
  "enabledRegionSelection": z.boolean().nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const ReferenceVmCreationParametersInput = z.object({
  "userName": z.string().describe("The username of the virtual machine"),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the virtual machine.",
  ),
});

const ResourceSettingCreationParametersInput = z.object({
  "location": z.string().describe(
    "The location where the virtual machine will live",
  ).nullish(),
  "name": z.string().describe("The name of the resource setting").nullish(),
  "galleryImageResourceId": z.string().describe(
    "The resource id of the gallery image used for creating the virtual machine",
  ),
  "size": z.string().describe(
    "The size of the virtual machine Known values: Basic, Standard, Performance.",
  ).nullish(),
  "referenceVmCreationParameters": ReferenceVmCreationParametersInput.describe(
    "Creation parameters for Reference Vm",
  ),
});

const EnvironmentSettingCreationParametersInput = z.object({
  "resourceSettingCreationParameters": ResourceSettingCreationParametersInput
    .describe("The resource specific settings"),
});

const LabCreationParametersInput = z.object({
  "maxUsersInLab": z.number().int().describe(
    "Maximum number of users allowed in the lab.",
  ).nullish(),
});

const SizeInfo = z.looseObject({
  "computeSize": z.string().describe(
    "Represents the actual compute size, e.g. Standard_A2_v2.",
  ).nullish(),
  "price": z.number().describe(
    "The pay-as-you-go price per hour this size will cost. It does not include discounts and may not reflect the actual price the size will cost.",
  ).nullish(),
  "numberOfCores": z.number().int().describe(
    "The number of cores a VM of this size has.",
  ).nullish(),
  "memory": z.number().describe("The amount of memory available (in GB).")
    .nullish(),
});

const EnvironmentSize = z.looseObject({
  "name": z.string().describe("The size category").nullish(),
  "vmSizes": z.array(SizeInfo).describe(
    "Represents a set of compute sizes that can serve this given size type",
  ).nullish(),
  "maxPrice": z.number().describe(
    "The pay-as-you-go dollar price per hour this size will cost. It does not include discounts and may not reflect the actual price the size will cost. This is the maximum price of all prices within this tier.",
  ).nullish(),
  "minNumberOfCores": z.number().int().describe(
    "The number of cores a VM of this size has. This is the minimum number of cores within this tier.",
  ).nullish(),
  "minMemory": z.number().describe(
    "The amount of memory available (in GB). This is the minimum amount of memory within this tier.",
  ).nullish(),
});

const SizeConfigurationProperties = z.looseObject({
  "environmentSizes": z.array(EnvironmentSize).describe(
    "Represents a list of size categories supported by this Lab Account (Small, Medium, Large)",
  ).nullish(),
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

const LabAccountProperties = z.looseObject({
  "sizeConfiguration": SizeConfigurationProperties.describe(
    "Represents the size configuration under the lab account",
  ).nullish(),
  "enabledRegionSelection": z.boolean().describe(
    "Represents if region selection is enabled",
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

const LabAccount = z.looseObject({
  "id": z.string().describe("The identifier of the resource.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": LabAccountProperties.describe("The properties of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LabAccountPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LabAccountPropertiesFragmentUpdate.nullish(),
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
    "Name of the labaccount (path parameter labAccountName).",
  ).optional(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": z.object({
    "enabledRegionSelection": z.boolean().describe(
      "Represents if region selection is enabled",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning status of the resource.",
    ).nullish(),
    "uniqueIdentifier": z.string().describe(
      "The unique immutable identifier of a resource (Guid).",
    ).nullish(),
  }).describe("The properties of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labaccounts. Registered at `@swamp/azure/labservices/labaccount`. */
export const model = {
  type: "@swamp/azure/labservices/labaccount",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, properties",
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
      description: "Microsoft.LabServices/labaccounts as last read from Azure",
      schema: LabAccount,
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
      description: "A labaccount found by list, named from its ARM ID",
      schema: LabAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the labaccount, or converge it to the definition (PUT is idempotent).",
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
      description: "Get lab account",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=sizeConfiguration)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the labaccount is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=sizeConfiguration)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Modify properties of lab accounts.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete lab account. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List labaccount resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=sizeConfiguration)'",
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
    "createLab": {
      description: "Create a lab in a lab account.",
      arguments: z.object({
        "environmentSettingCreationParameters":
          EnvironmentSettingCreationParametersInput.describe(
            "Settings related to creating an environment setting",
          ).nullish(),
        "labCreationParameters": LabCreationParametersInput.describe(
          "Settings related to creating a lab",
        ).nullish(),
        "nameArg": z.string().describe("The name of the resource").nullish(),
        "locationArg": z.string().describe("The location of the resource")
          .nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "The tags of the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["createLab"], "createLab", args, true),
    },
    "getRegionalAvailability": {
      description:
        "Get regional availability information for each size category configured under a lab account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRegionalAvailability"],
          "getRegionalAvailability",
          args,
          false,
        ),
    },
  },
};
