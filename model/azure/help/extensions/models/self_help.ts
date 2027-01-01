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

// Auto-generated extension model for @swamp/azure/help/self-help
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Help/selfHelp.
 *
 * Self Help Solution response.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Help/selfHelp/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Help",
    "resourceType": "selfHelp",
    "instancePath": "/providers/Microsoft.Help/selfHelp/{solutionId}",
    "pathParams": {
      "solutionId": "name",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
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

const ReplacementMapsSelfHelp = z.looseObject({
  "webResults": z.array(WebResult).describe("Solution AzureKB results")
    .nullish(),
  "videos": z.array(Video).describe(
    "Video solutions, which have the power to engage the customer by stimulating their senses",
  ).nullish(),
  "videoGroups": z.array(VideoGroup).describe("Group of Videos").nullish(),
});

const SectionSelfHelp = z.looseObject({
  "title": z.string().describe("Solution sections title.").nullish(),
  "content": z.string().describe("Solution sections content.").nullish(),
  "replacementMaps": ReplacementMapsSelfHelp.describe(
    "Solution replacement maps.",
  ).nullish(),
});

const SolutionsResourcePropertiesSelfHelp = z.looseObject({
  "solutionId": z.string().describe(
    "SolutionId is a unique id to identify a solution. You can retrieve the solution id using the Discovery api - https://learn.microsoft.com/en-us/rest/api/help/discovery-solution/list?view=rest-help-2023-09-01-preview&tabs=HTTP",
  ).nullish(),
  "title": z.string().describe("The title.").nullish(),
  "content": z.string().describe(
    "The HTML content that needs to be rendered and shown to customer.",
  ).nullish(),
  "replacementMaps": ReplacementMapsSelfHelp.describe(
    "Solution replacement maps.",
  ).nullish(),
  "sections": z.array(SectionSelfHelp).describe("List of section object.")
    .nullish(),
});

const SolutionResourceSelfHelp = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "SolutionId is a unique id to identify a solution. You can retrieve the solution id using the Discovery api - https://learn.microsoft.com/en-us/rest/api/help/discovery-solution/list?view=rest-help-2023-09-01-preview&tabs=HTTP",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SolutionsResourcePropertiesSelfHelp.describe("Solution result")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the self-help (path parameter solutionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Help/selfHelp. Registered at `@swamp/azure/help/self-help`. */
export const model = {
  type: "@swamp/azure/help/self-help",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
      description: "Microsoft.Help/selfHelp as last read from Azure",
      schema: SolutionResourceSelfHelp,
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
    get: {
      description:
        "Gets Self Help Solutions for a given solutionId. Self Help Solutions consist of rich instructional video tutorials, links and guides to public documentation related to a specific problem that enables users to troubleshoot Azure issues.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the self-help is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
