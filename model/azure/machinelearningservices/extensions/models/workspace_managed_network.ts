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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-managed-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/managedNetworks.
 *
 * ManagedNetworkSettingsPropertiesBasicResource is a preview-only resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks/{managedNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks/{managedNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks/{managedNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks/{managedNetworkName}/batchOutboundRules",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/managedNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/managedNetworks/{managedNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "managedNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.enableNetworkMonitor",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.isolationMode",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.outboundRules",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.status",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.status.sparkReady",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.status.status",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.firewallSku",
        "2025-12-01",
        null,
      ],
      [
        "properties.managedNetwork.managedNetworkKind",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OutboundRuleInput = z.looseObject({
  "category": z.string().describe(
    "Category of a managed network Outbound Rule of a machine learning workspace. Known values: Required, Recommended, UserDefined, Dependency.",
  ).nullish(),
  "status": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace. Known values: Inactive, Active, Provisioning, Deleting, Failed.",
  ).nullish(),
  "type": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace. Known values: FQDN, PrivateEndpoint, ServiceTag.",
  ),
});

const ManagedNetworkProvisionStatusInput = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().describe(
    "Status for the managed network of a machine learning workspace. Known values: Inactive, Active.",
  ).nullish(),
});

const ManagedNetworkSettingsExInput = z.object({
  "enableNetworkMonitor": z.boolean().describe(
    "A flag to indicate if monitoring needs to be enabled for the managed network.",
  ).nullish(),
  "isolationMode": z.string().describe(
    "Isolation mode for the managed network of a machine learning workspace. Known values: Disabled, AllowInternetOutbound, AllowOnlyApprovedOutbound.",
  ).nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleInput.nullable()).nullable()
    .describe("Dictionary of <OutboundRule>").nullish(),
  "status": ManagedNetworkProvisionStatusInput.describe(
    "Status of the Provisioning for the managed network of a machine learning workspace.",
  ).nullish(),
  "firewallSku": z.string().describe(
    "Firewall Sku used for FQDN Rules Known values: Standard, Basic.",
  ).nullish(),
  "managedNetworkKind": z.string().describe(
    "The Kind of the managed network. Users can switch from V1 to V2 for granular access controls, but cannot switch back to V1 once V2 is enabled. Known values: V1, V2.",
  ).nullish(),
});

const ManagedNetworkSettingsPropertiesInput = z.object({
  "managedNetwork": ManagedNetworkSettingsExInput.describe(
    "Managed Network settings for a machine learning workspace.",
  ).nullish(),
});

const FqdnOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("FQDN"),
  "destination": z.string().nullish(),
});

const PrivateEndpointDestinationCreate: z.ZodType = z.object({
  "serviceResourceId": z.string().nullish(),
  "sparkEnabled": z.boolean().nullish(),
  "sparkStatus": z.string().nullish(),
  "subresourceTarget": z.string().nullish(),
});

const PrivateEndpointOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("PrivateEndpoint"),
  "destination": PrivateEndpointDestinationCreate.nullish(),
  "fqdns": z.array(z.string()).nullish(),
});

const ServiceTagDestinationCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "portRanges": z.string().nullish(),
  "protocol": z.string().nullish(),
  "serviceTag": z.string().nullish(),
});

const ServiceTagOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("ServiceTag"),
  "destination": ServiceTagDestinationCreate.nullish(),
});

const OutboundRuleCreate: z.ZodType = z.union([
  FqdnOutboundRuleCreate,
  PrivateEndpointOutboundRuleCreate,
  ServiceTagOutboundRuleCreate,
  z.object({
    "category": z.string().nullish(),
    "status": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const ManagedNetworkProvisionStatusCreate: z.ZodType = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().nullish(),
});

const ManagedNetworkSettingsExCreate: z.ZodType = z.object({
  "enableNetworkMonitor": z.boolean().nullish(),
  "isolationMode": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleCreate.nullable())
    .nullable().nullish(),
  "status": ManagedNetworkProvisionStatusCreate.nullish(),
  "firewallSku": z.string().nullish(),
  "managedNetworkKind": z.string().nullish(),
});

const ManagedNetworkSettingsPropertiesCreate: z.ZodType = z.object({
  "managedNetwork": ManagedNetworkSettingsExCreate.nullish(),
});

const FqdnOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("FQDN"),
  "destination": z.string().nullish(),
});

const PrivateEndpointDestinationUpdate: z.ZodType = z.object({
  "serviceResourceId": z.string().nullish(),
  "sparkEnabled": z.boolean().nullish(),
  "sparkStatus": z.string().nullish(),
  "subresourceTarget": z.string().nullish(),
});

const PrivateEndpointOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("PrivateEndpoint"),
  "destination": PrivateEndpointDestinationUpdate.nullish(),
  "fqdns": z.array(z.string()).nullish(),
});

const ServiceTagDestinationUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "portRanges": z.string().nullish(),
  "protocol": z.string().nullish(),
  "serviceTag": z.string().nullish(),
});

const ServiceTagOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("ServiceTag"),
  "destination": ServiceTagDestinationUpdate.nullish(),
});

