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

// Auto-generated extension model for @swamp/azure/gallery-admin/gallery-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.gallery.admin/galleryItems.
 *
 * Get a specific gallery item.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.gallery.admin/galleryItems/{galleryItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.gallery.admin/galleryItems/{galleryItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.gallery.admin/galleryItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.gallery.admin",
    "resourceType": "galleryItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/microsoft.gallery.admin/galleryItems/{galleryItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "galleryItemName": "name",
    },
    "knownApiVersions": [
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MarketingMaterial = z.looseObject({
  "path": z.string().describe("Path to the marketing site.").nullish(),
  "learnUri": z.string().describe("URI to educational material.").nullish(),
});

const LinkProperties = z.looseObject({
  "id": z.string().describe("ID of the link.").nullish(),
  "displayName": z.string().describe("Display name of the link.").nullish(),
  "uri": z.string().describe("URI of the link.").nullish(),
});

const Filter = z.looseObject({
  "type": z.string().describe("Filter type.").nullish(),
  "value": z.string().describe("Filter value.").nullish(),
});

const Artifact = z.looseObject({
  "name": z.string().describe("Name of the artifact.").nullish(),
  "uri": z.string().describe("URI to the artifact.").nullish(),
  "type": z.string().describe("Artifact type.").nullish(),
});

const OpenProperty = z.looseObject({
  "properties": z.record(z.string(), z.unknown().nullable()).describe(
    "Dictionary of dynamic properties.",
  ).nullish(),
});

const Image = z.looseObject({
  "id": z.string().describe("ID of the image.").nullish(),
  "uri": z.string().describe("URI to the image.").nullish(),
  "type": z.string().describe("Type of image.").nullish(),
});

const ImageGroup = z.looseObject({
  "context": z.string().describe("Image group identifier.").nullish(),
  "items": z.array(Image).describe("List of images.").nullish(),
});

const Plan = z.looseObject({
  "planId": z.string().describe("Plan identifier.").nullish(),
  "displayName": z.string().describe("Display name of the plan.").nullish(),
  "summary": z.string().describe("Summary of the plan.").nullish(),
  "description": z.string().describe("Description of the plan.").nullish(),
});

const OfferDetails = z.looseObject({
  "publisherId": z.string().describe("Publisher identifier.").nullish(),
  "offerId": z.string().describe("Offer identifier.").nullish(),
  "plans": z.array(Plan).describe("List of plans available for the offer.")
    .nullish(),
});

const Product = z.looseObject({
  "displayName": z.string().describe("Display name of the product.").nullish(),
  "publisherDisplayName": z.string().describe(
    "Publisher display name of the product.",
  ).nullish(),
  "pricingDetailsUri": z.string().describe(
    "URI to the pricing details of the product.",
  ).nullish(),
  "offerDetails": OfferDetails.describe("Offer details of the product.")
    .nullish(),
  "legalTerms": z.string().describe("Legal terms of the product.").nullish(),
  "privacyPolicy": z.string().describe("Privacy policy of the product.")
    .nullish(),
  "legalTermsUri": z.string().describe("URI to the legal terms of the product.")
    .nullish(),
  "privacyPolicyUri": z.string().describe(
    "URI to the privacy policy of the product.",
  ).nullish(),
});

const DefinitionTemplates = z.looseObject({
  "uiDefinitionFileUri": z.string().describe("UI definition file URI.")
    .nullish(),
  "defaultDeploymentTemplateId": z.string().describe(
    "Default deployment template ID.",
  ).nullish(),
  "deploymentTemplateFileUris": z.record(z.string(), z.string().nullable())
    .describe(
      "List of key-value containing the deployment template file IDs defined in the package manifest.",
    ).nullish(),
  "deploymentFragmentFileUris": z.record(z.string(), z.string().nullable())
    .describe(
      "List of key-value pairs containing the deployment fragment file IDs defined in the package manifest.",
    ).nullish(),
});

const GalleryItemProperties = z.looseObject({
  "identity": z.string().describe("Identity of the gallery item.").nullish(),
  "publisher": z.string().describe("The publisher of the gallery item.")
    .nullish(),
  "publisherDisplayName": z.string().describe("Display name of the publisher.")
    .nullish(),
  "itemName": z.string().describe(
    "The display name for the gallery item, for the locale of the request.",
  ).nullish(),
  "itemDisplayName": z.string().describe("Displayed name in the portal.")
    .nullish(),
  "version": z.string().describe(
    "The version identifier of the gallery item, in Major.Minor.Build format.",
  ).nullish(),
  "summary": z.string().describe("Short summary of the gallery item.")
    .nullish(),
  "longSummary": z.string().describe("Long summary of the gallery item.")
    .nullish(),
  "description": z.string().describe("The description of the gallery item.")
    .nullish(),
  "uiDefinitionUri": z.string().describe(
    "The URL of the view definition object that defines the UI information that is used when an instance of the gallery item resource definition is created.",
  ).nullish(),
  "createdTime": z.string().describe(
    "The date and time that the gallery item was created.",
  ).nullish(),
  "changedTime": z.string().describe("Last update time of gallery item.")
    .nullish(),
  "marketingMaterial": MarketingMaterial.describe(
    "Marketing materials for the gallery item.",
  ).nullish(),
  "itemType": z.string().describe(
    "Describes the type of the gallery item, either GalleryItem or ItemGroup.",
  ).nullish(),
  "categoryIds": z.array(z.string()).describe(
    "List of category IDs the gallery item belongs to.",
  ).nullish(),
  "screenshotUris": z.array(z.string()).describe(
    "List of screenshot image URIs provided for the item.",
  ).nullish(),
  "links": z.array(LinkProperties).describe("Links provided for the item.")
    .nullish(),
  "filters": z.array(Filter).describe("List of filters for the gallery item.")
    .nullish(),
  "iconFileUris": z.looseObject({
    "small": z.string().describe("URI to the small icon.").nullish(),
    "medium": z.string().describe("URI to the medium icon.").nullish(),
    "large": z.string().describe("URI to the large icon.").nullish(),
    "wide": z.string().describe("URI to the wide icon.").nullish(),
    "hero": z.string().describe("URI to the hero icon.").nullish(),
  }).describe("URIs to icon files.").nullish(),
  "artifacts": z.array(Artifact).describe(
    "List of artifacts for the gallery item.",
  ).nullish(),
  "metadata": OpenProperty.describe("Custom item metadata.").nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "List of properties provided for the gallery item.",
  ).nullish(),
  "images": z.array(ImageGroup).describe("List of images.").nullish(),
  "products": z.array(Product).describe("List of products.").nullish(),
  "resourceGroupName": z.string().describe(
    "Resource group name the gallery item belongs too.",
  ).nullish(),
  "definitionTemplates": DefinitionTemplates.describe(
    "Definition template for gallery item.",
  ).nullish(),
  "additionalProperties": z.record(z.string(), z.string().nullable()).describe(
    "List of additional properties provided for the item.",
  ).nullish(),
});

const GalleryItem = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": GalleryItemProperties.describe("Properties of a gallery item.")
    .nullish(),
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
  "name": z.string().describe(
    "Name of the gallery-item (path parameter galleryItemName).",
  ).optional(),
});

/** Swamp extension model for microsoft.gallery.admin/galleryItems. Registered at `@swamp/azure/gallery-admin/gallery-item`. */
export const model = {
  type: "@swamp/azure/gallery-admin/gallery-item",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "microsoft.gallery.admin/galleryItems as last read from Azure",
      schema: GalleryItem,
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
      description: "A gallery-item found by list, named from its ARM ID",
      schema: GalleryItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a specific gallery item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a specific gallery item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-item resources; each is stored as an item named from its ARM ID. Operations: list.",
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
