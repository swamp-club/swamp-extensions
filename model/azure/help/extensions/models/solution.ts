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

// Auto-generated extension model for @swamp/azure/help/solution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Help/solutions.
 *
 * Solution response.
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
      "/{scope}/providers/Microsoft.Help/solutions/{solutionResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Help/solutions/{solutionResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Help/solutions/{solutionResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "warmUp": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Help/solutions/{solutionResourceName}/warmup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Help",
    "resourceType": "solutions",
    "instancePath":
      "/{scope}/providers/Microsoft.Help/solutions/{solutionResourceName}",
    "pathParams": {
      "scope": "scope",
      "solutionResourceName": "name",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TriggerCriterionInput = z.object({
  "name": z.string().describe(
    "Trigger criterion name. Known values: SolutionId, ProblemClassificationId, ReplacementKey.",
  ).nullish(),
  "value": z.string().describe("Trigger criterion value.").nullish(),
});

const SolutionResourcePropertiesInput = z.object({
  "triggerCriteria": z.array(TriggerCriterionInput).describe(
    "Solution request trigger criteria",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Client input parameters to run Solution",
  ).nullish(),
});

const TriggerCriterionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SolutionResourcePropertiesCreate: z.ZodType = z.object({
  "triggerCriteria": z.array(TriggerCriterionCreate).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const TriggerCriterionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SolutionResourcePropertiesUpdate: z.ZodType = z.object({
  "triggerCriteria": z.array(TriggerCriterionUpdate).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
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

const TriggerCriterion = z.looseObject({
  "name": z.string().describe("Trigger criterion name.").nullish(),
  "value": z.string().describe("Trigger criterion value.").nullish(),
});

const SearchResult = z.looseObject({
  "solutionId": z.string().describe("Unique id of the result.").nullish(),
  "content": z.string().describe("Content of the search result.").nullish(),
  "title": z.string().describe("Title of the search result.").nullish(),
  "confidence": z.string().describe("Confidence of the search result.")
    .nullish(),
  "source": z.string().describe("Source of the search result.").nullish(),
  "resultType": z.string().describe("Result type of the search result.")
    .nullish(),
  "rank": z.number().int().describe("rank of the search result").nullish(),
  "link": z.string().describe("Link to the document.").nullish(),
});

const WebResult = z.looseObject({
  "replacementKey": z.string().describe(
    "Place holder used in HTML Content replace control with the content",
  ).nullish(),
  "searchResults": z.array(SearchResult).describe("AzureKB search results")
    .nullish(),
});

const Insight = z.looseObject({
  "id": z.string().describe("Article id.").nullish(),
  "title": z.string().describe("This insight's title.").nullish(),
  "results": z.string().describe("Detailed result content.").nullish(),
  "importanceLevel": z.string().describe("Importance level of the insight.")
    .nullish(),
});

const SolutionsDiagnostic = z.looseObject({
  "solutionId": z.string().describe(
    "Solution Id to identify single Solutions Diagnostic",
  ).nullish(),
  "status": z.string().describe(
    "Denotes the status of the diagnostic resource.",
  ).nullish(),
  "statusDetails": z.string().describe("Details of the status").nullish(),
  "replacementKey": z.string().describe(
    "Place holder used in HTML Content replace control with the content",
  ).nullish(),
  "estimatedCompletionTime": z.string().describe(
    "Diagnostics estimated completion time in minutes",
  ).nullish(),
  "requiredParameters": z.array(z.string()).describe(
    "Required parameters of this item",
  ).nullish(),
  "insights": z.array(Insight).describe("Diagnostic insights").nullish(),
});

const SolutionsTroubleshooters = z.looseObject({
  "solutionId": z.string().describe(
    "Solution Id to identify single Solutions Troubleshooter",
  ).nullish(),
  "title": z.string().describe("Troubleshooter title").nullish(),
  "summary": z.string().describe("Troubleshooter summary").nullish(),
});

const Filter = z.looseObject({
  "name": z.string().describe("Filter name").nullish(),
  "values": z.string().describe("Filter values").nullish(),
  "operator": z.string().describe("Filter operator").nullish(),
});

const FilterGroup = z.looseObject({
  "filter": z.array(Filter).describe("List of filters").nullish(),
});

const MetricsBasedChart = z.looseObject({
  "name": z.string().describe("Chart name").nullish(),
  "aggregationType": z.string().describe(
    "Allowed values are Sum, Avg, Count, Min, Max. Default is Sum",
  ).nullish(),
  "timeSpanDuration": z.string().describe("Time span duration").nullish(),
  "title": z.string().describe("Chart title").nullish(),
  "filterGroup": FilterGroup.describe("Filter group").nullish(),
  "replacementKey": z.string().describe(
    "Place holder used in HTML Content replace control with the content",
  ).nullish(),
});

const Video = z.looseObject({
  "src": z.string().describe("Link to the video").nullish(),
  "title": z.string().describe("Title of the video").nullish(),
  "replacementKey": z.string().describe(
    "Place holder used in HTML Content replace control with the insight content",
  ).nullish(),
});

const VideoGroupVideo = z.looseObject({
  "src": z.string().describe("Link to the video").nullish(),
  "title": z.string().describe("Title of the video").nullish(),
});

const VideoGroup = z.looseObject({
  "videos": z.array(VideoGroupVideo).describe(
    "List of videos will be shown to customers",
  ).nullish(),
  "replacementKey": z.string().describe(
    "Place holder used in HTML Content replace control with the insight content",
  ).nullish(),
});

const ReplacementMaps = z.looseObject({
  "webResults": z.array(WebResult).describe("Solution AzureKB results")
    .nullish(),
  "diagnostics": z.array(SolutionsDiagnostic).describe(
    "Solution diagnostics results.",
  ).nullish(),
  "troubleshooters": z.array(SolutionsTroubleshooters).describe(
    "Solutions Troubleshooters",
  ).nullish(),
  "metricsBasedCharts": z.array(MetricsBasedChart).describe(
    "Solution metrics based charts",
  ).nullish(),
  "videos": z.array(Video).describe(
    "Video solutions, which have the power to engage the customer by stimulating their senses",
  ).nullish(),
  "videoGroups": z.array(VideoGroup).describe("Group of Videos").nullish(),
});

const Section = z.looseObject({
  "title": z.string().describe("Solution sections title.").nullish(),
  "content": z.string().describe("Solution sections content.").nullish(),
  "replacementMaps": ReplacementMaps.describe("Solution replacement maps.")
    .nullish(),
});

const SolutionResourceProperties = z.looseObject({
  "triggerCriteria": z.array(TriggerCriterion).describe(
    "Solution request trigger criteria",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Client input parameters to run Solution",
  ).nullish(),
  "solutionId": z.string().describe("Solution Id to identify single solution.")
    .nullish(),
  "provisioningState": z.string().describe("Status of solution provisioning.")
    .nullish(),
  "title": z.string().describe("The title.").nullish(),
  "content": z.string().describe(
    "The HTML content that needs to be rendered and shown to customer.",
  ).nullish(),
  "replacementMaps": ReplacementMaps.describe("Solution replacement maps.")
    .nullish(),
  "sections": z.array(Section).describe("List of section object.").nullish(),
});

const SolutionResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Solution resource Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SolutionResourceProperties.describe("Solution result")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SolutionResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SolutionResourcePropertiesUpdate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this solution applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the solution (path parameter solutionResourceName).",
  ).optional(),
  "properties": SolutionResourcePropertiesInput.describe("Solution result")
    .nullish(),
});

/** Swamp extension model for Microsoft.Help/solutions. Registered at `@swamp/azure/help/solution`. */
export const model = {
  type: "@swamp/azure/help/solution",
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
      description: "Microsoft.Help/solutions as last read from Azure",
      schema: SolutionResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the solution, or converge it to the definition (PUT is idempotent).",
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
        "Get the solution using the applicable solutionResourceName while creating the solution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the solution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the requiredInputs or additional information needed to execute the solution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    "warmUp": {
      description:
        "Warm up the solution resource by preloading asynchronous diagnostics results into cache",
      arguments: z.object({
        "parameters": z.record(z.string(), z.string().nullable()).describe(
          "Dictionary of <string>",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["warmUp"], "warmUp", args, true),
    },
  },
};
