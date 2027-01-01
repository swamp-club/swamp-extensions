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

// Auto-generated extension model for @swamp/azure/web/managed-hosting-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/managedHostingEnvironments.
 *
 * Get properties of a managed hosting environment.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "list:getManagedHostingEnvironments": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "list:getAllManagedHostingEnvironments": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/managedHostingEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "getManagedHostingEnvironmentServerFarms": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}/serverfarms",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "getManagedHostingEnvironmentSites": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}/sites",
    "lro": false,
    "query": [
      {
        "arg": "propertiesToInclude",
        "wire": "propertiesToInclude",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "getManagedHostingEnvironmentWebHostingPlans": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}/webhostingplans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "getManagedHostingEnvironmentVips": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}/capacities/virtualip",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "managedHostingEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/managedHostingEnvironments/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VirtualNetworkProfileInput = z.object({
  "id": z.string().describe("Resource id of the virtual network").nullish(),
  "name": z.string().describe("Name of the virtual network (read-only)")
    .nullish(),
  "type": z.string().describe(
    "Resource type of the virtual network (read-only)",
  ).nullish(),
  "subnet": z.string().describe("Subnet within the virtual network").nullish(),
});

const SkuDescriptionInput = z.object({
  "name": z.string().describe("Name of the resource sku").nullish(),
  "tier": z.string().describe("Service Tier of the resource sku").nullish(),
  "size": z.string().describe("Size specifier of the resource sku").nullish(),
  "family": z.string().describe("Family code of the resource sku").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource",
  ).nullish(),
});

const WorkerPoolInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location"),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "workerSizeId": z.number().int().describe(
      "Worker size id for referencing this worker pool",
    ).nullish(),
    "computeMode": z.enum(["Shared", "Dedicated", "Dynamic"]).describe(
      "Shared or dedicated web app hosting",
    ).nullish(),
    "workerSize": z.string().describe("VM size of the worker pool instances")
      .nullish(),
    "workerCount": z.number().int().describe(
      "Number of instances in the worker pool",
    ).nullish(),
    "instanceNames": z.array(z.string()).describe(
      "Names of all instances in the worker pool (read only)",
    ).nullish(),
  }).nullish(),
  "sku": SkuDescriptionInput.describe("Describes a sku for a scalable resource")
    .nullish(),
});

const VirtualIPMappingInput = z.object({
  "virtualIP": z.string().describe("Virtual IP address").nullish(),
  "internalHttpPort": z.number().int().describe("Internal HTTP port").nullish(),
  "internalHttpsPort": z.number().int().describe("Internal HTTPS port")
    .nullish(),
  "inUse": z.boolean().describe("Is VIP mapping in use").nullish(),
});

const StampCapacityInput = z.object({
  "name": z.string().describe("Name of the stamp").nullish(),
  "availableCapacity": z.number().int().describe(
    "Available capacity (# of machines, bytes of storage etc...)",
  ).nullish(),
  "totalCapacity": z.number().int().describe(
    "Total capacity (# of machines, bytes of storage etc...)",
  ).nullish(),
  "unit": z.string().describe("Name of the unit").nullish(),
  "computeMode": z.enum(["Shared", "Dedicated", "Dynamic"]).describe(
    "Shared/Dedicated workers",
  ).nullish(),
  "workerSize": z.enum(["Default", "Small", "Medium", "Large"]).describe(
    "Size of the machines",
  ).nullish(),
  "workerSizeId": z.number().int().describe(
    "Size Id of machines: \r\n            0 - Small\r\n            1 - Medium\r\n            2 - Large",
  ).nullish(),
  "excludeFromCapacityAllocation": z.boolean().describe(
    "If true it includes basic sites\r\n            Basic sites are not used for capacity allocation.",
  ).nullish(),
  "isApplicableForAllComputeModes": z.boolean().describe(
    "Is capacity applicable for all sites?",
  ).nullish(),
  "siteMode": z.string().describe("Shared or Dedicated").nullish(),
});

