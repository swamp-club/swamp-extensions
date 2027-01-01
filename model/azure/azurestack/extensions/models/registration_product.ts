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

// Auto-generated extension model for @swamp/azure/azurestack/registration-product
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStack/registrations/products.
 *
 * Returns the specified product.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "getProduct": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}/getProduct",
    "lro": false,
    "query": [],
    "bodyFields": [],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "getProducts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}/getProducts",
    "lro": false,
    "query": [],
    "bodyFields": [],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "listDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}/listDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "listProducts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}/listProducts",
    "lro": false,
    "query": [],
    "bodyFields": [],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2017-06-01",
      "2016-01-01",
    ],
  },
  "uploadLog": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}/uploadProductLog",
    "lro": false,
    "query": [],
    "bodyFields": [],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStack",
    "resourceType": "registrations/products",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AzureStack/registrations/{registrationName}/products/{productName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroup": "resourceGroup",
      "registrationName": "registrationName",
      "productName": "name",
    },
    "knownApiVersions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
      "2016-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IconUris = z.looseObject({
  "large": z.string().describe("URI to large icon.").nullish(),
  "wide": z.string().describe("URI to wide icon.").nullish(),
  "medium": z.string().describe("URI to medium icon.").nullish(),
  "small": z.string().describe("URI to small icon.").nullish(),
  "hero": z.string().describe("URI to hero icon.").nullish(),
});

const ProductLink = z.looseObject({
  "displayName": z.string().describe("The description of the link.").nullish(),
  "uri": z.string().describe("The URI corresponding to the link.").nullish(),
});

const ProductProperties = z.looseObject({
  "version": z.string().describe("The version.").nullish(),
});

const Compatibility = z.looseObject({
  "isCompatible": z.boolean().describe(
    "Tells if product is compatible with current device",
  ).nullish(),
  "message": z.string().describe(
    "Short error message if any compatibility issues are found",
  ).nullish(),
  "description": z.string().describe(
    "Full error message if any compatibility issues are found",
  ).nullish(),
  "issues": z.array(z.string()).describe("List of all issues found").nullish(),
});

const ProductNestedProperties = z.looseObject({
  "displayName": z.string().describe("The display name of the product.")
    .nullish(),
  "description": z.string().describe("The description of the product.")
    .nullish(),
  "publisherDisplayName": z.string().describe(
    "The user-friendly name of the product publisher.",
  ).nullish(),
  "publisherIdentifier": z.string().describe("Publisher identifier.").nullish(),
  "offer": z.string().describe("The offer representing the product.").nullish(),
  "offerVersion": z.string().describe("The version of the product offer.")
    .nullish(),
  "sku": z.string().describe("The product SKU.").nullish(),
  "billingPartNumber": z.string().describe(
    "The part number used for billing purposes.",
  ).nullish(),
  "vmExtensionType": z.string().describe(
    "The type of the Virtual Machine Extension.",
  ).nullish(),
  "galleryItemIdentity": z.string().describe(
    "The identifier of the gallery item corresponding to the product.",
  ).nullish(),
  "iconUris": IconUris.describe("Additional links available for this product.")
    .nullish(),
  "links": z.array(ProductLink).describe(
    "Additional links available for this product.",
  ).nullish(),
  "legalTerms": z.string().describe("The legal terms.").nullish(),
  "privacyPolicy": z.string().describe("The privacy policy.").nullish(),
  "payloadLength": z.number().int().describe("The length of product content.")
    .nullish(),
  "productKind": z.string().describe(
    "The kind of the product (virtualMachine or virtualMachineExtension)",
  ).nullish(),
  "productProperties": ProductProperties.describe(
    "Additional properties for the product.",
  ).nullish(),
  "compatibility": Compatibility.describe(
    "Product compatibility with current device.",
  ).nullish(),
});

const Product = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "etag": z.string().describe(
    "The entity tag used for optimistic concurrency when modifying the resource.",
  ).nullish(),
  "properties": ProductNestedProperties.describe(
    "Properties of the product resource.",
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
  "resourceGroup": z.string().describe("Path parameter resourceGroup.")
    .optional(),
  "registrationName": z.string().describe("Path parameter registrationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registration-product (path parameter productName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureStack/registrations/products. Registered at `@swamp/azure/azurestack/registration-product`. */
export const model = {
  type: "@swamp/azure/azurestack/registration-product",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroup, registrationName, name",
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
        "Microsoft.AzureStack/registrations/products as last read from Azure",
      schema: Product,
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
        "A registration-product found by list, named from its ARM ID",
      schema: Product,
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
      description: "Returns the specified product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registration-product is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List registration-product resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "getProduct": {
      description: "Returns the specified product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getProduct"],
          "getProduct",
          args,
          false,
        ),
    },
    "getProducts": {
      description: "Returns a list of products.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getProducts"],
          "getProducts",
          args,
          false,
        ),
    },
    "listDetails": {
      description: "Returns the extended properties of a product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDetails"],
          "listDetails",
          args,
          false,
          "secretResult",
        ),
    },
    "listProducts": {
      description: "Returns a list of products.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listProducts"],
          "listProducts",
          args,
          false,
        ),
    },
    "uploadLog": {
      description: "Returns the specified product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["uploadLog"], "uploadLog", args, true),
    },
  },
};
