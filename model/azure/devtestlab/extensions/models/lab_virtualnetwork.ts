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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-virtualnetwork
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/virtualnetworks.
 *
 * A virtual network.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks/{virtualnetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks/{virtualnetworkName}",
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
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks/{virtualnetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks/{virtualnetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/virtualnetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualnetworks/{virtualnetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "virtualnetworkName": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
      [
        "properties",
        "2016-05-15",
        null,
      ],
      [
        "properties.allowedSubnets",
        "2016-05-15",
        null,
      ],
      [
        "properties.allowedSubnets[].resourceId",
        "2016-05-15",
        null,
      ],
      [
        "properties.allowedSubnets[].labSubnetName",
        "2016-05-15",
        null,
      ],
      [
        "properties.allowedSubnets[].allowPublicIp",
        "2016-05-15",
        null,
      ],
      [
        "properties.description",
        "2016-05-15",
        null,
      ],
      [
        "properties.externalProviderResourceId",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].resourceId",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].labSubnetName",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].useInVmCreationPermission",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].usePublicIpAddressPermission",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].sharedPublicIpAddressConfiguration",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].sharedPublicIpAddressConfiguration.allowedPorts",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].sharedPublicIpAddressConfiguration.allowedPorts[].transportProtocol",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].sharedPublicIpAddressConfiguration.allowedPorts[].backendPort",
        "2016-05-15",
        null,
      ],
      [
        "properties.subnetOverrides[].virtualNetworkPoolName",
        "2016-05-15",
        null,
      ],
      [
        "tags",
        "2016-05-15",
        null,
      ],
      [
        "location",
        "2016-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubnetInput = z.object({
  "resourceId": z.string().describe("The resource ID of the subnet.").nullish(),
  "labSubnetName": z.string().describe(
    "The name of the subnet as seen in the lab.",
  ).nullish(),
  "allowPublicIp": z.string().describe(
    "The permission policy of the subnet for allowing public IP addresses (i.e. Allow, Deny)). Known values: Default, Deny, Allow.",
  ).nullish(),
});

const PortInput = z.object({
  "transportProtocol": z.string().describe(
    "Protocol type of the port. Known values: Tcp, Udp.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "Backend port of the target virtual machine.",
  ).nullish(),
});

const SubnetSharedPublicIpAddressConfigurationInput = z.object({
  "allowedPorts": z.array(PortInput).describe(
    "Backend ports that virtual machines on this subnet are allowed to expose",
  ).nullish(),
});

const SubnetOverrideInput = z.object({
  "resourceId": z.string().describe("The resource ID of the subnet.").nullish(),
  "labSubnetName": z.string().describe(
    "The name given to the subnet within the lab.",
  ).nullish(),
  "useInVmCreationPermission": z.string().describe(
    "Indicates whether this subnet can be used during virtual machine creation (i.e. Allow, Deny). Known values: Default, Deny, Allow.",
  ).nullish(),
  "usePublicIpAddressPermission": z.string().describe(
    "Indicates whether public IP addresses can be assigned to virtual machines on this subnet (i.e. Allow, Deny). Known values: Default, Deny, Allow.",
  ).nullish(),
  "sharedPublicIpAddressConfiguration":
    SubnetSharedPublicIpAddressConfigurationInput.describe(
      "Properties that virtual machines on this subnet will share.",
    ).nullish(),
  "virtualNetworkPoolName": z.string().describe(
    "The virtual network pool associated with this subnet.",
  ).nullish(),
});

const VirtualNetworkPropertiesInput = z.object({
  "allowedSubnets": z.array(SubnetInput).describe(
    "The allowed subnets of the virtual network.",
  ).nullish(),
  "description": z.string().describe("The description of the virtual network.")
    .nullish(),
  "externalProviderResourceId": z.string().describe(
    "The Microsoft.Network resource identifier of the virtual network.",
  ).nullish(),
  "subnetOverrides": z.array(SubnetOverrideInput).describe(
    "The subnet overrides of the virtual network.",
  ).nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "labSubnetName": z.string().nullish(),
  "allowPublicIp": z.string().nullish(),
});

const PortCreate: z.ZodType = z.object({
  "transportProtocol": z.string().nullish(),
  "backendPort": z.number().int().nullish(),
});

