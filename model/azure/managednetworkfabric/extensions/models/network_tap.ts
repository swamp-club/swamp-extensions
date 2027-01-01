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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-tap
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkTaps.
 *
 * The Network Tap resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkTaps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "resyncDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}/resync",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "resync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}/resync",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkTaps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTaps/{networkTapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkTapName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "identity",
        "2025-07-15",
        null,
      ],
      [
        "identity.type",
        "2025-07-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IsolationDomainPropertiesInput = z.object({
  "encapsulation": z.string().describe(
    "Type of encapsulation. Known values: None, GRE.",
  ).nullish(),
  "neighborGroupIds": z.array(z.string()).describe(
    "List of Neighbor Group IDs.",
  ).nullish(),
});

const DestinationPropertiesInput = z.object({
  "name": z.string().describe("Destination name."),
  "destinationType": z.string().describe(
    "Type of destination. Input can be IsolationDomain or Direct. Known values: IsolationDomain, Direct.",
  ),
  "destinationId": z.string().describe(
    "The destination Id. ARM Resource ID of either NNI or Internal Networks.",
  ),
  "isolationDomainProperties": IsolationDomainPropertiesInput.describe(
    "Isolation Domain Properties.",
  ).nullish(),
  "destinationTapRuleId": z.string().describe(
    "ARM Resource ID of destination Tap Rule that contains match configurations.",
  ).nullish(),
});

const IsolationDomainPatchPropertiesInput = z.object({
  "encapsulation": z.string().describe(
    "Type of encapsulation. Known values: None, GRE.",
  ).nullish(),
  "neighborGroupIds": z.array(z.string()).describe(
    "List of Neighbor Group IDs.",
  ).nullish(),
});

const DestinationPatchPropertiesInput = z.object({
  "name": z.string().describe("Destination name.").nullish(),
  "destinationType": z.string().describe(
    "Type of destination. Input can be IsolationDomain or Direct. Known values: IsolationDomain, Direct.",
  ).nullish(),
  "destinationId": z.string().describe(
    "The destination Id. ARM Resource ID of either NNI or Internal Networks.",
  ).nullish(),
  "isolationDomainProperties": IsolationDomainPatchPropertiesInput.describe(
    "Isolation Domain Properties.",
  ).nullish(),
  "destinationTapRuleId": z.string().describe(
    "ARM Resource ID of destination Tap Rule that contains match configurations.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IsolationDomainPropertiesCreate: z.ZodType = z.object({
  "encapsulation": z.string().nullish(),
  "neighborGroupIds": z.array(z.string()).nullish(),
});

const DestinationPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "destinationType": z.string().nullish(),
  "destinationId": z.string().nullish(),
  "isolationDomainProperties": IsolationDomainPropertiesCreate.nullish(),
  "destinationTapRuleId": z.string().nullish(),
});

const NetworkTapPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "networkPacketBrokerId": z.string().nullish(),
  "destinations": z.array(DestinationPropertiesCreate).nullish(),
  "pollingType": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const IsolationDomainPatchPropertiesUpdate: z.ZodType = z.object({
  "encapsulation": z.string().nullish(),
  "neighborGroupIds": z.array(z.string()).nullish(),
});

const DestinationPatchPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "destinationType": z.string().nullish(),
  "destinationId": z.string().nullish(),
  "isolationDomainProperties": IsolationDomainPatchPropertiesUpdate.nullish(),
  "destinationTapRuleId": z.string().nullish(),
});

const NetworkTapPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "pollingType": z.string().nullish(),
  "destinations": z.array(DestinationPatchPropertiesUpdate).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityPatchUpdate: z.ZodType = z.object({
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

const IsolationDomainProperties = z.looseObject({
  "encapsulation": z.string().describe("Type of encapsulation.").nullish(),
  "neighborGroupIds": z.array(z.string()).describe(
    "List of Neighbor Group IDs.",
  ).nullish(),
});

const DestinationProperties = z.looseObject({
  "name": z.string().describe("Destination name.").nullish(),
  "destinationType": z.string().describe(
    "Type of destination. Input can be IsolationDomain or Direct.",
  ).nullish(),
  "destinationId": z.string().describe(
    "The destination Id. ARM Resource ID of either NNI or Internal Networks.",
  ).nullish(),
  "isolationDomainProperties": IsolationDomainProperties.describe(
    "Isolation Domain Properties.",
  ).nullish(),
  "destinationTapRuleId": z.string().describe(
    "ARM Resource ID of destination Tap Rule that contains match configurations.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const NetworkTapProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "networkPacketBrokerId": z.string().describe(
    "ARM resource ID of the Network Packet Broker.",
  ).nullish(),
  "sourceTapRuleId": z.string().describe(
    "Source Tap Rule Id. ARM Resource ID of the Network Tap Rule.",
  ).nullish(),
  "networkFabricIds": z.array(z.string()).describe(
    "Associated Network Fabric Resource IDs",
  ).nullish(),
  "destinations": z.array(DestinationProperties).describe(
    "List of destinations to send the filter traffic.",
  ).nullish(),
  "pollingType": z.string().describe("Polling type.").nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "configurationState": z.string().describe(
    "Gets the configurations state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provides you the latest status of the NFC service, whether it is Accepted, updating, Succeeded or Failed. During this process, the states keep changing based on the status of Network Tap provisioning.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource. Example -Enabled/Disabled",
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

const NetworkTap = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Tap.").nullish(),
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
  "properties": NetworkTapProperties.describe("The NetworkTap Properties")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkTapPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkTapPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityPatchUpdate.nullish(),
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
    "Name of the network-tap (path parameter networkTapName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "networkPacketBrokerId": z.string().describe(
      "ARM resource ID of the Network Packet Broker. Set at create; cannot change.",
    ).nullish(),
    "destinations": z.union([
      z.array(DestinationPropertiesInput),
      z.array(DestinationPatchPropertiesInput),
    ]).describe("List of destinations to send the filter traffic.").nullish(),
    "pollingType": z.string().describe(
      "Polling type. Known values: Pull, Push.",
    ).nullish(),
  }).describe("The NetworkTap Properties").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkTaps. Registered at `@swamp/azure/managednetworkfabric/network-tap`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-tap",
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
      description:
        "Microsoft.ManagedNetworkFabric/networkTaps as last read from Azure",
      schema: NetworkTap,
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
      description: "A network-tap found by list, named from its ARM ID",
      schema: NetworkTap,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-tap, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves details of this Network Tap.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-tap is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the Network Tap resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes Network Tap.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-tap resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "updateAdministrativeStateDeprecated": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeStateDeprecated"],
          "updateAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateAdministrativeState": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeState"],
          "updateAdministrativeState",
          args,
          true,
        ),
    },
    "resyncDeprecated": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncDeprecated"],
          "resyncDeprecated",
          args,
          true,
        ),
    },
    "resync": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resync"], "resync", args, true),
    },
  },
};
