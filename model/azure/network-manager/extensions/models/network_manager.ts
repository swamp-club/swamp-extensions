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

// Auto-generated extension model for @swamp/azure/network-manager/network-manager
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkManagers.
 *
 * The Managed Network resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/networkManagers",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "listActiveConnectivityConfigurations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/listActiveConnectivityConfigurations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": [
      {
        "arg": "regions",
        "wire": "regions",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "listActiveSecurityAdminRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/listActiveSecurityAdminRules",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": [
      {
        "arg": "regions",
        "wire": "regions",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/commit",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetLocations",
        "wire": "targetLocations",
      },
      {
        "arg": "configurationIds",
        "wire": "configurationIds",
      },
      {
        "arg": "commitType",
        "wire": "commitType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "networkManagerDeploymentStatusList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/listDeploymentStatus",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": [
      {
        "arg": "regions",
        "wire": "regions",
      },
      {
        "arg": "deploymentTypes",
        "wire": "deploymentTypes",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "listActiveSecurityUserRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/listActiveSecurityUserRules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "regions",
        "wire": "regions",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "listByNetworkManager": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/listEffectiveVirtualNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": [
      {
        "arg": "conditionalMembers",
        "wire": "conditionalMembers",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkManagers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkManagerName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
    "fieldVersions": [
      [
        "id",
        "2022-01-01",
        null,
      ],
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "location",
        "2022-01-01",
        null,
      ],
      [
        "tags",
        "2022-01-01",
        null,
      ],
      [
        "properties",
        "2022-01-01",
        null,
      ],
      [
        "properties.description",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkManagerScopes",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkManagerScopes.managementGroups",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkManagerScopes.subscriptions",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkManagerScopeAccesses",
        "2022-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkManagerPropertiesNetworkManagerScopesInput = z.object({
  "managementGroups": z.array(z.string()).describe("List of management groups.")
    .nullish(),
  "subscriptions": z.array(z.string()).describe("List of subscriptions.")
    .nullish(),
});

const NetworkManagerPropertiesInput = z.object({
  "description": z.string().describe("A description of the network manager.")
    .nullish(),
  "networkManagerScopes": NetworkManagerPropertiesNetworkManagerScopesInput
    .describe("Scope of Network Manager."),
  "networkManagerScopeAccesses": z.array(z.string()).describe("Scope Access.")
    .nullish(),
});

const NetworkManagerPropertiesNetworkManagerScopesCreate: z.ZodType = z.object({
  "managementGroups": z.array(z.string()).nullish(),
  "subscriptions": z.array(z.string()).nullish(),
});

const NetworkManagerPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "networkManagerScopes": NetworkManagerPropertiesNetworkManagerScopesCreate
    .nullish(),
  "networkManagerScopeAccesses": z.array(z.string()).nullish(),
});

const CrossTenantScopes = z.looseObject({
  "tenantId": z.string().describe("Tenant ID.").nullish(),
  "managementGroups": z.array(z.string()).describe("List of management groups.")
    .nullish(),
  "subscriptions": z.array(z.string()).describe("List of subscriptions.")
    .nullish(),
});

const NetworkManagerPropertiesNetworkManagerScopes = z.looseObject({
  "managementGroups": z.array(z.string()).describe("List of management groups.")
    .nullish(),
  "subscriptions": z.array(z.string()).describe("List of subscriptions.")
    .nullish(),
  "crossTenantScopes": z.array(CrossTenantScopes).describe(
    "List of cross tenant scopes.",
  ).nullish(),
});

const NetworkManagerProperties = z.looseObject({
  "description": z.string().describe("A description of the network manager.")
    .nullish(),
  "networkManagerScopes": NetworkManagerPropertiesNetworkManagerScopes.describe(
    "Scope of Network Manager.",
  ).nullish(),
  "networkManagerScopeAccesses": z.array(z.string()).describe("Scope Access.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network manager resource.",
  ).nullish(),
  "resourceGuid": z.string().describe("Unique identifier for this resource.")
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

const NetworkManager = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network manager.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkManagerProperties.describe(
    "The network manager properties",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata related to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkManagerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the network-manager (path parameter networkManagerName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkManagerPropertiesInput.describe(
    "The network manager properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkManagers. Registered at `@swamp/azure/network-manager/network-manager`. */
export const model = {
  type: "@swamp/azure/network-manager/network-manager",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: listActiveSecurityUserRules, listByNetworkManager",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
      description: "Microsoft.Network/networkManagers as last read from Azure",
      schema: NetworkManager,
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
      description: "A network-manager found by list, named from its ARM ID",
      schema: NetworkManager,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-manager, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Network Manager.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-manager is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch NetworkManager.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a network manager.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Deletes the resource even if it is part of a deployed configuration. If the configuration has been deployed, the service will do a cleanup deployment in the background, prior to the delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-manager resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "$skipToken": z.string().describe(
          "SkipToken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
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
    "listActiveConnectivityConfigurations": {
      description:
        "Lists active connectivity configurations in a network manager.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "regions": z.array(z.string()).describe("List of regions.").nullish(),
        "skipToken": z.string().describe(
          "When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listActiveConnectivityConfigurations"],
          "listActiveConnectivityConfigurations",
          args,
          false,
        ),
    },
    "listActiveSecurityAdminRules": {
      description: "Lists active security admin rules in a network manager.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "regions": z.array(z.string()).describe("List of regions.").nullish(),
        "skipToken": z.string().describe(
          "When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listActiveSecurityAdminRules"],
          "listActiveSecurityAdminRules",
          args,
          false,
        ),
    },
    "post": {
      description: "Post a Network Manager Commit.",
      arguments: z.object({
        "targetLocations": z.array(z.string()).describe(
          "List of target locations.",
        ).nullish(),
        "configurationIds": z.array(z.string()).describe(
          "List of configuration ids.",
        ).nullish(),
        "commitType": z.string().describe(
          "Commit Type. Known values: SecurityAdmin, Connectivity, SecurityUser, Routing.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "networkManagerDeploymentStatusList": {
      description: "Post to List of Network Manager Deployment Status.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "regions": z.array(z.string()).describe("List of locations.").nullish(),
        "deploymentTypes": z.array(z.string()).describe(
          "List of deployment types.",
        ).nullish(),
        "skipToken": z.string().describe(
          "Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkManagerDeploymentStatusList"],
          "networkManagerDeploymentStatusList",
          args,
          true,
        ),
    },
    "listActiveSecurityUserRules": {
      description: "Lists Active Security User Rules in a network manager.",
      arguments: z.object({
        "regions": z.array(z.string()).describe("List of regions.").nullish(),
        "skipToken": z.string().describe(
          "When present, the value can be passed to a subsequent query call (together with the same query and scopes used in the current request) to retrieve the next page of data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listActiveSecurityUserRules"],
          "listActiveSecurityUserRules",
          args,
          false,
        ),
    },
    "listByNetworkManager": {
      description: "List effective virtual networks in a network manager.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "$skipToken": z.string().describe(
          "SkipToken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "conditionalMembers": z.string().describe("Conditional Members.")
          .nullish(),
        "skipToken": z.string().describe(
          "Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByNetworkManager"],
          "listByNetworkManager",
          args,
          false,
        ),
    },
  },
};
