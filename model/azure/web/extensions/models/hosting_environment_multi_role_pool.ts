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

// Auto-generated extension model for @swamp/azure/web/hosting-environment-multi-role-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/hostingEnvironments/multiRolePools.
 *
 * Worker pool of an App Service Environment ARM resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "list:listMultiRolePools": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMultiRolePoolInstanceMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/instances/{instance}/metricdefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "instance": "instance",
    },
  },
  "listMultiRoleMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/metricdefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMultiRolePoolSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMultiRoleUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMultiRoleMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/metrics",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "timeGrain",
        "wire": "timeGrain",
      },
      {
        "arg": "details",
        "wire": "details",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMultiRolePoolInstanceMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default/instances/{instance}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "details",
        "wire": "details",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "instance": "instance",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "hostingEnvironments/multiRolePools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/multiRolePools/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "hostingEnvironmentName",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "sku.skuCapacity",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.minimum",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.maximum",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.elasticMaximum",
        "2020-12-01",
        null,
      ],
      [
        "sku.skuCapacity.default",
        "2016-09-01",
        null,
      ],
      [
        "sku.skuCapacity.scaleType",
        "2016-09-01",
        null,
      ],
      [
        "sku.locations",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].name",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].value",
        "2016-09-01",
        null,
      ],
      [
        "sku.capabilities[].reason",
        "2016-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkerPoolInput = z.object({
  "workerSizeId": z.number().int().describe(
    "Worker size ID for referencing this worker pool.",
  ).nullish(),
  "computeMode": z.enum(["Shared", "Dedicated", "Dynamic"]).describe(
    "Shared or dedicated app hosting.",
  ).nullish(),
  "workerSize": z.string().describe("VM size of the worker pool instances.")
    .nullish(),
  "workerCount": z.number().int().describe(
    "Number of instances in the worker pool.",
  ).nullish(),
});

const SkuCapacityInput = z.object({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const CapabilityInput = z.object({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescriptionInput = z.object({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacityInput.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(CapabilityInput).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const WorkerPoolCreate: z.ZodType = z.object({
  "workerSizeId": z.number().int().nullish(),
  "computeMode": z.string().nullish(),
  "workerSize": z.string().nullish(),
  "workerCount": z.number().int().nullish(),
});

const SkuCapacityCreate: z.ZodType = z.object({
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
  "elasticMaximum": z.number().int().nullish(),
  "default": z.number().int().nullish(),
  "scaleType": z.string().nullish(),
});

const CapabilityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "reason": z.string().nullish(),
});

const SkuDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "skuCapacity": SkuCapacityCreate.nullish(),
  "locations": z.array(z.string()).nullish(),
  "capabilities": z.array(CapabilityCreate).nullish(),
});

const WorkerPoolUpdate: z.ZodType = z.object({
  "workerSizeId": z.number().int().nullish(),
  "computeMode": z.string().nullish(),
  "workerSize": z.string().nullish(),
  "workerCount": z.number().int().nullish(),
});

const SkuCapacityUpdate: z.ZodType = z.object({
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
  "elasticMaximum": z.number().int().nullish(),
  "default": z.number().int().nullish(),
  "scaleType": z.string().nullish(),
});

const CapabilityUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "reason": z.string().nullish(),
});

const SkuDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "skuCapacity": SkuCapacityUpdate.nullish(),
  "locations": z.array(z.string()).nullish(),
  "capabilities": z.array(CapabilityUpdate).nullish(),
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

const WorkerPool = z.looseObject({
  "workerSizeId": z.number().int().describe(
    "Worker size ID for referencing this worker pool.",
  ).nullish(),
  "computeMode": z.string().describe("Shared or dedicated app hosting.")
    .nullish(),
  "workerSize": z.string().describe("VM size of the worker pool instances.")
    .nullish(),
  "workerCount": z.number().int().describe(
    "Number of instances in the worker pool.",
  ).nullish(),
  "instanceNames": z.array(z.string()).describe(
    "Names of all instances in the worker pool (read only).",
  ).nullish(),
});

