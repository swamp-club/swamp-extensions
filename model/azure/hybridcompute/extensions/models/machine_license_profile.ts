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

// Auto-generated extension model for @swamp/azure/hybridcompute/machine-license-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/machines/licenseProfiles.
 *
 * Describes a license profile in a hybrid machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles/{licenseProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles/{licenseProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles/{licenseProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles/{licenseProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "machines/licenseProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/licenseProfiles/{licenseProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "machineName": "machineName",
      "licenseProfileName": "licenseProfileName",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-07-15",
        null,
      ],
      [
        "tags",
        "2024-07-10",
        null,
      ],
      [
        "location",
        "2024-07-10",
        null,
      ],
      [
        "properties",
        "2024-07-10",
        null,
      ],
      [
        "properties.softwareAssurance",
        "2024-07-10",
        null,
      ],
      [
        "properties.softwareAssurance.softwareAssuranceCustomer",
        "2024-07-10",
        null,
      ],
      [
        "properties.esuProfile",
        "2024-07-10",
        null,
      ],
      [
        "properties.esuProfile.assignedLicense",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile.subscriptionStatus",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile.productType",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile.productFeatures",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile.productFeatures[].name",
        "2024-07-10",
        null,
      ],
      [
        "properties.productProfile.productFeatures[].subscriptionStatus",
        "2024-07-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LicenseProfilePropertiesSoftwareAssuranceInput: z.ZodType = z.object({
  "softwareAssuranceCustomer": z.boolean().describe(
    "Specifies if this machine is licensed as part of a Software Assurance agreement.",
  ).nullish(),
});

const LicenseProfileArmEsuPropertiesInput: z.ZodType = z.object({
  "assignedLicense": z.string().describe("The resource id of the license.")
    .nullish(),
});

const ProductFeatureInput: z.ZodType = z.object({
  "name": z.string().describe("Product feature name.").nullish(),
  "subscriptionStatus": z.string().describe(
    "Indicates the current status of the product features. Known values: Unknown, Enabling, Enabled, Disabled, Disabling, Failed.",
  ).nullish(),
});

const LicenseProfileArmProductProfilePropertiesInput: z.ZodType = z.object({
  "subscriptionStatus": z.string().describe(
    "Indicates the subscription status of the product. Known values: Unknown, Enabling, Enabled, Disabled, Disabling, Failed.",
  ).nullish(),
  "productType": z.string().describe(
    "Indicates the product type of the license. Known values: WindowsServer, WindowsIoTEnterprise.",
  ).nullish(),
  "productFeatures": z.array(ProductFeatureInput).describe(
    "The list of product features.",
  ).nullish(),
});

const LicenseProfilePropertiesInput: z.ZodType = z.object({
  "softwareAssurance": LicenseProfilePropertiesSoftwareAssuranceInput.nullish(),
  "esuProfile": LicenseProfileArmEsuPropertiesInput.describe(
    "Hybrid Compute ESU Profile properties",
  ).nullish(),
  "productProfile": LicenseProfileArmProductProfilePropertiesInput.describe(
    "Hybrid Compute Product Profile properties",
  ).nullish(),
});

const ProductFeatureUpdateInput: z.ZodType = z.object({
  "name": z.string().describe("Product feature name.").nullish(),
  "subscriptionStatus": z.string().describe(
    "Indicates the new status of the product feature. Known values: Enable, Disable.",
  ).nullish(),
});

const LicenseProfilePropertiesSoftwareAssuranceCreate: z.ZodType = z.object({
  "softwareAssuranceCustomer": z.boolean().nullish(),
});

const LicenseProfileArmEsuPropertiesCreate: z.ZodType = z.object({
  "assignedLicense": z.string().nullish(),
});

const ProductFeatureCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "subscriptionStatus": z.string().nullish(),
});

const LicenseProfileArmProductProfilePropertiesCreate: z.ZodType = z.object({
  "subscriptionStatus": z.string().nullish(),
  "productType": z.string().nullish(),
  "productFeatures": z.array(ProductFeatureCreate).nullish(),
});

const LicenseProfilePropertiesCreate: z.ZodType = z.object({
  "softwareAssurance": LicenseProfilePropertiesSoftwareAssuranceCreate
    .nullish(),
  "esuProfile": LicenseProfileArmEsuPropertiesCreate.nullish(),
  "productProfile": LicenseProfileArmProductProfilePropertiesCreate.nullish(),
});

const LicenseProfileUpdatePropertiesSoftwareAssuranceUpdate: z.ZodType = z
  .object({
    "softwareAssuranceCustomer": z.boolean().nullish(),
  });

const EsuProfileUpdatePropertiesUpdate: z.ZodType = z.object({
  "assignedLicense": z.string().nullish(),
});

const ProductFeatureUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "subscriptionStatus": z.string().nullish(),
});

const ProductProfileUpdatePropertiesUpdate: z.ZodType = z.object({
  "subscriptionStatus": z.string().nullish(),
  "productType": z.string().nullish(),
  "productFeatures": z.array(ProductFeatureUpdateUpdate).nullish(),
});

