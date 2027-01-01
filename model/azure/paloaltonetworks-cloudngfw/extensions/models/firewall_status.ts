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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/firewall-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/statuses.
 *
 * Firewall Status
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/statuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "list:listByFirewalls": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/statuses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "firewalls/statuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/statuses/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallName": "firewallName",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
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

const PanoramaStatus = z.looseObject({
  "panoramaServerStatus": z.string().describe(
    "Primary Panorama connection status",
  ).nullish(),
  "panoramaServer2Status": z.string().describe(
    "Secondary Panorama connection status",
  ).nullish(),
});

const StrataCloudManagerInfo = z.looseObject({
  "folderName": z.string().describe(
    "Strata Cloud Manager folder in which this firewall has been placed",
  ).nullish(),
  "hubUrl": z.string().describe("URL for Strata Cloud Manager").nullish(),
});

const FirewallStatusProperty = z.looseObject({
  "isPanoramaManaged": z.string().describe(
    "Panorama Managed: Default is False. Default will be CloudSec managed",
  ).nullish(),
  "healthStatus": z.string().describe("Current status of the Firewall")
    .nullish(),
  "healthReason": z.string().describe(
    "Detail description of current health of the Firewall",
  ).nullish(),
  "panoramaStatus": PanoramaStatus.describe("Panorama Status").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "isStrataCloudManaged": z.string().describe("Strata Cloud Manager").nullish(),
  "strataCloudManagerInfo": StrataCloudManagerInfo.describe(
    "This field is only present if Strata Cloud Manager is managing the policy for this firewall",
  ).nullish(),
});

const FirewallStatusResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FirewallStatusProperty.describe(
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "firewallName": z.string().describe("Path parameter firewallName.")
    .optional(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/statuses. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/firewall-status`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/firewall-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, firewallName",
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
        "PaloAltoNetworks.Cloudngfw/firewalls/statuses as last read from Azure",
      schema: FirewallStatusResource,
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
      description: "A firewall-status found by list, named from its ARM ID",
      schema: FirewallStatusResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a FirewallStatusResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List firewall-status resources; each is stored as an item named from its ARM ID. Operations: listByFirewalls.",
      arguments: z.object({
        listOperation: z.enum(["listByFirewalls"]).default("listByFirewalls")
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
