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

// Auto-generated extension model for @swamp/azure/orbital/spacecraft
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Orbital/spacecrafts.
 *
 * Gets the specified spacecraft in a specified resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Orbital/spacecrafts",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "listAvailableContacts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/listAvailableContacts",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "contactProfile",
        "wire": "contactProfile",
      },
      {
        "arg": "groundStationName",
        "wire": "groundStationName",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Orbital",
    "resourceType": "spacecrafts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spacecraftName": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SpacecraftLinkInput = z.object({
  "name": z.string().describe("Link name. Set at create; cannot change."),
  "centerFrequencyMHz": z.number().describe(
    "Center Frequency in MHz. Set at create; cannot change.",
  ),
  "bandwidthMHz": z.number().describe(
    "Bandwidth in MHz. Set at create; cannot change.",
  ),
  "direction": z.string().describe(
    "Direction (Uplink or Downlink). Known values: Uplink, Downlink. Set at create; cannot change.",
  ),
  "polarization": z.string().describe(
    "Polarization. e.g. (RHCP, LHCP). Known values: RHCP, LHCP, linearVertical, linearHorizontal. Set at create; cannot change.",
  ),
});

const SpacecraftsPropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The current state of the resource's creation, deletion, or modification.",
  ).nullish(),
  "noradId": z.string().describe("NORAD ID of the spacecraft.").nullish(),
  "titleLine": z.string().describe(
    "Title line of the two-line element set (TLE).",
  ),
  "tleLine1": z.string().describe("Line 1 of the two-line element set (TLE)."),
  "tleLine2": z.string().describe("Line 2 of the two-line element set (TLE)."),
  "links": z.array(SpacecraftLinkInput).describe(
    "Immutable list of Spacecraft links. Set at create; cannot change.",
  ),
});

const SpacecraftLinkCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "centerFrequencyMHz": z.number().nullish(),
  "bandwidthMHz": z.number().nullish(),
  "direction": z.string().nullish(),
  "polarization": z.string().nullish(),
});

const SpacecraftsPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "noradId": z.string().nullish(),
  "titleLine": z.string().nullish(),
  "tleLine1": z.string().nullish(),
  "tleLine2": z.string().nullish(),
  "links": z.array(SpacecraftLinkCreate).nullish(),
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

const AuthorizedGroundstation = z.looseObject({
  "groundStation": z.string().describe("Groundstation name.").nullish(),
  "expirationDate": z.string().describe("Date of authorization expiration.")
    .nullish(),
});

const SpacecraftLink = z.looseObject({
  "name": z.string().describe("Link name.").nullish(),
  "centerFrequencyMHz": z.number().describe("Center Frequency in MHz.")
    .nullish(),
  "bandwidthMHz": z.number().describe("Bandwidth in MHz.").nullish(),
  "direction": z.string().describe("Direction (Uplink or Downlink).").nullish(),
  "polarization": z.string().describe("Polarization. e.g. (RHCP, LHCP).")
    .nullish(),
  "authorizations": z.array(AuthorizedGroundstation).describe(
    "Authorized Ground Stations",
  ).nullish(),
});

const SpacecraftsProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current state of the resource's creation, deletion, or modification.",
  ).nullish(),
  "noradId": z.string().describe("NORAD ID of the spacecraft.").nullish(),
  "titleLine": z.string().describe(
    "Title line of the two-line element set (TLE).",
  ).nullish(),
  "tleLine1": z.string().describe("Line 1 of the two-line element set (TLE).")
    .nullish(),
  "tleLine2": z.string().describe("Line 2 of the two-line element set (TLE).")
    .nullish(),
  "links": z.array(SpacecraftLink).describe(
    "Immutable list of Spacecraft links.",
  ).nullish(),
});

const Spacecraft = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SpacecraftsProperties.describe("Spacecraft Properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SpacecraftsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "name": z.string().describe(
    "Name of the spacecraft (path parameter spacecraftName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SpacecraftsPropertiesInput.describe("Spacecraft Properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.Orbital/spacecrafts. Registered at `@swamp/azure/orbital/spacecraft`. */
export const model = {
  type: "@swamp/azure/orbital/spacecraft",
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
      description: "Microsoft.Orbital/spacecrafts as last read from Azure",
      schema: Spacecraft,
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
      description: "A spacecraft found by list, named from its ARM ID",
      schema: Spacecraft,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spacecraft, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified spacecraft in a specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spacecraft is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified spacecraft tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified spacecraft resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spacecraft resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe(
          "An opaque string that the resource provider uses to skip over previously-returned results. This is used when a previous list operation call returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
    "listAvailableContacts": {
      description:
        "Returns list of available contacts. A contact is available if the spacecraft is visible from the ground station for more than the minimum viable contact duration provided in the contact profile.",
      arguments: z.object({
        "contactProfile": z.object({
          "id": z.string().describe("Resource ID."),
        }).describe("The reference to the contact profile resource.").nullish(),
        "groundStationName": z.string().describe(
          "Name of Azure Ground Station.",
        ).nullish(),
        "startTime": z.string().describe(
          "Start time of a contact (ISO 8601 UTC standard).",
        ).nullish(),
        "endTime": z.string().describe(
          "End time of a contact (ISO 8601 UTC standard).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableContacts"],
          "listAvailableContacts",
          args,
          false,
        ),
    },
  },
};
