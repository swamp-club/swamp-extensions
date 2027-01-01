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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-load-balancer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/loadBalancers.
 *
 * The configurations regarding multiple standard load balancers. If not supplied, single load balancer mode will be used. Multiple standard load balancers mode will be used if at lease one configuration is supplied. There has to be a configuration named `kubernetes`. The name field will be the name of the corresponding public load balancer. There will be an internal load balancer created if needed, and the name will be `<name>-internal`. The internal lb shares the same configurations as the external one. The internal lbs are not needed to be included in LoadBalancer list.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/loadBalancers/{loadBalancerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/loadBalancers/{loadBalancerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/loadBalancers/{loadBalancerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/loadBalancers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/loadBalancers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/loadBalancers/{loadBalancerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "loadBalancerName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.primaryAgentPoolName",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowServicePlacement",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector.matchLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector.matchExpressions",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector.matchExpressions[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector.matchExpressions[].operator",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceLabelSelector.matchExpressions[].values",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector.matchLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector.matchExpressions",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector.matchExpressions[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector.matchExpressions[].operator",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceNamespaceSelector.matchExpressions[].values",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector.matchLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector.matchExpressions",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector.matchExpressions[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector.matchExpressions[].operator",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeSelector.matchExpressions[].values",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LabelSelectorRequirementInput = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In and NotIn Known values: In, NotIn, Exists, DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values, the values array must be non-empty.",
  ).nullish(),
});

const LabelSelectorInput = z.object({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementInput).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const LoadBalancerPropertiesInput = z.object({
  "primaryAgentPoolName": z.string().describe(
    "Required field. A string value that must specify the ID of an existing agent pool. All nodes in the given pool will always be added to this load balancer. This agent pool must have at least one node and minCount>=1 for autoscaling operations. An agent pool can only be the primary pool for a single load balancer.",
  ),
  "allowServicePlacement": z.boolean().describe(
    "Whether to automatically place services on the load balancer. If not supplied, the default value is true. If set to false manually, both of the external and the internal load balancer will not be selected for services unless they explicitly target it.",
  ).nullish(),
  "serviceLabelSelector": LabelSelectorInput.describe(
    "Only services that must match this selector can be placed on this load balancer.",
  ).nullish(),
  "serviceNamespaceSelector": LabelSelectorInput.describe(
    "Services created in namespaces that match the selector can be placed on this load balancer.",
  ).nullish(),
  "nodeSelector": LabelSelectorInput.describe(
    "Nodes that match this selector will be possible members of this load balancer.",
  ).nullish(),
});

const LabelSelectorRequirementCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const LabelSelectorCreate: z.ZodType = z.object({
  "matchLabels": z.array(z.string()).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementCreate).nullish(),
});

const LoadBalancerPropertiesCreate: z.ZodType = z.object({
  "primaryAgentPoolName": z.string().nullish(),
  "allowServicePlacement": z.boolean().nullish(),
  "serviceLabelSelector": LabelSelectorCreate.nullish(),
  "serviceNamespaceSelector": LabelSelectorCreate.nullish(),
  "nodeSelector": LabelSelectorCreate.nullish(),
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

const LabelSelectorRequirement = z.looseObject({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In and NotIn",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values, the values array must be non-empty.",
  ).nullish(),
});

const LabelSelector = z.looseObject({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirement).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const LoadBalancerProperties = z.looseObject({
  "primaryAgentPoolName": z.string().describe(
    "Required field. A string value that must specify the ID of an existing agent pool. All nodes in the given pool will always be added to this load balancer. This agent pool must have at least one node and minCount>=1 for autoscaling operations. An agent pool can only be the primary pool for a single load balancer.",
  ).nullish(),
  "allowServicePlacement": z.boolean().describe(
    "Whether to automatically place services on the load balancer. If not supplied, the default value is true. If set to false manually, both of the external and the internal load balancer will not be selected for services unless they explicitly target it.",
  ).nullish(),
  "serviceLabelSelector": LabelSelector.describe(
    "Only services that must match this selector can be placed on this load balancer.",
  ).nullish(),
  "serviceNamespaceSelector": LabelSelector.describe(
    "Services created in namespaces that match the selector can be placed on this load balancer.",
  ).nullish(),
  "nodeSelector": LabelSelector.describe(
    "Nodes that match this selector will be possible members of this load balancer.",
  ).nullish(),
  "provisioningState": z.string().describe("The current provisioning state.")
    .nullish(),
});

const LoadBalancer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the load balancer.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LoadBalancerProperties.describe(
    "The properties of the load balancer.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LoadBalancerPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the managed-cluster-load-balancer (path parameter loadBalancerName).",
  ).optional(),
  "properties": LoadBalancerPropertiesInput.describe(
    "The properties of the load balancer.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/loadBalancers. Registered at `@swamp/azure/containerservice/managed-cluster-load-balancer`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-load-balancer",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview",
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
        "Microsoft.ContainerService/managedClusters/loadBalancers as last read from Azure",
      schema: LoadBalancer,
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
        "A managed-cluster-load-balancer found by list, named from its ARM ID",
      schema: LoadBalancer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-load-balancer, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified load balancer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-load-balancer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a load balancer in the specified managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-load-balancer resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedCluster"]).default(
          "listByManagedCluster",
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
