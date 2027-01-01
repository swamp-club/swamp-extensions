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

// Auto-generated extension model for @swamp/azure/azuresphere/catalog-product-device-group-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureSphere/catalogs/products/deviceGroups/deployments.
 *
 * A deployment resource belonging to a device group resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByDeviceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureSphere",
    "resourceType": "catalogs/products/deviceGroups/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "catalogName": "catalogName",
      "productName": "productName",
      "deviceGroupName": "deviceGroupName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ImagePropertiesInput = z.object({
  "image": z.string().describe(
    "Image as a UTF-8 encoded base 64 string on image create. This field contains the image URI on image reads. Set at create; cannot change.",
  ).nullish(),
  "imageId": z.string().describe("Image ID Set at create; cannot change.")
    .nullish(),
  "regionalDataBoundary": z.string().describe(
    "Regional data boundary for an image Known values: None, EU. Set at create; cannot change.",
  ).nullish(),
});

const ImageInput = z.object({
  "name": z.string().describe(
    "Image name. Use an image GUID for GA versions of the API.",
  ).nullish(),
  "properties": ImagePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const DeploymentPropertiesInput = z.object({
  "deploymentId": z.string().describe(
    "Deployment ID Set at create; cannot change.",
  ).nullish(),
  "deployedImages": z.array(ImageInput).describe(
    "Images deployed Set at create; cannot change.",
  ).nullish(),
});

const ImagePropertiesCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "imageId": z.string().nullish(),
  "regionalDataBoundary": z.string().nullish(),
});

const ImageCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ImagePropertiesCreate.nullish(),
});

const DeploymentPropertiesCreate: z.ZodType = z.object({
  "deploymentId": z.string().nullish(),
  "deployedImages": z.array(ImageCreate).nullish(),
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

const ImageProperties = z.looseObject({
  "image": z.string().describe(
    "Image as a UTF-8 encoded base 64 string on image create. This field contains the image URI on image reads.",
  ).nullish(),
  "imageId": z.string().describe("Image ID").nullish(),
  "imageName": z.string().describe("Image name").nullish(),
  "regionalDataBoundary": z.string().describe(
    "Regional data boundary for an image",
  ).nullish(),
  "uri": z.string().describe("Location the image").nullish(),
  "description": z.string().describe("The image description.").nullish(),
  "componentId": z.string().describe("The image component id.").nullish(),
  "imageType": z.string().describe("The image type.").nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Image = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Image name. Use an image GUID for GA versions of the API.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ImageProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const DeploymentProperties = z.looseObject({
  "deploymentId": z.string().describe("Deployment ID").nullish(),
  "deployedImages": z.array(Image).describe("Images deployed").nullish(),
  "deploymentDateUtc": z.string().describe("Deployment date UTC").nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Deployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Deployment name. Use .default for deployment creation and to get the current deployment for the associated device group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentPropertiesCreate.nullish(),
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
  "catalogName": z.string().describe("Path parameter catalogName.").optional(),
  "productName": z.string().describe("Path parameter productName.").optional(),
  "deviceGroupName": z.string().describe("Path parameter deviceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the catalog-product-device-group-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": DeploymentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureSphere/catalogs/products/deviceGroups/deployments. Registered at `@swamp/azure/azuresphere/catalog-product-device-group-deployment`. */
export const model = {
  type: "@swamp/azure/azuresphere/catalog-product-device-group-deployment",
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
        "Microsoft.AzureSphere/catalogs/products/deviceGroups/deployments as last read from Azure",
      schema: Deployment,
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
        "A catalog-product-device-group-deployment found by list, named from its ARM ID",
      schema: Deployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the catalog-product-device-group-deployment, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get a Deployment. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the catalog-product-device-group-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a Deployment. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List catalog-product-device-group-deployment resources; each is stored as an item named from its ARM ID. Operations: listByDeviceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByDeviceGroup"]).default(
          "listByDeviceGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filter the result list using the given expression",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of result items to skip.",
        ).optional(),
        "$maxpagesize": z.number().int().describe(
          "The maximum number of result items per page.",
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
