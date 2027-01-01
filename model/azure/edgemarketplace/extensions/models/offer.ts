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

// Auto-generated extension model for @swamp/azure/edgemarketplace/offer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeMarketplace/offers.
 *
 * An offer.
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
      "/{resourceUri}/providers/Microsoft.EdgeMarketplace/offers/{offerId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-10-01",
      "2023-08-01-preview",
      "2023-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.EdgeMarketplace/offers",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "maxpagesize",
        "wire": "maxpagesize",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2025-10-01-preview",
      "2024-10-01",
      "2023-08-01-preview",
      "2023-08-01",
    ],
  },
  "generateAccessToken": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.EdgeMarketplace/offers/{offerId}/generateAccessToken",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "publisherName",
        "wire": "publisherName",
      },
      {
        "arg": "edgeMarketPlaceRegion",
        "wire": "edgeMarketPlaceRegion",
      },
      {
        "arg": "egeMarketPlaceResourceId",
        "wire": "egeMarketPlaceResourceId",
      },
      {
        "arg": "hypervGeneration",
        "wire": "hypervGeneration",
      },
      {
        "arg": "marketPlaceSku",
        "wire": "marketPlaceSku",
      },
      {
        "arg": "marketPlaceSkuVersion",
        "wire": "marketPlaceSkuVersion",
      },
      {
        "arg": "deviceSku",
        "wire": "deviceSku",
      },
      {
        "arg": "deviceVersion",
        "wire": "deviceVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-10-01",
      "2023-08-01-preview",
      "2023-08-01",
    ],
  },
  "getAccessToken": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.EdgeMarketplace/offers/{offerId}/getAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "requestId",
        "wire": "requestId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-10-01",
      "2023-08-01-preview",
      "2023-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeMarketplace",
    "resourceType": "offers",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.EdgeMarketplace/offers/{offerId}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "offerId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2024-10-01",
      "2023-08-01-preview",
      "2023-08-01",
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

const OfferPublisher = z.looseObject({
  "publisherId": z.string().describe("The publisher Id").nullish(),
  "publisherDisplayName": z.string().describe("The publisher name").nullish(),
});

const IconFileUris = z.looseObject({
  "small": z.string().describe("uri of small icon").nullish(),
  "medium": z.string().describe("uri of medium icon").nullish(),
  "wide": z.string().describe("uri of wide icon").nullish(),
  "large": z.string().describe("uri of large icon").nullish(),
});

const TermsAndConditions = z.looseObject({
  "legalTermsUri": z.string().describe("The legal terms and conditions uri")
    .nullish(),
  "legalTermsType": z.string().describe("The type of legal terms").nullish(),
  "privacyPolicyUri": z.string().describe("The privacy policy uri").nullish(),
});

const OfferContent = z.looseObject({
  "displayName": z.string().describe("The display name of the offer").nullish(),
  "summary": z.string().describe("The summary").nullish(),
  "longSummary": z.string().describe("The long summary").nullish(),
  "description": z.string().describe("The description").nullish(),
  "offerId": z.string().describe("The offer id").nullish(),
  "offerType": z.string().describe("The offer type").nullish(),
  "supportUri": z.string().describe("The support uri").nullish(),
  "popularity": z.number().int().describe("The popularity of the offer")
    .nullish(),
  "offerPublisher": OfferPublisher.describe("The publisher of the offer")
    .nullish(),
  "availability": z.string().describe("The availability of the offer")
    .nullish(),
  "releaseType": z.string().describe("The release type of the offer").nullish(),
  "iconFileUris": IconFileUris.describe("The icon files").nullish(),
  "termsAndConditions": TermsAndConditions.describe("The terms and conditions")
    .nullish(),
  "categoryIds": z.array(z.string()).describe("The category ids ").nullish(),
  "operatingSystems": z.array(z.string()).describe("The operating systems")
    .nullish(),
});

