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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces.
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
  type BodySpec,
  createOrReplace,
  deleteResource,
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}",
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
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}",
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
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces",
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
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OperationalInsights/workspaces",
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
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
  },
  "listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/availableServiceTiers",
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
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
    "pathArgs": {
      "intelligencePackName": "intelligencePackName",
    },
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
    "pathArgs": {
      "intelligencePackName": "intelligencePackName",
    },
  },
  "intelligencePacksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks",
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
      "2015-11-01-preview",
    ],
  },
  "managementGroupsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/managementGroups",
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
      "2015-11-01-preview",
    ],
  },
  "getSharedKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/sharedKeys",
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
      "2015-11-01-preview",
    ],
  },
  "regenerate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/regenerateSharedKey",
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
  "usagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/usages",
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
      "2015-11-01-preview",
    ],
  },
  "purge": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/purge",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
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
  "purgeLakeData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/purgeLakeData",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "timeRange",
        "wire": "timeRange",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
    ],
  },
  "failback": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/failback",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-03-20",
    ],
  },
  "schemaGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/schema",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-03-20",
    ],
  },
  "gatewaysDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/gateways/{gatewayId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-03-20",
    ],
    "pathArgs": {
      "gatewayId": "gatewayId",
    },
  },
  "generate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/generateMap",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "machineId",
        "wire": "machineId",
      },
      {
        "arg": "filterProcesses",
        "wire": "filterProcesses",
      },
      {
        "arg": "machineIds",
        "wire": "machineIds",
      },
      {
        "arg": "machineGroupId",
        "wire": "machineGroupId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "machineGroupsCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "etagArg",
        "wire": "etag",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "getMachines": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/summaries/machines",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2015-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "tags",
        "2020-08-01",
        null,
      ],
      [
        "location",
        "2020-08-01",
        null,
      ],
      [
        "properties",
        "2020-08-01",
        null,
      ],
      [
        "properties.sku",
        "2020-08-01",
        null,
      ],
      [
        "properties.sku.name",
        "2020-08-01",
        null,
      ],
      [
        "properties.sku.capacityReservationLevel",
        "2020-08-01",
        null,
      ],
      [
        "properties.retentionInDays",
        "2020-08-01",
        null,
      ],
      [
        "properties.workspaceCapping",
        "2020-08-01",
        null,
      ],
      [
        "properties.workspaceCapping.dailyQuotaGb",
        "2020-08-01",
        null,
      ],
      [
        "properties.publicNetworkAccessForIngestion",
        "2020-08-01",
        null,
      ],
      [
        "properties.publicNetworkAccessForQuery",
        "2020-08-01",
        null,
      ],
      [
        "properties.forceCmkForQuery",
        "2020-08-01",
        null,
      ],
      [
        "properties.features",
        "2020-08-01",
        null,
      ],
      [
        "properties.features.enableDataExport",
        "2020-10-01",
        null,
      ],
      [
        "properties.features.immediatePurgeDataOn30Days",
        "2020-10-01",
        null,
      ],
      [
        "properties.features.enableLogAccessUsingOnlyResourcePermissions",
        "2020-10-01",
        null,
      ],
      [
        "properties.features.clusterResourceId",
        "2020-10-01",
        null,
      ],
      [
        "properties.features.disableLocalAuth",
        "2020-10-01",
        null,
      ],
      [
        "properties.features.dataAuthorizationMode",
        "2026-03-01",
        null,
      ],
      [
        "properties.defaultDataCollectionRuleResourceId",
        "2022-10-01",
        null,
      ],
      [
        "properties.replication",
        "2025-02-01",
        null,
      ],
      [
        "properties.replication.location",
        "2025-02-01",
        null,
      ],
      [
        "properties.replication.enabled",
        "2025-02-01",
        null,
      ],
      [
        "properties.failover",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2022-10-01",
        null,
      ],
      [
        "identity.type",
        "2022-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-01",
        null,
      ],
      [
        "etag",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspaceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Known values: Free, Standard, Premium, PerNode, PerGB2018, Standalone, CapacityReservation, LACluster.",
  ),
  "capacityReservationLevel": z.number().int().nullable().describe(
    "The capacity reservation level in GB for this workspace, when CapacityReservation sku is selected.",
  ).nullish(),
});

