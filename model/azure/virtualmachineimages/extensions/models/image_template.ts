// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/virtualmachineimages/image-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VirtualMachineImages/imageTemplates.
 *
 * Image template is an ARM resource managed by Microsoft.VirtualMachineImages provider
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VirtualMachineImages/imageTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "run": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}/run",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VirtualMachineImages",
    "resourceType": "imageTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VirtualMachineImages/imageTemplates/{imageTemplateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "imageTemplateName": "name",
    },
    "knownApiVersions": [
      "2025-10-01",
      "2024-02-01",
      "2023-07-01",
      "2022-07-01",
      "2022-02-14",
      "2021-10-01",
      "2020-02-14",
      "2019-05-01-preview",
      "2019-02-01-preview",
      "2018-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "tags",
        "2020-02-14",
        null,
      ],
      [
        "location",
        "2020-02-14",
        null,
      ],
      [
        "properties",
        "2020-02-14",
        null,
      ],
      [
        "properties.source",
        "2020-02-14",
        null,
      ],
      [
        "properties.source.type",
        "2020-02-14",
        null,
      ],
      [
        "properties.customize",
        "2020-02-14",
        null,
      ],
      [
        "properties.customize[].type",
        "2020-02-14",
        null,
      ],
      [
        "properties.customize[].name",
        "2020-02-14",
        null,
      ],
      [
        "properties.optimize",
        "2022-07-01",
        null,
      ],
      [
        "properties.optimize.vmBoot",
        "2022-07-01",
        null,
      ],
      [
        "properties.optimize.vmBoot.state",
        "2022-07-01",
        null,
      ],
      [
        "properties.optimize.workload",
        "2025-10-01",
        null,
      ],
      [
        "properties.optimize.workload.state",
        "2025-10-01",
        null,
      ],
      [
        "properties.optimize.workload.scriptUri",
        "2025-10-01",
        null,
      ],
      [
        "properties.optimize.workload.sha256Checksum",
        "2025-10-01",
        null,
      ],
      [
        "properties.validate",
        "2022-02-14",
        null,
      ],
      [
        "properties.validate.continueDistributeOnFailure",
        "2022-02-14",
        null,
      ],
      [
        "properties.validate.sourceValidationOnly",
        "2022-02-14",
        null,
      ],
      [
        "properties.validate.inVMValidations",
        "2022-02-14",
        null,
      ],
      [
        "properties.validate.inVMValidations[].type",
        "2022-02-14",
        null,
      ],
      [
        "properties.validate.inVMValidations[].name",
        "2022-02-14",
        null,
      ],
      [
        "properties.distribute",
        "2020-02-14",
        null,
      ],
      [
        "properties.distribute[].type",
        "2020-02-14",
        null,
      ],
      [
        "properties.distribute[].runOutputName",
        "2020-02-14",
        null,
      ],
      [
        "properties.distribute[].artifactTags",
        "2020-02-14",
        null,
      ],
      [
        "properties.errorHandling",
        "2023-07-01",
        null,
      ],
      [
        "properties.errorHandling.onCustomizerError",
        "2023-07-01",
        null,
      ],
      [
        "properties.errorHandling.onValidationError",
        "2023-07-01",
        null,
      ],
      [
        "properties.buildTimeoutInMinutes",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile.vmSize",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile.osDiskSizeGB",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile.userAssignedIdentities",
        "2021-10-01",
        null,
      ],
      [
        "properties.vmProfile.vnetConfig",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile.vnetConfig.subnetId",
        "2020-02-14",
        null,
      ],
      [
        "properties.vmProfile.vnetConfig.containerInstanceSubnetId",
        "2024-02-01",
        null,
      ],
      [
        "properties.vmProfile.vnetConfig.proxyVmSize",
        "2021-10-01",
        null,
      ],
      [
        "properties.additionalDataDisks",
        "2025-10-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].sizeGB",
        "2025-10-01",
        null,
      ],
      [
        "properties.stagingResourceGroup",
        "2022-02-14",
        null,
      ],
      [
        "properties.autoRun",
        "2024-02-01",
        null,
      ],
      [
        "properties.autoRun.state",
        "2024-02-01",
        null,
      ],
      [
        "properties.managedResourceTags",
        "2024-02-01",
        null,
      ],
      [
        "identity",
        "2020-02-14",
        null,
      ],
      [
        "identity.type",
        "2020-02-14",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-02-14",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImageTemplateSourceInput = z.looseObject({
  "type": z.string().describe(
    "Specifies the type of source image you want to start with.",
  ),
});

