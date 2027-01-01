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

// Auto-generated extension model for @swamp/azure/marketplace/private-store-request-approval
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/privateStores/requestApprovals.
 *
 * Request approval resource.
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals/{requestApprovalId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals/{requestApprovalId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
  "list:getApprovalRequestsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
  "queryRequestApproval": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals/{requestApprovalId}/query",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
  "withdrawPlan": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals/{requestApprovalId}/withdrawPlan",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "privateStores/requestApprovals",
    "instancePath":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/requestApprovals/{requestApprovalId}",
    "pathParams": {
      "privateStoreId": "privateStoreId",
      "requestApprovalId": "name",
    },
    "knownApiVersions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties.plansDetails[].subscriptionId",
        "2021-06-01",
        null,
      ],
      [
        "properties.plansDetails[].subscriptionName",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PlanDetailsInput = z.object({
  "planId": z.string().describe("Gets or sets Plan Id").nullish(),
  "justification": z.string().describe(
    "Gets or sets user's justification for the plan's request",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Gets or sets the subscription id that the user is requesting to add the plan to",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "Gets or sets the subscription name that the user is requesting to add the plan to",
  ).nullish(),
});

const RequestApprovalPropertiesInput = z.object({
  "offerId": z.string().describe("Gets or sets unique offer id.").nullish(),
  "publisherId": z.string().describe("The offer's publisher id").nullish(),
  "plansDetails": z.array(PlanDetailsInput).describe(
    "Gets or sets the plans details",
  ).nullish(),
  "messageCode": z.number().int().describe(
    "Gets or sets the request approval message code",
  ).nullish(),
});

const PlanDetailsCreate: z.ZodType = z.object({
  "planId": z.string().nullish(),
  "justification": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "subscriptionName": z.string().nullish(),
});

const RequestApprovalPropertiesCreate: z.ZodType = z.object({
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "plansDetails": z.array(PlanDetailsCreate).nullish(),
  "messageCode": z.number().int().nullish(),
});

const RequestDetailsInput = z.object({
  "publisherId": z.string().describe("The offer's publisher id").nullish(),
  "planIds": z.array(z.string()).describe("Current plans list").nullish(),
  "subscriptionId": z.string().describe("Gets or sets the subscription id")
    .nullish(),
});

const WithdrawDetailsInput = z.object({
  "planId": z.string().describe("Gets or sets Plan Id").nullish(),
  "publisherId": z.string().describe("The offer's publisher id").nullish(),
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

const PlanDetails = z.looseObject({
  "planId": z.string().describe("Gets or sets Plan Id").nullish(),
  "status": z.string().describe("Gets the plan status").nullish(),
  "requestDate": z.unknown().describe("Gets request date").nullish(),
  "justification": z.string().describe(
    "Gets or sets user's justification for the plan's request",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Gets or sets the subscription id that the user is requesting to add the plan to",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "Gets or sets the subscription name that the user is requesting to add the plan to",
  ).nullish(),
});

const RequestApprovalProperties = z.looseObject({
  "offerId": z.string().describe("Gets or sets unique offer id.").nullish(),
  "offerDisplayName": z.string().describe("Gets offer display name").nullish(),
  "publisherId": z.string().describe("The offer's publisher id").nullish(),
  "plansDetails": z.array(PlanDetails).describe(
    "Gets or sets the plans details",
  ).nullish(),
  "isClosed": z.boolean().describe(
    "Gets a value indicating whether the request is closed",
  ).nullish(),
  "messageCode": z.number().int().describe(
    "Gets or sets the request approval message code",
  ).nullish(),
});

const RequestApprovalResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The request approval ID to get create or update")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RequestApprovalProperties.describe(
    "The privateStore approval request data structure.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RequestApprovalPropertiesCreate.nullish(),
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
  "privateStoreId": z.string().describe("Path parameter privateStoreId.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-store-request-approval (path parameter requestApprovalId).",
  ).optional(),
  "properties": RequestApprovalPropertiesInput.describe(
    "The privateStore approval request data structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/privateStores/requestApprovals. Registered at `@swamp/azure/marketplace/private-store-request-approval`. */
export const model = {
  type: "@swamp/azure/marketplace/private-store-request-approval",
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
        "Microsoft.Marketplace/privateStores/requestApprovals as last read from Azure",
      schema: RequestApprovalResource,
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
        "A private-store-request-approval found by list, named from its ARM ID",
      schema: RequestApprovalResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-store-request-approval, or converge it to the definition (PUT is idempotent).",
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
      description: "Get open request approval details",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-store-request-approval is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List private-store-request-approval resources; each is stored as an item named from its ARM ID. Operations: getApprovalRequestsList.",
      arguments: z.object({
        listOperation: z.enum(["getApprovalRequestsList"]).default(
          "getApprovalRequestsList",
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
    "queryRequestApproval": {
      description:
        "Get request statuses foreach plan, this api is used as a complex GET action.",
      arguments: z.object({
        "propertiesArg": RequestDetailsInput.describe(
          "The details to get the request plans statuses",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryRequestApproval"],
          "queryRequestApproval",
          args,
          true,
        ),
    },
    "withdrawPlan": {
      description: "Withdraw a user request approval on specific plan",
      arguments: z.object({
        "propertiesArg": WithdrawDetailsInput.describe(
          "Withdraw properties details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["withdrawPlan"],
          "withdrawPlan",
          args,
          true,
        ),
    },
  },
};
