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

// Auto-generated extension model for @swamp/azure/compute/location-publisher-artifacttype-type-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/publishers/artifacttypes/types/versions.
 *
 * Describes a Virtual Machine Extension Image.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmextension/types/{type}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:listVersions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmextension/types/{type}/versions",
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
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers/artifacttypes/types/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmextension/types/{type}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publisherName": "publisherName",
      "type": "type",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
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

const ExtensionFeatureTag = z.looseObject({
  "key": z.string().describe("The key of the feature tag.").nullish(),
  "value": z.string().describe("The value of the feature tag.").nullish(),
});

const ExtensionFeatureMetadata = z.looseObject({
  "extensionFeatureTags": z.array(ExtensionFeatureTag).describe(
    "List of additional metadata properties (e.g., compliance flags, supported features).",
  ).nullish(),
});

const VirtualMachineExtensionImageProperties = z.looseObject({
  "operatingSystem": z.string().describe(
    "The operating system this extension supports.",
  ).nullish(),
  "computeRole": z.string().describe(
    "The type of role (IaaS or PaaS) this extension supports.",
  ).nullish(),
  "handlerSchema": z.string().describe(
    "The schema defined by publisher, where extension consumers should provide settings in a matching schema.",
  ).nullish(),
  "vmScaleSetEnabled": z.boolean().describe(
    "Whether the extension can be used on xRP VMScaleSets. By default existing extensions are usable on scalesets, but there might be cases where a publisher wants to explicitly indicate the extension is only enabled for CRP VMs but not VMSS.",
  ).nullish(),
  "supportsMultipleExtensions": z.boolean().describe(
    "Whether the handler can support multiple extensions.",
  ).nullish(),
  "releaseNotes": z.string().describe(
    "Summary of changes or updates in this extension version.",
  ).nullish(),
  "releaseCategory": z.string().describe(
    "Categorizes the type of change introduced (e.g., BugFix, SecurityFix, CompatibilityUpdate, NewFeature, Other).",
  ).nullish(),
  "urgencyLevel": z.string().describe(
    "Indicates the urgency level for applying this extension update.",
  ).nullish(),
  "runProfile": z.string().describe(
    "Specifies when and how the extension should be executed.",
  ).nullish(),
  "extensionFeatureMetadata": ExtensionFeatureMetadata.describe(
    "Additional metadata about extension features, including compliance and capability tags.",
  ).nullish(),
});

const VirtualMachineExtensionImage = z.looseObject({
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
  "properties": VirtualMachineExtensionImageProperties.describe(
    "Describes the properties of a Virtual Machine Extension Image.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "publisherName": z.string().describe("Path parameter publisherName.")
    .optional(),
  "type": z.string().describe("Path parameter type.").optional(),
  "name": z.string().describe(
    "Name of the location-publisher-artifacttype-type-version (path parameter version).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/publishers/artifacttypes/types/versions. Registered at `@swamp/azure/compute/location-publisher-artifacttype-type-version`. */
export const model = {
  type: "@swamp/azure/compute/location-publisher-artifacttype-type-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, publisherName, type, name",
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
        "Microsoft.Compute/locations/publishers/artifacttypes/types/versions as last read from Azure",
      schema: VirtualMachineExtensionImage,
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
        "A location-publisher-artifacttype-type-version found by list, named from its ARM ID",
      schema: VirtualMachineExtensionImage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a virtual machine extension image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-publisher-artifacttype-type-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-publisher-artifacttype-type-version resources; each is stored as an item named from its ARM ID. Operations: listVersions.",
      arguments: z.object({
        listOperation: z.enum(["listVersions"]).default("listVersions")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$orderby": z.string().optional(),
        "$expand": z.string().describe(
          "Expand the response to include additional read-only metadata. Allowed values: `properties` — returns extended metadata (`releaseCategory`, `urgencyLevel`, `runProfile`). Known values: properties.",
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
