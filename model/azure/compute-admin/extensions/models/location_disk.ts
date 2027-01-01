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

// Auto-generated extension model for @swamp/azure/compute-admin/location-disk
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/disks.
 *
 * Returns the disk.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/disks/{diskId}",
    "lro": false,
    "query": [
      {
        "arg": "showSizeDetail",
        "wire": "showSizeDetail",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/disks",
    "lro": false,
    "query": [
      {
        "arg": "userSubscriptionId",
        "wire": "userSubscriptionId",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "sharePath",
        "wire": "sharePath",
      },
      {
        "arg": "scaleUnit",
        "wire": "scaleUnit",
      },
      {
        "arg": "volumeLabel",
        "wire": "volumeLabel",
      },
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "start",
        "wire": "start",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/disks",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/disks/{diskId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "diskId": "name",
    },
    "knownApiVersions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DiskProperties = z.looseObject({
  "diskId": z.string().describe("The disk id.").nullish(),
  "status": z.string().describe("The disk status.").nullish(),
  "sharePath": z.string().describe("The disk share path.").nullish(),
  "actualSizeGB": z.number().int().describe("The actual size of disk in GB.")
    .nullish(),
  "provisionSizeGB": z.number().int().describe(
    "The provision size of disk in GB.",
  ).nullish(),
  "managedBy": z.string().describe("Compute resource Uri which owns this disk.")
    .nullish(),
  "userResourceId": z.string().describe("The disk resource Uri from user view.")
    .nullish(),
  "diskType": z.string().describe("The type of the disk resource.").nullish(),
  "diskSku": z.string().describe("the disk sku.").nullish(),
  "creationSourceUri": z.string().describe("The disk creation source uri.")
    .nullish(),
  "creationOption": z.string().describe("The disk creation option.").nullish(),
  "exclusiveAllocatedSize": z.number().int().describe(
    "The exclusive allocated size for the disk.",
  ).nullish(),
});

const Disk = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": DiskProperties.describe("Disk properties.").nullish(),
});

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
    "Name of the location-disk (path parameter diskId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/disks. Registered at `@swamp/azure/compute-admin/location-disk`. */
export const model = {
  type: "@swamp/azure/compute-admin/location-disk",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Compute.Admin/locations/disks as last read from Azure",
      schema: Disk,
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
      description: "A location-disk found by list, named from its ARM ID",
      schema: Disk,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the disk.",
      arguments: z.object({
        "showSizeDetail": z.boolean().describe(
          "Switch for whether summary or detailed disk size information is returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-disk is gone.",
      arguments: z.object({
        "showSizeDetail": z.boolean().describe(
          "Switch for whether summary or detailed disk size information is returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-disk resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "userSubscriptionId": z.string().describe(
          "User Subscription Id which the resource belongs to.",
        ).optional(),
        "status": z.string().describe("The parameters of disk state.")
          .optional(),
        "sharePath": z.string().describe(
          "The share which the resource belongs to.",
        ).optional(),
        "scaleUnit": z.string().describe(
          "The scale unit which the resource belongs to.",
        ).optional(),
        "volumeLabel": z.string().describe(
          "The volume label of the volume which the resource belongs to.",
        ).optional(),
        "count": z.number().int().describe(
          "The maximum number of disks to return.",
        ).optional(),
        "start": z.number().int().describe("The start index of disks in query.")
          .optional(),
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
