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

// Auto-generated extension model for @swamp/azure/compute/workload-space-capability
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/workloadSpaces/capabilities.
 *
 * A capability enabled for a workload space.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities/{capabilityName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities/{capabilityName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities/{capabilityName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities/{capabilityName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities",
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
    "resourceType": "workloadSpaces/capabilities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/workloadSpaces/{spaceName}/capabilities/{capabilityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spaceName": "spaceName",
      "capabilityName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CapabilitySettingInput = z.object({
  "name": z.string().describe("The name of the capability-specific setting."),
  "value": z.string().describe(
    "The string value of the capability-specific setting.",
  ),
});

const CapabilitySettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const CapabilityPropertiesCreate: z.ZodType = z.object({
  "versionPolicy": z.string().nullish(),
  "settings": z.array(CapabilitySettingCreate).nullish(),
});

const CapabilitySettingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "versionPolicy": z.string().nullish(),
  "settings": z.array(CapabilitySettingUpdate).nullish(),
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

const CapabilitySetting = z.looseObject({
  "name": z.string().describe("The name of the capability-specific setting.")
    .nullish(),
  "value": z.string().describe(
    "The string value of the capability-specific setting.",
  ).nullish(),
});

const CapabilityProperties = z.looseObject({
  "versionPolicy": z.string().describe(
    "The version selection policy for the capability.",
  ).nullish(),
  "settings": z.array(CapabilitySetting).describe(
    "Capability-specific configuration entries. AKS core capabilities require this collection to be empty or omitted.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The provisioning state of the capability.").nullish(),
  "state": z.string().describe(
    "Capability readiness, independent of the most recent write operation.",
  ).nullish(),
  "message": z.string().describe(
    "Actionable detail when the capability is not ready.",
  ).nullish(),
});

const Capability = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Capability").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CapabilityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The capability to enable, fixed when the capability is created.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CapabilityPropertiesCreate.nullish(),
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
    "Name of the workload-space-capability (path parameter capabilityName).",
  ).optional(),
  "properties": z.object({
    "versionPolicy": z.string().describe(
      "The version selection policy for the capability. Known values: ServiceManaged.",
    ).nullish(),
    "settings": z.array(CapabilitySettingInput).describe(
      "Capability-specific configuration entries. AKS core capabilities require this collection to be empty or omitted.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "kind": z.string().describe(
    "The capability to enable, fixed when the capability is created. Known values: AgentSandbox, PodSnapshotRestore. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/workloadSpaces/capabilities. Registered at `@swamp/azure/compute/workload-space-capability`. */
export const model = {
  type: "@swamp/azure/compute/workload-space-capability",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, spaceName, name, properties, kind",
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
        "Microsoft.Compute/workloadSpaces/capabilities as last read from Azure",
      schema: Capability,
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
        "A workload-space-capability found by list, named from its ARM ID",
      schema: Capability,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workload-space-capability, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a capability.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workload-space-capability is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates mutable capability properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Disables and deletes a capability.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workload-space-capability resources; each is stored as an item named from its ARM ID. Operations: listByWorkloadSpace.",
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
