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

// Auto-generated extension model for @swamp/azure/advisor/advisor-score
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Advisor/advisorScore.
 *
 * The details of Advisor score for a single category.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/advisorScore/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2020-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/advisorScore",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2020-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Advisor",
    "resourceType": "advisorScore",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/advisorScore/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2020-07-01-preview",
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

const ScoreEntity = z.looseObject({
  "date": z.string().describe("The date score was calculated.").nullish(),
  "score": z.number().describe("The percentage score.").nullish(),
  "consumptionUnits": z.number().describe(
    "The consumption units for the score.",
  ).nullish(),
  "impactedResourceCount": z.number().describe(
    "The number of impacted resources.",
  ).nullish(),
  "potentialScoreIncrease": z.number().describe(
    "The potential percentage increase in overall score at subscription level once all recommendations in this scope are implemented.",
  ).nullish(),
  "categoryCount": z.number().describe("The count of impacted categories.")
    .nullish(),
});

const TimeSeriesEntity = z.looseObject({
  "aggregationLevel": z.string().describe("The aggregation level of the score.")
    .nullish(),
  "scoreHistory": z.array(ScoreEntity).describe("The past score data")
    .nullish(),
});

const AdvisorScoreEntityProperties = z.looseObject({
  "lastRefreshedScore": ScoreEntity.describe(
    "The details of latest available score.",
  ).nullish(),
  "timeSeries": z.array(TimeSeriesEntity).describe(
    "The historic Advisor score data.",
  ).nullish(),
});

const AdvisorScoreEntity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The scope of Advisor score entity.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AdvisorScoreEntityProperties.describe("The Advisor score data.")
    .nullish(),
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
  "name": z.string().describe(
    "Name of the advisor-score (path parameter name).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Advisor/advisorScore. Registered at `@swamp/azure/advisor/advisor-score`. */
export const model = {
  type: "@swamp/azure/advisor/advisor-score",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
      description: "Microsoft.Advisor/advisorScore as last read from Azure",
      schema: AdvisorScoreEntity,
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
      description: "A advisor-score found by list, named from its ARM ID",
      schema: AdvisorScoreEntity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the advisor score.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the advisor-score is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List advisor-score resources; each is stored as an item named from its ARM ID. Operations: list.",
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
