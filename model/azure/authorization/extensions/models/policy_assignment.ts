// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/authorization/policy-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/policyAssignments.
 *
 * The policy assignment.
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
      "/{scope}/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}",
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
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}",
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
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}",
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
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}",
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
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "policyAssignments",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}",
    "pathParams": {
      "scope": "scope",
      "policyAssignmentName": "name",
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
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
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
        "properties.displayName",
        "2016-04-01",
        null,
      ],
      [
        "properties.policyDefinitionId",
        "2016-04-01",
        null,
      ],
      [
        "properties.definitionVersion",
        "2023-04-01",
        null,
      ],
      [
        "properties.notScopes",
        "2018-03-01",
        null,
      ],
      [
        "properties.parameters",
        "2016-12-01",
        null,
      ],
      [
        "properties.description",
        "2016-12-01",
        null,
      ],
      [
        "properties.metadata",
        "2018-03-01",
        null,
      ],
      [
        "properties.enforcementMode",
        "2019-06-01",
        null,
      ],
      [
        "properties.nonComplianceMessages",
        "2020-09-01",
        null,
      ],
      [
        "properties.nonComplianceMessages[].message",
        "2020-09-01",
        null,
      ],
      [
        "properties.nonComplianceMessages[].policyDefinitionReferenceId",
        "2020-09-01",
        null,
      ],
      [
        "properties.resourceSelectors",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].kind",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].in",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].notIn",
        "2022-06-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].progress",
        "2026-06-01",
        null,
      ],
      [
        "properties.overrides",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].kind",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].value",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].selectors",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].selectors[].kind",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].selectors[].in",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].selectors[].notIn",
        "2022-06-01",
        null,
      ],
      [
        "properties.overrides[].selectors[].progress",
        "2026-06-01",
        null,
      ],
      [
        "properties.assignmentType",
        "2024-04-01",
        null,
      ],
      [
        "properties.selfServeExemptionSettings",
        "2025-11-01",
        null,
      ],
      [
        "properties.selfServeExemptionSettings.enabled",
        "2025-03-01",
        null,
      ],
      [
        "properties.selfServeExemptionSettings.policyDefinitionReferenceIds",
        "2025-03-01",
        null,
      ],
      [
        "location",
        "2018-05-01",
        null,
      ],
      [
        "identity",
        "2018-05-01",
        null,
      ],
      [
        "identity.type",
        "2018-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ParameterValuesValueInput = z.object({
  "value": z.unknown().describe("The value of the parameter.").nullish(),
});

const NonComplianceMessageInput = z.object({
  "message": z.string().describe(
    "A message that describes why a resource is non-compliant with the policy. This is shown in 'deny' error messages and on resource's non-compliant compliance results.",
  ),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID within a policy set definition the message is intended for. This is only applicable if the policy assignment assigns a policy set definition. If this is not provided the message applies to all policies assigned by this policy assignment.",
  ).nullish(),
});

const SelectorInput = z.object({
  "kind": z.string().describe(
    "The selector kind. Known values: resourceLocation, resourceType, resourceWithoutLocation, policyDefinitionReferenceId, resourceRolloutPercentage, userPrincipalId, groupPrincipalId.",
  ).nullish(),
  "in": z.array(z.string()).describe("The list of values to filter in.")
    .nullish(),
  "notIn": z.array(z.string()).describe("The list of values to filter out.")
    .nullish(),
  "progress": z.number().int().describe(
    "The percent of total resources that will be governed by the policy.",
  ).nullish(),
});

const ResourceSelectorInput = z.object({
  "name": z.string().describe("The name of the resource selector.").nullish(),
  "selectors": z.array(SelectorInput).describe(
    "The list of the selector expressions.",
  ).nullish(),
});

const OverrideInput = z.object({
  "kind": z.string().describe(
    "The override kind. Known values: policyEffect, definitionVersion.",
  ).nullish(),
  "value": z.string().describe("The value to override the policy property.")
    .nullish(),
  "selectors": z.array(SelectorInput).describe(
    "The list of the selector expressions.",
  ).nullish(),
});

const SelfServeExemptionSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether self-serve exemption is enabled.",
  ).nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference IDs for self-serve exemption.",
  ).nullish(),
});

