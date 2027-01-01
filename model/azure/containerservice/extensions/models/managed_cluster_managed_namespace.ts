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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-managed-namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/managedNamespaces.
 *
 * Namespace managed by ARM.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}",
    "lro": true,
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}",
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}",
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces",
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
  "listCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}/listCredential",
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/managedNamespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/managedNamespaces/{managedNamespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "managedNamespaceName": "name",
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
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "tags",
        "2025-09-01",
        null,
      ],
      [
        "location",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.labels",
        "2025-09-01",
        null,
      ],
      [
        "properties.annotations",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultResourceQuota",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultResourceQuota.cpuRequest",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultResourceQuota.cpuLimit",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultResourceQuota.memoryRequest",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultResourceQuota.memoryLimit",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultNetworkPolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultNetworkPolicy.ingress",
        "2025-09-01",
        null,
      ],
      [
        "properties.defaultNetworkPolicy.egress",
        "2025-09-01",
        null,
      ],
      [
        "properties.adoptionPolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.deletePolicy",
        "2025-09-01",
        null,
      ],
    ],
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
    "Enum representing different network policy rules. Known values: DenyAll, AllowAll, AllowSameNamespace.",
  ).nullish(),
  "egress": z.string().describe(
    "Enum representing different network policy rules. Known values: DenyAll, AllowAll, AllowSameNamespace.",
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
    "The default resource quota enforced upon the namespace. Customers can have other Kubernetes resource quota objects under the namespace. Resource quotas are additive; if multiple resource quotas are applied to a given namespace, then the effective limit will be one such that all quotas on the namespace can be satisfied.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPoliciesInput.describe(
    "The default network policy enforced upon the namespace. Customers can have other Kubernetes network policy objects under the namespace. Network policies are additive; if a policy or policies apply to a given pod for a given direction, the connections allowed in that direction for the pod is the union of what all applicable policies allow.",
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
  "ingress": z.string().describe(
    "Enum representing different network policy rules.",
  ).nullish(),
  "egress": z.string().describe(
    "Enum representing different network policy rules.",
  ).nullish(),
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
  "portalFqdn": z.string().describe(
    "The special FQDN used by the Azure Portal to access the Managed Cluster. This FQDN is for use only by the Azure Portal and should not be used by other clients. The Azure Portal requires certain Cross-Origin Resource Sharing (CORS) headers to be sent in some responses, which Kubernetes APIServer doesn't handle by default. This special FQDN supports CORS, allowing the Azure Portal to function properly.",
  ).nullish(),
  "defaultResourceQuota": ResourceQuota.describe(
    "The default resource quota enforced upon the namespace. Customers can have other Kubernetes resource quota objects under the namespace. Resource quotas are additive; if multiple resource quotas are applied to a given namespace, then the effective limit will be one such that all quotas on the namespace can be satisfied.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPolicies.describe(
    "The default network policy enforced upon the namespace. Customers can have other Kubernetes network policy objects under the namespace. Network policies are additive; if a policy or policies apply to a given pod for a given direction, the connections allowed in that direction for the pod is the union of what all applicable policies allow.",
  ).nullish(),
  "adoptionPolicy": z.string().describe(
    "Action if Kubernetes namespace with same name already exists.",
  ).nullish(),
  "deletePolicy": z.string().describe("Delete options of a namespace.")
    .nullish(),
});

const ManagedNamespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed namespace.").nullish(),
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
  "properties": NamespaceProperties.describe("Properties of a namespace.")
    .nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-managed-namespace (path parameter managedNamespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NamespacePropertiesInput.describe("Properties of a namespace.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/managedNamespaces. Registered at `@swamp/azure/containerservice/managed-cluster-managed-namespace`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-managed-namespace",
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
        "Microsoft.ContainerService/managedClusters/managedNamespaces as last read from Azure",
      schema: ManagedNamespace,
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
        "A managed-cluster-managed-namespace found by list, named from its ARM ID",
      schema: ManagedNamespace,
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
        "Create the managed-cluster-managed-namespace, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the managed-cluster-managed-namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a managed namespace.",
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
        "List managed-cluster-managed-namespace resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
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
