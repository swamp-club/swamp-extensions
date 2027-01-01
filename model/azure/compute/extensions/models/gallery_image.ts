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

// Auto-generated extension model for @swamp/azure/compute/gallery-image
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/images.
 *
 * Specifies information about the gallery image definition that you want to create or update.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "list:listByGallery": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/images",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "galleryImageName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.hyperVGeneration",
        "2019-07-01",
        null,
      ],
      [
        "properties.features",
        "2020-09-30",
        null,
      ],
      [
        "properties.features[].name",
        "2020-09-30",
        null,
      ],
      [
        "properties.features[].value",
        "2020-09-30",
        null,
      ],
      [
        "properties.features[].startsAtVersion",
        "2024-03-03",
        null,
      ],
      [
        "properties.architecture",
        "2021-10-01",
        null,
      ],
      [
        "properties.allowUpdateImage",
        "2024-03-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GalleryImageIdentifierInput = z.object({
  "publisher": z.string().describe(
    "The name of the gallery image definition publisher.",
  ),
  "offer": z.string().describe(
    "The name of the gallery image definition offer.",
  ),
  "sku": z.string().describe("The name of the gallery image definition SKU."),
});

const ResourceRangeInput = z.object({
  "min": z.number().int().describe("The minimum number of the resource.")
    .nullish(),
  "max": z.number().int().describe("The maximum number of the resource.")
    .nullish(),
});

const RecommendedMachineConfigurationInput = z.object({
  "vCPUs": ResourceRangeInput.describe("Describes the resource range.")
    .nullish(),
  "memory": ResourceRangeInput.describe("Describes the resource range.")
    .nullish(),
});

const DisallowedInput = z.object({
  "diskTypes": z.array(z.string()).describe("A list of disk types.").nullish(),
});

const ImagePurchasePlanInput = z.object({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe("The product ID.").nullish(),
});

const GalleryImageFeatureInput = z.object({
  "name": z.string().describe("The name of the gallery image feature.")
    .nullish(),
  "value": z.string().describe("The value of the gallery image feature.")
    .nullish(),
  "startsAtVersion": z.string().describe(
    "The minimum gallery image version which supports this feature.",
  ).nullish(),
});

const GalleryImagePropertiesInput = z.object({
  "description": z.string().describe(
    "The description of this gallery image definition resource. This property is updatable.",
  ).nullish(),
  "eula": z.string().describe(
    "The Eula agreement for the gallery image definition.",
  ).nullish(),
  "privacyStatementUri": z.string().describe("The privacy statement uri.")
    .nullish(),
  "releaseNoteUri": z.string().describe("The release note uri.").nullish(),
  "osType": z.enum(["Windows", "Linux"]).describe(
    "This property allows you to specify the type of the OS that is included in the disk when creating a VM from a managed image. Possible values are: **Windows,** **Linux.**",
  ),
  "osState": z.enum(["Generalized", "Specialized"]).describe(
    "This property allows the user to specify whether the virtual machines created under this image are 'Generalized' or 'Specialized'.",
  ),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only. Known values: V1, V2.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "identifier": GalleryImageIdentifierInput.describe(
    "This is the gallery image definition identifier.",
  ),
  "recommended": RecommendedMachineConfigurationInput.describe(
    "The properties describe the recommended machine configuration for this Image Definition. These properties are updatable.",
  ).nullish(),
  "disallowed": DisallowedInput.describe("Describes the disallowed disk types.")
    .nullish(),
  "purchasePlan": ImagePurchasePlanInput.describe(
    "Describes the gallery image definition purchase plan. This is used by marketplace images.",
  ).nullish(),
  "features": z.array(GalleryImageFeatureInput).describe(
    "A list of gallery image features.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of the image. Applicable to OS disks only. Known values: x64, Arm64.",
  ).nullish(),
  "allowUpdateImage": z.boolean().describe(
    "Optional. Must be set to true if the gallery image features are being updated.",
  ).nullish(),
});

const GalleryImageIdentifierCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
});

const ResourceRangeCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const RecommendedMachineConfigurationCreate: z.ZodType = z.object({
  "vCPUs": ResourceRangeCreate.nullish(),
  "memory": ResourceRangeCreate.nullish(),
});

const DisallowedCreate: z.ZodType = z.object({
  "diskTypes": z.array(z.string()).nullish(),
});

const ImagePurchasePlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
});

const GalleryImageFeatureCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "startsAtVersion": z.string().nullish(),
});

const GalleryImagePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "eula": z.string().nullish(),
  "privacyStatementUri": z.string().nullish(),
  "releaseNoteUri": z.string().nullish(),
  "osType": z.string().nullish(),
  "osState": z.string().nullish(),
  "hyperVGeneration": z.string().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "identifier": GalleryImageIdentifierCreate.nullish(),
  "recommended": RecommendedMachineConfigurationCreate.nullish(),
  "disallowed": DisallowedCreate.nullish(),
  "purchasePlan": ImagePurchasePlanCreate.nullish(),
  "features": z.array(GalleryImageFeatureCreate).nullish(),
  "architecture": z.string().nullish(),
  "allowUpdateImage": z.boolean().nullish(),
});

