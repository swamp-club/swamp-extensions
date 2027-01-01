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

// Auto-generated extension model for @swamp/azure/app/managed-environment-detector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/detectors.
 *
 * Diagnostics data for a resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/detectors/{detectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "list:listDetectors": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/detectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/detectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/detectors/{detectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "detectorName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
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

const DiagnosticSupportTopic = z.looseObject({
  "id": z.string().describe("Unique topic identifier").nullish(),
  "pesId": z.string().describe("PES identifier").nullish(),
});

const DiagnosticsDefinition = z.looseObject({
  "id": z.string().describe("Unique detector name").nullish(),
  "name": z.string().describe("Display Name of the detector").nullish(),
  "description": z.string().describe("Details of the diagnostics info")
    .nullish(),
  "author": z.string().describe("Authors' names of the detector").nullish(),
  "category": z.string().describe("Category of the detector").nullish(),
  "supportTopicList": z.array(DiagnosticSupportTopic).describe(
    "List of support topics",
  ).nullish(),
  "analysisTypes": z.array(z.string()).describe("List of analysis types")
    .nullish(),
  "type": z.string().describe("Authors' names of the detector").nullish(),
  "score": z.number().describe("Authors' names of the detector").nullish(),
});

const DiagnosticDataTableResponseColumn = z.looseObject({
  "columnName": z.string().describe("Column name").nullish(),
  "dataType": z.string().describe("Data type of the column").nullish(),
  "columnType": z.string().describe("Column type").nullish(),
});

const DiagnosticDataTableResponseObject = z.looseObject({
  "tableName": z.string().describe("Table name").nullish(),
  "columns": z.array(DiagnosticDataTableResponseColumn).describe(
    "Columns in the table",
  ).nullish(),
  "rows": z.array(z.unknown()).describe("Rows in the table").nullish(),
});

const DiagnosticRendering = z.looseObject({
  "type": z.number().int().describe("Rendering type").nullish(),
  "title": z.string().describe("Title of the table").nullish(),
  "description": z.string().describe("Description of the table").nullish(),
  "isVisible": z.boolean().describe("Flag if the table should be rendered")
    .nullish(),
});

const DiagnosticsDataApiResponse = z.looseObject({
  "table": DiagnosticDataTableResponseObject.describe("Table response")
    .nullish(),
  "renderingProperties": DiagnosticRendering.describe(
    "Details of the table response",
  ).nullish(),
});

const DiagnosticsStatus = z.looseObject({
  "message": z.string().describe("Diagnostic message").nullish(),
  "statusId": z.number().int().describe("Status").nullish(),
});

const DiagnosticDataProviderMetadataPropertyBagItem = z.looseObject({
  "name": z.string().describe("Property name").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const DiagnosticDataProviderMetadata = z.looseObject({
  "providerName": z.string().describe("Name of data provider").nullish(),
  "propertyBag": z.array(DiagnosticDataProviderMetadataPropertyBagItem)
    .describe("Collection of properties").nullish(),
});

const DiagnosticsProperties = z.looseObject({
  "metadata": DiagnosticsDefinition.describe(
    "Metadata of the diagnostics response.",
  ).nullish(),
  "dataset": z.array(DiagnosticsDataApiResponse).describe(
    "Set of data collections associated with the response.",
  ).nullish(),
  "status": DiagnosticsStatus.describe("Status of the diagnostics response.")
    .nullish(),
  "dataProviderMetadata": DiagnosticDataProviderMetadata.describe(
    "List of data providers' metadata.",
  ).nullish(),
});

const Diagnostics = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Diagnostics").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiagnosticsProperties.describe(
    "The resource-specific properties for this resource.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-detector (path parameter detectorName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/detectors. Registered at `@swamp/azure/app/managed-environment-detector`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-detector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, environmentName, name",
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
        "Microsoft.App/managedEnvironments/detectors as last read from Azure",
      schema: Diagnostics,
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
        "A managed-environment-detector found by list, named from its ARM ID",
      schema: Diagnostics,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the diagnostics data for a Managed Environment used to host container apps.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-detector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List managed-environment-detector resources; each is stored as an item named from its ARM ID. Operations: listDetectors.",
      arguments: z.object({
        listOperation: z.enum(["listDetectors"]).default("listDetectors")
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
