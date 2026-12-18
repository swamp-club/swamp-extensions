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

// Auto-generated extension model for @swamp/azure/offazure/master-site-sql-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites.
 *
 * SQL site web model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "list:listByMasterSite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "errorSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/errorSummary",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "applianceName",
        "wire": "applianceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "exportUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/exportUri",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "jobArmId",
        "wire": "jobArmId",
      },
      {
        "arg": "uri",
        "wire": "uri",
      },
      {
        "arg": "importType",
        "wire": "importType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
    ],
  },
  "exportSqlServerErrors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/exportSqlServerErrors",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "exportSqlServers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/exportSqlServers",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "applianceName",
        "wire": "applianceName",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/refresh",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "applianceName",
        "wire": "applianceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "summary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/summary",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "importUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/importUri",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "jobArmId",
        "wire": "jobArmId",
      },
      {
        "arg": "uri",
        "wire": "uri",
      },
      {
        "arg": "importType",
        "wire": "importType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
    ],
  },
  "validateAndImportUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/validateAndImportUri",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "jobArmId",
        "wire": "jobArmId",
      },
      {
        "arg": "uri",
        "wire": "uri",
      },
      {
        "arg": "importType",
        "wire": "importType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "masterSites/sqlSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "sqlSiteName": "name",
    },
    "knownApiVersions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.machineResourceId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.arcScope",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.arcScope.locations",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.arcScope.scopeType",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.arcScope.subscriptionOrResourceGroupIds",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.arcScope.syncType",
        "2024-12-01-preview",
        null,
      ],
      [
        "properties.arcScope.tagSyncMode",
        "2024-12-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SiteSpnPropertiesInput = z.object({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id for the service principal with which the\non-premise\nmanagement/data plane components would communicate with\nour Azure services.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Gets or sets the application/client Id for the service principal with which\nthe\non-premise management/data plane components would communicate\nwith our Azure\nservices.",
  ).nullish(),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the service principal with which the on-premise\n\nmanagement/data plane components would communicate with our Azure\nservices.",
  ).nullish(),
  "audience": z.string().describe(
    "Gets or sets the intended audience for the service principal.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "Gets or sets the AAD Authority URL which was used to request the token for\nthe\nservice principal.",
  ).nullish(),
  "rawCertData": z.string().describe(
    "Gets or sets the raw certificate data for building certificate expiry flows.",
  ).nullish(),
  "machineResourceId": z.string().describe(
    "Gets or sets the ARM ID of the arc for servers resource.",
  ).nullish(),
});

const SiteAgentPropertiesInput = z.object({
  "keyVaultUri": z.string().describe("Gets or sets the key vault URI.")
    .nullish(),
  "keyVaultId": z.string().describe("Gets or sets the key vault ARM Id.")
    .nullish(),
});

const SiteAppliancePropertiesInput = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesInput.describe(
    "Gets or sets the service principal identity details used by agent for  communication              to the service.",
  ).nullish(),
  "agentDetails": SiteAgentPropertiesInput.describe(
    "Gets or sets the on-premises agent details.",
  ).nullish(),
  "applianceName": z.string().describe("Gets or sets the Appliance Name.")
    .nullish(),
});

const ArcScopePropertiesInput = z.object({
  "locations": z.array(z.string()).describe(
    "Locations to discover Arc resources from.",
  ).nullish(),
  "scopeType": z.string().describe(
    "The type of scope, currently supporting SubscriptionOrResourceGroupIds only. Known values: SubscriptionOrResourceGroupIds.",
  ),
  "subscriptionOrResourceGroupIds": z.array(z.string()).describe(
    "List of subscription or resource group ARM IDs. Allowed only if scopeType is SubscriptionOrResourceGroupIds.",
  ).nullish(),
  "syncType": z.string().describe(
    "The type of sync, currently supporting Manual and Periodic. Known values: Manual, Periodic.",
  ).nullish(),
  "tagSyncMode": z.string().describe(
    "Tag Sync Confirmation. If Enabled, tags on Arc resources will be synced to Azure Migrate resources. Known values: Enabled, Disabled.",
  ).nullish(),
});

const SqlSitePropertiesInput = z.object({
  "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesInput)
    .describe(
      "Gets or sets the appliance details used by service to communicate\n\nto the appliance.",
    ).nullish(),
  "discoveryScenario": z.string().describe(
    "Gets or sets the discovery scenario. Known values: Migrate, DR.",
  ).nullish(),
  "arcScope": ArcScopePropertiesInput.describe(
    "Gets or sets the Arc scope properties for the sql site.",
  ).nullish(),
});

const SiteSpnPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "audience": z.string().nullish(),
  "aadAuthority": z.string().nullish(),
  "rawCertData": z.string().nullish(),
  "machineResourceId": z.string().nullish(),
});

const SiteAgentPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyVaultId": z.string().nullish(),
});

const SiteAppliancePropertiesCreate: z.ZodType = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesCreate.nullish(),
  "agentDetails": SiteAgentPropertiesCreate.nullish(),
  "applianceName": z.string().nullish(),
});

