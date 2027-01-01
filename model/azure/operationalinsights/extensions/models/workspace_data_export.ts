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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-data-export
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/dataExports.
 *
 * The top level data export resource container.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataExports/{dataExportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataExports/{dataExportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataExports/{dataExportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataExports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/dataExports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataExports/{dataExportName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "dataExportName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties",
        "2020-08-01",
        null,
      ],
      [
        "properties.dataExportId",
        "2020-08-01",
        null,
      ],
      [
        "properties.tableNames",
        "2020-08-01",
        null,
      ],
      [
        "properties.destination",
        "2020-08-01",
        null,
      ],
      [
        "properties.destination.resourceId",
        "2020-08-01",
        null,
      ],
      [
        "properties.destination.metaData",
        "2020-08-01",
        null,
      ],
      [
        "properties.destination.metaData.eventHubName",
        "2020-08-01",
        null,
      ],
      [
        "properties.enable",
        "2020-08-01",
        null,
      ],
      [
        "properties.createdDate",
        "2020-08-01",
        null,
      ],
      [
        "properties.lastModifiedDate",
        "2020-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DestinationMetaDataInput = z.object({
  "eventHubName": z.string().describe(
    "Optional. Allows to define an Event Hub name. Not applicable when destination is Storage Account.",
  ).nullish(),
});

const DestinationInput = z.object({
  "resourceId": z.string().describe(
    "The destination resource ID. This can be copied from the Properties entry of the destination resource in Azure.",
  ),
  "metaData": DestinationMetaDataInput.describe("destination meta data.")
    .nullish(),
});

const DataExportPropertiesInput = z.object({
  "dataExportId": z.string().describe("The data export rule ID.").nullish(),
  "tableNames": z.array(z.string()).describe(
    "An array of tables to export, for example: [“Heartbeat, SecurityEvent”].",
  ),
  "destination": DestinationInput.describe("destination properties.").nullish(),
  "enable": z.boolean().describe("Active when enabled.").nullish(),
  "createdDate": z.string().describe(
    "The latest data export rule modification time.",
  ).nullish(),
  "lastModifiedDate": z.string().describe(
    "Date and time when the export was last modified.",
  ).nullish(),
});

const DestinationMetaDataCreate: z.ZodType = z.object({
  "eventHubName": z.string().nullish(),
});

const DestinationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "metaData": DestinationMetaDataCreate.nullish(),
});

const DataExportPropertiesCreate: z.ZodType = z.object({
  "dataExportId": z.string().nullish(),
  "tableNames": z.array(z.string()).nullish(),
  "destination": DestinationCreate.nullish(),
  "enable": z.boolean().nullish(),
  "createdDate": z.string().nullish(),
  "lastModifiedDate": z.string().nullish(),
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

const DestinationMetaData = z.looseObject({
  "eventHubName": z.string().describe(
    "Optional. Allows to define an Event Hub name. Not applicable when destination is Storage Account.",
  ).nullish(),
});

const Destination = z.looseObject({
  "resourceId": z.string().describe(
    "The destination resource ID. This can be copied from the Properties entry of the destination resource in Azure.",
  ).nullish(),
  "type": z.string().describe("The type of the destination resource").nullish(),
  "metaData": DestinationMetaData.describe("destination meta data.").nullish(),
});

const DataExportProperties = z.looseObject({
  "dataExportId": z.string().describe("The data export rule ID.").nullish(),
  "tableNames": z.array(z.string()).describe(
    "An array of tables to export, for example: [“Heartbeat, SecurityEvent”].",
  ).nullish(),
  "destination": Destination.describe("destination properties.").nullish(),
  "enable": z.boolean().describe("Active when enabled.").nullish(),
  "createdDate": z.string().describe(
    "The latest data export rule modification time.",
  ).nullish(),
  "lastModifiedDate": z.string().describe(
    "Date and time when the export was last modified.",
  ).nullish(),
});

const DataExport = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The data export rule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataExportProperties.describe("data export properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataExportPropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-data-export (path parameter dataExportName).",
  ).optional(),
  "properties": DataExportPropertiesInput.describe("data export properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/dataExports. Registered at `@swamp/azure/operationalinsights/workspace-data-export`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-data-export",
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
        "Microsoft.OperationalInsights/workspaces/dataExports as last read from Azure",
      schema: DataExport,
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
        "A workspace-data-export found by list, named from its ARM ID",
      schema: DataExport,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-data-export, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a data export instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-data-export is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified data export in a given workspace..",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-data-export resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
