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

// Auto-generated extension model for @swamp/azure/awsconnector/ssm-resource-compliance-summary-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ssmResourceComplianceSummaryItems.
 *
 * Get a SsmResourceComplianceSummaryItem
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "ssmResourceComplianceSummaryItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmResourceComplianceSummaryItems/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SeveritySummaryInput = z.object({
  "criticalCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "highCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "informationalCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "lowCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "mediumCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "unspecifiedCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
});

const CompliantSummaryInput = z.object({
  "compliantCount": z.number().int().describe(
    "<p>The total number of resources that are compliant.</p>",
  ).nullish(),
  "severitySummary": SeveritySummaryInput.describe(
    "<p>A summary of the compliance severity by compliance type.</p>",
  ).nullish(),
});

const ComplianceExecutionSummaryInput = z.object({
  "executionId": z.string().describe(
    "<p>An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.</p>",
  ).nullish(),
  "executionTime": z.string().describe(
    "<p>The time the execution ran as a datetime object that is saved in the following format: <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> </p>",
  ).nullish(),
  "executionType": z.string().describe(
    "<p>The type of execution. For example, <code>Command</code> is a valid execution type.</p>",
  ).nullish(),
});

const NonCompliantSummaryInput = z.object({
  "nonCompliantCount": z.number().int().describe(
    "<p>The total number of compliance items that aren't compliant.</p>",
  ).nullish(),
  "severitySummary": SeveritySummaryInput.describe(
    "<p>A summary of the non-compliance severity by compliance type</p>",
  ).nullish(),
});

const ComplianceSeverityEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: CRITICAL, HIGH, INFORMATIONAL, LOW, MEDIUM, UNSPECIFIED.",
  ).nullish(),
});

const ComplianceStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: COMPLIANT, NON_COMPLIANT.",
  ).nullish(),
});

const AwsSsmResourceComplianceSummaryItemPropertiesInput = z.object({
  "complianceType": z.string().describe("<p>The compliance type.</p>")
    .nullish(),
  "compliantSummary": CompliantSummaryInput.describe(
    "<p>A list of items that are compliant for the resource.</p>",
  ).nullish(),
  "executionSummary": ComplianceExecutionSummaryInput.describe(
    "<p>Information about the execution.</p>",
  ).nullish(),
  "nonCompliantSummary": NonCompliantSummaryInput.describe(
    "<p>A list of items that aren't compliant for the resource.</p>",
  ).nullish(),
  "overallSeverity": ComplianceSeverityEnumValueInput.describe(
    "<p>The highest severity item found for the resource. The resource is compliant for this item.</p>",
  ).nullish(),
  "resourceId": z.string().describe("<p>The resource ID.</p>").nullish(),
  "resourceType": z.string().describe("<p>The resource type.</p>").nullish(),
  "status": ComplianceStatusEnumValueInput.describe(
    "<p>The compliance status for the resource.</p>",
  ).nullish(),
});

