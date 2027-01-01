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

// Auto-generated extension model for @swamp/azure/chaos/scenario-template-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/scenarioTemplates/versions.
 *
 * Model that represents a single published version of a scenario template. A published version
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
      "/providers/Microsoft.Chaos/scenarioTemplates/{scenarioTemplateName}/versions/{version}",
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
      "/providers/Microsoft.Chaos/scenarioTemplates/{scenarioTemplateName}/versions",
    "lro": false,
    "query": [],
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
    "resourceType": "scenarioTemplates/versions",
    "instancePath":
      "/providers/Microsoft.Chaos/scenarioTemplates/{scenarioTemplateName}/versions/{version}",
    "pathParams": {
      "scenarioTemplateName": "scenarioTemplateName",
      "version": "name",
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

const ScenarioTemplateVersionProperties = z.looseObject({
  "displayName": z.string().describe("Localized display name of the template.")
    .nullish(),
  "description": z.string().describe(
    "Description of what the template does, and what resilience question it answers.",
  ).nullish(),
  "parameters": z.array(ScenarioParameter).describe(
    "Parameter definitions the template accepts. Values are supplied when the scenario created\nfrom this template is configured, and are referenced from an action through the\n`%%\\{parameters.\\<name\\>\\}%%` macro.",
  ).nullish(),
  "actions": z.array(ScenarioAction).describe(
    "The actions that define the template's orchestration. These are the same model a scenario\npublishes, and carry unresolved `%%\\{...\\}%%` macros; the macros are substituted when the\nscenario runs, not when it is read or created.\n\nThree macro namespaces may appear:\n\n- `%%\\{parameters.\\<name\\>\\}%%` — resolves from the parameter values supplied when the\nscenario is configured. The accepted names are declared by `parameters`.\n- `%%\\{resourceTargeting.include.\\<dimension\\>\\}%%` — resolves from the resource targeting\nof the scenario's configuration (for example `zones`, `locations`). The template does not\ndeclare these; they are dimensions of the configuration supplied at run time.\n- `%%\\{filters.\\<dimension\\>\\}%%` — deprecated spelling of `resourceTargeting.include.`,\nretained only so that superseded template versions keep resolving. Do not depend on it;\nthe newest version of every template uses `resourceTargeting.include.`.\n\nAn action's `failureBehavior` overrides the template-wide `failureBehavior` for that action\nalone; an action that does not carry one inherits the template-wide value.",
  ).nullish(),
  "failureBehavior": z.string().describe(
    "Template-wide default for how a scenario run reacts when one of this template's actions\nfails. An action that does not carry its own `failureBehavior` inherits this value; when\nneither is present the effective behavior is `Stop`.\n\nA scenario created from this template takes this policy with the rest of the template's\nstructure, so it is also the scenario's resolved `failureBehavior`. Template versions\npublished before this policy existed do not carry one and report it as absent, which the\nrun resolves as `Stop`.",
  ).nullish(),
});

const ScenarioTemplateVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The version of the scenario template, for example 1.2.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScenarioTemplateVersionProperties.describe(
    "The properties of the scenario template version.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scenarioTemplateName": z.string().describe(
    "Path parameter scenarioTemplateName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the scenario-template-version (path parameter version).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/scenarioTemplates/versions. Registered at `@swamp/azure/chaos/scenario-template-version`. */
export const model = {
  type: "@swamp/azure/chaos/scenario-template-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scenarioTemplateName, name",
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
        "Microsoft.Chaos/scenarioTemplates/versions as last read from Azure",
      schema: ScenarioTemplateVersion,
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
        "A scenario-template-version found by list, named from its ARM ID",
      schema: ScenarioTemplateVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a single published version of a scenario template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scenario-template-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List scenario-template-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