const ImageTemplateCustomizerInput = z.looseObject({
  "type": z.string().describe(
    'The type of customization tool you want to use on the Image. For example, "Shell" can be shell customizer',
  ),
  "name": z.string().describe(
    "Friendly Name to provide context on what this customization step does",
  ).nullish(),
});

const ImageTemplatePropertiesOptimizeVmBootInput = z.object({
  "state": z.enum(["Enabled", "Disabled"]).describe(
    "Enabling this field will improve VM boot time by optimizing the final customized image output.",
  ).nullish(),
});

const ImageTemplatePropertiesOptimizeWorkloadInput = z.object({
  "state": z.enum(["Enabled", "Disabled"]).describe(
    "Enabling this field will optimize vm images for specific workloads.",
  ).nullish(),
  "scriptUri": z.string().describe(
    "URI of the script to be run for workload optimization. It can be a github link, SAS URI for Azure Storage, etc",
  ).nullish(),
  "sha256Checksum": z.string().describe(
    "SHA256 checksum of the script provided in the scriptUri field",
  ).nullish(),
});

const ImageTemplatePropertiesOptimizeInput = z.object({
  "vmBoot": ImageTemplatePropertiesOptimizeVmBootInput.describe(
    "Optimization is applied on the image for a faster VM boot.",
  ).nullish(),
  "workload": ImageTemplatePropertiesOptimizeWorkloadInput.describe(
    "Optimization is applied on the image for specific workloads.",
  ).nullish(),
});

const ImageTemplateInVMValidatorInput = z.looseObject({
  "type": z.string().describe(
    'The type of validation you want to use on the Image. For example, "Shell" can be shell validation',
  ),
  "name": z.string().describe(
    "Friendly Name to provide context on what this validation step does",
  ).nullish(),
});

const ImageTemplatePropertiesValidateInput = z.object({
  "continueDistributeOnFailure": z.boolean().describe(
    "If validation fails and this field is set to false, output image(s) will not be distributed. This is the default behavior. If validation fails and this field is set to true, output image(s) will still be distributed. Please use this option with caution as it may result in bad images being distributed for use. In either case (true or false), the end to end image run will be reported as having failed in case of a validation failure. [Note: This field has no effect if validation succeeds.]",
  ).nullish(),
  "sourceValidationOnly": z.boolean().describe(
    "If this field is set to true, the image specified in the 'source' section will directly be validated. No separate build will be run to generate and then validate a customized image.",
  ).nullish(),
  "inVMValidations": z.array(ImageTemplateInVMValidatorInput).describe(
    "List of validations to be performed.",
  ).nullish(),
});

const ImageTemplateDistributorInput = z.looseObject({
  "type": z.string().describe("Type of distribution."),
  "runOutputName": z.string().describe(
    "The name to be used for the associated RunOutput.",
  ),
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags that will be applied to the artifact once it has been created/updated by the distributor.",
  ).nullish(),
});

const ImageTemplatePropertiesErrorHandlingInput = z.object({
  "onCustomizerError": z.string().describe(
    "If there is a customizer error and this field is set to 'cleanup', the build VM and associated network resources will be cleaned up. This is the default behavior. If there is a customizer error and this field is set to 'abort', the build VM will be preserved. Known values: cleanup, abort.",
  ).nullish(),
  "onValidationError": z.string().describe(
    "If there is a validation error and this field is set to 'cleanup', the build VM and associated network resources will be cleaned up. This is the default behavior. If there is a validation error and this field is set to 'abort', the build VM will be preserved. Known values: cleanup, abort.",
  ).nullish(),
});

const VirtualNetworkConfigInput = z.object({
  "subnetId": z.string().describe(
    "Resource id of a pre-existing subnet on which the build VM and validation VM will be deployed",
  ).nullish(),
  "containerInstanceSubnetId": z.string().describe(
    "Resource id of a pre-existing subnet on which Azure Container Instance will be deployed for Isolated Builds. This field may be specified only if `subnetId` is also specified and must be on the same Virtual Network as the subnet specified in `subnetId`.",
  ).nullish(),
  "proxyVmSize": z.string().describe(
    "Size of the proxy virtual machine used to pass traffic to the build VM and validation VM. This must not be specified if `containerInstanceSubnetId` is specified because no proxy virtual machine is deployed in that case. Omit or specify empty string to use the default (Standard_A1_v2).",
  ).nullish(),
});

