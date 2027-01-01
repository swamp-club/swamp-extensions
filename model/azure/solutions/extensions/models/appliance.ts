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

// Auto-generated extension model for @swamp/azure/solutions/appliance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions/appliances.
 *
 * Gets the appliance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances/{applianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances/{applianceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances/{applianceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances/{applianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/appliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Solutions",
    "resourceType": "appliances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/appliances/{applianceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applianceName": "name",
    },
    "knownApiVersions": [
      "2016-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("The SKU name."),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const IdentityInput = z.object({
  "type": z.enum(["SystemAssigned"]).describe("The identity type.").nullish(),
});

const AppliancePropertiesInput = z.object({
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id.",
  ),
  "applianceDefinitionId": z.string().describe(
    "The fully qualified path of appliance definition Id.",
  ).nullish(),
  "parameters": z.unknown().describe(
    "Name and value pairs that define the appliance parameters. It can be a JObject or a well formed JSON string.",
  ).nullish(),
  "uiDefinitionUri": z.string().describe(
    "The blob URI where the UI definition file is located.",
  ).nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe("The plan name."),
  "publisher": z.string().describe("The publisher ID."),
  "product": z.string().describe("The product code."),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "version": z.string().describe("The plan's version."),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AppliancePropertiesCreate: z.ZodType = z.object({
  "managedResourceGroupId": z.string().nullish(),
  "applianceDefinitionId": z.string().nullish(),
  "parameters": z.unknown().nullish(),
  "uiDefinitionUri": z.string().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AppliancePropertiesUpdate: z.ZodType = z.object({
  "managedResourceGroupId": z.string().nullish(),
  "applianceDefinitionId": z.string().nullish(),
  "parameters": z.unknown().nullish(),
  "uiDefinitionUri": z.string().nullish(),
});

const PlanUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The SKU name.").nullish(),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const ApplianceProperties = z.looseObject({
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id.",
  ).nullish(),
  "applianceDefinitionId": z.string().describe(
    "The fully qualified path of appliance definition Id.",
  ).nullish(),
  "parameters": z.unknown().describe(
    "Name and value pairs that define the appliance parameters. It can be a JObject or a well formed JSON string.",
  ).nullish(),
  "outputs": z.unknown().describe(
    "Name and value pairs that define the appliance outputs.",
  ).nullish(),
  "provisioningState": z.string().describe("The appliance provisioning state.")
    .nullish(),
  "uiDefinitionUri": z.string().describe(
    "The blob URI where the UI definition file is located.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe("The plan name.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe("The product code.").nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "version": z.string().describe("The plan's version.").nullish(),
});

const Appliance = z.looseObject({
  "id": z.string().describe("Resource ID").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU of the resource.").nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "properties": ApplianceProperties.describe("The appliance properties.")
    .nullish(),
  "plan": Plan.describe("The plan information.").nullish(),
  "kind": z.string().describe(
    "The kind of the appliance. Allowed values are MarketPlace and ServiceCatalog.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": AppliancePropertiesCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
  "properties": AppliancePropertiesUpdate.nullish(),
  "plan": PlanUpdate.nullish(),
  "kind": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the appliance (path parameter applianceName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of the resource.").nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "properties": AppliancePropertiesInput.describe("The appliance properties.")
    .nullish(),
  "plan": PlanInput.describe("The plan information.").nullish(),
  "kind": z.string().describe(
    "The kind of the appliance. Allowed values are MarketPlace and ServiceCatalog.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Solutions/appliances. Registered at `@swamp/azure/solutions/appliance`. */
export const model = {
  type: "@swamp/azure/solutions/appliance",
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
      description: "Microsoft.Solutions/appliances as last read from Azure",
      schema: Appliance,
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
      description: "A appliance found by list, named from its ARM ID",
      schema: Appliance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the appliance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the appliance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing appliance. The only value that can be updated via PATCH currently is the tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List appliance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
