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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-agent-pool-upgrade-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools/upgradeProfiles.
 *
 * The list of available upgrades for an agent pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/upgradeProfiles/default",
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
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/agentPools/upgradeProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/upgradeProfiles/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "agentPoolName": "agentPoolName",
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
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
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

const AgentPoolUpgradeProfilePropertiesUpgradesItem = z.looseObject({
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version (major.minor.patch).",
  ).nullish(),
  "isPreview": z.boolean().describe(
    "Whether the Kubernetes version is currently in preview.",
  ).nullish(),
  "isOutOfSupport": z.boolean().describe(
    "Whether the Kubernetes version is out of support.",
  ).nullish(),
});

const Component = z.looseObject({
  "name": z.string().describe("Component name.").nullish(),
  "version": z.string().describe("Component version.").nullish(),
  "hasBreakingChanges": z.boolean().describe(
    "If upgraded component version contains breaking changes from the current version. To see a detailed description of what the breaking changes are, visit https://learn.microsoft.com/azure/aks/supported-kubernetes-versions?tabs=azure-cli#aks-components-breaking-changes-by-version.",
  ).nullish(),
});

const ComponentsByRelease = z.looseObject({
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version (major.minor).",
  ).nullish(),
  "components": z.array(Component).describe(
    "components of current or upgraded Kubernetes version in the cluster.",
  ).nullish(),
});

const AgentPoolRecentlyUsedVersion = z.looseObject({
  "orchestratorVersion": z.string().describe(
    "The Kubernetes version (major.minor.patch) available for rollback.",
  ).nullish(),
  "nodeImageVersion": z.string().describe(
    "The node image version available for rollback.",
  ).nullish(),
  "timestamp": z.string().describe(
    "The timestamp when this version was last used.",
  ).nullish(),
});

const AgentPoolUpgradeProfileProperties = z.looseObject({
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version (major.minor.patch).",
  ).nullish(),
  "osType": z.string().describe(
    "The operating system type. The default is Linux.",
  ).nullish(),
  "upgrades": z.array(AgentPoolUpgradeProfilePropertiesUpgradesItem).describe(
    "List of orchestrator types and versions available for upgrade.",
  ).nullish(),
  "componentsByReleases": z.array(ComponentsByRelease).describe(
    "List of components grouped by kubernetes major.minor version.",
  ).nullish(),
  "recentlyUsedVersions": z.array(AgentPoolRecentlyUsedVersion).describe(
    "List of historical good versions for rollback operations.",
  ).nullish(),
  "latestNodeImageVersion": z.string().describe(
    "The latest AKS supported node image version.",
  ).nullish(),
});

const AgentPoolUpgradeProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgentPoolUpgradeProfileProperties.describe(
    "The properties of the agent pool upgrade profile.",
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
  "agentPoolName": z.string().describe("Path parameter agentPoolName.")
    .optional(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools/upgradeProfiles. Registered at `@swamp/azure/containerservice/managed-cluster-agent-pool-upgrade-profile`. */
export const model = {
  type:
    "@swamp/azure/containerservice/managed-cluster-agent-pool-upgrade-profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, agentPoolName",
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
        "Microsoft.ContainerService/managedClusters/agentPools/upgradeProfiles as last read from Azure",
      schema: AgentPoolUpgradeProfile,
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
      description: "Gets the upgrade profile for an agent pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-agent-pool-upgrade-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