const NetworkAccessControlEntryInput = z.object({
  "action": z.enum(["Permit", "Deny"]).nullish(),
  "description": z.string().nullish(),
  "order": z.number().int().nullish(),
  "remoteSubnet": z.string().nullish(),
});

const NameValuePairInput = z.object({
  "name": z.string().describe("Pair name").nullish(),
  "value": z.string().describe("Pair value").nullish(),
});

const VirtualNetworkProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "subnet": z.string().nullish(),
});

const SkuDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const WorkerPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "workerSizeId": z.number().int().nullish(),
    "computeMode": z.string().nullish(),
    "workerSize": z.string().nullish(),
    "workerCount": z.number().int().nullish(),
    "instanceNames": z.array(z.string()).nullish(),
  }).nullish(),
  "sku": SkuDescriptionCreate.nullish(),
});

const VirtualIPMappingCreate: z.ZodType = z.object({
  "virtualIP": z.string().nullish(),
  "internalHttpPort": z.number().int().nullish(),
  "internalHttpsPort": z.number().int().nullish(),
  "inUse": z.boolean().nullish(),
});

const StampCapacityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "availableCapacity": z.number().int().nullish(),
  "totalCapacity": z.number().int().nullish(),
  "unit": z.string().nullish(),
  "computeMode": z.string().nullish(),
  "workerSize": z.string().nullish(),
  "workerSizeId": z.number().int().nullish(),
  "excludeFromCapacityAllocation": z.boolean().nullish(),
  "isApplicableForAllComputeModes": z.boolean().nullish(),
  "siteMode": z.string().nullish(),
});

const NetworkAccessControlEntryCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "description": z.string().nullish(),
  "order": z.number().int().nullish(),
  "remoteSubnet": z.string().nullish(),
});

const NameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const VirtualNetworkProfile = z.looseObject({
  "id": z.string().describe("Resource id of the virtual network").nullish(),
  "name": z.string().describe("Name of the virtual network (read-only)")
    .nullish(),
  "type": z.string().describe(
    "Resource type of the virtual network (read-only)",
  ).nullish(),
  "subnet": z.string().describe("Subnet within the virtual network").nullish(),
});

