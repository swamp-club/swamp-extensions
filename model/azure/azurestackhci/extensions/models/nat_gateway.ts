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

// Auto-generated extension model for @swamp/azure/azurestackhci/nat-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/natGateways.
 *
 * The NatGateway resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/natGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "natGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "natGatewayName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-02-01-preview",
        null,
      ],
      [
        "location",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.publicIPAddresses",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.publicIPAddresses[].resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules",
        "2024-02-01-preview",
        "2026-04-01-preview",
      ],
      [
        "properties.inboundNATRules[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.protocol",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.frontendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.backendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.backendIPConfiguration",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.backendIPConfiguration.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.publicIPAddress",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.inboundNATRules[].properties.publicIPAddress.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PublicIPAddressArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const IPConfigurationArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const InboundNATRulePropertiesInput = z.object({
  "protocol": z.string().describe(
    "Protocol for the NAT rule Known values: Tcp, Udp.",
  ),
  "frontendPort": z.number().int().describe(
    "Frontend Port for the inbound rule",
  ),
  "backendPort": z.number().int().describe("backend Port for the inbound rule"),
  "backendIPConfiguration": IPConfigurationArmReferenceInput.describe(
    "IP configuration for the target backend.",
  ),
  "publicIPAddress": PublicIPAddressArmReferenceInput.describe(
    "Public IP Address for this NAT rule",
  ),
});

const InboundNATRuleInput = z.object({
  "name": z.string().describe(
    "name of the inbound nat rule Set at create; cannot change.",
  ),
  "properties": InboundNATRulePropertiesInput.describe(
    "properties of the inbound nat rule",
  ),
});

const NatGatewayPropertiesInput = z.object({
  "publicIPAddresses": z.array(PublicIPAddressArmReferenceInput).describe(
    "List of public ip addresses that the gateway can use for NAT.",
  ).nullish(),
  "inboundNATRules": z.array(InboundNATRuleInput).describe(
    "List of inbound NAT rules. InboundNATRules can only be set after the NAT Gateway has been associated with a vnet. Removed in 2026-04-01-preview; use InboundRule Child resource instead.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const PublicIPAddressArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const IPConfigurationArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const InboundNATRulePropertiesCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
  "backendIPConfiguration": IPConfigurationArmReferenceCreate.nullish(),
  "publicIPAddress": PublicIPAddressArmReferenceCreate.nullish(),
});

const InboundNATRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InboundNATRulePropertiesCreate.nullish(),
});

const NatGatewayPropertiesCreate: z.ZodType = z.object({
  "publicIPAddresses": z.array(PublicIPAddressArmReferenceCreate).nullish(),
  "inboundNATRules": z.array(InboundNATRuleCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const PublicIPAddressArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const VirtualNetworkSubnetArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Virtual Network subnet.",
  ).nullish(),
});

const IPConfigurationArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const InboundNATRuleProperties = z.looseObject({
  "protocol": z.string().describe("Protocol for the NAT rule").nullish(),
  "frontendPort": z.number().int().describe(
    "Frontend Port for the inbound rule",
  ).nullish(),
  "backendPort": z.number().int().describe("backend Port for the inbound rule")
    .nullish(),
  "backendIPConfiguration": IPConfigurationArmReference.describe(
    "IP configuration for the target backend.",
  ).nullish(),
  "publicIPAddress": PublicIPAddressArmReference.describe(
    "Public IP Address for this NAT rule",
  ).nullish(),
});

const InboundNATRule = z.looseObject({
  "name": z.string().describe("name of the inbound nat rule").nullish(),
  "properties": InboundNATRuleProperties.describe(
    "properties of the inbound nat rule",
  ).nullish(),
});

const NatGatewayStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the nat gateway",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the nat gateway [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const NatGatewayStatus = z.looseObject({
  "errorCode": z.string().describe("NatGateway provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": NatGatewayStatusProvisioningStatus.describe(
    "NatGateway provisioning status",
  ).nullish(),
});

const NatGatewayProperties = z.looseObject({
  "publicIPAddresses": z.array(PublicIPAddressArmReference).describe(
    "List of public ip addresses that the gateway can use for NAT.",
  ).nullish(),
  "subnets": z.array(VirtualNetworkSubnetArmReference).describe(
    "List of subnets associated with the nat gateway. These can only be vnet subnets and must be from the same vnet",
  ).nullish(),
  "inboundNATRules": z.array(InboundNATRule).describe(
    "List of inbound NAT rules. InboundNATRules can only be set after the NAT Gateway has been associated with a vnet. Removed in 2026-04-01-preview; use InboundRule Child resource instead.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the public IP",
  ).nullish(),
  "status": NatGatewayStatus.describe("The observed state of Nat Gateway")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const NatGateway = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the nat gateway").nullish(),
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
  "properties": NatGatewayProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NatGatewayPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the nat-gateway (path parameter natGatewayName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NatGatewayPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/natGateways. Registered at `@swamp/azure/azurestackhci/nat-gateway`. */
export const model = {
  type: "@swamp/azure/azurestackhci/nat-gateway",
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
        "Microsoft.AzureStackHCI/natGateways as last read from Azure",
      schema: NatGateway,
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
      description: "A nat-gateway found by list, named from its ARM ID",
      schema: NatGateway,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the nat-gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get a natGateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the nat-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a natGateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a natGateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List nat-gateway resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listAll"]).default(
          "listByResourceGroup",
        )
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