const PolicyAssignmentPropertiesInput = z.object({
  "displayName": z.string().describe(
    "The display name of the policy assignment.",
  ).nullish(),
  "policyDefinitionId": z.string().describe(
    "The ID of the policy definition or policy set definition being assigned.",
  ).nullish(),
  "definitionVersion": z.string().describe(
    "The version of the policy definition to use.",
  ).nullish(),
  "notScopes": z.array(z.string()).describe("The policy's excluded scopes.")
    .nullish(),
  "parameters": z.record(z.string(), ParameterValuesValueInput.nullable())
    .describe(
      "The parameter values for the assigned policy rule. The keys are the parameter names.",
    ).nullish(),
  "description": z.string().describe(
    "This message will be part of response in case of policy violation.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The policy assignment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "enforcementMode": z.string().describe(
    "The policy assignment enforcement mode. Possible values are Default, DoNotEnforce, and Enroll Known values: Default, DoNotEnforce, Enroll.",
  ).nullish(),
  "nonComplianceMessages": z.array(NonComplianceMessageInput).describe(
    "The messages that describe why a resource is non-compliant with the policy.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelectorInput).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
  "overrides": z.array(OverrideInput).describe(
    "The policy property value override.",
  ).nullish(),
  "assignmentType": z.string().describe(
    "The type of policy assignment. Possible values are NotSpecified, System, SystemHidden, and Custom. Immutable. Known values: NotSpecified, System, SystemHidden, Custom.",
  ).nullish(),
  "selfServeExemptionSettings": SelfServeExemptionSettingsInput.describe(
    "The self-serve exemption settings for the policy assignment.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "UserAssigned", "None"]).describe(
    "The identity type. This is the only required field when adding a system or user assigned identity to a resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The user identity associated with the policy. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ParameterValuesValueCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
});

const NonComplianceMessageCreate: z.ZodType = z.object({
  "message": z.string().nullish(),
  "policyDefinitionReferenceId": z.string().nullish(),
});

const SelectorCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "in": z.array(z.string()).nullish(),
  "notIn": z.array(z.string()).nullish(),
  "progress": z.number().int().nullish(),
});

const ResourceSelectorCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "selectors": z.array(SelectorCreate).nullish(),
});

const OverrideCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "value": z.string().nullish(),
  "selectors": z.array(SelectorCreate).nullish(),
});

const SelfServeExemptionSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).nullish(),
});

const PolicyAssignmentPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "policyDefinitionId": z.string().nullish(),
  "definitionVersion": z.string().nullish(),
  "notScopes": z.array(z.string()).nullish(),
  "parameters": z.record(z.string(), ParameterValuesValueCreate.nullable())
    .nullish(),
  "description": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "enforcementMode": z.string().nullish(),
  "nonComplianceMessages": z.array(NonComplianceMessageCreate).nullish(),
  "resourceSelectors": z.array(ResourceSelectorCreate).nullish(),
  "overrides": z.array(OverrideCreate).nullish(),
  "assignmentType": z.string().nullish(),
  "selfServeExemptionSettings": SelfServeExemptionSettingsCreate.nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const SelectorUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "in": z.array(z.string()).nullish(),
  "notIn": z.array(z.string()).nullish(),
  "progress": z.number().int().nullish(),
});

const ResourceSelectorUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "selectors": z.array(SelectorUpdate).nullish(),
});

const OverrideUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "value": z.string().nullish(),
  "selectors": z.array(SelectorUpdate).nullish(),
});

const SelfServeExemptionSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).nullish(),
});

const PolicyAssignmentUpdatePropertiesUpdate: z.ZodType = z.object({
  "resourceSelectors": z.array(ResourceSelectorUpdate).nullish(),
  "overrides": z.array(OverrideUpdate).nullish(),
  "selfServeExemptionSettings": SelfServeExemptionSettingsUpdate.nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
  ).nullish(),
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

const ParameterValuesValue = z.looseObject({
  "value": z.unknown().describe("The value of the parameter.").nullish(),
});

const NonComplianceMessage = z.looseObject({
  "message": z.string().describe(
    "A message that describes why a resource is non-compliant with the policy. This is shown in 'deny' error messages and on resource's non-compliant compliance results.",
  ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID within a policy set definition the message is intended for. This is only applicable if the policy assignment assigns a policy set definition. If this is not provided the message applies to all policies assigned by this policy assignment.",
  ).nullish(),
});

const Selector = z.looseObject({
  "kind": z.string().describe("The selector kind.").nullish(),
  "in": z.array(z.string()).describe("The list of values to filter in.")
    .nullish(),
  "notIn": z.array(z.string()).describe("The list of values to filter out.")
    .nullish(),
  "progress": z.number().int().describe(
    "The percent of total resources that will be governed by the policy.",
  ).nullish(),
});

const ResourceSelector = z.looseObject({
  "name": z.string().describe("The name of the resource selector.").nullish(),
  "selectors": z.array(Selector).describe(
    "The list of the selector expressions.",
  ).nullish(),
});

const Override = z.looseObject({
  "kind": z.string().describe("The override kind.").nullish(),
  "value": z.string().describe("The value to override the policy property.")
    .nullish(),
  "selectors": z.array(Selector).describe(
    "The list of the selector expressions.",
  ).nullish(),
});

const SelfServeExemptionSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether self-serve exemption is enabled.",
  ).nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference IDs for self-serve exemption.",
  ).nullish(),
});

