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

// Auto-generated extension model for @swamp/azure/offazure/master-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites.
 *
 * A MasterSite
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}",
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
      "2020-07-07",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}",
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
      "2020-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}",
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
      "2020-07-07",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}",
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
      "2020-07-07",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites",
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
      "2020-07-07",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OffAzure/masterSites",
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
      "2020-07-07",
    ],
  },
  "errorSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/errorSummary",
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
  "refreshArcStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/refreshArcStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "masterSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}",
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
      "2020-07-07",
    ],
    "fieldVersions": [
      [
        "tags",
        "2023-06-06",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MasterSitePropertiesCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "allowMultipleSites": z.boolean().nullish(),
  "sites": z.array(z.string()).nullish(),
  "customerStorageAccountArmId": z.string().nullish(),
});

const MasterSiteUpdatePropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "allowMultipleSites": z.boolean().nullish(),
  "sites": z.array(z.string()).nullish(),
  "customerStorageAccountArmId": z.string().nullish(),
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

const ResourceId = z.looseObject({
  "id": z.string().describe("id name").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("state status").nullish(),
  "description": z.string().describe("description string").nullish(),
  "actionsRequired": z.string().describe("actions required").nullish(),
});

const PrivateEndpointConnectionPropertiesV2 = z.looseObject({
  "groupIds": z.array(z.string()).describe("array of group ids").nullish(),
  "provisioningState": z.string().describe("provisioning state enum").nullish(),
  "privateEndpoint": ResourceId.describe("private endpoints").nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("private endpoints connection state").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(" Private link resource name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionPropertiesV2.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const MasterSiteProperties = z.looseObject({
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the state of public network access.",
  ).nullish(),
  "allowMultipleSites": z.boolean().describe(
    "Gets or sets a value indicating whether multiple sites per site type are\nallowed.",
  ).nullish(),
  "sites": z.array(z.string()).describe(
    "Gets or sets the sites that are a part of Master Site.\nThe key\nshould contain the Site ARM name.",
  ).nullish(),
  "customerStorageAccountArmId": z.string().describe(
    "Gets or sets a value for customer storage account ARM id.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Gets the private endpoint connections.",
  ).nullish(),
  "nestedSites": z.array(z.string()).describe(
    "Gets the nested sites under Master Site.",
  ).nullish(),
  "provisioningState": z.string().describe("provisioning state enum").nullish(),
  "lastRefreshArcStatusTime": z.string().describe(
    "Gets the last refresh time of arc status in UTC.",
  ).nullish(),
});

const MasterSite = z.looseObject({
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
  "properties": MasterSiteProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MasterSitePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MasterSiteUpdatePropertiesUpdate.nullish(),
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
    "Name of the master-site (path parameter siteName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "publicNetworkAccess": z.string().describe(
      "Gets or sets the state of public network access. Known values: NotSpecified, Enabled, Disabled.",
    ).nullish(),
    "allowMultipleSites": z.boolean().describe(
      "Gets or sets a value indicating whether multiple sites per site type are\nallowed.",
    ).nullish(),
    "sites": z.array(z.string()).describe(
      "Gets or sets the sites that are a part of Master Site.\nThe key\nshould contain the Site ARM name.",
    ).nullish(),
    "customerStorageAccountArmId": z.string().describe(
      "Gets or sets a value for customer storage account ARM id.",
    ).nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites. Registered at `@swamp/azure/offazure/master-site`. */
export const model = {
  type: "@swamp/azure/offazure/master-site",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
      description: "Microsoft.OffAzure/masterSites as last read from Azure",
      schema: MasterSite,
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
      description: "A master-site found by list, named from its ARM ID",
      schema: MasterSite,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the master-site, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MasterSite",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site is gone.",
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
      description: "Method to delete a site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List master-site resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "errorSummary": {
      description:
        "Method to get error summary from master site for an appliance.",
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
    "refreshArcStatus": {
      description:
        "Method to refresh arc status from master site for an appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshArcStatus"],
          "refreshArcStatus",
          args,
          true,
        ),
    },
  },
};