const ArcScopePropertiesCreate: z.ZodType = z.object({
  "locations": z.array(z.string()).nullish(),
  "scopeType": z.string().nullish(),
  "subscriptionOrResourceGroupIds": z.array(z.string()).nullish(),
  "syncType": z.string().nullish(),
  "tagSyncMode": z.string().nullish(),
});

const SqlSitePropertiesCreate: z.ZodType = z.object({
  "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesCreate)
    .nullish(),
  "discoveryScenario": z.string().nullish(),
  "arcScope": ArcScopePropertiesCreate.nullish(),
});

const SiteSpnPropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "audience": z.string().nullish(),
  "aadAuthority": z.string().nullish(),
  "rawCertData": z.string().nullish(),
  "machineResourceId": z.string().nullish(),
});

const SiteAgentPropertiesUpdate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyVaultId": z.string().nullish(),
});

const SiteAppliancePropertiesUpdate: z.ZodType = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesUpdate.nullish(),
  "agentDetails": SiteAgentPropertiesUpdate.nullish(),
  "applianceName": z.string().nullish(),
});

const ArcScopePropertiesUpdateUpdate: z.ZodType = z.object({
  "locations": z.array(z.string()).nullish(),
  "scopeType": z.string().nullish(),
  "subscriptionOrResourceGroupIds": z.array(z.string()).nullish(),
  "syncType": z.string().nullish(),
  "tagSyncMode": z.string().nullish(),
});

const SqlSiteUpdatePropertiesUpdate: z.ZodType = z.object({
  "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesUpdate)
    .nullish(),
  "discoveryScenario": z.string().nullish(),
  "arcScope": ArcScopePropertiesUpdateUpdate.nullish(),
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

const SiteSpnProperties = z.looseObject({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id for the service principal with which the\non-premise\nmanagement/data plane components would communicate with\nour Azure services.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Gets or sets the application/client Id for the service principal with which\nthe\non-premise management/data plane components would communicate\nwith our Azure\nservices.",
  ).nullish(),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the service principal with which the on-premise\n\nmanagement/data plane components would communicate with our Azure\nservices.",
  ).nullish(),
  "audience": z.string().describe(
    "Gets or sets the intended audience for the service principal.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "Gets or sets the AAD Authority URL which was used to request the token for\nthe\nservice principal.",
  ).nullish(),
  "rawCertData": z.string().describe(
    "Gets or sets the raw certificate data for building certificate expiry flows.",
  ).nullish(),
  "machineResourceId": z.string().describe(
    "Gets or sets the ARM ID of the arc for servers resource.",
  ).nullish(),
});

const SiteAgentProperties = z.looseObject({
  "id": z.string().describe("Gets the ID of the agent.").nullish(),
  "version": z.string().describe("Gets the version of the agent.").nullish(),
  "lastHeartBeatUtc": z.string().describe(
    "Gets the last heartbeat time of the agent in UTC.",
  ).nullish(),
  "keyVaultUri": z.string().describe("Gets or sets the key vault URI.")
    .nullish(),
  "keyVaultId": z.string().describe("Gets or sets the key vault ARM Id.")
    .nullish(),
});

const SiteApplianceProperties = z.looseObject({
  "servicePrincipalIdentityDetails": SiteSpnProperties.describe(
    "Gets or sets the service principal identity details used by agent for  communication              to the service.",
  ).nullish(),
  "agentDetails": SiteAgentProperties.describe(
    "Gets or sets the on-premises agent details.",
  ).nullish(),
  "applianceName": z.string().describe("Gets or sets the Appliance Name.")
    .nullish(),
});

const ArcScopeProperties = z.looseObject({
  "locations": z.array(z.string()).describe(
    "Locations to discover Arc resources from.",
  ).nullish(),
  "scopeType": z.string().describe(
    "The type of scope, currently supporting SubscriptionOrResourceGroupIds only.",
  ).nullish(),
  "subscriptionOrResourceGroupIds": z.array(z.string()).describe(
    "List of subscription or resource group ARM IDs. Allowed only if scopeType is SubscriptionOrResourceGroupIds.",
  ).nullish(),
  "syncType": z.string().describe(
    "The type of sync, currently supporting Manual and Periodic.",
  ).nullish(),
  "tagSyncMode": z.string().describe(
    "Tag Sync Confirmation. If Enabled, tags on Arc resources will be synced to Azure Migrate resources.",
  ).nullish(),
  "lastSuccessfulSyncTime": z.string().describe(
    "Gets the last successful sync time of arc site in UTC.",
  ).nullish(),
});

const SqlSiteProperties = z.looseObject({
  "siteAppliancePropertiesCollection": z.array(SiteApplianceProperties)
    .describe(
      "Gets or sets the appliance details used by service to communicate\n\nto the appliance.",
    ).nullish(),
  "discoveryScenario": z.string().describe(
    "Gets or sets the discovery scenario.",
  ).nullish(),
  "serviceEndpoint": z.string().describe("Gets the service endpoint.")
    .nullish(),
  "provisioningState": z.string().describe("provisioning state enum").nullish(),
  "arcScope": ArcScopeProperties.describe(
    "Gets or sets the Arc scope properties for the sql site.",
  ).nullish(),
});

