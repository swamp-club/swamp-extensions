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

// Auto-generated extension model for @swamp/azure/advisor/assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Advisor/assessments.
 *
 * The Advisor assessment result data structure.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessments",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Advisor",
    "resourceType": "assessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessments/{assessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-10-01",
        null,
      ],
      [
        "properties",
        "2026-10-01",
        null,
      ],
      [
        "properties.workloadId",
        "2026-10-01",
        null,
      ],
      [
        "properties.typeId",
        "2026-10-01",
        null,
      ],
      [
        "properties.locale",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssessmentResultPropertiesInput = z.object({
  "workloadId": z.string().describe("Workload Id.").nullish(),
  "typeId": z.string().describe("Assessment Type Id.").nullish(),
  "locale": z.string().describe("Assessment Type Locale.").nullish(),
});

const AssessmentResultPropertiesCreate: z.ZodType = z.object({
  "workloadId": z.string().nullish(),
  "typeId": z.string().nullish(),
  "locale": z.string().nullish(),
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

const AssessmentResultProperties = z.looseObject({
  "workloadId": z.string().describe("Workload Id.").nullish(),
  "workloadName": z.string().describe("Workload Name.").nullish(),
  "assessmentId": z.string().describe("Assessment Id.").nullish(),
  "description": z.string().describe("Assessment Type Description.").nullish(),
  "typeId": z.string().describe("Assessment Type Id.").nullish(),
  "type": z.string().describe("Assessment Type.").nullish(),
  "score": z.number().int().describe("Assessment Score.").nullish(),
  "state": z.string().describe("Assessment State.").nullish(),
  "typeVersion": z.string().describe("Assessment Type Version.").nullish(),
  "locale": z.string().describe("Assessment Type Locale.").nullish(),
});

const AssessmentResult = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Advisor assessment name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AssessmentResultProperties.describe(
    "The Advisor assessment result properties structure.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AssessmentResultPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the assessment (path parameter assessmentName).",
  ).optional(),
  "properties": AssessmentResultPropertiesInput.describe(
    "The Advisor assessment result properties structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Advisor/assessments. Registered at `@swamp/azure/advisor/assessment`. */
export const model = {
  type: "@swamp/azure/advisor/assessment",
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
      description: "Microsoft.Advisor/assessments as last read from Azure",
      schema: AssessmentResult,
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
      description: "A assessment found by list, named from its ARM ID",
      schema: AssessmentResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an existing Azure Advisor assessment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an existing Azure Advisor assessment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.string().describe(
          "Limit the result to the specified number of rows.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
