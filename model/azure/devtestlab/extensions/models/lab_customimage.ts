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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-customimage
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/customimages.
 *
 * A custom image.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages/{name}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/customimages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/customimages/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "name": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
      [
        "properties",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm.sourceVmId",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm.windowsOsInfo",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm.windowsOsInfo.windowsOsState",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm.linuxOsInfo",
        "2016-05-15",
        null,
      ],
      [
        "properties.vm.linuxOsInfo.linuxOsState",
        "2016-05-15",
        null,
      ],
      [
        "properties.vhd",
        "2016-05-15",
        null,
      ],
      [
        "properties.vhd.imageName",
        "2016-05-15",
        null,
      ],
      [
        "properties.vhd.sysPrep",
        "2016-05-15",
        null,
      ],
      [
        "properties.vhd.osType",
        "2016-05-15",
        null,
      ],
      [
        "properties.description",
        "2016-05-15",
        null,
      ],
      [
        "properties.author",
        "2016-05-15",
        null,
      ],
      [
        "properties.managedImageId",
        "2016-05-15",
        null,
      ],
      [
        "properties.managedSnapshotId",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskStorageInfo",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskStorageInfo[].lun",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskStorageInfo[].storageType",
        "2018-09-15",
        null,
      ],
      [
        "properties.customImagePlan",
        "2018-09-15",
        null,
      ],
      [
        "properties.customImagePlan.id",
        "2018-09-15",
        null,
      ],
      [
        "properties.customImagePlan.publisher",
        "2018-09-15",
        null,
      ],
      [
        "properties.customImagePlan.offer",
        "2018-09-15",
        null,
      ],
      [
        "properties.isPlanAuthorized",
        "2018-09-15",
        null,
      ],
      [
        "tags",
        "2016-05-15",
        null,
      ],
      [
        "location",
        "2016-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WindowsOsInfoInput = z.object({
  "windowsOsState": z.string().describe(
    "The state of the Windows OS (i.e. NonSysprepped, SysprepRequested, SysprepApplied). Known values: NonSysprepped, SysprepRequested, SysprepApplied.",
  ).nullish(),
});

const LinuxOsInfoInput = z.object({
  "linuxOsState": z.string().describe(
    "The state of the Linux OS (i.e. NonDeprovisioned, DeprovisionRequested, DeprovisionApplied). Known values: NonDeprovisioned, DeprovisionRequested, DeprovisionApplied.",
  ).nullish(),
});

const CustomImagePropertiesFromVmInput = z.object({
  "sourceVmId": z.string().describe("The source vm identifier.").nullish(),
  "windowsOsInfo": WindowsOsInfoInput.describe(
    "The Windows OS information of the VM.",
  ).nullish(),
  "linuxOsInfo": LinuxOsInfoInput.describe(
    "The Linux OS information of the VM.",
  ).nullish(),
});

const CustomImagePropertiesCustomInput = z.object({
  "imageName": z.string().describe("The image name.").nullish(),
  "sysPrep": z.boolean().describe(
    "Indicates whether sysprep has been run on the VHD.",
  ).nullish(),
  "osType": z.string().describe(
    "The OS type of the custom image (i.e. Windows, Linux) Known values: Windows, Linux, None.",
  ),
});

const DataDiskStorageTypeInfoInput = z.object({
  "lun": z.string().describe("Disk Lun").nullish(),
  "storageType": z.string().describe(
    "Disk Storage Type Known values: Standard, Premium, StandardSSD.",
  ).nullish(),
});

const CustomImagePropertiesFromPlanInput = z.object({
  "id": z.string().describe(
    "The id of the plan, equivalent to name of the plan",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher for the plan from the marketplace image the custom image is derived from",
  ).nullish(),
  "offer": z.string().describe(
    "The offer for the plan from the marketplace image the custom image is derived from",
  ).nullish(),
});

const CustomImagePropertiesInput = z.object({
  "vm": CustomImagePropertiesFromVmInput.describe(
    "The virtual machine from which the image is to be created.",
  ).nullish(),
  "vhd": CustomImagePropertiesCustomInput.describe(
    "The VHD from which the image is to be created.",
  ).nullish(),
  "description": z.string().describe("The description of the custom image.")
    .nullish(),
  "author": z.string().describe("The author of the custom image.").nullish(),
  "managedImageId": z.string().describe(
    "The Managed Image Id backing the custom image.",
  ).nullish(),
  "managedSnapshotId": z.string().describe(
    "The Managed Snapshot Id backing the custom image.",
  ).nullish(),
  "dataDiskStorageInfo": z.array(DataDiskStorageTypeInfoInput).describe(
    "Storage information about the data disks present in the custom image",
  ).nullish(),
  "customImagePlan": CustomImagePropertiesFromPlanInput.describe(
    "Storage information about the plan related to this custom image",
  ).nullish(),
  "isPlanAuthorized": z.boolean().describe(
    "Whether or not the custom images underlying offer/plan has been enabled for programmatic deployment",
  ).nullish(),
});

const WindowsOsInfoCreate: z.ZodType = z.object({
  "windowsOsState": z.string().nullish(),
});

