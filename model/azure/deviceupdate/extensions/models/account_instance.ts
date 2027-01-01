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

// Auto-generated extension model for @swamp/azure/deviceupdate/account-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceUpdate/accounts/instances.
 *
 * Returns instance details for the given instance and account name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances/{instanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances/{instanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceUpdate",
    "resourceType": "accounts/instances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/instances/{instanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "instanceName": "name",
    },
    "knownApiVersions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2022-10-01",
        null,
      ],
      [
        "location",
        "2022-10-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.iotHubs",
        "2022-10-01",
        null,
      ],
      [
        "properties.iotHubs[].resourceId",
        "2022-10-01",
        null,
      ],
      [
        "properties.enableDiagnostics",
        "2022-10-01",
        null,
      ],
      [
        "properties.diagnosticStorageProperties",
        "2022-10-01",
        null,
      ],
      [
        "properties.diagnosticStorageProperties.authenticationType",
        "2022-10-01",
        null,
      ],
      [
        "properties.diagnosticStorageProperties.connectionString",
        "2022-10-01",
        null,
      ],
      [
        "properties.diagnosticStorageProperties.resourceId",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IotHubSettingsInput = z.object({
  "resourceId": z.string().describe("IoTHub resource ID"),
});

const DiagnosticStoragePropertiesInput = z.object({
  "authenticationType": z.string().describe(
    "Authentication Type Known values: KeyBased.",
  ),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "ConnectionString of the diagnostic storage account",
  ).nullish(),
  "resourceId": z.string().describe(
    "ResourceId of the diagnostic storage account",
  ),
});

const IotHubSettingsCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const DiagnosticStoragePropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "resourceId": z.string().nullish(),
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

const IotHubSettings = z.looseObject({
  "resourceId": z.string().describe("IoTHub resource ID").nullish(),
});

const DiagnosticStorageProperties = z.looseObject({
  "authenticationType": z.string().describe("Authentication Type").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "ConnectionString of the diagnostic storage account",
  ).nullish(),
  "resourceId": z.string().describe(
    "ResourceId of the diagnostic storage account",
  ).nullish(),
});

const Instance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": z.looseObject({
    "provisioningState": z.string().describe("Provisioning state.").nullish(),
    "accountName": z.string().describe(
      "Parent Device Update Account name which Instance belongs to.",
    ).nullish(),
    "iotHubs": z.array(IotHubSettings).describe(
      "List of IoT Hubs associated with the account.",
    ).nullish(),
    "enableDiagnostics": z.boolean().describe(
      "Enables or Disables the diagnostic logs collection",
    ).nullish(),
    "diagnosticStorageProperties": DiagnosticStorageProperties.describe(
      "Customer-initiated diagnostic log collection storage properties",
    ).nullish(),
  }).describe("Device Update instance properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": z.object({
    "iotHubs": z.array(IotHubSettingsCreate).nullish(),
    "enableDiagnostics": z.boolean().nullish(),
    "diagnosticStorageProperties": DiagnosticStoragePropertiesCreate.nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-instance (path parameter instanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "iotHubs": z.array(IotHubSettingsInput).describe(
      "List of IoT Hubs associated with the account.",
    ).nullish(),
    "enableDiagnostics": z.boolean().describe(
      "Enables or Disables the diagnostic logs collection",
    ).nullish(),
    "diagnosticStorageProperties": DiagnosticStoragePropertiesInput.describe(
      "Customer-initiated diagnostic log collection storage properties",
    ).nullish(),
  }).describe("Device Update instance properties.").nullish(),
});

/** Swamp extension model for Microsoft.DeviceUpdate/accounts/instances. Registered at `@swamp/azure/deviceupdate/account-instance`. */
export const model = {
  type: "@swamp/azure/deviceupdate/account-instance",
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
        "Microsoft.DeviceUpdate/accounts/instances as last read from Azure",
      schema: Instance,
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
      description: "A account-instance found by list, named from its ARM ID",
      schema: Instance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-instance, or converge it to the definition (PUT is idempotent).",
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
        "Returns instance details for the given instance and account name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates instance's tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-instance resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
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
