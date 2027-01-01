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

// Auto-generated extension model for @swamp/azure/web/hosting-environment-detector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/hostingEnvironments/detectors.
 *
 * Class representing Response from Detector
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/detectors/{detectorName}",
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
    ],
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
      "2016-03-01",
    ],
  },
  "list:listHostingEnvironmentDetectorResponses": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/detectors",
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
      "2016-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "hostingEnvironments/detectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/detectors/{detectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "hostingEnvironmentName",
      "detectorName": "name",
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
      "2016-03-01",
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

const SupportTopic = z.looseObject({
  "id": z.string().describe("Support Topic Id").nullish(),
  "pesId": z.string().describe("Unique resource Id").nullish(),
});

const DetectorInfo = z.looseObject({
  "id": z.string().describe("Id of detector").nullish(),
  "name": z.string().describe("Name of detector").nullish(),
  "description": z.string().describe(
    "Short description of the detector and its purpose.",
  ).nullish(),
  "author": z.string().describe("Author of the detector.").nullish(),
  "category": z.string().describe(
    "Problem category. This serves for organizing group for detectors.",
  ).nullish(),
  "supportTopicList": z.array(SupportTopic).describe(
    "List of Support Topics for which this detector is enabled.",
  ).nullish(),
  "analysisType": z.array(z.string()).describe(
    "Analysis Types for which this detector should apply to.",
  ).nullish(),
  "type": z.string().describe(
    "Whether this detector is an Analysis Detector or not.",
  ).nullish(),
  "score": z.number().describe(
    "Defines score of a detector to power ML based matching.",
  ).nullish(),
});

const DataTableResponseColumn = z.looseObject({
  "columnName": z.string().describe("Name of the column").nullish(),
  "dataType": z.string().describe(
    "Data type which looks like 'String' or 'Int32'.",
  ).nullish(),
  "columnType": z.string().describe("Column Type").nullish(),
});

const DataTableResponseObject = z.looseObject({
  "tableName": z.string().describe("Name of the table").nullish(),
  "columns": z.array(DataTableResponseColumn).describe(
    "List of columns with data types",
  ).nullish(),
  "rows": z.array(z.array(z.string())).describe("Raw row values").nullish(),
});

const Rendering = z.looseObject({
  "type": z.string().describe("Rendering Type").nullish(),
  "title": z.string().describe("Title of data").nullish(),
  "description": z.string().describe(
    "Description of the data that will help it be interpreted",
  ).nullish(),
});

const DiagnosticData = z.looseObject({
  "table": DataTableResponseObject.describe("Data in table form").nullish(),
  "renderingProperties": Rendering.describe(
    "Properties that describe how the table should be rendered",
  ).nullish(),
});

const Status = z.looseObject({
  "message": z.string().describe("Descriptive message.").nullish(),
  "statusId": z.string().describe(
    "Level of the most severe insight generated by the detector.",
  ).nullish(),
});

const KeyValuePairStringObject = z.looseObject({
  "key": z.string().nullish(),
  "value": z.unknown().describe("Any object").nullish(),
});

const DataProviderMetadata = z.looseObject({
  "providerName": z.string().nullish(),
  "propertyBag": z.array(KeyValuePairStringObject).describe(
    "Settings for the data provider",
  ).nullish(),
});

const SampleUtterance = z.looseObject({
  "text": z.string().describe("Text attribute of sample utterance.").nullish(),
  "links": z.array(z.string()).describe("Links attribute of sample utterance.")
    .nullish(),
  "qid": z.string().describe(
    "Question id of sample utterance (for stackoverflow questions titles).",
  ).nullish(),
});

const QueryUtterancesResult = z.looseObject({
  "sampleUtterance": SampleUtterance.describe("A sample utterance.").nullish(),
  "score": z.number().describe("Score of a sample utterance.").nullish(),
});

const QueryUtterancesResults = z.looseObject({
  "query": z.string().describe("Search Query.").nullish(),
  "results": z.array(QueryUtterancesResult).describe(
    "Array of utterance results for search query.",
  ).nullish(),
});

const DetectorResponseProperties = z.looseObject({
  "metadata": DetectorInfo.describe("metadata for the detector").nullish(),
  "dataset": z.array(DiagnosticData).describe("Data Set").nullish(),
  "status": Status.describe("Indicates status of the most severe insight.")
    .nullish(),
  "dataProvidersMetadata": z.array(DataProviderMetadata).describe(
    "Additional configuration for different data providers to be used by the UI",
  ).nullish(),
  "suggestedUtterances": QueryUtterancesResults.describe(
    "Suggested utterances where the detector can be applicable.",
  ).nullish(),
});

const DetectorResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Detector Resource Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DetectorResponseProperties.describe(
    "DetectorResponse resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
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
  "hostingEnvironmentName": z.string().describe("Path parameter name.")
    .optional(),
  "name": z.string().describe(
    "Name of the hosting-environment-detector (path parameter detectorName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/hostingEnvironments/detectors. Registered at `@swamp/azure/web/hosting-environment-detector`. */
export const model = {
  type: "@swamp/azure/web/hosting-environment-detector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, hostingEnvironmentName, name",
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
        "Microsoft.Web/hostingEnvironments/detectors as last read from Azure",
      schema: DetectorResponse,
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
        "A hosting-environment-detector found by list, named from its ARM ID",
      schema: DetectorResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Description for Get Hosting Environment Detector Response",
      arguments: z.object({
        "startTime": z.string().describe("Start Time").optional(),
        "endTime": z.string().describe("End Time").optional(),
        "timeGrain": z.string().describe("Time Grain").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hosting-environment-detector is gone.",
      arguments: z.object({
        "startTime": z.string().describe("Start Time").optional(),
        "endTime": z.string().describe("End Time").optional(),
        "timeGrain": z.string().describe("Time Grain").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List hosting-environment-detector resources; each is stored as an item named from its ARM ID. Operations: listHostingEnvironmentDetectorResponses.",
      arguments: z.object({
        listOperation: z.enum(["listHostingEnvironmentDetectorResponses"])
          .default("listHostingEnvironmentDetectorResponses")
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
