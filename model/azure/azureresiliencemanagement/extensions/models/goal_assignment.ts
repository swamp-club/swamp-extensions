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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/goal-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/goalAssignments.
 *
 * A goal assignment resource in the Azure Resilience Management provider.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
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
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:goalAssignmentsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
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
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "updateGoalResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/updateGoalResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "refreshGoalResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/refreshGoalResources",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "recommendCapacity": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/recommendCapacity",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "goalAssignmentsUpdateGoalResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/updateGoalResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "goalAssignmentsRefreshGoalResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/refreshGoalResources",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "goalAssignmentsRecommendCapacity": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/recommendCapacity",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "goalAssignments",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "goalAssignmentName": "name",
    },
    "knownApiVersions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.goalTemplateId",
        null,
        "2026-10-01",
      ],
      [
        "properties.goalAssignmentType",
        null,
        "2026-10-01",
      ],
      [
        "properties.requireZonalResiliency",
        "2026-10-01",
        null,
      ],
      [
        "properties.requireRegionalResiliency",
        "2026-10-31-preview",
        null,
      ],
      [
        "properties.regionalObjectives",
        "2026-10-31-preview",
        null,
      ],
      [
        "properties.serviceLevelResources[].serviceLevelObjectiveResourceId",
        null,
        "2026-10-01",
      ],
      [
        "identity",
        null,
        "2026-10-01",
      ],
    ],
  },
  read: OPS.get,
};

const RegionalObjectivesInput: z.ZodType = z.object({
  "targetRecoveryPointObjective": z.string().describe(
    "Target regional recovery point objective. eg, PT15M for 15 minutes. Known values: PT15M, PT1H, PT4H, PT24H.",
  ),
  "targetRecoveryTimeObjective": z.string().describe(
    "Target regional recovery time objective. eg, PT1H for 1 hour. Known values: PT15M, PT1H, PT4H, PT24H.",
  ),
});

const ServiceLevelResourceInput: z.ZodType = z.object({
  "serviceLevelIndicatorResourceId": z.string().describe(
    "The ARM resource ID of the service-level indicator resource.",
  ),
  "serviceLevelObjectiveResourceId": z.string().describe(
    "The ARM resource ID of the service-level objective resource.",
  ).nullish(),
});

