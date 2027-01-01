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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-feature-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines.
 *
 * Returns the specified machine.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines",
    "lro": false,
    "query": [
      {
        "arg": "live",
        "wire": "live",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "listConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/connections",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "getLiveness": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/liveness",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "listMachineGroupMembership": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/machineGroups",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/features/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2015-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Timezone = z.looseObject({
  "fullName": z.string().describe("Timezone full name.").nullish(),
});

const AgentConfiguration = z.looseObject({
  "agentId": z.string().describe("Health Service Agent unique identifier.")
    .nullish(),
  "dependencyAgentId": z.string().describe(
    "Dependency Agent unique identifier.",
  ).nullish(),
  "dependencyAgentVersion": z.string().describe(
    "Dependency Agent version number.",
  ).nullish(),
  "dependencyAgentRevision": z.string().describe(
    "Dependency Agent revision number.",
  ).nullish(),
  "rebootStatus": z.string().describe(
    "Specifies whether the machine has been rebooted since the Dependency Agent installation.",
  ).nullish(),
  "clockGranularity": z.number().int().describe(
    "Machine clock granularity in milliseconds.",
  ).nullish(),
});

const MachineResourcesConfiguration = z.looseObject({
  "physicalMemory": z.number().int().describe(
    "Physical memory in megabytes (MB).",
  ).nullish(),
  "cpus": z.number().int().describe("Number of CPUs.").nullish(),
  "cpuSpeed": z.number().int().describe("CPU speed in megahertz (Mhz).")
    .nullish(),
  "cpuSpeedAccuracy": z.string().describe(
    "Describes the accuracy of the cpuSpeed field.",
  ).nullish(),
});

const Ipv4NetworkInterface = z.looseObject({
  "ipAddress": z.string().describe("IPv4 address.").nullish(),
  "subnetMask": z.string().describe("IPv4 subnet mask.").nullish(),
});

const Ipv6NetworkInterface = z.looseObject({
  "ipAddress": z.string().describe("IPv6 address.").nullish(),
});

const NetworkConfiguration = z.looseObject({
  "ipv4Interfaces": z.array(Ipv4NetworkInterface).describe("IPv4 interfaces.")
    .nullish(),
  "ipv6Interfaces": z.array(Ipv6NetworkInterface).describe("IPv6 interfaces.")
    .nullish(),
  "defaultIpv4Gateways": z.array(z.string()).describe("Default IPv4 gateways.")
    .nullish(),
  "macAddresses": z.array(z.string()).describe(
    "MAC addresses of all active network interfaces.",
  ).nullish(),
  "dnsNames": z.array(z.string()).describe(
    "DNS names associated with the machine.",
  ).nullish(),
});

const OperatingSystemConfiguration = z.looseObject({
  "family": z.string().describe("Windows, Linux, etc.").nullish(),
  "fullName": z.string().describe("Operating system full name.").nullish(),
  "bitness": z.string().describe("Operating system bitness (32-bit or 64-bit).")
    .nullish(),
});

const VirtualMachineConfiguration = z.looseObject({
  "virtualMachineType": z.string().describe(
    "Specifies the virtualization technology used by the machine (hyperv, vmware, etc.)",
  ).nullish(),
  "nativeMachineId": z.string().describe(
    "The unique identifier of the virtual machine as reported by the underlying virtualization system.",
  ).nullish(),
  "virtualMachineName": z.string().describe("The Name of the virtual machine.")
    .nullish(),
  "nativeHostMachineId": z.string().describe(
    "The unique identifier of the host of this virtual machine as reported by the underlying virtualization system.",
  ).nullish(),
});

const HypervisorConfiguration = z.looseObject({
  "hypervisorType": z.string().describe(
    "Specifies the virtualization technology used by the hypervisor (hyperv, vmware, etc.)",
  ).nullish(),
  "nativeHostMachineId": z.string().describe(
    "The unique identifier of the hypervisor machine as reported by the underlying virtualization system.",
  ).nullish(),
});

const HostingConfiguration = z.looseObject({
  "provider": z.string().describe("The hosting provider of the VM.").nullish(),
  "kind": z.string().describe(
    "Additional hosting configuration type qualifier.",
  ).nullish(),
});

const Machine = z.looseObject({
  "id": z.string().describe("Resource identifier.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "etag": z.string().describe("Resource ETAG.").nullish(),
  "kind": z.string().describe("Additional resource type qualifier.").nullish(),
  "properties": z.looseObject({
    "timestamp": z.string().describe(
      "UTC date and time when this resource was updated in the system.",
    ).nullish(),
    "monitoringState": z.string().describe(
      "Specifies whether the machine is actively monitored or discovered.",
    ).nullish(),
    "virtualizationState": z.string().describe(
      "Specifies whether the machine is virtualized.",
    ).nullish(),
    "displayName": z.string().describe("Name to use for display purposes")
      .nullish(),
    "computerName": z.string().describe("Name of the machine, e.g., server")
      .nullish(),
    "fullyQualifiedDomainName": z.string().describe(
      "Fully-qualified name of the machine, e.g., server.company.com",
    ).nullish(),
    "bootTime": z.string().describe(
      "UTC date and time when the machine last booted",
    ).nullish(),
    "timezone": Timezone.describe("Timezone of the machine.").nullish(),
    "agent": AgentConfiguration.describe("Dependency Agent configuration.")
      .nullish(),
    "resources": MachineResourcesConfiguration.describe(
      "Machine resources (memory, cpu, etc.).",
    ).nullish(),
    "networking": NetworkConfiguration.describe(
      "Network configuration (ips, gateways, dns, etc.)",
    ).nullish(),
    "operatingSystem": OperatingSystemConfiguration.describe(
      "Operating system information.",
    ).nullish(),
    "virtualMachine": VirtualMachineConfiguration.describe(
      "Virtualization-related configuration. Present only when `virtualizationState` is `virtual`.",
    ).nullish(),
    "hypervisor": HypervisorConfiguration.describe(
      "Hypervisor-related configuration. Present only when 'virtualizationState' is `hypervisor`.",
    ).nullish(),
    "hosting": HostingConfiguration.describe(
      "Hosting-related configuration. Present if hosting information is discovered for the VM.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-feature-machine (path parameter machineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines. Registered at `@swamp/azure/operationalinsights/workspace-feature-machine`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-feature-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name",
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
        "Microsoft.OperationalInsights/workspaces/features/machines as last read from Azure",
      schema: Machine,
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
        "A workspace-feature-machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the specified machine.",
      arguments: z.object({
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate the machine resource. When not specified, the service uses DateTime.UtcNow.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-feature-machine is gone.",
      arguments: z.object({
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate the machine resource. When not specified, the service uses DateTime.UtcNow.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-feature-machine resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
          .describe("Which list operation to call"),
        "live": z.boolean().describe(
          "Specifies whether to return live resources (true) or inventory resources (false). Defaults to **true**. When retrieving live resources, the start time (`startTime`) and end time (`endTime`) of the desired interval should be included. When retrieving inventory resources, an optional timestamp (`timestamp`) parameter can be specified to return the version of each resource closest (not-after) that timestamp.",
        ).optional(),
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate each machine resource. Only applies when `live=false`. When not specified, the service uses DateTime.UtcNow.",
        ).optional(),
        "$top": z.number().int().describe(
          "Page size to use. When not specified, the default page size is 100 records.",
        ).optional(),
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
    "listConnections": {
      description:
        "Returns a collection of connections terminating or originating at the specified machine",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnections"],
          "listConnections",
          args,
          false,
        ),
    },
    "getLiveness": {
      description:
        "Obtains the liveness status of the machine during the specified time interval.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLiveness"],
          "getLiveness",
          args,
          false,
        ),
    },
    "listMachineGroupMembership": {
      description:
        "Returns a collection of machine groups this machine belongs to during the specified time interval.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMachineGroupMembership"],
          "listMachineGroupMembership",
          args,
          false,
        ),
    },
  },
};