const GalleryImageIdentifierUpdate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
});

const ResourceRangeUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const RecommendedMachineConfigurationUpdate: z.ZodType = z.object({
  "vCPUs": ResourceRangeUpdate.nullish(),
  "memory": ResourceRangeUpdate.nullish(),
});

const DisallowedUpdate: z.ZodType = z.object({
  "diskTypes": z.array(z.string()).nullish(),
});

const ImagePurchasePlanUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
});

const GalleryImageFeatureUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "startsAtVersion": z.string().nullish(),
});

const GalleryImagePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "eula": z.string().nullish(),
  "privacyStatementUri": z.string().nullish(),
  "releaseNoteUri": z.string().nullish(),
  "osType": z.string().nullish(),
  "osState": z.string().nullish(),
  "hyperVGeneration": z.string().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "identifier": GalleryImageIdentifierUpdate.nullish(),
  "recommended": RecommendedMachineConfigurationUpdate.nullish(),
  "disallowed": DisallowedUpdate.nullish(),
  "purchasePlan": ImagePurchasePlanUpdate.nullish(),
  "features": z.array(GalleryImageFeatureUpdate).nullish(),
  "architecture": z.string().nullish(),
  "allowUpdateImage": z.boolean().nullish(),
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

const GalleryImageIdentifier = z.looseObject({
  "publisher": z.string().describe(
    "The name of the gallery image definition publisher.",
  ).nullish(),
  "offer": z.string().describe(
    "The name of the gallery image definition offer.",
  ).nullish(),
  "sku": z.string().describe("The name of the gallery image definition SKU.")
    .nullish(),
});

const ResourceRange = z.looseObject({
  "min": z.number().int().describe("The minimum number of the resource.")
    .nullish(),
  "max": z.number().int().describe("The maximum number of the resource.")
    .nullish(),
});

const RecommendedMachineConfiguration = z.looseObject({
  "vCPUs": ResourceRange.describe("Describes the resource range.").nullish(),
  "memory": ResourceRange.describe("Describes the resource range.").nullish(),
});

const Disallowed = z.looseObject({
  "diskTypes": z.array(z.string()).describe("A list of disk types.").nullish(),
});

const ImagePurchasePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe("The product ID.").nullish(),
});

const GalleryImageFeature = z.looseObject({
  "name": z.string().describe("The name of the gallery image feature.")
    .nullish(),
  "value": z.string().describe("The value of the gallery image feature.")
    .nullish(),
  "startsAtVersion": z.string().describe(
    "The minimum gallery image version which supports this feature.",
  ).nullish(),
});

const GalleryImageProperties = z.looseObject({
  "description": z.string().describe(
    "The description of this gallery image definition resource. This property is updatable.",
  ).nullish(),
  "eula": z.string().describe(
    "The Eula agreement for the gallery image definition.",
  ).nullish(),
  "privacyStatementUri": z.string().describe("The privacy statement uri.")
    .nullish(),
  "releaseNoteUri": z.string().describe("The release note uri.").nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk when creating a VM from a managed image. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "osState": z.string().describe(
    "This property allows the user to specify whether the virtual machines created under this image are 'Generalized' or 'Specialized'.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "identifier": GalleryImageIdentifier.describe(
    "This is the gallery image definition identifier.",
  ).nullish(),
  "recommended": RecommendedMachineConfiguration.describe(
    "The properties describe the recommended machine configuration for this Image Definition. These properties are updatable.",
  ).nullish(),
  "disallowed": Disallowed.describe("Describes the disallowed disk types.")
    .nullish(),
  "purchasePlan": ImagePurchasePlan.describe(
    "Describes the gallery image definition purchase plan. This is used by marketplace images.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "features": z.array(GalleryImageFeature).describe(
    "A list of gallery image features.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of the image. Applicable to OS disks only.",
  ).nullish(),
  "allowUpdateImage": z.boolean().describe(
    "Optional. Must be set to true if the gallery image features are being updated.",
  ).nullish(),
});

const GalleryImage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery image definition to be retrieved.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": GalleryImageProperties.describe(
    "Describes the properties of a gallery image definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryImagePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryImagePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "galleryName": z.string().describe("Path parameter galleryName.").optional(),
  "name": z.string().describe(
    "Name of the gallery-image (path parameter galleryImageName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryImagePropertiesInput.describe(
    "Describes the properties of a gallery image definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/images. Registered at `@swamp/azure/compute/gallery-image`. */
export const model = {
  type: "@swamp/azure/compute/gallery-image",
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
      description: "Microsoft.Compute/galleries/images as last read from Azure",
      schema: GalleryImage,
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
      description: "A gallery-image found by list, named from its ARM ID",
      schema: GalleryImage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-image, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about a gallery image definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-image is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery image definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-image resources; each is stored as an item named from its ARM ID. Operations: listByGallery.",
      arguments: z.object({
        listOperation: z.enum(["listByGallery"]).default("listByGallery")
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
