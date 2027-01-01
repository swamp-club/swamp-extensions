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

// Auto-generated extension model for @swamp/azure/quota/incoming-quota-transfer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/incomingQuotaTransfers.
 *
 * Recipient-side projection of a quota transfer. The URI key `{transferId}` is the
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/incomingQuotaTransfers/{transferId}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/incomingQuotaTransfers",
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
  "approve": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/incomingQuotaTransfers/{transferId}/approve",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "comment",
        "wire": "comment",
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
        "arg": "If-Match",
        "wire": "If-Match",
      },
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
  "reject": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/incomingQuotaTransfers/{transferId}/reject",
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
        "arg": "If-Match",
        "wire": "If-Match",
      },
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
    "resourceType": "incomingQuotaTransfers",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/{targetProvider}/locations/{region}/providers/Microsoft.Quota/incomingQuotaTransfers/{transferId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "targetProvider": "targetProvider",
      "region": "region",
      "transferId": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const RejectionRecord = z.looseObject({
  "reason": z.string().describe(
    "Optional free-text reason supplied by the recipient when rejecting.",
  ).nullish(),
  "actor": z.string().describe("Principal that performed the rejection.")
    .nullish(),
  "occurredAt": z.string().describe(
    "Timestamp at which the rejection was recorded.",
  ).nullish(),
});

const IncomingQuotaTransferProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the underlying ARM resource operation.",
  ).nullish(),
  "transferStatus": z.string().describe("The business status of the transfer.")
    .nullish(),
  "transferId": z.string().describe(
    "Server-generated identifier of the transfer (matches the URI key).",
  ).nullish(),
  "transferRef": z.string().describe(
    "Fully qualified ARM resource id of the donor-side quotaTransfers resource.",
  ).nullish(),
  "sourceSubscriptionId": z.string().describe(
    "Donor subscription id. The recipient subscription is the one in the request URI.",
  ).nullish(),
  "sourceTenantId": z.string().describe(
    "Donor tenant id, resolved by the service from the donor subscription.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "Billing account id both donor and recipient subscriptions roll up to.",
  ).nullish(),
  "resourceName": z.string().describe("The quota dimension being moved.")
    .nullish(),
  "amount": z.number().int().describe(
    "Amount being transferred in the resource's native unit.",
  ).nullish(),
  "sourceEtag": z.string().describe(
    "ETag of the donor-side source document at the time the inbox entry was projected. Used\nas the If-Match value on approve and reject requests.",
  ).nullish(),
  "approval": ApprovalRecord.describe(
    "Approval record. Populated when `transferStatus` is `Accepted` or `Completed`.\nMutually exclusive with `rejection`.",
  ).nullish(),
  "rejection": RejectionRecord.describe(
    "Rejection record. Populated when `transferStatus` is `Rejected`.\nMutually exclusive with `approval`.",
  ).nullish(),
});

const IncomingQuotaTransfer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Server-generated GUID identifier of the incoming quota transfer.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IncomingQuotaTransferProperties.describe(
    "Properties of the incoming quota transfer.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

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
    "Name of the incoming-quota-transfer (path parameter transferId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Quota/incomingQuotaTransfers. Registered at `@swamp/azure/quota/incoming-quota-transfer`. */
export const model = {
  type: "@swamp/azure/quota/incoming-quota-transfer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, targetProvider, region, name",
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
      description:
        "Microsoft.Quota/incomingQuotaTransfers as last read from Azure",
      schema: IncomingQuotaTransfer,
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
        "A incoming-quota-transfer found by list, named from its ARM ID",
      schema: IncomingQuotaTransfer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an incoming quota transfer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the incoming-quota-transfer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List incoming-quota-transfer resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "approve": {
      description:
        "Approve a Pending incoming quota transfer. Long-running. The `If-Match` header value",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Optimistic-concurrency precondition. Must equal `properties.sourceEtag` from a\nprior GET on the incoming transfer.",
        ),
        "Repeatability-Request-ID": z.string().describe(
          "An opaque, globally-unique, client-generated string identifier for the request.",
        ).optional(),
        "Repeatability-First-Sent": z.string().describe(
          "Specifies the date and time at which the request was first created.",
        ).optional(),
        "comment": z.string().describe(
          "Optional free-text comment recorded on the transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["approve"], "approve", args, true),
    },
    "reject": {
      description:
        "Reject a Pending incoming quota transfer. Synchronous. The `If-Match` header value",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Optimistic-concurrency precondition. Must equal `properties.sourceEtag` from a\nprior GET on the incoming transfer.",
        ),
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
        runAction(context, RESOURCE, OPS["reject"], "reject", args, true),
    },
  },
};
