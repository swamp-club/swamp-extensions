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

// Auto-generated extension model for @swamp/azure/sqlvirtualmachine/sql-virtual-machine-group-availability-group-listener
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/availabilityGroupListeners.
 *
 * A SQL Server availability group listener.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/availabilityGroupListeners/{availabilityGroupListenerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/availabilityGroupListeners/{availabilityGroupListenerName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/availabilityGroupListeners/{availabilityGroupListenerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/availabilityGroupListeners",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SqlVirtualMachine",
    "resourceType": "sqlVirtualMachineGroups/availabilityGroupListeners",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/availabilityGroupListeners/{availabilityGroupListenerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlVirtualMachineGroupName": "sqlVirtualMachineGroupName",
      "availabilityGroupListenerName": "name",
    },
    "knownApiVersions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01",
        null,
      ],
      [
        "properties",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupName",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].privateIpAddress",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].privateIpAddress.ipAddress",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].privateIpAddress.subnetResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].publicIpAddressResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].loadBalancerResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].probePort",
        "2022-02-01",
        null,
      ],
      [
        "properties.loadBalancerConfigurations[].sqlVirtualMachineInstances",
        "2022-02-01",
        null,
      ],
      [
        "properties.multiSubnetIpConfigurations",
        "2022-02-01",
        null,
      ],
      [
        "properties.multiSubnetIpConfigurations[].privateIpAddress",
        "2022-02-01",
        null,
      ],
      [
        "properties.multiSubnetIpConfigurations[].privateIpAddress.ipAddress",
        "2022-02-01",
        null,
      ],
      [
        "properties.multiSubnetIpConfigurations[].privateIpAddress.subnetResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.multiSubnetIpConfigurations[].sqlVirtualMachineInstance",
        "2022-02-01",
        null,
      ],
      [
        "properties.createDefaultAvailabilityGroupIfNotExist",
        "2022-02-01",
        null,
      ],
      [
        "properties.port",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas[].sqlVirtualMachineInstanceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas[].role",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas[].commit",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas[].failover",
        "2022-02-01",
        null,
      ],
      [
        "properties.availabilityGroupConfiguration.replicas[].readableSecondary",
        "2022-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateIPAddressInput = z.object({
  "ipAddress": z.string().describe(
    "Private IP address bound to the availability group listener.",
  ).nullish(),
  "subnetResourceId": z.string().describe("Subnet used to include private IP.")
    .nullish(),
});

const LoadBalancerConfigurationInput = z.object({
  "privateIpAddress": PrivateIPAddressInput.describe("Private IP address.")
    .nullish(),
  "publicIpAddressResourceId": z.string().describe(
    "Resource id of the public IP.",
  ).nullish(),
  "loadBalancerResourceId": z.string().describe(
    "Resource id of the load balancer.",
  ).nullish(),
  "probePort": z.number().int().describe("Probe port.").nullish(),
  "sqlVirtualMachineInstances": z.array(z.string()).describe(
    "List of the SQL virtual machine instance resource id's that are enrolled into the availability group listener.",
  ).nullish(),
});

const MultiSubnetIpConfigurationInput = z.object({
  "privateIpAddress": PrivateIPAddressInput.describe("Private IP address."),
  "sqlVirtualMachineInstance": z.string().describe(
    "SQL virtual machine instance resource id that are enrolled into the availability group listener.",
  ),
});

const AgReplicaInput = z.object({
  "sqlVirtualMachineInstanceId": z.string().describe(
    "Sql VirtualMachine Instance Id.",
  ).nullish(),
  "role": z.string().describe(
    "Replica Role in availability group. Known values: Primary, Secondary.",
  ).nullish(),
  "commit": z.string().describe(
    "Replica commit mode in availability group. Known values: Synchronous_Commit, Asynchronous_Commit.",
  ).nullish(),
  "failover": z.string().describe(
    "Replica failover mode in availability group. Known values: Automatic, Manual.",
  ).nullish(),
  "readableSecondary": z.string().describe(
    "Replica readable secondary mode in availability group. Known values: No, All, Read_Only.",
  ).nullish(),
});

const AgConfigurationInput = z.object({
  "replicas": z.array(AgReplicaInput).describe("Replica configurations.")
    .nullish(),
});

const AvailabilityGroupListenerPropertiesInput = z.object({
  "availabilityGroupName": z.string().describe(
    "Name of the availability group.",
  ).nullish(),
  "loadBalancerConfigurations": z.array(LoadBalancerConfigurationInput)
    .describe(
      "List of load balancer configurations for an availability group listener.",
    ).nullish(),
  "multiSubnetIpConfigurations": z.array(MultiSubnetIpConfigurationInput)
    .describe("List of multi subnet IP configurations for an AG listener.")
    .nullish(),
  "createDefaultAvailabilityGroupIfNotExist": z.boolean().describe(
    "Create a default availability group if it does not exist.",
  ).nullish(),
  "port": z.number().int().describe("Listener port.").nullish(),
  "availabilityGroupConfiguration": AgConfigurationInput.describe(
    "Availability Group configuration.",
  ).nullish(),
});

const PrivateIPAddressCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "subnetResourceId": z.string().nullish(),
});

const LoadBalancerConfigurationCreate: z.ZodType = z.object({
  "privateIpAddress": PrivateIPAddressCreate.nullish(),
  "publicIpAddressResourceId": z.string().nullish(),
  "loadBalancerResourceId": z.string().nullish(),
  "probePort": z.number().int().nullish(),
  "sqlVirtualMachineInstances": z.array(z.string()).nullish(),
});

