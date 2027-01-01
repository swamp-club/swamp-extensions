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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-mesh-upgrade-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/meshUpgradeProfiles.
 *
 * Upgrade profile for given mesh.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/meshUpgradeProfiles/{mode}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-06-02-preview",
    ],
  },
  "list:listMeshUpgradeProfiles": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/meshUpgradeProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-06-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/meshUpgradeProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/meshUpgradeProfiles/{mode}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "mode": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-06-02-preview",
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

const CompatibleVersions = z.looseObject({
  "name": z.string().describe("The product/service name.").nullish(),
  "versions": z.array(z.string()).describe(
    "Product/service versions compatible with a service mesh add-on revision.",
  ).nullish(),
});

const MeshUpgradeProfileProperties = z.looseObject({
  "revision": z.string().describe("The revision of the mesh release.")
    .nullish(),
  "upgrades": z.array(z.string()).describe(
    "List of revisions available for upgrade of a specific mesh revision",
  ).nullish(),
  "compatibleWith": z.array(CompatibleVersions).describe(
    "List of items this revision of service mesh is compatible with, and their associated versions.",
  ).nullish(),
});

const MeshUpgradeProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The mode of the mesh.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MeshUpgradeProfileProperties.describe(
    "Mesh upgrade profile properties for a major.minor release.",
  ).nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-mesh-upgrade-profile (path parameter mode).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/meshUpgradeProfiles. Registered at `@swamp/azure/containerservice/managed-cluster-mesh-upgrade-profile`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-mesh-upgrade-profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview, 2026-10-01",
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
        "Microsoft.ContainerService/managedClusters/meshUpgradeProfiles as last read from Azure",
      schema: MeshUpgradeProfile,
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
        "A managed-cluster-mesh-upgrade-profile found by list, named from its ARM ID",
      schema: MeshUpgradeProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets available upgrades for a service mesh in a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-mesh-upgrade-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List managed-cluster-mesh-upgrade-profile resources; each is stored as an item named from its ARM ID. Operations: listMeshUpgradeProfiles.",
      arguments: z.object({
        listOperation: z.enum(["listMeshUpgradeProfiles"]).default(
          "listMeshUpgradeProfiles",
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
