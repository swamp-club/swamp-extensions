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

// Auto-generated extension model for @swamp/azure/network-admin/location-quota
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network.Admin/locations/quotas.
 *
 * Get a quota by name.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/locations/{location}/quotas/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/locations/{location}/quotas/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/locations/{location}/quotas/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/locations/{location}/quotas",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network.Admin",
    "resourceType": "locations/quotas",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/locations/{location}/quotas/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const QuotaPropertiesInput = z.object({
  "maxPublicIpsPerSubscription": z.number().int().describe(
    "Maximum number of public IP addresses a tenant subscription can provision.",
  ).nullish(),
  "maxVnetsPerSubscription": z.number().int().describe(
    "Maximum number of virtual networks a tenant subscription can provision.",
  ).nullish(),
  "maxVirtualNetworkGatewaysPerSubscription": z.number().int().describe(
    "Maximum number of virtual network gateways a tenant subscription can provision.",
  ).nullish(),
  "maxVirtualNetworkGatewayConnectionsPerSubscription": z.number().int()
    .describe(
      "Maximum number of virtual network gateway Connections a tenant subscription can provision.",
    ).nullish(),
  "maxLoadBalancersPerSubscription": z.number().int().describe(
    "Maximum number of load balancers a tenant subscription can provision.",
  ).nullish(),
  "maxNicsPerSubscription": z.number().int().describe(
    "Maximum number of NICs a tenant subscription can provision.",
  ).nullish(),
  "maxSecurityGroupsPerSubscription": z.number().int().describe(
    "Maximum number of security groups a tenant subscription can provision.",
  ).nullish(),
});

const QuotaPropertiesCreate: z.ZodType = z.object({
  "maxPublicIpsPerSubscription": z.number().int().nullish(),
  "maxVnetsPerSubscription": z.number().int().nullish(),
  "maxVirtualNetworkGatewaysPerSubscription": z.number().int().nullish(),
  "maxVirtualNetworkGatewayConnectionsPerSubscription": z.number().int()
    .nullish(),
  "maxLoadBalancersPerSubscription": z.number().int().nullish(),
  "maxNicsPerSubscription": z.number().int().nullish(),
  "maxSecurityGroupsPerSubscription": z.number().int().nullish(),
});

const QuotaProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "maxPublicIpsPerSubscription": z.number().int().describe(
    "Maximum number of public IP addresses a tenant subscription can provision.",
  ).nullish(),
  "maxVnetsPerSubscription": z.number().int().describe(
    "Maximum number of virtual networks a tenant subscription can provision.",
  ).nullish(),
  "maxVirtualNetworkGatewaysPerSubscription": z.number().int().describe(
    "Maximum number of virtual network gateways a tenant subscription can provision.",
  ).nullish(),
  "maxVirtualNetworkGatewayConnectionsPerSubscription": z.number().int()
    .describe(
      "Maximum number of virtual network gateway Connections a tenant subscription can provision.",
    ).nullish(),
  "maxLoadBalancersPerSubscription": z.number().int().describe(
    "Maximum number of load balancers a tenant subscription can provision.",
  ).nullish(),
  "maxNicsPerSubscription": z.number().int().describe(
    "Maximum number of NICs a tenant subscription can provision.",
  ).nullish(),
  "maxSecurityGroupsPerSubscription": z.number().int().describe(
    "Maximum number of security groups a tenant subscription can provision.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "State of migration such as None, Prepare, Commit, and Abort.",
  ).nullish(),
});

const Quota = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Region location of resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": QuotaProperties.describe("Network quota properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": QuotaPropertiesCreate.nullish(),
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
    "Name of the location-quota (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": QuotaPropertiesInput.describe("Network quota properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Network.Admin/locations/quotas. Registered at `@swamp/azure/network-admin/location-quota`. */
export const model = {
  type: "@swamp/azure/network-admin/location-quota",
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
        "Microsoft.Network.Admin/locations/quotas as last read from Azure",
      schema: Quota,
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
      description: "A location-quota found by list, named from its ARM ID",
      schema: Quota,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-quota, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a quota by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-quota is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a quota by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-quota resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
