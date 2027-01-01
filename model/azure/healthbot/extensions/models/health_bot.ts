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

// Auto-generated extension model for @swamp/azure/healthbot/health-bot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthBot/healthBots.
 *
 * Azure Health Bot resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HealthBot/healthBots",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
    ],
  },
  "regenerateApiJwtSecret": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}/regenerateApiJwtSecret",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthBot",
    "resourceType": "healthBots",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthBot/healthBots/{botName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "botName": "name",
    },
    "knownApiVersions": [
      "2025-11-01",
      "2025-05-25",
      "2024-02-01",
      "2023-05-01",
      "2022-08-08",
      "2021-08-24",
      "2021-06-10",
      "2020-12-08-preview",
      "2020-12-08",
      "2020-10-20-preview",
      "2020-10-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-25",
        null,
      ],
      [
        "properties.keyVaultProperties",
        "2021-08-24",
        null,
      ],
      [
        "properties.keyVaultProperties.keyName",
        "2021-08-24",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVersion",
        "2021-08-24",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVaultUri",
        "2021-08-24",
        null,
      ],
      [
        "properties.keyVaultProperties.userIdentity",
        "2021-08-24",
        null,
      ],
      [
        "identity",
        "2021-06-10",
        null,
      ],
      [
        "identity.type",
        "2021-06-10",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-06-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("The name of the key vault key."),
  "keyVersion": z.string().describe("The version of the key vault key.")
    .nullish(),
  "keyVaultUri": z.string().describe("The Uri of the key vault."),
  "userIdentity": z.string().describe(
    "The user assigned identity (ARM resource id) that has access to the key.",
  ).nullish(),
});

const HealthBotPropertiesInput = z.object({
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "KeyVault properties for the resource encryption.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.enum(["F0", "S1", "C0", "PES", "C1"]).describe(
    "The name of the Azure Health Bot SKU",
  ),
});

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The identity type. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the Azure Health Bot",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
});

const HealthBotPropertiesCreate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
});

const HealthBotPropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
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

const KeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("The name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("The version of the key vault key.")
    .nullish(),
  "keyVaultUri": z.string().describe("The Uri of the key vault.").nullish(),
  "userIdentity": z.string().describe(
    "The user assigned identity (ARM resource id) that has access to the key.",
  ).nullish(),
});

const HealthBotProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the Azure Health Bot resource.",
  ).nullish(),
  "botManagementPortalLink": z.string().describe("The link.").nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "KeyVault properties for the resource encryption.",
  ).nullish(),
  "accessControlMethod": z.string().describe(
    "The access control method for the Azure Health Bot resource.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The name of the Azure Health Bot SKU").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of user assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of resource identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of resource. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The identity type. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the Azure Health Bot",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const HealthBot = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Bot resource.").nullish(),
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
  "properties": HealthBotProperties.describe(
    "The set of properties specific to Azure Health Bot resource.",
  ).nullish(),
  "sku": Sku.describe("SKU of the Azure Health Bot.").nullish(),
  "identity": Identity.describe("The identity of the Azure Health Bot.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": HealthBotPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": HealthBotPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the health-bot (path parameter botName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": HealthBotPropertiesInput.describe(
    "The set of properties specific to Azure Health Bot resource.",
  ).nullish(),
  "sku": SkuInput.describe("SKU of the Azure Health Bot.").nullish(),
  "identity": IdentityInput.describe("The identity of the Azure Health Bot.")
    .nullish(),
});

/** Swamp extension model for Microsoft.HealthBot/healthBots. Registered at `@swamp/azure/healthbot/health-bot`. */
export const model = {
  type: "@swamp/azure/healthbot/health-bot",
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
      description: "Microsoft.HealthBot/healthBots as last read from Azure",
      schema: HealthBot,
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
      description: "A health-bot found by list, named from its ARM ID",
      schema: HealthBot,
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
        "Create the health-bot, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a HealthBot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the health-bot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a HealthBot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a HealthBot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List health-bot resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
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
    "listSecrets": {
      description: "List all secrets of a HealthBot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateApiJwtSecret": {
      description: "Regenerate the API JWT Secret of a HealthBot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateApiJwtSecret"],
          "regenerateApiJwtSecret",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
