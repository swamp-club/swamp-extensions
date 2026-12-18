// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkMonitors.
 *
 * The NetworkMonitor resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkMonitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}/updateAdministrativeState",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkMonitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkMonitors/{networkMonitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkMonitorName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.bmpConfiguration.exportPolicyConfiguration",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StationConnectionPropertiesInput = z.object({
  "keepaliveIdleTime": z.number().int().describe(
    "Connection keepalive idle time in seconds",
  ).nullish(),
  "probeInterval": z.number().int().describe(
    "Probe interval in seconds, default value is 60",
  ).nullish(),
  "probeCount": z.number().int().describe("Probe count, default value is 10")
    .nullish(),
});

const BmpExportPolicyPropertiesInput = z.object({
  "exportPolicies": z.array(z.string()).describe(
    "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
});

const BmpConfigurationPropertiesInput = z.object({
  "stationConfigurationState": z.string().describe(
    "Enabling a station. Either True/False. Known values: Enabled, Disabled.",
  ).nullish(),
  "scopeResourceId": z.string().describe("Scope resource ARM Identifier.")
    .nullish(),
  "stationName": z.string().describe("Name of the station.").nullish(),
  "stationIp": z.string().describe("IP Address of the station.").nullish(),
  "stationPort": z.number().int().describe(
    "Port of the station. Default value is 5000.",
  ).nullish(),
  "stationConnectionMode": z.string().describe(
    "Station Connection Mode. Known values: Active, Passive.",
  ).nullish(),
  "stationConnectionProperties": StationConnectionPropertiesInput.describe(
    "Station Connection Properties.",
  ).nullish(),
  "stationNetwork": z.string().describe("Network of the station").nullish(),
  "monitoredNetworks": z.array(z.string()).describe(
    "The List of Network ID's that need to be monitored.",
  ).nullish(),
  "exportPolicy": z.string().describe(
    "Export Policy for the BMP Configuration. Known values: Pre-Policy, Post-Policy, All, LocalRib.",
  ).nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPropertiesInput.describe(
    "Export Policy configuration properties for the BMP.",
  ).nullish(),
  "monitoredAddressFamilies": z.array(z.string()).describe(
    "Monitored Address Families for the BMP Configuration.",
  ).nullish(),
});

const NetworkMonitorPropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "bmpConfiguration": BmpConfigurationPropertiesInput.describe(
    "BMP Configurations for the Network Fabric.",
  ).nullish(),
});

const StationConnectionPropertiesCreate: z.ZodType = z.object({
  "keepaliveIdleTime": z.number().int().nullish(),
  "probeInterval": z.number().int().nullish(),
  "probeCount": z.number().int().nullish(),
});

const BmpExportPolicyPropertiesCreate: z.ZodType = z.object({
  "exportPolicies": z.array(z.string()).nullish(),
});

const BmpConfigurationPropertiesCreate: z.ZodType = z.object({
  "stationConfigurationState": z.string().nullish(),
  "scopeResourceId": z.string().nullish(),
  "stationName": z.string().nullish(),
  "stationIp": z.string().nullish(),
  "stationPort": z.number().int().nullish(),
  "stationConnectionMode": z.string().nullish(),
  "stationConnectionProperties": StationConnectionPropertiesCreate.nullish(),
  "stationNetwork": z.string().nullish(),
  "monitoredNetworks": z.array(z.string()).nullish(),
  "exportPolicy": z.string().nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPropertiesCreate.nullish(),
  "monitoredAddressFamilies": z.array(z.string()).nullish(),
});

const NetworkMonitorPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "bmpConfiguration": BmpConfigurationPropertiesCreate.nullish(),
});

const StationConnectionPatchPropertiesUpdate: z.ZodType = z.object({
  "keepaliveIdleTime": z.number().int().nullish(),
  "probeInterval": z.number().int().nullish(),
  "probeCount": z.number().int().nullish(),
});

const BmpExportPolicyPatchPropertiesUpdate: z.ZodType = z.object({
  "exportPolicies": z.array(z.string()).nullish(),
});

const BmpConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "stationConfigurationState": z.string().nullish(),
  "scopeResourceId": z.string().nullish(),
  "stationName": z.string().nullish(),
  "stationIp": z.string().nullish(),
  "stationPort": z.number().int().nullish(),
  "stationConnectionMode": z.string().nullish(),
  "stationConnectionProperties": StationConnectionPatchPropertiesUpdate
    .nullish(),
  "stationNetwork": z.string().nullish(),
  "monitoredNetworks": z.array(z.string()).nullish(),
  "exportPolicy": z.string().nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPatchPropertiesUpdate.nullish(),
  "monitoredAddressFamilies": z.array(z.string()).nullish(),
});