const ManagedHostingEnvironment = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "name": z.string().describe("Name of the managed hosting environment")
      .nullish(),
    "location": z.string().describe(
      'Location of the managed hosting environment e.g. "West US"',
    ).nullish(),
    "status": z.string().describe(
      "Current status of the managed hosting environment",
    ).nullish(),
    "virtualNetwork": VirtualNetworkProfile.describe(
      "Description of the managed hosting environment's virtual network",
    ).nullish(),
    "ipsslAddressCount": z.number().int().describe(
      "Number of ip ssl addresses reserved for the managed hosting environment",
    ).nullish(),
    "dnsSuffix": z.string().describe(
      "DNS suffix of the managed hosting environment",
    ).nullish(),
    "subscriptionId": z.string().describe(
      "Subscription of the managed hosting environment (read only)",
    ).nullish(),
    "resourceGroup": z.string().describe(
      "Resource group of the managed hosting environment (read only)",
    ).nullish(),
    "environmentIsHealthy": z.boolean().describe(
      "True/false indicating whether the managed hosting environment is healthy",
    ).nullish(),
    "environmentStatus": z.string().describe(
      "Detailed message about with results of the last check of the managed hosting environment",
    ).nullish(),
    "suspended": z.boolean().describe(
      "True/false indicating whether the managed hosting environment is suspended. The environment can be suspended e.g. when the management endpoint is no longer available\r\n            (most likely because NSG blocked the incoming traffic)",
    ).nullish(),
    "apiManagementAccount": z.string().describe(
      "Resource id of the api management account associated with this managed hosting environment (read only)",
    ).nullish(),
  }).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "name": z.string().nullish(),
    "location": z.string().nullish(),
    "provisioningState": z.string().nullish(),
    "status": z.string().nullish(),
    "vnetName": z.string().nullish(),
    "vnetResourceGroupName": z.string().nullish(),
    "vnetSubnetName": z.string().nullish(),
    "virtualNetwork": VirtualNetworkProfileCreate.nullish(),
    "internalLoadBalancingMode": z.string().nullish(),
    "multiSize": z.string().nullish(),
    "multiRoleCount": z.number().int().nullish(),
    "workerPools": z.array(WorkerPoolCreate).nullish(),
    "ipsslAddressCount": z.number().int().nullish(),
    "databaseEdition": z.string().nullish(),
    "databaseServiceObjective": z.string().nullish(),
    "upgradeDomains": z.number().int().nullish(),
    "subscriptionId": z.string().nullish(),
    "dnsSuffix": z.string().nullish(),
    "lastAction": z.string().nullish(),
    "lastActionResult": z.string().nullish(),
    "allowedMultiSizes": z.string().nullish(),
    "allowedWorkerSizes": z.string().nullish(),
    "maximumNumberOfMachines": z.number().int().nullish(),
    "vipMappings": z.array(VirtualIPMappingCreate).nullish(),
    "environmentCapacities": z.array(StampCapacityCreate).nullish(),
    "networkAccessControlList": z.array(NetworkAccessControlEntryCreate)
      .nullish(),
    "environmentIsHealthy": z.boolean().nullish(),
    "environmentStatus": z.string().nullish(),
    "resourceGroup": z.string().nullish(),
    "apiManagementAccountId": z.string().nullish(),
    "suspended": z.boolean().nullish(),
    "clusterSettings": z.array(NameValuePairCreate).nullish(),
  }).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the managed-hosting-environment (path parameter name).",
  ).optional(),
  "id": z.string().describe("Resource Id").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "name": z.string().describe(
      "Name of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "location": z.string().describe(
      'Location of the hostingEnvironment (App Service Environment), e.g. "West US"',
    ).nullish(),
    "provisioningState": z.enum([
      "Succeeded",
      "Failed",
      "Canceled",
      "InProgress",
      "Deleting",
    ]).describe(
      "Provisioning state of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "status": z.enum(["Preparing", "Ready", "Scaling", "Deleting"]).describe(
      "Current status of the hostingEnvironment (App Service Environment)",
    ),
    "vnetName": z.string().describe(
      "Name of the hostingEnvironment's (App Service Environment) virtual network",
    ).nullish(),
    "vnetResourceGroupName": z.string().describe(
      "Resource group of the hostingEnvironment's (App Service Environment) virtual network",
    ).nullish(),
    "vnetSubnetName": z.string().describe(
      "Subnet of the hostingEnvironment's (App Service Environment) virtual network",
    ).nullish(),
    "virtualNetwork": VirtualNetworkProfileInput.describe(
      "Description of the hostingEnvironment's (App Service Environment) virtual network",
    ).nullish(),
    "internalLoadBalancingMode": z.enum(["None", "Web", "Publishing"]).describe(
      "Specifies which endpoints to serve internally in the hostingEnvironment's (App Service Environment) VNET",
    ).nullish(),
    "multiSize": z.string().describe(
      'Front-end VM size, e.g. "Medium", "Large"',
    ).nullish(),
    "multiRoleCount": z.number().int().describe("Number of front-end instances")
      .nullish(),
    "workerPools": z.array(WorkerPoolInput).describe(
      "Description of worker pools with worker size ids, VM sizes, and number of workers in each pool",
    ).nullish(),
    "ipsslAddressCount": z.number().int().describe(
      "Number of IP SSL addresses reserved for this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "databaseEdition": z.string().describe(
      'Edition of the metadata database for the hostingEnvironment (App Service Environment) e.g. "Standard"',
    ).nullish(),
    "databaseServiceObjective": z.string().describe(
      'Service objective of the metadata database for the hostingEnvironment (App Service Environment) e.g. "S0"',
    ).nullish(),
    "upgradeDomains": z.number().int().describe(
      "Number of upgrade domains of this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "subscriptionId": z.string().describe(
      "Subscription of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "dnsSuffix": z.string().describe(
      "DNS suffix of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "lastAction": z.string().describe(
      "Last deployment action on this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "lastActionResult": z.string().describe(
      "Result of the last deployment action on this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "allowedMultiSizes": z.string().describe(
      "List of comma separated strings describing which VM sizes are allowed for front-ends",
    ).nullish(),
    "allowedWorkerSizes": z.string().describe(
      "List of comma separated strings describing which VM sizes are allowed for workers",
    ).nullish(),
    "maximumNumberOfMachines": z.number().int().describe(
      "Maximum number of VMs in this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "vipMappings": z.array(VirtualIPMappingInput).describe(
      "Description of IP SSL mapping for this hostingEnvironment (App Service Environment)",
    ).nullish(),
    "environmentCapacities": z.array(StampCapacityInput).describe(
      "Current total, used, and available worker capacities",
    ).nullish(),
    "networkAccessControlList": z.array(NetworkAccessControlEntryInput)
      .describe(
        "Access control list for controlling traffic to the hostingEnvironment (App Service Environment)",
      ).nullish(),
    "environmentIsHealthy": z.boolean().describe(
      "True/false indicating whether the hostingEnvironment (App Service Environment) is healthy",
    ).nullish(),
    "environmentStatus": z.string().describe(
      "Detailed message about with results of the last check of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "resourceGroup": z.string().describe(
      "Resource group of the hostingEnvironment (App Service Environment)",
    ).nullish(),
    "apiManagementAccountId": z.string().describe(
      "Api Management Account associated with this Hosting Environment",
    ).nullish(),
    "suspended": z.boolean().describe(
      "True/false indicating whether the hostingEnvironment is suspended. The environment can be suspended e.g. when the management endpoint is no longer available\r\n            (most likely because NSG blocked the incoming traffic)",
    ).nullish(),
    "clusterSettings": z.array(NameValuePairInput).describe(
      "Custom settings for changing the behavior of the hosting environment",
    ).nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.Web/managedHostingEnvironments. Registered at `@swamp/azure/web/managed-hosting-environment`. */
