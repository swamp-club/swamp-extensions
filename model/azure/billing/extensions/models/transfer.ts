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

// Auto-generated extension model for @swamp/azure/billing/transfer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/transfers.
 *
 * Details of the transfer.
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
    "path": "/providers/Microsoft.Billing/transfers/{transferName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2019-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Billing/transfers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "accept": {
    "verb": "POST",
    "path": "/providers/Microsoft.Billing/transfers/{transferName}/accept",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path": "/providers/Microsoft.Billing/transfers/{transferName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "decline": {
    "verb": "POST",
    "path": "/providers/Microsoft.Billing/transfers/{transferName}/decline",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "recipientTransfersGet": {
    "verb": "GET",
    "path": "/providers/Microsoft.Billing/transfers/{transferName}/",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "recipientTransfersAccept": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/transfers/{transferName}/acceptTransfer",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "recipientTransfersDecline": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/transfers/{transferName}/declineTransfer",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "recipientTransfersValidate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/transfers/{transferName}/validateTransfer",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "transfers",
    "instancePath": "/providers/Microsoft.Billing/transfers/{transferName}",
    "pathParams": {
      "transferName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProductDetailsInput = z.object({
  "productType": z.string().describe(
    "Type of the product that is transferred. Known values: AzureSubscription, AzureReservation, Department, SavingsPlan, SAAS.",
  ).nullish(),
  "productId": z.string().describe("The ID of the product that is transferred.")
    .nullish(),
});

const AcceptTransferPropertiesInput = z.object({
  "productDetails": z.array(ProductDetailsInput).describe(
    "Request parameters to accept transfer.",
  ).nullish(),
});

const ProductDetailsInput2 = z.object({
  "productType": z.string().describe(
    "Type of the product that is transferred. Known values: AzureSubscription, AzureReservation.",
  ).nullish(),
  "productId": z.string().describe("The ID of the product that is transferred.")
    .nullish(),
});

const AcceptTransferPropertiesInput2 = z.object({
  "productDetails": z.array(ProductDetailsInput2).describe(
    "Request parameters to accept transfer.",
  ).nullish(),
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

const TransferError = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
});

const DetailedTransferStatus = z.looseObject({
  "productType": z.string().describe("Type of product that is transferred.")
    .nullish(),
  "productId": z.string().describe("The ID of the product that is transferred.")
    .nullish(),
  "productName": z.string().describe(
    "The name of the product that is transferred.",
  ).nullish(),
  "skuDescription": z.string().describe(
    "The SKU of the product that is transferred.",
  ).nullish(),
  "transferStatus": z.string().describe("Transfer status.").nullish(),
  "errorDetails": TransferError.describe(
    "Error details for transfer execution.",
  ).nullish(),
});

const RecipientTransferProperties = z.looseObject({
  "expirationTime": z.string().describe(
    "The time at which the transfer request expires.",
  ).nullish(),
  "allowedProductType": z.array(z.string()).describe(
    "Type of subscriptions that can be transferred.",
  ).nullish(),
  "transferStatus": z.string().describe("Overall transfer status.").nullish(),
  "recipientEmailId": z.string().describe(
    "The email ID of the user to whom the transfer request was sent.",
  ).nullish(),
  "initiatorEmailId": z.string().describe(
    "The email ID of the user who sent the transfer request.",
  ).nullish(),
  "resellerId": z.string().describe(
    "Optional MPN ID of the reseller for transfer requests that are sent from a Microsoft Partner Agreement billing account.",
  ).nullish(),
  "resellerName": z.string().describe(
    "Optional name of the reseller for transfer requests that are sent from Microsoft Partner Agreement billing account.",
  ).nullish(),
  "initiatorCustomerType": z.string().describe(
    "The type of customer who sent the transfer request.",
  ).nullish(),
  "canceledBy": z.string().describe(
    "The email ID of the user who canceled the transfer request.",
  ).nullish(),
  "detailedTransferStatus": z.array(DetailedTransferStatus).describe(
    "Detailed transfer status.",
  ).nullish(),
  "customerTenantId": z.string().describe("The customer tenant id.").nullish(),
  "supportedAccounts": z.array(z.string()).describe(
    "List of supported account types.",
  ).nullish(),
});

const RecipientTransferDetails = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a transfer request.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecipientTransferProperties.describe("Details of the transfer.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the transfer (path parameter transferName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/transfers. Registered at `@swamp/azure/billing/transfer`. */
export const model = {
  type: "@swamp/azure/billing/transfer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: recipientTransfersGet, recipientTransfersAccept, recipientTransfersDecline, recipientTransfersValidate",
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
      description: "Microsoft.Billing/transfers as last read from Azure",
      schema: RecipientTransferDetails,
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
      description: "A transfer found by list, named from its ARM ID",
      schema: RecipientTransferDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a transfer request by ID. The caller must be the recipient of the transfer request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the transfer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List transfer resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "accept": {
      description: "Accepts a transfer request.",
      arguments: z.object({
        "properties": AcceptTransferPropertiesInput.describe(
          "Request parameters to accept transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["accept"], "accept", args, true),
    },
    "validate": {
      description:
        "Validates if a subscription or a reservation can be transferred. Use this operation to validate your subscriptions or reservation before using the accept transfer operation.",
      arguments: z.object({
        "properties": AcceptTransferPropertiesInput.describe(
          "Request parameters to accept transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "decline": {
      description: "Declines a transfer request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["decline"], "decline", args, true),
    },
    "recipientTransfersGet": {
      description: "Gets the transfer with given transfer Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recipientTransfersGet"],
          "recipientTransfersGet",
          args,
          false,
        ),
    },
    "recipientTransfersAccept": {
      description: "Accepts a transfer request.",
      arguments: z.object({
        "properties": AcceptTransferPropertiesInput2.describe(
          "Request parameters to accept transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recipientTransfersAccept"],
          "recipientTransfersAccept",
          args,
          true,
        ),
    },
    "recipientTransfersDecline": {
      description: "Declines a transfer request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recipientTransfersDecline"],
          "recipientTransfersDecline",
          args,
          true,
        ),
    },
    "recipientTransfersValidate": {
      description:
        "Validates if a subscription or a reservation can be transferred. Use this operation to validate your subscriptions or reservation before using the accept transfer operation.",
      arguments: z.object({
        "properties": AcceptTransferPropertiesInput2.describe(
          "Request parameters to accept transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recipientTransfersValidate"],
          "recipientTransfersValidate",
          args,
          true,
        ),
    },
  },
};