const SkuOperatingSystem = z.looseObject({
  "family": z.string().describe("The family of the operating system").nullish(),
  "type": z.string().describe("The type of the operating system").nullish(),
  "name": z.string().describe("The name of the operating system").nullish(),
});

const MarketplaceSkuVersion = z.looseObject({
  "name": z.string().describe("The name of sku version").nullish(),
  "sizeOnDiskInMb": z.number().int().describe("The size of the image")
    .nullish(),
  "minimumDownloadSizeInMb": z.number().int().describe(
    "The size of the download",
  ).nullish(),
  "stageName": z.string().describe("The stage name").nullish(),
  "launchType": z.string().describe("The launch type").nullish(),
});

const MarketplaceSku = z.looseObject({
  "catalogPlanId": z.string().describe("The catalog plan id").nullish(),
  "marketplaceSkuId": z.string().describe("The marketplace sku id").nullish(),
  "type": z.string().describe("The type of marketplace sku").nullish(),
  "displayName": z.string().describe("The display name of marketplace sku")
    .nullish(),
  "summary": z.string().describe("The summary").nullish(),
  "longSummary": z.string().describe("The long summary").nullish(),
  "description": z.string().describe("The description").nullish(),
  "generation": z.string().describe("The generation").nullish(),
  "displayRank": z.number().int().describe("The display rank of the sku")
    .nullish(),
  "operatingSystem": SkuOperatingSystem.describe(
    "The operating system supported",
  ).nullish(),
  "marketplaceSkuVersions": z.array(MarketplaceSkuVersion).describe(
    "The marketplace sku version",
  ).nullish(),
});

const OfferProperties = z.looseObject({
  "contentVersion": z.string().describe("The content version").nullish(),
  "contentUrl": z.string().describe("The content url").nullish(),
  "offerContent": OfferContent.describe("The offer content").nullish(),
  "provisioningState": z.string().describe("The resource provisioning state")
    .nullish(),
  "marketplaceSkus": z.array(MarketplaceSku).describe("The marketplace skus")
    .nullish(),
});

const Offer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Id of the offer").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OfferProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceUri": z.string().describe(
    "Resource ID this offer applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe("Name of the offer (path parameter offerId).")
    .optional(),
});

/** Swamp extension model for Microsoft.EdgeMarketplace/offers. Registered at `@swamp/azure/edgemarketplace/offer`. */
export const model = {
  type: "@swamp/azure/edgemarketplace/offer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: resourceUri, name",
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
      description: "Microsoft.EdgeMarketplace/offers as last read from Azure",
      schema: Offer,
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
      description: "A offer found by list, named from its ARM ID",
      schema: Offer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a Offer",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List offer resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "skip": z.number().int().describe("The number of result items to skip.")
          .optional(),
        "maxpagesize": z.number().int().describe(
          "The maximum number of result items per page.",
        ).optional(),
        "$filter": z.string().describe(
          "Filter the result list using the given expression.",
        ).optional(),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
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
    "generateAccessToken": {
      description: "A long-running resource action.",
      arguments: z.object({
        "publisherName": z.string().describe("The name of the publisher.")
          .nullish(),
        "edgeMarketPlaceRegion": z.string().describe(
          "The region where the disk will be created.",
        ).nullish(),
        "egeMarketPlaceResourceId": z.string().describe(
          "The region where the disk will be created.",
        ).nullish(),
        "hypervGeneration": z.string().describe("The hyperv version.")
          .nullish(),
        "marketPlaceSku": z.string().describe("The marketplace sku.").nullish(),
        "marketPlaceSkuVersion": z.string().describe(
          "The marketplace sku version.",
        ).nullish(),
        "deviceSku": z.string().describe("The device sku.").nullish(),
        "deviceVersion": z.string().describe("The device sku version.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateAccessToken"],
          "generateAccessToken",
          args,
          true,
          "secretResult",
        ),
    },
    "getAccessToken": {
      description: "get access token.",
      arguments: z.object({
        "requestId": z.string().describe("The name of the publisher.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAccessToken"],
          "getAccessToken",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
