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

// Auto-generated extension model for @swamp/azure/authorization/policy-exemption
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/policyExemptions.
 *
 * The policy exemption.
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
      "/{scope}/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "policyExemptions",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}",
    "pathParams": {
      "scope": "scope",
      "policyExemptionName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2025-03-01",
        null,
      ],
      [
        "properties.policyAssignmentId",
        "2025-03-01",
        null,
      ],
      [
        "properties.policyDefinitionReferenceIds",
        "2025-03-01",
        null,
      ],
      [
        "properties.exemptionCategory",
        "2025-03-01",
        null,
      ],
      [
        "properties.expiresOn",
        "2025-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2025-03-01",
        null,
      ],
      [
        "properties.description",
        "2025-03-01",
        null,
      ],
      [
        "properties.metadata",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].kind",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].in",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].notIn",
        "2025-03-01",
        null,
      ],
      [
        "properties.resourceSelectors[].selectors[].progress",
        "2026-06-01",
        null,
      ],
      [
        "properties.assignmentScopeValidation",
        "2025-03-01",
        null,
      ],
      [
        "properties.exemptionManagementMode",
        "2025-03-01",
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

const PolicyExemptionPropertiesInput = z.object({
  "policyAssignmentId": z.string().describe(
    "The ID of the policy assignment that is being exempted.",
  ),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference ID list when the associated policy assignment is an assignment of a policy set definition.",
  ).nullish(),
  "exemptionCategory": z.string().describe(
    "The policy exemption category. Possible values are Waiver and Mitigated. Known values: Waiver, Mitigated.",
  ),
  "expiresOn": z.string().describe(
    "The expiration date and time (in UTC ISO 8601 format yyyy-MM-ddTHH:mm:ssZ) of the policy exemption.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy exemption.",
  ).nullish(),
  "description": z.string().describe("The description of the policy exemption.")
    .nullish(),
  "metadata": z.unknown().describe(
    "The policy exemption metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelectorInput).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
  "assignmentScopeValidation": z.string().describe(
    "The option whether validate the exemption is at or under the assignment scope. Known values: Default, DoNotValidate.",
  ).nullish(),
  "exemptionManagementMode": z.string().describe(
    "The mode indicating how the policy exemption is managed. Known values: Admin, UserSelfServe.",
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

const PolicyExemptionPropertiesCreate: z.ZodType = z.object({
  "policyAssignmentId": z.string().nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).nullish(),
  "exemptionCategory": z.string().nullish(),
  "expiresOn": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "resourceSelectors": z.array(ResourceSelectorCreate).nullish(),
  "assignmentScopeValidation": z.string().nullish(),
  "exemptionManagementMode": z.string().nullish(),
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

const PolicyExemptionUpdatePropertiesUpdate: z.ZodType = z.object({
  "resourceSelectors": z.array(ResourceSelectorUpdate).nullish(),
  "assignmentScopeValidation": z.string().nullish(),
  "exemptionManagementMode": z.string().nullish(),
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

const PolicyExemptionProperties = z.looseObject({
  "policyAssignmentId": z.string().describe(
    "The ID of the policy assignment that is being exempted.",
  ).nullish(),
  "policyDefinitionReferenceIds": z.array(z.string()).describe(
    "The policy definition reference ID list when the associated policy assignment is an assignment of a policy set definition.",
  ).nullish(),
  "exemptionCategory": z.string().describe(
    "The policy exemption category. Possible values are Waiver and Mitigated.",
  ).nullish(),
  "expiresOn": z.string().describe(
    "The expiration date and time (in UTC ISO 8601 format yyyy-MM-ddTHH:mm:ssZ) of the policy exemption.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the policy exemption.",
  ).nullish(),
  "description": z.string().describe("The description of the policy exemption.")
    .nullish(),
  "metadata": z.unknown().describe(
    "The policy exemption metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
  "resourceSelectors": z.array(ResourceSelector).describe(
    "The resource selector list to filter policies by resource properties.",
  ).nullish(),
  "assignmentScopeValidation": z.string().describe(
    "The option whether validate the exemption is at or under the assignment scope.",
  ).nullish(),
  "exemptionManagementMode": z.string().describe(
    "The mode indicating how the policy exemption is managed.",
  ).nullish(),
});

const PolicyExemption = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the policy exemption to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyExemptionProperties.describe(
    "Properties for the policy exemption.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyExemptionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PolicyExemptionUpdatePropertiesUpdate.nullish(),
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
    "Resource ID this policy-exemption applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the policy-exemption (path parameter policyExemptionName).",
  ).optional(),
  "properties": z.object({
    "policyAssignmentId": z.string().describe(
      "The ID of the policy assignment that is being exempted.",
    ).nullish(),
    "policyDefinitionReferenceIds": z.array(z.string()).describe(
      "The policy definition reference ID list when the associated policy assignment is an assignment of a policy set definition.",
    ).nullish(),
    "exemptionCategory": z.string().describe(
      "The policy exemption category. Possible values are Waiver and Mitigated. Known values: Waiver, Mitigated.",
    ).nullish(),
    "expiresOn": z.string().describe(
      "The expiration date and time (in UTC ISO 8601 format yyyy-MM-ddTHH:mm:ssZ) of the policy exemption.",
    ).nullish(),
    "displayName": z.string().describe(
      "The display name of the policy exemption.",
    ).nullish(),
    "description": z.string().describe(
      "The description of the policy exemption.",
    ).nullish(),
    "metadata": z.unknown().describe(
      "The policy exemption metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
    ).nullish(),
    "resourceSelectors": z.array(ResourceSelectorInput).describe(
      "The resource selector list to filter policies by resource properties.",
    ).nullish(),
    "assignmentScopeValidation": z.string().describe(
      "The option whether validate the exemption is at or under the assignment scope. Known values: Default, DoNotValidate.",
    ).nullish(),
    "exemptionManagementMode": z.string().describe(
      "The mode indicating how the policy exemption is managed. Known values: Admin, UserSelfServe.",
    ).nullish(),
  }).describe("Properties for the policy exemption.").nullish(),
});

/** Swamp extension model for Microsoft.Authorization/policyExemptions. Registered at `@swamp/azure/authorization/policy-exemption`. */
export const model = {
  type: "@swamp/azure/authorization/policy-exemption",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Authorization/policyExemptions as last read from Azure",
      schema: PolicyExemption,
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
        "Create the policy-exemption, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves a single policy exemption, given its name and the scope it was created at.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the policy-exemption is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This operation updates a policy exemption with the given scope and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "This operation deletes a policy exemption, given its name and the scope it was created in. The scope of a policy exemption is the part of its ID preceding '/providers/Microsoft.Authorization/policyExemptions/{policyExemptionName}'.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