const WorkspaceCappingInput = z.object({
  "dailyQuotaGb": z.number().describe(
    "The workspace daily quota for ingestion.",
  ).nullish(),
});

const WorkspaceFeaturesInput = z.looseObject({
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
  "dataAuthorizationMode": z.boolean().nullable().describe(
    "Enable Data authorization mode for the workspace.",
  ).nullish(),
});

const WorkspaceReplicationPropertiesInput = z.object({
  "location": z.string().describe(
    "The location of the replication. Set at create; cannot change.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the replication is enabled or not. When true, workspace configuration and data is replicated to the specified location. If replication is been enabled, location must be provided.",
  ).nullish(),
});

const WorkspaceFailoverPropertiesInput = z.object({});

const WorkspacePropertiesInput = z.object({
  "sku": WorkspaceSkuInput.describe("The SKU of the workspace.").nullish(),
  "retentionInDays": z.number().int().nullable().describe(
    "The workspace data retention in days. Allowed values are per pricing plan. See pricing tiers documentation for details.",
  ).nullish(),
  "workspaceCapping": WorkspaceCappingInput.describe(
    "The daily volume cap for ingestion.",
  ).nullish(),
  "publicNetworkAccessForIngestion": z.string().describe(
    "The network access type for accessing Log Analytics ingestion. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "publicNetworkAccessForQuery": z.string().describe(
    "The network access type for accessing Log Analytics query. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "forceCmkForQuery": z.boolean().describe(
    "Indicates whether customer managed storage is mandatory for query management.",
  ).nullish(),
  "features": WorkspaceFeaturesInput.describe("Workspace features.").nullish(),
  "defaultDataCollectionRuleResourceId": z.string().describe(
    "The resource ID of the default Data Collection Rule to use for this workspace. Expected format is - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dcrName}.",
  ).nullish(),
  "replication": WorkspaceReplicationPropertiesInput.describe(
    "workspace replication properties.",
  ).nullish(),
  "failover": WorkspaceFailoverPropertiesInput.describe(
    "workspace failover properties.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "UserAssigned", "None"]).describe(
    "Type of managed service identity.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const WorkspaceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacityReservationLevel": z.number().int().nullable().nullish(),
});

const WorkspaceCappingCreate: z.ZodType = z.object({
  "dailyQuotaGb": z.number().nullish(),
});

const WorkspaceFeaturesCreate: z.ZodType = z.preprocess(
  dropKeys(["unifiedSentinelBillingOnly", "associations"]),
  z.looseObject({
    "enableDataExport": z.boolean().nullable().nullish(),
    "immediatePurgeDataOn30Days": z.boolean().nullable().nullish(),
    "enableLogAccessUsingOnlyResourcePermissions": z.boolean().nullable()
      .nullish(),
    "clusterResourceId": z.string().nullable().nullish(),
    "disableLocalAuth": z.boolean().nullable().nullish(),
    "dataAuthorizationMode": z.boolean().nullable().nullish(),
  }),
);

const WorkspaceReplicationPropertiesCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const WorkspaceFailoverPropertiesCreate: z.ZodType = z.object({});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "sku": WorkspaceSkuCreate.nullish(),
  "retentionInDays": z.number().int().nullable().nullish(),
  "workspaceCapping": WorkspaceCappingCreate.nullish(),
  "publicNetworkAccessForIngestion": z.string().nullish(),
  "publicNetworkAccessForQuery": z.string().nullish(),
  "forceCmkForQuery": z.boolean().nullish(),
  "features": WorkspaceFeaturesCreate.nullish(),
  "defaultDataCollectionRuleResourceId": z.string().nullish(),
  "replication": WorkspaceReplicationPropertiesCreate.nullish(),
  "failover": WorkspaceFailoverPropertiesCreate.nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const WorkspaceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacityReservationLevel": z.number().int().nullable().nullish(),
});

const WorkspaceCappingUpdate: z.ZodType = z.object({
  "dailyQuotaGb": z.number().nullish(),
});

const WorkspaceFeaturesUpdate: z.ZodType = z.preprocess(
  dropKeys(["unifiedSentinelBillingOnly", "associations"]),
  z.looseObject({
    "enableDataExport": z.boolean().nullable().nullish(),
    "immediatePurgeDataOn30Days": z.boolean().nullable().nullish(),
    "enableLogAccessUsingOnlyResourcePermissions": z.boolean().nullable()
      .nullish(),
    "clusterResourceId": z.string().nullable().nullish(),
    "disableLocalAuth": z.boolean().nullable().nullish(),
    "dataAuthorizationMode": z.boolean().nullable().nullish(),
  }),
);

const WorkspaceReplicationPropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const WorkspaceFailoverPropertiesUpdate: z.ZodType = z.object({});

const WorkspacePropertiesUpdate: z.ZodType = z.object({
  "sku": WorkspaceSkuUpdate.nullish(),
  "retentionInDays": z.number().int().nullable().nullish(),
  "workspaceCapping": WorkspaceCappingUpdate.nullish(),
  "publicNetworkAccessForIngestion": z.string().nullish(),
  "publicNetworkAccessForQuery": z.string().nullish(),
  "forceCmkForQuery": z.boolean().nullish(),
  "features": WorkspaceFeaturesUpdate.nullish(),
  "defaultDataCollectionRuleResourceId": z.string().nullish(),
  "replication": WorkspaceReplicationPropertiesUpdate.nullish(),
  "failover": WorkspaceFailoverPropertiesUpdate.nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const WorkspacePurgeBodyFiltersInput = z.object({
  "column": z.string().describe(
    "The column of the table over which the given query should run",
  ).nullish(),
  "operator": z.string().describe(
    "A query operator to evaluate over the provided column and value(s). Supported operators are ==, =~, in, in~, >, >=, <, <=, between, and have the same behavior as they would in a KQL query.",
  ).nullish(),
  "value": z.unknown().describe(
    "the value for the operator to function over. This can be a number (e.g., > 100), a string (timestamp >= '2017-09-01') or array of values.",
  ).nullish(),
  "key": z.string().describe(
    "When filtering over custom dimensions, this key will be used as the name of the custom dimension.",
  ).nullish(),
});

const WorkspacePurgeLakeDataTimeRangeInput = z.object({
  "startTime": z.string().describe(
    "The inclusive start of the time range, in UTC. Must fall on an hour boundary (minutes and seconds must be zero).",
  ),
  "endTime": z.string().describe(
    "The exclusive end of the time range, in UTC. Must fall on an hour boundary and be earlier than the start of the current hour.",
  ),
});

const MachineReferenceWithHintsInput = z.looseObject({
  "id": z.string().describe("Resource URI."),
  "kind": z.string().describe(
    "Specifies the sub-class of the reference. Known values: ref:machine, ref:machinewithhints, ref:process, ref:port, ref:onmachine, ref:clientgroup.",
  ),
  "properties": z.object({}).describe(
    "Machine reference with name and os hints.",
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

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkspacePropertiesUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkspacePropertiesInput.describe("Workspace properties.")
    .nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "etag": z.string().describe("The etag of the workspace.").nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces. Registered at `@swamp/azure/operationalinsights/workspace`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listKeys, schemaGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: gatewaysDelete, generate, machineGroupsCreate, getMachines",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.OperationalInsights/workspaces as last read from Azure",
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
    item: {
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a workspace instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a workspace resource. To recover the workspace, create it again with the same name, in the same subscription, resource group and location. The name is kept for 14 days and cannot be used for another workspace. To remove the workspace completely and release the name, use the force flag.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Deletes the workspace without the recovery option. A workspace that was deleted with this flag cannot be recovered.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "listByWorkspace": {
      description: "Gets the available service tiers for the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByWorkspace"],
          "listByWorkspace",
          args,
          false,
        ),
    },
    "disable": {
      description: "Disables an intelligence pack for a given workspace.",
      arguments: z.object({
        "intelligencePackName": z.string().describe(
          "Path parameter intelligencePackName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
    "enable": {
      description: "Enables an intelligence pack for a given workspace.",
      arguments: z.object({
        "intelligencePackName": z.string().describe(
          "Path parameter intelligencePackName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
    "intelligencePacksList": {
      description:
        "Lists all the intelligence packs possible and whether they are enabled or disabled for a given workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["intelligencePacksList"],
          "intelligencePacksList",
          args,
          false,
        ),
    },
    "managementGroupsList": {
      description: "Gets a list of management groups connected to a workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managementGroupsList"],
          "managementGroupsList",
          args,
          false,
        ),
    },
    "getSharedKeys": {
      description: "Gets the shared keys for a workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSharedKeys"],
          "getSharedKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerate": {
      description:
        "Regenerates the shared keys for a Log Analytics Workspace. These keys are used to connect Microsoft Operational Insights agents to the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerate"],
          "regenerate",
          args,
          true,
          "secretResult",
        ),
    },
    "usagesList": {
      description: "Gets a list of usage metrics for a workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["usagesList"],
          "usagesList",
          args,
          false,
        ),
    },
    "purge": {
      description:
        "Purges data in an Log Analytics workspace by a set of user-defined filters.",
      arguments: z.object({
        "table": z.string().describe("Table from which to purge data.")
          .nullish(),
        "filters": z.array(WorkspacePurgeBodyFiltersInput).describe(
          "The set of columns and filters (queries) to run over them to purge the resulting data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["purge"], "purge", args, true),
    },
    "purgeLakeData": {
      description:
        "Purges data lake data in a Log Analytics workspace for a table over a specified time range.",
      arguments: z.object({
        "table": z.string().describe(
          "The name of the table from which to purge data lake data. Must be an Auxiliary table, or an Analytics table that is mirrored to the data lake.",
        ).nullish(),
        "timeRange": WorkspacePurgeLakeDataTimeRangeInput.describe(
          "The time range over which data lake data is purged.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["purgeLakeData"],
          "purgeLakeData",
          args,
          true,
        ),
    },
    "failback": {
      description: "Deactivates failover for the specified workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failback"], "failback", args, true),
    },
    "listKeys": {
      description:
        "Gets the shared keys for a Log Analytics Workspace. These keys are used to connect Microsoft Operational Insights agents to the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "schemaGet": {
      description: "Gets the schema for a given workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["schemaGet"],
          "schemaGet",
          args,
          false,
        ),
    },
    "gatewaysDelete": {
      description: "Delete a Log Analytics gateway.",
      arguments: z.object({
        "gatewayId": z.string().describe("Path parameter gatewayId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gatewaysDelete"],
          "gatewaysDelete",
          args,
          true,
        ),
    },
    "generate": {
      description: "Generates the specified map.",
      arguments: z.object({
        "startTime": z.string().describe("Map interval start time.").nullish(),
        "endTime": z.string().describe("Map interval end time.").nullish(),
        "kind": z.string().describe(
          "The type of map to create. Known values: map:single-machine-dependency, map:machine-group-dependency, map:machine-list-dependency.",
        ).nullish(),
        "machineId": z.string().describe(
          "URI of machine resource for which to generate the map.",
        ).nullish(),
        "filterProcesses": z.boolean().describe(
          "If true, only processes between specified machines will be included. Any connections in or out of those processes will be included.",
        ).nullish(),
        "machineIds": z.array(z.string()).describe(
          "a list of URIs of machine resources for which to generate the map.",
        ).nullish(),
        "machineGroupId": z.string().describe(
          "URI of machine group resource for which to generate the map.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["generate"], "generate", args, true),
    },
    "machineGroupsCreate": {
      description: "Creates a new machine group.",
      arguments: z.object({
        "etagArg": z.string().describe("Resource ETAG.").nullish(),
        "kind": z.string().describe(
          "Additional resource type qualifier. Known values: machine, process, port, clientGroup, machineGroup.",
        ).nullish(),
        "propertiesArg": z.object({
          "groupType": z.string().describe(
            "Type of the machine group Known values: unknown, azure-cs, azure-sf, azure-vmss, user-static.",
          ).nullish(),
          "displayName": z.string().describe("User defined name for the group"),
          "count": z.number().int().describe(
            "Count of machines in this group. The value of count may be bigger than the number of machines in case of the group has been truncated due to exceeding the max number of machines a group can handle.",
          ).nullish(),
          "machines": z.array(MachineReferenceWithHintsInput).describe(
            "References of the machines in this group. The hints within each reference do not represent the current value of the corresponding fields. They are a snapshot created during the last time the machine group was updated.",
          ).nullish(),
        }).describe("Resource properties.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["machineGroupsCreate"],
          "machineGroupsCreate",
          args,
          true,
        ),
    },
    "getMachines": {
      description:
        "Returns summary information about the machines in the workspace.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMachines"],
          "getMachines",
          args,
          false,
        ),
    },
  },
};
