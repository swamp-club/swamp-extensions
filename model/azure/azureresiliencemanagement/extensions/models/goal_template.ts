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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/goal-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/goalTemplates.
 *
 * Goal template a AzureResilienceProviderHub resource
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates",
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
    "resourceType": "goalTemplates",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "goalTemplateName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.description",
        null,
        "2026-03-01-preview",
      ],
    ],
  },
  read: OPS.get,
};

const GoalTemplatePropertiesInput: z.ZodType = z.object({
  "description": z.string().describe("Description string provided by customer.")
    .nullish(),
  "requireHighAvailability": z.string().describe(
    "Option specified by customer under high availability section of goal template Known values: NotRequired, Required.",
  ).nullish(),
  "requireDisasterRecovery": z.string().describe(
    "Option specified by customer under disaster recovery section of goal template Known values: NotRequired, Required.",
  ).nullish(),
  "regionalRecoveryPointObjective": z.string().describe(
    "Regional recovery point objective specified by customer. eg, PT15M for 15 minutes",
  ).nullish(),
  "regionalRecoveryTimeObjective": z.string().describe(
    "Regional recovery time objective specified by customer. eg, PT15M for 15 minutes",
  ).nullish(),
  "goalType": z.string().describe(
    "Type of Goal Template created by customer Known values: Resiliency.",
  ),
});

const GoalTemplatePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "requireHighAvailability": z.string().nullish(),
  "requireDisasterRecovery": z.string().nullish(),
  "regionalRecoveryPointObjective": z.string().nullish(),
  "regionalRecoveryTimeObjective": z.string().nullish(),
  "goalType": z.string().nullish(),
});

const GoalTemplatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "requireHighAvailability": z.string().nullish(),
  "requireDisasterRecovery": z.string().nullish(),
  "regionalRecoveryPointObjective": z.string().nullish(),
  "regionalRecoveryTimeObjective": z.string().nullish(),
  "goalType": z.string().nullish(),
});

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

const GoalTemplateProperties: z.ZodType = z.looseObject({
  "description": z.string().describe("Description string provided by customer.")
    .nullish(),
  "requireHighAvailability": z.string().describe(
    "Option specified by customer under high availability section of goal template",
  ).nullish(),
  "requireDisasterRecovery": z.string().describe(
    "Option specified by customer under disaster recovery section of goal template",
  ).nullish(),
  "regionalRecoveryPointObjective": z.string().describe(
    "Regional recovery point objective specified by customer. eg, PT15M for 15 minutes",
  ).nullish(),
  "regionalRecoveryTimeObjective": z.string().describe(
    "Regional recovery time objective specified by customer. eg, PT15M for 15 minutes",
  ).nullish(),
  "goalType": z.string().describe("Type of Goal Template created by customer")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("Provisioning state").nullish(),
  "errorDetails": ErrorDetail.describe(
    "Details of any errors encountered during the operation.",
  ).nullish(),
});

const GoalTemplate: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the goalTemplate").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GoalTemplateProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GoalTemplatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GoalTemplatePropertiesUpdate.nullish(),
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the goal-template (path parameter goalTemplateName).",
  ).optional(),
  "properties": GoalTemplatePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/goalTemplates. Registered at `@swamp/azure/azureresiliencemanagement/goal-template`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/goal-template",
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
        "Microsoft.AzureResilienceManagement/goalTemplates as last read from Azure",
      schema: GoalTemplate,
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
      description: "A goal-template found by list, named from its ARM ID",
      schema: GoalTemplate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the goal-template, or converge it to the definition (PUT is idempotent).",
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
        "Gets a goal template. Deprecated: the GoalTemplate resource type is deprecated and is removed in 2026-09-30-preview. Set resiliency intent directly on the GoalAssignment (requireZonalResiliency, requireRegionalResiliency) and read resource posture from GoalResource (zonalResiliency, regionalResiliency) instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the goal-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a goal template. Deprecated: the GoalTemplate resource type is deprecated and is removed in 2026-09-30-preview. Set resiliency intent directly on the GoalAssignment (requireZonalResiliency, requireRegionalResiliency) and read resource posture from GoalResource (zonalResiliency, regionalResiliency) instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a goal template. Deprecated: the GoalTemplate resource type is deprecated and is removed in 2026-09-30-preview. Set resiliency intent directly on the GoalAssignment (requireZonalResiliency, requireRegionalResiliency) and read resource posture from GoalResource (zonalResiliency, regionalResiliency) instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List goal-template resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
