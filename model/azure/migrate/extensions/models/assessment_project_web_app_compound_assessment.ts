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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-web-app-compound-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/webAppCompoundAssessments.
 *
 * Compound assessment resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "downloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}/downloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/webAppCompoundAssessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCompoundAssessments/{compoundAssessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "compoundAssessmentName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TargetAssessmentArmIdsInput = z.object({
  "aks": z.string().describe("ARM ID for Azure Kubernetes Service assessment.")
    .nullish(),
  "azureAppService": z.string().describe(
    "ARM ID for Azure App Service assessment.",
  ).nullish(),
  "azureAppServiceContainer": z.string().describe(
    "ARM ID for Azure App Service Container assessment.",
  ).nullish(),
});

const CompoundAssessmentPropertiesInput = z.object({
  "targetAssessmentArmIds": TargetAssessmentArmIdsInput.describe(
    "ARM IDs of the target assessments.",
  ),
  "fallbackMachineAssessmentArmId": z.string().describe(
    "Fallback machine assessment ARM ID.",
  ).nullish(),
});

const TargetAssessmentArmIdsCreate: z.ZodType = z.object({
  "aks": z.string().nullish(),
  "azureAppService": z.string().nullish(),
  "azureAppServiceContainer": z.string().nullish(),
});

const CompoundAssessmentPropertiesCreate: z.ZodType = z.object({
  "targetAssessmentArmIds": TargetAssessmentArmIdsCreate.nullish(),
  "fallbackMachineAssessmentArmId": z.string().nullish(),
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

const TargetAssessmentArmIds = z.looseObject({
  "aks": z.string().describe("ARM ID for Azure Kubernetes Service assessment.")
    .nullish(),
  "azureAppService": z.string().describe(
    "ARM ID for Azure App Service assessment.",
  ).nullish(),
  "azureAppServiceContainer": z.string().describe(
    "ARM ID for Azure App Service Container assessment.",
  ).nullish(),
});

const CompoundAssessmentDetails = z.looseObject({
  "createdTimestamp": z.string().describe(
    "Timestamp when the assessment was created.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Timestamp when the assessment was last updated.",
  ).nullish(),
  "status": z.string().describe("Status of the assessment.").nullish(),
});

const CompoundAssessmentProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "targetAssessmentArmIds": TargetAssessmentArmIds.describe(
    "ARM IDs of the target assessments.",
  ).nullish(),
  "fallbackMachineAssessmentArmId": z.string().describe(
    "Fallback machine assessment ARM ID.",
  ).nullish(),
  "details": CompoundAssessmentDetails.describe(
    "Details of the compound assessment.",
  ).nullish(),
});

const CompoundAssessment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Compound Assessment ARM name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CompoundAssessmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CompoundAssessmentPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the assessment-project-web-app-compound-assessment (path parameter compoundAssessmentName).",
  ).optional(),
  "properties": CompoundAssessmentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/webAppCompoundAssessments. Registered at `@swamp/azure/migrate/assessment-project-web-app-compound-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-web-app-compound-assessment",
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
        "Microsoft.Migrate/assessmentProjects/webAppCompoundAssessments as last read from Azure",
      schema: CompoundAssessment,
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
        "A assessment-project-web-app-compound-assessment found by list, named from its ARM ID",
      schema: CompoundAssessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-web-app-compound-assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CompoundAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-web-app-compound-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a CompoundAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-web-app-compound-assessment resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
    "downloadUrl": {
      description: "A long-running resource action.",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadUrl"],
          "downloadUrl",
          args,
          true,
        ),
    },
  },
};
