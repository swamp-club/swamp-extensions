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

// Auto-generated extension model for @swamp/azure/chaos/workspace-evaluation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/workspaces/evaluations.
 *
 * A retained workspace evaluation of published scenario-template versions.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/evaluations/{evaluationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/evaluations",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "workspaces/evaluations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/evaluations/{evaluationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "evaluationName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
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

const OperationError = z.looseObject({
  "errorCode": z.string().describe(
    "The error code identifying the type of system error.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "A human-readable description of the system error.",
  ).nullish(),
});

const ScenarioEvaluationResultItem = z.looseObject({
  "scenarioName": z.string().describe(
    "The name of the scenario that was evaluated.",
  ).nullish(),
  "evaluationResult": z.string().describe(
    "The evaluation result for this scenario.",
  ).nullish(),
});

const TemplateEvaluationResultItem = z.looseObject({
  "templateId": z.string().describe(
    "The canonical ARM ID of the evaluated scenario-template version. Scenario IDs and versionless template aliases are not valid substitutes.",
  ).nullish(),
  "templateName": z.string().describe(
    "The stable catalog name of the evaluated scenario template, not a localized display name.",
  ).nullish(),
  "evaluationResult": z.string().describe(
    "The evaluation result for this template.",
  ).nullish(),
});

const WorkspaceEvaluationProperties = z.looseObject({
  "status": z.string().describe("The evaluation status.").nullish(),
  "startTime": z.string().describe("The evaluation UTC start time.").nullish(),
  "endTime": z.string().describe("The evaluation UTC end time.").nullish(),
  "errors": z.array(OperationError).describe(
    "System or infrastructure errors encountered during evaluation.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID this evaluation belongs to.",
  ).nullish(),
  "resourceSnapshotId": z.string().describe(
    "The resource snapshot ID used for this evaluation.",
  ).nullish(),
  "discoveryResultId": z.string().describe(
    "The canonical Azure resource ID of the retained discovery result that supplied resourceSnapshotId. This reference does not change when the latest discovery changes and never identifies the latest alias or a protected LRO polling handle.",
  ).nullish(),
  "numScenariosToEvaluate": z.number().int().describe(
    "The number of scenarios to evaluate.",
  ).nullish(),
  "numScenariosEvaluatedSucceeded": z.number().int().describe(
    "The number of scenarios that evaluated successfully.",
  ).nullish(),
  "numScenariosEvaluatedFailed": z.number().int().describe(
    "The number of scenarios that failed evaluation.",
  ).nullish(),
  "numScenariosEvaluatedCancelled": z.number().int().describe(
    "The number of scenarios that were cancelled during evaluation.",
  ).nullish(),
  "numTemplatesToEvaluate": z.number().int().describe(
    "The number of templates to evaluate.",
  ).nullish(),
  "numTemplatesEvaluatedSucceeded": z.number().int().describe(
    "The number of templates that evaluated successfully.",
  ).nullish(),
  "numTemplatesEvaluatedFailed": z.number().int().describe(
    "The number of templates that failed evaluation.",
  ).nullish(),
  "numTemplatesEvaluatedCancelled": z.number().int().describe(
    "The number of templates that were cancelled during evaluation.",
  ).nullish(),
  "evaluationResult": z.string().describe("The overall evaluation result.")
    .nullish(),
  "results": z.array(ScenarioEvaluationResultItem).describe(
    "Per-scenario evaluation results.",
  ).nullish(),
  "resultsV2": z.array(TemplateEvaluationResultItem).describe(
    "Per-template evaluation results.",
  ).nullish(),
});

const WorkspaceEvaluation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The stable service-generated evaluation result ID in hyphenated GUID form. Use latest in the request path for the most recently durably admitted GA template evaluation; responses contain the canonical result ID, not the protected polling identifier.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceEvaluationProperties.describe(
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-evaluation (path parameter evaluationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/workspaces/evaluations. Registered at `@swamp/azure/chaos/workspace-evaluation`. */
export const model = {
  type: "@swamp/azure/chaos/workspace-evaluation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name",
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
        "Microsoft.Chaos/workspaces/evaluations as last read from Azure",
      schema: WorkspaceEvaluation,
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
        "A workspace-evaluation found by list, named from its ARM ID",
      schema: WorkspaceEvaluation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a retained template evaluation by its ID, or uses latest to select the most recently durably admitted GA template evaluation. Returns 200 with the current representation while processing or terminal. Returns 404 if no qualifying retained result exists; scenario-backed legacy operations are not substituted. This is not an LRO polling endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-evaluation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-evaluation resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe(
          "Opaque continuation token supplied by the returned nextLink.",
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
