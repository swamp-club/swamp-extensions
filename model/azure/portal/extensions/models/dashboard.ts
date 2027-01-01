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

// Auto-generated extension model for @swamp/azure/portal/dashboard
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Portal/dashboards.
 *
 * The shared dashboard resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards/{dashboardName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards/{dashboardName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards/{dashboardName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards/{dashboardName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Portal/dashboards",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Portal",
    "resourceType": "dashboards",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Portal/dashboards/{dashboardName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dashboardName": "name",
    },
    "knownApiVersions": [
      "2025-04-01-preview",
      "2022-12-01-preview",
      "2020-09-01-preview",
      "2019-01-01-preview",
      "2018-10-01-preview",
      "2015-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].order",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position.x",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position.y",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position.rowSpan",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position.colSpan",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].position.metadata",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].metadata",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].parts[].metadata.type",
        "2020-09-01-preview",
        null,
      ],
      [
        "properties.lenses[].metadata",
        "2020-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DashboardPartsPositionInput = z.object({
  "x": z.number().int().describe("The dashboard's part x coordinate."),
  "y": z.number().int().describe("The dashboard's part y coordinate."),
  "rowSpan": z.number().int().describe("The dashboard's part row span."),
  "colSpan": z.number().int().describe("The dashboard's part column span."),
  "metadata": z.unknown().describe("The dashboard part's metadata.").nullish(),
});

const DashboardPartMetadataInput = z.looseObject({
  "type": z.string().describe(
    "Known values: Extension/HubsExtension/PartType/MarkdownPart.",
  ),
});

const DashboardPartsInput = z.object({
  "position": DashboardPartsPositionInput.describe(
    "The dashboard's part position.",
  ),
  "metadata": DashboardPartMetadataInput.describe(
    "The dashboard part's metadata.",
  ).nullish(),
});

const DashboardLensInput = z.object({
  "order": z.number().int().describe("The lens order."),
  "parts": z.array(DashboardPartsInput).describe("The dashboard parts."),
  "metadata": z.unknown().describe("The dashboard len's metadata.").nullish(),
});

const DashboardPartsPositionCreate: z.ZodType = z.object({
  "x": z.number().int().nullish(),
  "y": z.number().int().nullish(),
  "rowSpan": z.number().int().nullish(),
  "colSpan": z.number().int().nullish(),
  "metadata": z.unknown().nullish(),
});

const MarkdownPartMetadataSettingsContentSettingsCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "title": z.string().nullish(),
  "subtitle": z.string().nullish(),
  "markdownSource": z.number().int().nullish(),
  "markdownUri": z.string().nullish(),
});

const MarkdownPartMetadataSettingsContentCreate: z.ZodType = z.object({
  "settings": MarkdownPartMetadataSettingsContentSettingsCreate.nullish(),
  "content": z.string().nullish(),
  "title": z.string().nullish(),
  "subtitle": z.string().nullish(),
  "markdownSource": z.number().int().nullish(),
  "markdownUri": z.string().nullish(),
});

const MarkdownPartMetadataSettingsCreate: z.ZodType = z.object({
  "content": MarkdownPartMetadataSettingsContentCreate.nullish(),
});

const MarkdownPartMetadataCreate: z.ZodType = z.object({
  "type": z.literal("Extension/HubsExtension/PartType/MarkdownPart"),
  "inputs": z.array(z.unknown()).nullish(),
  "settings": MarkdownPartMetadataSettingsCreate.nullish(),
});

const DashboardPartMetadataCreate: z.ZodType = z.union([
  MarkdownPartMetadataCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const DashboardPartsCreate: z.ZodType = z.object({
  "position": DashboardPartsPositionCreate.nullish(),
  "metadata": DashboardPartMetadataCreate.nullish(),
});

const DashboardLensCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "parts": z.array(DashboardPartsCreate).nullish(),
  "metadata": z.unknown().nullish(),
});

const DashboardPropertiesWithProvisioningStateCreate: z.ZodType = z.object({
  "lenses": z.array(DashboardLensCreate).nullish(),
  "metadata": z.unknown().nullish(),
});

