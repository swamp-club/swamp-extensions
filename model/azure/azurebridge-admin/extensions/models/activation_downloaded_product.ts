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

// Auto-generated extension model for @swamp/azure/azurebridge-admin/activation-downloaded-product
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureBridge.Admin/activations/downloadedProducts.
 *
 * Get a downloaded product.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/downloadedProducts/{productName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/downloadedProducts/{productName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/downloadedProducts/{productName}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/downloadedProducts",
    "lro": false,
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
    "resourceType": "activations/downloadedProducts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureBridge.Admin/activations/{activationName}/downloadedProducts/{productName}",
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

const GalleryIconsInput = z.object({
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

const ProductPropertiesInput = z.object({
  "version": z.string().describe("The version of the product").nullish(),
});

const CompatibilityInput = z.object({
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

const ProductLinkInput = z.object({
  "displayName": z.string().describe("Displayed name of product.").nullish(),
  "uri": z.string().describe("URI to product.").nullish(),
});

const DownloadedProductInput = z.object({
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
  "iconUris": GalleryIconsInput.describe("Information about gallery icons.")
    .nullish(),
  "payloadLength": z.number().int().describe("Size in bytes.").nullish(),
  "productKind": z.string().describe(
    "The kind. E.g. VirtualMachineProductProperties.ProductKind or WebApp, SolutionTemplate.",
  ).nullish(),
  "productProperties": ProductPropertiesInput.describe(
    "the product properties. At the moment only VirtualMachineProductProperties is allowed.",
  ).nullish(),
  "compatibility": CompatibilityInput.describe(
    "Product compatibility with current device.",
  ).nullish(),
  "vmExtensionType": z.string().describe("Extension type of the VM.").nullish(),
  "links": z.array(ProductLinkInput).describe("Gallery item identity.")
    .nullish(),
  "legalTerms": z.string().describe("Legal terms for the product.").nullish(),
  "privacyPolicy": z.string().describe("Privacy policy of the product.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource. Known values: Stopped, Starting, Running, Stopping, Succeeded, Downloading.",
  ).nullish(),
  "galleryPackageBlobSasUri": z.string().meta({ sensitive: true }).describe(
    "The URI to the .azpkg file that provides information required for showing product in the gallery.",
  ).nullish(),
});

const GalleryIconsCreate: z.ZodType = z.object({
  "hero": z.string().nullish(),
  "large": z.string().nullish(),
  "wide": z.string().nullish(),
  "medium": z.string().nullish(),
  "small": z.string().nullish(),
});

const ProductPropertiesCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const CompatibilityCreate: z.ZodType = z.object({
  "isCompatible": z.boolean().nullish(),
  "message": z.string().nullish(),
  "description": z.string().nullish(),
  "issues": z.array(z.string()).nullish(),
});

const ProductLinkCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "uri": z.string().nullish(),
});

const DownloadedProductCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "publisherDisplayName": z.string().nullish(),
  "publisherIdentifier": z.string().nullish(),
  "offer": z.string().nullish(),
  "offerVersion": z.string().nullish(),
  "sku": z.string().nullish(),
  "billingPartNumber": z.string().nullish(),
  "galleryItemIdentity": z.string().nullish(),
  "iconUris": GalleryIconsCreate.nullish(),
  "payloadLength": z.number().int().nullish(),
  "productKind": z.string().nullish(),
  "productProperties": ProductPropertiesCreate.nullish(),
  "compatibility": CompatibilityCreate.nullish(),
  "vmExtensionType": z.string().nullish(),
  "links": z.array(ProductLinkCreate).nullish(),
  "legalTerms": z.string().nullish(),
  "privacyPolicy": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "galleryPackageBlobSasUri": z.string().nullish(),
});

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

const Uri = z.looseObject({
  "uri": z.string().describe("The URI.").nullish(),
});

const OsDiskImage = z.looseObject({
  "operatingSystem": z.string().describe("OS operating system type.").nullish(),
  "sourceBlobSasUri": z.string().meta({ sensitive: true }).describe(
    "SAS key for source blob.",
  ).nullish(),
});

const DataDiskImage = z.looseObject({
  "lun": z.number().int().describe("The LUN.").nullish(),
  "sourceBlobSasUri": z.string().meta({ sensitive: true }).describe(
    "SAS key for source blob.",
  ).nullish(),
});

const ExtendedProductProperties = z.looseObject({
  "computeRole": z.string().describe(
    "Specifies kind of compute role included in the package.",
  ).nullish(),
  "isSystemExtension": z.boolean().describe(
    "Specifies if product is a Virtual Machine Extension.",
  ).nullish(),
  "sourceBlob": Uri.describe(
    "Specifies a download location where content can be downloaded from.",
  ).nullish(),
  "supportMultipleExtensions": z.boolean().describe(
    "Indicates if specified product supports multiple extensions.",
  ).nullish(),
  "version": z.string().describe("Specifies product version.").nullish(),
  "vmOsType": z.string().describe(
    "Specifies operating system used by the product.",
  ).nullish(),
  "vmScaleSetEnabled": z.boolean().describe(
    "Indicates if virtual machine Scale Set is enabled in the specified product.",
  ).nullish(),
  "osDiskImage": OsDiskImage.describe("OS disk image used by product.")
    .nullish(),
  "dataDiskImages": z.array(DataDiskImage).describe(
    "List of attached data disks.",
  ).nullish(),
});

const DownloadedProduct = z.looseObject({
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
  "galleryPackageBlobSasUri": z.string().meta({ sensitive: true }).describe(
    "The URI to the .azpkg file that provides information required for showing product in the gallery.",
  ).nullish(),
  "productDetailsProperties": ExtendedProductProperties.describe(
    "Specifies additional properties describing the product.",
  ).nullish(),
});

const DownloadedProductResource = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": DownloadedProduct.describe("Properties of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": DownloadedProductCreate.nullish(),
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
  "activationName": z.string().describe("Path parameter activationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the activation-downloaded-product (path parameter productName).",
  ).optional(),
  "id": z.string().describe("URI of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "properties": DownloadedProductInput.describe("Properties of the resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureBridge.Admin/activations/downloadedProducts. Registered at `@swamp/azure/azurebridge-admin/activation-downloaded-product`. */
export const model = {
  type: "@swamp/azure/azurebridge-admin/activation-downloaded-product",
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
        "Microsoft.AzureBridge.Admin/activations/downloadedProducts as last read from Azure",
      schema: DownloadedProductResource,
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
        "A activation-downloaded-product found by list, named from its ARM ID",
      schema: DownloadedProductResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the activation-downloaded-product, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a downloaded product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the activation-downloaded-product is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a downloaded product.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List activation-downloaded-product resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