const LinuxOsInfoCreate: z.ZodType = z.object({
  "linuxOsState": z.string().nullish(),
});

const CustomImagePropertiesFromVmCreate: z.ZodType = z.object({
  "sourceVmId": z.string().nullish(),
  "windowsOsInfo": WindowsOsInfoCreate.nullish(),
  "linuxOsInfo": LinuxOsInfoCreate.nullish(),
});

const CustomImagePropertiesCustomCreate: z.ZodType = z.object({
  "imageName": z.string().nullish(),
  "sysPrep": z.boolean().nullish(),
  "osType": z.string().nullish(),
});

const DataDiskStorageTypeInfoCreate: z.ZodType = z.object({
  "lun": z.string().nullish(),
  "storageType": z.string().nullish(),
});

const CustomImagePropertiesFromPlanCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
});

const CustomImagePropertiesCreate: z.ZodType = z.object({
  "vm": CustomImagePropertiesFromVmCreate.nullish(),
  "vhd": CustomImagePropertiesCustomCreate.nullish(),
  "description": z.string().nullish(),
  "author": z.string().nullish(),
  "managedImageId": z.string().nullish(),
  "managedSnapshotId": z.string().nullish(),
  "dataDiskStorageInfo": z.array(DataDiskStorageTypeInfoCreate).nullish(),
  "customImagePlan": CustomImagePropertiesFromPlanCreate.nullish(),
  "isPlanAuthorized": z.boolean().nullish(),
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

const WindowsOsInfo = z.looseObject({
  "windowsOsState": z.string().describe(
    "The state of the Windows OS (i.e. NonSysprepped, SysprepRequested, SysprepApplied).",
  ).nullish(),
});

const LinuxOsInfo = z.looseObject({
  "linuxOsState": z.string().describe(
    "The state of the Linux OS (i.e. NonDeprovisioned, DeprovisionRequested, DeprovisionApplied).",
  ).nullish(),
});

const CustomImagePropertiesFromVm = z.looseObject({
  "sourceVmId": z.string().describe("The source vm identifier.").nullish(),
  "windowsOsInfo": WindowsOsInfo.describe(
    "The Windows OS information of the VM.",
  ).nullish(),
  "linuxOsInfo": LinuxOsInfo.describe("The Linux OS information of the VM.")
    .nullish(),
});

const CustomImagePropertiesCustom = z.looseObject({
  "imageName": z.string().describe("The image name.").nullish(),
  "sysPrep": z.boolean().describe(
    "Indicates whether sysprep has been run on the VHD.",
  ).nullish(),
  "osType": z.string().describe(
    "The OS type of the custom image (i.e. Windows, Linux)",
  ).nullish(),
});

const DataDiskStorageTypeInfo = z.looseObject({
  "lun": z.string().describe("Disk Lun").nullish(),
  "storageType": z.string().describe("Disk Storage Type").nullish(),
});

const CustomImagePropertiesFromPlan = z.looseObject({
  "id": z.string().describe(
    "The id of the plan, equivalent to name of the plan",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher for the plan from the marketplace image the custom image is derived from",
  ).nullish(),
  "offer": z.string().describe(
    "The offer for the plan from the marketplace image the custom image is derived from",
  ).nullish(),
});

const CustomImageProperties = z.looseObject({
  "vm": CustomImagePropertiesFromVm.describe(
    "The virtual machine from which the image is to be created.",
  ).nullish(),
  "vhd": CustomImagePropertiesCustom.describe(
    "The VHD from which the image is to be created.",
  ).nullish(),
  "description": z.string().describe("The description of the custom image.")
    .nullish(),
  "author": z.string().describe("The author of the custom image.").nullish(),
  "creationDate": z.string().describe("The creation date of the custom image.")
    .nullish(),
  "managedImageId": z.string().describe(
    "The Managed Image Id backing the custom image.",
  ).nullish(),
  "managedSnapshotId": z.string().describe(
    "The Managed Snapshot Id backing the custom image.",
  ).nullish(),
  "dataDiskStorageInfo": z.array(DataDiskStorageTypeInfo).describe(
    "Storage information about the data disks present in the custom image",
  ).nullish(),
  "customImagePlan": CustomImagePropertiesFromPlan.describe(
    "Storage information about the plan related to this custom image",
  ).nullish(),
  "isPlanAuthorized": z.boolean().describe(
    "Whether or not the custom images underlying offer/plan has been enabled for programmatic deployment",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const CustomImage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the custom image.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomImageProperties.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CustomImagePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe(
    "Name of the lab-customimage (path parameter name).",
  ).optional(),
  "properties": CustomImagePropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/customimages. Registered at `@swamp/azure/devtestlab/lab-customimage`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-customimage",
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
        "Microsoft.DevTestLab/labs/customimages as last read from Azure",
      schema: CustomImage,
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
      description: "A lab-customimage found by list, named from its ARM ID",
      schema: CustomImage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-customimage, or converge it to the definition (PUT is idempotent).",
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
      description: "Get custom image.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=vm)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-customimage is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=vm)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of custom images. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete custom image. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-customimage resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=vm)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
        ).optional(),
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
