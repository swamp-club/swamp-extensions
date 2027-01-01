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

// Auto-generated extension model for @swamp/azure/chaos/workspace-scenario
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/workspaces/scenarios.
 *
 * Model that represents the scenario.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
    "headers": [
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "workspaces/scenarios",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "scenarioName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.parameters[].format",
        "2026-11-01",
        null,
      ],
      [
        "properties.actions[].selectors",
        "2026-11-01",
        null,
      ],
      [
        "properties.actions[].failureBehavior",
        "2026-11-01",
        null,
      ],
      [
        "properties.failureBehavior",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScenarioParameterFormatInput = z.object({
  "formatType": z.string().describe(
    "The built-in format the value is validated against. Known values: AzureResourceId, AzureRegion, AzureZone, Duration, Json.",
  ).nullish(),
  "examples": z.array(z.string()).describe(
    "Human-readable examples of values that satisfy the format.",
  ).nullish(),
});

const ScenarioParameterInput = z.object({
  "name": z.string().describe("The name of the parameter."),
  "type": z.string().describe(
    "Parameter data type. Known values: string, number, boolean, object, array.",
  ),
  "default": z.string().describe("Default value for the parameter.").nullish(),
  "required": z.boolean().describe("Whether this parameter is required.")
    .nullish(),
  "description": z.string().describe("Description of the parameter.").nullish(),
  "format": ScenarioParameterFormatInput.describe(
    "Format validation applied to the parameter's value, and examples of values that satisfy it.",
  ).nullish(),
});

const KeyValuePairInput = z.object({
  "key": z.string().describe("The name of the setting for the action."),
  "value": z.string().describe("The value of the setting for the action."),
});

const ScenarioActionSelectorInput = z.object({
  "name": z.string().describe(
    "The selector name, such as `logicalZone`, `physicalZone`, or `location`. Known values: logicalZone, physicalZone, location.",
  ),
  "value": z.string().describe(
    "The value that targets must match. Supports template macro syntax.",
  ),
});

const ActionDependencyInput = z.object({
  "type": z.string().describe("The type of dependency. Known values: Action."),
  "name": z.string().describe("Name of the action this depends on."),
  "onActionLifecycle": z.string().describe(
    "The lifecycle state of the dependency action that triggers this action to start. Known values: AnyTerminal, Start, Running, Success, Failure, Skipped.",
  ).nullish(),
});

const RunAfterInput = z.object({
  "behavior": z.string().describe(
    "Defines how multiple dependencies are evaluated. Known values: Any, All, AtLeastOne.",
  ).nullish(),
  "items": z.array(ActionDependencyInput).describe(
    "Array of action dependencies.",
  ),
});

const ExternalResourceInput = z.object({
  "resourceId": z.string().describe("The resource ID of the external resource.")
    .nullish(),
});

const ScenarioActionInput = z.object({
  "name": z.string().describe("Unique name for the action."),
  "actionId": z.string().describe(
    'Identifier of the action and version (e.g., "microsoft-compute-shutdown/1.0").',
  ),
  "description": z.string().describe(
    "Human-readable description of what this action does.",
  ).nullish(),
  "duration": z.string().describe(
    "ISO 8601 duration for how long the action runs (e.g., PT30M for 30 minutes). Supports template macro syntax (%%\\{parameters.\\<name\\>\\}%%).",
  ),
  "parameters": z.array(KeyValuePairInput).describe(
    "Action-specific parameter values.",
  ).nullish(),
  "selectors": z.array(ScenarioActionSelectorInput).describe(
    "Action-specific target selectors evaluated during execution. When provided,\nthe collection must contain either `logicalZone` and `location`, or `physicalZone`.\nSelector names must be unique, the two modes cannot be combined, and the service\nenforces the cross-item combination at runtime.",
  ).nullish(),
  "runAfter": RunAfterInput.describe(
    "Action dependencies that control when this action starts.",
  ).nullish(),
  "waitBefore": z.string().describe(
    "ISO 8601 duration to wait before action starts (e.g., PT30S for 30 seconds). Supports template macro syntax.",
  ).nullish(),
  "timeout": z.string().describe(
    "ISO 8601 duration for maximum action execution time. Supports template macro syntax.",
  ).nullish(),
  "externalResource": ExternalResourceInput.describe(
    "External resource reference for the action.",
  ).nullish(),
  "failureBehavior": z.string().describe(
    "Per-action override for how the scenario run reacts when this action fails. When omitted,\nthe action inherits the scenario-level `failureBehavior`; when neither is supplied the\neffective behavior is `Stop`. Known values: Stop, Continue.",
  ).nullish(),
});

const ScenarioPropertiesInput = z.object({
  "createdFrom": z.string().describe(
    "Resource ID of the template version this scenario was created from (optional).\nThe ID has the form\n`/providers/Microsoft.Chaos/scenarioTemplates/{scenarioTemplateName}/versions/{version}`.\nThis property retains its existing string representation for compatibility\nwith earlier API versions and SDKs.\n\nA scenario's structure comes from exactly one of two mutually exclusive sources.\nWhen `createdFrom` is supplied on create, the referenced template version is the\nauthoritative source for the scenario's structure; inline `parameters` and\n`actions` are not used. When `createdFrom` is absent, the structure comes from\nthe inline `parameters` and `actions` supplied in the request.\nSupplying neither source is rejected by request validation. Set at create; cannot change.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the scenario, supplied by the author. Defaults to `1.0` when not\nsupplied on create. This is the scenario's own version and is independent of\nthe version of any template it was created from.",
  ).nullish(),
  "description": z.string().describe(
    "Description of what this scenario does (optional).",
  ).nullish(),
  "parameters": z.array(ScenarioParameterInput).describe(
    "Parameter definitions for the scenario.",
  ).nullish(),
  "actions": z.array(ScenarioActionInput).describe(
    "Array of actions that define the scenario's orchestration.",
  ).nullish(),
  "failureBehavior": z.string().describe(
    "Scenario-wide default for how a scenario run reacts when one of its actions fails.\nAn action that does not supply its own `failureBehavior` inherits this value; when\nneither is supplied the effective behavior is `Stop`.\n\nNot used when `createdFrom` is supplied, for the same reason as `parameters` and\n`actions`: the referenced template version is then the authoritative source for the\nscenario's structure, and it supplies this policy too. A value sent in the request is\nignored in that case — on create the referenced template's policy is used, and on update\nthe policy of the already persisted template is preserved. Known values: Stop, Continue.",
  ).nullish(),
});

const ScenarioParameterFormatCreate: z.ZodType = z.object({
  "formatType": z.string().nullish(),
  "examples": z.array(z.string()).nullish(),
});

const ScenarioParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "default": z.string().nullish(),
  "required": z.boolean().nullish(),
  "description": z.string().nullish(),
  "format": ScenarioParameterFormatCreate.nullish(),
});

const KeyValuePairCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const ScenarioActionSelectorCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ActionDependencyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "onActionLifecycle": z.string().nullish(),
});

const RunAfterCreate: z.ZodType = z.object({
  "behavior": z.string().nullish(),
  "items": z.array(ActionDependencyCreate).nullish(),
});

const ExternalResourceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ScenarioActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "actionId": z.string().nullish(),
  "description": z.string().nullish(),
  "duration": z.string().nullish(),
  "parameters": z.array(KeyValuePairCreate).nullish(),
  "selectors": z.array(ScenarioActionSelectorCreate).nullish(),
  "runAfter": RunAfterCreate.nullish(),
  "waitBefore": z.string().nullish(),
  "timeout": z.string().nullish(),
  "externalResource": ExternalResourceCreate.nullish(),
  "failureBehavior": z.string().nullish(),
});

const ScenarioPropertiesCreate: z.ZodType = z.object({
  "createdFrom": z.string().nullish(),
  "version": z.string().nullish(),
  "description": z.string().nullish(),
  "parameters": z.array(ScenarioParameterCreate).nullish(),
  "actions": z.array(ScenarioActionCreate).nullish(),
  "failureBehavior": z.string().nullish(),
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

const ScenarioParameterFormat = z.looseObject({
  "formatType": z.string().describe(
    "The built-in format the value is validated against.",
  ).nullish(),
  "examples": z.array(z.string()).describe(
    "Human-readable examples of values that satisfy the format.",
  ).nullish(),
});

const ScenarioParameter = z.looseObject({
  "name": z.string().describe("The name of the parameter.").nullish(),
  "type": z.string().describe("Parameter data type.").nullish(),
  "default": z.string().describe("Default value for the parameter.").nullish(),
  "required": z.boolean().describe("Whether this parameter is required.")
    .nullish(),
  "description": z.string().describe("Description of the parameter.").nullish(),
  "format": ScenarioParameterFormat.describe(
    "Format validation applied to the parameter's value, and examples of values that satisfy it.",
  ).nullish(),
});

const KeyValuePair = z.looseObject({
  "key": z.string().describe("The name of the setting for the action.")
    .nullish(),
  "value": z.string().describe("The value of the setting for the action.")
    .nullish(),
});

const ScenarioActionSelector = z.looseObject({
  "name": z.string().describe(
    "The selector name, such as `logicalZone`, `physicalZone`, or `location`.",
  ).nullish(),
  "value": z.string().describe(
    "The value that targets must match. Supports template macro syntax.",
  ).nullish(),
});

const ActionDependency = z.looseObject({
  "type": z.string().describe("The type of dependency.").nullish(),
  "name": z.string().describe("Name of the action this depends on.").nullish(),
  "onActionLifecycle": z.string().describe(
    "The lifecycle state of the dependency action that triggers this action to start.",
  ).nullish(),
});

const RunAfter = z.looseObject({
  "behavior": z.string().describe(
    "Defines how multiple dependencies are evaluated.",
  ).nullish(),
  "items": z.array(ActionDependency).describe("Array of action dependencies.")
    .nullish(),
});

const ExternalResource = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the external resource.")
    .nullish(),
});

