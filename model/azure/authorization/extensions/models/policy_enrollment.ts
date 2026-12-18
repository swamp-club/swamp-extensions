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

// Auto-generated extension model for @swamp/azure/authorization/policy-enrollment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/policyEnrollments.
 *
 * The policy enrollment.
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
      "/{scope}/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "policyEnrollments",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}",
    "pathParams": {
      "scope": "scope",
      "policyEnrollmentName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.resourceSelectors[].selectors[].progress",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const PolicyEnrollmentPropertiesInput = z.object({
  "policyAssignmentId": z.string().describe(
    "The ID of the policy assignment that is being enrolled.",
  ),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference IDs for policy definitions in an assigned policy set definition.\nThese IDs correspond to a subset of `policyDefinitions[*].policyDefinitionReferenceId` in the policy set definition.\nWhen specified and not empty, only the referenced policy definitions will be enrolled to. Otherwise, the entire policy set is enrolled to",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy enrollment.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the policy enrollment.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The policy enrollment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "assignmentScopeValidation": z.string().describe(
    "The option whether to validate the enrollment is at or under the assignment scope. Known values: Default, DoNotValidate.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelectorInput).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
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

const PolicyEnrollmentPropertiesCreate: z.ZodType = z.object({
  "policyAssignmentId": z.string().nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "assignmentScopeValidation": z.string().nullish(),
  "resourceSelectors": z.array(ResourceSelectorCreate).nullish(),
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

const PolicyEnrollmentUpdatePropertiesUpdate: z.ZodType = z.object({
  "assignmentScopeValidation": z.string().nullish(),
  "resourceSelectors": z.array(ResourceSelectorUpdate).nullish(),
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

const PolicyEnrollmentProperties = z.looseObject({
  "policyAssignmentId": z.string().describe(
    "The ID of the policy assignment that is being enrolled.",
  ).nullish(),
  "policyAssignmentInstanceId": z.string().describe(
    "The policy assignment instance ID associated with this enrollment.\nThe value is set to the instance ID of the policy assignment the policyAssignmentId references when the enrollment is created or updated.\nThe format is a GUID string.",
  ).nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference IDs for policy definitions in an assigned policy set definition.\nThese IDs correspond to a subset of `policyDefinitions[*].policyDefinitionReferenceId` in the policy set definition.\nWhen specified and not empty, only the referenced policy definitions will be enrolled to. Otherwise, the entire policy set is enrolled to",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy enrollment.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the policy enrollment.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The policy enrollment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "assignmentScopeValidation": z.string().describe(
    "The option whether to validate the enrollment is at or under the assignment scope.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelector).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
});

const PolicyEnrollment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the policy enrollment.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyEnrollmentProperties.describe(
    "The properties of the policy enrollment.",
  ).nullish(),
  "eTag": z.string().describe("The ETag for the policy enrollment.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyEnrollmentPropertiesCreate.nullish(),
  "eTag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PolicyEnrollmentUpdatePropertiesUpdate.nullish(),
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
    "Resource ID this policy-enrollment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the policy-enrollment (path parameter policyEnrollmentName).",
  ).optional(),
  "properties": z.object({
    "policyAssignmentId": z.string().describe(
      "The ID of the policy assignment that is being enrolled.",
    ).nullish(),
    "policyDefinitionReferenceIds": z.array(z.string()).describe(
      "The policy definition reference IDs for policy definitions in an assigned policy set definition.\nThese IDs correspond to a subset of `policyDefinitions[*].policyDefinitionReferenceId` in the policy set definition.\nWhen specified and not empty, only the referenced policy definitions will be enrolled to. Otherwise, the entire policy set is enrolled to",
    ).nullish(),
    "displayName": z.string().describe(
      "The display name of the policy enrollment.",
    ).nullish(),
    "description": z.string().describe(
      "The description of the policy enrollment.",
    ).nullish(),
    "metadata": z.unknown().describe(
      "The policy enrollment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
    ).nullish(),
    "assignmentScopeValidation": z.string().describe(
      "The option whether to validate the enrollment is at or under the assignment scope. Known values: Default, DoNotValidate.",
    ).nullish(),
    "resourceSelectors": z.array(ResourceSelectorInput).describe(
      "The resource selector list to filter policies by resource properties.",
    ).nullish(),
  }).describe("The properties of the policy enrollment.").nullish(),
  "eTag": z.string().describe("The ETag for the policy enrollment.").nullish(),
});

/** Swamp extension model for Microsoft.Authorization/policyEnrollments. Registered at `@swamp/azure/authorization/policy-enrollment`. */
export const model = {
  type: "@swamp/azure/authorization/policy-enrollment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Authorization/policyEnrollments as last read from Azure",
      schema: PolicyEnrollment,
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
        "Create the policy-enrollment, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves a single policy enrollment, given its name and the scope it was created at.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the policy-enrollment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This operation updates a policy enrollment with the given scope and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "This operation deletes a policy enrollment, given its name and the scope it was created in. The scope of a policy enrollment is the part of its ID preceding '/providers/Microsoft.Authorization/policyEnrollments/{policyEnrollmentName}'.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