const ImageTemplateVmProfileInput = z.object({
  "vmSize": z.string().describe(
    "Size of the virtual machine used to build, customize and capture images. Omit or specify empty string to use the default (Standard_D1_v2 for Gen1 images and Standard_D2ds_v4 for Gen2 images).",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "Size of the OS disk in GB. Omit or specify 0 to use Azure's default OS disk size.",
  ).nullish(),
  "userAssignedIdentities": z.array(z.string()).describe(
    "Optional array of resource IDs of user assigned managed identities to be configured on the build VM and validation VM. This may include the identity of the image template.",
  ).nullish(),
  "vnetConfig": VirtualNetworkConfigInput.describe(
    "Optional configuration of the virtual network to use to deploy the build VM and validation VM in. Omit if no specific virtual network needs to be used.",
  ).nullish(),
});

const DataDiskInput = z.object({
  "sizeGB": z.number().int().describe("Size of the data disk in GB.").nullish(),
});

const ImageTemplateAutoRunInput = z.object({
  "state": z.enum(["Enabled", "Disabled"]).describe(
    "Enabling this field will trigger an automatic build on image template creation or update.",
  ).nullish(),
});

const ImageTemplatePropertiesInput = z.object({
  "source": ImageTemplateSourceInput.describe(
    "Specifies the properties used to describe the source image.",
  ),
  "customize": z.array(ImageTemplateCustomizerInput).describe(
    "Specifies the properties used to describe the customization steps of the image, like Image source etc",
  ).nullish(),
  "optimize": ImageTemplatePropertiesOptimizeInput.describe(
    "Specifies optimization to be performed on image.",
  ).nullish(),
  "validate": ImageTemplatePropertiesValidateInput.describe(
    "Configuration options and list of validations to be performed on the resulting image.",
  ).nullish(),
  "distribute": z.array(ImageTemplateDistributorInput).describe(
    "The distribution targets where the image output needs to go to.",
  ),
  "errorHandling": ImageTemplatePropertiesErrorHandlingInput.describe(
    "Error handling options upon a build failure",
  ).nullish(),
  "buildTimeoutInMinutes": z.number().int().describe(
    "Maximum duration to wait while building the image template (includes all customizations, optimization, validations, and distributions). Omit or specify 0 to use the default (4 hours).",
  ).nullish(),
  "vmProfile": ImageTemplateVmProfileInput.describe(
    "Describes how virtual machine is set up to build images",
  ).nullish(),
  "additionalDataDisks": z.array(DataDiskInput).describe(
    "Optional array of additional data disks to be added to the image.",
  ).nullish(),
  "stagingResourceGroup": z.string().describe(
    "The staging resource group id in the same subscription as the image template that will be used to build the image. If this field is empty, a resource group with a random name will be created. If the resource group specified in this field doesn't exist, it will be created with the same name. If the resource group specified exists, it must be empty and in the same region as the image template. The resource group created will be deleted during template deletion if this field is empty or the resource group specified doesn't exist, but if the resource group specified exists the resources created in the resource group will be deleted during template deletion and the resource group itself will remain.",
  ).nullish(),
  "autoRun": ImageTemplateAutoRunInput.describe(
    "Indicates whether or not to automatically run the image template build on template creation or update.",
  ).nullish(),
  "managedResourceTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags that will be applied to the resource group and/or resources created by the service.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ImageTemplateIdentityInput = z.object({
  "type": z.enum(["UserAssigned", "None"]).describe(
    "The type of identity used for the image template. The type 'None' will remove any identities from the image template.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const PlatformImagePurchasePlanInput = z.object({
  "planName": z.string().describe("Name of the purchase plan."),
  "planProduct": z.string().describe("Product of the purchase plan."),
  "planPublisher": z.string().describe("Publisher of the purchase plan."),
});

const PlatformImagePurchasePlanCreate: z.ZodType = z.object({
  "planName": z.string().nullish(),
  "planProduct": z.string().nullish(),
  "planPublisher": z.string().nullish(),
});

const ImageTemplatePlatformImageSourceCreate: z.ZodType = z.object({
  "type": z.literal("PlatformImage"),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "planInfo": PlatformImagePurchasePlanCreate.nullish(),
});

const ImageTemplateManagedImageSourceCreate: z.ZodType = z.object({
  "type": z.literal("ManagedImage"),
  "imageId": z.string().nullish(),
});

const ImageTemplateSharedImageVersionSourceCreate: z.ZodType = z.object({
  "type": z.literal("SharedImageVersion"),
  "imageVersionId": z.string().nullish(),
});

const ImageTemplateSourceCreate: z.ZodType = z.union([
  ImageTemplatePlatformImageSourceCreate,
  ImageTemplateManagedImageSourceCreate,
  ImageTemplateSharedImageVersionSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ImageTemplateShellCustomizerCreate: z.ZodType = z.object({
  "type": z.literal("Shell"),
  "name": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "inline": z.array(z.string()).nullish(),
});

const ImageTemplateRestartCustomizerCreate: z.ZodType = z.object({
  "type": z.literal("WindowsRestart"),
  "name": z.string().nullish(),
  "restartCommand": z.string().nullish(),
  "restartCheckCommand": z.string().nullish(),
  "restartTimeout": z.string().nullish(),
});

const ImageTemplateWindowsUpdateCustomizerCreate: z.ZodType = z.object({
  "type": z.literal("WindowsUpdate"),
  "name": z.string().nullish(),
  "searchCriteria": z.string().nullish(),
  "filters": z.array(z.string()).nullish(),
  "updateLimit": z.number().int().nullish(),
});

const ImageTemplatePowerShellCustomizerCreate: z.ZodType = z.object({
  "type": z.literal("PowerShell"),
  "name": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "inline": z.array(z.string()).nullish(),
  "runElevated": z.boolean().nullish(),
  "runAsSystem": z.boolean().nullish(),
  "validExitCodes": z.array(z.number().int()).nullish(),
});

const ImageTemplateFileCustomizerCreate: z.ZodType = z.object({
  "type": z.literal("File"),
  "name": z.string().nullish(),
  "sourceUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "destination": z.string().nullish(),
});

const ImageTemplateCustomizerCreate: z.ZodType = z.union([
  ImageTemplateShellCustomizerCreate,
  ImageTemplateRestartCustomizerCreate,
  ImageTemplateWindowsUpdateCustomizerCreate,
  ImageTemplatePowerShellCustomizerCreate,
  ImageTemplateFileCustomizerCreate,
  z.object({
    "type": z.string().nullish(),
    "name": z.string().nullish(),
  }),
]);

const ImageTemplatePropertiesOptimizeVmBootCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const ImageTemplatePropertiesOptimizeWorkloadCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
});

const ImageTemplatePropertiesOptimizeCreate: z.ZodType = z.object({
  "vmBoot": ImageTemplatePropertiesOptimizeVmBootCreate.nullish(),
  "workload": ImageTemplatePropertiesOptimizeWorkloadCreate.nullish(),
});

const ImageTemplateShellValidatorCreate: z.ZodType = z.object({
  "type": z.literal("Shell"),
  "name": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "inline": z.array(z.string()).nullish(),
});

const ImageTemplatePowerShellValidatorCreate: z.ZodType = z.object({
  "type": z.literal("PowerShell"),
  "name": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "inline": z.array(z.string()).nullish(),
  "runElevated": z.boolean().nullish(),
  "runAsSystem": z.boolean().nullish(),
  "validExitCodes": z.array(z.number().int()).nullish(),
});

const ImageTemplateFileValidatorCreate: z.ZodType = z.object({
  "type": z.literal("File"),
  "name": z.string().nullish(),
  "sourceUri": z.string().nullish(),
  "sha256Checksum": z.string().nullish(),
  "destination": z.string().nullish(),
});

const ImageTemplateInVMValidatorCreate: z.ZodType = z.union([
  ImageTemplateShellValidatorCreate,
  ImageTemplatePowerShellValidatorCreate,
  ImageTemplateFileValidatorCreate,
  z.object({
    "type": z.string().nullish(),
    "name": z.string().nullish(),
  }),
]);

const ImageTemplatePropertiesValidateCreate: z.ZodType = z.object({
  "continueDistributeOnFailure": z.boolean().nullish(),
  "sourceValidationOnly": z.boolean().nullish(),
  "inVMValidations": z.array(ImageTemplateInVMValidatorCreate).nullish(),
});

const ImageTemplateManagedImageDistributorCreate: z.ZodType = z.object({
  "type": z.literal("ManagedImage"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "imageId": z.string().nullish(),
  "location": z.string().nullish(),
});

const TargetRegionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "replicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
});

