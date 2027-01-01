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

// Auto-generated extension model for @swamp/azure/keyvault/vault-key
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault/vaults/keys.
 *
 * The key resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KeyVault",
    "resourceType": "vaults/keys",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "keyName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
    ],
    "fieldVersions": [
      [
        "properties.attributes.exportable",
        "2021-10-01",
        null,
      ],
      [
        "properties.rotationPolicy",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.attributes",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.attributes.expiryTime",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions[].trigger",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions[].trigger.timeAfterCreate",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions[].trigger.timeBeforeExpiry",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions[].action",
        "2022-07-01",
        null,
      ],
      [
        "properties.rotationPolicy.lifetimeActions[].action.type",
        "2022-07-01",
        null,
      ],
      [
        "properties.release_policy",
        "2022-07-01",
        null,
      ],
      [
        "properties.release_policy.contentType",
        "2022-07-01",
        null,
      ],
      [
        "properties.release_policy.data",
        "2022-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyAttributesInput = z.object({
  "enabled": z.boolean().describe(
    "Determines whether or not the object is enabled.",
  ).nullish(),
  "nbf": z.number().int().describe(
    "Not before date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "exp": z.number().int().describe(
    "Expiry date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "exportable": z.boolean().describe(
    "Indicates if the private key can be exported.",
  ).nullish(),
});

const KeyRotationPolicyAttributesInput = z.object({
  "expiryTime": z.string().describe(
    "The expiration time for the new key version. It should be in ISO8601 format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
});

const TriggerInput = z.object({
  "timeAfterCreate": z.string().describe(
    "The time duration after key creation to rotate the key. It only applies to rotate. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
  "timeBeforeExpiry": z.string().describe(
    "The time duration before key expiring to rotate or notify. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
});

const ActionInput = z.object({
  "type": z.enum(["rotate", "notify"]).describe("The type of action.")
    .nullish(),
});

const LifetimeActionInput = z.object({
  "trigger": TriggerInput.describe(
    "The trigger of key rotation policy lifetimeAction.",
  ).nullish(),
  "action": ActionInput.describe(
    "The action of key rotation policy lifetimeAction.",
  ).nullish(),
});

const RotationPolicyInput = z.object({
  "attributes": KeyRotationPolicyAttributesInput.describe(
    "The attributes of key rotation policy.",
  ).nullish(),
  "lifetimeActions": z.array(LifetimeActionInput).describe(
    "The lifetimeActions for key rotation action.",
  ).nullish(),
});

const KeyReleasePolicyInput = z.object({
  "contentType": z.string().describe(
    "Content type and version of key release policy",
  ).nullish(),
  "data": z.string().describe(
    "Blob encoding the policy rules under which the key can be released.",
  ).nullish(),
});

const KeyPropertiesInput = z.object({
  "attributes": KeyAttributesInput.describe("The attributes of the key.")
    .nullish(),
  "kty": z.string().describe(
    "The type of the key. For valid values, see JsonWebKeyType. Known values: EC, EC-HSM, RSA, RSA-HSM, oct-HSM.",
  ).nullish(),
  "keyOps": z.array(z.string()).nullish(),
  "keySize": z.number().int().describe(
    "The key size in bits. For example: 2048, 3072, or 4096 for RSA. Default for RSA and RSA-HSM keys is 2048. Exception made for bring your own key (BYOK), key exchange keys default to 4096.",
  ).nullish(),
  "curveName": z.string().describe(
    "The elliptic curve name. For valid values, see JsonWebKeyCurveName. Default for EC and EC-HSM keys is P-256 Known values: P-256, P-384, P-521, P-256K.",
  ).nullish(),
  "rotationPolicy": RotationPolicyInput.describe(
    "Key rotation policy in response. It will be used for both output and input. Omitted if empty",
  ).nullish(),
  "release_policy": KeyReleasePolicyInput.describe(
    "Key release policy in response. It will be used for both output and input. Omitted if empty",
  ).nullish(),
});

const KeyAttributesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "nbf": z.number().int().nullish(),
  "exp": z.number().int().nullish(),
  "exportable": z.boolean().nullish(),
});

const KeyRotationPolicyAttributesCreate: z.ZodType = z.object({
  "expiryTime": z.string().nullish(),
});

const TriggerCreate: z.ZodType = z.object({
  "timeAfterCreate": z.string().nullish(),
  "timeBeforeExpiry": z.string().nullish(),
});

const ActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const LifetimeActionCreate: z.ZodType = z.object({
  "trigger": TriggerCreate.nullish(),
  "action": ActionCreate.nullish(),
});

const RotationPolicyCreate: z.ZodType = z.object({
  "attributes": KeyRotationPolicyAttributesCreate.nullish(),
  "lifetimeActions": z.array(LifetimeActionCreate).nullish(),
});

const KeyReleasePolicyCreate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "data": z.string().nullish(),
});

