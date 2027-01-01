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

// Auto-generated extension model for @swamp/azure/dbformysql/location-capability-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforMySQL/locations/capabilitySets.
 *
 * Represents a location capability set.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/capabilitySets/{capabilitySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/capabilitySets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforMySQL",
    "resourceType": "locations/capabilitySets",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/capabilitySets/{capabilitySetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "locationName": "locationName",
      "capabilitySetName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const StorageEditionCapability = z.looseObject({
  "name": z.string().describe("storage edition name").nullish(),
  "minStorageSize": z.number().int().describe(
    "The minimal supported storage size.",
  ).nullish(),
  "maxStorageSize": z.number().int().describe(
    "The maximum supported storage size.",
  ).nullish(),
  "minBackupRetentionDays": z.number().int().describe(
    "Minimal backup retention days",
  ).nullish(),
  "maxBackupRetentionDays": z.number().int().describe(
    "Maximum backup retention days",
  ).nullish(),
  "minBackupIntervalHours": z.number().int().describe(
    "Minimal backup interval hours",
  ).nullish(),
  "maxBackupIntervalHours": z.number().int().describe(
    "Maximum backup interval hours",
  ).nullish(),
});

const SkuCapabilityV2 = z.looseObject({
  "name": z.string().describe("vCore name").nullish(),
  "vCores": z.number().int().describe("supported vCores").nullish(),
  "supportedIops": z.number().int().describe("supported IOPS").nullish(),
  "supportedMemoryPerVCoreMB": z.number().int().describe(
    "supported memory per vCore in MB",
  ).nullish(),
  "supportedZones": z.array(z.string()).describe("Supported zones").nullish(),
  "supportedHAMode": z.array(z.string()).describe(
    "Supported high availability mode",
  ).nullish(),
});

const ServerEditionCapabilityV2 = z.looseObject({
  "name": z.string().describe("Server edition name").nullish(),
  "defaultSku": z.string().describe("Default Sku name").nullish(),
  "defaultStorageSize": z.number().int().describe("Default storage size")
    .nullish(),
  "supportedStorageEditions": z.array(StorageEditionCapability).describe(
    "A list of supported storage editions",
  ).nullish(),
  "supportedSkus": z.array(SkuCapabilityV2).describe("A list of supported Skus")
    .nullish(),
});

const ServerVersionCapabilityV2 = z.looseObject({
  "name": z.string().describe("server version").nullish(),
});

const FeatureProperty = z.looseObject({
  "featureName": z.string().describe("feature name").nullish(),
  "featureValue": z.string().describe("feature value").nullish(),
});

const CapabilityPropertiesV2 = z.looseObject({
  "supportedGeoBackupRegions": z.array(z.string()).describe(
    "supported geo backup regions",
  ).nullish(),
  "supportedFlexibleServerEditions": z.array(ServerEditionCapabilityV2)
    .describe("A list of supported flexible server editions.").nullish(),
  "supportedServerVersions": z.array(ServerVersionCapabilityV2).describe(
    "A list of supported server versions.",
  ).nullish(),
  "supportedFeatures": z.array(FeatureProperty).describe(
    "A list of supported features.",
  ).nullish(),
});

const Capability = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of capability set").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CapabilityPropertiesV2.describe(
    "The properties of a location capability set.",
  ).nullish(),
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
  "locationName": z.string().describe("Path parameter locationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the location-capability-set (path parameter capabilitySetName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DBforMySQL/locations/capabilitySets. Registered at `@swamp/azure/dbformysql/location-capability-set`. */
export const model = {
  type: "@swamp/azure/dbformysql/location-capability-set",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, locationName, name",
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
        "Microsoft.DBforMySQL/locations/capabilitySets as last read from Azure",
      schema: Capability,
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
        "A location-capability-set found by list, named from its ARM ID",
      schema: Capability,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get capabilities at specified location in a given subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-capability-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-capability-set resources; each is stored as an item named from its ARM ID. Operations: list.",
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
