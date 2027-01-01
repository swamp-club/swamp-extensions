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

// Auto-generated extension model for @swamp/azure/sovereign/sovereign-view
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sovereign/sovereignViews.
 *
 * The Sovereign View resource type.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sovereign/sovereignViews",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "complianceSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/complianceSummary",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "complianceDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/complianceDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "complianceDimensions",
        "wire": "complianceDimensions",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "sort",
        "wire": "sort",
      },
      {
        "arg": "search",
        "wire": "search",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "filterValues": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/filterValues",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "requestedFilter",
        "wire": "requestedFilter",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "searchTerm",
        "wire": "searchTerm",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "operationalStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/operationalStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "mode",
        "wire": "mode",
      },
      {
        "arg": "evaluationParameters",
        "wire": "evaluationParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "complianceResourceDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/complianceResourceDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "dimension",
        "wire": "dimension",
      },
      {
        "arg": "evaluatedAt",
        "wire": "evaluatedAt",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "remediate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/remediate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dimensionType",
        "wire": "dimensionType",
      },
      {
        "arg": "residencyRemediationRequest",
        "wire": "residencyRemediationRequest",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
  "remediationResult": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}/remediationResult",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "remediationId",
        "wire": "remediationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sovereign",
    "resourceType": "sovereignViews",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sovereign/sovereignViews/{sovereignViewName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sovereignViewName": "name",
    },
    "knownApiVersions": [
      "2026-10-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SovereignViewManagementGroupScopeInput = z.object({
  "id": z.string().describe("The resource identifier of the management group."),
  "name": z.string().describe(
    "The management group name. This is a purely client side label that the service does not validate, normalize, or use for any lookup.",
  ).nullish(),
});

const SovereignViewSubscriptionScopeInput = z.object({
  "id": z.string().describe("The subscription id."),
  "name": z.string().describe(
    "The subscription name. This is a purely client side label that the service does not validate, normalize, or use for any lookup.",
  ).nullish(),
});

const SovereignViewScopeInput = z.object({
  "managementGroups": z.array(SovereignViewManagementGroupScopeInput).describe(
    "The management groups in scope.",
  ).nullish(),
  "subscriptions": z.array(SovereignViewSubscriptionScopeInput).describe(
    "The subscriptions in scope.",
  ).nullish(),
});

const SovereignViewPolicyInitiativeDetailInput = z.object({
  "policyInitiativeId": z.string().describe(
    "The fully qualified id of the policy initiative.",
  ),
  "dimension": z.string().describe(
    "The compliance dimension associated with the policy initiative. Known values: DataResidency, EncryptionAtRest, EncryptionInTransit, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity.",
  ),
  "policyAssignmentIds": z.array(z.string()).describe(
    "The resource identifiers of existing policy assignments association with the policy initiative and scopes in the sovereign view. Set at create; cannot change.",
  ),
  "policyVersion": z.string().describe("The version of the policy initiative."),
});

const SovereignViewDataResidencyParametersInput = z.object({
  "allowedLocations": z.array(z.string()).describe(
    "Azure regions in which the resource and its linked resources are allowed to reside.",
  ),
});

const SovereignViewDataResidencyDimensionSettingsInput = z.object({
  "resourceEvaluationScope": z.string().describe(
    "The resource scope evaluated for the Data Residency dimension. Known values: Residency360, ResourceOnly.",
  ),
  "parameters": SovereignViewDataResidencyParametersInput.describe(
    "Parameters used by the Data Residency evaluation.",
  ),
});

const SovereignViewDimensionSettingsInput = z.object({
  "dataResidency": SovereignViewDataResidencyDimensionSettingsInput.describe(
    "Settings for the Data Residency dimension.",
  ).nullish(),
});

const SovereignViewResourcePropertiesInput = z.object({
  "scope": SovereignViewScopeInput.describe(
    "The scope to apply for configuration. Set at create; cannot change.",
  ),
  "policyInitiatives": z.array(SovereignViewPolicyInitiativeDetailInput)
    .describe(
      "The policy initiatives selected for the sovereign view. Set at create; cannot change.",
    ),
  "regulatoryDocumentName": z.string().describe(
    "Stable regulatory-document key selected when this Sovereign View was created. Known values: SovereignControlBaseline. Set at create; cannot change.",
  ).nullish(),
  "dimensionSettings": SovereignViewDimensionSettingsInput.describe(
    "Optional per-dimension evaluation settings. Set at create; cannot change.",
  ).nullish(),
  "isWorkload": z.boolean().describe(
    "Indicates whether the Sovereign View is considered a workload. Set at create; cannot change.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned.",
  ),
});

const SovereignViewManagementGroupScopeCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const SovereignViewSubscriptionScopeCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const SovereignViewScopeCreate: z.ZodType = z.object({
  "managementGroups": z.array(SovereignViewManagementGroupScopeCreate)
    .nullish(),
  "subscriptions": z.array(SovereignViewSubscriptionScopeCreate).nullish(),
});

const SovereignViewPolicyInitiativeDetailCreate: z.ZodType = z.object({
  "policyInitiativeId": z.string().nullish(),
  "dimension": z.string().nullish(),
  "policyAssignmentIds": z.array(z.string()).nullish(),
  "policyVersion": z.string().nullish(),
});

const SovereignViewDataResidencyParametersCreate: z.ZodType = z.object({
  "allowedLocations": z.array(z.string()).nullish(),
});

const SovereignViewDataResidencyDimensionSettingsCreate: z.ZodType = z.object({
  "resourceEvaluationScope": z.string().nullish(),
  "parameters": SovereignViewDataResidencyParametersCreate.nullish(),
});

const SovereignViewDimensionSettingsCreate: z.ZodType = z.object({
  "dataResidency": SovereignViewDataResidencyDimensionSettingsCreate.nullish(),
});

const SovereignViewResourcePropertiesCreate: z.ZodType = z.object({
  "scope": SovereignViewScopeCreate.nullish(),
  "policyInitiatives": z.array(SovereignViewPolicyInitiativeDetailCreate)
    .nullish(),
  "regulatoryDocumentName": z.string().nullish(),
  "dimensionSettings": SovereignViewDimensionSettingsCreate.nullish(),
  "isWorkload": z.boolean().nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SovereignViewComplianceDetailsDimensionFilterInput = z.object({
  "dimension": z.string().describe(
    "The compliance dimension to filter on. Known values: DataResidency, EncryptionAtRest, EncryptionInTransit, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity.",
  ),
  "states": z.array(z.string()).describe(
    "The compliance states to optionally filter on.",
  ),
});

const SovereignViewComplianceDetailsFiltersInput = z.object({
  "field": z.string().describe(
    "The field to filter on. Known values: Subscription, ResourceGroup, ResourceName, ResourceType, Region, EncryptionInTransit, DataResidency, EncryptionAtRest, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity, ParentResourceName.",
  ),
  "operator": z.string().describe(
    "The operator to apply for the filter. Known values: In.",
  ),
  "value": z.array(z.string()).describe("The values to filter on."),
});

const SovereignViewComplianceDetailsSortInput = z.object({
  "field": z.string().describe("The field to sort on."),
  "direction": z.string().describe(
    "The direction to sort in. Known values: asc, desc.",
  ),
  "sortingOrder": z.array(z.string()).describe(
    "Explicit ordering of policy compliance states to apply when sorting on a compliance-state field. The states are ranked in the order listed. When provided for a compliance-state field, this takes precedence over `direction`, which is ignored for that field.",
  ).nullish(),
});

const SovereignViewComplianceDetailsSearchInput = z.object({
  "field": z.string().describe("The field to search on."),
  "value": z.string().describe(
    "The value to search for in the specified field.",
  ),
});

const SovereignViewResidencyRemediationConfigurationInput = z.object({
  "targetRegion": z.string().describe(
    "The target region resources should be remediated into.",
  ),
  "targetResourceGroupName": z.string().describe(
    "The default resource group the remediated resources should be created in, if different from their source resource group. Can be overridden per-resource.",
  ).nullish(),
});

const SovereignViewResidencyRemediationResourceConfigurationInput = z.object({
  "sourceRegion": z.string().describe("The current region of the resource."),
  "targetResourceGroupName": z.string().describe(
    "The resource group the remediated resource should be created in, if different from the source resource group.",
  ).nullish(),
});

const SovereignViewResidencyRemediationResourceInput = z.object({
  "id": z.string().describe(
    "The Azure Resource Manager resource ID of the resource to remediate.",
  ),
  "configuration": SovereignViewResidencyRemediationResourceConfigurationInput
    .describe("The residency remediation configuration for this resource."),
});

const SovereignViewResidencyRemediationContentInput = z.object({
  "configuration": SovereignViewResidencyRemediationConfigurationInput.describe(
    "The residency remediation configuration.",
  ),
  "resources": z.array(SovereignViewResidencyRemediationResourceInput).describe(
    "The resources to remediate.",
  ),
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

const SovereignViewManagementGroupScope = z.looseObject({
  "id": z.string().describe("The resource identifier of the management group.")
    .nullish(),
  "name": z.string().describe(
    "The management group name. This is a purely client side label that the service does not validate, normalize, or use for any lookup.",
  ).nullish(),
});

const SovereignViewSubscriptionScope = z.looseObject({
  "id": z.string().describe("The subscription id.").nullish(),
  "name": z.string().describe(
    "The subscription name. This is a purely client side label that the service does not validate, normalize, or use for any lookup.",
  ).nullish(),
});

const SovereignViewScope = z.looseObject({
  "managementGroups": z.array(SovereignViewManagementGroupScope).describe(
    "The management groups in scope.",
  ).nullish(),
  "subscriptions": z.array(SovereignViewSubscriptionScope).describe(
    "The subscriptions in scope.",
  ).nullish(),
});

const SovereignViewPolicyInitiativeDetail = z.looseObject({
  "policyInitiativeId": z.string().describe(
    "The fully qualified id of the policy initiative.",
  ).nullish(),
  "dimension": z.string().describe(
    "The compliance dimension associated with the policy initiative.",
  ).nullish(),
  "policyAssignmentIds": z.array(z.string()).describe(
    "The resource identifiers of existing policy assignments association with the policy initiative and scopes in the sovereign view.",
  ).nullish(),
  "policyVersion": z.string().describe("The version of the policy initiative.")
    .nullish(),
});

const SovereignViewDataResidencyParameters = z.looseObject({
  "allowedLocations": z.array(z.string()).describe(
    "Azure regions in which the resource and its linked resources are allowed to reside.",
  ).nullish(),
});

const SovereignViewDataResidencyDimensionSettings = z.looseObject({
  "resourceEvaluationScope": z.string().describe(
    "The resource scope evaluated for the Data Residency dimension.",
  ).nullish(),
  "parameters": SovereignViewDataResidencyParameters.describe(
    "Parameters used by the Data Residency evaluation.",
  ).nullish(),
});

const SovereignViewDimensionSettings = z.looseObject({
  "dataResidency": SovereignViewDataResidencyDimensionSettings.describe(
    "Settings for the Data Residency dimension.",
  ).nullish(),
});

const SovereignViewResourceProperties = z.looseObject({
  "scope": SovereignViewScope.describe("The scope to apply for configuration.")
    .nullish(),
  "policyInitiatives": z.array(SovereignViewPolicyInitiativeDetail).describe(
    "The policy initiatives selected for the sovereign view.",
  ).nullish(),
  "regulatoryDocumentName": z.string().describe(
    "Stable regulatory-document key selected when this Sovereign View was created.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe(
    "The status of a user-initiated, control-plane operation on the sovereign view resource type.",
  ).nullish(),
  "dimensionSettings": SovereignViewDimensionSettings.describe(
    "Optional per-dimension evaluation settings.",
  ).nullish(),
  "isWorkload": z.boolean().describe(
    "Indicates whether the Sovereign View is considered a workload.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
});

const SovereignViewResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Sovereign View resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SovereignViewResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SovereignViewResourcePropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the sovereign-view (path parameter sovereignViewName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SovereignViewResourcePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sovereign/sovereignViews. Registered at `@swamp/azure/sovereign/sovereign-view`. */
export const model = {
  type: "@swamp/azure/sovereign/sovereign-view",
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
      description: "Microsoft.Sovereign/sovereignViews as last read from Azure",
      schema: SovereignViewResource,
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
      description: "A sovereign-view found by list, named from its ARM ID",
      schema: SovereignViewResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sovereign-view, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the Sovereign View resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sovereign-view is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the Sovereign View resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Sovereign View resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sovereign-view resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "complianceSummary": {
      description:
        "Gets the compliance summary for the Sovereign View resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["complianceSummary"],
          "complianceSummary",
          args,
          true,
        ),
    },
    "complianceDetails": {
      description: "Gets compliance details for the Sovereign View resource.",
      arguments: z.object({
        "top": z.number().int().describe(
          "The maximum number of resources to return. Used for pagination.",
        ).nullish(),
        "skip": z.number().int().describe(
          "The resources to skip when the results are returned. Used for pagination.",
        ).nullish(),
        "complianceDimensions": z.array(
          SovereignViewComplianceDetailsDimensionFilterInput,
        ).describe(
          "The filters for compliance dimensions and their states to apply when querying for compliance details.",
        ).nullish(),
        "filters": z.array(SovereignViewComplianceDetailsFiltersInput).describe(
          "The filters to apply when querying for compliance details.",
        ).nullish(),
        "sort": z.array(SovereignViewComplianceDetailsSortInput).describe(
          "The sorting to apply when querying for compliance details.",
        ).nullish(),
        "search": SovereignViewComplianceDetailsSearchInput.describe(
          "The search to apply when querying for compliance details.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["complianceDetails"],
          "complianceDetails",
          args,
          true,
        ),
    },
    "filterValues": {
      description: "Gets filter values for the Sovereign View resource.",
      arguments: z.object({
        "requestedFilter": z.string().describe(
          "The filter field for which values are requested. Known values: Subscription, ResourceGroup, ResourceName, ResourceType, Region, EncryptionInTransit, DataResidency, EncryptionAtRest, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity, ParentResourceName.",
        ).nullish(),
        "filters": z.array(SovereignViewComplianceDetailsFiltersInput).describe(
          "Optional filters to apply before returning filter values.",
        ).nullish(),
        "searchTerm": z.string().describe(
          "Optional search term applied to the requested filter field.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["filterValues"],
          "filterValues",
          args,
          true,
        ),
    },
    "operationalStatus": {
      description:
        "Gets the operational status for the Sovereign View resource.",
      arguments: z.object({
        "mode": z.string().describe(
          "The level of detail to return in the operational status response. Defaults to Detailed. Known values: Summary, Detailed.",
        ).nullish(),
        "evaluationParameters": z.array(z.string()).describe(
          "The evaluation parameters that control which checks are performed when determining operational status.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["operationalStatus"],
          "operationalStatus",
          args,
          true,
        ),
    },
    "complianceResourceDetails": {
      description:
        "Gets the compliance reasoning for given resource and dimension, including the reasoning for its linked and replica resources.",
      arguments: z.object({
        "resourceId": z.string().describe(
          "The full Azure Resource Manager resource identifier of the resource for which compliance reasoning is requested.",
        ).nullish(),
        "dimension": z.string().describe(
          "The compliance dimension for which reasoning is requested. Known values: DataResidency, EncryptionAtRest, EncryptionInTransit, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity.",
        ).nullish(),
        "evaluatedAt": z.string().describe(
          "The snapshot timestamp from the compliance-details response. When omitted, the latest completed snapshot is returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["complianceResourceDetails"],
          "complianceResourceDetails",
          args,
          true,
        ),
    },
    "remediate": {
      description:
        "Remediates the Sovereign View resource for the given Azure Resource Manager resource IDs.",
      arguments: z.object({
        "dimensionType": z.string().describe(
          'The remediation dimension being addressed. Only "DataResidency" is currently supported for remediation. Known values: DataResidency, EncryptionAtRest, EncryptionInTransit, EncryptionInUse, ControlledNetworkExposure, BusinessContinuity.',
        ).nullish(),
        "residencyRemediationRequest":
          SovereignViewResidencyRemediationContentInput.describe(
            'The residency-specific remediation request, present when dimensionType is "DataResidency".',
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["remediate"], "remediate", args, true),
    },
    "remediationResult": {
      description: "Fetches the result of a previously triggered remediation.",
      arguments: z.object({
        "remediationId": z.string().describe(
          "The remediation identifier returned by the remediate action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["remediationResult"],
          "remediationResult",
          args,
          true,
        ),
    },
  },
};
