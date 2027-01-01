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

// Auto-generated extension model for @swamp/azure/quota/quota-transfer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/quotaTransfers.
 *
 * A quota transfer authored on the donor side. The donor selects the URI segment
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
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers/{transferName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers/{transferName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers/{transferName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers/{transferName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reason",
        "wire": "reason",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
    "headers": [
      {
        "arg": "Repeatability-Request-ID",
        "wire": "Repeatability-Request-ID",
      },
      {
        "arg": "Repeatability-First-Sent",
        "wire": "Repeatability-First-Sent",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "quotaTransfers",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/quotaTransfers/{transferName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "targetProvider": "targetProvider",
      "region": "region",
      "transferName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const QuotaTransferPropertiesInput = z.object({
  "displayName": z.string().describe(
    "Human-friendly label surfaced on customer GET responses and recipient inbox listings.",
  ),
  "comment": z.string().describe(
    "Donor-supplied free-text rationale captured at submit time.",
  ).nullish(),
  "destinationSubscriptionId": z.string().describe(
    "Recipient subscription id. Must differ from the donor subscription.",
  ),
  "resourceName": z.string().describe(
    "The quota dimension being moved, scoped by the URI's target provider\n(for example, `standardDv5Family` under Microsoft.Compute).",
  ),
  "amount": z.number().int().describe(
    "Amount to transfer in the resource's native unit (e.g. vCPU count).",
  ),
  "autoApprove": z.boolean().describe(
    "Same-tenant one-shot opt-in. When true, the donor PUT admission-checks recipient-side\nRBAC and cap at submit time and drives the transfer to terminal Completed within the\nsame LRO, with no recipient approve required. The outcome is reflected by\n`transferStatus`: `Completed` means the auto path committed; `Pending` means it did\nnot (e.g. cross-tenant, missing RBAC, cap exceeded) and the recipient must approve.",
  ).nullish(),
});

const QuotaTransferPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "comment": z.string().nullish(),
  "destinationSubscriptionId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "amount": z.number().int().nullish(),
  "autoApprove": z.boolean().nullish(),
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

const ApprovalRecord = z.looseObject({
  "comment": z.string().describe(
    "Optional free-text comment supplied by the approver.",
  ).nullish(),
  "actor": z.string().describe(
    "Principal that performed the approval (typically a UPN or service principal id).",
  ).nullish(),
  "occurredAt": z.string().describe(
    "Timestamp at which the approval was recorded.",
  ).nullish(),
});

const CancellationRecord = z.looseObject({
  "reason": z.string().describe(
    "Optional free-text reason supplied by the donor when cancelling.",
  ).nullish(),
  "actor": z.string().describe("Principal that performed the cancellation.")
    .nullish(),
  "occurredAt": z.string().describe(
    "Timestamp at which the cancellation was recorded.",
  ).nullish(),
});

const QuotaTransferProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the underlying ARM resource operation.",
  ).nullish(),
  "transferStatus": z.string().describe("The business status of the transfer.")
    .nullish(),
  "transferId": z.string().describe(
    "Server-generated identifier the recipient uses to address the transfer on the\nincomingQuotaTransfers URI.",
  ).nullish(),
  "displayName": z.string().describe(
    "Human-friendly label surfaced on customer GET responses and recipient inbox listings.",
  ).nullish(),
  "comment": z.string().describe(
    "Donor-supplied free-text rationale captured at submit time.",
  ).nullish(),
  "destinationSubscriptionId": z.string().describe(
    "Recipient subscription id. Must differ from the donor subscription.",
  ).nullish(),
  "destinationTenantId": z.string().describe(
    "Recipient tenant id, resolved by the service from the recipient subscription.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "Billing account id both donor and recipient subscriptions must roll up to.",
  ).nullish(),
  "resourceName": z.string().describe(
    "The quota dimension being moved, scoped by the URI's target provider\n(for example, `standardDv5Family` under Microsoft.Compute).",
  ).nullish(),
  "amount": z.number().int().describe(
    "Amount to transfer in the resource's native unit (e.g. vCPU count).",
  ).nullish(),
  "autoApprove": z.boolean().describe(
    "Same-tenant one-shot opt-in. When true, the donor PUT admission-checks recipient-side\nRBAC and cap at submit time and drives the transfer to terminal Completed within the\nsame LRO, with no recipient approve required. The outcome is reflected by\n`transferStatus`: `Completed` means the auto path committed; `Pending` means it did\nnot (e.g. cross-tenant, missing RBAC, cap exceeded) and the recipient must approve.",
  ).nullish(),
  "createdAt": z.string().describe("Time the transfer was created.").nullish(),
  "expiresAt": z.string().describe(
    "Time at which a Pending transfer expires if the recipient has not approved or rejected it.",
  ).nullish(),
  "createdBy": z.string().describe("Principal that created the transfer.")
    .nullish(),
  "approval": ApprovalRecord.describe(
    "Approval record. Populated when `transferStatus` is `Accepted` or `Completed`.\nMutually exclusive with `cancellation`.",
  ).nullish(),
  "cancellation": CancellationRecord.describe(
    "Cancellation record. Populated when `transferStatus` is `Cancelled`.\nMutually exclusive with `approval`.",
  ).nullish(),
});

const QuotaTransfer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The donor-chosen name segment of the quota transfer.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": QuotaTransferProperties.describe(
    "Properties of the quota transfer.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": QuotaTransferPropertiesCreate.nullish(),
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
  "targetProvider": z.string().describe("Path parameter targetProvider.")
    .optional(),
  "region": z.string().describe("Path parameter region.").optional(),
  "name": z.string().describe(
    "Name of the quota-transfer (path parameter transferName).",
  ).optional(),
  "properties": QuotaTransferPropertiesInput.describe(
    "Properties of the quota transfer.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Quota/quotaTransfers. Registered at `@swamp/azure/quota/quota-transfer`. */
export const model = {
  type: "@swamp/azure/quota/quota-transfer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
      description: "Microsoft.Quota/quotaTransfers as last read from Azure",
      schema: QuotaTransfer,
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
      description: "A quota-transfer found by list, named from its ARM ID",
      schema: QuotaTransfer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the quota-transfer, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a quota transfer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the quota-transfer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a quota transfer record. Quota is not moved by delete; only the resource entry",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List quota-transfer resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "cancel": {
      description:
        "Cancel a Pending quota transfer. Synchronous. Transitions the transfer to Cancelled",
      arguments: z.object({
        "Repeatability-Request-ID": z.string().describe(
          "An opaque, globally-unique, client-generated string identifier for the request.",
        ).optional(),
        "Repeatability-First-Sent": z.string().describe(
          "Specifies the date and time at which the request was first created.",
        ).optional(),
        "reason": z.string().describe(
          "Optional free-text reason recorded on the transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
