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

// Auto-generated extension model for @swamp/azure/network/express-route-lag-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteLags/links.
 *
 * Retrieves the specified ExpressRouteLagLink resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "list:linksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteLags/links",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "expressRouteLagName": "expressRouteLagName",
      "linkName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExpressRouteLinkMacSecConfig = z.looseObject({
  "cknSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CKN key.",
  ).nullish(),
  "cakSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CAK key.",
  ).nullish(),
  "cipher": z.string().describe("Mac security cipher.").nullish(),
  "sciState": z.string().describe("Sci mode enabled/disabled.").nullish(),
});

const ExpressRouteLagMemberPropertiesFormat = z.looseObject({
  "interfaceName": z.string().describe("Name of Azure router interface.")
    .nullish(),
  "patchPanelId": z.string().describe(
    "Mapping between physical port to patch panel port.",
  ).nullish(),
  "rackId": z.string().describe("Mapping of physical patch panel to rack.")
    .nullish(),
  "coloLocation": z.string().describe("Cololocation for ExpressRoute member.")
    .nullish(),
  "connectorType": z.string().describe("Physical fiber port type.").nullish(),
  "adminState": z.string().describe("Administrative state of the member port.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route LAG member resource.",
  ).nullish(),
});

const ExpressRouteLagMember = z.looseObject({
  "id": z.string().describe("The unique identifier of the resource.").nullish(),
  "properties": ExpressRouteLagMemberPropertiesFormat.describe(
    "ExpressRouteLagMember properties.",
  ).nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "name": z.string().describe(
    "Name of child member resource that is unique among child member resources of the parent.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteLagLinkPropertiesFormat = z.looseObject({
  "routerName": z.string().describe(
    "Name of Azure router associated with link.",
  ).nullish(),
  "interfaceName": z.string().describe("Name of Azure router interface.")
    .nullish(),
  "adminState": z.string().describe("Administrative state of the link.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route LAG link resource.",
  ).nullish(),
  "macSecConfig": ExpressRouteLinkMacSecConfig.describe("MacSec configuration.")
    .nullish(),
  "members": z.array(ExpressRouteLagMember).describe(
    "The set of members of the ExpressRouteLagLink resource.",
  ).nullish(),
});

const ExpressRouteLagLink = z.looseObject({
  "id": z.string().describe("The unique identifier of the resource.").nullish(),
  "properties": ExpressRouteLagLinkPropertiesFormat.describe(
    "ExpressRouteLagLink properties.",
  ).nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "name": z.string().describe(
    "Name of child link resource that is unique among child link resources of the parent.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "expressRouteLagName": z.string().describe(
    "Path parameter expressRouteLagName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the express-route-lag-link (path parameter linkName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Network/expressRouteLags/links. Registered at `@swamp/azure/network/express-route-lag-link`. */
export const model = {
  type: "@swamp/azure/network/express-route-lag-link",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, expressRouteLagName, name",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/expressRouteLags/links as last read from Azure",
      schema: ExpressRouteLagLink,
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
        "A express-route-lag-link found by list, named from its ARM ID",
      schema: ExpressRouteLagLink,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Retrieves the specified ExpressRouteLagLink resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-lag-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List express-route-lag-link resources; each is stored as an item named from its ARM ID. Operations: linksList.",
      arguments: z.object({
        listOperation: z.enum(["linksList"]).default("linksList")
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
