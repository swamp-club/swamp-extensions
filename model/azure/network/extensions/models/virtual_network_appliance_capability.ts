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

// Auto-generated extension model for @swamp/azure/network/virtual-network-appliance-capability
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualNetworkAppliances/capabilities.
 *
 * A capability enabled on a virtual network appliance. The top-level `kind` discriminator selects the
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkAppliances/{virtualNetworkApplianceName}/capabilities/{capabilityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkAppliances/{virtualNetworkApplianceName}/capabilities/{capabilityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkAppliances/{virtualNetworkApplianceName}/capabilities/{capabilityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkAppliances/{virtualNetworkApplianceName}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "virtualNetworkAppliances/capabilities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkAppliances/{virtualNetworkApplianceName}/capabilities/{capabilityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkApplianceName": "virtualNetworkApplianceName",
      "capabilityName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VirtualNetworkApplianceCapabilityPropertiesInput = z.object({
  "ipVersion": z.string().describe(
    "The IP version the capability applies to. Private Link Gateway FastPath (`PLGatewayFastpath`)\nonly accepts `DualStack`; Private Link Gateway (`PLGateway`) and Private Link IP-forwarders\n(`PLIPForwarders`) only accept `IPv6`. Not applicable to `NAT64`, which is property-less and must\nomit this value. The service validates the value against the resource's `kind` when the\ncapability is created or updated. Known values: IPv6, DualStack.",
  ).nullish(),
});

const VirtualNetworkApplianceCapabilityPropertiesCreate: z.ZodType = z.object({
  "ipVersion": z.string().nullish(),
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

const VirtualNetworkApplianceCapabilityProperties = z.looseObject({
  "linkedResourceId": z.string().describe(
    "The Azure resource ID of the owning virtual network. System-derived and read-only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the capability resource.",
  ).nullish(),
  "ipVersion": z.string().describe(
    "The IP version the capability applies to. Private Link Gateway FastPath (`PLGatewayFastpath`)\nonly accepts `DualStack`; Private Link Gateway (`PLGateway`) and Private Link IP-forwarders\n(`PLIPForwarders`) only accept `IPv6`. Not applicable to `NAT64`, which is property-less and must\nomit this value. The service validates the value against the resource's `kind` when the\ncapability is created or updated.",
  ).nullish(),
});

const VirtualNetworkApplianceCapability = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the virtual network appliance capability.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualNetworkApplianceCapabilityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of capability (the top-level discriminator).",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "properties": VirtualNetworkApplianceCapabilityPropertiesCreate.nullish(),
    "kind": z.literal("PLGatewayFastpath"),
  }),
  z.object({
    "properties": VirtualNetworkApplianceCapabilityPropertiesCreate.nullish(),
    "kind": z.literal("PLGateway"),
  }),
  z.object({
    "properties": VirtualNetworkApplianceCapabilityPropertiesCreate.nullish(),
    "kind": z.literal("PLIPForwarders"),
  }),
  z.object({
    "properties": VirtualNetworkApplianceCapabilityPropertiesCreate.nullish(),
    "kind": z.literal("NAT64"),
  }),
  z.object({
    "properties": VirtualNetworkApplianceCapabilityPropertiesCreate.nullish(),
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "virtualNetworkApplianceName": z.string().describe(
    "Path parameter virtualNetworkApplianceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-network-appliance-capability (path parameter capabilityName).",
  ).optional(),
  "properties": VirtualNetworkApplianceCapabilityPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.union([
    z.string(),
    z.literal("PLGatewayFastpath"),
    z.literal("PLGateway"),
    z.literal("PLIPForwarders"),
    z.literal("NAT64"),
  ]).describe(
    "The kind of capability (the top-level discriminator). Known values: PLGatewayFastpath, PLGateway, PLIPForwarders, NAT64.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualNetworkAppliances/capabilities. Registered at `@swamp/azure/network/virtual-network-appliance-capability`. */
export const model = {
  type: "@swamp/azure/network/virtual-network-appliance-capability",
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
        "Microsoft.Network/virtualNetworkAppliances/capabilities as last read from Azure",
      schema: VirtualNetworkApplianceCapability,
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
        "A virtual-network-appliance-capability found by list, named from its ARM ID",
      schema: VirtualNetworkApplianceCapability,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-network-appliance-capability, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified capability of a virtual network appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-network-appliance-capability is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified capability of a virtual network appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-network-appliance-capability resources; each is stored as an item named from its ARM ID. Operations: list.",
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
