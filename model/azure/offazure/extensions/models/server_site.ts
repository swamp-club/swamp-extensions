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

// Auto-generated extension model for @swamp/azure/offazure/server-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/serverSites.
 *
 * A ServerSiteResource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OffAzure/serverSites",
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
  "computeErrorSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/computeErrorSummary",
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
  "computeusage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/computeusage",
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
  "exportApplications": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/exportApplications",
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
  "exportMachineErrors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/exportMachineErrors",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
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
  "listHealthSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/listHealthSummary",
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
  "refreshSite": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/refreshSite",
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
  "summary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/summary",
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
  "updateDependencyMapStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/updateDependencyMapStatus",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machines",
        "wire": "machines",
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
  "updateProperties": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/updateProperties",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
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
  "clientGroupMembers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/clientGroupMembers",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machineId",
        "wire": "machineId",
      },
      {
        "arg": "processGroupName",
        "wire": "processGroupName",
      },
      {
        "arg": "processName",
        "wire": "processName",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "filters",
        "wire": "filters",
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
  "exportDependencies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/exportDependencies",
    "lro": true,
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
  "generateCoarseMap": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/generateCoarseMap",
    "lro": true,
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
        "arg": "filters",
        "wire": "filters",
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
  "generateDetailedMap": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/generateDetailedMap",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machineId",
        "wire": "machineId",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "filters",
        "wire": "filters",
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
  "serverGroupMembers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/serverGroupMembers",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serverPort",
        "wire": "serverPort",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "filters",
        "wire": "filters",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "serverSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "name",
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
        "properties.servicePrincipalIdentityDetails.machineResourceId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.tenantId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.applicationId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.objectId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.audience",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.aadAuthority",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.rawCertData",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].servicePrincipalIdentityDetails.machineResourceId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].agentDetails",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].agentDetails.keyVaultUri",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].agentDetails.keyVaultId",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.siteAppliancePropertiesCollection[].applianceName",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.discoveryScenario",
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

const ServerSitesPropertiesInput = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesInput.describe(
    "Gets or sets the service principal identity details used by agent for communication to the service.",
  ).nullish(),
  "agentDetails": SiteAgentPropertiesInput.describe(
    "Gets or sets the on-premises agent details.",
  ).nullish(),
  "applianceName": z.string().describe("Gets or sets the Appliance Name.")
    .nullish(),
  "discoverySolutionId": z.string().describe(
    "Gets or sets the ARM ID of migration hub solution for SDS.",
  ).nullish(),
  "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesInput)
    .describe(
      "Gets or sets the appliance details used by service to communicate to the appliance.",
    ).nullish(),
  "discoveryScenario": z.string().describe(
    "Gets or sets the discovery scenario. Known values: Migrate, DR.",
  ).nullish(),
  "arcScope": ArcScopePropertiesInput.describe(
    "Gets or sets the Arc scope properties for the server site.",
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

const ServerSitesPropertiesCreate: z.ZodType = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesCreate.nullish(),
  "agentDetails": SiteAgentPropertiesCreate.nullish(),
  "applianceName": z.string().nullish(),
  "discoverySolutionId": z.string().nullish(),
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

const ServerSiteResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "servicePrincipalIdentityDetails": SiteSpnPropertiesUpdate.nullish(),
  "agentDetails": SiteAgentPropertiesUpdate.nullish(),
  "applianceName": z.string().nullish(),
  "discoverySolutionId": z.string().nullish(),
  "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesUpdate)
    .nullish(),
  "arcScope": ArcScopePropertiesUpdateUpdate.nullish(),
});

const RequestExportMachineErrorsPropertiesInput = z.object({
  "discoveryScope": z.string().describe(
    "Gets or sets the discovery scope. Known values: AppsAndRoles, DependencyMap, StaticData, SQLServerConnectionInfo.",
  ).nullish(),
});

const DependencyMapMachineInputInput = z.object({
  "machineId": z.string().describe("Gets or sets the ARM id of the machine.")
    .nullish(),
  "isDependencyMapToBeEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether\ndependency mapping is to\nbe enabled or not.",
  ).nullish(),
});

const MachineMetadataInput = z.object({
  "machineArmId": z.string().describe("arm id of the machine."),
  "dependencyMapping": z.string().describe(
    "value representing state of dependency mapping (enabled/disabled).",
  ),
  "tags": z.record(z.string(), z.string().nullable()).describe("machine tags"),
});

