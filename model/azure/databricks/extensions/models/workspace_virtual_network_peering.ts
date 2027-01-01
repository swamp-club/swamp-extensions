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

// Auto-generated extension model for @swamp/azure/databricks/workspace-virtual-network-peering
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Databricks/workspaces/virtualNetworkPeerings.
 *
 * Peerings in a VirtualNetwork resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}/virtualNetworkPeerings/{peeringName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}/virtualNetworkPeerings/{peeringName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}/virtualNetworkPeerings/{peeringName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}/virtualNetworkPeerings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Databricks",
    "resourceType": "workspaces/virtualNetworkPeerings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}/virtualNetworkPeerings/{peeringName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "peeringName": "name",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetworkInput = z
  .object({
    "id": z.string().describe("The Id of the databricks virtual network.")
      .nullish(),
  });

const AddressSpaceInput = z.object({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
});

const VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetworkInput = z.object(
  {
    "id": z.string().describe("The Id of the remote virtual network.")
      .nullish(),
  },
);

const VirtualNetworkPeeringPropertiesFormatInput = z.object({
  "allowVirtualNetworkAccess": z.boolean().describe(
    "Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.",
  ).nullish(),
  "allowForwardedTraffic": z.boolean().describe(
    "Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.",
  ).nullish(),
  "allowGatewayTransit": z.boolean().describe(
    "If gateway links can be used in remote virtual networking to link to this virtual network.",
  ).nullish(),
  "useRemoteGateways": z.boolean().describe(
    "If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.",
  ).nullish(),
  "databricksVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetworkInput.describe(
      "The remote virtual network should be in the same region. See here to learn more (https://docs.microsoft.com/en-us/azure/databricks/administration-guide/cloud-configurations/azure/vnet-peering).",
    ).nullish(),
  "databricksAddressSpace": AddressSpaceInput.describe(
    "The reference to the databricks virtual network address space.",
  ).nullish(),
  "remoteVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetworkInput.describe(
      "The remote virtual network should be in the same region. See here to learn more (https://docs.microsoft.com/en-us/azure/databricks/administration-guide/cloud-configurations/azure/vnet-peering).",
    ),
  "remoteAddressSpace": AddressSpaceInput.describe(
    "The reference to the remote virtual network address space.",
  ).nullish(),
});

const VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetworkCreate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const AddressSpaceCreate: z.ZodType = z.object({
  "addressPrefixes": z.array(z.string()).nullish(),
});

const VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetworkCreate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const VirtualNetworkPeeringPropertiesFormatCreate: z.ZodType = z.object({
  "allowVirtualNetworkAccess": z.boolean().nullish(),
  "allowForwardedTraffic": z.boolean().nullish(),
  "allowGatewayTransit": z.boolean().nullish(),
  "useRemoteGateways": z.boolean().nullish(),
  "databricksVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetworkCreate
      .nullish(),
  "databricksAddressSpace": AddressSpaceCreate.nullish(),
  "remoteVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetworkCreate.nullish(),
  "remoteAddressSpace": AddressSpaceCreate.nullish(),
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

const VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetwork = z
  .looseObject({
    "id": z.string().describe("The Id of the databricks virtual network.")
      .nullish(),
  });

const AddressSpace = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
});

const VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetwork = z.looseObject(
  {
    "id": z.string().describe("The Id of the remote virtual network.")
      .nullish(),
  },
);

const VirtualNetworkPeeringPropertiesFormat = z.looseObject({
  "allowVirtualNetworkAccess": z.boolean().describe(
    "Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.",
  ).nullish(),
  "allowForwardedTraffic": z.boolean().describe(
    "Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.",
  ).nullish(),
  "allowGatewayTransit": z.boolean().describe(
    "If gateway links can be used in remote virtual networking to link to this virtual network.",
  ).nullish(),
  "useRemoteGateways": z.boolean().describe(
    "If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.",
  ).nullish(),
  "databricksVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatDatabricksVirtualNetwork.describe(
      "The remote virtual network should be in the same region. See here to learn more (https://docs.microsoft.com/en-us/azure/databricks/administration-guide/cloud-configurations/azure/vnet-peering).",
    ).nullish(),
  "databricksAddressSpace": AddressSpace.describe(
    "The reference to the databricks virtual network address space.",
  ).nullish(),
  "remoteVirtualNetwork":
    VirtualNetworkPeeringPropertiesFormatRemoteVirtualNetwork.describe(
      "The remote virtual network should be in the same region. See here to learn more (https://docs.microsoft.com/en-us/azure/databricks/administration-guide/cloud-configurations/azure/vnet-peering).",
    ).nullish(),
  "remoteAddressSpace": AddressSpace.describe(
    "The reference to the remote virtual network address space.",
  ).nullish(),
  "peeringState": z.string().describe(
    "The status of the virtual network peering.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network peering resource.",
  ).nullish(),
});

const VirtualNetworkPeering = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the workspace vNet peering.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualNetworkPeeringPropertiesFormat.describe(
    "List of properties for vNet Peering",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualNetworkPeeringPropertiesFormatCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-virtual-network-peering (path parameter peeringName).",
  ).optional(),
  "properties": VirtualNetworkPeeringPropertiesFormatInput.describe(
    "List of properties for vNet Peering",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Databricks/workspaces/virtualNetworkPeerings. Registered at `@swamp/azure/databricks/workspace-virtual-network-peering`. */
export const model = {
  type: "@swamp/azure/databricks/workspace-virtual-network-peering",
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
        "Microsoft.Databricks/workspaces/virtualNetworkPeerings as last read from Azure",
      schema: VirtualNetworkPeering,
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
        "A workspace-virtual-network-peering found by list, named from its ARM ID",
      schema: VirtualNetworkPeering,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-virtual-network-peering, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the workspace vNet Peering.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-virtual-network-peering is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the workspace vNetPeering.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-virtual-network-peering resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