const OutboundRuleUpdate: z.ZodType = z.union([
  FqdnOutboundRuleUpdate,
  PrivateEndpointOutboundRuleUpdate,
  ServiceTagOutboundRuleUpdate,
  z.object({
    "category": z.string().nullish(),
    "status": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const ManagedNetworkProvisionStatusUpdate: z.ZodType = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().nullish(),
});

const ManagedNetworkSettingsExUpdate: z.ZodType = z.object({
  "enableNetworkMonitor": z.boolean().nullish(),
  "isolationMode": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleUpdate.nullable())
    .nullable().nullish(),
  "status": ManagedNetworkProvisionStatusUpdate.nullish(),
  "firewallSku": z.string().nullish(),
  "managedNetworkKind": z.string().nullish(),
});

const ManagedNetworkSettingsPropertiesUpdate: z.ZodType = z.object({
  "managedNetwork": ManagedNetworkSettingsExUpdate.nullish(),
});

const ManagedNetworkSettingsInput = z.object({
  "enableNetworkMonitor": z.boolean().describe(
    "A flag to indicate if monitoring needs to be enabled for the managed network.",
  ).nullish(),
  "isolationMode": z.string().describe(
    "Isolation mode for the managed network of a machine learning workspace. Known values: Disabled, AllowInternetOutbound, AllowOnlyApprovedOutbound.",
  ).nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleInput.nullable()).nullable()
    .describe("Dictionary of <OutboundRule>").nullish(),
  "status": ManagedNetworkProvisionStatusInput.describe(
    "Status of the Provisioning for the managed network of a machine learning workspace.",
  ).nullish(),
  "firewallSku": z.string().describe(
    "Firewall Sku used for FQDN Rules Known values: Standard, Basic.",
  ).nullish(),
  "managedNetworkKind": z.string().describe(
    "The Kind of the managed network. Users can switch from V1 to V2 for granular access controls, but cannot switch back to V1 once V2 is enabled. Known values: V1, V2.",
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

const OutboundRule = z.looseObject({
  "category": z.string().describe(
    "Category of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "status": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "type": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "errorInformation": z.string().describe(
    "Error information about an outbound rule of a machine learning workspace if RuleStatus is failed.",
  ).nullish(),
  "parentRuleNames": z.array(z.string()).nullish(),
});

const ManagedNetworkProvisionStatus = z.looseObject({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().describe(
    "Status for the managed network of a machine learning workspace.",
  ).nullish(),
});

const ManagedNetworkSettingsEx = z.looseObject({
  "enableNetworkMonitor": z.boolean().describe(
    "A flag to indicate if monitoring needs to be enabled for the managed network.",
  ).nullish(),
  "isolationMode": z.string().describe(
    "Isolation mode for the managed network of a machine learning workspace.",
  ).nullish(),
  "networkId": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRule.nullable()).nullable()
    .describe("Dictionary of <OutboundRule>").nullish(),
  "status": ManagedNetworkProvisionStatus.describe(
    "Status of the Provisioning for the managed network of a machine learning workspace.",
  ).nullish(),
  "firewallSku": z.string().describe("Firewall Sku used for FQDN Rules")
    .nullish(),
  "managedNetworkKind": z.string().describe(
    "The Kind of the managed network. Users can switch from V1 to V2 for granular access controls, but cannot switch back to V1 once V2 is enabled.",
  ).nullish(),
  "firewallPublicIpAddress": z.string().nullable().describe(
    "Public IP address assigned to the Azure Firewall.",
  ).nullish(),
  "changeableIsolationModes": z.array(z.string()).nullish(),
});

const ManagedNetworkSettingsProperties = z.looseObject({
  "managedNetwork": ManagedNetworkSettingsEx.describe(
    "Managed Network settings for a machine learning workspace.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment state of the managed network resource. The provisioningState is to indicate states for resource provisioning.",
  ).nullish(),
});

const ManagedNetworkSettingsPropertiesBasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the managedNetwork associated with the workspace. Only 'default' is supported.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedNetworkSettingsProperties.describe(
    "The properties of the managed network settings of a machine learning workspace.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedNetworkSettingsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ManagedNetworkSettingsPropertiesUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-managed-network (path parameter managedNetworkName).",
  ).optional(),
  "properties": ManagedNetworkSettingsPropertiesInput.describe(
    "The properties of the managed network settings of a machine learning workspace.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/managedNetworks. Registered at `@swamp/azure/machinelearningservices/workspace-managed-network`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-managed-network",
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
        "Microsoft.MachineLearningServices/workspaces/managedNetworks as last read from Azure",
      schema: ManagedNetworkSettingsPropertiesBasicResource,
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
        "A workspace-managed-network found by list, named from its ARM ID",
      schema: ManagedNetworkSettingsPropertiesBasicResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-managed-network, or converge it to the definition (PUT is idempotent).",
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
        "Get API for managed network settings of a machine learning workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-managed-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch API for managed network settings of a machine learning workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List workspace-managed-network resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "post": {
      description:
        "The POST API for updating the outbound rules of the managed network associated with the machine learning workspace.",
      arguments: z.object({
        "propertiesArg": ManagedNetworkSettingsInput.describe(
          "Managed Network settings for a machine learning workspace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
  },
};
