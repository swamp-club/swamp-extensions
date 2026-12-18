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

// Auto-generated extension model for @swamp/azure/networksecurity/agent-fabric-cluster-association
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/clusterAssociations.
 *
 * ClusterAssociation resource. Enrolls an AKS managed cluster, or an ACI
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations/{clusterAssociationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
    "headers": [
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations/{clusterAssociationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations/{clusterAssociationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations/{clusterAssociationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "agentFabrics/clusterAssociations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/clusterAssociations/{clusterAssociationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agentFabricName": "agentFabricName",
      "clusterAssociationName": "name",
    },
    "knownApiVersions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16-preview",
        null,
      ],
      [
        "tags",
        "2026-04-16-preview",
        null,
      ],
      [
        "location",
        "2026-04-16-preview",
        null,
      ],
      [
        "properties",
        "2026-04-16-preview",
        null,
      ],
      [
        "properties.clusterResourceId",
        "2026-04-16-preview",
        null,
      ],
      [
        "properties.sku",
        "2026-04-16-preview",
        null,
      ],
      [
        "properties.workloadClusterGatewayIp",
        "2026-04-16-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClusterAssociationPropertiesInput = z.object({
  "clusterResourceId": z.string().describe(
    "The AKS managed cluster or ACI SandboxGroup to enroll. The resource must be\nin the same subscription as the AgentFabric; a different resource group is\nallowed. Set at creation and immutable thereafter; to enroll a different\nresource, delete and recreate the association. AF rejects the request if\nthe resource is already associated with another fabric. Set at create; cannot change.",
  ),
  "sku": z.string().describe(
    "Determines which AgentFabric components are deployed to the cluster.\nDefaults to Standard when omitted at creation. An update may upgrade\nStandard to Premium but cannot downgrade Premium to Standard. The SKU\nremains unchanged when omitted during an update. Known values: Standard, Premium.",
  ).nullish(),
  "workloadClusterGatewayIp": z.string().describe(
    "The IPv4 or IPv6 address of the workload cluster gateway used for\ninternal Agent Fabric routing. The resource provider validates the value.",
  ).nullish(),
});

const ClusterAssociationPropertiesCreate: z.ZodType = z.object({
  "clusterResourceId": z.string().nullish(),
  "sku": z.string().nullish(),
  "workloadClusterGatewayIp": z.string().nullish(),
});

const ClusterAssociationUpdatePropertiesUpdate: z.ZodType = z.object({
  "clusterResourceId": z.string().nullish(),
  "sku": z.string().nullish(),
  "workloadClusterGatewayIp": z.string().nullish(),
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

const ClusterAssociationStatus = z.looseObject({
  "code": z.string().describe("Stable, machine-readable error code.").nullish(),
  "message": z.string().describe("Human-readable description of the failure.")
    .nullish(),
});

const ClusterAssociationProperties = z.looseObject({
  "clusterResourceId": z.string().describe(
    "The AKS managed cluster or ACI SandboxGroup to enroll. The resource must be\nin the same subscription as the AgentFabric; a different resource group is\nallowed. Set at creation and immutable thereafter; to enroll a different\nresource, delete and recreate the association. AF rejects the request if\nthe resource is already associated with another fabric.",
  ).nullish(),
  "sku": z.string().describe(
    "Determines which AgentFabric components are deployed to the cluster.\nDefaults to Standard when omitted at creation. An update may upgrade\nStandard to Premium but cannot downgrade Premium to Standard. The SKU\nremains unchanged when omitted during an update.",
  ).nullish(),
  "workloadClusterGatewayIp": z.string().describe(
    "The IPv4 or IPv6 address of the workload cluster gateway used for\ninternal Agent Fabric routing. The resource provider validates the value.",
  ).nullish(),
  "status": ClusterAssociationStatus.describe(
    "Error code and message for a failed association. A failed association is\nretained rather than deleted, so the failure can be inspected and retried.\nRead-only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const ClusterAssociation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ClusterAssociation").nullish(),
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
  "properties": ClusterAssociationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterAssociationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ClusterAssociationUpdatePropertiesUpdate.nullish(),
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
  "agentFabricName": z.string().describe("Path parameter agentFabricName.")
    .optional(),
  "name": z.string().describe(
    "Name of the agent-fabric-cluster-association (path parameter clusterAssociationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "clusterResourceId": z.string().describe(
      "The AKS managed cluster or ACI SandboxGroup to enroll. The resource must be\nin the same subscription as the AgentFabric; a different resource group is\nallowed. Set at creation and immutable thereafter; to enroll a different\nresource, delete and recreate the association. AF rejects the request if\nthe resource is already associated with another fabric. Set at create; cannot change.",
    ).nullish(),
    "sku": z.string().describe(
      "Determines which AgentFabric components are deployed to the cluster.\nDefaults to Standard when omitted at creation. An update may upgrade\nStandard to Premium but cannot downgrade Premium to Standard. The SKU\nremains unchanged when omitted during an update. Known values: Standard, Premium.",
    ).nullish(),
    "workloadClusterGatewayIp": z.string().describe(
      "The IPv4 or IPv6 address of the workload cluster gateway used for\ninternal Agent Fabric routing. The resource provider validates the value.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/clusterAssociations. Registered at `@swamp/azure/networksecurity/agent-fabric-cluster-association`. */
export const model = {
  type: "@swamp/azure/networksecurity/agent-fabric-cluster-association",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkSecurity/agentFabrics/clusterAssociations as last read from Azure",
      schema: ClusterAssociation,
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
        "A agent-fabric-cluster-association found by list, named from its ARM ID",
      schema: ClusterAssociation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the agent-fabric-cluster-association, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-None-Match": z.string().describe(
          'Set to "*" when creating an association to require that the resource does\nnot already exist. The service returns 412 Precondition Failed when the\ncondition is not met. Known values: *.',
        ).optional(),
      }),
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
      description: "Get a ClusterAssociation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agent-fabric-cluster-association is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ClusterAssociation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the association. Idempotent: returns `202 Accepted` when completion is",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List agent-fabric-cluster-association resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
