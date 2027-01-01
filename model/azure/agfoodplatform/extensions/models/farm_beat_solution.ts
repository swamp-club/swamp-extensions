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

// Auto-generated extension model for @swamp/azure/agfoodplatform/farm-beat-solution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgFoodPlatform/farmBeats/solutions.
 *
 * Get installed Solution details by Solution id.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/solutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/solutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/solutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/solutions",
    "lro": false,
    "query": [
      {
        "arg": "solutionIds",
        "wire": "solutionIds",
      },
      {
        "arg": "ids",
        "wire": "ids",
      },
      {
        "arg": "names",
        "wire": "names",
      },
      {
        "arg": "propertyFilters",
        "wire": "propertyFilters",
      },
      {
        "arg": "statuses",
        "wire": "statuses",
      },
      {
        "arg": "minCreatedDateTime",
        "wire": "minCreatedDateTime",
      },
      {
        "arg": "maxCreatedDateTime",
        "wire": "maxCreatedDateTime",
      },
      {
        "arg": "minLastModifiedDateTime",
        "wire": "minLastModifiedDateTime",
      },
      {
        "arg": "maxLastModifiedDateTime",
        "wire": "maxLastModifiedDateTime",
      },
      {
        "arg": "$maxPageSize",
        "wire": "$maxPageSize",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgFoodPlatform",
    "resourceType": "farmBeats/solutions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/solutions/{solutionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataManagerForAgricultureResourceName":
        "dataManagerForAgricultureResourceName",
      "solutionId": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.roleAssignmentId",
        "2023-06-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SolutionPropertiesInput = z.looseObject({
  "saasSubscriptionId": z.string().describe(
    "SaaS subscriptionId of the installed SaaS application.",
  ),
  "saasSubscriptionName": z.string().describe(
    "SaaS subscription name of the installed SaaS application.",
  ),
  "marketplacePublisherId": z.string().describe(
    "SaaS application Marketplace Publisher Id.",
  ),
  "planId": z.string().describe("SaaS application Plan Id."),
  "roleAssignmentId": z.string().describe("Role Assignment Id.").nullish(),
  "offerId": z.string().describe("SaaS application Offer Id."),
  "termId": z.string().describe("SaaS application Term Id."),
});

const SolutionPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["partnerId"]),
  z.looseObject({
    "saasSubscriptionId": z.string().nullish(),
    "saasSubscriptionName": z.string().nullish(),
    "marketplacePublisherId": z.string().nullish(),
    "planId": z.string().nullish(),
    "roleAssignmentId": z.string().nullish(),
    "offerId": z.string().nullish(),
    "termId": z.string().nullish(),
  }),
);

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

const SolutionProperties = z.looseObject({
  "partnerId": z.string().describe("Partner Id of the Solution.").nullish(),
  "saasSubscriptionId": z.string().describe(
    "SaaS subscriptionId of the installed SaaS application.",
  ).nullish(),
  "saasSubscriptionName": z.string().describe(
    "SaaS subscription name of the installed SaaS application.",
  ).nullish(),
  "marketplacePublisherId": z.string().describe(
    "SaaS application Marketplace Publisher Id.",
  ).nullish(),
  "planId": z.string().describe("SaaS application Plan Id.").nullish(),
  "roleAssignmentId": z.string().describe("Role Assignment Id.").nullish(),
  "offerId": z.string().describe("SaaS application Offer Id.").nullish(),
  "termId": z.string().describe("SaaS application Term Id.").nullish(),
});

const Solution = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": SolutionProperties.describe("Solution resource properties.")
    .nullish(),
  "eTag": z.string().describe(
    "The ETag value to implement optimistic concurrency.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SolutionPropertiesCreate.nullish(),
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
  "dataManagerForAgricultureResourceName": z.string().describe(
    "Path parameter dataManagerForAgricultureResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the farm-beat-solution (path parameter solutionId).",
  ).optional(),
  "properties": SolutionPropertiesInput.describe(
    "Solution resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AgFoodPlatform/farmBeats/solutions. Registered at `@swamp/azure/agfoodplatform/farm-beat-solution`. */
export const model = {
  type: "@swamp/azure/agfoodplatform/farm-beat-solution",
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
        "Microsoft.AgFoodPlatform/farmBeats/solutions as last read from Azure",
      schema: Solution,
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
      description: "A farm-beat-solution found by list, named from its ARM ID",
      schema: Solution,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the farm-beat-solution, or converge it to the definition (PUT is idempotent).",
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
      description: "Get installed Solution details by Solution id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the farm-beat-solution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Uninstall Solution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List farm-beat-solution resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "solutionIds": z.array(z.string()).describe("Installed Solution ids.")
          .optional(),
        "ids": z.array(z.string()).describe("Ids of the resource.").optional(),
        "names": z.array(z.string()).describe("Names of the resource.")
          .optional(),
        "propertyFilters": z.array(z.string()).describe(
          'Filters on key-value pairs within the Properties object.\r\neg. "{testKey} eq {testValue}".',
        ).optional(),
        "statuses": z.array(z.string()).describe("Statuses of the resource.")
          .optional(),
        "minCreatedDateTime": z.string().describe(
          "Minimum creation date of resource (inclusive).",
        ).optional(),
        "maxCreatedDateTime": z.string().describe(
          "Maximum creation date of resource (inclusive).",
        ).optional(),
        "minLastModifiedDateTime": z.string().describe(
          "Minimum last modified date of resource (inclusive).",
        ).optional(),
        "maxLastModifiedDateTime": z.string().describe(
          "Maximum last modified date of resource (inclusive).",
        ).optional(),
        "$maxPageSize": z.number().int().describe(
          "Maximum number of items needed (inclusive).\r\nMinimum = 10, Maximum = 1000, Default value = 50.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Skip token for getting next set of results.",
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
