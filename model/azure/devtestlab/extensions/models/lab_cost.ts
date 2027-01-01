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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-cost
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/costs.
 *
 * A cost item.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/costs/{costName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/costs/{costName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/costs",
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
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-21-preview",
    ],
  },
  "refreshData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/costs/{name}/refreshData",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-05-21-preview",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/costs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/costs/{costName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "costName": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
      [
        "properties",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.status",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.target",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].thresholdId",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].percentageThreshold",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].percentageThreshold.thresholdValue",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].displayOnChart",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].sendNotificationWhenExceeded",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.costThresholds[].notificationSent",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.cycleStartDateTime",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.cycleEndDateTime",
        "2016-05-15",
        null,
      ],
      [
        "properties.targetCost.cycleType",
        "2016-05-15",
        null,
      ],
      [
        "properties.currencyCode",
        "2016-05-15",
        null,
      ],
      [
        "properties.startDateTime",
        "2016-05-15",
        null,
      ],
      [
        "properties.endDateTime",
        "2016-05-15",
        null,
      ],
      [
        "properties.createdDate",
        "2016-05-15",
        null,
      ],
      [
        "tags",
        "2016-05-15",
        null,
      ],
      [
        "location",
        "2016-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PercentageCostThresholdPropertiesInput = z.object({
  "thresholdValue": z.number().describe("The cost threshold value.").nullish(),
});

const CostThresholdPropertiesInput = z.object({
  "thresholdId": z.string().describe("The ID of the cost threshold item.")
    .nullish(),
  "percentageThreshold": PercentageCostThresholdPropertiesInput.describe(
    "The value of the percentage cost threshold.",
  ).nullish(),
  "displayOnChart": z.string().describe(
    "Indicates whether this threshold will be displayed on cost charts. Known values: Enabled, Disabled.",
  ).nullish(),
  "sendNotificationWhenExceeded": z.string().describe(
    "Indicates whether notifications will be sent when this threshold is exceeded. Known values: Enabled, Disabled.",
  ).nullish(),
  "notificationSent": z.string().describe(
    "Indicates the datetime when notifications were last sent for this threshold.",
  ).nullish(),
});

const TargetCostPropertiesInput = z.object({
  "status": z.string().describe(
    "Target cost status Known values: Enabled, Disabled.",
  ).nullish(),
  "target": z.number().int().describe("Lab target cost").nullish(),
  "costThresholds": z.array(CostThresholdPropertiesInput).describe(
    "Cost thresholds.",
  ).nullish(),
  "cycleStartDateTime": z.string().describe("Reporting cycle start date.")
    .nullish(),
  "cycleEndDateTime": z.string().describe("Reporting cycle end date.")
    .nullish(),
  "cycleType": z.string().describe(
    "Reporting cycle type. Known values: CalendarMonth, Custom.",
  ).nullish(),
});

const LabCostPropertiesInput = z.object({
  "targetCost": TargetCostPropertiesInput.describe("The target cost properties")
    .nullish(),
  "currencyCode": z.string().describe("The currency code of the cost.")
    .nullish(),
  "startDateTime": z.string().describe("The start time of the cost data.")
    .nullish(),
  "endDateTime": z.string().describe("The end time of the cost data.")
    .nullish(),
  "createdDate": z.string().describe("The creation date of the cost.")
    .nullish(),
});

const PercentageCostThresholdPropertiesCreate: z.ZodType = z.object({
  "thresholdValue": z.number().nullish(),
});

const CostThresholdPropertiesCreate: z.ZodType = z.object({
  "thresholdId": z.string().nullish(),
  "percentageThreshold": PercentageCostThresholdPropertiesCreate.nullish(),
  "displayOnChart": z.string().nullish(),
  "sendNotificationWhenExceeded": z.string().nullish(),
  "notificationSent": z.string().nullish(),
});

const TargetCostPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "target": z.number().int().nullish(),
  "costThresholds": z.array(CostThresholdPropertiesCreate).nullish(),
  "cycleStartDateTime": z.string().nullish(),
  "cycleEndDateTime": z.string().nullish(),
  "cycleType": z.string().nullish(),
});

