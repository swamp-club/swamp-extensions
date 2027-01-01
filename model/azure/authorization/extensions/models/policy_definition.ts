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

// Auto-generated extension model for @swamp/azure/authorization/policy-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/policyDefinitions.
 *
 * The policy definition.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyDefinitions/{policyDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyDefinitions/{policyDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyDefinitions/{policyDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyDefinitions",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "policyDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyDefinitions/{policyDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "policyDefinitionName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2016-04-01",
        null,
      ],
      [
        "properties",
        "2016-04-01",
        null,
      ],
      [
        "properties.policyType",
        "2016-04-01",
        null,
      ],
      [
        "properties.mode",
        "2016-12-01",
        null,
      ],
      [
        "properties.displayName",
        "2016-04-01",
        null,
      ],
      [
        "properties.description",
        "2016-04-01",
        null,
      ],
      [
        "properties.policyRule",
        "2016-04-01",
        null,
      ],
      [
        "properties.metadata",
        "2016-12-01",
        null,
      ],
      [
        "properties.parameters",
        "2016-12-01",
        null,
      ],
      [
        "properties.version",
        "2023-04-01",
        null,
      ],
      [
        "properties.versions",
        "2023-04-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.missingTokenAction",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.resultLifespan",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.endpointSettings",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.endpointSettings.kind",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.endpointSettings.details",
        "2025-03-01",
        null,
      ],
      [
        "properties.externalEvaluationEnforcementSettings.roleDefinitionIds",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ParameterDefinitionsValueMetadataInput = z.looseObject({
  "displayName": z.string().describe("The display name for the parameter.")
    .nullish(),
  "description": z.string().describe("The description of the parameter.")
    .nullish(),
  "strongType": z.string().describe(
    "Used when assigning the policy definition through the portal. Provides a context aware list of values for the user to choose from.",
  ).nullish(),
  "assignPermissions": z.boolean().describe(
    "Set to true to have Azure portal create role assignments on the resource ID or resource scope value of this parameter during policy assignment. This property is useful in case you wish to assign permissions outside the assignment scope.",
  ).nullish(),
});

const ParameterDefinitionsValueInput = z.object({
  "type": z.string().describe(
    "The data type of the parameter. Known values: String, Array, Object, Boolean, Integer, Float, DateTime.",
  ).nullish(),
  "allowedValues": z.array(z.unknown()).describe(
    "The allowed values for the parameter.",
  ).nullish(),
  "defaultValue": z.unknown().describe(
    "The default value for the parameter if no value is provided.",
  ).nullish(),
  "schema": z.unknown().describe(
    "Provides validation of parameter inputs during assignment using a self-defined JSON schema. This property is only supported for object-type parameters and follows the Json.NET Schema 2019-09 implementation. You can learn more about using schemas at https://json-schema.org/ and test draft schemas at https://www.jsonschemavalidator.net/.",
  ).nullish(),
  "metadata": ParameterDefinitionsValueMetadataInput.describe(
    "General metadata for the parameter.",
  ).nullish(),
});

const ExternalEvaluationEndpointSettingsInput = z.object({
  "kind": z.string().describe("The kind of the endpoint.").nullish(),
  "details": z.unknown().describe("The details of the endpoint.").nullish(),
});

const ExternalEvaluationEnforcementSettingsInput = z.object({
  "missingTokenAction": z.string().describe(
    "What to do when evaluating an enforcement policy that requires an external evaluation and the token is missing. Possible values are Audit and Deny and language expressions are supported.",
  ).nullish(),
  "resultLifespan": z.string().describe(
    "The lifespan of the endpoint invocation result after which it's no longer valid. Value is expected to follow the ISO 8601 duration format and language expressions are supported.",
  ).nullish(),
  "endpointSettings": ExternalEvaluationEndpointSettingsInput.describe(
    "The settings of an external endpoint providing evaluation results.",
  ).nullish(),
  "roleDefinitionIds": z.array(z.string()).describe(
    "An array of the role definition Ids the assignment's MSI will need in order to invoke the endpoint.",
  ).nullish(),
});

const PolicyDefinitionPropertiesInput = z.object({
  "policyType": z.string().describe(
    "The type of policy definition. Possible values are NotSpecified, BuiltIn, Custom, and Static. Known values: NotSpecified, BuiltIn, Custom, Static.",
  ).nullish(),
  "mode": z.string().describe(
    "The policy definition mode. Some examples are All, Indexed, Microsoft.KeyVault.Data.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy definition.",
  ).nullish(),
  "description": z.string().describe("The policy definition description.")
    .nullish(),
  "policyRule": z.unknown().describe("The policy rule.").nullish(),
  "metadata": z.unknown().describe(
    "The policy definition metadata.  Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValueInput.nullable())
    .describe(
      "The parameter definitions for parameters used in the policy rule. The keys are the parameter names.",
    ).nullish(),
  "version": z.string().describe(
    "The policy definition version in #.#.# format.",
  ).nullish(),
  "versions": z.array(z.string()).describe(
    "A list of available versions for this policy definition.",
  ).nullish(),
  "externalEvaluationEnforcementSettings":
    ExternalEvaluationEnforcementSettingsInput.describe(
      "The details of the source of external evaluation results required by the policy during enforcement evaluation.",
    ).nullish(),
});

const ParameterDefinitionsValueMetadataCreate: z.ZodType = z.looseObject({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "strongType": z.string().nullish(),
  "assignPermissions": z.boolean().nullish(),
});

const ParameterDefinitionsValueCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "allowedValues": z.array(z.unknown()).nullish(),
  "defaultValue": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "metadata": ParameterDefinitionsValueMetadataCreate.nullish(),
});

const ExternalEvaluationEndpointSettingsCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "details": z.unknown().nullish(),
});

const ExternalEvaluationEnforcementSettingsCreate: z.ZodType = z.object({
  "missingTokenAction": z.string().nullish(),
  "resultLifespan": z.string().nullish(),
  "endpointSettings": ExternalEvaluationEndpointSettingsCreate.nullish(),
  "roleDefinitionIds": z.array(z.string()).nullish(),
});

const PolicyDefinitionPropertiesCreate: z.ZodType = z.object({
  "policyType": z.string().nullish(),
  "mode": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "policyRule": z.unknown().nullish(),
  "metadata": z.unknown().nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValueCreate.nullable())
    .nullish(),
  "version": z.string().nullish(),
  "versions": z.array(z.string()).nullish(),
  "externalEvaluationEnforcementSettings":
    ExternalEvaluationEnforcementSettingsCreate.nullish(),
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

const ParameterDefinitionsValueMetadata = z.looseObject({
  "displayName": z.string().describe("The display name for the parameter.")
    .nullish(),
  "description": z.string().describe("The description of the parameter.")
    .nullish(),
  "strongType": z.string().describe(
    "Used when assigning the policy definition through the portal. Provides a context aware list of values for the user to choose from.",
  ).nullish(),
  "assignPermissions": z.boolean().describe(
    "Set to true to have Azure portal create role assignments on the resource ID or resource scope value of this parameter during policy assignment. This property is useful in case you wish to assign permissions outside the assignment scope.",
  ).nullish(),
});

const ParameterDefinitionsValue = z.looseObject({
  "type": z.string().describe("The data type of the parameter.").nullish(),
  "allowedValues": z.array(z.unknown()).describe(
    "The allowed values for the parameter.",
  ).nullish(),
  "defaultValue": z.unknown().describe(
    "The default value for the parameter if no value is provided.",
  ).nullish(),
  "schema": z.unknown().describe(
    "Provides validation of parameter inputs during assignment using a self-defined JSON schema. This property is only supported for object-type parameters and follows the Json.NET Schema 2019-09 implementation. You can learn more about using schemas at https://json-schema.org/ and test draft schemas at https://www.jsonschemavalidator.net/.",
  ).nullish(),
  "metadata": ParameterDefinitionsValueMetadata.describe(
    "General metadata for the parameter.",
  ).nullish(),
});

const ExternalEvaluationEndpointSettings = z.looseObject({
  "kind": z.string().describe("The kind of the endpoint.").nullish(),
  "details": z.unknown().describe("The details of the endpoint.").nullish(),
});

const ExternalEvaluationEnforcementSettings = z.looseObject({
  "missingTokenAction": z.string().describe(
    "What to do when evaluating an enforcement policy that requires an external evaluation and the token is missing. Possible values are Audit and Deny and language expressions are supported.",
  ).nullish(),
  "resultLifespan": z.string().describe(
    "The lifespan of the endpoint invocation result after which it's no longer valid. Value is expected to follow the ISO 8601 duration format and language expressions are supported.",
  ).nullish(),
  "endpointSettings": ExternalEvaluationEndpointSettings.describe(
    "The settings of an external endpoint providing evaluation results.",
  ).nullish(),
  "roleDefinitionIds": z.array(z.string()).describe(
    "An array of the role definition Ids the assignment's MSI will need in order to invoke the endpoint.",
  ).nullish(),
});

const PolicyDefinitionProperties = z.looseObject({
  "policyType": z.string().describe(
    "The type of policy definition. Possible values are NotSpecified, BuiltIn, Custom, and Static.",
  ).nullish(),
  "mode": z.string().describe(
    "The policy definition mode. Some examples are All, Indexed, Microsoft.KeyVault.Data.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy definition.",
  ).nullish(),
  "description": z.string().describe("The policy definition description.")
    .nullish(),
  "policyRule": z.unknown().describe("The policy rule.").nullish(),
  "metadata": z.unknown().describe(
    "The policy definition metadata.  Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValue.nullable())
    .describe(
      "The parameter definitions for parameters used in the policy rule. The keys are the parameter names.",
    ).nullish(),
  "version": z.string().describe(
    "The policy definition version in #.#.# format.",
  ).nullish(),
  "versions": z.array(z.string()).describe(
    "A list of available versions for this policy definition.",
  ).nullish(),
  "externalEvaluationEnforcementSettings": ExternalEvaluationEnforcementSettings
    .describe(
      "The details of the source of external evaluation results required by the policy during enforcement evaluation.",
    ).nullish(),
});

const PolicyDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the policy definition to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyDefinitionProperties.describe(
    "The policy definition properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyDefinitionPropertiesCreate.nullish(),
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
    "Name of the policy-definition (path parameter policyDefinitionName).",
  ).optional(),
  "properties": PolicyDefinitionPropertiesInput.describe(
    "The policy definition properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/policyDefinitions. Registered at `@swamp/azure/authorization/policy-definition`. */
export const model = {
  type: "@swamp/azure/authorization/policy-definition",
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
        "Microsoft.Authorization/policyDefinitions as last read from Azure",
      schema: PolicyDefinition,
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
      description: "A policy-definition found by list, named from its ARM ID",
      schema: PolicyDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the policy-definition, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves the policy definition in the given subscription with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the policy-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "This operation deletes the policy definition in the given subscription with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List policy-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atExactScope()', 'policyType -eq {value}' or 'category eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atExactScope() is provided, the returned list only includes all policy definitions that at the given scope. If $filter='policyType -eq {value}' is provided, the returned list only includes all policy definitions whose type match the {value}. Possible policyType values are NotSpecified, BuiltIn, Custom, and Static. If $filter='category -eq {value}' is provided, the returned list only includes all policy definitions whose category match the {value}.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return. When the $top filter is not provided, it will return 500 records.",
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
