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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/extension-type
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/extensionTypes.
 *
 * The Extension Type object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensionTypes/{extensionTypeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01-preview",
      "2023-05-01-preview",
      "2022-01-15-preview",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensionTypes",
    "lro": false,
    "query": [
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
      {
        "arg": "offerId",
        "wire": "offerId",
      },
      {
        "arg": "planId",
        "wire": "planId",
      },
      {
        "arg": "releaseTrain",
        "wire": "releaseTrain",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01-preview",
      "2023-05-01-preview",
      "2022-01-15-preview",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "extensionTypes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensionTypes/{extensionTypeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "extensionTypeName": "name",
    },
    "knownApiVersions": [
      "2024-11-01-preview",
      "2023-05-01-preview",
      "2022-01-15-preview",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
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

const ExtensionTypePropertiesPlanInfo = z.looseObject({
  "publisherId": z.string().describe(
    "Publisher ID of the Marketplace Extension Type.",
  ).nullish(),
  "planId": z.string().describe("Plan ID of the Marketplace Extension Type.")
    .nullish(),
  "offerId": z.string().describe(
    "Offer or Product ID of the Marketplace Extension Type.",
  ).nullish(),
});

const ClusterScopeSettingsProperties = z.looseObject({
  "allowMultipleInstances": z.boolean().describe(
    "Describes if multiple instances of the extension are allowed",
  ).nullish(),
  "defaultReleaseNamespace": z.string().describe(
    "Default extension release namespace",
  ).nullish(),
});

const ClusterScopeSettings = z.looseObject({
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
  "properties": ClusterScopeSettingsProperties.describe(
    "Extension scope settings",
  ).nullish(),
});

const ExtensionTypePropertiesSupportedScopes = z.looseObject({
  "defaultScope": z.string().describe(
    "The default scope of the extension type. This scope will be used if the user does not provide a scope while creating an extension.",
  ).nullish(),
  "clusterScopeSettings": ClusterScopeSettings.describe(
    "Extension scope settings",
  ).nullish(),
});

const ExtensionTypeProperties = z.looseObject({
  "isSystemExtension": z.boolean().describe(
    "Is this Extension Type a system extension.",
  ).nullish(),
  "isManagedIdentityRequired": z.boolean().describe(
    "Should an identity for this cluster resource be created",
  ).nullish(),
  "description": z.string().describe("Description of the extension type")
    .nullish(),
  "publisher": z.string().describe(
    "Name of the publisher for the Extension Type",
  ).nullish(),
  "planInfo": ExtensionTypePropertiesPlanInfo.describe(
    "Plan information only for the Marketplace Extension Type.",
  ).nullish(),
  "supportedClusterTypes": z.array(z.string()).describe(
    "Cluster Types supported for this Extension Type.",
  ).nullish(),
  "supportedScopes": ExtensionTypePropertiesSupportedScopes.describe(
    "Supported Kubernetes Scopes for this Extension Type.",
  ).nullish(),
});

const ExtensionType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Extension Type.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExtensionTypeProperties.nullish(),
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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the extension-type (path parameter extensionTypeName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/extensionTypes. Registered at `@swamp/azure/kubernetesconfiguration/extension-type`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/extension-type",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterRp, clusterResourceName, clusterName, name",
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
        "Microsoft.KubernetesConfiguration/extensionTypes as last read from Azure",
      schema: ExtensionType,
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
      description: "A extension-type found by list, named from its ARM ID",
      schema: ExtensionType,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get an Extension Type installable to the cluster based region and type for the cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the extension-type is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List extension-type resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "publisherId": z.string().describe(
          "Filter results by Publisher ID of a marketplace extension type",
        ).optional(),
        "offerId": z.string().describe(
          "Filter results by Offer or Product ID of a marketplace extension type",
        ).optional(),
        "planId": z.string().describe(
          "Filter results by Plan ID of a marketplace extension type",
        ).optional(),
        "releaseTrain": z.string().describe(
          "Filter results by release train (default value is stable)",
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
