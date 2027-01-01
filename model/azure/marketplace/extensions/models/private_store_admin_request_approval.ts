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

// Auto-generated extension model for @swamp/azure/marketplace/private-store-admin-request-approval
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/privateStores/adminRequestApprovals.
 *
 * Admin request approval resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/adminRequestApprovals/{adminRequestApprovalId}",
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/adminRequestApprovals/{adminRequestApprovalId}",
    "lro": false,
    "query": [
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
    ],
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
  "list:adminRequestApprovalsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/adminRequestApprovals",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "privateStores/adminRequestApprovals",
    "instancePath":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/adminRequestApprovals/{adminRequestApprovalId}",
    "pathParams": {
      "privateStoreId": "privateStoreId",
      "adminRequestApprovalId": "name",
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
        "properties.collectionIds",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdminRequestApprovalPropertiesInput = z.object({
  "offerId": z.string().describe("Gets or sets offer Id").nullish(),
  "publisherId": z.string().describe("Gets or sets publisher Id").nullish(),
  "adminAction": z.string().describe(
    "Gets or sets admin action Known values: Approved, Rejected.",
  ).nullish(),
  "approvedPlans": z.array(z.string()).describe(
    "Gets or sets Approved plans ids, empty in case of rejected",
  ).nullish(),
  "comment": z.string().describe("Gets or sets admin comment").nullish(),
  "administrator": z.string().describe("Gets or sets admin details").nullish(),
  "collectionIds": z.array(z.string()).describe(
    "Gets or sets list of associated collection ids",
  ).nullish(),
});

const AdminRequestApprovalPropertiesCreate: z.ZodType = z.object({
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "adminAction": z.string().nullish(),
  "approvedPlans": z.array(z.string()).nullish(),
  "comment": z.string().nullish(),
  "administrator": z.string().nullish(),
  "collectionIds": z.array(z.string()).nullish(),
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

const UserRequestDetails = z.looseObject({
  "user": z.string().describe("Gets user id").nullish(),
  "date": z.string().describe("Gets request date").nullish(),
  "justification": z.string().describe("Gets justification").nullish(),
  "subscriptionId": z.string().describe(
    "Gets the subscription id that the user is requesting to add the plan to",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "Gets the subscription name that the user is requesting to add the plan to",
  ).nullish(),
});

const PlanRequesterDetails = z.looseObject({
  "planId": z.string().describe("Gets the plan id").nullish(),
  "planDisplayName": z.string().describe("Gets the plan display name")
    .nullish(),
  "requesters": z.array(UserRequestDetails).describe(
    "Gets requesters details list",
  ).nullish(),
});

const AdminRequestApprovalProperties = z.looseObject({
  "offerId": z.string().describe("Gets or sets offer Id").nullish(),
  "displayName": z.string().describe("Gets display name").nullish(),
  "publisherId": z.string().describe("Gets or sets publisher Id").nullish(),
  "adminAction": z.string().describe("Gets or sets admin action").nullish(),
  "approvedPlans": z.array(z.string()).describe(
    "Gets or sets Approved plans ids, empty in case of rejected",
  ).nullish(),
  "comment": z.string().describe("Gets or sets admin comment").nullish(),
  "administrator": z.string().describe("Gets or sets admin details").nullish(),
  "plans": z.array(PlanRequesterDetails).describe(
    "Gets list of plans with requesters details",
  ).nullish(),
  "collectionIds": z.array(z.string()).describe(
    "Gets or sets list of associated collection ids",
  ).nullish(),
  "icon": z.string().describe("The offer icon url.").nullish(),
});

const AdminRequestApprovalsResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The admin request approval ID to get create or update",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AdminRequestApprovalProperties.describe(
    "The privateStore admin Approval request data structure.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AdminRequestApprovalPropertiesCreate.nullish(),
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
    "Name of the private-store-admin-request-approval (path parameter adminRequestApprovalId).",
  ).optional(),
  "properties": AdminRequestApprovalPropertiesInput.describe(
    "The privateStore admin Approval request data structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/privateStores/adminRequestApprovals. Registered at `@swamp/azure/marketplace/private-store-admin-request-approval`. */
export const model = {
  type: "@swamp/azure/marketplace/private-store-admin-request-approval",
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
        "Microsoft.Marketplace/privateStores/adminRequestApprovals as last read from Azure",
      schema: AdminRequestApprovalsResource,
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
        "A private-store-admin-request-approval found by list, named from its ARM ID",
      schema: AdminRequestApprovalsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-store-admin-request-approval, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "publisherId": z.string().describe("The publisher id of this offer."),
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
      description: "Get open approval requests",
      arguments: z.object({
        "publisherId": z.string().describe("The publisher id of this offer."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-store-admin-request-approval is gone.",
      arguments: z.object({
        "publisherId": z.string().describe("The publisher id of this offer."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List private-store-admin-request-approval resources; each is stored as an item named from its ARM ID. Operations: adminRequestApprovalsList.",
      arguments: z.object({
        listOperation: z.enum(["adminRequestApprovalsList"]).default(
          "adminRequestApprovalsList",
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
