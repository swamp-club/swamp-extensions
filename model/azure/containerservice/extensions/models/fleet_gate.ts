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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-gate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/gates.
 *
 * A Gate controls the progression during a staged rollout, e.g. in an Update Run.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/gates/{gateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/gates/{gateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/gates",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/gates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/gates/{gateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "gateName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GatePatchPropertiesInput = z.object({
  "state": z.string().describe(
    "The state of the Gate. Known values: Pending, Skipped, Completed.",
  ),
});

const GatePatchPropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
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

const ScheduledStartProperties = z.looseObject({
  "startDay": z.string().describe(
    "The day of the week when the scheduled start occurs.",
  ).nullish(),
  "startTime": z.string().describe(
    "The local time of day when the scheduled start occurs in 24-hour (HH:mm) format.",
  ).nullish(),
  "utcOffset": z.string().describe(
    "The UTC offset for the scheduled time in HH:mm format, -14:00 to +14:00",
  ).nullish(),
  "absoluteStartTime": z.string().describe(
    "The absolute UTC time when the gate will complete. Set when the gate is created.",
  ).nullish(),
});

const UpdateRunGateTargetProperties = z.looseObject({
  "name": z.string().describe("The name of the Update Run.").nullish(),
  "stage": z.string().describe("The Update Stage of the Update Run.").nullish(),
  "group": z.string().describe("The Update Group of the Update Run.").nullish(),
  "timing": z.string().describe(
    "Whether the Gate is placed before or after the update itself.",
  ).nullish(),
});

const GateTarget = z.looseObject({
  "id": z.string().describe(
    "The resource id that the Gate is controlling the rollout of.",
  ).nullish(),
  "updateRunProperties": UpdateRunGateTargetProperties.describe(
    "The properties of the Update Run that the Gate is targeting.",
  ).nullish(),
});

const GateProperties = z.looseObject({
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the Gate resource.",
  ).nullish(),
  "displayName": z.string().describe(
    "The human-readable display name of the Gate.",
  ).nullish(),
  "gateType": z.string().describe(
    "The type of the Gate determines how it is completed.",
  ).nullish(),
  "scheduledStartProperties": ScheduledStartProperties.describe(
    "Details for ScheduledStart gate",
  ).nullish(),
  "target": GateTarget.describe(
    "The target that the Gate is controlling, e.g. an Update Run.",
  ).nullish(),
  "state": z.string().describe("The state of the Gate.").nullish(),
});

const Gate = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Gate resource, a GUID.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GateProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GatePatchPropertiesUpdate.nullish(),
});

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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-gate (path parameter gateName).",
  ).optional(),
  "properties": GatePatchPropertiesInput.describe(
    "Properties of a Gate that can be patched.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/gates. Registered at `@swamp/azure/containerservice/fleet-gate`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-gate",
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
        "Microsoft.ContainerService/fleets/gates as last read from Azure",
      schema: Gate,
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
      description: "A fleet-gate found by list, named from its ARM ID",
      schema: Gate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a Gate",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-gate is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Gate",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List fleet-gate resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filter the result list using the given expression.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
        ).optional(),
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