const GoalAssignmentPropertiesInput: z.ZodType = z.object({
  "goalTemplateId": z.string().describe("Arm id of the goal template.")
    .nullish(),
  "goalAssignmentType": z.string().describe(
    "The type of goal assignment. Known values: Resiliency.",
  ).nullish(),
  "requireZonalResiliency": z.boolean().describe(
    "Whether zonal resiliency is required for this goal assignment.",
  ),
  "requireRegionalResiliency": z.boolean().describe(
    "Whether regional resiliency is required for this goal assignment.",
  ).nullish(),
  "regionalObjectives": RegionalObjectivesInput.describe(
    "Recovery objectives targeted for regional resiliency.",
  ).nullish(),
  "serviceLevelResources": z.array(ServiceLevelResourceInput).describe(
    "List of service level resources.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const RegionalObjectivesCreate: z.ZodType = z.object({
  "targetRecoveryPointObjective": z.string().nullish(),
  "targetRecoveryTimeObjective": z.string().nullish(),
});

const ServiceLevelResourceCreate: z.ZodType = z.object({
  "serviceLevelIndicatorResourceId": z.string().nullish(),
  "serviceLevelObjectiveResourceId": z.string().nullish(),
});

const GoalAssignmentPropertiesCreate: z.ZodType = z.object({
  "goalTemplateId": z.string().nullish(),
  "goalAssignmentType": z.string().nullish(),
  "requireZonalResiliency": z.boolean().nullish(),
  "requireRegionalResiliency": z.boolean().nullish(),
  "regionalObjectives": RegionalObjectivesCreate.nullish(),
  "serviceLevelResources": z.array(ServiceLevelResourceCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const RegionalObjectivesUpdate: z.ZodType = z.object({
  "targetRecoveryPointObjective": z.string().nullish(),
  "targetRecoveryTimeObjective": z.string().nullish(),
});

const ServiceLevelResourceUpdate: z.ZodType = z.object({
  "serviceLevelIndicatorResourceId": z.string().nullish(),
  "serviceLevelObjectiveResourceId": z.string().nullish(),
});

const GoalAssignmentPropertiesUpdate: z.ZodType = z.object({
  "goalTemplateId": z.string().nullish(),
  "goalAssignmentType": z.string().nullish(),
  "requireZonalResiliency": z.boolean().nullish(),
  "requireRegionalResiliency": z.boolean().nullish(),
  "regionalObjectives": RegionalObjectivesUpdate.nullish(),
  "serviceLevelResources": z.array(ServiceLevelResourceUpdate).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const UserConfirmationItemInput: z.ZodType = z.object({
  "solutionDisplayName": z.string().describe(
    "The solution display name of the high availability solution. Known values: ZonePinnedVmWithZrsDisk, VmInMultiZoneVmss.",
  ),
  "confirmationStatus": z.string().describe(
    "The confirmation status of the high availability solution. Known values: ApprovedByUser, ApprovalPending, ApprovalNotNeeded, RejectedByUser.",
  ),
  "reasonForRequestingConfirmation": z.string().describe(
    "The reason for requesting user confirmation for the high availability solution. Known values: ZonePinnedZrsDataDisksConditional, VmInMultiZoneScaleSetStatelessOnly.",
  ).nullish(),
});

const ResiliencyPropertiesInput: z.ZodType = z.object({
  "goalParticipation": z.string().describe(
    "Indicates whether the ARM resource is excluded from resiliency recommendations. Known values: Excluded, Included.",
  ).nullish(),
  "attestationStatus": z.string().describe(
    "Indicates whether the ARM resource's resiliency posture is manually attested. Known values: NotAttested, ManuallyAttested.",
  ).nullish(),
  "userConfirmation": z.array(UserConfirmationItemInput).describe(
    "User confirmations for resiliency solutions recommended for the ARM resource.",
  ).nullish(),
});

const GoalResourcePropertiesInput: z.ZodType = z.object({
  "resourceArmId": z.string().describe(
    "The fully qualified ARM resource ID represented by this goal resource.",
  ),
  "highAvailabilityGoalParticipation": z.string().describe(
    "Flag which depicts whether the Arm resource is excluded for high availability recommendation. Known values: Excluded, Included.",
  ).nullish(),
  "highAvailabilityAttestationStatus": z.string().describe(
    "Flag which depicts whether the Arm resource is manually attested for high availability recommendation. Known values: NotAttested, ManuallyAttested.",
  ).nullish(),
  "zonalResiliency": ResiliencyPropertiesInput.describe(
    "The zonal resiliency posture for the ARM resource, including participation, attestation, exclusion reason, and user confirmations.",
  ).nullish(),
  "regionalResiliency": ResiliencyPropertiesInput.describe(
    "The regional resiliency posture for the ARM resource, including participation, attestation, exclusion reason, and user confirmations.",
  ).nullish(),
  "disasterRecoveryGoalParticipation": z.string().describe(
    "Flag which depicts whether the Arm resource is excluded for disaster recovery recommendation. Known values: Excluded, Included.",
  ).nullish(),
  "disasterRecoveryAttestationStatus": z.string().describe(
    "Flag which depicts whether the Arm resource is manually attested for disaster recovery recommendation. Known values: NotAttested, ManuallyAttested.",
  ).nullish(),
  "userConfirmationForHighAvailability": z.array(UserConfirmationItemInput)
    .describe("List of user confirmations for high availability solutions.")
    .nullish(),
});

const GoalResourceInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the goal resource.").nullish(),
  "properties": GoalResourcePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const RegionalObjectives: z.ZodType = z.looseObject({
  "targetRecoveryPointObjective": z.string().describe(
    "Target regional recovery point objective. eg, PT15M for 15 minutes.",
  ).nullish(),
  "targetRecoveryTimeObjective": z.string().describe(
    "Target regional recovery time objective. eg, PT1H for 1 hour.",
  ).nullish(),
});

const ServiceLevelResource: z.ZodType = z.looseObject({
  "serviceLevelIndicatorResourceId": z.string().describe(
    "The ARM resource ID of the service-level indicator resource.",
  ).nullish(),
  "serviceLevelObjectiveResourceId": z.string().describe(
    "The ARM resource ID of the service-level objective resource.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const GoalAssignmentProperties: z.ZodType = z.looseObject({
  "goalTemplateId": z.string().describe("Arm id of the goal template.")
    .nullish(),
  "goalAssignmentType": z.string().describe("The type of goal assignment.")
    .nullish(),
  "requireZonalResiliency": z.boolean().describe(
    "Whether zonal resiliency is required for this goal assignment.",
  ).nullish(),
  "requireRegionalResiliency": z.boolean().describe(
    "Whether regional resiliency is required for this goal assignment.",
  ).nullish(),
  "regionalObjectives": RegionalObjectives.describe(
    "Recovery objectives targeted for regional resiliency.",
  ).nullish(),
  "serviceLevelResources": z.array(ServiceLevelResource).describe(
    "List of service level resources.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("The provisioning state of the goal assignment.").nullish(),
  "errorDetails": ErrorDetail.describe(
    "Details of any errors encountered during the operation.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const GoalAssignment: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the goal assignment.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GoalAssignmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GoalAssignmentPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GoalAssignmentPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the goal-assignment (path parameter goalAssignmentName).",
  ).optional(),
  "properties": GoalAssignmentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/goalAssignments. Registered at `@swamp/azure/azureresiliencemanagement/goal-assignment`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/goal-assignment",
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
        "Microsoft.AzureResilienceManagement/goalAssignments as last read from Azure",
      schema: GoalAssignment,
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
      description: "A goal-assignment found by list, named from its ARM ID",
      schema: GoalAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the goal-assignment, or converge it to the definition (PUT is idempotent).",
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
        "Get a GoalAssignment Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the goal-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a GoalAssignment Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a GoalAssignment Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List goal-assignment resources; each is stored as an item named from its ARM ID. Operations: list, goalAssignmentsList.",
      arguments: z.object({
        listOperation: z.enum(["list", "goalAssignmentsList"]).default("list")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
          .optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results.",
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
    "updateGoalResources": {
      description:
        "Action to exclude a resource from goal assignment. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "resources": z.array(GoalResourceInput).describe(
          "The goal resources to update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateGoalResources"],
          "updateGoalResources",
          args,
          true,
        ),
    },
    "refreshGoalResources": {
      description:
        "Refreshes the goal resources under a goal assignment. This operation scans for new resources under the scope of the assignment. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshGoalResources"],
          "refreshGoalResources",
          args,
          true,
        ),
    },
    "recommendCapacity": {
      description:
        "Recommends capacity improvements for resources under the goal assignments scope. Returns AI-powered capacity assessments and recommendations. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Azure resource IDs to evaluate for resiliency. Pass an empty array to automatically discover and evaluate non-resilient resources in the service group. Maximum 50 resources per request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recommendCapacity"],
          "recommendCapacity",
          args,
          true,
        ),
    },
    "goalAssignmentsUpdateGoalResources": {
      description: "Updates goal resources under a goal assignment.",
      arguments: z.object({
        "resources": z.array(GoalResourceInput).describe(
          "The goal resources to update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["goalAssignmentsUpdateGoalResources"],
          "goalAssignmentsUpdateGoalResources",
          args,
          true,
        ),
    },
    "goalAssignmentsRefreshGoalResources": {
      description:
        "Refreshes the goal resources under a goal assignment. This operation scans for new resources under the scope of the assignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["goalAssignmentsRefreshGoalResources"],
          "goalAssignmentsRefreshGoalResources",
          args,
          true,
        ),
    },
    "goalAssignmentsRecommendCapacity": {
      description:
        "Recommends capacity improvements for resources under the goal assignment's scope. Returns AI-powered capacity assessments and recommendations.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Azure resource IDs to evaluate for resiliency. Pass an empty array to automatically discover and evaluate non-resilient resources in the service group. Maximum 50 resources per request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["goalAssignmentsRecommendCapacity"],
          "goalAssignmentsRecommendCapacity",
          args,
          true,
        ),
    },
  },
};
