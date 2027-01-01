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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/operations.
 *
 * The top level Workspace resource container.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/operations/{purgeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-03-20",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/operations/{purgeId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "purgeId": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-03-20",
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

const WorkspaceSku = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "capacityReservationLevel": z.number().int().nullable().describe(
    "The capacity reservation level in GB for this workspace, when CapacityReservation sku is selected.",
  ).nullish(),
  "lastSkuUpdate": z.string().describe(
    "The last time when the sku was updated.",
  ).nullish(),
});

const WorkspaceCapping = z.looseObject({
  "dailyQuotaGb": z.number().describe(
    "The workspace daily quota for ingestion.",
  ).nullish(),
  "quotaNextResetTime": z.string().describe(
    "The time when the quota will be rest.",
  ).nullish(),
  "dataIngestionStatus": z.string().describe(
    "The status of data ingestion for this workspace.",
  ).nullish(),
});

const PrivateLinkScopedResource = z.looseObject({
  "resourceId": z.string().describe(
    "The full resource Id of the private link scope resource.",
  ).nullish(),
  "scopeId": z.string().describe("The private link scope unique Identifier.")
    .nullish(),
});

const WorkspaceFeatures = z.looseObject({
  "enableDataExport": z.boolean().nullable().describe(
    "Flag that indicate if data should be exported.",
  ).nullish(),
  "immediatePurgeDataOn30Days": z.boolean().nullable().describe(
    "Flag that describes if we want to remove the data after 30 days.",
  ).nullish(),
  "enableLogAccessUsingOnlyResourcePermissions": z.boolean().nullable()
    .describe(
      "Flag that indicate which permission to use - resource or workspace or both.",
    ).nullish(),
  "clusterResourceId": z.string().nullable().describe(
    "Dedicated LA cluster resourceId that is linked to the workspaces.",
  ).nullish(),
  "disableLocalAuth": z.boolean().nullable().describe(
    "Disable Non-AAD based Auth.",
  ).nullish(),
  "unifiedSentinelBillingOnly": z.boolean().nullable().describe(
    "An indication if the specify workspace is limited to sentinel's unified billing model only.",
  ).nullish(),
  "associations": z.array(z.string()).describe(
    "List of associations for the workspace. Indicates if the workspace is associated with any of the following experiences: MDC, Sentinel, SentinelGraph, etc.",
  ).nullish(),
  "dataAuthorizationMode": z.boolean().nullable().describe(
    "Enable Data authorization mode for the workspace.",
  ).nullish(),
});

const WorkspaceReplicationProperties = z.looseObject({
  "location": z.string().describe("The location of the replication.").nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the replication is enabled or not. When true, workspace configuration and data is replicated to the specified location. If replication is been enabled, location must be provided.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the replication.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The last time when the replication was enabled.",
  ).nullish(),
  "lastModifiedDate": z.string().describe(
    "The last time when the replication was updated.",
  ).nullish(),
});

const WorkspaceFailoverProperties = z.looseObject({
  "state": z.string().describe("The failover state of the replication.")
    .nullish(),
  "lastModifiedDate": z.string().describe(
    "The last time when the failover state was updated.",
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the workspace.",
  ).nullish(),
  "customerId": z.string().describe(
    "This is a read-only property. Represents the ID associated with the workspace.",
  ).nullish(),
  "sku": WorkspaceSku.describe("The SKU of the workspace.").nullish(),
  "retentionInDays": z.number().int().nullable().describe(
    "The workspace data retention in days. Allowed values are per pricing plan. See pricing tiers documentation for details.",
  ).nullish(),
  "workspaceCapping": WorkspaceCapping.describe(
    "The daily volume cap for ingestion.",
  ).nullish(),
  "createdDate": z.string().describe("Workspace creation date.").nullish(),
  "modifiedDate": z.string().describe("Workspace modification date.").nullish(),
  "publicNetworkAccessForIngestion": z.string().describe(
    "The network access type for accessing Log Analytics ingestion.",
  ).nullish(),
  "publicNetworkAccessForQuery": z.string().describe(
    "The network access type for accessing Log Analytics query.",
  ).nullish(),
  "forceCmkForQuery": z.boolean().describe(
    "Indicates whether customer managed storage is mandatory for query management.",
  ).nullish(),
  "privateLinkScopedResources": z.array(PrivateLinkScopedResource).describe(
    "List of linked private link scope resources.",
  ).nullish(),
  "features": WorkspaceFeatures.describe("Workspace features.").nullish(),
  "defaultDataCollectionRuleResourceId": z.string().describe(
    "The resource ID of the default Data Collection Rule to use for this workspace. Expected format is - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dcrName}.",
  ).nullish(),
  "replication": WorkspaceReplicationProperties.describe(
    "workspace replication properties.",
  ).nullish(),
  "failover": WorkspaceFailoverProperties.describe(
    "workspace failover properties.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the workspace.").nullish(),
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
  "properties": WorkspaceProperties.describe("Workspace properties.").nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "etag": z.string().describe("The etag of the workspace.").nullish(),
});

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-operation (path parameter purgeId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/operations. Registered at `@swamp/azure/operationalinsights/workspace-operation`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name",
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
        "Microsoft.OperationalInsights/workspaces/operations as last read from Azure",
      schema: Workspace,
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
    get: {
      description: "Gets status of an ongoing purge operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
