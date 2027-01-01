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

// Auto-generated extension model for @swamp/azure/computelimit/location-shared-limit-cap
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ComputeLimit/locations/sharedLimitCaps.
 *
 * Shared limit cap configuration for a VM family, owned by a host subscription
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps/{vmFamilyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-31",
      "2026-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps/{vmFamilyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-31",
      "2026-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps/{vmFamilyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-31",
      "2026-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-31",
      "2026-07-01",
    ],
  },
  "setMemberCapOverrides": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps/{vmFamilyName}/setMemberCapOverrides",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "memberCapOverrides",
        "wire": "memberCapOverrides",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-31",
      "2026-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ComputeLimit",
    "resourceType": "locations/sharedLimitCaps",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeLimit/locations/{location}/sharedLimitCaps/{vmFamilyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "vmFamilyName": "name",
    },
    "knownApiVersions": [
      "2026-07-31",
      "2026-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SharedLimitCapPropertiesInput = z.object({
  "defaultMemberCap": z.number().int().describe(
    "The default member cap value (in count units).\nSet to a non-negative integer to apply a cap to all member subscriptions\nthat do not have a per-member override. Omit the property to leave no\ndefault cap in effect.",
  ).nullish(),
  "isBoundedCap": z.boolean().describe(
    "Controls whether the service validates the aggregate cap against the\ngroup limit for the VM family.\n\nSUM(caps) is the sum of all per-member overrides' cap values plus\n`defaultMemberCap` multiplied by the number of member subscriptions without an override.\n\nWhen true, the service rejects any configuration where SUM(caps)\nexceeds the group limit. When false, SUM(caps) is permitted to exceed\nthe group limit.\n\nEnabling this flag is rejected if the current configuration already breaches the group limit;\nreduce caps first, then enable.",
  ),
});

const SharedLimitCapPropertiesCreate: z.ZodType = z.object({
  "defaultMemberCap": z.number().int().nullish(),
  "isBoundedCap": z.boolean().nullish(),
});

const MemberCapInput = z.object({
  "subscriptionId": z.string().describe(
    "The member subscription identifier this cap applies to.",
  ),
  "cap": z.number().int().describe(
    "The cap value in count units for this member subscription.",
  ),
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

const SharedLimitCapProperties = z.looseObject({
  "defaultMemberCap": z.number().int().describe(
    "The default member cap value (in count units).\nSet to a non-negative integer to apply a cap to all member subscriptions\nthat do not have a per-member override. Omit the property to leave no\ndefault cap in effect.",
  ).nullish(),
  "isBoundedCap": z.boolean().describe(
    "Controls whether the service validates the aggregate cap against the\ngroup limit for the VM family.\n\nSUM(caps) is the sum of all per-member overrides' cap values plus\n`defaultMemberCap` multiplied by the number of member subscriptions without an override.\n\nWhen true, the service rejects any configuration where SUM(caps)\nexceeds the group limit. When false, SUM(caps) is permitted to exceed\nthe group limit.\n\nEnabling this flag is rejected if the current configuration already breaches the group limit;\nreduce caps first, then enable.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const SharedLimitCap = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SharedLimitCap").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedLimitCapProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SharedLimitCapPropertiesCreate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-shared-limit-cap (path parameter vmFamilyName).",
  ).optional(),
  "properties": SharedLimitCapPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ComputeLimit/locations/sharedLimitCaps. Registered at `@swamp/azure/computelimit/location-shared-limit-cap`. */
export const model = {
  type: "@swamp/azure/computelimit/location-shared-limit-cap",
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
        "Microsoft.ComputeLimit/locations/sharedLimitCaps as last read from Azure",
      schema: SharedLimitCap,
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
        "A location-shared-limit-cap found by list, named from its ARM ID",
      schema: SharedLimitCap,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-shared-limit-cap, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the shared limit cap configuration for a VM family, as visible to the caller's subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-shared-limit-cap is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the shared limit cap configuration for a VM family. The caller's subscription is treated as the host subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-shared-limit-cap resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "setMemberCapOverrides": {
      description:
        "Replaces the full set of per-member cap overrides for this shared limit",
      arguments: z.object({
        "memberCapOverrides": z.array(MemberCapInput).describe(
          "The full set of per-member cap overrides to persist for this resource.\nThis call replaces the existing set entirely; supply an empty array\n(`[]`) to clear all overrides.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setMemberCapOverrides"],
          "setMemberCapOverrides",
          args,
          true,
        ),
    },
  },
};
