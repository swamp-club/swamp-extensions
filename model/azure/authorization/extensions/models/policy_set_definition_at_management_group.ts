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

// Auto-generated extension model for @swamp/azure/authorization/policy-set-definition-at-management-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/policySetDefinitions.
 *
 * The policy set definition.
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
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policySetDefinitions/{policySetDefinitionName}",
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
      "2017-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policySetDefinitions/{policySetDefinitionName}",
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
      "2017-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policySetDefinitions/{policySetDefinitionName}",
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
      "2017-06-01-preview",
    ],
  },
  "list:listByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policySetDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2017-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "policySetDefinitions",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policySetDefinitions/{policySetDefinitionName}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "policySetDefinitionName": "name",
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
      "2017-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2018-03-01",
        null,
      ],
      [
        "properties.policyType",
        "2018-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2018-03-01",
        null,
      ],
      [
        "properties.description",
        "2018-03-01",
        null,
      ],
      [
        "properties.metadata",
        "2018-03-01",
        null,
      ],
      [
        "properties.parameters",
        "2018-03-01",
        null,
      ],
      [
        "properties.policyDefinitions",
        "2018-03-01",
        null,
      ],
      [
        "properties.policyDefinitions[].policyDefinitionId",
        "2018-03-01",
        null,
      ],
      [
        "properties.policyDefinitions[].definitionVersion",
        "2023-04-01",
        null,
      ],
      [
        "properties.policyDefinitions[].parameters",
        "2018-03-01",
        null,
      ],
      [
        "properties.policyDefinitions[].policyDefinitionReferenceId",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitions[].groupNames",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups[].name",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups[].displayName",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups[].category",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups[].description",
        "2019-09-01",
        null,
      ],
      [
        "properties.policyDefinitionGroups[].additionalMetadataId",
        "2019-09-01",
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

const ParameterValuesValueInput = z.object({
  "value": z.unknown().describe("The value of the parameter.").nullish(),
});

const PolicyDefinitionReferenceInput = z.object({
  "policyDefinitionId": z.string().describe(
    "The ID of the policy definition or policy set definition.",
  ),
  "definitionVersion": z.string().describe(
    "The version of the policy definition to use.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterValuesValueInput.nullable())
    .describe(
      "The parameter values for the referenced policy rule. The keys are the parameter names.",
    ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "A unique id (within the policy set definition) for this policy definition reference.",
  ).nullish(),
  "groupNames": z.array(z.string()).describe(
    "The name of the groups that this policy definition reference belongs to.",
  ).nullish(),
});

const PolicyDefinitionGroupInput = z.object({
  "name": z.string().describe("The name of the group."),
  "displayName": z.string().describe("The group's display name.").nullish(),
  "category": z.string().describe("The group's category.").nullish(),
  "description": z.string().describe("The group's description.").nullish(),
  "additionalMetadataId": z.string().describe(
    "A resource ID of a resource that contains additional metadata about the group.",
  ).nullish(),
});

const PolicySetDefinitionPropertiesInput = z.object({
  "policyType": z.string().describe(
    "The type of policy set definition. Possible values are NotSpecified, BuiltIn, Custom, and Static. Known values: NotSpecified, BuiltIn, Custom, Static.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy set definition.",
  ).nullish(),
  "description": z.string().describe("The policy set definition description.")
    .nullish(),
  "metadata": z.unknown().describe(
    "The policy set definition metadata.  Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValueInput.nullable())
    .describe(
      "The policy set definition parameters that can be used in policy definition references.",
    ).nullish(),
  "policyDefinitions": z.array(PolicyDefinitionReferenceInput).describe(
    "An array of policy definition references.",
  ),
  "policyDefinitionGroups": z.array(PolicyDefinitionGroupInput).describe(
    "The metadata describing groups of policy definition references within the policy set definition.",
  ).nullish(),
  "version": z.string().describe(
    "The policy set definition version in #.#.# format.",
  ).nullish(),
  "versions": z.array(z.string()).describe(
    "A list of available versions for this policy set definition.",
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

const ParameterValuesValueCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
});

const PolicyDefinitionReferenceCreate: z.ZodType = z.object({
  "policyDefinitionId": z.string().nullish(),
  "definitionVersion": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterValuesValueCreate.nullable())
    .nullish(),
  "policyDefinitionReferenceId": z.string().nullish(),
  "groupNames": z.array(z.string()).nullish(),
});

const PolicyDefinitionGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "category": z.string().nullish(),
  "description": z.string().nullish(),
  "additionalMetadataId": z.string().nullish(),
});

const PolicySetDefinitionPropertiesCreate: z.ZodType = z.object({
  "policyType": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValueCreate.nullable())
    .nullish(),
  "policyDefinitions": z.array(PolicyDefinitionReferenceCreate).nullish(),
  "policyDefinitionGroups": z.array(PolicyDefinitionGroupCreate).nullish(),
  "version": z.string().nullish(),
  "versions": z.array(z.string()).nullish(),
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

const ParameterValuesValue = z.looseObject({
  "value": z.unknown().describe("The value of the parameter.").nullish(),
});

const PolicyDefinitionReference = z.looseObject({
  "policyDefinitionId": z.string().describe(
    "The ID of the policy definition or policy set definition.",
  ).nullish(),
  "definitionVersion": z.string().describe(
    "The version of the policy definition to use.",
  ).nullish(),
  "latestDefinitionVersion": z.string().describe(
    "The latest version of the policy definition available. This is only present if requested via the $expand query parameter.",
  ).nullish(),
  "effectiveDefinitionVersion": z.string().describe(
    "The effective version of the policy definition in use. This is only present if requested via the $expand query parameter.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterValuesValue.nullable()).describe(
    "The parameter values for the referenced policy rule. The keys are the parameter names.",
  ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "A unique id (within the policy set definition) for this policy definition reference.",
  ).nullish(),
  "groupNames": z.array(z.string()).describe(
    "The name of the groups that this policy definition reference belongs to.",
  ).nullish(),
});

const PolicyDefinitionGroup = z.looseObject({
  "name": z.string().describe("The name of the group.").nullish(),
  "displayName": z.string().describe("The group's display name.").nullish(),
  "category": z.string().describe("The group's category.").nullish(),
  "description": z.string().describe("The group's description.").nullish(),
  "additionalMetadataId": z.string().describe(
    "A resource ID of a resource that contains additional metadata about the group.",
  ).nullish(),
});

const PolicySetDefinitionProperties = z.looseObject({
  "policyType": z.string().describe(
    "The type of policy set definition. Possible values are NotSpecified, BuiltIn, Custom, and Static.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy set definition.",
  ).nullish(),
  "description": z.string().describe("The policy set definition description.")
    .nullish(),
  "metadata": z.unknown().describe(
    "The policy set definition metadata.  Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionsValue.nullable())
    .describe(
      "The policy set definition parameters that can be used in policy definition references.",
    ).nullish(),
  "policyDefinitions": z.array(PolicyDefinitionReference).describe(
    "An array of policy definition references.",
  ).nullish(),
  "policyDefinitionGroups": z.array(PolicyDefinitionGroup).describe(
    "The metadata describing groups of policy definition references within the policy set definition.",
  ).nullish(),
  "version": z.string().describe(
    "The policy set definition version in #.#.# format.",
  ).nullish(),
  "versions": z.array(z.string()).describe(
    "A list of available versions for this policy set definition.",
  ).nullish(),
});

const PolicySetDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the policy set definition to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicySetDefinitionProperties.describe(
    "The policy set definition properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicySetDefinitionPropertiesCreate.nullish(),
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
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "name": z.string().describe(
    "Name of the policy-set-definition-at-management-group (path parameter policySetDefinitionName).",
  ).optional(),
  "properties": PolicySetDefinitionPropertiesInput.describe(
    "The policy set definition properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/policySetDefinitions. Registered at `@swamp/azure/authorization/policy-set-definition-at-management-group`. */
export const model = {
  type: "@swamp/azure/authorization/policy-set-definition-at-management-group",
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
        "Microsoft.Authorization/policySetDefinitions as last read from Azure",
      schema: PolicySetDefinition,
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
        "A policy-set-definition-at-management-group found by list, named from its ARM ID",
      schema: PolicySetDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the policy-set-definition-at-management-group, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves the policy set definition in the given management group with the given name.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the policy-set-definition-at-management-group is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "This operation deletes the policy set definition in the given management group with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List policy-set-definition-at-management-group resources; each is stored as an item named from its ARM ID. Operations: listByManagementGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByManagementGroup"]).default(
          "listByManagementGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atExactScope()', 'policyType -eq {value}' or 'category eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atExactScope() is provided, the returned list only includes all policy set definitions that at the given scope. If $filter='policyType -eq {value}' is provided, the returned list only includes all policy set definitions whose type match the {value}. Possible policyType values are NotSpecified, BuiltIn, Custom, and Static. If $filter='category -eq {value}' is provided, the returned list only includes all policy set definitions whose category match the {value}.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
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
