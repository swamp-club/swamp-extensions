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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-datastore
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/datastores.
 *
 * Azure Resource Manager resource envelope.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores/{name}",
    "lro": false,
    "query": [
      {
        "arg": "skipValidation",
        "wire": "skipValidation",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
      "2020-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
      "2020-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
      "2020-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "isDefault",
        "wire": "isDefault",
      },
      {
        "arg": "names",
        "wire": "names",
      },
      {
        "arg": "searchText",
        "wire": "searchText",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "orderByAsc",
        "wire": "orderByAsc",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
      "2020-05-01-preview",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores/{name}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "expirableSecret",
        "wire": "expirableSecret",
      },
      {
        "arg": "expireAfterHours",
        "wire": "expireAfterHours",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/datastores",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datastores/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
      "2020-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.description",
        "2022-05-01",
        null,
      ],
      [
        "properties.properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.tags",
        "2022-05-01",
        null,
      ],
      [
        "properties.credentials",
        "2022-05-01",
        null,
      ],
      [
        "properties.credentials.credentialsType",
        "2022-05-01",
        null,
      ],
      [
        "properties.datastoreType",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DatastoreCredentialsInput = z.looseObject({
  "credentialsType": z.string().describe(
    "[Required] Credential type used to authentication with storage. Known values: AccountKey, Certificate, None, Sas, ServicePrincipal.",
  ),
});

const DatastorePropertiesInput = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "credentials": DatastoreCredentialsInput.describe(
    "[Required] Account credentials.",
  ),
  "datastoreType": z.string().describe(
    "Enum to determine the datastore contents type. Known values: AzureBlob, AzureDataLakeGen1, AzureDataLakeGen2, AzureFile, OneLake.",
  ),
});

const AccountKeyDatastoreSecretsCreate: z.ZodType = z.object({
  "secretsType": z.literal("AccountKey").nullish(),
  "key": z.string().nullable().nullish(),
});

const AccountKeyDatastoreCredentialsCreate: z.ZodType = z.object({
  "credentialsType": z.literal("AccountKey"),
  "secrets": AccountKeyDatastoreSecretsCreate.nullish(),
});

const CertificateDatastoreSecretsCreate: z.ZodType = z.object({
  "secretsType": z.literal("Certificate").nullish(),
  "certificate": z.string().nullable().nullish(),
});

const CertificateDatastoreCredentialsCreate: z.ZodType = z.object({
  "credentialsType": z.literal("Certificate"),
  "authorityUrl": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "resourceUrl": z.string().nullable().nullish(),
  "secrets": CertificateDatastoreSecretsCreate.nullish(),
  "tenantId": z.string().nullish(),
  "thumbprint": z.string().nullish(),
});

const NoneDatastoreCredentialsCreate: z.ZodType = z.object({
  "credentialsType": z.literal("None"),
});

const SasDatastoreSecretsCreate: z.ZodType = z.object({
  "secretsType": z.literal("Sas").nullish(),
  "sasToken": z.string().nullable().nullish(),
});

const SasDatastoreCredentialsCreate: z.ZodType = z.object({
  "credentialsType": z.literal("Sas"),
  "secrets": SasDatastoreSecretsCreate.nullish(),
});

const ServicePrincipalDatastoreSecretsCreate: z.ZodType = z.object({
  "secretsType": z.literal("ServicePrincipal").nullish(),
  "clientSecret": z.string().nullable().nullish(),
});

const ServicePrincipalDatastoreCredentialsCreate: z.ZodType = z.object({
  "credentialsType": z.literal("ServicePrincipal"),
  "authorityUrl": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "resourceUrl": z.string().nullable().nullish(),
  "secrets": ServicePrincipalDatastoreSecretsCreate.nullish(),
  "tenantId": z.string().nullish(),
});

const DatastoreCredentialsCreate: z.ZodType = z.union([
  AccountKeyDatastoreCredentialsCreate,
  CertificateDatastoreCredentialsCreate,
  NoneDatastoreCredentialsCreate,
  SasDatastoreCredentialsCreate,
  ServicePrincipalDatastoreCredentialsCreate,
  z.object({
    "credentialsType": z.string().nullish(),
  }),
]);

const AzureBlobDatastoreCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "credentials": DatastoreCredentialsCreate.nullish(),
  "datastoreType": z.literal("AzureBlob"),
  "resourceGroup": z.string().nullable().nullish(),
  "subscriptionId": z.string().nullable().nullish(),
  "accountName": z.string().nullable().nullish(),
  "containerName": z.string().nullable().nullish(),
  "endpoint": z.string().nullable().nullish(),
  "protocol": z.string().nullable().nullish(),
  "serviceDataAccessAuthIdentity": z.string().nullish(),
});