const NetworkMonitorPatchPropertiesUpdate: z.ZodType = z.object({
  "bmpConfiguration": BmpConfigurationPatchPropertiesUpdate.nullish(),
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

const StationConnectionProperties = z.looseObject({
  "keepaliveIdleTime": z.number().int().describe(
    "Connection keepalive idle time in seconds",
  ).nullish(),
  "probeInterval": z.number().int().describe(
    "Probe interval in seconds, default value is 60",
  ).nullish(),
  "probeCount": z.number().int().describe("Probe count, default value is 10")
    .nullish(),
});

const BmpExportPolicyProperties = z.looseObject({
  "exportPolicies": z.array(z.string()).describe(
    "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
});

const BmpConfigurationProperties = z.looseObject({
  "stationConfigurationState": z.string().describe(
    "Enabling a station. Either True/False.",
  ).nullish(),
  "scopeResourceId": z.string().describe("Scope resource ARM Identifier.")
    .nullish(),
  "stationName": z.string().describe("Name of the station.").nullish(),
  "stationIp": z.string().describe("IP Address of the station.").nullish(),
  "stationPort": z.number().int().describe(
    "Port of the station. Default value is 5000.",
  ).nullish(),
  "stationConnectionMode": z.string().describe("Station Connection Mode.")
    .nullish(),
  "stationConnectionProperties": StationConnectionProperties.describe(
    "Station Connection Properties.",
  ).nullish(),
  "stationNetwork": z.string().describe("Network of the station").nullish(),
  "monitoredNetworks": z.array(z.string()).describe(
    "The List of Network ID's that need to be monitored.",
  ).nullish(),
  "exportPolicy": z.string().describe(
    "Export Policy for the BMP Configuration.",
  ).nullish(),
  "exportPolicyConfiguration": BmpExportPolicyProperties.describe(
    "Export Policy configuration properties for the BMP.",
  ).nullish(),
  "monitoredAddressFamilies": z.array(z.string()).describe(
    "Monitored Address Families for the BMP Configuration.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const NetworkMonitorProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "bmpConfiguration": BmpConfigurationProperties.describe(
    "BMP Configurations for the Network Fabric.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provides you the latest status of the NetworkMonitor resource",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
});

const NetworkMonitor = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Monitor.").nullish(),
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
  "properties": NetworkMonitorProperties.describe(
    "The NetworkMonitor properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkMonitorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkMonitorPatchPropertiesUpdate.nullish(),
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
    "Name of the network-monitor (path parameter networkMonitorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "bmpConfiguration": z.object({
      "stationConfigurationState": z.string().describe(
        "Enabling a station. Either True/False. Known values: Enabled, Disabled.",
      ).nullish(),
      "scopeResourceId": z.string().describe("Scope resource ARM Identifier.")
        .nullish(),
      "stationName": z.string().describe("Name of the station.").nullish(),
      "stationIp": z.string().describe("IP Address of the station.").nullish(),
      "stationPort": z.number().int().describe(
        "Port of the station. Default value is 5000.",
      ).nullish(),
      "stationConnectionMode": z.string().describe(
        "Station Connection Mode. Known values: Active, Passive.",
      ).nullish(),
      "stationConnectionProperties": z.object({
        "keepaliveIdleTime": z.number().int().describe(
          "Connection keepalive idle time in seconds",
        ).nullish(),
        "probeInterval": z.number().int().describe(
          "Probe interval in seconds, default value is 60",
        ).nullish(),
        "probeCount": z.number().int().describe(
          "Probe count, default value is 10",
        ).nullish(),
      }).describe("Station Connection Properties.").nullish(),
      "stationNetwork": z.string().describe("Network of the station").nullish(),
      "monitoredNetworks": z.array(z.string()).describe(
        "The List of Network ID's that need to be monitored.",
      ).nullish(),
      "exportPolicy": z.string().describe(
        "Export Policy for the BMP Configuration. Known values: Pre-Policy, Post-Policy, All, LocalRib.",
      ).nullish(),
      "exportPolicyConfiguration": z.object({
        "exportPolicies": z.array(z.string()).describe(
          "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
        ).nullish(),
      }).describe("Export Policy configuration properties for the BMP.")
        .nullish(),
      "monitoredAddressFamilies": z.array(z.string()).describe(
        "Monitored Address Families for the BMP Configuration.",
      ).nullish(),
    }).describe("BMP Configurations for the Network Fabric.").nullish(),
  }).describe("The NetworkMonitor properties.").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkMonitors. Registered at `@swamp/azure/managednetworkfabric/network-monitor`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-monitor",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/networkMonitors as last read from Azure",
      schema: NetworkMonitor,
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
      description: "A network-monitor found by list, named from its ARM ID",
      schema: NetworkMonitor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-monitor, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements NetworkMonitor GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the NetworkMonitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes layer 2 connectivity between compute nodes by managed by named NetworkMonitor name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "updateAdministrativeState": {
      description:
        "Enables isolation domain across the fabric or on specified racks.",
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
  },
};