const DashboardPartsPositionUpdate: z.ZodType = z.object({
  "x": z.number().int().nullish(),
  "y": z.number().int().nullish(),
  "rowSpan": z.number().int().nullish(),
  "colSpan": z.number().int().nullish(),
  "metadata": z.unknown().nullish(),
});

const MarkdownPartMetadataSettingsContentSettingsUpdate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "title": z.string().nullish(),
  "subtitle": z.string().nullish(),
  "markdownSource": z.number().int().nullish(),
  "markdownUri": z.string().nullish(),
});

const MarkdownPartMetadataSettingsContentUpdate: z.ZodType = z.object({
  "settings": MarkdownPartMetadataSettingsContentSettingsUpdate.nullish(),
  "content": z.string().nullish(),
  "title": z.string().nullish(),
  "subtitle": z.string().nullish(),
  "markdownSource": z.number().int().nullish(),
  "markdownUri": z.string().nullish(),
});

const MarkdownPartMetadataSettingsUpdate: z.ZodType = z.object({
  "content": MarkdownPartMetadataSettingsContentUpdate.nullish(),
});

const MarkdownPartMetadataUpdate: z.ZodType = z.object({
  "type": z.literal("Extension/HubsExtension/PartType/MarkdownPart"),
  "inputs": z.array(z.unknown()).nullish(),
  "settings": MarkdownPartMetadataSettingsUpdate.nullish(),
});

const DashboardPartMetadataUpdate: z.ZodType = z.union([
  MarkdownPartMetadataUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const DashboardPartsUpdate: z.ZodType = z.object({
  "position": DashboardPartsPositionUpdate.nullish(),
  "metadata": DashboardPartMetadataUpdate.nullish(),
});

const DashboardLensUpdate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "parts": z.array(DashboardPartsUpdate).nullish(),
  "metadata": z.unknown().nullish(),
});

const DashboardPropertiesUpdate: z.ZodType = z.object({
  "lenses": z.array(DashboardLensUpdate).nullish(),
  "metadata": z.unknown().nullish(),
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

const DashboardPartsPosition = z.looseObject({
  "x": z.number().int().describe("The dashboard's part x coordinate.")
    .nullish(),
  "y": z.number().int().describe("The dashboard's part y coordinate.")
    .nullish(),
  "rowSpan": z.number().int().describe("The dashboard's part row span.")
    .nullish(),
  "colSpan": z.number().int().describe("The dashboard's part column span.")
    .nullish(),
  "metadata": z.unknown().describe("The dashboard part's metadata.").nullish(),
});

const DashboardPartMetadata = z.looseObject({
  "type": z.string().nullish(),
});

const DashboardParts = z.looseObject({
  "position": DashboardPartsPosition.describe("The dashboard's part position.")
    .nullish(),
  "metadata": DashboardPartMetadata.describe("The dashboard part's metadata.")
    .nullish(),
});

const DashboardLens = z.looseObject({
  "order": z.number().int().describe("The lens order.").nullish(),
  "parts": z.array(DashboardParts).describe("The dashboard parts.").nullish(),
  "metadata": z.unknown().describe("The dashboard len's metadata.").nullish(),
});

const DashboardPropertiesWithProvisioningState = z.looseObject({
  "lenses": z.array(DashboardLens).describe("The dashboard lenses.").nullish(),
  "metadata": z.unknown().describe("The dashboard metadata.").nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Dashboard = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the dashboard.").nullish(),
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
  "properties": DashboardPropertiesWithProvisioningState.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DashboardPropertiesWithProvisioningStateCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DashboardPropertiesUpdate.nullish(),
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
    "Name of the dashboard (path parameter dashboardName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "lenses": z.array(DashboardLensInput).describe("The dashboard lenses.")
      .nullish(),
    "metadata": z.unknown().describe("The dashboard metadata.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Portal/dashboards. Registered at `@swamp/azure/portal/dashboard`. */
export const model = {
  type: "@swamp/azure/portal/dashboard",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
      description: "Microsoft.Portal/dashboards as last read from Azure",
      schema: Dashboard,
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
      description: "A dashboard found by list, named from its ARM ID",
      schema: Dashboard,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dashboard, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the Dashboard.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dashboard is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing Dashboard.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Dashboard.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dashboard resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
