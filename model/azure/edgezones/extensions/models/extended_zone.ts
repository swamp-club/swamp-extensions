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

// Auto-generated extension model for @swamp/azure/edgezones/extended-zone
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeZones/extendedZones.
 *
 * Resource that represents an Azure Extended Zone available to a subscription for registering and unregistering.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeZones/extendedZones/{extendedZoneName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2024-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeZones/extendedZones",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2024-04-01-preview",
    ],
  },
  "register": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeZones/extendedZones/{extendedZoneName}/register",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2024-04-01-preview",
    ],
  },
  "unregister": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeZones/extendedZones/{extendedZoneName}/unregister",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2024-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeZones",
    "resourceType": "extendedZones",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeZones/extendedZones/{extendedZoneName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "extendedZoneName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2024-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ExtendedZoneProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe(
    "Status of the last operation performed by the subscription on the Edge Zone resource",
  ).nullish(),
  "registrationState": z.string().describe(
    "Indicates the Azure Extended Zone registration’s approval status.",
  ).nullish(),
  "displayName": z.string().describe("Display name of the Azure Extended Zone.")
    .nullish(),
  "regionalDisplayName": z.string().describe(
    "Regional display name of the Azure Extended Zone.",
  ).nullish(),
  "regionType": z.string().describe(
    "Type of region for the Azure Extended Zone.",
  ).nullish(),
  "regionCategory": z.string().describe(
    "Category of region for the Azure Extended Zone.",
  ).nullish(),
  "geography": z.string().describe("Geography of the Azure Extended Zone.")
    .nullish(),
  "geographyGroup": z.string().describe(
    "The Geography Group of the Azure Extended Zone.",
  ).nullish(),
  "longitude": z.string().describe("The Longitude of the Azure Extended Zone.")
    .nullish(),
  "latitude": z.string().describe("The Latitude of the Azure Extended Zone.")
    .nullish(),
  "homeLocation": z.string().describe(
    "The Home Location of the Azure Extended Zone.",
  ).nullish(),
});

const ExtendedZone = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ExtendedZone").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExtendedZoneProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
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
  "name": z.string().describe(
    "Name of the extended-zone (path parameter extendedZoneName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.EdgeZones/extendedZones. Registered at `@swamp/azure/edgezones/extended-zone`. */
export const model = {
  type: "@swamp/azure/edgezones/extended-zone",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
      description: "Microsoft.EdgeZones/extendedZones as last read from Azure",
      schema: ExtendedZone,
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
      description: "A extended-zone found by list, named from its ARM ID",
      schema: ExtendedZone,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets an Azure Extended Zone for a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the extended-zone is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List extended-zone resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
    "register": {
      description: "Registers a subscription for an Extended Zone",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["register"], "register", args, true),
    },
    "unregister": {
      description: "Unregisters a subscription for an Extended Zone",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unregister"],
          "unregister",
          args,
          true,
        ),
    },
  },
};
