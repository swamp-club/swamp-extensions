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

// Auto-generated extension model for @swamp/azure/windowsiot/device-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.WindowsIoT/deviceServices.
 *
 * Get the non-security related metadata of a Windows IoT Device Service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices/{deviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices/{deviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices/{deviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices/{deviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.WindowsIoT/deviceServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.WindowsIoT",
    "resourceType": "deviceServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.WindowsIoT/deviceServices/{deviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "name",
    },
    "knownApiVersions": [
      "2019-06-01",
      "2018-02-16-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2019-06-01",
        null,
      ],
      [
        "location",
        "2019-06-01",
        null,
      ],
      [
        "etag",
        "2019-06-01",
        null,
      ],
      [
        "properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.notes",
        "2019-06-01",
        null,
      ],
      [
        "properties.quantity",
        "2019-06-01",
        null,
      ],
      [
        "properties.billingDomainName",
        "2019-06-01",
        null,
      ],
      [
        "properties.adminDomainName",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeviceServicePropertiesInput = z.object({
  "notes": z.string().describe("Windows IoT Device Service notes.").nullish(),
  "quantity": z.number().int().describe(
    "Windows IoT Device Service device allocation,",
  ).nullish(),
  "billingDomainName": z.string().describe(
    "Windows IoT Device Service ODM AAD domain",
  ).nullish(),
  "adminDomainName": z.string().describe(
    "Windows IoT Device Service OEM AAD domain",
  ).nullish(),
});

const DeviceServicePropertiesCreate: z.ZodType = z.object({
  "notes": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "billingDomainName": z.string().nullish(),
  "adminDomainName": z.string().nullish(),
});

const DeviceServicePropertiesUpdate: z.ZodType = z.object({
  "notes": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "billingDomainName": z.string().nullish(),
  "adminDomainName": z.string().nullish(),
});

const DeviceServiceProperties = z.looseObject({
  "notes": z.string().describe("Windows IoT Device Service notes.").nullish(),
  "startDate": z.string().describe("Windows IoT Device Service start date,")
    .nullish(),
  "quantity": z.number().int().describe(
    "Windows IoT Device Service device allocation,",
  ).nullish(),
  "billingDomainName": z.string().describe(
    "Windows IoT Device Service ODM AAD domain",
  ).nullish(),
  "adminDomainName": z.string().describe(
    "Windows IoT Device Service OEM AAD domain",
  ).nullish(),
});

const DeviceService = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The Azure Region where the resource lives")
    .nullish(),
  "etag": z.string().describe(
    "The Etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal ETag convention.",
  ).nullish(),
  "properties": DeviceServiceProperties.describe(
    "The properties of a Windows IoT Device Service.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "properties": DeviceServicePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "properties": DeviceServicePropertiesUpdate.nullish(),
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
    "Name of the device-service (path parameter deviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The Azure Region where the resource lives Set at create; cannot change.",
  ).nullish(),
  "etag": z.string().describe(
    "The Etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal ETag convention.",
  ).nullish(),
  "properties": DeviceServicePropertiesInput.describe(
    "The properties of a Windows IoT Device Service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.WindowsIoT/deviceServices. Registered at `@swamp/azure/windowsiot/device-service`. */
export const model = {
  type: "@swamp/azure/windowsiot/device-service",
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
        "Microsoft.WindowsIoT/deviceServices as last read from Azure",
      schema: DeviceService,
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
      description: "A device-service found by list, named from its ARM ID",
      schema: DeviceService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the device-service, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Windows IoT Device Service. Do not specify for creating a new Windows IoT Device Service. Required to update an existing Windows IoT Device Service.",
        ).optional(),
      }),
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
        "Get the non-security related metadata of a Windows IoT Device Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the device-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the metadata of a Windows IoT Device Service. The usual pattern to modify a property is to retrieve the Windows IoT Device Service metadata and security metadata, and then combine them with the modified values in a new body to update the Windows IoT Device Service.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Windows IoT Device Service. Do not specify for creating a brand new Windows IoT Device Service. Required to update an existing Windows IoT Device Service.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Windows IoT Device Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List device-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