const AzureDataLakeGen1DatastoreCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "credentials": DatastoreCredentialsCreate.nullish(),
  "datastoreType": z.literal("AzureDataLakeGen1"),
  "resourceGroup": z.string().nullable().nullish(),
  "subscriptionId": z.string().nullable().nullish(),
  "serviceDataAccessAuthIdentity": z.string().nullish(),
  "storeName": z.string().nullish(),
});

const AzureDataLakeGen2DatastoreCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "credentials": DatastoreCredentialsCreate.nullish(),
  "datastoreType": z.literal("AzureDataLakeGen2"),
  "resourceGroup": z.string().nullable().nullish(),
  "subscriptionId": z.string().nullable().nullish(),
  "accountName": z.string().nullish(),
  "endpoint": z.string().nullable().nullish(),
  "filesystem": z.string().nullish(),
  "protocol": z.string().nullable().nullish(),
  "serviceDataAccessAuthIdentity": z.string().nullish(),
});

const AzureFileDatastoreCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "credentials": DatastoreCredentialsCreate.nullish(),
  "datastoreType": z.literal("AzureFile"),
  "resourceGroup": z.string().nullable().nullish(),
  "subscriptionId": z.string().nullable().nullish(),
  "accountName": z.string().nullish(),
  "endpoint": z.string().nullable().nullish(),
  "fileShareName": z.string().nullish(),
  "protocol": z.string().nullable().nullish(),
  "serviceDataAccessAuthIdentity": z.string().nullish(),
});

const LakeHouseArtifactCreate: z.ZodType = z.object({
  "artifactName": z.string().nullish(),
  "artifactType": z.literal("LakeHouse"),
});

const OneLakeArtifactCreate: z.ZodType = z.union([
  LakeHouseArtifactCreate,
  z.object({
    "artifactName": z.string().nullish(),
    "artifactType": z.string().nullish(),
  }),
]);

const OneLakeDatastoreCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "credentials": DatastoreCredentialsCreate.nullish(),
  "datastoreType": z.literal("OneLake"),
  "artifact": OneLakeArtifactCreate.nullish(),
  "endpoint": z.string().nullable().nullish(),
  "oneLakeWorkspaceName": z.string().nullish(),
  "serviceDataAccessAuthIdentity": z.string().nullish(),
});

const DatastorePropertiesCreate: z.ZodType = z.union([
  AzureBlobDatastoreCreate,
  AzureDataLakeGen1DatastoreCreate,
  AzureDataLakeGen2DatastoreCreate,
  AzureFileDatastoreCreate,
  OneLakeDatastoreCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "properties": z.record(z.string(), z.string().nullable().nullable())
      .nullable().nullish(),
    "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
      .nullish(),
    "credentials": DatastoreCredentialsCreate.nullish(),
    "datastoreType": z.string().nullish(),
  }),
]);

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

const DatastoreCredentials = z.looseObject({
  "credentialsType": z.string().describe(
    "[Required] Credential type used to authentication with storage.",
  ).nullish(),
});

const DatastoreProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "credentials": DatastoreCredentials.describe(
    "[Required] Account credentials.",
  ).nullish(),
  "datastoreType": z.string().describe(
    "Enum to determine the datastore contents type.",
  ).nullish(),
  "isDefault": z.boolean().describe(
    "Readonly property to indicate if datastore is the workspace default datastore",
  ).nullish(),
});

const Datastore = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Datastore name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatastoreProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatastorePropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-datastore (path parameter name).",
  ).optional(),
  "properties": DatastorePropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/datastores. Registered at `@swamp/azure/machinelearningservices/workspace-datastore`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-datastore",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/datastores as last read from Azure",
      schema: Datastore,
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
      description: "A workspace-datastore found by list, named from its ARM ID",
      schema: Datastore,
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
        "Create the workspace-datastore, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "skipValidation": z.boolean().describe("Flag to skip validation.")
          .optional(),
      }),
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
      description: "Get datastore.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-datastore is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete datastore.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-datastore resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "count": z.number().int().describe(
          "Maximum number of results to return.",
        ).optional(),
        "isDefault": z.boolean().describe(
          "Filter down to the workspace default datastore.",
        ).optional(),
        "names": z.array(z.string()).describe("Names of datastores to return.")
          .optional(),
        "searchText": z.string().describe(
          "Text to search for in the datastore names.",
        ).optional(),
        "orderBy": z.string().describe(
          "Order by property (createdtime | modifiedtime | name).",
        ).optional(),
        "orderByAsc": z.boolean().describe(
          "Order by property in ascending order.",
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
    "listSecrets": {
      description: "Get datastore secrets.",
      arguments: z.object({
        "expirableSecret": z.boolean().describe(
          "Indicates if the secret is expirable.",
        ).nullish(),
        "expireAfterHours": z.number().int().describe(
          "Number of hours after which the secret will expire.",
        ).nullish(),
      }),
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
  },
};
