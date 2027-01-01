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

// Auto-generated extension model for @swamp/azure/hybridnetwork/network-function-component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/networkFunctions/components.
 *
 * Gets information about the specified application instance resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}/components/{componentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "list:listByNetworkFunction": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}/components",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "networkFunctions/components",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}/components/{componentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkFunctionName": "networkFunctionName",
      "componentName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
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

const Deployment = z.looseObject({
  "name": z.string().describe("The name of the deployment.").nullish(),
  "namespace": z.string().describe("The namespace of the deployment.")
    .nullish(),
  "desired": z.number().int().describe("Desired number of pods").nullish(),
  "ready": z.number().int().describe("Number of ready pods.").nullish(),
  "upToDate": z.number().int().describe("Number of upto date pods.").nullish(),
  "available": z.number().int().describe("Number of available pods.").nullish(),
  "creationTime": z.string().describe("Creation Time of deployment.").nullish(),
});

const PodEvent = z.looseObject({
  "type": z.string().describe("The type of pod event.").nullish(),
  "reason": z.string().describe("Event reason.").nullish(),
  "message": z.string().describe("Event message.").nullish(),
  "lastSeenTime": z.string().describe("Event Last seen.").nullish(),
});

const Pod = z.looseObject({
  "name": z.string().describe("The name of the Pod.").nullish(),
  "namespace": z.string().describe("The namespace of the Pod.").nullish(),
  "desired": z.number().int().describe("Desired number of containers")
    .nullish(),
  "ready": z.number().int().describe("Number of ready containers.").nullish(),
  "status": z.string().describe("The status of a pod.").nullish(),
  "creationTime": z.string().describe("Creation Time of Pod.").nullish(),
  "events": z.array(PodEvent).describe("Last 5 Pod events.").nullish(),
});

const ReplicaSet = z.looseObject({
  "name": z.string().describe("The name of the replicaSet.").nullish(),
  "namespace": z.string().describe("The namespace of the replicaSet.")
    .nullish(),
  "desired": z.number().int().describe("Desired number of pods").nullish(),
  "ready": z.number().int().describe("Number of ready pods.").nullish(),
  "current": z.number().int().describe("Number of current pods.").nullish(),
  "creationTime": z.string().describe("Creation Time of replicaSet.").nullish(),
});

const StatefulSet = z.looseObject({
  "name": z.string().describe("The name of the statefulset.").nullish(),
  "namespace": z.string().describe("The namespace of the statefulset.")
    .nullish(),
  "desired": z.number().int().describe("Desired number of pods").nullish(),
  "ready": z.number().int().describe("Number of ready pods.").nullish(),
  "creationTime": z.string().describe("Creation Time of statefulset.")
    .nullish(),
});

const DaemonSet = z.looseObject({
  "name": z.string().describe("The name of the daemonSet.").nullish(),
  "namespace": z.string().describe("The namespace of the daemonSet.").nullish(),
  "desired": z.number().int().describe("Desired number of pods").nullish(),
  "current": z.number().int().describe("Current number of pods").nullish(),
  "ready": z.number().int().describe("Number of Ready pods").nullish(),
  "upToDate": z.number().int().describe("Number of  upto date pods").nullish(),
  "available": z.number().int().describe("Number of available pods.").nullish(),
  "creationTime": z.string().describe("Creation Time of daemonSet.").nullish(),
});

const Resources = z.looseObject({
  "deployments": z.array(Deployment).describe(
    "Deployments that are related to component resource.",
  ).nullish(),
  "pods": z.array(Pod).describe("Pods related to component resource.")
    .nullish(),
  "replicaSets": z.array(ReplicaSet).describe(
    "Replica sets related to component resource.",
  ).nullish(),
  "statefulSets": z.array(StatefulSet).describe(
    "Stateful sets related to component resource.",
  ).nullish(),
  "daemonSets": z.array(DaemonSet).describe(
    "Daemonsets related to component resource.",
  ).nullish(),
});

const DeploymentStatusProperties = z.looseObject({
  "status": z.string().describe("The status of the component resource.")
    .nullish(),
  "resources": Resources.describe(
    "The resource related to the component resource.",
  ).nullish(),
  "nextExpectedUpdateAt": z.string().describe(
    "The next expected update of deployment status.",
  ).nullish(),
});

const ComponentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the component resource.",
  ).nullish(),
  "deploymentProfile": z.string().describe(
    "The JSON-serialized deployment profile of the component resource.",
  ).nullish(),
  "deploymentStatus": DeploymentStatusProperties.describe(
    "The deployment status of the component resource.",
  ).nullish(),
});

const Component = z.looseObject({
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
  "properties": ComponentProperties.describe("The component properties.")
    .nullish(),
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
  "networkFunctionName": z.string().describe(
    "Path parameter networkFunctionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-function-component (path parameter componentName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HybridNetwork/networkFunctions/components. Registered at `@swamp/azure/hybridnetwork/network-function-component`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/network-function-component",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, networkFunctionName, name",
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
        "Microsoft.HybridNetwork/networkFunctions/components as last read from Azure",
      schema: Component,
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
        "A network-function-component found by list, named from its ARM ID",
      schema: Component,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets information about the specified application instance resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-function-component is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List network-function-component resources; each is stored as an item named from its ARM ID. Operations: listByNetworkFunction.",
      arguments: z.object({
        listOperation: z.enum(["listByNetworkFunction"]).default(
          "listByNetworkFunction",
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