const KeyPropertiesCreate: z.ZodType = z.object({
  "attributes": KeyAttributesCreate.nullish(),
  "kty": z.string().nullish(),
  "keyOps": z.array(z.string()).nullish(),
  "keySize": z.number().int().nullish(),
  "curveName": z.string().nullish(),
  "rotationPolicy": RotationPolicyCreate.nullish(),
  "release_policy": KeyReleasePolicyCreate.nullish(),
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

const KeyAttributes = z.looseObject({
  "enabled": z.boolean().describe(
    "Determines whether or not the object is enabled.",
  ).nullish(),
  "nbf": z.number().int().describe(
    "Not before date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "exp": z.number().int().describe(
    "Expiry date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "created": z.number().int().describe(
    "Creation time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "updated": z.number().int().describe(
    "Last updated time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "recoveryLevel": z.string().describe(
    "The deletion recovery level currently in effect for the object. If it contains 'Purgeable', then the object can be permanently deleted by a privileged user; otherwise, only the system can purge the object at the end of the retention interval.",
  ).nullish(),
  "exportable": z.boolean().describe(
    "Indicates if the private key can be exported.",
  ).nullish(),
});

const KeyRotationPolicyAttributes = z.looseObject({
  "created": z.number().int().describe(
    "Creation time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "updated": z.number().int().describe(
    "Last updated time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "expiryTime": z.string().describe(
    "The expiration time for the new key version. It should be in ISO8601 format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
});

const Trigger = z.looseObject({
  "timeAfterCreate": z.string().describe(
    "The time duration after key creation to rotate the key. It only applies to rotate. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
  "timeBeforeExpiry": z.string().describe(
    "The time duration before key expiring to rotate or notify. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.",
  ).nullish(),
});

const Action = z.looseObject({
  "type": z.string().describe("The type of action.").nullish(),
});

const LifetimeAction = z.looseObject({
  "trigger": Trigger.describe(
    "The trigger of key rotation policy lifetimeAction.",
  ).nullish(),
  "action": Action.describe("The action of key rotation policy lifetimeAction.")
    .nullish(),
});

const RotationPolicy = z.looseObject({
  "attributes": KeyRotationPolicyAttributes.describe(
    "The attributes of key rotation policy.",
  ).nullish(),
  "lifetimeActions": z.array(LifetimeAction).describe(
    "The lifetimeActions for key rotation action.",
  ).nullish(),
});

const KeyReleasePolicy = z.looseObject({
  "contentType": z.string().describe(
    "Content type and version of key release policy",
  ).nullish(),
  "data": z.string().describe(
    "Blob encoding the policy rules under which the key can be released.",
  ).nullish(),
});

const KeyProperties = z.looseObject({
  "attributes": KeyAttributes.describe("The attributes of the key.").nullish(),
  "kty": z.string().describe(
    "The type of the key. For valid values, see JsonWebKeyType.",
  ).nullish(),
  "keyOps": z.array(z.string()).nullish(),
  "keySize": z.number().int().describe(
    "The key size in bits. For example: 2048, 3072, or 4096 for RSA. Default for RSA and RSA-HSM keys is 2048. Exception made for bring your own key (BYOK), key exchange keys default to 4096.",
  ).nullish(),
  "curveName": z.string().describe(
    "The elliptic curve name. For valid values, see JsonWebKeyCurveName. Default for EC and EC-HSM keys is P-256",
  ).nullish(),
  "keyUri": z.string().describe(
    "The URI to retrieve the current version of the key.",
  ).nullish(),
  "keyUriWithVersion": z.string().describe(
    "The URI to retrieve the specific version of the key.",
  ).nullish(),
  "rotationPolicy": RotationPolicy.describe(
    "Key rotation policy in response. It will be used for both output and input. Omitted if empty",
  ).nullish(),
  "release_policy": KeyReleasePolicy.describe(
    "Key release policy in response. It will be used for both output and input. Omitted if empty",
  ).nullish(),
});

const Key = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the key to be retrieved.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": KeyProperties.describe("The properties of the key.").nullish(),
  "location": z.string().describe(
    "The supported Azure location where the managed HSM Pool should be created.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": KeyPropertiesCreate.nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe("Name of the vault-key (path parameter keyName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags that will be assigned to the key.",
  ).nullish(),
  "properties": KeyPropertiesInput.describe(
    "The properties of the key to be created.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.KeyVault/vaults/keys. Registered at `@swamp/azure/keyvault/vault-key`. */
export const model = {
  type: "@swamp/azure/keyvault/vault-key",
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
      description: "Microsoft.KeyVault/vaults/keys as last read from Azure",
      schema: Key,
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
      description: "A vault-key found by list, named from its ARM ID",
      schema: Key,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-key, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the current version of the specified key from the specified key vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-key is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List vault-key resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
