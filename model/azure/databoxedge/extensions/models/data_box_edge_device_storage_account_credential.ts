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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-storage-account-credential
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/storageAccountCredentials.
 *
 * The storage account credential.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/storageAccountCredentials/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/storageAccountCredentials/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/storageAccountCredentials/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "list:listByDataBoxEdgeDevice": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/storageAccountCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/storageAccountCredentials",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/storageAccountCredentials/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
      "name": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
      [
        "properties.storageAccountId",
        "2019-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AsymmetricEncryptedSecretInput = z.object({
  "value": z.string().describe("The value of the secret."),
  "encryptionCertThumbprint": z.string().meta({ sensitive: true }).describe(
    'Thumbprint certificate used to encrypt \\"Value\\". If the value is unencrypted, it will be null.',
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    'The algorithm used to encrypt "Value". Known values: None, AES256, RSAES_PKCS1_v_1_5.',
  ),
});

const StorageAccountCredentialPropertiesInput = z.object({
  "alias": z.string().describe("Alias for the storage account."),
  "userName": z.string().describe("Username for the storage account.")
    .nullish(),
  "accountKey": AsymmetricEncryptedSecretInput.describe(
    "Encrypted storage key.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string for the storage account. Use this string if username and account key are not specified.",
  ).nullish(),
  "sslStatus": z.string().describe(
    "Signifies whether SSL needs to be enabled or not. Known values: Enabled, Disabled.",
  ),
  "blobDomainName": z.string().describe("Blob end point for private clouds.")
    .nullish(),
  "accountType": z.string().describe(
    "Type of storage accessed on the storage account. Known values: GeneralPurposeStorage, BlobStorage.",
  ),
  "storageAccountId": z.string().describe("Id of the storage account.")
    .nullish(),
});

const AsymmetricEncryptedSecretCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "encryptionCertThumbprint": z.string().nullish(),
  "encryptionAlgorithm": z.string().nullish(),
});

const StorageAccountCredentialPropertiesCreate: z.ZodType = z.object({
  "alias": z.string().nullish(),
  "userName": z.string().nullish(),
  "accountKey": AsymmetricEncryptedSecretCreate.nullish(),
  "connectionString": z.string().nullish(),
  "sslStatus": z.string().nullish(),
  "blobDomainName": z.string().nullish(),
  "accountType": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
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

const AsymmetricEncryptedSecret = z.looseObject({
  "value": z.string().describe("The value of the secret.").nullish(),
  "encryptionCertThumbprint": z.string().meta({ sensitive: true }).describe(
    'Thumbprint certificate used to encrypt \\"Value\\". If the value is unencrypted, it will be null.',
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    'The algorithm used to encrypt "Value".',
  ).nullish(),
});

const StorageAccountCredentialProperties = z.looseObject({
  "alias": z.string().describe("Alias for the storage account.").nullish(),
  "userName": z.string().describe("Username for the storage account.")
    .nullish(),
  "accountKey": AsymmetricEncryptedSecret.describe("Encrypted storage key.")
    .nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string for the storage account. Use this string if username and account key are not specified.",
  ).nullish(),
  "sslStatus": z.string().describe(
    "Signifies whether SSL needs to be enabled or not.",
  ).nullish(),
  "blobDomainName": z.string().describe("Blob end point for private clouds.")
    .nullish(),
  "accountType": z.string().describe(
    "Type of storage accessed on the storage account.",
  ).nullish(),
  "storageAccountId": z.string().describe("Id of the storage account.")
    .nullish(),
});

const StorageAccountCredential = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The storage account credential name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StorageAccountCredentialProperties.describe(
    "The storage account credential properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StorageAccountCredentialPropertiesCreate.nullish(),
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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "name": z.string().describe(
    "Name of the data-box-edge-device-storage-account-credential (path parameter name).",
  ).optional(),
  "properties": StorageAccountCredentialPropertiesInput.describe(
    "The storage account credential properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/storageAccountCredentials. Registered at `@swamp/azure/databoxedge/data-box-edge-device-storage-account-credential`. */
export const model = {
  type:
    "@swamp/azure/databoxedge/data-box-edge-device-storage-account-credential",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/storageAccountCredentials as last read from Azure",
      schema: StorageAccountCredential,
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
        "A data-box-edge-device-storage-account-credential found by list, named from its ARM ID",
      schema: StorageAccountCredential,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-box-edge-device-storage-account-credential, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of the specified storage account credential.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-storage-account-credential is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the storage account credential.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device-storage-account-credential resources; each is stored as an item named from its ARM ID. Operations: listByDataBoxEdgeDevice.",
      arguments: z.object({
        listOperation: z.enum(["listByDataBoxEdgeDevice"]).default(
          "listByDataBoxEdgeDevice",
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