const MultiSubnetIpConfigurationCreate: z.ZodType = z.object({
  "privateIpAddress": PrivateIPAddressCreate.nullish(),
  "sqlVirtualMachineInstance": z.string().nullish(),
});

const AgReplicaCreate: z.ZodType = z.object({
  "sqlVirtualMachineInstanceId": z.string().nullish(),
  "role": z.string().nullish(),
  "commit": z.string().nullish(),
  "failover": z.string().nullish(),
  "readableSecondary": z.string().nullish(),
});

const AgConfigurationCreate: z.ZodType = z.object({
  "replicas": z.array(AgReplicaCreate).nullish(),
});

const AvailabilityGroupListenerPropertiesCreate: z.ZodType = z.object({
  "availabilityGroupName": z.string().nullish(),
  "loadBalancerConfigurations": z.array(LoadBalancerConfigurationCreate)
    .nullish(),
  "multiSubnetIpConfigurations": z.array(MultiSubnetIpConfigurationCreate)
    .nullish(),
  "createDefaultAvailabilityGroupIfNotExist": z.boolean().nullish(),
  "port": z.number().int().nullish(),
  "availabilityGroupConfiguration": AgConfigurationCreate.nullish(),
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

const PrivateIPAddress = z.looseObject({
  "ipAddress": z.string().describe(
    "Private IP address bound to the availability group listener.",
  ).nullish(),
  "subnetResourceId": z.string().describe("Subnet used to include private IP.")
    .nullish(),
});

const LoadBalancerConfiguration = z.looseObject({
  "privateIpAddress": PrivateIPAddress.describe("Private IP address.")
    .nullish(),
  "publicIpAddressResourceId": z.string().describe(
    "Resource id of the public IP.",
  ).nullish(),
  "loadBalancerResourceId": z.string().describe(
    "Resource id of the load balancer.",
  ).nullish(),
  "probePort": z.number().int().describe("Probe port.").nullish(),
  "sqlVirtualMachineInstances": z.array(z.string()).describe(
    "List of the SQL virtual machine instance resource id's that are enrolled into the availability group listener.",
  ).nullish(),
});

const MultiSubnetIpConfiguration = z.looseObject({
  "privateIpAddress": PrivateIPAddress.describe("Private IP address.")
    .nullish(),
  "sqlVirtualMachineInstance": z.string().describe(
    "SQL virtual machine instance resource id that are enrolled into the availability group listener.",
  ).nullish(),
});

const AgReplica = z.looseObject({
  "sqlVirtualMachineInstanceId": z.string().describe(
    "Sql VirtualMachine Instance Id.",
  ).nullish(),
  "role": z.string().describe("Replica Role in availability group.").nullish(),
  "commit": z.string().describe("Replica commit mode in availability group.")
    .nullish(),
  "failover": z.string().describe(
    "Replica failover mode in availability group.",
  ).nullish(),
  "readableSecondary": z.string().describe(
    "Replica readable secondary mode in availability group.",
  ).nullish(),
});

const AgConfiguration = z.looseObject({
  "replicas": z.array(AgReplica).describe("Replica configurations.").nullish(),
});

const AvailabilityGroupListenerProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state to track the async operation status.",
  ).nullish(),
  "availabilityGroupName": z.string().describe(
    "Name of the availability group.",
  ).nullish(),
  "loadBalancerConfigurations": z.array(LoadBalancerConfiguration).describe(
    "List of load balancer configurations for an availability group listener.",
  ).nullish(),
  "multiSubnetIpConfigurations": z.array(MultiSubnetIpConfiguration).describe(
    "List of multi subnet IP configurations for an AG listener.",
  ).nullish(),
  "createDefaultAvailabilityGroupIfNotExist": z.boolean().describe(
    "Create a default availability group if it does not exist.",
  ).nullish(),
  "port": z.number().int().describe("Listener port.").nullish(),
  "availabilityGroupConfiguration": AgConfiguration.describe(
    "Availability Group configuration.",
  ).nullish(),
});

const AvailabilityGroupListener = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the availability group listener.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AvailabilityGroupListenerProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AvailabilityGroupListenerPropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "sqlVirtualMachineGroupName": z.string().describe(
    "Path parameter sqlVirtualMachineGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sql-virtual-machine-group-availability-group-listener (path parameter availabilityGroupListenerName).",
  ).optional(),
  "properties": AvailabilityGroupListenerPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/availabilityGroupListeners. Registered at `@swamp/azure/sqlvirtualmachine/sql-virtual-machine-group-availability-group-listener`. */
export const model = {
  type:
    "@swamp/azure/sqlvirtualmachine/sql-virtual-machine-group-availability-group-listener",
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
        "Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/availabilityGroupListeners as last read from Azure",
      schema: AvailabilityGroupListener,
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
        "A sql-virtual-machine-group-availability-group-listener found by list, named from its ARM ID",
      schema: AvailabilityGroupListener,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-virtual-machine-group-availability-group-listener, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an availability group listener.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-virtual-machine-group-availability-group-listener is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an availability group listener.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-virtual-machine-group-availability-group-listener resources; each is stored as an item named from its ARM ID. Operations: listByGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByGroup"]).default("listByGroup")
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
