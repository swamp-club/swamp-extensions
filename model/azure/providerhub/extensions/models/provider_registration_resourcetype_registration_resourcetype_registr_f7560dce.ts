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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/skus.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/skus/{sku}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/skus/{sku}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/skus/{sku}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "list:listByResourceTypeRegistrationsNestedResourceTypeThird": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType":
      "providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/skus",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/skus/{sku}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
      "resourceType": "resourceType",
      "nestedResourceTypeFirst": "nestedResourceTypeFirst",
      "nestedResourceTypeSecond": "nestedResourceTypeSecond",
      "nestedResourceTypeThird": "nestedResourceTypeThird",
      "sku": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuCapabilityInput = z.object({
  "name": z.string().describe("The name."),
  "value": z.string().describe("The value."),
});

const SkuZoneDetailInput = z.object({
  "name": z.array(z.string()).describe("The name.").nullish(),
  "capabilities": z.array(SkuCapabilityInput).describe("The capabilities.")
    .nullish(),
});

const SkuLocationInfoInput = z.object({
  "location": z.string().describe("The location."),
  "zones": z.array(z.string()).describe("The zones.").nullish(),
  "zoneDetails": z.array(SkuZoneDetailInput).describe("The zone details.")
    .nullish(),
  "extendedLocations": z.array(z.string()).describe("The extended locations.")
    .nullish(),
  "type": z.string().describe(
    "The type. Known values: NotSpecified, CustomLocation, EdgeZone, ArcZone.",
  ).nullish(),
});

const SkuSettingCapacityInput = z.object({
  "minimum": z.number().int().describe("The minimum."),
  "maximum": z.number().int().describe("The maximum.").nullish(),
  "default": z.number().int().describe("The default.").nullish(),
  "scaleType": z.string().describe(
    "The scale type. Known values: None, Manual, Automatic.",
  ).nullish(),
});

const SkuCostInput = z.object({
  "meterId": z.string().describe("The meter id."),
  "quantity": z.number().int().describe("The quantity.").nullish(),
  "extendedUnit": z.string().describe("The extended unit.").nullish(),
});

const SkuSettingInput = z.object({
  "name": z.string().describe("The name."),
  "tier": z.string().describe("The tier.").nullish(),
  "size": z.string().describe("The size.").nullish(),
  "family": z.string().describe("The family.").nullish(),
  "kind": z.string().describe("The kind.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "locationInfo": z.array(SkuLocationInfoInput).describe("The location info.")
    .nullish(),
  "requiredQuotaIds": z.array(z.string()).describe("The required quota ids.")
    .nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "capacity": SkuSettingCapacityInput.describe("The capacity.").nullish(),
  "costs": z.array(SkuCostInput).describe("The costs.").nullish(),
  "capabilities": z.array(SkuCapabilityInput).describe("The capabilities.")
    .nullish(),
});

const SkuResourcePropertiesInput = z.object({
  "skuSettings": z.array(SkuSettingInput).describe("The sku settings."),
});

const SkuCapabilityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SkuZoneDetailCreate: z.ZodType = z.object({
  "name": z.array(z.string()).nullish(),
  "capabilities": z.array(SkuCapabilityCreate).nullish(),
});

const SkuLocationInfoCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
  "zoneDetails": z.array(SkuZoneDetailCreate).nullish(),
  "extendedLocations": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
});

const SkuSettingCapacityCreate: z.ZodType = z.object({
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
  "default": z.number().int().nullish(),
  "scaleType": z.string().nullish(),
});

const SkuCostCreate: z.ZodType = z.object({
  "meterId": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "extendedUnit": z.string().nullish(),
});

const SkuSettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "kind": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
  "locationInfo": z.array(SkuLocationInfoCreate).nullish(),
  "requiredQuotaIds": z.array(z.string()).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "capacity": SkuSettingCapacityCreate.nullish(),
  "costs": z.array(SkuCostCreate).nullish(),
  "capabilities": z.array(SkuCapabilityCreate).nullish(),
});

const SkuResourcePropertiesCreate: z.ZodType = z.object({
  "skuSettings": z.array(SkuSettingCreate).nullish(),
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

const SkuCapability = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.string().describe("The value.").nullish(),
});

const SkuZoneDetail = z.looseObject({
  "name": z.array(z.string()).describe("The name.").nullish(),
  "capabilities": z.array(SkuCapability).describe("The capabilities.")
    .nullish(),
});

const SkuLocationInfo = z.looseObject({
  "location": z.string().describe("The location.").nullish(),
  "zones": z.array(z.string()).describe("The zones.").nullish(),
  "zoneDetails": z.array(SkuZoneDetail).describe("The zone details.").nullish(),
  "extendedLocations": z.array(z.string()).describe("The extended locations.")
    .nullish(),
  "type": z.string().describe("The type.").nullish(),
});

const SkuSettingCapacity = z.looseObject({
  "minimum": z.number().int().describe("The minimum.").nullish(),
  "maximum": z.number().int().describe("The maximum.").nullish(),
  "default": z.number().int().describe("The default.").nullish(),
  "scaleType": z.string().describe("The scale type.").nullish(),
});

const SkuCost = z.looseObject({
  "meterId": z.string().describe("The meter id.").nullish(),
  "quantity": z.number().int().describe("The quantity.").nullish(),
  "extendedUnit": z.string().describe("The extended unit.").nullish(),
});

const SkuSetting = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "tier": z.string().describe("The tier.").nullish(),
  "size": z.string().describe("The size.").nullish(),
  "family": z.string().describe("The family.").nullish(),
  "kind": z.string().describe("The kind.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "locationInfo": z.array(SkuLocationInfo).describe("The location info.")
    .nullish(),
  "requiredQuotaIds": z.array(z.string()).describe("The required quota ids.")
    .nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "capacity": SkuSettingCapacity.describe("The capacity.").nullish(),
  "costs": z.array(SkuCost).describe("The costs.").nullish(),
  "capabilities": z.array(SkuCapability).describe("The capabilities.")
    .nullish(),
});

const SkuResourceProperties = z.looseObject({
  "skuSettings": z.array(SkuSetting).describe("The sku settings.").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const SkuResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The SKU.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SkuResourceProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SkuResourcePropertiesCreate.nullish(),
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
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "resourceType": z.string().describe("Path parameter resourceType.")
    .optional(),
  "nestedResourceTypeFirst": z.string().describe(
    "Path parameter nestedResourceTypeFirst.",
  ).optional(),
  "nestedResourceTypeSecond": z.string().describe(
    "Path parameter nestedResourceTypeSecond.",
  ).optional(),
  "nestedResourceTypeThird": z.string().describe(
    "Path parameter nestedResourceTypeThird.",
  ).optional(),
  "name": z.string().describe(
    "Name of the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku (path parameter sku).",
  ).optional(),
  "properties": SkuResourcePropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/skus. Registered at `@swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku`. */
export const model = {
  type:
    "@swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/skus as last read from Azure",
      schema: SkuResource,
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
        "A provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku found by list, named from its ARM ID",
      schema: SkuResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku, or converge it to the definition (PUT is idempotent).",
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
        "Gets the sku details for the given resource type and sku name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a resource type sku.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-sku resources; each is stored as an item named from its ARM ID. Operations: listByResourceTypeRegistrationsNestedResourceTypeThird.",
      arguments: z.object({
        listOperation: z.enum([
          "listByResourceTypeRegistrationsNestedResourceTypeThird",
        ]).default("listByResourceTypeRegistrationsNestedResourceTypeThird")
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
