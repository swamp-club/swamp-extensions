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

// Auto-generated extension model for @swamp/azure/policyinsights/remediation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PolicyInsights/remediations.
 *
 * The remediation definition.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
  "list:listForManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupId}/providers/Microsoft.PolicyInsights/remediations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupId": "managementGroupId",
    },
  },
  "list:listForSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/remediations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
    },
  },
  "list:listForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/remediations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
    },
  },
  "list:listForResource": {
    "verb": "GET",
    "path": "/{resourceId}/providers/Microsoft.PolicyInsights/remediations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
  "listDeploymentsAtResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}/listDeployments",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
  "cancelAtResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "remediations",
    "instancePath":
      "/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}",
    "pathParams": {
      "resourceId": "resourceId",
      "remediationName": "name",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2021-10-01",
      "2019-07-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01",
        null,
      ],
      [
        "properties",
        "2019-07-01",
        null,
      ],
      [
        "properties.policyAssignmentId",
        "2019-07-01",
        null,
      ],
      [
        "properties.policyDefinitionReferenceId",
        "2019-07-01",
        null,
      ],
      [
        "properties.resourceDiscoveryMode",
        "2019-07-01",
        null,
      ],
      [
        "properties.filters",
        "2019-07-01",
        null,
      ],
      [
        "properties.filters.locations",
        "2019-07-01",
        null,
      ],
      [
        "properties.filters.resourceIds",
        "2024-10-01",
        null,
      ],
      [
        "properties.resourceCount",
        "2021-10-01",
        null,
      ],
      [
        "properties.parallelDeployments",
        "2021-10-01",
        null,
      ],
      [
        "properties.failureThreshold",
        "2021-10-01",
        null,
      ],
      [
        "properties.failureThreshold.percentage",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RemediationFiltersInput = z.object({
  "locations": z.array(z.string()).describe(
    "The resource locations that will be remediated.",
  ).nullish(),
  "resourceIds": z.array(z.string()).describe(
    "The IDs of the resources that will be remediated. Can specify at most 100 IDs. This filter cannot be used when ReEvaluateCompliance is set to ReEvaluateCompliance, and cannot be empty if provided.",
  ).nullish(),
});

const RemediationPropertiesFailureThresholdInput = z.object({
  "percentage": z.number().describe(
    "A number between 0.0 to 1.0 representing the percentage failure threshold. The remediation will fail if the percentage of failed remediation operations (i.e. failed deployments) exceeds this threshold.",
  ).nullish(),
});

const RemediationPropertiesInput = z.object({
  "policyAssignmentId": z.string().describe(
    "The resource ID of the policy assignment that should be remediated.",
  ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID of the individual definition that should be remediated. Required when the policy assignment being remediated assigns a policy set definition.",
  ).nullish(),
  "resourceDiscoveryMode": z.string().describe(
    "The way resources to remediate are discovered. Defaults to ExistingNonCompliant if not specified. Known values: ExistingNonCompliant, ReEvaluateCompliance.",
  ).nullish(),
  "filters": RemediationFiltersInput.describe(
    "The filters that will be applied to determine which resources to remediate.",
  ).nullish(),
  "resourceCount": z.number().int().describe(
    "Determines the max number of resources that can be remediated by the remediation job. If not provided, the default resource count is used.",
  ).nullish(),
  "parallelDeployments": z.number().int().describe(
    "Determines how many resources to remediate at any given time. Can be used to increase or reduce the pace of the remediation. If not provided, the default parallel deployments value is used.",
  ).nullish(),
  "failureThreshold": RemediationPropertiesFailureThresholdInput.describe(
    "The remediation failure threshold settings",
  ).nullish(),
});

const RemediationFiltersCreate: z.ZodType = z.object({
  "locations": z.array(z.string()).nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const RemediationPropertiesFailureThresholdCreate: z.ZodType = z.object({
  "percentage": z.number().nullish(),
});

const RemediationPropertiesCreate: z.ZodType = z.object({
  "policyAssignmentId": z.string().nullish(),
  "policyDefinitionReferenceId": z.string().nullish(),
  "resourceDiscoveryMode": z.string().nullish(),
  "filters": RemediationFiltersCreate.nullish(),
  "resourceCount": z.number().int().nullish(),
  "parallelDeployments": z.number().int().nullish(),
  "failureThreshold": RemediationPropertiesFailureThresholdCreate.nullish(),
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

const RemediationFilters = z.looseObject({
  "locations": z.array(z.string()).describe(
    "The resource locations that will be remediated.",
  ).nullish(),
  "resourceIds": z.array(z.string()).describe(
    "The IDs of the resources that will be remediated. Can specify at most 100 IDs. This filter cannot be used when ReEvaluateCompliance is set to ReEvaluateCompliance, and cannot be empty if provided.",
  ).nullish(),
});

const RemediationDeploymentSummary = z.looseObject({
  "totalDeployments": z.number().int().describe(
    "The number of deployments required by the remediation.",
  ).nullish(),
  "successfulDeployments": z.number().int().describe(
    "The number of deployments required by the remediation that have succeeded.",
  ).nullish(),
  "failedDeployments": z.number().int().describe(
    "The number of deployments required by the remediation that have failed.",
  ).nullish(),
});

const RemediationPropertiesFailureThreshold = z.looseObject({
  "percentage": z.number().describe(
    "A number between 0.0 to 1.0 representing the percentage failure threshold. The remediation will fail if the percentage of failed remediation operations (i.e. failed deployments) exceeds this threshold.",
  ).nullish(),
});

const RemediationProperties = z.looseObject({
  "policyAssignmentId": z.string().describe(
    "The resource ID of the policy assignment that should be remediated.",
  ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID of the individual definition that should be remediated. Required when the policy assignment being remediated assigns a policy set definition.",
  ).nullish(),
  "resourceDiscoveryMode": z.string().describe(
    "The way resources to remediate are discovered. Defaults to ExistingNonCompliant if not specified.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The status of the remediation. This refers to the entire remediation task, not individual deployments. Allowed values are Evaluating, Canceled, Cancelling, Failed, Complete, or Succeeded.",
  ).nullish(),
  "createdOn": z.string().describe(
    "The time at which the remediation was created.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "The time at which the remediation was last updated.",
  ).nullish(),
  "filters": RemediationFilters.describe(
    "The filters that will be applied to determine which resources to remediate.",
  ).nullish(),
  "deploymentStatus": RemediationDeploymentSummary.describe(
    "The deployment status summary for all deployments created by the remediation.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "The remediation status message. Provides additional details regarding the state of the remediation.",
  ).nullish(),
  "correlationId": z.string().describe(
    "The remediation correlation Id. Can be used to find events related to the remediation in the activity log.",
  ).nullish(),
  "resourceCount": z.number().int().describe(
    "Determines the max number of resources that can be remediated by the remediation job. If not provided, the default resource count is used.",
  ).nullish(),
  "parallelDeployments": z.number().int().describe(
    "Determines how many resources to remediate at any given time. Can be used to increase or reduce the pace of the remediation. If not provided, the default parallel deployments value is used.",
  ).nullish(),
  "failureThreshold": RemediationPropertiesFailureThreshold.describe(
    "The remediation failure threshold settings",
  ).nullish(),
});

const Remediation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the remediation.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RemediationProperties.describe(
    "Properties for the remediation.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RemediationPropertiesCreate.nullish(),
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
  "resourceId": z.string().describe(
    "Resource ID this remediation applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the remediation (path parameter remediationName).",
  ).optional(),
  "properties": RemediationPropertiesInput.describe(
    "Properties for the remediation.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.PolicyInsights/remediations. Registered at `@swamp/azure/policyinsights/remediation`. */
export const model = {
  type: "@swamp/azure/policyinsights/remediation",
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
        "Microsoft.PolicyInsights/remediations as last read from Azure",
      schema: Remediation,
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
      description: "A remediation found by list, named from its ARM ID",
      schema: Remediation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the remediation, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing remediation at resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the remediation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing remediation at individual resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List remediation resources; each is stored as an item named from its ARM ID. Operations: listForManagementGroup, listForSubscription, listForResourceGroup, listForResource.",
      arguments: z.object({
        listOperation: z.enum([
          "listForManagementGroup",
          "listForSubscription",
          "listForResourceGroup",
          "listForResource",
        ]).default("listForManagementGroup")
          .describe("Which list operation to call"),
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ).optional(),
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "subscriptionId": z.string().describe("Path parameter subscriptionId.")
          .optional(),
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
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
    "listDeploymentsAtResource": {
      description: "Gets all deployments for a remediation at resource scope.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDeploymentsAtResource"],
          "listDeploymentsAtResource",
          args,
          false,
        ),
    },
    "cancelAtResource": {
      description: "Cancel a remediation at resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelAtResource"],
          "cancelAtResource",
          args,
          true,
        ),
    },
  },
};
