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

// Auto-generated extension model for @swamp/azure/labservices/labaccount-lab
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labaccounts/labs.
 *
 * Get lab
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs",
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
  "addUsers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/addUsers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "emailAddresses",
        "wire": "emailAddresses",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "register": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/register",
    "lro": false,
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
    "resourceType": "labaccounts/labs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labAccountName": "labAccountName",
      "labName": "name",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const LabPropertiesCreate: z.ZodType = z.object({
  "maxUsersInLab": z.number().int().nullish(),
  "usageQuota": z.string().nullish(),
  "userAccessMode": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const LabPropertiesFragmentUpdate: z.ZodType = z.object({
  "maxUsersInLab": z.number().int().nullish(),
  "usageQuota": z.string().nullish(),
  "userAccessMode": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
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

const LabProperties = z.looseObject({
  "maxUsersInLab": z.number().int().describe(
    "Maximum number of users allowed in the lab.",
  ).nullish(),
  "userQuota": z.number().int().describe(
    "Maximum value MaxUsersInLab can be set to, as specified by the service",
  ).nullish(),
  "invitationCode": z.string().describe(
    "Invitation code that users can use to join a lab.",
  ).nullish(),
  "createdByObjectId": z.string().describe(
    "Object id of the user that created the lab.",
  ).nullish(),
  "usageQuota": z.string().describe(
    "Maximum duration a user can use an environment for in the lab.",
  ).nullish(),
  "userAccessMode": z.string().describe(
    "Lab user access mode (open to all vs. restricted to those listed on the lab).",
  ).nullish(),
  "createdByUserPrincipalName": z.string().describe("Lab creator name")
    .nullish(),
  "createdDate": z.string().describe("Creation date for the lab").nullish(),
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

const Lab = z.looseObject({
  "id": z.string().describe("The identifier of the resource.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": LabProperties.describe("The properties of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LabPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LabPropertiesFragmentUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the labaccount-lab (path parameter labName).",
  ).optional(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": z.object({
    "maxUsersInLab": z.number().int().describe(
      "Maximum number of users allowed in the lab.",
    ).nullish(),
    "usageQuota": z.string().describe(
      "Maximum duration a user can use an environment for in the lab.",
    ).nullish(),
    "userAccessMode": z.string().describe(
      "Lab user access mode (open to all vs. restricted to those listed on the lab). Known values: Restricted, Open.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning status of the resource.",
    ).nullish(),
    "uniqueIdentifier": z.string().describe(
      "The unique immutable identifier of a resource (Guid).",
    ).nullish(),
  }).describe("The properties of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labaccounts/labs. Registered at `@swamp/azure/labservices/labaccount-lab`. */
export const model = {
  type: "@swamp/azure/labservices/labaccount-lab",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, labAccountName, name, location, tags, properties",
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
        "Microsoft.LabServices/labaccounts/labs as last read from Azure",
      schema: Lab,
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
      description: "A labaccount-lab found by list, named from its ARM ID",
      schema: Lab,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the labaccount-lab, or converge it to the definition (PUT is idempotent).",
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
      description: "Get lab",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=maxUsersInLab)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the labaccount-lab is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=maxUsersInLab)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Modify properties of labs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete lab. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List labaccount-lab resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=maxUsersInLab)'",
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
    "addUsers": {
      description: "Add users to a lab",
      arguments: z.object({
        "emailAddresses": z.array(z.string()).describe(
          "List of user emails addresses to add to the lab.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["addUsers"], "addUsers", args, true),
    },
    "register": {
      description: "Register to managed lab.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["register"], "register", args, true),
    },
  },
};
