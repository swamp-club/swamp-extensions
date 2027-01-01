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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/namespaces.
 *
 * Gets the specified namespace of a managed cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-02-preview",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-02-preview",
    ],
  },
  "listCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}/listCredential",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "namespaceName": "name",
    },
    "knownApiVersions": [
      "2025-02-02-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceQuotaInput = z.object({
  "cpuRequest": z.string().describe(
    "CPU request of the namespace in one-thousandth CPU form. See [CPU resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu) for more details.",
  ).nullish(),
  "cpuLimit": z.string().describe(
    "CPU limit of the namespace in one-thousandth CPU form. See [CPU resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu) for more details.",
  ).nullish(),
  "memoryRequest": z.string().describe(
    "Memory request of the namespace in the power-of-two equivalents form: Ei, Pi, Ti, Gi, Mi, Ki. See [Memory resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory) for more details.",
  ).nullish(),
  "memoryLimit": z.string().describe(
    "Memory limit of the namespace in the power-of-two equivalents form: Ei, Pi, Ti, Gi, Mi, Ki. See [Memory resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory) for more details.",
  ).nullish(),
});

const NetworkPoliciesInput = z.object({
  "ingress": z.string().describe(
    "Ingress policy for the network. Known values: DenyAll, AllowAll, AllowSameNamespace.",
  ).nullish(),
  "egress": z.string().describe(
    "Egress policy for the network. Known values: DenyAll, AllowAll, AllowSameNamespace.",
  ).nullish(),
});

const NamespacePropertiesInput = z.object({
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels of managed namespace.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations of managed namespace.",
  ).nullish(),
  "defaultResourceQuota": ResourceQuotaInput.describe(
    "The default resource quota enforced upon the namespace. Customers can have other Kubernetes resource quota objects under the namespace. All the resource quotas will be enforced.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPoliciesInput.describe(
    "The default network policy enforced upon the namespace. Customers can have other Kubernetes network policy objects under the namespace. All the network policies will be enforced.",
  ).nullish(),
  "adoptionPolicy": z.string().describe(
    "Action if Kubernetes namespace with same name already exists. Known values: Never, IfIdentical, Always.",
  ).nullish(),
  "deletePolicy": z.string().describe(
    "Delete options of a namespace. Known values: Keep, Delete.",
  ).nullish(),
});

const ResourceQuotaCreate: z.ZodType = z.object({
  "cpuRequest": z.string().nullish(),
  "cpuLimit": z.string().nullish(),
  "memoryRequest": z.string().nullish(),
  "memoryLimit": z.string().nullish(),
});

const NetworkPoliciesCreate: z.ZodType = z.object({
  "ingress": z.string().nullish(),
  "egress": z.string().nullish(),
});

const NamespacePropertiesCreate: z.ZodType = z.object({
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).nullish(),
  "defaultResourceQuota": ResourceQuotaCreate.nullish(),
  "defaultNetworkPolicy": NetworkPoliciesCreate.nullish(),
  "adoptionPolicy": z.string().nullish(),
  "deletePolicy": z.string().nullish(),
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

const ResourceQuota = z.looseObject({
  "cpuRequest": z.string().describe(
    "CPU request of the namespace in one-thousandth CPU form. See [CPU resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu) for more details.",
  ).nullish(),
  "cpuLimit": z.string().describe(
    "CPU limit of the namespace in one-thousandth CPU form. See [CPU resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu) for more details.",
  ).nullish(),
  "memoryRequest": z.string().describe(
    "Memory request of the namespace in the power-of-two equivalents form: Ei, Pi, Ti, Gi, Mi, Ki. See [Memory resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory) for more details.",
  ).nullish(),
  "memoryLimit": z.string().describe(
    "Memory limit of the namespace in the power-of-two equivalents form: Ei, Pi, Ti, Gi, Mi, Ki. See [Memory resource units](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory) for more details.",
  ).nullish(),
});

const NetworkPolicies = z.looseObject({
  "ingress": z.string().describe("Ingress policy for the network.").nullish(),
  "egress": z.string().describe("Egress policy for the network.").nullish(),
});

const NamespaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current provisioning state of the namespace.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels of managed namespace.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations of managed namespace.",
  ).nullish(),
  "defaultResourceQuota": ResourceQuota.describe(
    "The default resource quota enforced upon the namespace. Customers can have other Kubernetes resource quota objects under the namespace. All the resource quotas will be enforced.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPolicies.describe(
    "The default network policy enforced upon the namespace. Customers can have other Kubernetes network policy objects under the namespace. All the network policies will be enforced.",
  ).nullish(),
  "adoptionPolicy": z.string().describe(
    "Action if Kubernetes namespace with same name already exists.",
  ).nullish(),
  "deletePolicy": z.string().describe("Delete options of a namespace.")
    .nullish(),
});

const Namespace = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "systemData": SystemData.describe(
    "The system metadata relating to this resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the managed cluster namespace.",
  ).nullish(),
  "eTag": z.string().describe(
    "Unique read-only string used to implement optimistic concurrency. The eTag value will change when the resource is updated. Specify an if-match or if-none-match header with the eTag value for a subsequent request to enable optimistic concurrency per the normal etag convention.",
  ).nullish(),
  "location": z.string().describe("The location of the namespace.").nullish(),
  "properties": NamespaceProperties.describe("Properties of a namespace.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespacePropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-namespace (path parameter namespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the managed cluster namespace.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the namespace. Set at create; cannot change.",
  ).nullish(),
  "properties": NamespacePropertiesInput.describe("Properties of a namespace.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/namespaces. Registered at `@swamp/azure/containerservice/managed-cluster-namespace`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-namespace",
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
        "Microsoft.ContainerService/managedClusters/namespaces as last read from Azure",
      schema: Namespace,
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
        "A managed-cluster-namespace found by list, named from its ARM ID",
      schema: Namespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified namespace of a managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-namespace resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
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
    "listCredential": {
      description: "Lists the credentials of a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredential"],
          "listCredential",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