const DependencyMapServiceMapextensionsDependencyMapRequestFiltersInput = z
  .object({
    "machineIds": z.array(z.string()).describe("array of machine ids")
      .nullish(),
    "processIds": z.array(z.string()).describe("array of process Ids")
      .nullish(),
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

const ServerSitesProperties = z.looseObject({
  "masterSiteId": z.string().describe(
    "Gets the Master Site this site is linked to.",
  ).nullish(),
  "servicePrincipalIdentityDetails": SiteSpnProperties.describe(
    "Gets or sets the service principal identity details used by agent for communication to the service.",
  ).nullish(),
  "agentDetails": SiteAgentProperties.describe(
    "Gets or sets the on-premises agent details.",
  ).nullish(),
  "applianceName": z.string().describe("Gets or sets the Appliance Name.")
    .nullish(),
  "discoverySolutionId": z.string().describe(
    "Gets or sets the ARM ID of migration hub solution for SDS.",
  ).nullish(),
  "serviceEndpoint": z.string().describe("Gets the service endpoint.")
    .nullish(),
  "siteAppliancePropertiesCollection": z.array(SiteApplianceProperties)
    .describe(
      "Gets or sets the appliance details used by service to communicate to the appliance.",
    ).nullish(),
  "discoveryScenario": z.string().describe(
    "Gets or sets the discovery scenario.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "arcScope": ArcScopeProperties.describe(
    "Gets or sets the Arc scope properties for the server site.",
  ).nullish(),
});

const ServerSiteResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Site name").nullish(),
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
  "properties": ServerSitesProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServerSitesPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServerSiteResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the server-site (path parameter siteName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "servicePrincipalIdentityDetails": SiteSpnPropertiesInput.describe(
      "Gets or sets the service principal identity details used by agent for communication to the service.",
    ).nullish(),
    "agentDetails": SiteAgentPropertiesInput.describe(
      "Gets or sets the on-premises agent details.",
    ).nullish(),
    "applianceName": z.string().describe("Gets or sets the Appliance Name.")
      .nullish(),
    "discoverySolutionId": z.string().describe(
      "Gets or sets the ARM ID of migration hub solution for SDS.",
    ).nullish(),
    "siteAppliancePropertiesCollection": z.array(SiteAppliancePropertiesInput)
      .describe(
        "Gets or sets the appliance details used by service to communicate to the appliance.",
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
    }).describe("Gets or sets the Arc scope properties for the server site.")
      .nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/serverSites. Registered at `@swamp/azure/offazure/server-site`. */
export const model = {
  type: "@swamp/azure/offazure/server-site",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.OffAzure/serverSites as last read from Azure",
      schema: ServerSiteResource,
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
      description: "A server-site found by list, named from its ARM ID",
      schema: ServerSiteResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-site, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ServerSiteResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ServerSiteResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ServerSiteResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-site resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "computeErrorSummary": {
      description: "Get the error summary for a server site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["computeErrorSummary"],
          "computeErrorSummary",
          args,
          true,
        ),
    },
    "computeusage": {
      description: "Get a serve site usage.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["computeusage"],
          "computeusage",
          args,
          true,
        ),
    },
    "exportApplications": {
      description: "Method to generate report containing",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportApplications"],
          "exportApplications",
          args,
          true,
        ),
    },
    "exportMachineErrors": {
      description: "Method to generate report containing",
      arguments: z.object({
        "propertiesArg": RequestExportMachineErrorsPropertiesInput.describe(
          "Gets or sets the properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportMachineErrors"],
          "exportMachineErrors",
          args,
          true,
        ),
    },
    "listHealthSummary": {
      description: "Method to get site health summary.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHealthSummary"],
          "listHealthSummary",
          args,
          false,
        ),
    },
    "refreshSite": {
      description: "Operation to refresh a site",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSite"],
          "refreshSite",
          args,
          true,
        ),
    },
    "summary": {
      description: "Method to get site usage.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["summary"], "summary", args, true),
    },
    "updateDependencyMapStatus": {
      description:
        "Method to enable disable dependency map status for machines",
      arguments: z.object({
        "machines": z.array(DependencyMapMachineInputInput).describe(
          "Gets or sets the machine collection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateDependencyMapStatus"],
          "updateDependencyMapStatus",
          args,
          true,
        ),
    },
    "updateProperties": {
      description: "Operation to update custom properties for servers",
      arguments: z.object({
        "value": z.array(MachineMetadataInput).describe(
          "The list of Machine MetaData.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateProperties"],
          "updateProperties",
          args,
          true,
        ),
    },
    "clientGroupMembers": {
      description:
        "API to list client group members for the selected client group.",
      arguments: z.object({
        "machineId": z.string().describe("id of machine").nullish(),
        "processGroupName": z.string().describe("process group name").nullish(),
        "processName": z.string().describe("name of process").nullish(),
        "startTime": z.string().describe("start time").nullish(),
        "endTime": z.string().describe("end time").nullish(),
        "filters":
          DependencyMapServiceMapextensionsDependencyMapRequestFiltersInput
            .describe("optional filters").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clientGroupMembers"],
          "clientGroupMembers",
          args,
          true,
        ),
    },
    "exportDependencies": {
      description: "API to generate report containing agentless dependencies.",
      arguments: z.object({
        "startTime": z.string().describe("start time").nullish(),
        "endTime": z.string().describe("end time").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportDependencies"],
          "exportDependencies",
          args,
          true,
        ),
    },
    "generateCoarseMap": {
      description: "API to generate coarse map for the list of machines.",
      arguments: z.object({
        "startTime": z.string().describe("start time").nullish(),
        "endTime": z.string().describe("end time").nullish(),
        "filters":
          DependencyMapServiceMapextensionsDependencyMapRequestFiltersInput
            .describe("optional filters").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateCoarseMap"],
          "generateCoarseMap",
          args,
          true,
        ),
    },
    "generateDetailedMap": {
      description: "API to generate detailed map for a selected machine.",
      arguments: z.object({
        "machineId": z.string().describe("id of machine").nullish(),
        "startTime": z.string().describe("start time").nullish(),
        "endTime": z.string().describe("end time").nullish(),
        "filters":
          DependencyMapServiceMapextensionsDependencyMapRequestFiltersInput
            .describe("optional filters").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateDetailedMap"],
          "generateDetailedMap",
          args,
          true,
        ),
    },
    "serverGroupMembers": {
      description:
        "API to list server group members for the selected server group.",
      arguments: z.object({
        "serverPort": z.number().int().describe("port of server").nullish(),
        "startTime": z.string().describe("start time").nullish(),
        "endTime": z.string().describe("end time").nullish(),
        "filters":
          DependencyMapServiceMapextensionsDependencyMapRequestFiltersInput
            .describe("optional filters").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverGroupMembers"],
          "serverGroupMembers",
          args,
          true,
        ),
    },
  },
};