const PolicyAssignmentProperties = z.looseObject({
  "displayName": z.string().describe(
    "The display name of the policy assignment.",
  ).nullish(),
  "policyDefinitionId": z.string().describe(
    "The ID of the policy definition or policy set definition being assigned.",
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
  "scope": z.string().describe("The scope for the policy assignment.")
    .nullish(),
  "notScopes": z.array(z.string()).describe("The policy's excluded scopes.")
    .nullish(),
  "parameters": z.record(z.string(), ParameterValuesValue.nullable()).describe(
    "The parameter values for the assigned policy rule. The keys are the parameter names.",
  ).nullish(),
  "description": z.string().describe(
    "This message will be part of response in case of policy violation.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The policy assignment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "enforcementMode": z.string().describe(
    "The policy assignment enforcement mode. Possible values are Default, DoNotEnforce, and Enroll",
  ).nullish(),
  "nonComplianceMessages": z.array(NonComplianceMessage).describe(
    "The messages that describe why a resource is non-compliant with the policy.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelector).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
  "overrides": z.array(Override).describe("The policy property value override.")
    .nullish(),
  "assignmentType": z.string().describe(
    "The type of policy assignment. Possible values are NotSpecified, System, SystemHidden, and Custom. Immutable.",
  ).nullish(),
  "instanceId": z.string().describe(
    "The instance ID of the policy assignment. This ID only and always changes when the assignment is deleted and recreated.",
  ).nullish(),
  "selfServeExemptionSettings": SelfServeExemptionSettings.describe(
    "The self-serve exemption settings for the policy assignment.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the resource identity.  This property will only be provided for a system assigned identity",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the resource identity.  This property will only be provided for a system assigned identity",
  ).nullish(),
  "type": z.string().describe(
    "The identity type. This is the only required field when adding a system or user assigned identity to a resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The user identity associated with the policy. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const PolicyAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the policy assignment to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyAssignmentProperties.describe(
    "Properties for the policy assignment.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the policy assignment. Only required when utilizing managed identity.",
  ).nullish(),
  "identity": Identity.describe(
    "The managed identity associated with the policy assignment.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyAssignmentPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PolicyAssignmentUpdatePropertiesUpdate.nullish(),
  "location": z.string().nullish(),
  "identity": IdentityUpdate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this policy-assignment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the policy-assignment (path parameter policyAssignmentName).",
  ).optional(),
  "properties": z.object({
    "displayName": z.string().describe(
      "The display name of the policy assignment.",
    ).nullish(),
    "policyDefinitionId": z.string().describe(
      "The ID of the policy definition or policy set definition being assigned.",
    ).nullish(),
    "definitionVersion": z.string().describe(
      "The version of the policy definition to use.",
    ).nullish(),
    "notScopes": z.array(z.string()).describe("The policy's excluded scopes.")
      .nullish(),
    "parameters": z.record(z.string(), ParameterValuesValueInput.nullable())
      .describe(
        "The parameter values for the assigned policy rule. The keys are the parameter names.",
      ).nullish(),
    "description": z.string().describe(
      "This message will be part of response in case of policy violation.",
    ).nullish(),
    "metadata": z.unknown().describe(
      "The policy assignment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
    ).nullish(),
    "enforcementMode": z.string().describe(
      "The policy assignment enforcement mode. Possible values are Default, DoNotEnforce, and Enroll Known values: Default, DoNotEnforce, Enroll.",
    ).nullish(),
    "nonComplianceMessages": z.array(NonComplianceMessageInput).describe(
      "The messages that describe why a resource is non-compliant with the policy.",
    ).nullish(),
    "resourceSelectors": z.array(ResourceSelectorInput).describe(
      "The resource selector list to filter policies by resource properties.",
    ).nullish(),
    "overrides": z.array(OverrideInput).describe(
      "The policy property value override.",
    ).nullish(),
    "assignmentType": z.string().describe(
      "The type of policy assignment. Possible values are NotSpecified, System, SystemHidden, and Custom. Immutable. Known values: NotSpecified, System, SystemHidden, Custom.",
    ).nullish(),
    "selfServeExemptionSettings": SelfServeExemptionSettingsInput.describe(
      "The self-serve exemption settings for the policy assignment.",
    ).nullish(),
  }).describe("Properties for the policy assignment.").nullish(),
  "location": z.string().describe(
    "The location of the policy assignment. Only required when utilizing managed identity.",
  ).nullish(),
  "identity": IdentityInput.describe(
    "The managed identity associated with the policy assignment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/policyAssignments. Registered at `@swamp/azure/authorization/policy-assignment`. */
export const model = {
  type: "@swamp/azure/authorization/policy-assignment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Authorization/policyAssignments as last read from Azure",
      schema: PolicyAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the policy-assignment, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves a single policy assignment, given its name and the scope it was created at.",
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
        "Refresh stored state from Azure; records notFound when the policy-assignment is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This operation updates a policy assignment with the given scope and name. Policy assignments apply to all resources contained within their scope. For example, when you assign a policy at resource group scope, that policy applies to all resources in the group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "This operation deletes a policy assignment, given its name and the scope it was created in. The scope of a policy assignment is the part of its ID preceding '/providers/Microsoft.Authorization/policyAssignments/{policyAssignmentName}'.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