const LicenseProfileUpdatePropertiesUpdate: z.ZodType = z.object({
  "softwareAssurance": LicenseProfileUpdatePropertiesSoftwareAssuranceUpdate
    .nullish(),
  "esuProfile": EsuProfileUpdatePropertiesUpdate.nullish(),
  "productProfile": ProductProfileUpdatePropertiesUpdate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const LicenseProfilePropertiesSoftwareAssurance: z.ZodType = z.looseObject({
  "softwareAssuranceCustomer": z.boolean().describe(
    "Specifies if this machine is licensed as part of a Software Assurance agreement.",
  ).nullish(),
});

const EsuKey: z.ZodType = z.looseObject({
  "sku": z.string().describe("SKU number.").nullish(),
  "licenseStatus": z.number().int().describe(
    "The current status of the license profile key. Represented by the same integer value that is presented on the machine itself when querying the license key status.",
  ).nullish(),
});

const LicenseProfileArmEsuProperties: z.ZodType = z.looseObject({
  "assignedLicenseImmutableId": z.string().describe(
    "The guid id of the license.",
  ).nullish(),
  "esuKeys": z.array(EsuKey).describe("The list of ESU keys.").nullish(),
  "serverType": z.string().describe("The type of the Esu servers.").nullish(),
  "esuEligibility": z.string().describe(
    "Indicates the eligibility state of Esu.",
  ).nullish(),
  "esuKeyState": z.string().describe(
    "Indicates whether there is an ESU Key currently active for the machine.",
  ).nullish(),
  "assignedLicense": z.string().describe("The resource id of the license.")
    .nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ProductFeature: z.ZodType = z.looseObject({
  "name": z.string().describe("Product feature name.").nullish(),
  "subscriptionStatus": z.string().describe(
    "Indicates the current status of the product features.",
  ).nullish(),
  "enrollmentDate": z.string().describe(
    "The timestamp in UTC when the user enrolls the feature.",
  ).nullish(),
  "billingStartDate": z.string().describe(
    "The timestamp in UTC when the billing starts.",
  ).nullish(),
  "disenrollmentDate": z.string().describe(
    "The timestamp in UTC when the user disenrolled the feature.",
  ).nullish(),
  "billingEndDate": z.string().describe(
    "The timestamp in UTC when the billing ends.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "The errors that were encountered during the feature enrollment or disenrollment.",
  ).nullish(),
});

const LicenseProfileArmProductProfileProperties: z.ZodType = z.looseObject({
  "subscriptionStatus": z.string().describe(
    "Indicates the subscription status of the product.",
  ).nullish(),
  "productType": z.string().describe(
    "Indicates the product type of the license.",
  ).nullish(),
  "enrollmentDate": z.string().describe(
    "The timestamp in UTC when the user enrolls the feature.",
  ).nullish(),
  "billingStartDate": z.string().describe(
    "The timestamp in UTC when the billing starts.",
  ).nullish(),
  "disenrollmentDate": z.string().describe(
    "The timestamp in UTC when the user disenrolled the feature.",
  ).nullish(),
  "billingEndDate": z.string().describe(
    "The timestamp in UTC when the billing ends.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "The errors that were encountered during the feature enrollment or disenrollment.",
  ).nullish(),
  "productFeatures": z.array(ProductFeature).describe(
    "The list of product features.",
  ).nullish(),
});

const LicenseProfileProperties: z.ZodType = z.looseObject({
  "softwareAssurance": LicenseProfilePropertiesSoftwareAssurance.nullish(),
  "esuProfile": LicenseProfileArmEsuProperties.describe(
    "Hybrid Compute ESU Profile properties",
  ).nullish(),
  "productProfile": LicenseProfileArmProductProfileProperties.describe(
    "Hybrid Compute Product Profile properties",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
});

const LicenseProfile: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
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
  "properties": LicenseProfileProperties.describe(
    "Describe the properties of a license profile.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LicenseProfilePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LicenseProfileUpdatePropertiesUpdate.nullish(),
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
  "machineName": z.string().describe("Path parameter machineName.").optional(),
  "licenseProfileName": z.string().describe(
    "Path parameter licenseProfileName.",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "softwareAssurance": z.object({
      "softwareAssuranceCustomer": z.boolean().describe(
        "Specifies if this machine is licensed as part of a Software Assurance agreement.",
      ).nullish(),
    }).nullish(),
    "esuProfile": z.object({
      "assignedLicense": z.string().describe("The resource id of the license.")
        .nullish(),
    }).describe("Hybrid Compute ESU Profile properties").nullish(),
    "productProfile": z.object({
      "subscriptionStatus": z.string().describe(
        "Indicates the subscription status of the product. Known values: Unknown, Enabling, Enabled, Disabled, Disabling, Failed.",
      ).nullish(),
      "productType": z.string().describe(
        "Indicates the product type of the license. Known values: WindowsServer, WindowsIoTEnterprise.",
      ).nullish(),
      "productFeatures": z.union([
        z.array(ProductFeatureInput),
        z.array(ProductFeatureUpdateInput),
      ]).describe("The list of product features.").nullish(),
    }).describe("Hybrid Compute Product Profile properties").nullish(),
  }).describe("Describe the properties of a license profile.").nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/machines/licenseProfiles. Registered at `@swamp/azure/hybridcompute/machine-license-profile`. */
export const model = {
  type: "@swamp/azure/hybridcompute/machine-license-profile",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.HybridCompute/machines/licenseProfiles as last read from Azure",
      schema: LicenseProfile,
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
        "A machine-license-profile found by list, named from its ARM ID",
      schema: LicenseProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the machine-license-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about the view of a license profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the machine-license-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a license profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a license profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List machine-license-profile resources; each is stored as an item named from its ARM ID. Operations: list.",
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