export const model = {
  type: "@swamp/azure/web/managed-hosting-environment",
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
      description: "Methods added: getManagedHostingEnvironmentVips",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Web/managedHostingEnvironments as last read from Azure",
      schema: ManagedHostingEnvironment,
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
        "A managed-hosting-environment found by list, named from its ARM ID",
      schema: ManagedHostingEnvironment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-hosting-environment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a managed hosting environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-hosting-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a managed hosting environment.",
      arguments: z.object({
        "forceDelete": z.boolean().describe(
          "Delete even if the managed hosting environment contains resources",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-hosting-environment resources; each is stored as an item named from its ARM ID. Operations: getManagedHostingEnvironments, getAllManagedHostingEnvironments.",
      arguments: z.object({
        listOperation: z.enum([
          "getManagedHostingEnvironments",
          "getAllManagedHostingEnvironments",
        ]).default("getManagedHostingEnvironments")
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
    "getManagedHostingEnvironmentServerFarms": {
      description:
        "Get all serverfarms (App Service Plans) on the managed hosting environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getManagedHostingEnvironmentServerFarms"],
          "getManagedHostingEnvironmentServerFarms",
          args,
          false,
        ),
    },
    "getManagedHostingEnvironmentSites": {
      description: "Get all sites on the managed hosting environment.",
      arguments: z.object({
        "propertiesToInclude": z.string().describe(
          "Comma separated list of site properties to include",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getManagedHostingEnvironmentSites"],
          "getManagedHostingEnvironmentSites",
          args,
          false,
          "secretResult",
        ),
    },
    "getManagedHostingEnvironmentWebHostingPlans": {
      description:
        "Get all serverfarms (App Service Plans) on the managed hosting environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getManagedHostingEnvironmentWebHostingPlans"],
          "getManagedHostingEnvironmentWebHostingPlans",
          args,
          false,
        ),
    },
    "getManagedHostingEnvironmentVips": {
      description:
        "Get list of ip addresses assigned to a managed hosting environment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getManagedHostingEnvironmentVips"],
          "getManagedHostingEnvironmentVips",
          args,
          false,
        ),
    },
  },
};
