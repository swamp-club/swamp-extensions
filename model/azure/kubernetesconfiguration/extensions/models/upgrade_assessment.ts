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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/upgrade-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/upgradeAssessments.
 *
 * ARM resource representing a Kubernetes cluster upgrade assessment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/upgradeAssessments/{upgradeAssessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/upgradeAssessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "upgradeAssessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/upgradeAssessments/{upgradeAssessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "upgradeAssessmentName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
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

const ComponentCompatibility = z.looseObject({
  "name": z.string().describe("Component name (e.g., 'containerd', 'calico').")
    .nullish(),
  "version": z.string().describe("Installed component version.").nullish(),
  "compatibilityStatus": z.string().describe(
    "Compatibility of the component with the target Kubernetes version.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity associated with this compatibility result.",
  ).nullish(),
  "minCompatibleVersion": z.string().describe(
    "Minimum component version known to be compatible with targetKubernetesVersion.",
  ).nullish(),
  "notes": z.string().describe("Additional notes about compatibility.")
    .nullish(),
});

const HttpVerbUsageMetrics = z.looseObject({
  "get": z.number().int().describe("Number of GET requests observed.")
    .nullish(),
  "list": z.number().int().describe("Number of LIST requests observed.")
    .nullish(),
  "post": z.number().int().describe(
    "Number of POST (create) requests observed.",
  ).nullish(),
  "put": z.number().int().describe("Number of PUT (replace) requests observed.")
    .nullish(),
  "patch": z.number().int().describe("Number of PATCH requests observed.")
    .nullish(),
  "delete": z.number().int().describe("Number of DELETE requests observed.")
    .nullish(),
  "watch": z.number().int().describe("Number of WATCH requests observed.")
    .nullish(),
});

const DeprecatedApiUsage = z.looseObject({
  "group": z.string().describe(
    "API group (e.g., 'flowcontrol.apiserver.k8s.io').",
  ).nullish(),
  "version": z.string().describe("API version (e.g., 'v1beta3').").nullish(),
  "resource": z.string().describe("Resource plural name (e.g., 'flowschemas').")
    .nullish(),
  "removedRelease": z.string().describe(
    "Kubernetes release in which this API is removed (e.g., '1.32').",
  ).nullish(),
  "usageMetrics": HttpVerbUsageMetrics.describe(
    "HTTP verb call counts observed for this deprecated API.",
  ).nullish(),
  "lastUsageObservedAt": z.string().describe(
    "UTC timestamp of the last observed usage.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity of continued use of this deprecated API.",
  ).nullish(),
});

const ReadinessCheck = z.looseObject({
  "category": z.string().describe("Category of the readiness check.").nullish(),
  "name": z.string().describe(
    "Subject of the check (node name, workload namespace/name, etc.).\nOptional for cluster-wide checks.",
  ).nullish(),
  "severity": z.string().describe("Severity of the check result.").nullish(),
  "details": z.string().describe(
    "Human-readable reason when severity is not 'None'.",
  ).nullish(),
});

const UpgradeAssessmentProperties = z.looseObject({
  "currentKubernetesVersion": z.string().describe(
    "Current Kubernetes version running on the cluster (e.g., '1.29').",
  ).nullish(),
  "targetKubernetesVersion": z.string().describe(
    "Target Kubernetes version to evaluate for upgrade (e.g., '1.30').",
  ).nullish(),
  "assessmentTime": z.string().describe(
    "UTC timestamp when the in-cluster agent last computed this assessment.",
  ).nullish(),
  "overallSeverity": z.string().describe(
    "Rolled-up severity across all checks; highest severity wins.",
  ).nullish(),
  "componentCompatibility": z.array(ComponentCompatibility).describe(
    "Per-component compatibility results with the target Kubernetes version.",
  ).nullish(),
  "deprecatedApis": z.array(DeprecatedApiUsage).describe(
    "Deprecated Kubernetes APIs still in use in the cluster.",
  ).nullish(),
  "readinessChecks": z.array(ReadinessCheck).describe(
    "Cluster readiness check results.",
  ).nullish(),
});

const UpgradeAssessment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the upgrade assessment. Must be 'default'; only one upgrade assessment exists per cluster.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpgradeAssessmentProperties.describe(
    "Properties of the UpgradeAssessments resource.",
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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the upgrade-assessment (path parameter upgradeAssessmentName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/upgradeAssessments. Registered at `@swamp/azure/kubernetesconfiguration/upgrade-assessment`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/upgrade-assessment",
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
        "Microsoft.KubernetesConfiguration/upgradeAssessments as last read from Azure",
      schema: UpgradeAssessment,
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
      description: "A upgrade-assessment found by list, named from its ARM ID",
      schema: UpgradeAssessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the upgrade assessment for a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the upgrade-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List upgrade-assessment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