const SubnetSharedPublicIpAddressConfigurationCreate: z.ZodType = z.object({
  "allowedPorts": z.array(PortCreate).nullish(),
});

const SubnetOverrideCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "labSubnetName": z.string().nullish(),
  "useInVmCreationPermission": z.string().nullish(),
  "usePublicIpAddressPermission": z.string().nullish(),
  "sharedPublicIpAddressConfiguration":
    SubnetSharedPublicIpAddressConfigurationCreate.nullish(),
  "virtualNetworkPoolName": z.string().nullish(),
});

const VirtualNetworkPropertiesCreate: z.ZodType = z.object({
  "allowedSubnets": z.array(SubnetCreate).nullish(),
  "description": z.string().nullish(),
  "externalProviderResourceId": z.string().nullish(),
  "subnetOverrides": z.array(SubnetOverrideCreate).nullish(),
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

const Subnet = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the subnet.").nullish(),
  "labSubnetName": z.string().describe(
    "The name of the subnet as seen in the lab.",
  ).nullish(),
  "allowPublicIp": z.string().describe(
    "The permission policy of the subnet for allowing public IP addresses (i.e. Allow, Deny)).",
  ).nullish(),
});

const ExternalSubnet = z.looseObject({
  "id": z.string().describe("Gets or sets the identifier.").nullish(),
  "name": z.string().describe("Gets or sets the name.").nullish(),
});

const Port = z.looseObject({
  "transportProtocol": z.string().describe("Protocol type of the port.")
    .nullish(),
  "backendPort": z.number().int().describe(
    "Backend port of the target virtual machine.",
  ).nullish(),
});

const SubnetSharedPublicIpAddressConfiguration = z.looseObject({
  "allowedPorts": z.array(Port).describe(
    "Backend ports that virtual machines on this subnet are allowed to expose",
  ).nullish(),
});

const SubnetOverride = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the subnet.").nullish(),
  "labSubnetName": z.string().describe(
    "The name given to the subnet within the lab.",
  ).nullish(),
  "useInVmCreationPermission": z.string().describe(
    "Indicates whether this subnet can be used during virtual machine creation (i.e. Allow, Deny).",
  ).nullish(),
  "usePublicIpAddressPermission": z.string().describe(
    "Indicates whether public IP addresses can be assigned to virtual machines on this subnet (i.e. Allow, Deny).",
  ).nullish(),
  "sharedPublicIpAddressConfiguration": SubnetSharedPublicIpAddressConfiguration
    .describe("Properties that virtual machines on this subnet will share.")
    .nullish(),
  "virtualNetworkPoolName": z.string().describe(
    "The virtual network pool associated with this subnet.",
  ).nullish(),
});

const VirtualNetworkProperties = z.looseObject({
  "allowedSubnets": z.array(Subnet).describe(
    "The allowed subnets of the virtual network.",
  ).nullish(),
  "description": z.string().describe("The description of the virtual network.")
    .nullish(),
  "externalProviderResourceId": z.string().describe(
    "The Microsoft.Network resource identifier of the virtual network.",
  ).nullish(),
  "externalSubnets": z.array(ExternalSubnet).describe(
    "The external subnet properties.",
  ).nullish(),
  "subnetOverrides": z.array(SubnetOverride).describe(
    "The subnet overrides of the virtual network.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The creation date of the virtual network.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const VirtualNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual network.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualNetworkProperties.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualNetworkPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe(
    "Name of the lab-virtualnetwork (path parameter virtualnetworkName).",
  ).optional(),
  "properties": VirtualNetworkPropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/virtualnetworks. Registered at `@swamp/azure/devtestlab/lab-virtualnetwork`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-virtualnetwork",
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
        "Microsoft.DevTestLab/labs/virtualnetworks as last read from Azure",
      schema: VirtualNetwork,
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
      description: "A lab-virtualnetwork found by list, named from its ARM ID",
      schema: VirtualNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-virtualnetwork, or converge it to the definition (PUT is idempotent).",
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
      description: "Get virtual network.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=externalSubnets)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-virtualnetwork is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=externalSubnets)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of virtual networks. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete virtual network. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-virtualnetwork resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=externalSubnets)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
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
  },
};
