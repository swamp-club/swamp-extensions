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

// Auto-generated extension model for @swamp/azure/avs/private-cloud-workload-network-dns-zone
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds/workloadNetworks/dnsZones.
 *
 * NSX DNS Zone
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones/{dnsZoneId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones/{dnsZoneId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones/{dnsZoneId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones/{dnsZoneId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds/workloadNetworks/dnsZones",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/workloadNetworks/default/dnsZones/{dnsZoneId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "privateCloudName",
      "dnsZoneId": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-01",
        null,
      ],
      [
        "properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.displayName",
        "2021-06-01",
        null,
      ],
      [
        "properties.domain",
        "2021-06-01",
        null,
      ],
      [
        "properties.dnsServerIps",
        "2021-06-01",
        null,
      ],
      [
        "properties.sourceIp",
        "2021-06-01",
        null,
      ],
      [
        "properties.dnsServices",
        "2021-06-01",
        null,
      ],
      [
        "properties.revision",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkloadNetworkDnsZonePropertiesInput = z.object({
  "displayName": z.string().describe("Display name of the DNS Zone.").nullish(),
  "domain": z.array(z.string()).describe("Domain names of the DNS Zone.")
    .nullish(),
  "dnsServerIps": z.array(z.string()).describe(
    "DNS Server IP array of the DNS Zone.",
  ).nullish(),
  "sourceIp": z.string().describe("Source IP of the DNS Zone.").nullish(),
  "dnsServices": z.number().int().describe(
    "Number of DNS Services using the DNS zone.",
  ).nullish(),
  "revision": z.number().int().describe("NSX revision number.").nullish(),
});

const WorkloadNetworkDnsZonePropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "domain": z.array(z.string()).nullish(),
  "dnsServerIps": z.array(z.string()).nullish(),
  "sourceIp": z.string().nullish(),
  "dnsServices": z.number().int().nullish(),
  "revision": z.number().int().nullish(),
});

const WorkloadNetworkDnsZonePropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "domain": z.array(z.string()).nullish(),
  "dnsServerIps": z.array(z.string()).nullish(),
  "sourceIp": z.string().nullish(),
  "dnsServices": z.number().int().nullish(),
  "revision": z.number().int().nullish(),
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

const WorkloadNetworkDnsZoneProperties = z.looseObject({
  "displayName": z.string().describe("Display name of the DNS Zone.").nullish(),
  "domain": z.array(z.string()).describe("Domain names of the DNS Zone.")
    .nullish(),
  "dnsServerIps": z.array(z.string()).describe(
    "DNS Server IP array of the DNS Zone.",
  ).nullish(),
  "sourceIp": z.string().describe("Source IP of the DNS Zone.").nullish(),
  "dnsServices": z.number().int().describe(
    "Number of DNS Services using the DNS zone.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.union([
      z.string(),
      z.string(),
      z.literal("Building"),
      z.literal("Deleting"),
      z.literal("Updating"),
    ]),
  ]).describe("The provisioning state").nullish(),
  "revision": z.number().int().describe("NSX revision number.").nullish(),
});

const WorkloadNetworkDnsZone = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ID of the DNS zone.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkloadNetworkDnsZoneProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkloadNetworkDnsZonePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkloadNetworkDnsZonePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "privateCloudName": z.string().describe("Path parameter privateCloudName.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-cloud-workload-network-dns-zone (path parameter dnsZoneId).",
  ).optional(),
  "properties": WorkloadNetworkDnsZonePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds/workloadNetworks/dnsZones. Registered at `@swamp/azure/avs/private-cloud-workload-network-dns-zone`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud-workload-network-dns-zone",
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
        "Microsoft.AVS/privateClouds/workloadNetworks/dnsZones as last read from Azure",
      schema: WorkloadNetworkDnsZone,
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
        "A private-cloud-workload-network-dns-zone found by list, named from its ARM ID",
      schema: WorkloadNetworkDnsZone,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-cloud-workload-network-dns-zone, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a WorkloadNetworkDnsZone",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud-workload-network-dns-zone is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a WorkloadNetworkDnsZone",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a WorkloadNetworkDnsZone",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-cloud-workload-network-dns-zone resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
