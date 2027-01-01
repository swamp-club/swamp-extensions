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

// Auto-generated extension model for @swamp/azure/solutions/appliance-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions/applianceDefinitions.
 *
 * Gets the appliance definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applianceDefinitions/{applianceDefinitionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applianceDefinitions/{applianceDefinitionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applianceDefinitions/{applianceDefinitionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applianceDefinitions",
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
    "resourceType": "applianceDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applianceDefinitions/{applianceDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applianceDefinitionName": "name",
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

const ApplianceProviderAuthorizationInput = z.object({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the appliance resources.",
  ),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the appliance's container resource group. This role definition cannot have permission to delete the resource group.",
  ),
});

const ApplianceArtifactInput = z.object({
  "name": z.string().describe("The appliance artifact name.").nullish(),
  "uri": z.string().describe("The appliance artifact blob uri.").nullish(),
  "type": z.enum(["Template", "Custom"]).describe(
    "The appliance artifact type.",
  ).nullish(),
});

const ApplianceDefinitionPropertiesInput = z.object({
  "lockLevel": z.enum(["CanNotDelete", "ReadOnly", "None"]).describe(
    "The appliance lock level.",
  ),
  "displayName": z.string().describe("The appliance definition display name.")
    .nullish(),
  "authorizations": z.array(ApplianceProviderAuthorizationInput).describe(
    "The appliance provider authorizations.",
  ),
  "artifacts": z.array(ApplianceArtifactInput).describe(
    "The collection of appliance artifacts. The portal will use the files specified as artifacts to construct the user experience of creating an appliance from an appliance definition.",
  ).nullish(),
  "description": z.string().describe("The appliance definition description.")
    .nullish(),
  "packageFileUri": z.string().describe(
    "The appliance definition package file Uri.",
  ),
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

const ApplianceProviderAuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ApplianceArtifactCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uri": z.string().nullish(),
  "type": z.string().nullish(),
});

const ApplianceDefinitionPropertiesCreate: z.ZodType = z.object({
  "lockLevel": z.string().nullish(),
  "displayName": z.string().nullish(),
  "authorizations": z.array(ApplianceProviderAuthorizationCreate).nullish(),
  "artifacts": z.array(ApplianceArtifactCreate).nullish(),
  "description": z.string().nullish(),
  "packageFileUri": z.string().nullish(),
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

const ApplianceProviderAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the appliance resources.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the appliance's container resource group. This role definition cannot have permission to delete the resource group.",
  ).nullish(),
});

const ApplianceArtifact = z.looseObject({
  "name": z.string().describe("The appliance artifact name.").nullish(),
  "uri": z.string().describe("The appliance artifact blob uri.").nullish(),
  "type": z.string().describe("The appliance artifact type.").nullish(),
});

const ApplianceDefinitionProperties = z.looseObject({
  "lockLevel": z.string().describe("The appliance lock level.").nullish(),
  "displayName": z.string().describe("The appliance definition display name.")
    .nullish(),
  "authorizations": z.array(ApplianceProviderAuthorization).describe(
    "The appliance provider authorizations.",
  ).nullish(),
  "artifacts": z.array(ApplianceArtifact).describe(
    "The collection of appliance artifacts. The portal will use the files specified as artifacts to construct the user experience of creating an appliance from an appliance definition.",
  ).nullish(),
  "description": z.string().describe("The appliance definition description.")
    .nullish(),
  "packageFileUri": z.string().describe(
    "The appliance definition package file Uri.",
  ).nullish(),
});

const ApplianceDefinition = z.looseObject({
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
  "properties": ApplianceDefinitionProperties.describe(
    "The appliance definition properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": ApplianceDefinitionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the appliance-definition (path parameter applianceDefinitionName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of the resource.").nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "properties": ApplianceDefinitionPropertiesInput.describe(
    "The appliance definition properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Solutions/applianceDefinitions. Registered at `@swamp/azure/solutions/appliance-definition`. */
export const model = {
  type: "@swamp/azure/solutions/appliance-definition",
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
        "Microsoft.Solutions/applianceDefinitions as last read from Azure",
      schema: ApplianceDefinition,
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
        "A appliance-definition found by list, named from its ARM ID",
      schema: ApplianceDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the appliance-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the appliance definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the appliance-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the appliance definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List appliance-definition resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