const ScenarioAction = z.looseObject({
  "name": z.string().describe("Unique name for the action.").nullish(),
  "actionId": z.string().describe(
    'Identifier of the action and version (e.g., "microsoft-compute-shutdown/1.0").',
  ).nullish(),
  "description": z.string().describe(
    "Human-readable description of what this action does.",
  ).nullish(),
  "duration": z.string().describe(
    "ISO 8601 duration for how long the action runs (e.g., PT30M for 30 minutes). Supports template macro syntax (%%\\{parameters.\\<name\\>\\}%%).",
  ).nullish(),
  "parameters": z.array(KeyValuePair).describe(
    "Action-specific parameter values.",
  ).nullish(),
  "selectors": z.array(ScenarioActionSelector).describe(
    "Action-specific target selectors evaluated during execution. When provided,\nthe collection must contain either `logicalZone` and `location`, or `physicalZone`.\nSelector names must be unique, the two modes cannot be combined, and the service\nenforces the cross-item combination at runtime.",
  ).nullish(),
  "runAfter": RunAfter.describe(
    "Action dependencies that control when this action starts.",
  ).nullish(),
  "waitBefore": z.string().describe(
    "ISO 8601 duration to wait before action starts (e.g., PT30S for 30 seconds). Supports template macro syntax.",
  ).nullish(),
  "timeout": z.string().describe(
    "ISO 8601 duration for maximum action execution time. Supports template macro syntax.",
  ).nullish(),
  "externalResource": ExternalResource.describe(
    "External resource reference for the action.",
  ).nullish(),
  "failureBehavior": z.string().describe(
    "Per-action override for how the scenario run reacts when this action fails. When omitted,\nthe action inherits the scenario-level `failureBehavior`; when neither is supplied the\neffective behavior is `Stop`.",
  ).nullish(),
});

