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

// Auto-generated extension model for @swamp/azure/hardwaresecuritymodules/dedicated-hs-m
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HardwareSecurityModules/dedicatedHSMs.
 *
 * Resource information with extended details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HardwareSecurityModules",
    "resourceType": "dedicatedHSMs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/dedicatedHSMs/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2021-11-30",
      "2018-10-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-31",
        null,
      ],
      [
        "tags",
        "2021-11-30",
        null,
      ],
      [
        "location",
        "2021-11-30",
        null,
      ],
      [
        "properties",
        "2021-11-30",
        null,
      ],
      [
        "properties.networkProfile",
        "2021-11-30",
        null,
      ],
      [
        "properties.networkProfile.subnet",
        "2021-11-30",
        null,
      ],
      [
        "properties.networkProfile.subnet.resourceId",
        "2025-03-31",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces",
        "2021-11-30",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].privateIpAddress",
        "2021-11-30",
        null,
      ],
      [
        "properties.managementNetworkProfile",
        "2021-11-30",
        null,
      ],
      [
        "properties.managementNetworkProfile.subnet",
        "2021-11-30",
        null,
      ],
      [
        "properties.managementNetworkProfile.subnet.resourceId",
        "2025-03-31",
        null,
      ],
      [
        "properties.managementNetworkProfile.networkInterfaces",
        "2021-11-30",
        null,
      ],
      [
        "properties.managementNetworkProfile.networkInterfaces[].privateIpAddress",
        "2021-11-30",
        null,
      ],
      [
        "properties.stampId",
        "2021-11-30",
        null,
      ],
      [
        "sku",
        "2021-11-30",
        null,
      ],
      [
        "sku.name",
        "2021-11-30",
        null,
      ],
      [
        "zones",
        "2021-11-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApiEntityReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const NetworkInterfaceInput = z.object({
  "privateIpAddress": z.string().describe("Private Ip address of the interface")
    .nullish(),
});

const NetworkProfileInput = z.object({
  "subnet": ApiEntityReferenceInput.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the dedicated HSM.",
  ).nullish(),
});

const DedicatedHsmPropertiesInput = z.object({
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network interfaces of the dedicated hsm.",
  ).nullish(),
  "managementNetworkProfile": NetworkProfileInput.describe(
    "Specifies the management network interfaces of the dedicated hsm.",
  ).nullish(),
  "stampId": z.string().describe(
    "This field will be used when RP does not support Availability zones.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "SKU of the dedicated HSM Known values: SafeNet Luna Network HSM A790, payShield10K_LMK1_CPS60, payShield10K_LMK1_CPS250, payShield10K_LMK1_CPS2500, payShield10K_LMK2_CPS60, payShield10K_LMK2_CPS250, payShield10K_LMK2_CPS2500.",
  ).nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const NetworkInterfaceCreate: z.ZodType = z.object({
  "privateIpAddress": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "subnet": ApiEntityReferenceCreate.nullish(),
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
});

const DedicatedHsmPropertiesCreate: z.ZodType = z.object({
  "networkProfile": NetworkProfileCreate.nullish(),
  "managementNetworkProfile": NetworkProfileCreate.nullish(),
  "stampId": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const ApiEntityReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
  "privateIpAddress": z.string().describe("Private Ip address of the interface")
    .nullish(),
});

const NetworkProfile = z.looseObject({
  "subnet": ApiEntityReference.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the dedicated HSM.",
  ).nullish(),
});

const DedicatedHsmProperties = z.looseObject({
  "networkProfile": NetworkProfile.describe(
    "Specifies the network interfaces of the dedicated hsm.",
  ).nullish(),
  "managementNetworkProfile": NetworkProfile.describe(
    "Specifies the management network interfaces of the dedicated hsm.",
  ).nullish(),
  "stampId": z.string().describe(
    "This field will be used when RP does not support Availability zones.",
  ).nullish(),
  "statusMessage": z.string().describe("Resource Status Message.").nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("SKU of the dedicated HSM").nullish(),
});

const DedicatedHsm = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the dedicated Hsm").nullish(),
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
  "properties": DedicatedHsmProperties.describe(
    "Properties of the dedicated HSM",
  ).nullish(),
  "sku": Sku.describe("SKU details").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DedicatedHsmPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
    "Name of the dedicated-hs-m (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DedicatedHsmPropertiesInput.describe(
    "Properties of the dedicated HSM",
  ).nullish(),
  "sku": SkuInput.describe("SKU details").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Microsoft.HardwareSecurityModules/dedicatedHSMs. Registered at `@swamp/azure/hardwaresecuritymodules/dedicated-hs-m`. */
export const model = {
  type: "@swamp/azure/hardwaresecuritymodules/dedicated-hs-m",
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
        "Microsoft.HardwareSecurityModules/dedicatedHSMs as last read from Azure",
      schema: DedicatedHsm,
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
      description: "A dedicated-hs-m found by list, named from its ARM ID",
      schema: DedicatedHsm,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dedicated-hs-m, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Azure dedicated HSM.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dedicated-hs-m is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a dedicated HSM in the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Azure Dedicated HSM.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dedicated-hs-m resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "Maximum number of results to return.",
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
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Gets a list of egress endpoints (network endpoints of all outbound dependencies) in the specified dedicated hsm resource. The operation returns properties of each egress endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
  },
};