const SkuCapacity = z.looseObject({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const Capability = z.looseObject({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescription = z.looseObject({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacity.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(Capability).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const WorkerPoolResource = z.looseObject({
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
  "properties": WorkerPool.describe("Core resource properties").nullish(),
  "sku": SkuDescription.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkerPoolCreate.nullish(),
  "sku": SkuDescriptionCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkerPoolUpdate.nullish(),
  "sku": SkuDescriptionUpdate.nullish(),
  "kind": z.string().nullish(),
});

const REQUIRED: string[] = [];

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
  "hostingEnvironmentName": z.string().describe("Path parameter name.")
    .optional(),
  "properties": WorkerPoolInput.describe("Core resource properties").nullish(),
  "sku": SkuDescriptionInput.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/hostingEnvironments/multiRolePools. Registered at `@swamp/azure/web/hosting-environment-multi-role-pool`. */
export const model = {
  type: "@swamp/azure/web/hosting-environment-multi-role-pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listMultiRoleMetrics",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listMultiRolePoolInstanceMetrics",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Web/hostingEnvironments/multiRolePools as last read from Azure",
      schema: WorkerPoolResource,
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
        "A hosting-environment-multi-role-pool found by list, named from its ARM ID",
      schema: WorkerPoolResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hosting-environment-multi-role-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Get properties of a multi-role pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hosting-environment-multi-role-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Description for Create or update a multi-role pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List hosting-environment-multi-role-pool resources; each is stored as an item named from its ARM ID. Operations: listMultiRolePools.",
      arguments: z.object({
        listOperation: z.enum(["listMultiRolePools"]).default(
          "listMultiRolePools",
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
    "listMultiRolePoolInstanceMetricDefinitions": {
      description:
        "Description for Get metric definitions for a specific instance of a multi-role pool of an App Service Environment.",
      arguments: z.object({
        "instance": z.string().describe("Path parameter instance."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRolePoolInstanceMetricDefinitions"],
          "listMultiRolePoolInstanceMetricDefinitions",
          args,
          false,
        ),
    },
    "listMultiRoleMetricDefinitions": {
      description:
        "Description for Get metric definitions for a multi-role pool of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRoleMetricDefinitions"],
          "listMultiRoleMetricDefinitions",
          args,
          false,
        ),
    },
    "listMultiRolePoolSkus": {
      description:
        "Description for Get available SKUs for scaling a multi-role pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRolePoolSkus"],
          "listMultiRolePoolSkus",
          args,
          false,
        ),
    },
    "listMultiRoleUsages": {
      description:
        "Description for Get usage metrics for a multi-role pool of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRoleUsages"],
          "listMultiRoleUsages",
          args,
          false,
        ),
    },
    "listMultiRoleMetrics": {
      description:
        "Get metrics for a multi-role pool of an App Service Environment.",
      arguments: z.object({
        "startTime": z.string().describe("Beginning time of the metrics query.")
          .optional(),
        "endTime": z.string().describe("End time of the metrics query.")
          .optional(),
        "timeGrain": z.string().describe(
          "Time granularity of the metrics query.",
        ).optional(),
        "details": z.boolean().describe(
          "Specify <code>true</code> to include instance details. The default is <code>false</code>.",
        ).optional(),
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRoleMetrics"],
          "listMultiRoleMetrics",
          args,
          false,
        ),
    },
    "listMultiRolePoolInstanceMetrics": {
      description:
        "Get metrics for a specific instance of a multi-role pool of an App Service Environment.",
      arguments: z.object({
        "instance": z.string().describe("Path parameter instance."),
        "details": z.boolean().describe(
          "Specify <code>true</code> to include instance details. The default is <code>false</code>.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMultiRolePoolInstanceMetrics"],
          "listMultiRolePoolInstanceMetrics",
          args,
          false,
        ),
    },
  },
};