const LabCostPropertiesCreate: z.ZodType = z.object({
  "targetCost": TargetCostPropertiesCreate.nullish(),
  "currencyCode": z.string().nullish(),
  "startDateTime": z.string().nullish(),
  "endDateTime": z.string().nullish(),
  "createdDate": z.string().nullish(),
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

const PercentageCostThresholdProperties = z.looseObject({
  "thresholdValue": z.number().describe("The cost threshold value.").nullish(),
});

const CostThresholdProperties = z.looseObject({
  "thresholdId": z.string().describe("The ID of the cost threshold item.")
    .nullish(),
  "percentageThreshold": PercentageCostThresholdProperties.describe(
    "The value of the percentage cost threshold.",
  ).nullish(),
  "displayOnChart": z.string().describe(
    "Indicates whether this threshold will be displayed on cost charts.",
  ).nullish(),
  "sendNotificationWhenExceeded": z.string().describe(
    "Indicates whether notifications will be sent when this threshold is exceeded.",
  ).nullish(),
  "notificationSent": z.string().describe(
    "Indicates the datetime when notifications were last sent for this threshold.",
  ).nullish(),
});

const TargetCostProperties = z.looseObject({
  "status": z.string().describe("Target cost status").nullish(),
  "target": z.number().int().describe("Lab target cost").nullish(),
  "costThresholds": z.array(CostThresholdProperties).describe(
    "Cost thresholds.",
  ).nullish(),
  "cycleStartDateTime": z.string().describe("Reporting cycle start date.")
    .nullish(),
  "cycleEndDateTime": z.string().describe("Reporting cycle end date.")
    .nullish(),
  "cycleType": z.string().describe("Reporting cycle type.").nullish(),
});

const LabCostSummaryProperties = z.looseObject({
  "estimatedLabCost": z.number().describe(
    "The cost component of the cost item.",
  ).nullish(),
});

const LabCostDetailsProperties = z.looseObject({
  "date": z.string().describe("The date of the cost item.").nullish(),
  "cost": z.number().describe("The cost component of the cost item.").nullish(),
  "costType": z.string().describe("The type of the cost.").nullish(),
});

const LabResourceCostProperties = z.looseObject({
  "resourcename": z.string().describe("The name of the resource.").nullish(),
  "resourceUId": z.string().describe("The unique identifier of the resource.")
    .nullish(),
  "resourceCost": z.number().describe(
    "The cost component of the resource cost item.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The logical resource type (ex. virtualmachine, storageaccount)",
  ).nullish(),
  "resourceOwner": z.string().describe(
    "The owner of the resource (ex. janedoe@microsoft.com)",
  ).nullish(),
  "resourcePricingTier": z.string().describe(
    "The category of the resource (ex. Premium_LRS, Standard_DS1)",
  ).nullish(),
  "resourceStatus": z.string().describe(
    "The status of the resource (ex. Active)",
  ).nullish(),
  "resourceId": z.string().describe("The ID of the resource").nullish(),
  "externalResourceId": z.string().describe("The ID of the external resource")
    .nullish(),
});

const LabCostProperties = z.looseObject({
  "targetCost": TargetCostProperties.describe("The target cost properties")
    .nullish(),
  "labCostSummary": LabCostSummaryProperties.describe(
    "The lab cost summary component of the cost data.",
  ).nullish(),
  "labCostDetails": z.array(LabCostDetailsProperties).describe(
    "The lab cost details component of the cost data.",
  ).nullish(),
  "resourceCosts": z.array(LabResourceCostProperties).describe(
    "The resource cost component of the cost data.",
  ).nullish(),
  "currencyCode": z.string().describe("The currency code of the cost.")
    .nullish(),
  "startDateTime": z.string().describe("The start time of the cost data.")
    .nullish(),
  "endDateTime": z.string().describe("The end time of the cost data.")
    .nullish(),
  "createdDate": z.string().describe("The creation date of the cost.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const LabCost = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cost.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LabCostProperties.describe("The properties of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LabCostPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe("Name of the lab-cost (path parameter costName).")
    .optional(),
  "properties": LabCostPropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/costs. Registered at `@swamp/azure/devtestlab/lab-cost`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-cost",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list, refreshData",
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
      description: "Microsoft.DevTestLab/labs/costs as last read from Azure",
      schema: LabCost,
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
      description: "A lab-cost found by list, named from its ARM ID",
      schema: LabCost,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-cost, or converge it to the definition (PUT is idempotent).",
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
      description: "Get cost.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=labCostDetails)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-cost is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=labCostDetails)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List lab-cost resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$orderBy": z.string().optional(),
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
    "refreshData": {
      description:
        "Refresh Lab's Cost Data. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshData"],
          "refreshData",
          args,
          true,
        ),
    },
  },
};
