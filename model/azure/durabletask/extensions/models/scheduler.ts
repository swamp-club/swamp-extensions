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

// Auto-generated extension model for @swamp/azure/durabletask/scheduler
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DurableTask/schedulers.
 *
 * A Durable Task Scheduler resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DurableTask/schedulers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}/restart",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DurableTask",
    "resourceType": "schedulers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "schedulerName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-11-01",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.publicNetworkAccess",
        "2026-02-01",
        null,
      ],
      [
        "identity",
        "2026-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SchedulerSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SchedulerPropertiesCreate: z.ZodType = z.object({
  "ipAllowlist": z.array(z.string()).nullish(),
  "sku": SchedulerSkuCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SchedulerSkuUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SchedulerPropertiesUpdateUpdate: z.ZodType = z.object({
  "ipAllowlist": z.array(z.string()).nullish(),
  "sku": SchedulerSkuUpdateUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const SchedulerSku = z.looseObject({
  "name": z.string().describe("The name of the SKU").nullish(),
  "capacity": z.number().int().describe(
    "The SKU capacity. This allows scale out/in for the resource and impacts zone redundancy",
  ).nullish(),
  "redundancyState": z.string().describe(
    "Indicates whether the current SKU configuration is zone redundant",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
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
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const SchedulerProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation").nullish(),
  "endpoint": z.string().describe("URL of the durable task scheduler")
    .nullish(),
  "ipAllowlist": z.array(z.string()).describe(
    "IP allow list for durable task scheduler. Values can be IPv4, IPv6 or CIDR",
  ).nullish(),
  "sku": SchedulerSku.describe("SKU of the durable task scheduler").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow or disallow public network access to durable task scheduler",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The private endpoints exposed by this resource",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Scheduler = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Scheduler").nullish(),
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
  "properties": SchedulerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SchedulerPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SchedulerPropertiesUpdateUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the scheduler (path parameter schedulerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "ipAllowlist": z.array(z.string()).describe(
      "IP allow list for durable task scheduler. Values can be IPv4, IPv6 or CIDR",
    ).nullish(),
    "sku": z.object({
      "name": z.string().describe(
        "The name of the SKU Known values: Dedicated, Consumption.",
      ).nullish(),
      "capacity": z.number().int().describe(
        "The SKU capacity. This allows scale out/in for the resource and impacts zone redundancy",
      ).nullish(),
    }).describe("SKU of the durable task scheduler").nullish(),
    "publicNetworkAccess": z.string().describe(
      "Allow or disallow public network access to durable task scheduler Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DurableTask/schedulers. Registered at `@swamp/azure/durabletask/scheduler`. */
export const model = {
  type: "@swamp/azure/durabletask/scheduler",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
      description: "Microsoft.DurableTask/schedulers as last read from Azure",
      schema: Scheduler,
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
      description: "A scheduler found by list, named from its ARM ID",
      schema: Scheduler,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scheduler, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Scheduler",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduler is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Scheduler",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Scheduler",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scheduler resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "restart": {
      description: "Restart a Scheduler",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
  },
};