const Recommendation = z.looseObject({
  "recommendationStatus": z.string().describe("The recommendation status.")
    .nullish(),
  "evaluationRunAt": z.string().describe(
    "The UTC time when the recommendation was evaluated.",
  ).nullish(),
});

const ScenarioProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Running"),
  ]).describe("Most recent provisioning state for the given scenario resource.")
    .nullish(),
  "createdFrom": z.string().describe(
    "Resource ID of the template version this scenario was created from (optional).\nThe ID has the form\n`/providers/Microsoft.Chaos/scenarioTemplates/{scenarioTemplateName}/versions/{version}`.\nThis property retains its existing string representation for compatibility\nwith earlier API versions and SDKs.\n\nA scenario's structure comes from exactly one of two mutually exclusive sources.\nWhen `createdFrom` is supplied on create, the referenced template version is the\nauthoritative source for the scenario's structure; inline `parameters` and\n`actions` are not used. When `createdFrom` is absent, the structure comes from\nthe inline `parameters` and `actions` supplied in the request.\nSupplying neither source is rejected by request validation.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the scenario, supplied by the author. Defaults to `1.0` when not\nsupplied on create. This is the scenario's own version and is independent of\nthe version of any template it was created from.",
  ).nullish(),
  "description": z.string().describe(
    "Description of what this scenario does (optional).",
  ).nullish(),
  "parameters": z.array(ScenarioParameter).describe(
    "Parameter definitions for the scenario.",
  ).nullish(),
  "actions": z.array(ScenarioAction).describe(
    "Array of actions that define the scenario's orchestration.",
  ).nullish(),
  "failureBehavior": z.string().describe(
    "Scenario-wide default for how a scenario run reacts when one of its actions fails.\nAn action that does not supply its own `failureBehavior` inherits this value; when\nneither is supplied the effective behavior is `Stop`.\n\nNot used when `createdFrom` is supplied, for the same reason as `parameters` and\n`actions`: the referenced template version is then the authoritative source for the\nscenario's structure, and it supplies this policy too. A value sent in the request is\nignored in that case — on create the referenced template's policy is used, and on update\nthe policy of the already persisted template is preserved.",
  ).nullish(),
  "recommendation": Recommendation.describe(
    "The recommendation information for this scenario.",
  ).nullish(),
});

const Scenario = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the scenario.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScenarioProperties.describe("The properties of scenario.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScenarioPropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-scenario (path parameter scenarioName).",
  ).optional(),
  "properties": ScenarioPropertiesInput.describe("The properties of scenario.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Chaos/workspaces/scenarios. Registered at `@swamp/azure/chaos/workspace-scenario`. */
export const model = {
  type: "@swamp/azure/chaos/workspace-scenario",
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
        "Microsoft.Chaos/workspaces/scenarios as last read from Azure",
      schema: Scenario,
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
      description: "A workspace-scenario found by list, named from its ARM ID",
      schema: Scenario,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-scenario, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-None-Match": z.string().describe(
          "Use '*' to create the resource only if it does not exist. If the resource exists, the request fails with HTTP 412 and error code PreconditionFailed in the standard Azure error body. A failed condition starts no resource change or asynchronous operation. Omit both condition headers for an unconditional create or update. Other effective conditions must be honored if supported or rejected with 412 if they cannot be verified; they must not be silently ignored. This contract does not introduce entity-tag matching.",
        ).optional(),
        "If-Match": z.string().describe(
          "Use '*' to update the resource only if it exists. If the resource does not exist, the request fails with HTTP 412 and error code PreconditionFailed in the standard Azure error body. A failed condition starts no resource change or asynchronous operation. Omit both condition headers for an unconditional create or update. Other effective conditions must be honored if supported or rejected with 412 if they cannot be verified; they must not be silently ignored. This contract does not introduce entity-tag matching.",
        ).optional(),
      }),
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
      description: "Get a scenario.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-scenario is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a scenario.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-scenario resources; each is stored as an item named from its ARM ID. Operations: listAll.",
      arguments: z.object({
        listOperation: z.enum(["listAll"]).default("listAll")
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
