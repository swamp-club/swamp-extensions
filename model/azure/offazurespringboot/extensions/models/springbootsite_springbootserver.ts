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

// Auto-generated extension model for @swamp/azure/offazurespringboot/springbootsite-springbootserver
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzureSpringBoot/springbootsites/springbootservers.
 *
 * List springbootservers resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers/{springbootserversName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers/{springbootserversName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers/{springbootserversName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers/{springbootserversName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzureSpringBoot",
    "resourceType": "springbootsites/springbootservers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootservers/{springbootserversName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "springbootserversName": "name",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.labels",
        "2024-04-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ErrorSchemaInput = z.object({
  "id": z.number().int().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCauses": z.string().describe("The error possible causes.").nullish(),
  "recommendedAction": z.string().describe("The error recommended action")
    .nullish(),
  "severity": z.string().describe("The error severity").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const SpringbootserversPropertiesInput = z.object({
  "port": z.number().int().describe("Target server port for remote login")
    .nullish(),
  "server": z.string().describe(
    "Server is the target server name or ip address to discover of SpringBootServer.",
  ),
  "fqdnAndIpAddressList": z.array(z.string()).describe(
    "The alternative FQDN or IP addresses to discover for this server",
  ).nullish(),
  "machineArmId": z.string().describe("The machine Id from ARM").nullish(),
  "totalApps": z.number().int().describe(
    "The total number of apps been discovered",
  ).nullish(),
  "springBootApps": z.number().int().describe(
    "The total number of spring boot apps been discovered",
  ).nullish(),
  "errors": z.array(ErrorSchemaInput).describe("The list of errors.").nullish(),
  "provisioningState": z.string().describe(
    "The resource provisioning state. Known values: Unknown, Succeeded, Failed, Canceled, Accepted, Provisioning, Deleting.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels",
  ).nullish(),
});

const ErrorSchemaCreate: z.ZodType = z.object({
  "id": z.number().int().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const SpringbootserversPropertiesCreate: z.ZodType = z.object({
  "port": z.number().int().nullish(),
  "server": z.string().nullish(),
  "fqdnAndIpAddressList": z.array(z.string()).nullish(),
  "machineArmId": z.string().nullish(),
  "totalApps": z.number().int().nullish(),
  "springBootApps": z.number().int().nullish(),
  "errors": z.array(ErrorSchemaCreate).nullish(),
  "provisioningState": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ErrorSchemaUpdate: z.ZodType = z.object({
  "id": z.number().int().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const SpringbootserversPropertiesUpdate: z.ZodType = z.object({
  "port": z.number().int().nullish(),
  "server": z.string().nullish(),
  "fqdnAndIpAddressList": z.array(z.string()).nullish(),
  "machineArmId": z.string().nullish(),
  "totalApps": z.number().int().nullish(),
  "springBootApps": z.number().int().nullish(),
  "errors": z.array(ErrorSchemaUpdate).nullish(),
  "provisioningState": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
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

const ErrorSchema = z.looseObject({
  "id": z.number().int().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCauses": z.string().describe("The error possible causes.").nullish(),
  "recommendedAction": z.string().describe("The error recommended action")
    .nullish(),
  "severity": z.string().describe("The error severity").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const SpringbootserversProperties = z.looseObject({
  "port": z.number().int().describe("Target server port for remote login")
    .nullish(),
  "server": z.string().describe(
    "Server is the target server name or ip address to discover of SpringBootServer.",
  ).nullish(),
  "fqdnAndIpAddressList": z.array(z.string()).describe(
    "The alternative FQDN or IP addresses to discover for this server",
  ).nullish(),
  "machineArmId": z.string().describe("The machine Id from ARM").nullish(),
  "totalApps": z.number().int().describe(
    "The total number of apps been discovered",
  ).nullish(),
  "springBootApps": z.number().int().describe(
    "The total number of spring boot apps been discovered",
  ).nullish(),
  "errors": z.array(ErrorSchema).describe("The list of errors.").nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels",
  ).nullish(),
});

const SpringbootserversModel = z.looseObject({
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
  "properties": SpringbootserversProperties.describe(
    "The springbootservers resource definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SpringbootserversPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SpringbootserversPropertiesUpdate.nullish(),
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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the springbootsite-springbootserver (path parameter springbootserversName).",
  ).optional(),
  "properties": SpringbootserversPropertiesInput.describe(
    "The springbootservers resource definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzureSpringBoot/springbootsites/springbootservers. Registered at `@swamp/azure/offazurespringboot/springbootsite-springbootserver`. */
export const model = {
  type: "@swamp/azure/offazurespringboot/springbootsite-springbootserver",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, name, properties",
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
        "Microsoft.OffAzureSpringBoot/springbootsites/springbootservers as last read from Azure",
      schema: SpringbootserversModel,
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
        "A springbootsite-springbootserver found by list, named from its ARM ID",
      schema: SpringbootserversModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the springbootsite-springbootserver, or converge it to the definition (PUT is idempotent).",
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
      description: "List springbootservers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the springbootsite-springbootserver is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update springbootservers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete springbootservers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List springbootsite-springbootserver resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
