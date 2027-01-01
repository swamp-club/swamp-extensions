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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account-action-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts/actionRequests.
 *
 * Get the action request under the specified test base account.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/actionRequests/{actionRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/actionRequests/{actionRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/actionRequests/{actionRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/actionRequests",
    "lro": false,
    "query": [
      {
        "arg": "requestType",
        "wire": "requestType",
      },
      {
        "arg": "top",
        "wire": "top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TestBase",
    "resourceType": "testBaseAccounts/actionRequests",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/actionRequests/{actionRequestName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "testBaseAccountName",
      "actionRequestName": "name",
    },
    "knownApiVersions": [
      "2023-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PreReleaseAccessRequestSpecInput = z.object({
  "organizationName": z.string().nullish(),
  "email": z.string().nullish(),
  "engagements": z.array(z.string()).nullish(),
  "streetAddress": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "zipCode": z.string().nullish(),
  "countryAndRegion": z.string().nullish(),
  "companyWebsite": z.string().nullish(),
});

const ActionRequestPropertiesInput = z.object({
  "requestType": z.string().describe("Known values: PreReleaseAccess."),
  "preReleaseAccessRequestSpec": PreReleaseAccessRequestSpecInput.nullish(),
});

const PreReleaseAccessRequestSpecCreate: z.ZodType = z.object({
  "organizationName": z.string().nullish(),
  "email": z.string().nullish(),
  "engagements": z.array(z.string()).nullish(),
  "streetAddress": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "zipCode": z.string().nullish(),
  "countryAndRegion": z.string().nullish(),
  "companyWebsite": z.string().nullish(),
});

const ActionRequestPropertiesCreate: z.ZodType = z.object({
  "requestType": z.string().nullish(),
  "preReleaseAccessRequestSpec": PreReleaseAccessRequestSpecCreate.nullish(),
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

const PreReleaseAccessRequestSpec = z.looseObject({
  "organizationName": z.string().nullish(),
  "email": z.string().nullish(),
  "engagements": z.array(z.string()).nullish(),
  "streetAddress": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "zipCode": z.string().nullish(),
  "countryAndRegion": z.string().nullish(),
  "companyWebsite": z.string().nullish(),
});

const ActionRequestProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "requestType": z.string().nullish(),
  "preReleaseAccessRequestSpec": PreReleaseAccessRequestSpec.nullish(),
  "creationDate": z.string().nullish(),
  "status": z.string().nullish(),
});

const ActionRequest = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ActionRequestProperties.describe(
    "Test Base Draft Package properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ActionRequestPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "testBaseAccountName": z.string().describe(
    "Path parameter testBaseAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the test-base-account-action-request (path parameter actionRequestName).",
  ).optional(),
  "properties": ActionRequestPropertiesInput.describe(
    "Test Base Draft Package properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts/actionRequests. Registered at `@swamp/azure/testbase/test-base-account-action-request`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account-action-request",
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
        "Microsoft.TestBase/testBaseAccounts/actionRequests as last read from Azure",
      schema: ActionRequest,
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
        "A test-base-account-action-request found by list, named from its ARM ID",
      schema: ActionRequest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the test-base-account-action-request, or converge it to the definition (PUT is idempotent).",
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
        "Get the action request under the specified test base account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account-action-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete (revoke) an action request. Only requests in review can be deleted.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List test-base-account-action-request resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "requestType": z.string().optional(),
        "top": z.number().int().describe(
          "How many of the sorted items to consider including in the result set.",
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
  },
};
