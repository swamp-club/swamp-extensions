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

// Auto-generated extension model for @swamp/azure/azurestack/registration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStack/registrations.
 *
 * Returns the properties of an Azure Stack registration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStack/registrations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "enableRemoteManagement": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/enableRemoteManagement",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
    ],
  },
  "getActivationKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/getactivationkey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStack",
    "resourceType": "registrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroup": "resourceGroup",
      "registrationName": "name",
    },
    "knownApiVersions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RegistrationParameterPropertiesInput = z.object({
  "registrationToken": z.string().describe(
    "The token identifying registered Azure Stack",
  ),
});

const RegistrationParameterPropertiesCreate: z.ZodType = z.object({
  "registrationToken": z.string().nullish(),
});

const RegistrationParameterPropertiesUpdate: z.ZodType = z.object({
  "registrationToken": z.string().nullish(),
});

const RegistrationProperties = z.looseObject({
  "objectId": z.string().describe(
    "The object identifier associated with the Azure Stack connecting to Azure.",
  ).nullish(),
  "cloudId": z.string().describe(
    "The identifier of the registered Azure Stack.",
  ).nullish(),
  "billingModel": z.string().describe(
    "Specifies the billing mode for the Azure Stack registration.",
  ).nullish(),
});

const Registration = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Custom tags for the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "The entity tag used for optimistic concurrency when modifying the resource.",
  ).nullish(),
  "properties": RegistrationProperties.describe("Registration resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RegistrationParameterPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RegistrationParameterPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
  "resourceGroup": z.string().describe("Path parameter resourceGroup.")
    .optional(),
  "name": z.string().describe(
    "Name of the registration (path parameter registrationName).",
  ).optional(),
  "properties": RegistrationParameterPropertiesInput.describe(
    "Properties of the Azure Stack registration resource",
  ).nullish(),
  "location": z.string().describe(
    "Location of the resource. Known values: global. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStack/registrations. Registered at `@swamp/azure/azurestack/registration`. */
export const model = {
  type: "@swamp/azure/azurestack/registration",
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
      description: "Microsoft.AzureStack/registrations as last read from Azure",
      schema: Registration,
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
      description: "A registration found by list, named from its ARM ID",
      schema: Registration,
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
        "Create the registration, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the properties of an Azure Stack registration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch an Azure Stack registration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the requested Azure Stack registration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registration resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
    "enableRemoteManagement": {
      description:
        "Enables remote management for device under the Azure Stack registration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableRemoteManagement"],
          "enableRemoteManagement",
          args,
          true,
        ),
    },
    "getActivationKey": {
      description: "Returns Azure Stack Activation Key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getActivationKey"],
          "getActivationKey",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
