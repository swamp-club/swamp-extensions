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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/unified-resilience-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/unifiedResilienceItems.
 *
 * A unified resilience item represents a computed and aggregated resilience information of Azure Applications.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/unifiedResilienceItems/{unifiedResilienceItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/unifiedResilienceItems",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:unifiedResilienceItemsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/unifiedResilienceItems",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "unifiedResilienceItems",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/unifiedResilienceItems/{unifiedResilienceItemName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "unifiedResilienceItemName": "name",
    },
    "knownApiVersions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData: z.ZodType = z.looseObject({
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

const UnifiedResilienceItemGoalRequirement: z.ZodType = z.looseObject({
  "required": z.boolean().describe(
    "Whether the goal is required for the service group.",
  ).nullish(),
});

const GoalsData: z.ZodType = z.looseObject({
  "templateId": z.string().describe("Arm id of the goal template.").nullish(),
  "assignmentId": z.string().describe("Arm id of the goal assignment.")
    .nullish(),
  "zonalResiliency": UnifiedResilienceItemGoalRequirement.describe(
    "Zonal resiliency goal copied from the goal assignment.",
  ).nullish(),
  "regionalResiliency": UnifiedResilienceItemGoalRequirement.describe(
    "Regional resiliency goal copied from the goal assignment.",
  ).nullish(),
  "regionalRecoveryPointObjectiveInMinutes": z.string().describe(
    "Regional RPO set in resilience goal in minutes.",
  ).nullish(),
  "regionalRecoveryPointEstimatedInMinutes": z.string().describe(
    "Computed recovery point estimated for the service group in minutes.",
  ).nullish(),
  "regionalRecoveryPointObjectiveStatus": z.string().describe(
    "Regional RPO status of the service group.",
  ).nullish(),
  "regionalRecoveryTimeObjectiveInMinutes": z.string().describe(
    "Regional RTO set in resilience goal in minutes.",
  ).nullish(),
  "regionalRecoveryTimeActualInMinutes": z.string().describe(
    "Computed RTA for the service group in minutes.",
  ).nullish(),
  "regionalRecoveryTimeObjectiveStatus": z.string().describe(
    "Regional RTO status of the service group.",
  ).nullish(),
  "requireHighAvailability": z.string().describe(
    "Whether the resource is required for high availability.",
  ).nullish(),
  "requireDisasterRecovery": z.string().describe(
    "Whether the resource is required for disaster recovery.",
  ).nullish(),
});

const RecommendationsHighAvailabilityData: z.ZodType = z.looseObject({
  "enabledResourceCount": z.number().int().describe(
    "Count of resources that have high availability enabled.",
  ).nullish(),
  "notEnabledResourceCount": z.number().int().describe(
    "Count of resources that do not have high availability enabled.",
  ).nullish(),
  "notEvaluatedResourceCount": z.number().int().describe(
    "Count of resources that have not been evaluated for high availability.",
  ).nullish(),
  "evaluationDateTime": z.string().describe(
    "The date and time when the high availability recommendations were last evaluated.",
  ).nullish(),
});

const RecommendationsData: z.ZodType = z.looseObject({
  "highAvailability": RecommendationsHighAvailabilityData.describe(
    "The high availability section of resilience recommendation.",
  ).nullish(),
});

const UnifiedResilienceItemZonalResiliencyPosture: z.ZodType = z.looseObject({
  "enabledResourceCount": z.number().int().describe(
    "Count of resources that have zonal resiliency enabled.",
  ).nullish(),
  "notEnabledResourceCount": z.number().int().describe(
    "Count of resources that do not have zonal resiliency enabled.",
  ).nullish(),
  "notEvaluatedResourceCount": z.number().int().describe(
    "Count of resources that have not been evaluated for zonal resiliency.",
  ).nullish(),
  "userConfirmationNeededCount": z.number().int().describe(
    "Count of resources that require user confirmation for zonal resiliency.",
  ).nullish(),
  "evaluationDateTime": z.string().describe(
    "The date and time when the zonal resiliency posture was last evaluated.",
  ).nullish(),
});

const UnifiedResilienceItemRegionalResiliencyPosture: z.ZodType = z.looseObject(
  {
    "enabledResourceCount": z.number().int().describe(
      "Count of resources that have regional resiliency enabled.",
    ).nullish(),
    "notEnabledResourceCount": z.number().int().describe(
      "Count of resources that do not have regional resiliency enabled.",
    ).nullish(),
    "notEvaluatedResourceCount": z.number().int().describe(
      "Count of resources that have not been evaluated for regional resiliency.",
    ).nullish(),
    "userConfirmationNeededCount": z.number().int().describe(
      "Count of resources that require user confirmation for regional resiliency.",
    ).nullish(),
    "evaluationDateTime": z.string().describe(
      "The date and time when the regional resiliency posture was last evaluated.",
    ).nullish(),
    "estimatedRecoveryPointObjective": z.string().describe(
      "The estimated recovery point objective computed for the service group, expressed as an ISO 8601 duration.",
    ).nullish(),
  },
);

const UnifiedResilienceItemResiliencyPosture: z.ZodType = z.looseObject({
  "zonalResiliency": UnifiedResilienceItemZonalResiliencyPosture.describe(
    "The zonal resiliency section of the resiliency posture.",
  ).nullish(),
  "regionalResiliency": UnifiedResilienceItemRegionalResiliencyPosture.describe(
    "The regional resiliency section of the resiliency posture.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const UnifiedResilienceItemBillingInfo: z.ZodType = z.looseObject({
  "usagePlanArmId": z.string().describe(
    "Arm id of the usage plan applied to the service group.",
  ).nullish(),
  "usagePlanEnrollmentArmId": z.string().describe(
    "Arm id of the usage plan enrollment that links the usage plan to the service group.",
  ).nullish(),
  "usagePlanEnrollmentCreatedOn": z.string().describe(
    "The date and time when the usage plan enrollment was created.",
  ).nullish(),
  "usagePlanEnrollmentLastUpdatedOn": z.string().describe(
    "The date and time when the usage plan enrollment was last updated.",
  ).nullish(),
  "errorDetails": ErrorDetail.describe(
    "Details of any errors encountered while resolving the billing information.",
  ).nullish(),
});

const UnifiedResilienceItemProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("Provisioning state").nullish(),
  "goals": GoalsData.describe("Computed and copied data of resilience goals.")
    .nullish(),
  "recommendations": RecommendationsData.describe(
    "Computed and copied data of Azure recommendations.",
  ).nullish(),
  "resiliencyPosture": UnifiedResilienceItemResiliencyPosture.describe(
    "Resiliency posture computed for the service group.",
  ).nullish(),
  "billingInfo": UnifiedResilienceItemBillingInfo.describe(
    "Usage plan and enrollment billing information for the service group.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Last modified time of the unified resilience item.",
  ).nullish(),
});

const UnifiedResilienceItem: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the unified resilience item.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UnifiedResilienceItemProperties.describe(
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the unified-resilience-item (path parameter unifiedResilienceItemName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/unifiedResilienceItems. Registered at `@swamp/azure/azureresiliencemanagement/unified-resilience-item`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/unified-resilience-item",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceGroupName, name",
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
        "Microsoft.AzureResilienceManagement/unifiedResilienceItems as last read from Azure",
      schema: UnifiedResilienceItem,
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
        "A unified-resilience-item found by list, named from its ARM ID",
      schema: UnifiedResilienceItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a UnifiedResilienceItem Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the unified-resilience-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List unified-resilience-item resources; each is stored as an item named from its ARM ID. Operations: list, unifiedResilienceItemsList.",
      arguments: z.object({
        listOperation: z.enum(["list", "unifiedResilienceItemsList"]).default(
          "list",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
          .optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results.",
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