const SqlSite = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("SQL site name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SqlSiteProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SqlSitePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SqlSiteUpdatePropertiesUpdate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the master-site-sql-site (path parameter sqlSiteName).",
  ).optional(),
  "properties": z.object({
    "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesInput)
      .describe(
        "Gets or sets the appliance details used by service to communicate\n\nto the appliance.",
      ).nullish(),
    "discoveryScenario": z.string().describe(
      "Gets or sets the discovery scenario. Known values: Migrate, DR.",
    ).nullish(),
    "arcScope": z.object({
      "locations": z.array(z.string()).describe(
        "Locations to discover Arc resources from.",
      ).nullish(),
      "scopeType": z.string().describe(
        "The type of scope, currently supporting SubscriptionOrResourceGroupIds only. Known values: SubscriptionOrResourceGroupIds.",
      ).nullish(),
      "subscriptionOrResourceGroupIds": z.array(z.string()).describe(
        "List of subscription or resource group ARM IDs. Allowed only if scopeType is SubscriptionOrResourceGroupIds.",
      ).nullish(),
      "syncType": z.string().describe(
        "The type of sync, currently supporting Manual and Periodic. Known values: Manual, Periodic.",
      ).nullish(),
      "tagSyncMode": z.string().describe(
        "Tag Sync Confirmation. If Enabled, tags on Arc resources will be synced to Azure Migrate resources. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe("Gets or sets the Arc scope properties for the sql site.")
      .nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites. Registered at `@swamp/azure/offazure/master-site-sql-site`. */
export const model = {
  type: "@swamp/azure/offazure/master-site-sql-site",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.OffAzure/masterSites/sqlSites as last read from Azure",
      schema: SqlSite,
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
        "A master-site-sql-site found by list, named from its ARM ID",
      schema: SqlSite,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the master-site-sql-site, or converge it to the definition (PUT is idempotent).",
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
      description: "Method to get a site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site-sql-site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Method to update an existing site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the SQL site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List master-site-sql-site resources; each is stored as an item named from its ARM ID. Operations: listByMasterSite.",
      arguments: z.object({
        listOperation: z.enum(["listByMasterSite"]).default("listByMasterSite")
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
    "errorSummary": {
      description: "Method to get error summary from SQL site.",
      arguments: z.object({
        "applianceName": z.string().describe("Gets or sets the Appliance Name.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["errorSummary"],
          "errorSummary",
          args,
          true,
        ),
    },
    "exportUri": {
      description: "Method to generate export/read SAS uri for import.",
      arguments: z.object({
        "jobArmId": z.string().describe("Gets or sets the job ARM ID.")
          .nullish(),
        "uri": z.string().describe("Gets or sets the SAS URI.").nullish(),
        "importType": z.string().describe(
          "Gets or sets the import type. Known values: Unknown, AzureMigrateCsv.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["exportUri"], "exportUri", args, true),
    },
    "exportSqlServerErrors": {
      description: "Method to generate report containing SQL servers.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportSqlServerErrors"],
          "exportSqlServerErrors",
          args,
          true,
        ),
    },
    "exportSqlServers": {
      description: "Method to generate report containing SQL servers.",
      arguments: z.object({
        "applianceName": z.string().describe("Gets or sets the Appliance Name.")
          .nullish(),
        "filter": z.string().describe("filter options.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportSqlServers"],
          "exportSqlServers",
          args,
          true,
        ),
    },
    "refresh": {
      description: "Method to refresh a site.",
      arguments: z.object({
        "applianceName": z.string().describe(
          "Gets or sets the appliance name of the agent in the site.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
    "summary": {
      description: "Method to get site usage/summary.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["summary"], "summary", args, true),
    },
    "importUri": {
      description:
        "Initiates SQL inventory import process. This is an asynchronous operation that returns a 202 Accepted response and requires polling for completion status.",
      arguments: z.object({
        "jobArmId": z.string().describe("Gets or sets the job ARM ID.")
          .nullish(),
        "uri": z.string().describe("Gets or sets the SAS URI.").nullish(),
        "importType": z.string().describe(
          "Gets or sets the import type. Known values: Unknown, AzureMigrateCsv.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["importUri"], "importUri", args, true),
    },
    "validateAndImportUri": {
      description:
        "Validates SQL inventory data for format and correctness before attempting import. This is a safer alternative to direct import as it prevents failed imports due to invalid data. The operation performs validation checks first and only proceeds with import if all checks pass.",
      arguments: z.object({
        "jobArmId": z.string().describe("Gets or sets the job ARM ID.")
          .nullish(),
        "uri": z.string().describe("Gets or sets the SAS URI.").nullish(),
        "importType": z.string().describe(
          "Gets or sets the import type. Known values: Unknown, AzureMigrateCsv.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateAndImportUri"],
          "validateAndImportUri",
          args,
          true,
        ),
    },
  },
};