const SsmResourceComplianceSummaryItemPropertiesInput = z.object({
  "awsProperties": AwsSsmResourceComplianceSummaryItemPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const SeveritySummaryCreate: z.ZodType = z.object({
  "criticalCount": z.number().int().nullish(),
  "highCount": z.number().int().nullish(),
  "informationalCount": z.number().int().nullish(),
  "lowCount": z.number().int().nullish(),
  "mediumCount": z.number().int().nullish(),
  "unspecifiedCount": z.number().int().nullish(),
});

const CompliantSummaryCreate: z.ZodType = z.object({
  "compliantCount": z.number().int().nullish(),
  "severitySummary": SeveritySummaryCreate.nullish(),
});

const ComplianceExecutionSummaryCreate: z.ZodType = z.object({
  "executionId": z.string().nullish(),
  "executionTime": z.string().nullish(),
  "executionType": z.string().nullish(),
});

const NonCompliantSummaryCreate: z.ZodType = z.object({
  "nonCompliantCount": z.number().int().nullish(),
  "severitySummary": SeveritySummaryCreate.nullish(),
});

const ComplianceSeverityEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ComplianceStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsSsmResourceComplianceSummaryItemPropertiesCreate: z.ZodType = z.object(
  {
    "complianceType": z.string().nullish(),
    "compliantSummary": CompliantSummaryCreate.nullish(),
    "executionSummary": ComplianceExecutionSummaryCreate.nullish(),
    "nonCompliantSummary": NonCompliantSummaryCreate.nullish(),
    "overallSeverity": ComplianceSeverityEnumValueCreate.nullish(),
    "resourceId": z.string().nullish(),
    "resourceType": z.string().nullish(),
    "status": ComplianceStatusEnumValueCreate.nullish(),
  },
);

const SsmResourceComplianceSummaryItemPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsSsmResourceComplianceSummaryItemPropertiesCreate
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const SeveritySummary = z.looseObject({
  "criticalCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of <code>Critical</code>. Critical severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "highCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of high. High severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "informationalCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of informational. Informational severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "lowCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of low. Low severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "mediumCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of medium. Medium severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
  "unspecifiedCount": z.number().int().describe(
    "<p>The total number of resources or compliance items that have a severity level of unspecified. Unspecified severity is determined by the organization that published the compliance items.</p>",
  ).nullish(),
});

const CompliantSummary = z.looseObject({
  "compliantCount": z.number().int().describe(
    "<p>The total number of resources that are compliant.</p>",
  ).nullish(),
  "severitySummary": SeveritySummary.describe(
    "<p>A summary of the compliance severity by compliance type.</p>",
  ).nullish(),
});

const ComplianceExecutionSummary = z.looseObject({
  "executionId": z.string().describe(
    "<p>An ID created by the system when <code>PutComplianceItems</code> was called. For example, <code>CommandID</code> is a valid execution ID. You can use this ID in subsequent calls.</p>",
  ).nullish(),
  "executionTime": z.string().describe(
    "<p>The time the execution ran as a datetime object that is saved in the following format: <code>yyyy-MM-dd'T'HH:mm:ss'Z'</code> </p>",
  ).nullish(),
  "executionType": z.string().describe(
    "<p>The type of execution. For example, <code>Command</code> is a valid execution type.</p>",
  ).nullish(),
});

const NonCompliantSummary = z.looseObject({
  "nonCompliantCount": z.number().int().describe(
    "<p>The total number of compliance items that aren't compliant.</p>",
  ).nullish(),
  "severitySummary": SeveritySummary.describe(
    "<p>A summary of the non-compliance severity by compliance type</p>",
  ).nullish(),
});

const ComplianceSeverityEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ComplianceStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsSsmResourceComplianceSummaryItemProperties = z.looseObject({
  "complianceType": z.string().describe("<p>The compliance type.</p>")
    .nullish(),
  "compliantSummary": CompliantSummary.describe(
    "<p>A list of items that are compliant for the resource.</p>",
  ).nullish(),
  "executionSummary": ComplianceExecutionSummary.describe(
    "<p>Information about the execution.</p>",
  ).nullish(),
  "nonCompliantSummary": NonCompliantSummary.describe(
    "<p>A list of items that aren't compliant for the resource.</p>",
  ).nullish(),
  "overallSeverity": ComplianceSeverityEnumValue.describe(
    "<p>The highest severity item found for the resource. The resource is compliant for this item.</p>",
  ).nullish(),
  "resourceId": z.string().describe("<p>The resource ID.</p>").nullish(),
  "resourceType": z.string().describe("<p>The resource type.</p>").nullish(),
  "status": ComplianceStatusEnumValue.describe(
    "<p>The compliance status for the resource.</p>",
  ).nullish(),
});

const SsmResourceComplianceSummaryItemProperties = z.looseObject({
  "awsProperties": AwsSsmResourceComplianceSummaryItemProperties.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const SsmResourceComplianceSummaryItem = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": SsmResourceComplianceSummaryItemProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SsmResourceComplianceSummaryItemPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the ssm-resource-compliance-summary-item (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SsmResourceComplianceSummaryItemPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ssmResourceComplianceSummaryItems. Registered at `@swamp/azure/awsconnector/ssm-resource-compliance-summary-item`. */
export const model = {
  type: "@swamp/azure/awsconnector/ssm-resource-compliance-summary-item",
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
        "Microsoft.AwsConnector/ssmResourceComplianceSummaryItems as last read from Azure",
      schema: SsmResourceComplianceSummaryItem,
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
        "A ssm-resource-compliance-summary-item found by list, named from its ARM ID",
      schema: SsmResourceComplianceSummaryItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ssm-resource-compliance-summary-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SsmResourceComplianceSummaryItem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ssm-resource-compliance-summary-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SsmResourceComplianceSummaryItem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SsmResourceComplianceSummaryItem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ssm-resource-compliance-summary-item resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
