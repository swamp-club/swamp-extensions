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

// Auto-generated extension model for @swamp/azure/compute/workload-space-runtime-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/workloadSpaces/runtimeLinks.
 *
 * A relationship between an orchestrator runtime and an optional execution runtime.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks",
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
    "resourceType": "workloadSpaces/runtimeLinks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/runtimeLinks/{linkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spaceName": "spaceName",
      "linkName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RuntimeLinkIntegrationProfileInput = z.object({
  "managedIdentityResourceId": z.string().describe(
    "The user-assigned identity used by the provider integration. Set at create; cannot change.",
  ).nullish(),
});

const CapacityProfileInput = z.object({
  "minimumNodes": z.number().int().describe(
    "The minimum number of execution nodes.",
  ),
  "maximumNodes": z.number().int().describe(
    "The maximum number of execution nodes.",
  ),
});

const RuntimeLinkPropertiesInput = z.object({
  "orchestratorBindingResourceId": z.string().describe(
    "The sibling runtime binding that provides orchestration. Set at create; cannot change.",
  ),
  "executionBindingResourceId": z.string().describe(
    "The optional sibling runtime binding that provides execution. Set at create; cannot change.",
  ).nullish(),
  "subnetResourceId": z.string().describe(
    "The dedicated managed virtual node pool subnet in the bindings' shared virtual network. Required for customer networks; otherwise uses the space-owned subnet. Immutable after creation. Set at create; cannot change.",
  ).nullish(),
  "integrationProfile": RuntimeLinkIntegrationProfileInput.describe(
    "The provider integration identity configuration. Set at create; cannot change.",
  ).nullish(),
  "capacityProfile": CapacityProfileInput.describe(
    "Accepted capacity intent only.",
  ).nullish(),
});

const RuntimeLinkIntegrationProfileCreate: z.ZodType = z.object({
  "managedIdentityResourceId": z.string().nullish(),
});

const CapacityProfileCreate: z.ZodType = z.object({
  "minimumNodes": z.number().int().nullish(),
  "maximumNodes": z.number().int().nullish(),
});

const RuntimeLinkPropertiesCreate: z.ZodType = z.object({
  "orchestratorBindingResourceId": z.string().nullish(),
  "executionBindingResourceId": z.string().nullish(),
  "subnetResourceId": z.string().nullish(),
  "integrationProfile": RuntimeLinkIntegrationProfileCreate.nullish(),
  "capacityProfile": CapacityProfileCreate.nullish(),
});

const CapacityProfileUpdateUpdate: z.ZodType = z.object({
  "minimumNodes": z.number().int().nullish(),
  "maximumNodes": z.number().int().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "capacityProfile": CapacityProfileUpdateUpdate.nullish(),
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

const RuntimeLinkIntegrationProfile = z.looseObject({
  "managedIdentityResourceId": z.string().describe(
    "The user-assigned identity used by the provider integration.",
  ).nullish(),
});

const CapacityProfile = z.looseObject({
  "minimumNodes": z.number().int().describe(
    "The minimum number of execution nodes.",
  ).nullish(),
  "maximumNodes": z.number().int().describe(
    "The maximum number of execution nodes.",
  ).nullish(),
});

const RuntimeLinkProperties = z.looseObject({
  "orchestratorBindingResourceId": z.string().describe(
    "The sibling runtime binding that provides orchestration.",
  ).nullish(),
  "executionBindingResourceId": z.string().describe(
    "The optional sibling runtime binding that provides execution.",
  ).nullish(),
  "subnetResourceId": z.string().describe(
    "The dedicated managed virtual node pool subnet in the bindings' shared virtual network. Required for customer networks; otherwise uses the space-owned subnet. Immutable after creation.",
  ).nullish(),
  "integrationProfile": RuntimeLinkIntegrationProfile.describe(
    "The provider integration identity configuration.",
  ).nullish(),
  "capacityProfile": CapacityProfile.describe("Accepted capacity intent only.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The provisioning state of the runtime link.").nullish(),
  "providerResourceId": z.string().describe(
    "The provider resource that realizes the runtime composition.",
  ).nullish(),
  "state": z.string().describe(
    "Runtime-link readiness, independent of provisioning success.",
  ).nullish(),
  "message": z.string().describe(
    "Actionable detail when the link is not ready.",
  ).nullish(),
});

const RuntimeLink = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the RuntimeLink").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RuntimeLinkProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RuntimeLinkPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the workload-space-runtime-link (path parameter linkName).",
  ).optional(),
  "properties": z.object({
    "orchestratorBindingResourceId": z.string().describe(
      "The sibling runtime binding that provides orchestration. Set at create; cannot change.",
    ).nullish(),
    "executionBindingResourceId": z.string().describe(
      "The optional sibling runtime binding that provides execution. Set at create; cannot change.",
    ).nullish(),
    "subnetResourceId": z.string().describe(
      "The dedicated managed virtual node pool subnet in the bindings' shared virtual network. Required for customer networks; otherwise uses the space-owned subnet. Immutable after creation. Set at create; cannot change.",
    ).nullish(),
    "integrationProfile": RuntimeLinkIntegrationProfileInput.describe(
      "The provider integration identity configuration. Set at create; cannot change.",
    ).nullish(),
    "capacityProfile": z.object({
      "minimumNodes": z.number().int().describe(
        "The minimum number of execution nodes.",
      ).nullish(),
      "maximumNodes": z.number().int().describe(
        "The maximum number of execution nodes.",
      ).nullish(),
    }).describe("Accepted capacity intent only.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Compute/workloadSpaces/runtimeLinks. Registered at `@swamp/azure/compute/workload-space-runtime-link`. */
export const model = {
  type: "@swamp/azure/compute/workload-space-runtime-link",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Compute/workloadSpaces/runtimeLinks as last read from Azure",
      schema: RuntimeLink,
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
        "A workload-space-runtime-link found by list, named from its ARM ID",
      schema: RuntimeLink,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workload-space-runtime-link, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a runtime link.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workload-space-runtime-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates mutable runtime link properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a runtime link without deleting its runtime bindings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workload-space-runtime-link resources; each is stored as an item named from its ARM ID. Operations: listByWorkloadSpace.",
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
