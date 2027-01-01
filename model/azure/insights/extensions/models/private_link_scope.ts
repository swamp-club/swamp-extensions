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

// Auto-generated extension model for @swamp/azure/insights/private-link-scope
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/privateLinkScopes.
 *
 * An Azure Monitor PrivateLinkScope definition.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes/{scopeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/privateLinkScopes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "privateLinkScopes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopes/{scopeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scopeName": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
      "2021-09-01",
      "2021-07-01-preview",
      "2019-10-17-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "tags",
        "2021-09-01",
        null,
      ],
      [
        "location",
        "2021-09-01",
        null,
      ],
      [
        "properties",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.queryAccessMode",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.ingestionAccessMode",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.exclusions",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.exclusions[].privateEndpointConnectionName",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.exclusions[].queryAccessMode",
        "2021-09-01",
        null,
      ],
      [
        "properties.accessModeSettings.exclusions[].ingestionAccessMode",
        "2021-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccessModeSettingsExclusionInput = z.object({
  "privateEndpointConnectionName": z.string().describe(
    "The private endpoint connection name associated to the private endpoint on which we want to apply the specific access mode settings.",
  ).nullish(),
  "queryAccessMode": z.string().describe(
    "Specifies the access mode of queries through the specified private endpoint connection in the exclusion. Known values: Open, PrivateOnly.",
  ).nullish(),
  "ingestionAccessMode": z.string().describe(
    "Specifies the access mode of ingestion through the specified private endpoint connection in the exclusion. Known values: Open, PrivateOnly.",
  ).nullish(),
});

const AccessModeSettingsInput = z.object({
  "queryAccessMode": z.string().describe(
    "Specifies the default access mode of queries through associated private endpoints in scope. If not specified default value is 'Open'. You can override this default setting for a specific private endpoint connection by adding an exclusion in the 'exclusions' array. Known values: Open, PrivateOnly.",
  ),
  "ingestionAccessMode": z.string().describe(
    "Specifies the default access mode of ingestion through associated private endpoints in scope. If not specified default value is 'Open'. You can override this default setting for a specific private endpoint connection by adding an exclusion in the 'exclusions' array. Known values: Open, PrivateOnly.",
  ),
  "exclusions": z.array(AccessModeSettingsExclusionInput).describe(
    "List of exclusions that override the default access mode settings for specific private endpoint connections.",
  ).nullish(),
});

const AzureMonitorPrivateLinkScopePropertiesInput = z.object({
  "accessModeSettings": AccessModeSettingsInput.describe(
    "Access mode settings",
  ),
});

const AccessModeSettingsExclusionCreate: z.ZodType = z.object({
  "privateEndpointConnectionName": z.string().nullish(),
  "queryAccessMode": z.string().nullish(),
  "ingestionAccessMode": z.string().nullish(),
});

const AccessModeSettingsCreate: z.ZodType = z.object({
  "queryAccessMode": z.string().nullish(),
  "ingestionAccessMode": z.string().nullish(),
  "exclusions": z.array(AccessModeSettingsExclusionCreate).nullish(),
});

const AzureMonitorPrivateLinkScopePropertiesCreate: z.ZodType = z.object({
  "accessModeSettings": AccessModeSettingsCreate.nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const AccessModeSettingsExclusion = z.looseObject({
  "privateEndpointConnectionName": z.string().describe(
    "The private endpoint connection name associated to the private endpoint on which we want to apply the specific access mode settings.",
  ).nullish(),
  "queryAccessMode": z.string().describe(
    "Specifies the access mode of queries through the specified private endpoint connection in the exclusion.",
  ).nullish(),
  "ingestionAccessMode": z.string().describe(
    "Specifies the access mode of ingestion through the specified private endpoint connection in the exclusion.",
  ).nullish(),
});

const AccessModeSettings = z.looseObject({
  "queryAccessMode": z.string().describe(
    "Specifies the default access mode of queries through associated private endpoints in scope. If not specified default value is 'Open'. You can override this default setting for a specific private endpoint connection by adding an exclusion in the 'exclusions' array.",
  ).nullish(),
  "ingestionAccessMode": z.string().describe(
    "Specifies the default access mode of ingestion through associated private endpoints in scope. If not specified default value is 'Open'. You can override this default setting for a specific private endpoint connection by adding an exclusion in the 'exclusions' array.",
  ).nullish(),
  "exclusions": z.array(AccessModeSettingsExclusion).describe(
    "List of exclusions that override the default access mode settings for specific private endpoint connections.",
  ).nullish(),
});

const AzureMonitorPrivateLinkScopeProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Current state of this PrivateLinkScope: whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "accessModeSettings": AccessModeSettings.describe("Access mode settings")
    .nullish(),
});

const AzureMonitorPrivateLinkScope = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Azure Monitor PrivateLinkScope resource.",
  ).nullish(),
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
  "properties": AzureMonitorPrivateLinkScopeProperties.describe(
    "Properties that define a Azure Monitor PrivateLinkScope resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AzureMonitorPrivateLinkScopePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the private-link-scope (path parameter scopeName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AzureMonitorPrivateLinkScopePropertiesInput.describe(
    "Properties that define a Azure Monitor PrivateLinkScope resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/privateLinkScopes. Registered at `@swamp/azure/insights/private-link-scope`. */
export const model = {
  type: "@swamp/azure/insights/private-link-scope",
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
        "Microsoft.Insights/privateLinkScopes as last read from Azure",
      schema: AzureMonitorPrivateLinkScope,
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
      description: "A private-link-scope found by list, named from its ARM ID",
      schema: AzureMonitorPrivateLinkScope,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-link-scope, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a Azure Monitor PrivateLinkScope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-scope is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing PrivateLinkScope's tags. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Azure Monitor PrivateLinkScope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-link-scope resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
