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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/recovery-plan-recovery-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources.
 *
 * RecoveryPlan Resource a AzureResilienceProviderHub resource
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryResources/{recoveryResourceName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryResources",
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
  "list:recoveryResourcesList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryResources",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "recoveryPlans/recoveryResources",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryResources/{recoveryResourceName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "recoveryPlanName": "recoveryPlanName",
      "recoveryResourceName": "name",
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

const ResourceProtectionSolutionSettings: z.ZodType = z.looseObject({
  "protectionSolutionType": z.string().describe(
    "A setting that indicates the resource protected with which recovery solution.",
  ).nullish(),
  "replicationMode": z.string().describe(
    "Replication mode configured for the protected resource.",
  ).nullish(),
  "protectionStatus": z.string().describe(
    "A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Resource ID of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "activeLocation": z.string().describe(
    "Active location of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "activeLocations": z.array(z.string()).describe(
    "Active locations of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "activePhysicalZones": z.array(z.string()).describe(
    "Active Resource location and physical zones of Azure Resource.",
  ).nullish(),
  "recoveryLocations": z.array(z.string()).describe(
    "List of recovery locations of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "replicationRole": z.string().describe(
    "Specifies the role of the resource in the replication process.",
  ).nullish(),
  "primaryResource": z.string().describe(
    "Primary resource which is getting replicated.",
  ).nullish(),
  "replicaResources": z.array(z.string()).describe(
    "List of Replica resources to which replication is happening.",
  ).nullish(),
  "isAutoFailover": z.boolean().describe(
    "Is AutoFailover configured for the resource replication.",
  ).nullish(),
  "failoverState": z.string().describe(
    "Failover state of the recovery orchestration resource.",
  ).nullish(),
  "testFailoverState": z.string().describe(
    "TestFailover state of the recovery orchestration resource.",
  ).nullish(),
});

const ResourceBaseProtectionSolutionSetting: z.ZodType = z.looseObject({
  "protectionSolutionType": z.string().describe(
    "A setting that indicates the resource protected with which recovery solution.",
  ).nullish(),
});

const AssociatedIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("Identity type linked with the resource")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity id linked with the resource",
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

const RecoveryResourceResiliencyProperties: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties.",
  ).nullish(),
});

const RecoveryResourceProperties: z.ZodType = z.looseObject({
  "recoveryResourceUniqueId": z.string().describe(
    "A unique id for the recovery resource, which is a GUID.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("Provisioning state").nullish(),
  "resourceId": z.string().describe(
    "Resource ID of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "resourceLocation": z.string().describe(
    "Original location of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "resourcePhysicalZones": z.array(z.string()).describe(
    "Physical zones of the Azure resource associated with the recovery orchestration plan and linked to the recovery resource.",
  ).nullish(),
  "inclusionState": z.string().describe(
    "A state that indicates the resource status with respect to the recovery orchestration plan.",
  ).nullish(),
  "inclusionDisabledReasons": z.array(z.string()).describe(
    "Reasons why inclusion of the resource in a recovery plan is disabled.",
  ).nullish(),
  "needsAttention": z.boolean().describe(
    "Indicating if resource needs user attention and action, details will be found in attentionReasons",
  ).nullish(),
  "attentionReasons": z.array(z.string()).describe(
    "Reason for the resource to be in need of attention",
  ).nullish(),
  "protectionStatus": z.string().describe(
    "A status that indicates the protection status of a resource with an Azure solution for regional or zonal recovery.",
  ).nullish(),
  "resourceProtectionSolutions": z.array(ResourceProtectionSolutionSettings)
    .describe(
      "A list of ResourceProtectionSolutions with which the recovery orchestration resource is protected.",
    ).nullish(),
  "selectedProtectionSolutionType": z.string().describe(
    "A setting that indicates the protection solution selected.",
  ).nullish(),
  "selectedProtectionSolutionSetting": ResourceBaseProtectionSolutionSetting
    .describe(
      "Resource protection solution settings of the protection solutions recovery orchestration resource is protected with.",
    ).nullish(),
  "recoveryGroupId": z.string().describe(
    "The recovery orchestration group id associated with the recovery resources.",
  ).nullish(),
  "associatedIdentity": AssociatedIdentity.describe(
    "Identity details associated to the resource, which will be used for performing any operations on it",
  ).nullish(),
  "errorDetails": ErrorDetail.describe(
    "Error details associated with the resource.",
  ).nullish(),
  "resiliencyResourceProperties": RecoveryResourceResiliencyProperties.describe(
    "Resiliency-specific properties for the recovery resource.",
  ).nullish(),
});

const RecoveryResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The unique name (Guid) of the recovery resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryResourceProperties.describe(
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
  "recoveryPlanName": z.string().describe("Path parameter recoveryPlanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the recovery-plan-recovery-resource (path parameter recoveryResourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources. Registered at `@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-resource`. */
export const model = {
  type:
    "@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-resource",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceGroupName, recoveryPlanName, name",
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
        "Microsoft.AzureResilienceManagement/recoveryPlans/recoveryResources as last read from Azure",
      schema: RecoveryResource,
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
        "A recovery-plan-recovery-resource found by list, named from its ARM ID",
      schema: RecoveryResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a RecoveryResource Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recovery-plan-recovery-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List recovery-plan-recovery-resource resources; each is stored as an item named from its ARM ID. Operations: list, recoveryResourcesList.",
      arguments: z.object({
        listOperation: z.enum(["list", "recoveryResourcesList"]).default("list")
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
