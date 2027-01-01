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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/drill-drill-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/drills/drillResources.
 *
 * Drill Resource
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillResources/{drillResourceName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillResources",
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
  "list:drillResourcesList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillResources",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "drills/drillResources",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillResources/{drillResourceName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "drillName": "drillName",
      "drillResourceName": "name",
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

const FaultDetails = z.looseObject({
  "faultUrn": z.string().describe("fault urn.").nullish(),
  "faultName": z.string().describe("fault name").nullish(),
  "targetResourceId": z.string().describe(
    "ARMId of the target resource where fault will be applied. For non-NSG, same as ResourceId. For NSG, its the NSG resource and not the actual resource which is to be simulated for faulting.",
  ).nullish(),
});

const CustomFaultDetails = z.looseObject({
  "faultName": z.string().describe("fault name").nullish(),
  "scriptResourceId": z.string().describe(
    "ID of ARM resource used for automation (e.g. Automation runbook URL).",
  ).nullish(),
});

const FaultProperties = z.looseObject({
  "availableFaults": z.array(FaultDetails).describe(
    "Available faults for this resource.",
  ).nullish(),
  "defaultFault": FaultDetails.describe("Default fault provided by the system.")
    .nullish(),
  "overriddenDefaultFault": FaultDetails.describe(
    "Override fault provided by the user.",
  ).nullish(),
  "customFault": CustomFaultDetails.describe(
    "Custom Fault Details selected by user",
  ).nullish(),
});

const DrillResourceAttentionReason = z.looseObject({
  "faultRbacOnTarget": z.string().describe(
    "Experiment MSI does not have the desired RBAC on the resource.",
  ).nullish(),
  "faultRbacOnTargetResource": z.string().describe(
    "Chaos Resource MSI does not have the desired RBAC on the resource.",
  ).nullish(),
  "runbookFaultRbacOnTargets": z.string().describe(
    "RBAC required by AutomationAccount for runbook MSI not setup on the target resources.",
  ).nullish(),
  "monitoringRbacOnTargets": z.string().describe(
    "RBAC required by Drill MSI on the target resource for monitoring.",
  ).nullish(),
  "target": z.string().describe(
    "Target extension resource is missing on the resource.",
  ).nullish(),
  "resourceState": z.array(z.string()).describe(
    "Drill Resource State (wrt SG and RO).",
  ).nullish(),
});

const ErrorDetails = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
  "recommendations": z.array(z.string()).describe(
    "A list of recommendations to resolve the error.",
  ).nullish(),
});

const DrillResourceProperties = z.looseObject({
  "resourceId": z.string().describe("ARM Id of the underlying resource.")
    .nullish(),
  "resourceType": z.string().describe("Type of the Drill resource.").nullish(),
  "activeLocations": z.array(z.string()).describe(
    "Active location and zones of the Azure resource.",
  ).nullish(),
  "recoveryLocations": z.array(z.string()).describe(
    "List of recovery locations and zones of the Azure resource.",
  ).nullish(),
  "inclusionState": z.string().describe(
    "Inclusion State of the Drill resource in Drill",
  ).nullish(),
  "recoveryPlanInclusionState": z.string().describe(
    "Inclusion State of the Drill resource in Recovery Plan",
  ).nullish(),
  "recoveryPlanExclusionReason": z.string().describe(
    "Exclusion reason of the Drill resource in Recovery Plan",
  ).nullish(),
  "resourceProtectionSolutionType": z.string().describe(
    "Protection Solution Type of the Drill resource",
  ).nullish(),
  "readinessState": z.string().describe("Readiness State of the Drill resource")
    .nullish(),
  "faultState": z.string().describe("Fault State of the Drill resource")
    .nullish(),
  "faultProperties": FaultProperties.describe("Fault Properties").nullish(),
  "forceInclusionState": z.string().describe(
    "ForceInclusion status for this resource. Has the customer forceIncluded it?",
  ).nullish(),
  "attentionReason": DrillResourceAttentionReason.describe(
    "Attention reason if the Status is 'NeedsAttention'.",
  ).nullish(),
  "advisorRecommendationTypeId": z.string().describe(
    "Recommendation Type Id for the recommendation.",
  ).nullish(),
  "rbacAssignmentError": ErrorDetails.describe(
    "Last RBAC assignment error, if any.",
  ).nullish(),
  "monitoringRbacAssignmentError": ErrorDetails.describe(
    "Monitoring RBAC assignment error, if any.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("Provisioning state").nullish(),
  "drillType": z.string().describe(
    "The discriminator for the Drill Resource object hierarchy. Matches the parent Drill type.",
  ).nullish(),
  "faultEligibility": z.string().describe(
    "Normal fault eligibility for a drill resource. Currently populated for regional resources only.\nOmitted until evaluated. Eligibility does not indicate inclusion or readiness,\nand force inclusion does not change this value.",
  ).nullish(),
  "faultIneligibleReason": z.string().describe(
    "Reason the resource is ineligible under normal fault inclusion policy. Currently populated for regional resources only.\nContains the single applicable recovery-plan reason when Ineligible.\nOmitted when Eligible, Unknown, or not yet evaluated. Failed or incomplete recovery-plan reads do not establish non-inclusion.\nBinding and permission errors are reported separately in attentionReason and error fields.",
  ).nullish(),
});

const DrillResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DrillResource (GUID).")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DrillResourceProperties.describe(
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "drillName": z.string().describe("Path parameter drillName.").optional(),
  "name": z.string().describe(
    "Name of the drill-drill-resource (path parameter drillResourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/drills/drillResources. Registered at `@swamp/azure/azureresiliencemanagement/drill-drill-resource`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/drill-drill-resource",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceGroupName, drillName, name",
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
        "Microsoft.AzureResilienceManagement/drills/drillResources as last read from Azure",
      schema: DrillResource,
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
        "A drill-drill-resource found by list, named from its ARM ID",
      schema: DrillResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a DrillResource Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the drill-drill-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List drill-drill-resource resources; each is stored as an item named from its ARM ID. Operations: list, drillResourcesList.",
      arguments: z.object({
        listOperation: z.enum(["list", "drillResourcesList"]).default("list")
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
  },
};
