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

// Auto-generated extension model for @swamp/azure/azurebridge-admin/activation-product
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureBridge.Admin/activations/products.
 *
 * Return product name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/products/{productName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/products",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-01-01",
    ],
  },
  "download": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/products/{productName}/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureBridge.Admin",
    "resourceType": "activations/products",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/products/{productName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "activationName": "activationName",
      "productName": "name",
    },
    "knownApiVersions": [
      "2016-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GalleryIcons = z.looseObject({
  "hero": z.string().describe("The hero (815x290) icon relative path.")
    .nullish(),
  "large": z.string().describe("The large (115x115) icon relative path.")
    .nullish(),
  "wide": z.string().describe("The wide (255x115) icon relative path.")
    .nullish(),
  "medium": z.string().describe("The medium (90x90) icon relative path.")
    .nullish(),
  "small": z.string().describe("The small (40x40) icon relative path.")
    .nullish(),
});

const ProductProperties = z.looseObject({
  "version": z.string().describe("The version of the product").nullish(),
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

const ProductLink = z.looseObject({
  "displayName": z.string().describe("Displayed name of product.").nullish(),
  "uri": z.string().describe("URI to product.").nullish(),
});

const Product = z.looseObject({
  "displayName": z.string().describe("Name displayed for the product.")
    .nullish(),
  "description": z.string().describe("Description of the product.").nullish(),
  "publisherDisplayName": z.string().describe("Name of publisher.").nullish(),
  "publisherIdentifier": z.string().describe("Publisher identifier.").nullish(),
  "offer": z.string().describe("Offer name.").nullish(),
  "offerVersion": z.string().describe("Offer version.").nullish(),
  "sku": z.string().describe("Product SKU.").nullish(),
  "billingPartNumber": z.string().describe("Billing part number.").nullish(),
  "galleryItemIdentity": z.string().describe("Gallery item identity.")
    .nullish(),
  "iconUris": GalleryIcons.describe("Information about gallery icons.")
    .nullish(),
  "payloadLength": z.number().int().describe("Size in bytes.").nullish(),
  "productKind": z.string().describe(
    "The kind. E.g. VirtualMachineProductProperties.ProductKind or WebApp, SolutionTemplate.",
  ).nullish(),
  "productProperties": ProductProperties.describe(
    "the product properties. At the moment only VirtualMachineProductProperties is allowed.",
  ).nullish(),
  "compatibility": Compatibility.describe(
    "Product compatibility with current device.",
  ).nullish(),
  "vmExtensionType": z.string().describe("Extension type of the VM.").nullish(),
  "links": z.array(ProductLink).describe("Gallery item identity.").nullish(),
  "legalTerms": z.string().describe("Legal terms for the product.").nullish(),
  "privacyPolicy": z.string().describe("Privacy policy of the product.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const ProductResource = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": Product.describe("Properties of the resource.").nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "activationName": z.string().describe("Path parameter activationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the activation-product (path parameter productName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureBridge.Admin/activations/products. Registered at `@swamp/azure/azurebridge-admin/activation-product`. */
export const model = {
  type: "@swamp/azure/azurebridge-admin/activation-product",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, activationName, name",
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
        "Microsoft.AzureBridge.Admin/activations/products as last read from Azure",
      schema: ProductResource,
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
      description: "A activation-product found by list, named from its ARM ID",
      schema: ProductResource,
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
      description: "Return product name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the activation-product is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List activation-product resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "download": {
      description: "Downloads a product from azure marketplace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["download"],
          "download",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
