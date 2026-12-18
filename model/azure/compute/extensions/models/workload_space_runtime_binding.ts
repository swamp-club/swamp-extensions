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

// Auto-generated extension model for @swamp/azure/compute/workload-space-runtime-binding
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/workloadSpaces/runtimeBindings.
 *
 * A runtime participant in a workload space.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings/{bindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings/{bindingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings/{bindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings/{bindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "list:listByWorkloadSpace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "workloadSpaces/runtimeBindings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeBindings/{bindingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spaceName": "spaceName",
      "bindingName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExecutionIdentityInput = z.looseObject({
  "provisioningMode": z.string().describe(
    "Indicates whether the identity is managed by the service or supplied by the customer. Known values: Referenced, ServiceManaged. Set at create; cannot change.",
  ),
  "scope": z.string().describe(
    "The execution boundary across which the identity is shared. Known values: SandboxGroup.",
  ),
});

const RuntimeIdentityProfileInput = z.object({
  "executionIdentity": ExecutionIdentityInput.describe(
    "The identity made available to the execution runtime.",
  ),
});

const RuntimeNetworkProfileInput = z.object({
  "subnetResourceId": z.string().describe(
    "The customer-provided subnet used by the runtime.",
  ).nullish(),
  "egressMode": z.string().describe(
    "Indicates who manages runtime egress. Known values: ServiceManaged, CustomerManaged.",
  ).nullish(),
});

const RuntimeBindingPropertiesInput = z.looseObject({
  "provisioningMode": z.string().describe(
    "Indicates whether Workload Manager owns or references the runtime. Known values: Managed, Referenced. Set at create; cannot change.",
  ),
  "identityProfile": RuntimeIdentityProfileInput.describe(
    "The runtime identity configuration for a managed runtime.",
  ).nullish(),
  "networkProfile": RuntimeNetworkProfileInput.describe(
    "The runtime network configuration for a managed runtime.",
  ).nullish(),
});

const ManagedRuntimeProfileInput = z.object({
  "offering": z.string().describe(
    "The required product offering when the runtime binding kind is Kubernetes.",
  ).nullish(),
  "provider": z.string().describe(
    "The required provider when the runtime binding kind is ServerlessContainers.",
  ).nullish(),
});

const ReferencedExecutionIdentityCreate: z.ZodType = z.object({
  "provisioningMode": z.literal("Referenced"),
  "scope": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const ServiceManagedExecutionIdentityCreate: z.ZodType = z.object({
  "provisioningMode": z.literal("ServiceManaged"),
  "scope": z.string().nullish(),
});

const ExecutionIdentityCreate: z.ZodType = z.union([
  ReferencedExecutionIdentityCreate,
  ServiceManagedExecutionIdentityCreate,
  z.object({
    "provisioningMode": z.string().nullish(),
    "scope": z.string().nullish(),
  }),
]);

const RuntimeIdentityProfileCreate: z.ZodType = z.object({
  "executionIdentity": ExecutionIdentityCreate.nullish(),
});

const RuntimeNetworkProfileCreate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
  "egressMode": z.string().nullish(),
});

const ManagedRuntimeProfileCreate: z.ZodType = z.object({
  "offering": z.string().nullish(),
  "provider": z.string().nullish(),
});

const ManagedRuntimeBindingPropertiesCreate: z.ZodType = z.object({
  "provisioningMode": z.literal("Managed"),
  "identityProfile": RuntimeIdentityProfileCreate.nullish(),
  "networkProfile": RuntimeNetworkProfileCreate.nullish(),
  "managedProfile": ManagedRuntimeProfileCreate.nullish(),
});

const ReferencedRuntimeBindingPropertiesCreate: z.ZodType = z.object({
  "provisioningMode": z.literal("Referenced"),
  "identityProfile": RuntimeIdentityProfileCreate.nullish(),
  "networkProfile": RuntimeNetworkProfileCreate.nullish(),
  "resourceId": z.string().nullish(),
});

const RuntimeBindingPropertiesCreate: z.ZodType = z.union([
  ManagedRuntimeBindingPropertiesCreate,
  ReferencedRuntimeBindingPropertiesCreate,
  z.object({
    "provisioningMode": z.string().nullish(),
    "identityProfile": RuntimeIdentityProfileCreate.nullish(),
    "networkProfile": RuntimeNetworkProfileCreate.nullish(),
  }),
]);

const ExecutionIdentityUpdateUpdate: z.ZodType = z.object({
  "scope": z.string().nullish(),
});

const RuntimeIdentityProfileUpdateUpdate: z.ZodType = z.object({
  "executionIdentity": ExecutionIdentityUpdateUpdate.nullish(),
});

const RuntimeNetworkProfileUpdate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
  "egressMode": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "identityProfile": RuntimeIdentityProfileUpdateUpdate.nullish(),
  "networkProfile": RuntimeNetworkProfileUpdate.nullish(),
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

const ExecutionIdentity = z.looseObject({
  "provisioningMode": z.string().describe(
    "Indicates whether the identity is managed by the service or supplied by the customer.",
  ).nullish(),
  "scope": z.string().describe(
    "The execution boundary across which the identity is shared.",
  ).nullish(),
});

const RuntimeIdentityProfile = z.looseObject({
  "executionIdentity": ExecutionIdentity.describe(
    "The identity made available to the execution runtime.",
  ).nullish(),
});

const RuntimeNetworkProfile = z.looseObject({
  "subnetResourceId": z.string().describe(
    "The customer-provided subnet used by the runtime.",
  ).nullish(),
  "egressMode": z.string().describe("Indicates who manages runtime egress.")
    .nullish(),
});

const RuntimeBindingProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The provisioning state of the runtime binding.").nullish(),
  "providerResourceId": z.string().describe(
    "The provider resource created or referenced by the binding.",
  ).nullish(),
  "state": z.string().describe(
    "Runtime readiness, independent of the most recent write operation.",
  ).nullish(),
  "ownership": z.string().describe("The ownership of the provider resource.")
    .nullish(),
  "message": z.string().describe(
    "Actionable detail when the binding is not ready.",
  ).nullish(),
  "provisioningMode": z.string().describe(
    "Indicates whether Workload Manager owns or references the runtime.",
  ).nullish(),
  "identityProfile": RuntimeIdentityProfile.describe(
    "The runtime identity configuration for a managed runtime.",
  ).nullish(),
  "networkProfile": RuntimeNetworkProfile.describe(
    "The runtime network configuration for a managed runtime.",
  ).nullish(),
});

const RuntimeBinding = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the RuntimeBinding").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RuntimeBindingProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The runtime technology, fixed when the binding is created.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RuntimeBindingPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "kind"];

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
  "spaceName": z.string().describe("Path parameter spaceName.").optional(),
  "name": z.string().describe(
    "Name of the workload-space-runtime-binding (path parameter bindingName).",
  ).optional(),
  "properties": z.looseObject({
    "provisioningMode": z.union([
      z.string(),
      z.literal("Managed"),
      z.literal("Referenced"),
    ]).describe(
      "Indicates whether Workload Manager owns or references the runtime. Known values: Managed, Referenced. Set at create; cannot change.",
    ).nullish(),
    "identityProfile": z.object({
      "executionIdentity": z.looseObject({
        "provisioningMode": z.union([
          z.string(),
          z.literal("Referenced"),
          z.literal("ServiceManaged"),
        ]).describe(
          "Indicates whether the identity is managed by the service or supplied by the customer. Known values: Referenced, ServiceManaged. Set at create; cannot change.",
        ).nullish(),
        "scope": z.string().describe(
          "The execution boundary across which the identity is shared. Known values: SandboxGroup.",
        ).nullish(),
        "userAssignedIdentityResourceId": z.string().describe(
          "The customer-provided user-assigned identity. Set at create; cannot change.",
        ).nullish(),
      }).describe("The identity made available to the execution runtime.")
        .nullish(),
    }).describe("The runtime identity configuration for a managed runtime.")
      .nullish(),
    "networkProfile": RuntimeNetworkProfileInput.describe(
      "The runtime network configuration for a managed runtime.",
    ).nullish(),
    "managedProfile": ManagedRuntimeProfileInput.describe(
      "The limited service-managed runtime configuration.",
    ).nullish(),
    "resourceId": z.string().describe(
      "The existing customer-owned runtime resource. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "kind": z.string().describe(
    "The runtime technology, fixed when the binding is created. Known values: Kubernetes, ServerlessContainers. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/workloadSpaces/runtimeBindings. Registered at `@swamp/azure/compute/workload-space-runtime-binding`. */
export const model = {
  type: "@swamp/azure/compute/workload-space-runtime-binding",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Compute/workloadSpaces/runtimeBindings as last read from Azure",
      schema: RuntimeBinding,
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
        "A workload-space-runtime-binding found by list, named from its ARM ID",
      schema: RuntimeBinding,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workload-space-runtime-binding, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a runtime binding.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workload-space-runtime-binding is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates mutable runtime binding properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a runtime binding without deleting customer-owned referenced resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workload-space-runtime-binding resources; each is stored as an item named from its ARM ID. Operations: listByWorkloadSpace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkloadSpace"]).default(
          "listByWorkloadSpace",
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
