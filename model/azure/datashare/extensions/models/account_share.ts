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

// Auto-generated extension model for @swamp/azure/datashare/account-share
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/accounts/shares.
 *
 * Get a share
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "listSynchronizationDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/listSynchronizationDetails",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": [
      {
        "arg": "consumerEmail",
        "wire": "consumerEmail",
      },
      {
        "arg": "consumerName",
        "wire": "consumerName",
      },
      {
        "arg": "consumerTenantName",
        "wire": "consumerTenantName",
      },
      {
        "arg": "durationMs",
        "wire": "durationMs",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "message",
        "wire": "message",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "synchronizationId",
        "wire": "synchronizationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "listSynchronizations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/listSynchronizations",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataShare",
    "resourceType": "accounts/shares",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareName": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.description",
        "2019-11-01",
        null,
      ],
      [
        "properties.shareKind",
        "2019-11-01",
        null,
      ],
      [
        "properties.terms",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SharePropertiesInput = z.object({
  "description": z.string().describe("Share description.").nullish(),
  "shareKind": z.string().describe(
    "Share kind. Known values: CopyBased, InPlace.",
  ).nullish(),
  "terms": z.string().describe("Share terms.").nullish(),
});

const SharePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "shareKind": z.string().nullish(),
  "terms": z.string().nullish(),
});

const SystemData = z.looseObject({
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const ShareProperties = z.looseObject({
  "createdAt": z.string().describe("Time at which the share was created.")
    .nullish(),
  "description": z.string().describe("Share description.").nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state",
  ).nullish(),
  "shareKind": z.string().describe("Share kind.").nullish(),
  "terms": z.string().describe("Share terms.").nullish(),
  "userEmail": z.string().describe("Email of the user who created the resource")
    .nullish(),
  "userName": z.string().describe("Name of the user who created the resource")
    .nullish(),
});

const Share = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "properties": ShareProperties.describe("Properties on the share").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SharePropertiesCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-share (path parameter shareName).",
  ).optional(),
  "properties": SharePropertiesInput.describe("Properties on the share")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataShare/accounts/shares. Registered at `@swamp/azure/datashare/account-share`. */
export const model = {
  type: "@swamp/azure/datashare/account-share",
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
        "Microsoft.DataShare/accounts/shares as last read from Azure",
      schema: Share,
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
      description: "A account-share found by list, named from its ARM ID",
      schema: Share,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-share, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-share is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-share resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Continuation Token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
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
    "listSynchronizationDetails": {
      description: "List synchronization details",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
        "consumerEmail": z.string().describe(
          "Email of the user who created the synchronization",
        ).nullish(),
        "consumerName": z.string().describe(
          "Name of the user who created the synchronization",
        ).nullish(),
        "consumerTenantName": z.string().describe(
          "Tenant name of the consumer who created the synchronization",
        ).nullish(),
        "durationMs": z.number().int().describe("synchronization duration")
          .nullish(),
        "endTime": z.string().describe("End time of synchronization").nullish(),
        "message": z.string().describe("message of synchronization").nullish(),
        "startTime": z.string().describe("start time of synchronization")
          .nullish(),
        "status": z.string().describe("Raw Status").nullish(),
        "synchronizationId": z.string().describe("Synchronization id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSynchronizationDetails"],
          "listSynchronizationDetails",
          args,
          false,
        ),
    },
    "listSynchronizations": {
      description: "List synchronizations of a share",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSynchronizations"],
          "listSynchronizations",
          args,
          false,
        ),
    },
  },
};
