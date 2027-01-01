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

// Auto-generated extension model for @swamp/azure/azurestackhci/gallery-image
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/galleryImages.
 *
 * The gallery images resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages/{galleryImageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages/{galleryImageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/galleryImages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "galleryImages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/galleryImages/{galleryImageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryImageName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-01-01",
        null,
      ],
      [
        "location",
        "2024-01-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.containerId",
        "2024-01-01",
        null,
      ],
      [
        "properties.imagePath",
        "2024-01-01",
        null,
      ],
      [
        "properties.osType",
        "2024-01-01",
        null,
      ],
      [
        "properties.cloudInitDataSource",
        "2024-01-01",
        null,
      ],
      [
        "properties.hyperVGeneration",
        "2024-01-01",
        null,
      ],
      [
        "properties.identifier",
        "2024-01-01",
        null,
      ],
      [
        "properties.identifier.publisher",
        "2024-01-01",
        null,
      ],
      [
        "properties.identifier.offer",
        "2024-01-01",
        null,
      ],
      [
        "properties.identifier.sku",
        "2024-01-01",
        null,
      ],
      [
        "properties.version",
        "2024-01-01",
        null,
      ],
      [
        "properties.version.name",
        "2024-01-01",
        null,
      ],
      [
        "properties.version.properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.version.properties.storageProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.version.properties.storageProfile.osDiskImage",
        "2024-01-01",
        null,
      ],
      [
        "properties.sourceVirtualMachineId",
        "2024-05-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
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

const GalleryOSDiskImageInput = z.object({});

const GalleryImageVersionStorageProfileInput = z.object({
  "osDiskImage": GalleryOSDiskImageInput.describe("This is the OS disk image.")
    .nullish(),
});

const GalleryImageVersionPropertiesInput = z.object({
  "storageProfile": GalleryImageVersionStorageProfileInput.describe(
    "This is the storage profile of a Gallery Image Version.",
  ),
});

const GalleryImageVersionInput = z.object({
  "name": z.string().describe("This is the version of the gallery image.")
    .nullish(),
  "properties": GalleryImageVersionPropertiesInput.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

const GalleryImagePropertiesInput = z.object({
  "containerId": z.string().describe(
    "Storage ContainerID of the storage container to be used for gallery image",
  ).nullish(),
  "imagePath": z.string().meta({ sensitive: true }).describe(
    "location of the image the gallery image should be created from",
  ).nullish(),
  "osType": z.string().describe(
    "Operating system type that the gallery image uses [Windows, Linux] Known values: Windows, Linux.",
  ),
  "cloudInitDataSource": z.string().describe(
    "Datasource for the gallery image when provisioning with cloud-init [NoCloud, Azure] Known values: NoCloud, Azure.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine [V1, V2] Known values: V1, V2, NA.",
  ).nullish(),
  "identifier": GalleryImageIdentifierInput.describe(
    "This is the gallery image definition identifier.",
  ).nullish(),
  "version": GalleryImageVersionInput.describe(
    "Specifies information about the gallery image version that you want to create or update.",
  ).nullish(),
  "sourceVirtualMachineId": z.string().describe(
    "Resource ID of the source virtual machine from whose OS disk the gallery image is created.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const GalleryImageIdentifierCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
});

const GalleryOSDiskImageCreate: z.ZodType = z.object({});

const GalleryImageVersionStorageProfileCreate: z.ZodType = z.object({
  "osDiskImage": GalleryOSDiskImageCreate.nullish(),
});

const GalleryImageVersionPropertiesCreate: z.ZodType = z.object({
  "storageProfile": GalleryImageVersionStorageProfileCreate.nullish(),
});

const GalleryImageVersionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": GalleryImageVersionPropertiesCreate.nullish(),
});

const GalleryImagePropertiesCreate: z.ZodType = z.object({
  "containerId": z.string().nullish(),
  "imagePath": z.string().nullish(),
  "osType": z.string().nullish(),
  "cloudInitDataSource": z.string().nullish(),
  "hyperVGeneration": z.string().nullish(),
  "identifier": GalleryImageIdentifierCreate.nullish(),
  "version": GalleryImageVersionCreate.nullish(),
  "sourceVirtualMachineId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const GalleryOSDiskImage = z.looseObject({
  "sizeInMB": z.number().int().describe(
    "This property indicates the size of the VHD to be created.",
  ).nullish(),
});

const GalleryImageVersionStorageProfile = z.looseObject({
  "osDiskImage": GalleryOSDiskImage.describe("This is the OS disk image.")
    .nullish(),
});

const GalleryImageVersionProperties = z.looseObject({
  "storageProfile": GalleryImageVersionStorageProfile.describe(
    "This is the storage profile of a Gallery Image Version.",
  ).nullish(),
});

const GalleryImageVersion = z.looseObject({
  "name": z.string().describe("This is the version of the gallery image.")
    .nullish(),
  "properties": GalleryImageVersionProperties.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

const GalleryImageStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the gallery image",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the gallery image [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const GalleryImageStatusDownloadStatus = z.looseObject({
  "downloadSizeInMB": z.number().int().describe(
    "The downloaded sized of the image in MB",
  ).nullish(),
});

const GalleryImageStatus = z.looseObject({
  "errorCode": z.string().describe("GalleryImage provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": GalleryImageStatusProvisioningStatus.describe(
    "provisioning status of the gallery image",
  ).nullish(),
  "downloadStatus": GalleryImageStatusDownloadStatus.describe(
    "The download status of the gallery image",
  ).nullish(),
  "progressPercentage": z.number().int().describe(
    "The progress of the operation in percentage",
  ).nullish(),
});

const GalleryImageProperties = z.looseObject({
  "containerId": z.string().describe(
    "Storage ContainerID of the storage container to be used for gallery image",
  ).nullish(),
  "imagePath": z.string().meta({ sensitive: true }).describe(
    "location of the image the gallery image should be created from",
  ).nullish(),
  "osType": z.string().describe(
    "Operating system type that the gallery image uses [Windows, Linux]",
  ).nullish(),
  "cloudInitDataSource": z.string().describe(
    "Datasource for the gallery image when provisioning with cloud-init [NoCloud, Azure]",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine [V1, V2]",
  ).nullish(),
  "identifier": GalleryImageIdentifier.describe(
    "This is the gallery image definition identifier.",
  ).nullish(),
  "version": GalleryImageVersion.describe(
    "Specifies information about the gallery image version that you want to create or update.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the gallery image.",
  ).nullish(),
  "status": GalleryImageStatus.describe("The observed state of gallery images")
    .nullish(),
  "sourceVirtualMachineId": z.string().describe(
    "Resource ID of the source virtual machine from whose OS disk the gallery image is created.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const GalleryImage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the gallery image").nullish(),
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
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryImagePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the gallery-image (path parameter galleryImageName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryImagePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/galleryImages. Registered at `@swamp/azure/azurestackhci/gallery-image`. */
export const model = {
  type: "@swamp/azure/azurestackhci/gallery-image",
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
        "Microsoft.AzureStackHCI/galleryImages as last read from Azure",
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
      description: "Gets a gallery image",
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
      description: "The operation to update a gallery image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a gallery image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-image resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listAll"]).default(
          "listByResourceGroup",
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