const DistributeVersionerLatestCreate: z.ZodType = z.object({
  "scheme": z.literal("Latest"),
  "major": z.number().int().nullish(),
});

const DistributeVersionerSourceCreate: z.ZodType = z.object({
  "scheme": z.literal("Source"),
});

const DistributeVersionerCreate: z.ZodType = z.union([
  DistributeVersionerLatestCreate,
  DistributeVersionerSourceCreate,
  z.object({
    "scheme": z.string().nullish(),
  }),
]);

const ImageTemplateSharedImageDistributorCreate: z.ZodType = z.object({
  "type": z.literal("SharedImage"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "galleryImageId": z.string().nullish(),
  "replicationRegions": z.array(z.string()).nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "storageAccountType": z.string().nullish(),
  "targetRegions": z.array(TargetRegionCreate).nullish(),
  "versioning": DistributeVersionerCreate.nullish(),
  "replicationMode": z.string().nullish(),
});

const ImageTemplateVhdDistributorCreate: z.ZodType = z.object({
  "type": z.literal("VHD"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "uri": z.string().nullish(),
});

const ImageTemplateDistributorCreate: z.ZodType = z.union([
  ImageTemplateManagedImageDistributorCreate,
  ImageTemplateSharedImageDistributorCreate,
  ImageTemplateVhdDistributorCreate,
  z.object({
    "type": z.string().nullish(),
    "runOutputName": z.string().nullish(),
    "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

const ImageTemplatePropertiesErrorHandlingCreate: z.ZodType = z.object({
  "onCustomizerError": z.string().nullish(),
  "onValidationError": z.string().nullish(),
});

const VirtualNetworkConfigCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "containerInstanceSubnetId": z.string().nullish(),
  "proxyVmSize": z.string().nullish(),
});

const ImageTemplateVmProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "osDiskSizeGB": z.number().int().nullish(),
  "userAssignedIdentities": z.array(z.string()).nullish(),
  "vnetConfig": VirtualNetworkConfigCreate.nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "sizeGB": z.number().int().nullish(),
});

const ImageTemplateAutoRunCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const ImageTemplatePropertiesCreate: z.ZodType = z.object({
  "source": ImageTemplateSourceCreate.nullish(),
  "customize": z.array(ImageTemplateCustomizerCreate).nullish(),
  "optimize": ImageTemplatePropertiesOptimizeCreate.nullish(),
  "validate": ImageTemplatePropertiesValidateCreate.nullish(),
  "distribute": z.array(ImageTemplateDistributorCreate).nullish(),
  "errorHandling": ImageTemplatePropertiesErrorHandlingCreate.nullish(),
  "buildTimeoutInMinutes": z.number().int().nullish(),
  "vmProfile": ImageTemplateVmProfileCreate.nullish(),
  "additionalDataDisks": z.array(DataDiskCreate).nullish(),
  "stagingResourceGroup": z.string().nullish(),
  "autoRun": ImageTemplateAutoRunCreate.nullish(),
  "managedResourceTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ImageTemplateIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ImageTemplateIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const ImageTemplateManagedImageDistributorUpdate: z.ZodType = z.object({
  "type": z.literal("ManagedImage"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "imageId": z.string().nullish(),
  "location": z.string().nullish(),
});

const TargetRegionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "replicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
});

const DistributeVersionerLatestUpdate: z.ZodType = z.object({
  "scheme": z.literal("Latest"),
  "major": z.number().int().nullish(),
});

const DistributeVersionerSourceUpdate: z.ZodType = z.object({
  "scheme": z.literal("Source"),
});

const DistributeVersionerUpdate: z.ZodType = z.union([
  DistributeVersionerLatestUpdate,
  DistributeVersionerSourceUpdate,
  z.object({
    "scheme": z.string().nullish(),
  }),
]);

const ImageTemplateSharedImageDistributorUpdate: z.ZodType = z.object({
  "type": z.literal("SharedImage"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "galleryImageId": z.string().nullish(),
  "replicationRegions": z.array(z.string()).nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "storageAccountType": z.string().nullish(),
  "targetRegions": z.array(TargetRegionUpdate).nullish(),
  "versioning": DistributeVersionerUpdate.nullish(),
  "replicationMode": z.string().nullish(),
});

const ImageTemplateVhdDistributorUpdate: z.ZodType = z.object({
  "type": z.literal("VHD"),
  "runOutputName": z.string().nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  "uri": z.string().nullish(),
});

const ImageTemplateDistributorUpdate: z.ZodType = z.union([
  ImageTemplateManagedImageDistributorUpdate,
  ImageTemplateSharedImageDistributorUpdate,
  ImageTemplateVhdDistributorUpdate,
  z.object({
    "type": z.string().nullish(),
    "runOutputName": z.string().nullish(),
    "artifactTags": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

const VirtualNetworkConfigUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "containerInstanceSubnetId": z.string().nullish(),
  "proxyVmSize": z.string().nullish(),
});

const ImageTemplateVmProfileUpdate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "osDiskSizeGB": z.number().int().nullish(),
  "userAssignedIdentities": z.array(z.string()).nullish(),
  "vnetConfig": VirtualNetworkConfigUpdate.nullish(),
});

const ImageTemplateUpdateParametersPropertiesUpdate: z.ZodType = z.object({
  "distribute": z.array(ImageTemplateDistributorUpdate).nullish(),
  "vmProfile": ImageTemplateVmProfileUpdate.nullish(),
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

const ImageTemplateSource = z.looseObject({
  "type": z.string().describe(
    "Specifies the type of source image you want to start with.",
  ).nullish(),
});

const ImageTemplateCustomizer = z.looseObject({
  "type": z.string().describe(
    'The type of customization tool you want to use on the Image. For example, "Shell" can be shell customizer',
  ).nullish(),
  "name": z.string().describe(
    "Friendly Name to provide context on what this customization step does",
  ).nullish(),
});

const ImageTemplatePropertiesOptimizeVmBoot = z.looseObject({
  "state": z.string().describe(
    "Enabling this field will improve VM boot time by optimizing the final customized image output.",
  ).nullish(),
});

const ImageTemplatePropertiesOptimizeWorkload = z.looseObject({
  "state": z.string().describe(
    "Enabling this field will optimize vm images for specific workloads.",
  ).nullish(),
  "scriptUri": z.string().describe(
    "URI of the script to be run for workload optimization. It can be a github link, SAS URI for Azure Storage, etc",
  ).nullish(),
  "sha256Checksum": z.string().describe(
    "SHA256 checksum of the script provided in the scriptUri field",
  ).nullish(),
});

const ImageTemplatePropertiesOptimize = z.looseObject({
  "vmBoot": ImageTemplatePropertiesOptimizeVmBoot.describe(
    "Optimization is applied on the image for a faster VM boot.",
  ).nullish(),
  "workload": ImageTemplatePropertiesOptimizeWorkload.describe(
    "Optimization is applied on the image for specific workloads.",
  ).nullish(),
});

const ImageTemplateInVMValidator = z.looseObject({
  "type": z.string().describe(
    'The type of validation you want to use on the Image. For example, "Shell" can be shell validation',
  ).nullish(),
  "name": z.string().describe(
    "Friendly Name to provide context on what this validation step does",
  ).nullish(),
});

const ImageTemplatePropertiesValidate = z.looseObject({
  "continueDistributeOnFailure": z.boolean().describe(
    "If validation fails and this field is set to false, output image(s) will not be distributed. This is the default behavior. If validation fails and this field is set to true, output image(s) will still be distributed. Please use this option with caution as it may result in bad images being distributed for use. In either case (true or false), the end to end image run will be reported as having failed in case of a validation failure. [Note: This field has no effect if validation succeeds.]",
  ).nullish(),
  "sourceValidationOnly": z.boolean().describe(
    "If this field is set to true, the image specified in the 'source' section will directly be validated. No separate build will be run to generate and then validate a customized image.",
  ).nullish(),
  "inVMValidations": z.array(ImageTemplateInVMValidator).describe(
    "List of validations to be performed.",
  ).nullish(),
});

const ImageTemplateDistributor = z.looseObject({
  "type": z.string().describe("Type of distribution.").nullish(),
  "runOutputName": z.string().describe(
    "The name to be used for the associated RunOutput.",
  ).nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags that will be applied to the artifact once it has been created/updated by the distributor.",
  ).nullish(),
});

const ImageTemplatePropertiesErrorHandling = z.looseObject({
  "onCustomizerError": z.string().describe(
    "If there is a customizer error and this field is set to 'cleanup', the build VM and associated network resources will be cleaned up. This is the default behavior. If there is a customizer error and this field is set to 'abort', the build VM will be preserved.",
  ).nullish(),
  "onValidationError": z.string().describe(
    "If there is a validation error and this field is set to 'cleanup', the build VM and associated network resources will be cleaned up. This is the default behavior. If there is a validation error and this field is set to 'abort', the build VM will be preserved.",
  ).nullish(),
});

const ProvisioningError = z.looseObject({
  "provisioningErrorCode": z.string().describe(
    "Error code of the provisioning failure",
  ).nullish(),
  "message": z.string().describe(
    "Verbose error message about the provisioning failure",
  ).nullish(),
});

const ImageTemplateLastRunStatus = z.looseObject({
  "startTime": z.string().describe("Start time of the last run (UTC)")
    .nullish(),
  "endTime": z.string().describe("End time of the last run (UTC)").nullish(),
  "runState": z.string().describe("State of the last run").nullish(),
  "runSubState": z.string().describe("Sub-state of the last run").nullish(),
  "message": z.string().describe("Verbose information about the last run state")
    .nullish(),
});

const VirtualNetworkConfig = z.looseObject({
  "subnetId": z.string().describe(
    "Resource id of a pre-existing subnet on which the build VM and validation VM will be deployed",
  ).nullish(),
  "containerInstanceSubnetId": z.string().describe(
    "Resource id of a pre-existing subnet on which Azure Container Instance will be deployed for Isolated Builds. This field may be specified only if `subnetId` is also specified and must be on the same Virtual Network as the subnet specified in `subnetId`.",
  ).nullish(),
  "proxyVmSize": z.string().describe(
    "Size of the proxy virtual machine used to pass traffic to the build VM and validation VM. This must not be specified if `containerInstanceSubnetId` is specified because no proxy virtual machine is deployed in that case. Omit or specify empty string to use the default (Standard_A1_v2).",
  ).nullish(),
});

const ImageTemplateVmProfile = z.looseObject({
  "vmSize": z.string().describe(
    "Size of the virtual machine used to build, customize and capture images. Omit or specify empty string to use the default (Standard_D1_v2 for Gen1 images and Standard_D2ds_v4 for Gen2 images).",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "Size of the OS disk in GB. Omit or specify 0 to use Azure's default OS disk size.",
  ).nullish(),
  "userAssignedIdentities": z.array(z.string()).describe(
    "Optional array of resource IDs of user assigned managed identities to be configured on the build VM and validation VM. This may include the identity of the image template.",
  ).nullish(),
  "vnetConfig": VirtualNetworkConfig.describe(
    "Optional configuration of the virtual network to use to deploy the build VM and validation VM in. Omit if no specific virtual network needs to be used.",
  ).nullish(),
});

const DataDisk = z.looseObject({
  "sizeGB": z.number().int().describe("Size of the data disk in GB.").nullish(),
});

const ImageTemplateAutoRun = z.looseObject({
  "state": z.string().describe(
    "Enabling this field will trigger an automatic build on image template creation or update.",
  ).nullish(),
});

const ImageTemplateProperties = z.looseObject({
  "source": ImageTemplateSource.describe(
    "Specifies the properties used to describe the source image.",
  ).nullish(),
  "customize": z.array(ImageTemplateCustomizer).describe(
    "Specifies the properties used to describe the customization steps of the image, like Image source etc",
  ).nullish(),
  "optimize": ImageTemplatePropertiesOptimize.describe(
    "Specifies optimization to be performed on image.",
  ).nullish(),
  "validate": ImageTemplatePropertiesValidate.describe(
    "Configuration options and list of validations to be performed on the resulting image.",
  ).nullish(),
  "distribute": z.array(ImageTemplateDistributor).describe(
    "The distribution targets where the image output needs to go to.",
  ).nullish(),
  "errorHandling": ImageTemplatePropertiesErrorHandling.describe(
    "Error handling options upon a build failure",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
  "provisioningError": ProvisioningError.describe("Provisioning error, if any")
    .nullish(),
  "lastRunStatus": ImageTemplateLastRunStatus.describe(
    "State of 'run' that is currently executing or was last executed.",
  ).nullish(),
  "buildTimeoutInMinutes": z.number().int().describe(
    "Maximum duration to wait while building the image template (includes all customizations, optimization, validations, and distributions). Omit or specify 0 to use the default (4 hours).",
  ).nullish(),
  "vmProfile": ImageTemplateVmProfile.describe(
    "Describes how virtual machine is set up to build images",
  ).nullish(),
  "additionalDataDisks": z.array(DataDisk).describe(
    "Optional array of additional data disks to be added to the image.",
  ).nullish(),
  "stagingResourceGroup": z.string().describe(
    "The staging resource group id in the same subscription as the image template that will be used to build the image. If this field is empty, a resource group with a random name will be created. If the resource group specified in this field doesn't exist, it will be created with the same name. If the resource group specified exists, it must be empty and in the same region as the image template. The resource group created will be deleted during template deletion if this field is empty or the resource group specified doesn't exist, but if the resource group specified exists the resources created in the resource group will be deleted during template deletion and the resource group itself will remain.",
  ).nullish(),
  "exactStagingResourceGroup": z.string().describe(
    "The staging resource group id in the same subscription as the image template that will be used to build the image. This read-only field differs from 'stagingResourceGroup' only if the value specified in the 'stagingResourceGroup' field is empty.",
  ).nullish(),
  "autoRun": ImageTemplateAutoRun.describe(
    "Indicates whether or not to automatically run the image template build on template creation or update.",
  ).nullish(),
  "managedResourceTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags that will be applied to the resource group and/or resources created by the service.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ImageTemplateIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of identity used for the image template. The type 'None' will remove any identities from the image template.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const ImageTemplate = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the image Template").nullish(),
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
  "properties": ImageTemplateProperties.describe(
    "The properties of the image template",
  ).nullish(),
  "identity": ImageTemplateIdentity.describe(
    "The identity of the image template, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ImageTemplatePropertiesCreate.nullish(),
  "identity": ImageTemplateIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ImageTemplateIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ImageTemplateUpdateParametersPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "identity"];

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
    "Name of the image-template (path parameter imageTemplateName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "source": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("PlatformImage"),
        z.literal("ManagedImage"),
        z.literal("SharedImageVersion"),
      ]).describe("Specifies the type of source image you want to start with.")
        .nullish(),
      "publisher": z.string().describe(
        "Image Publisher in [Azure Gallery Images](https://docs.microsoft.com/en-us/rest/api/compute/virtualmachineimages).",
      ).nullish(),
      "offer": z.string().describe(
        "Image offer from the [Azure Gallery Images](https://docs.microsoft.com/en-us/rest/api/compute/virtualmachineimages).",
      ).nullish(),
      "sku": z.string().describe(
        "Image sku from the [Azure Gallery Images](https://docs.microsoft.com/en-us/rest/api/compute/virtualmachineimages).",
      ).nullish(),
      "version": z.string().describe(
        "Image version from the [Azure Gallery Images](https://docs.microsoft.com/en-us/rest/api/compute/virtualmachineimages). If 'latest' is specified here, the version is evaluated when the image build takes place, not when the template is submitted.",
      ).nullish(),
      "planInfo": PlatformImagePurchasePlanInput.describe(
        "Optional configuration of purchase plan for platform image.",
      ).nullish(),
      "imageId": z.string().describe(
        "ARM resource id of the managed image in customer subscription",
      ).nullish(),
      "imageVersionId": z.string().describe(
        "ARM resource id of the image version. When image version name is 'latest', the version is evaluated when the image build takes place.",
      ).nullish(),
    }).describe("Specifies the properties used to describe the source image.")
      .nullish(),
    "customize": z.array(ImageTemplateCustomizerInput).describe(
      "Specifies the properties used to describe the customization steps of the image, like Image source etc",
    ).nullish(),
    "optimize": ImageTemplatePropertiesOptimizeInput.describe(
      "Specifies optimization to be performed on image.",
    ).nullish(),
    "validate": ImageTemplatePropertiesValidateInput.describe(
      "Configuration options and list of validations to be performed on the resulting image.",
    ).nullish(),
    "distribute": z.array(ImageTemplateDistributorInput).describe(
      "The distribution targets where the image output needs to go to.",
    ).nullish(),
    "errorHandling": ImageTemplatePropertiesErrorHandlingInput.describe(
      "Error handling options upon a build failure",
    ).nullish(),
    "buildTimeoutInMinutes": z.number().int().describe(
      "Maximum duration to wait while building the image template (includes all customizations, optimization, validations, and distributions). Omit or specify 0 to use the default (4 hours).",
    ).nullish(),
    "vmProfile": ImageTemplateVmProfileInput.describe(
      "Describes how virtual machine is set up to build images",
    ).nullish(),
    "additionalDataDisks": z.array(DataDiskInput).describe(
      "Optional array of additional data disks to be added to the image.",
    ).nullish(),
    "stagingResourceGroup": z.string().describe(
      "The staging resource group id in the same subscription as the image template that will be used to build the image. If this field is empty, a resource group with a random name will be created. If the resource group specified in this field doesn't exist, it will be created with the same name. If the resource group specified exists, it must be empty and in the same region as the image template. The resource group created will be deleted during template deletion if this field is empty or the resource group specified doesn't exist, but if the resource group specified exists the resources created in the resource group will be deleted during template deletion and the resource group itself will remain.",
    ).nullish(),
    "autoRun": ImageTemplateAutoRunInput.describe(
      "Indicates whether or not to automatically run the image template build on template creation or update.",
    ).nullish(),
    "managedResourceTags": z.record(z.string(), z.string().nullable()).describe(
      "Tags that will be applied to the resource group and/or resources created by the service.",
    ).nullish(),
  }).describe("The properties of the image template").nullish(),
  "identity": ImageTemplateIdentityInput.describe(
    "The identity of the image template, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.VirtualMachineImages/imageTemplates. Registered at `@swamp/azure/virtualmachineimages/image-template`. */
export const model = {
  type: "@swamp/azure/virtualmachineimages/image-template",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.VirtualMachineImages/imageTemplates as last read from Azure",
      schema: ImageTemplate,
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
      description: "A image-template found by list, named from its ARM ID",
      schema: ImageTemplate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the image-template, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about a virtual machine image template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the image-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the tags for this Virtual Machine Image Template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a virtual machine image template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List image-template resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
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
    "run": {
      description: "Create artifacts from a existing image template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["run"], "run", args, true),
    },
    "cancel": {
      description:
        "Cancel the long running image build based on the image template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
