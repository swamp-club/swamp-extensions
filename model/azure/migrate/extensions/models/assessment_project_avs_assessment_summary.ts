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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-avs-assessment-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/avsAssessments/summaries.
 *
 * AVS Assessment Summary REST resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/avsAssessments/{assessmentName}/summaries/{summaryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/avsAssessments/{assessmentName}/summaries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/avsAssessments/summaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/avsAssessments/{assessmentName}/summaries/{summaryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "assessmentName": "assessmentName",
      "summaryName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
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

const SourceDetails = z.looseObject({
  "sourceName": z.string().describe("The source name.").nullish(),
  "sourceType": z.string().describe("The source type.").nullish(),
  "platform": z.string().describe("The migration platform.").nullish(),
  "count": z.number().int().describe("The count of a type of source.")
    .nullish(),
});

const TargetDetails = z.looseObject({
  "targetName": z.string().describe("The target name.").nullish(),
  "targetType": z.string().describe("The target type.").nullish(),
  "platform": z.string().describe("The migration platform.").nullish(),
  "count": z.number().int().describe("The count of a type of source.")
    .nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().int().describe("The value.").nullish(),
});

const MigrationDetails = z.looseObject({
  "readinessSummary": z.array(NameValuePair).describe("The readiness summary.")
    .nullish(),
  "migrationType": z.string().describe("The migration type").nullish(),
});

const ManagementDetails = z.looseObject({
  "name": z.string().describe("The management summary name.").nullish(),
  "readinessSummary": z.array(NameValuePair).describe(
    "The management suitability summary.",
  ).nullish(),
});

const NameValuePair2 = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const CostDetailsCommon = z.looseObject({
  "savingOptions": z.string().describe("The savings options.").nullish(),
  "costDetail": z.array(NameValuePair2).describe(
    "The sku cost details per azure offer type.",
  ).nullish(),
});

const NameValuePair3 = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const SavingsDetailsCommon = z.looseObject({
  "savingOptions": z.string().describe("The savings options.").nullish(),
  "savingsDetail": z.array(NameValuePair3).describe(
    "The sku cost details per azure offer type.",
  ).nullish(),
});

const TargetSourcePair = z.looseObject({
  "sourceRef": z.string().describe("The source name.").nullish(),
  "targetRef": z.string().describe("The target name.").nullish(),
  "sourceCount": z.number().int().describe("The count of a type of source.")
    .nullish(),
  "targetCount": z.number().int().describe("The count of a type of target.")
    .nullish(),
  "migrationDetails": MigrationDetails.describe("The migration details.")
    .nullish(),
  "managementDetails": z.array(ManagementDetails).describe(
    "The management details.",
  ).nullish(),
  "costDetails": z.array(CostDetailsCommon).describe("The cost details.")
    .nullish(),
  "savingsDetails": z.array(SavingsDetailsCommon).describe(
    "The savings details.",
  ).nullish(),
  "confidenceScore": z.number().describe("The confidence score.").nullish(),
});

const AvsEstimatedNode = z.looseObject({
  "monthlyPrice": z.number().describe(
    "Total monthly cost for type and number of nodes.",
  ).nullish(),
  "nodeType": z.string().describe("Recommended SKU.").nullish(),
  "nodeNumber": z.number().int().describe(
    "Number of nodes that will be needed.",
  ).nullish(),
  "cpuUtilization": z.number().describe("Predicted CPU utilization.").nullish(),
  "ramUtilization": z.number().describe("Predicted RAM utilization.").nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
  "totalCpu": z.number().describe(
    "Predicted total CPU cores across the set of nodes.",
  ).nullish(),
  "totalRam": z.number().describe("Predicted total RAM used in GB.").nullish(),
  "totalStorage": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "pricingModel": z.string().describe(
    "Pricing model indicates what hour multiplier to use while estimating the Nodes cost.",
  ).nullish(),
  "fttRaidLevel": z.string().describe("FttRaidLevel recommended for Node.")
    .nullish(),
});

const AvsEstimatedExternalStorage = z.looseObject({
  "monthlyPrice": z.number().describe("Total monthly cost for type of storage.")
    .nullish(),
  "storageType": z.string().describe("Recommended External Storage.").nullish(),
  "totalStorageInGB": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
});

const AvsEstimatedNetwork = z.looseObject({
  "monthlyPrice": z.number().describe("Monthly cost for network type.")
    .nullish(),
  "networkType": z.string().describe("Recommended Network Sku.").nullish(),
});

const AvsAssessmentSummaryPropertiesV2 = z.looseObject({
  "summaryType": z.string().describe("The summary type").nullish(),
  "summaryName": z.string().describe("The summary name").nullish(),
  "sources": z.array(SourceDetails).describe("The source details list.")
    .nullish(),
  "targets": z.array(TargetDetails).describe("The target details list.")
    .nullish(),
  "targetSourceMapping": z.array(TargetSourcePair).describe(
    "The target source mapping.",
  ).nullish(),
  "costComponents": z.array(CostDetailsCommon).describe("The cost components.")
    .nullish(),
  "savingsComponents": z.array(SavingsDetailsCommon).describe(
    "The cost components.",
  ).nullish(),
  "suitability": z.string().describe(
    "Gets or sets the Assessment cloud suitability.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets or sets the Assessment suitability explanation.",
  ).nullish(),
  "numberOfNodes": z.number().int().describe("Recommended number of nodes.")
    .nullish(),
  "cpuUtilization": z.number().describe("Predicted CPU utilization.").nullish(),
  "ramUtilization": z.number().describe("Predicted RAM utilization.").nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
  "totalCpuCores": z.number().describe("Predicted total CPU cores used.")
    .nullish(),
  "totalRamInGB": z.number().describe("Predicted total RAM used in GB.")
    .nullish(),
  "totalStorageInGB": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "avsEstimatedNodes": z.array(AvsEstimatedNode).describe(
    "Estimated AVS SKU for Assessment.",
  ).nullish(),
  "avsEstimatedExternalStorages": z.array(AvsEstimatedExternalStorage).describe(
    "Estimated External Storage for Assessment.",
  ).nullish(),
  "avsEstimatedNetworks": z.array(AvsEstimatedNetwork).describe(
    "Estimated External Storage for Assessment.",
  ).nullish(),
  "limitingFactor": z.string().describe("Limiting factor.").nullish(),
});

const AvsAssessmentV2Summary = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Gets the Name of the AVS Assessment Summary.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AvsAssessmentSummaryPropertiesV2.describe(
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "assessmentName": z.string().describe("Path parameter assessmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the assessment-project-avs-assessment-summary (path parameter summaryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/avsAssessments/summaries. Registered at `@swamp/azure/migrate/assessment-project-avs-assessment-summary`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-avs-assessment-summary",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, assessmentName, name",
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
        "Microsoft.Migrate/assessmentProjects/avsAssessments/summaries as last read from Azure",
      schema: AvsAssessmentV2Summary,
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
        "A assessment-project-avs-assessment-summary found by list, named from its ARM ID",
      schema: AvsAssessmentV2Summary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AvsAssessmentV2Summary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-avs-assessment-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-avs-assessment-summary resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
