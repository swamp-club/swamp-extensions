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

// Auto-generated extension model for @swamp/azure/azurestackhci/nat-gateway-inbound-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/natGateways/inboundRules.
 *
 * The inbound rule resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}/inboundRules/{inboundRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}/inboundRules/{inboundRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}/inboundRules/{inboundRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
  "list:listByNatGateway": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}/inboundRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "natGateways/inboundRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/natGateways/{natGatewayName}/inboundRules/{inboundRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "natGatewayName": "natGatewayName",
      "inboundRuleName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.protocol",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendIPConfiguration",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendIPConfiguration.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.publicIPAddress",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.publicIPAddress.resourceId",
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

const IPConfigurationArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const PublicIPAddressArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const InboundRulePropertiesInput = z.object({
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

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const IPConfigurationArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const PublicIPAddressArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const InboundRulePropertiesCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
  "backendIPConfiguration": IPConfigurationArmReferenceCreate.nullish(),
  "publicIPAddress": PublicIPAddressArmReferenceCreate.nullish(),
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

const IPConfigurationArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const PublicIPAddressArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const InboundRuleStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the inbound rule",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the inbound rule [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const InboundRuleStatus = z.looseObject({
  "errorCode": z.string().describe("InboundRule provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": InboundRuleStatusProvisioningStatus.describe(
    "InboundRule provisioning status",
  ).nullish(),
});

const InboundRuleProperties = z.looseObject({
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
  "provisioningState": z.string().describe(
    "Provisioning state of the inbound rule",
  ).nullish(),
  "status": InboundRuleStatus.describe("The observed state of Inbound Rule")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const InboundRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the inbound rule").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InboundRuleProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InboundRulePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
  "natGatewayName": z.string().describe("Path parameter natGatewayName.")
    .optional(),
  "name": z.string().describe(
    "Name of the nat-gateway-inbound-rule (path parameter inboundRuleName).",
  ).optional(),
  "properties": InboundRulePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/natGateways/inboundRules. Registered at `@swamp/azure/azurestackhci/nat-gateway-inbound-rule`. */
export const model = {
  type: "@swamp/azure/azurestackhci/nat-gateway-inbound-rule",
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
        "Microsoft.AzureStackHCI/natGateways/inboundRules as last read from Azure",
      schema: InboundRule,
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
        "A nat-gateway-inbound-rule found by list, named from its ARM ID",
      schema: InboundRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the nat-gateway-inbound-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get an inbound rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the nat-gateway-inbound-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete an inbound rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List nat-gateway-inbound-rule resources; each is stored as an item named from its ARM ID. Operations: listByNatGateway.",
      arguments: z.object({
        listOperation: z.enum(["listByNatGateway"]).default("listByNatGateway")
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
