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

// Auto-generated extension model for @swamp/azure/datafactory/factory-linkedservice
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/linkedservices.
 *
 * Linked service resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/linkedservices/{linkedServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/linkedservices/{linkedServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/linkedservices/{linkedServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/linkedservices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/linkedservices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/linkedservices/{linkedServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "linkedServiceName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-06-01",
        null,
      ],
      [
        "properties",
        "2018-06-01",
        null,
      ],
      [
        "properties.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.version",
        "2018-06-01",
        null,
      ],
      [
        "properties.connectVia",
        "2018-06-01",
        null,
      ],
      [
        "properties.connectVia.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.connectVia.referenceName",
        "2018-06-01",
        null,
      ],
      [
        "properties.connectVia.parameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.description",
        "2018-06-01",
        null,
      ],
      [
        "properties.parameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.annotations",
        "2018-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IntegrationRuntimeReferenceInput = z.object({
  "type": z.string().describe(
    "Type of integration runtime. Known values: IntegrationRuntimeReference.",
  ),
  "referenceName": z.string().describe("Reference integration runtime name."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for integration runtime.",
  ).nullish(),
});

const ParameterSpecificationInput = z.object({
  "type": z.string().describe(
    "Parameter type. Known values: Object, String, Int, Float, Bool, Array, SecureString.",
  ),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const LinkedServiceInput = z.looseObject({
  "type": z.string().describe("Type of linked service."),
  "version": z.string().describe("Version of the linked service.").nullish(),
  "connectVia": IntegrationRuntimeReferenceInput.describe(
    "The integration runtime reference.",
  ).nullish(),
  "description": z.string().describe("Linked service description.").nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationInput.nullable())
    .describe("Parameters for linked service.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the linked service.",
  ).nullish(),
});

const IntegrationRuntimeReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ParameterSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "defaultValue": z.unknown().nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const AzureKeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSecret").nullish(),
  "store": LinkedServiceReferenceCreate.nullish(),
  "secretName": z.unknown().nullish(),
  "secretVersion": z.unknown().nullish(),
});

const AzureStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "accountKey": AzureKeyVaultSecretReferenceCreate.nullish(),
  "sasUri": z.unknown().nullish(),
  "sasToken": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AzureStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureStorageLinkedServiceTypePropertiesCreate.nullish(),
});

const SecureStringCreate: z.ZodType = z.object({
  "type": z.literal("SecureString"),
  "value": z.string().nullish(),
});

const AzureKeyVaultSecretReferenceCreate2: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSecret"),
  "store": LinkedServiceReferenceCreate.nullish(),
  "secretName": z.unknown().nullish(),
  "secretVersion": z.unknown().nullish(),
});

const SecretBaseCreate: z.ZodType = z.union([
  SecureStringCreate,
  AzureKeyVaultSecretReferenceCreate2,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const CredentialReferenceCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const AzureBlobStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "accountKey": AzureKeyVaultSecretReferenceCreate.nullish(),
  "sasUri": z.unknown().nullish(),
  "sasToken": AzureKeyVaultSecretReferenceCreate.nullish(),
  "serviceEndpoint": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "accountKind": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "authenticationType": z.string().nullish(),
  "containerUri": z.unknown().nullish(),
});

const AzureBlobStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureBlobStorageLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureTableStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "accountKey": AzureKeyVaultSecretReferenceCreate.nullish(),
  "sasUri": z.unknown().nullish(),
  "sasToken": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "serviceEndpoint": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureTableStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureTableStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureTableStorageLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureSqlDWLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "encrypt": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "hostNameInCertificate": z.unknown().nullish(),
  "applicationIntent": z.unknown().nullish(),
  "connectTimeout": z.unknown().nullish(),
  "connectRetryCount": z.unknown().nullish(),
  "connectRetryInterval": z.unknown().nullish(),
  "loadBalanceTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "integratedSecurity": z.unknown().nullish(),
  "failoverPartner": z.unknown().nullish(),
  "maxPoolSize": z.unknown().nullish(),
  "minPoolSize": z.unknown().nullish(),
  "multipleActiveResultSets": z.unknown().nullish(),
  "multiSubnetFailover": z.unknown().nullish(),
  "packetSize": z.unknown().nullish(),
  "pooling": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureSqlDWLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlDW"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureSqlDWLinkedServiceTypePropertiesCreate.nullish(),
});

const SqlAlwaysEncryptedPropertiesCreate: z.ZodType = z.object({
  "alwaysEncryptedAkvAuthType": z.string().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const SqlServerLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "encrypt": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "hostNameInCertificate": z.unknown().nullish(),
  "applicationIntent": z.unknown().nullish(),
  "connectTimeout": z.unknown().nullish(),
  "connectRetryCount": z.unknown().nullish(),
  "connectRetryInterval": z.unknown().nullish(),
  "loadBalanceTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "integratedSecurity": z.unknown().nullish(),
  "failoverPartner": z.unknown().nullish(),
  "maxPoolSize": z.unknown().nullish(),
  "minPoolSize": z.unknown().nullish(),
  "multipleActiveResultSets": z.unknown().nullish(),
  "multiSubnetFailover": z.unknown().nullish(),
  "packetSize": z.unknown().nullish(),
  "pooling": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "alwaysEncryptedSettings": SqlAlwaysEncryptedPropertiesCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const SqlServerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlServer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SqlServerLinkedServiceTypePropertiesCreate.nullish(),
});

const AmazonRdsForSqlServerLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "server": z.unknown().nullish(),
    "database": z.unknown().nullish(),
    "encrypt": z.unknown().nullish(),
    "trustServerCertificate": z.unknown().nullish(),
    "hostNameInCertificate": z.unknown().nullish(),
    "applicationIntent": z.unknown().nullish(),
    "connectTimeout": z.unknown().nullish(),
    "connectRetryCount": z.unknown().nullish(),
    "connectRetryInterval": z.unknown().nullish(),
    "loadBalanceTimeout": z.unknown().nullish(),
    "commandTimeout": z.unknown().nullish(),
    "integratedSecurity": z.unknown().nullish(),
    "failoverPartner": z.unknown().nullish(),
    "maxPoolSize": z.unknown().nullish(),
    "minPoolSize": z.unknown().nullish(),
    "multipleActiveResultSets": z.unknown().nullish(),
    "multiSubnetFailover": z.unknown().nullish(),
    "packetSize": z.unknown().nullish(),
    "pooling": z.unknown().nullish(),
    "connectionString": z.unknown().nullish(),
    "authenticationType": z.string().nullish(),
    "userName": z.unknown().nullish(),
    "password": SecretBaseCreate.nullish(),
    "encryptedCredential": z.string().nullish(),
    "alwaysEncryptedSettings": SqlAlwaysEncryptedPropertiesCreate.nullish(),
  });

const AmazonRdsForSqlServerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForSqlServer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonRdsForSqlServerLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureSqlDatabaseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "encrypt": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "hostNameInCertificate": z.unknown().nullish(),
  "applicationIntent": z.unknown().nullish(),
  "connectTimeout": z.unknown().nullish(),
  "connectRetryCount": z.unknown().nullish(),
  "connectRetryInterval": z.unknown().nullish(),
  "loadBalanceTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "integratedSecurity": z.unknown().nullish(),
  "failoverPartner": z.unknown().nullish(),
  "maxPoolSize": z.unknown().nullish(),
  "minPoolSize": z.unknown().nullish(),
  "multipleActiveResultSets": z.unknown().nullish(),
  "multiSubnetFailover": z.unknown().nullish(),
  "packetSize": z.unknown().nullish(),
  "pooling": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "alwaysEncryptedSettings": SqlAlwaysEncryptedPropertiesCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureSqlDatabaseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlDatabase"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureSqlDatabaseLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureSqlMILinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "encrypt": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "hostNameInCertificate": z.unknown().nullish(),
  "applicationIntent": z.unknown().nullish(),
  "connectTimeout": z.unknown().nullish(),
  "connectRetryCount": z.unknown().nullish(),
  "connectRetryInterval": z.unknown().nullish(),
  "loadBalanceTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "integratedSecurity": z.unknown().nullish(),
  "failoverPartner": z.unknown().nullish(),
  "maxPoolSize": z.unknown().nullish(),
  "minPoolSize": z.unknown().nullish(),
  "multipleActiveResultSets": z.unknown().nullish(),
  "multiSubnetFailover": z.unknown().nullish(),
  "packetSize": z.unknown().nullish(),
  "pooling": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "alwaysEncryptedSettings": SqlAlwaysEncryptedPropertiesCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureSqlMILinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlMI"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureSqlMILinkedServiceTypePropertiesCreate.nullish(),
});

const AzureBatchLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "accountName": z.unknown().nullish(),
  "accessKey": SecretBaseCreate.nullish(),
  "batchUri": z.unknown().nullish(),
  "poolName": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureBatchLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBatch"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureBatchLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureKeyVaultLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "baseUrl": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureKeyVaultLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureKeyVault"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureKeyVaultLinkedServiceTypePropertiesCreate.nullish(),
});

const CosmosDbLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "accountEndpoint": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "accountKey": SecretBaseCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "connectionMode": z.string().nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const CosmosDbLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDb"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": CosmosDbLinkedServiceTypePropertiesCreate.nullish(),
});

const DynamicsLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "deploymentType": z.unknown().nullish(),
  "hostName": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "serviceUri": z.unknown().nullish(),
  "organizationName": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "domain": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const DynamicsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Dynamics"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": DynamicsLinkedServiceTypePropertiesCreate.nullish(),
});

const DynamicsCrmLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "deploymentType": z.unknown().nullish(),
  "hostName": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "serviceUri": z.unknown().nullish(),
  "organizationName": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "domain": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const DynamicsCrmLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsCrm"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": DynamicsCrmLinkedServiceTypePropertiesCreate.nullish(),
});

const CommonDataServiceForAppsLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "deploymentType": z.unknown().nullish(),
    "hostName": z.unknown().nullish(),
    "port": z.unknown().nullish(),
    "serviceUri": z.unknown().nullish(),
    "organizationName": z.unknown().nullish(),
    "authenticationType": z.unknown().nullish(),
    "domain": z.unknown().nullish(),
    "username": z.unknown().nullish(),
    "password": SecretBaseCreate.nullish(),
    "servicePrincipalId": z.unknown().nullish(),
    "servicePrincipalCredentialType": z.unknown().nullish(),
    "servicePrincipalCredential": SecretBaseCreate.nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const CommonDataServiceForAppsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CommonDataServiceForApps"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": CommonDataServiceForAppsLinkedServiceTypePropertiesCreate
    .nullish(),
});

const HDInsightLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "clusterUri": z.unknown().nullish(),
  "clusterAuthType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "hcatalogLinkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "isEspEnabled": z.unknown().nullish(),
  "fileSystem": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const HDInsightLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HDInsight"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HDInsightLinkedServiceTypePropertiesCreate.nullish(),
});

const FileServerLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "userId": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const FileServerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileServer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": FileServerLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureFileStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "userId": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "connectionString": z.unknown().nullish(),
  "accountKey": AzureKeyVaultSecretReferenceCreate.nullish(),
  "sasUri": z.unknown().nullish(),
  "sasToken": AzureKeyVaultSecretReferenceCreate.nullish(),
  "fileShare": z.unknown().nullish(),
  "snapshot": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "serviceEndpoint": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureFileStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureFileStorageLinkedServiceTypePropertiesCreate.nullish(),
});

const AmazonS3CompatibleLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "accessKeyId": z.unknown().nullish(),
    "secretAccessKey": SecretBaseCreate.nullish(),
    "serviceUrl": z.unknown().nullish(),
    "forcePathStyle": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  },
);

const AmazonS3CompatibleLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3Compatible"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonS3CompatibleLinkedServiceTypePropertiesCreate
    .nullish(),
});

const OracleCloudStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "accessKeyId": z.unknown().nullish(),
    "secretAccessKey": SecretBaseCreate.nullish(),
    "serviceUrl": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  },
);

const OracleCloudStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleCloudStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": OracleCloudStorageLinkedServiceTypePropertiesCreate
    .nullish(),
});

const GoogleCloudStorageLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "accessKeyId": z.unknown().nullish(),
    "secretAccessKey": SecretBaseCreate.nullish(),
    "serviceUrl": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  },
);

const GoogleCloudStorageLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleCloudStorage"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GoogleCloudStorageLinkedServiceTypePropertiesCreate
    .nullish(),
});

const OracleLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptionClient": z.unknown().nullish(),
  "encryptionTypesClient": z.unknown().nullish(),
  "cryptoChecksumClient": z.unknown().nullish(),
  "cryptoChecksumTypesClient": z.unknown().nullish(),
  "initialLobFetchSize": z.unknown().nullish(),
  "fetchSize": z.unknown().nullish(),
  "statementCacheSize": z.unknown().nullish(),
  "initializationString": z.unknown().nullish(),
  "enableBulkLoad": z.unknown().nullish(),
  "supportV1DataTypes": z.unknown().nullish(),
  "fetchTswtzAsTimestamp": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const OracleLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Oracle"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": OracleLinkedServiceTypePropertiesCreate.nullish(),
});

const AmazonRdsForLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptionClient": z.unknown().nullish(),
  "encryptionTypesClient": z.unknown().nullish(),
  "cryptoChecksumClient": z.unknown().nullish(),
  "cryptoChecksumTypesClient": z.unknown().nullish(),
  "initialLobFetchSize": z.unknown().nullish(),
  "fetchSize": z.unknown().nullish(),
  "statementCacheSize": z.unknown().nullish(),
  "initializationString": z.unknown().nullish(),
  "enableBulkLoad": z.unknown().nullish(),
  "supportV1DataTypes": z.unknown().nullish(),
  "fetchTswtzAsTimestamp": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AmazonRdsForOracleLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForOracle"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonRdsForLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureMySqlLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AzureMySqlLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMySql"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureMySqlLinkedServiceTypePropertiesCreate.nullish(),
});

const MySqlLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "driverVersion": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "sslMode": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "allowZeroDateTime": z.unknown().nullish(),
  "connectionTimeout": z.unknown().nullish(),
  "convertZeroDateTime": z.unknown().nullish(),
  "guidFormat": z.unknown().nullish(),
  "sslCert": z.unknown().nullish(),
  "sslKey": z.unknown().nullish(),
  "treatTinyAsBoolean": z.unknown().nullish(),
});

const MySqlLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MySql"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MySqlLinkedServiceTypePropertiesCreate.nullish(),
});

const PostgreSqlLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const PostgreSqlLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSql"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": PostgreSqlLinkedServiceTypePropertiesCreate.nullish(),
});

const PostgreSqlV2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "sslMode": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "pooling": z.unknown().nullish(),
  "connectionTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "sslCertificate": z.unknown().nullish(),
  "sslKey": z.unknown().nullish(),
  "sslPassword": z.unknown().nullish(),
  "readBufferSize": z.unknown().nullish(),
  "logParameters": z.unknown().nullish(),
  "timezone": z.unknown().nullish(),
  "encoding": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const PostgreSqlV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSqlV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": PostgreSqlV2LinkedServiceTypePropertiesCreate.nullish(),
});

const SybaseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SybaseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Sybase"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SybaseLinkedServiceTypePropertiesCreate.nullish(),
});

const Db2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "packageCollection": z.unknown().nullish(),
  "certificateCommonName": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const Db2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Db2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": Db2LinkedServiceTypePropertiesCreate.nullish(),
});

const TeradataLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "sslMode": z.unknown().nullish(),
  "portNumber": z.unknown().nullish(),
  "httpsPortNumber": z.unknown().nullish(),
  "useDataEncryption": z.unknown().nullish(),
  "characterSet": z.unknown().nullish(),
  "maxRespSize": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const TeradataLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Teradata"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": TeradataLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureMLLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "mlEndpoint": z.unknown().nullish(),
  "apiKey": SecretBaseCreate.nullish(),
  "updateResourceEndpoint": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "authentication": z.unknown().nullish(),
});

const AzureMLLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureML"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureMLLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureMLServiceLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "subscriptionId": z.unknown().nullish(),
  "resourceGroupName": z.unknown().nullish(),
  "mlWorkspaceName": z.unknown().nullish(),
  "authentication": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AzureMLServiceLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMLService"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureMLServiceLinkedServiceTypePropertiesCreate.nullish(),
});

const OdbcLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "credential": SecretBaseCreate.nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const OdbcLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Odbc"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": OdbcLinkedServiceTypePropertiesCreate.nullish(),
});

const InformixLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "credential": SecretBaseCreate.nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const InformixLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Informix"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": InformixLinkedServiceTypePropertiesCreate.nullish(),
});

const MicrosoftAccessLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "credential": SecretBaseCreate.nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const MicrosoftAccessLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MicrosoftAccess"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MicrosoftAccessLinkedServiceTypePropertiesCreate.nullish(),
});

const HdfsLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const HdfsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Hdfs"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HdfsLinkedServiceTypePropertiesCreate.nullish(),
});

const ODataLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "authHeaders": z.unknown().nullish(),
  "tenant": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "aadResourceId": z.unknown().nullish(),
  "aadServicePrincipalCredentialType": z.string().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalEmbeddedCert": SecretBaseCreate.nullish(),
  "servicePrincipalEmbeddedCertPassword": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ODataLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OData"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ODataLinkedServiceTypePropertiesCreate.nullish(),
});

const WebAnonymousAuthenticationCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.literal("Anonymous"),
});

const WebBasicAuthenticationCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.literal("Basic"),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const WebClientCertificateAuthenticationCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.literal("ClientCertificate"),
  "pfx": SecretBaseCreate.nullish(),
  "password": SecretBaseCreate.nullish(),
});

const WebLinkedServiceTypePropertiesCreate: z.ZodType = z.union([
  WebAnonymousAuthenticationCreate,
  WebBasicAuthenticationCreate,
  WebClientCertificateAuthenticationCreate,
  z.object({
    "url": z.unknown().nullish(),
    "authenticationType": z.string().nullish(),
  }),
]);

const WebLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Web"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": WebLinkedServiceTypePropertiesCreate.nullish(),
});

const CassandraLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const CassandraLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Cassandra"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": CassandraLinkedServiceTypePropertiesCreate.nullish(),
});

const MongoDbLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "databaseName": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "authSource": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "enableSsl": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const MongoDbLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDb"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MongoDbLinkedServiceTypePropertiesCreate.nullish(),
});

const MongoDbAtlasLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "driverVersion": z.unknown().nullish(),
});

const MongoDbAtlasLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbAtlas"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MongoDbAtlasLinkedServiceTypePropertiesCreate.nullish(),
});

const MongoDbV2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "database": z.unknown().nullish(),
});

const MongoDbV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MongoDbV2LinkedServiceTypePropertiesCreate.nullish(),
});

const CosmosDbMongoDbApiLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "isServerVersionAbove32": z.unknown().nullish(),
    "connectionString": z.unknown().nullish(),
    "database": z.unknown().nullish(),
  },
);

const CosmosDbMongoDbApiLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbMongoDbApi"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": CosmosDbMongoDbApiLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureDataLakeStoreLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "dataLakeStoreUri": z.unknown().nullish(),
    "servicePrincipalId": z.unknown().nullish(),
    "servicePrincipalKey": SecretBaseCreate.nullish(),
    "tenant": z.unknown().nullish(),
    "azureCloudType": z.unknown().nullish(),
    "accountName": z.unknown().nullish(),
    "subscriptionId": z.unknown().nullish(),
    "resourceGroupName": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
    "credential": CredentialReferenceCreate.nullish(),
  },
);

const AzureDataLakeStoreLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStore"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureDataLakeStoreLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureBlobFSLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "accountKey": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "sasUri": z.unknown().nullish(),
  "sasToken": SecretBaseCreate.nullish(),
});

const AzureBlobFSLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFS"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureBlobFSLinkedServiceTypePropertiesCreate.nullish(),
});

const Office365LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "office365TenantId": z.unknown().nullish(),
  "servicePrincipalTenantId": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalEmbeddedCert": SecretBaseCreate.nullish(),
  "servicePrincipalEmbeddedCertPassword": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const Office365LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Office365"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": Office365LinkedServiceTypePropertiesCreate.nullish(),
});

const SalesforceLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "environmentUrl": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "securityToken": SecretBaseCreate.nullish(),
  "apiVersion": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SalesforceLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Salesforce"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SalesforceLinkedServiceTypePropertiesCreate.nullish(),
});

const SalesforceServiceCloudLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "environmentUrl": z.unknown().nullish(),
    "username": z.unknown().nullish(),
    "password": SecretBaseCreate.nullish(),
    "securityToken": SecretBaseCreate.nullish(),
    "apiVersion": z.unknown().nullish(),
    "extendedProperties": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const SalesforceServiceCloudLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloud"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SalesforceServiceCloudLinkedServiceTypePropertiesCreate
    .nullish(),
});

const SapCloudForCustomerLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "url": z.unknown().nullish(),
    "username": z.unknown().nullish(),
    "password": SecretBaseCreate.nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const SapCloudForCustomerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapCloudForCustomer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapCloudForCustomerLinkedServiceTypePropertiesCreate
    .nullish(),
});

const SapEccLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapEccLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapEcc"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapEccLinkedServiceTypePropertiesCreate.nullish(),
});

const SapOpenHubLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "systemNumber": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "language": z.unknown().nullish(),
  "systemId": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "messageServer": z.unknown().nullish(),
  "messageServerService": z.unknown().nullish(),
  "logonGroup": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapOpenHubLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOpenHub"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapOpenHubLinkedServiceTypePropertiesCreate.nullish(),
});

const SapOdpLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "systemNumber": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "language": z.unknown().nullish(),
  "systemId": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "messageServer": z.unknown().nullish(),
  "messageServerService": z.unknown().nullish(),
  "sncMode": z.unknown().nullish(),
  "sncMyName": z.unknown().nullish(),
  "sncPartnerName": z.unknown().nullish(),
  "sncLibraryPath": z.unknown().nullish(),
  "sncQop": z.unknown().nullish(),
  "x509CertificatePath": z.unknown().nullish(),
  "logonGroup": z.unknown().nullish(),
  "subscriberName": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapOdpLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOdp"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapOdpLinkedServiceTypePropertiesCreate.nullish(),
});

const RestServiceLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "authHeaders": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "aadResourceId": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "tokenEndpoint": z.unknown().nullish(),
  "resource": z.unknown().nullish(),
  "scope": z.unknown().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalEmbeddedCert": SecretBaseCreate.nullish(),
  "servicePrincipalEmbeddedCertPassword": SecretBaseCreate.nullish(),
});

const RestServiceLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("RestService"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": RestServiceLinkedServiceTypePropertiesCreate.nullish(),
});

const TeamDeskLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.string().nullish(),
  "url": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const TeamDeskLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("TeamDesk"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": TeamDeskLinkedServiceTypePropertiesCreate.nullish(),
});

const QuickbaseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "userToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const QuickbaseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Quickbase"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": QuickbaseLinkedServiceTypePropertiesCreate.nullish(),
});

const SmartsheetLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SmartsheetLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Smartsheet"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SmartsheetLinkedServiceTypePropertiesCreate.nullish(),
});

const ZendeskLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.string().nullish(),
  "url": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ZendeskLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Zendesk"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ZendeskLinkedServiceTypePropertiesCreate.nullish(),
});

const DataworldLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const DataworldLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Dataworld"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": DataworldLinkedServiceTypePropertiesCreate.nullish(),
});

const AppFiguresLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "clientKey": SecretBaseCreate.nullish(),
});

const AppFiguresLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AppFigures"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AppFiguresLinkedServiceTypePropertiesCreate.nullish(),
});

const AsanaLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AsanaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Asana"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AsanaLinkedServiceTypePropertiesCreate.nullish(),
});

const TwilioLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const TwilioLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Twilio"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": TwilioLinkedServiceTypePropertiesCreate.nullish(),
});

const GoogleSheetsLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "apiToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const GoogleSheetsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleSheets"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GoogleSheetsLinkedServiceTypePropertiesCreate.nullish(),
});

const AmazonS3LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.unknown().nullish(),
  "accessKeyId": z.unknown().nullish(),
  "secretAccessKey": SecretBaseCreate.nullish(),
  "serviceUrl": z.unknown().nullish(),
  "sessionToken": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AmazonS3LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonS3LinkedServiceTypePropertiesCreate.nullish(),
});

const AmazonRedshiftLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "database": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AmazonRedshiftLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRedshift"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonRedshiftLinkedServiceTypePropertiesCreate.nullish(),
});

const CustomDataSourceLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CustomDataSource"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": z.unknown().nullish(),
});

const AzureSearchLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "key": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AzureSearchLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSearch"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureSearchLinkedServiceTypePropertiesCreate.nullish(),
});

const HttpLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "authHeaders": z.unknown().nullish(),
  "embeddedCertData": z.unknown().nullish(),
  "certThumbprint": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
});

const HttpLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HttpServer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HttpLinkedServiceTypePropertiesCreate.nullish(),
});

const FtpServerLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "enableSsl": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
});

const FtpServerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("FtpServer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": FtpServerLinkedServiceTypePropertiesCreate.nullish(),
});

const SftpServerLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "privateKeyPath": z.unknown().nullish(),
  "privateKeyContent": SecretBaseCreate.nullish(),
  "passPhrase": SecretBaseCreate.nullish(),
  "skipHostKeyValidation": z.unknown().nullish(),
  "hostKeyFingerprint": z.unknown().nullish(),
});

const SftpServerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Sftp"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SftpServerLinkedServiceTypePropertiesCreate.nullish(),
});

const SapBWLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "systemNumber": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapBWLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapBW"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapBWLinkedServiceTypePropertiesCreate.nullish(),
});

const SapHanaLinkedServicePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapHanaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapHana"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapHanaLinkedServicePropertiesCreate.nullish(),
});

const AmazonMWSLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "marketplaceID": z.unknown().nullish(),
  "sellerID": z.unknown().nullish(),
  "mwsAuthToken": SecretBaseCreate.nullish(),
  "accessKeyId": z.unknown().nullish(),
  "secretKey": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AmazonMWSLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonMWS"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AmazonMWSLinkedServiceTypePropertiesCreate.nullish(),
});

const AzurePostgreSqlLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "sslMode": z.unknown().nullish(),
  "timeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
  "trustServerCertificate": z.unknown().nullish(),
  "readBufferSize": z.unknown().nullish(),
  "timezone": z.unknown().nullish(),
  "encoding": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalEmbeddedCert": SecretBaseCreate.nullish(),
  "servicePrincipalEmbeddedCertPassword": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "azureCloudType": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzurePostgreSqlLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzurePostgreSql"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzurePostgreSqlLinkedServiceTypePropertiesCreate.nullish(),
});

const ConcurLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ConcurLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Concur"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ConcurLinkedServiceTypePropertiesCreate.nullish(),
});

const CouchbaseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "credString": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const CouchbaseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Couchbase"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": CouchbaseLinkedServiceTypePropertiesCreate.nullish(),
});

const DrillLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "pwd": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const DrillLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Drill"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": DrillLinkedServiceTypePropertiesCreate.nullish(),
});

const EloquaLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const EloquaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Eloqua"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": EloquaLinkedServiceTypePropertiesCreate.nullish(),
});

const GoogleBigQueryLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "project": z.unknown().nullish(),
  "additionalProjects": z.unknown().nullish(),
  "requestGoogleDriveScope": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "refreshToken": SecretBaseCreate.nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "email": z.unknown().nullish(),
  "keyFilePath": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const GoogleBigQueryLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQuery"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GoogleBigQueryLinkedServiceTypePropertiesCreate.nullish(),
});

const GoogleBigQueryV2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "projectId": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "refreshToken": SecretBaseCreate.nullish(),
  "keyFileContent": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const GoogleBigQueryV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQueryV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GoogleBigQueryV2LinkedServiceTypePropertiesCreate.nullish(),
});

const GreenplumLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "pwd": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "sslMode": z.unknown().nullish(),
  "connectionTimeout": z.unknown().nullish(),
  "commandTimeout": z.unknown().nullish(),
});

const GreenplumLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Greenplum"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GreenplumLinkedServiceTypePropertiesCreate.nullish(),
});

const HBaseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "httpPath": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "enableSsl": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const HBaseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HBase"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HBaseLinkedServiceTypePropertiesCreate.nullish(),
});

const HiveLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "serverType": z.string().nullish(),
  "thriftTransportProtocol": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "serviceDiscoveryMode": z.unknown().nullish(),
  "zooKeeperNameSpace": z.unknown().nullish(),
  "useNativeQuery": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "httpPath": z.unknown().nullish(),
  "enableSsl": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const HiveLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Hive"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HiveLinkedServiceTypePropertiesCreate.nullish(),
});

const HubspotLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "refreshToken": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const HubspotLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Hubspot"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HubspotLinkedServiceTypePropertiesCreate.nullish(),
});

const ImpalaLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "thriftTransportProtocol": z.string().nullish(),
  "enableSsl": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ImpalaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Impala"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ImpalaLinkedServiceTypePropertiesCreate.nullish(),
});

const JiraLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const JiraLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Jira"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": JiraLinkedServiceTypePropertiesCreate.nullish(),
});

const MagentoLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const MagentoLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Magento"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MagentoLinkedServiceTypePropertiesCreate.nullish(),
});

const MariaDBLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "driverVersion": z.unknown().nullish(),
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "username": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "sslMode": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const MariaDBLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MariaDB"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MariaDBLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureMariaDBLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "pwd": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const AzureMariaDBLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMariaDB"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureMariaDBLinkedServiceTypePropertiesCreate.nullish(),
});

const MarketoLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const MarketoLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Marketo"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": MarketoLinkedServiceTypePropertiesCreate.nullish(),
});

const PaypalLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const PaypalLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Paypal"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": PaypalLinkedServiceTypePropertiesCreate.nullish(),
});

const PhoenixLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "httpPath": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "enableSsl": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const PhoenixLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Phoenix"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": PhoenixLinkedServiceTypePropertiesCreate.nullish(),
});

const PrestoLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "serverVersion": z.unknown().nullish(),
  "catalog": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "enableSsl": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "timeZoneID": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const PrestoLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Presto"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": PrestoLinkedServiceTypePropertiesCreate.nullish(),
});

const QuickBooksLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "endpoint": z.unknown().nullish(),
  "companyId": z.unknown().nullish(),
  "consumerKey": z.unknown().nullish(),
  "consumerSecret": SecretBaseCreate.nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "accessTokenSecret": SecretBaseCreate.nullish(),
  "refreshToken": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const QuickBooksLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("QuickBooks"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": QuickBooksLinkedServiceTypePropertiesCreate.nullish(),
});

const ServiceNowLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ServiceNowLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNow"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ServiceNowLinkedServiceTypePropertiesCreate.nullish(),
});

const ShopifyLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ShopifyLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Shopify"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ShopifyLinkedServiceTypePropertiesCreate.nullish(),
});

const SparkLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "host": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "serverType": z.string().nullish(),
  "thriftTransportProtocol": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "httpPath": z.unknown().nullish(),
  "enableSsl": z.unknown().nullish(),
  "enableServerCertificateValidation": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "allowHostNameCNMismatch": z.unknown().nullish(),
  "allowSelfSignedServerCert": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SparkLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Spark"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SparkLinkedServiceTypePropertiesCreate.nullish(),
});

const SquareLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "host": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "redirectUri": z.unknown().nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SquareLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Square"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SquareLinkedServiceTypePropertiesCreate.nullish(),
});

const XeroLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "host": z.unknown().nullish(),
  "consumerKey": SecretBaseCreate.nullish(),
  "privateKey": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const XeroLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Xero"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": XeroLinkedServiceTypePropertiesCreate.nullish(),
});

const ZohoLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "endpoint": z.unknown().nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ZohoLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Zoho"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ZohoLinkedServiceTypePropertiesCreate.nullish(),
});

const VerticaLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "uid": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "pwd": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const VerticaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Vertica"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": VerticaLinkedServiceTypePropertiesCreate.nullish(),
});

const NetezzaLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "server": z.unknown().nullish(),
  "port": z.unknown().nullish(),
  "uid": z.unknown().nullish(),
  "database": z.unknown().nullish(),
  "securityLevel": z.string().nullish(),
  "pwd": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const NetezzaLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Netezza"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": NetezzaLinkedServiceTypePropertiesCreate.nullish(),
});

const SalesforceMarketingCloudLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "connectionProperties": z.unknown().nullish(),
    "clientId": z.unknown().nullish(),
    "clientSecret": SecretBaseCreate.nullish(),
    "useEncryptedEndpoints": z.unknown().nullish(),
    "useHostVerification": z.unknown().nullish(),
    "usePeerVerification": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const SalesforceMarketingCloudLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceMarketingCloud"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SalesforceMarketingCloudLinkedServiceTypePropertiesCreate
    .nullish(),
});

const ScriptActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uri": z.string().nullish(),
  "roles": z.unknown().nullish(),
  "parameters": z.string().nullish(),
});

const HDInsightOnDemandLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "clusterSize": z.unknown().nullish(),
  "timeToLive": z.unknown().nullish(),
  "version": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "hostSubscriptionId": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "clusterResourceGroup": z.unknown().nullish(),
  "clusterResourceGroupAuthType": z.string().nullish(),
  "clusterNamePrefix": z.unknown().nullish(),
  "clusterUserName": z.unknown().nullish(),
  "clusterPassword": SecretBaseCreate.nullish(),
  "clusterSshUserName": z.unknown().nullish(),
  "clusterSshPassword": SecretBaseCreate.nullish(),
  "additionalLinkedServiceNames": z.array(LinkedServiceReferenceCreate)
    .nullish(),
  "hcatalogLinkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "clusterType": z.unknown().nullish(),
  "sparkVersion": z.unknown().nullish(),
  "coreConfiguration": z.unknown().nullish(),
  "hBaseConfiguration": z.unknown().nullish(),
  "hdfsConfiguration": z.unknown().nullish(),
  "hiveConfiguration": z.unknown().nullish(),
  "mapReduceConfiguration": z.unknown().nullish(),
  "oozieConfiguration": z.unknown().nullish(),
  "stormConfiguration": z.unknown().nullish(),
  "yarnConfiguration": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "headNodeSize": z.unknown().nullish(),
  "dataNodeSize": z.unknown().nullish(),
  "zookeeperNodeSize": z.unknown().nullish(),
  "scriptActions": z.array(ScriptActionCreate).nullish(),
  "virtualNetworkId": z.unknown().nullish(),
  "subnetName": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const HDInsightOnDemandLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HDInsightOnDemand"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": HDInsightOnDemandLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureDataLakeAnalyticsLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "accountName": z.unknown().nullish(),
    "servicePrincipalId": z.unknown().nullish(),
    "servicePrincipalKey": SecretBaseCreate.nullish(),
    "tenant": z.unknown().nullish(),
    "subscriptionId": z.unknown().nullish(),
    "resourceGroupName": z.unknown().nullish(),
    "dataLakeAnalyticsUri": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const AzureDataLakeAnalyticsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeAnalytics"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureDataLakeAnalyticsLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureDatabricksLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "domain": z.unknown().nullish(),
  "accessToken": SecretBaseCreate.nullish(),
  "authentication": z.unknown().nullish(),
  "workspaceResourceId": z.unknown().nullish(),
  "existingClusterId": z.unknown().nullish(),
  "instancePoolId": z.unknown().nullish(),
  "newClusterVersion": z.unknown().nullish(),
  "newClusterNumOfWorker": z.unknown().nullish(),
  "newClusterNodeType": z.unknown().nullish(),
  "newClusterSparkConf": z.record(z.string(), z.unknown().nullable()).nullish(),
  "newClusterSparkEnvVars": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "newClusterCustomTags": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "newClusterLogDestination": z.unknown().nullish(),
  "newClusterDriverNodeType": z.unknown().nullish(),
  "newClusterInitScripts": z.unknown().nullish(),
  "newClusterEnableElasticDisk": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "policyId": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "dataSecurityMode": z.unknown().nullish(),
});

const AzureDatabricksLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricks"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureDatabricksLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureDatabricksDetltaLakeLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "domain": z.unknown().nullish(),
    "accessToken": SecretBaseCreate.nullish(),
    "clusterId": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
    "credential": CredentialReferenceCreate.nullish(),
    "workspaceResourceId": z.unknown().nullish(),
  });

const AzureDatabricksDeltaLakeLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLake"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureDatabricksDetltaLakeLinkedServiceTypePropertiesCreate
    .nullish(),
});

const ResponsysLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "useEncryptedEndpoints": z.unknown().nullish(),
  "useHostVerification": z.unknown().nullish(),
  "usePeerVerification": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ResponsysLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Responsys"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ResponsysLinkedServiceTypePropertiesCreate.nullish(),
});

const DynamicsAXLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "url": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "aadResourceId": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const DynamicsAXLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsAX"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": DynamicsAXLinkedServiceTypePropertiesCreate.nullish(),
});

const OracleServiceCloudLinkedServiceTypePropertiesCreate: z.ZodType = z.object(
  {
    "host": z.unknown().nullish(),
    "username": z.unknown().nullish(),
    "password": SecretBaseCreate.nullish(),
    "useEncryptedEndpoints": z.unknown().nullish(),
    "useHostVerification": z.unknown().nullish(),
    "usePeerVerification": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  },
);

const OracleServiceCloudLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleServiceCloud"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": OracleServiceCloudLinkedServiceTypePropertiesCreate
    .nullish(),
});

const GoogleAdWordsLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionProperties": z.unknown().nullish(),
  "clientCustomerID": z.unknown().nullish(),
  "developerToken": SecretBaseCreate.nullish(),
  "authenticationType": z.string().nullish(),
  "refreshToken": SecretBaseCreate.nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "email": z.unknown().nullish(),
  "keyFilePath": z.unknown().nullish(),
  "trustedCertPath": z.unknown().nullish(),
  "useSystemTrustStore": z.unknown().nullish(),
  "privateKey": SecretBaseCreate.nullish(),
  "loginCustomerID": z.unknown().nullish(),
  "googleAdsApiVersion": z.unknown().nullish(),
  "supportLegacyDataTypes": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const GoogleAdWordsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleAdWords"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": GoogleAdWordsLinkedServiceTypePropertiesCreate.nullish(),
});

const SapTableLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "server": z.unknown().nullish(),
  "systemNumber": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "language": z.unknown().nullish(),
  "systemId": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "messageServer": z.unknown().nullish(),
  "messageServerService": z.unknown().nullish(),
  "sncMode": z.unknown().nullish(),
  "sncMyName": z.unknown().nullish(),
  "sncPartnerName": z.unknown().nullish(),
  "sncLibraryPath": z.unknown().nullish(),
  "sncQop": z.unknown().nullish(),
  "logonGroup": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SapTableLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapTable"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SapTableLinkedServiceTypePropertiesCreate.nullish(),
});

const AzureDataExplorerLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "database": z.unknown().nullish(),
  "tenant": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const AzureDataExplorerLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataExplorer"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureDataExplorerLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureFunctionLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "functionAppUrl": z.unknown().nullish(),
  "functionKey": SecretBaseCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
  "resourceId": z.unknown().nullish(),
  "authentication": z.unknown().nullish(),
});

const AzureFunctionLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFunction"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureFunctionLinkedServiceTypePropertiesCreate.nullish(),
});

const SnowflakeLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "connectionString": z.unknown().nullish(),
  "password": AzureKeyVaultSecretReferenceCreate.nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SnowflakeLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Snowflake"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SnowflakeLinkedServiceTypePropertiesCreate.nullish(),
});

const SnowflakeLinkedV2ServiceTypePropertiesCreate: z.ZodType = z.object({
  "accountIdentifier": z.unknown().nullish(),
  "user": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "database": z.unknown().nullish(),
  "warehouse": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "tenantId": z.unknown().nullish(),
  "scope": z.unknown().nullish(),
  "privateKey": SecretBaseCreate.nullish(),
  "privateKeyPassphrase": SecretBaseCreate.nullish(),
  "role": z.unknown().nullish(),
  "host": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "useUtcTimestamps": z.unknown().nullish(),
});

const SnowflakeV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SnowflakeLinkedV2ServiceTypePropertiesCreate.nullish(),
});

const SharePointOnlineListLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "siteUrl": z.unknown().nullish(),
    "tenantId": z.unknown().nullish(),
    "servicePrincipalId": z.unknown().nullish(),
    "servicePrincipalKey": SecretBaseCreate.nullish(),
    "servicePrincipalCredentialType": z.unknown().nullish(),
    "servicePrincipalEmbeddedCert": SecretBaseCreate.nullish(),
    "servicePrincipalEmbeddedCertPassword": SecretBaseCreate.nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const SharePointOnlineListLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SharePointOnlineList"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SharePointOnlineListLinkedServiceTypePropertiesCreate
    .nullish(),
});

const AzureSynapseArtifactsLinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "endpoint": z.unknown().nullish(),
    "authentication": z.unknown().nullish(),
    "workspaceResourceId": z.unknown().nullish(),
  });

const AzureSynapseArtifactsLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSynapseArtifacts"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": AzureSynapseArtifactsLinkedServiceTypePropertiesCreate
    .nullish(),
});

const LakeHouseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "workspaceId": z.unknown().nullish(),
  "artifactId": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const LakeHouseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Lakehouse"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": LakeHouseLinkedServiceTypePropertiesCreate.nullish(),
});

const SalesforceV2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "environmentUrl": z.unknown().nullish(),
  "authenticationType": z.unknown().nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "apiVersion": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const SalesforceV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SalesforceV2LinkedServiceTypePropertiesCreate.nullish(),
});

const SalesforceServiceCloudV2LinkedServiceTypePropertiesCreate: z.ZodType = z
  .object({
    "environmentUrl": z.unknown().nullish(),
    "authenticationType": z.unknown().nullish(),
    "clientId": z.unknown().nullish(),
    "clientSecret": SecretBaseCreate.nullish(),
    "apiVersion": z.unknown().nullish(),
    "encryptedCredential": z.string().nullish(),
  });

const SalesforceServiceCloudV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": SalesforceServiceCloudV2LinkedServiceTypePropertiesCreate
    .nullish(),
});

const WarehouseLinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "artifactId": z.unknown().nullish(),
  "endpoint": z.unknown().nullish(),
  "workspaceId": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "servicePrincipalId": z.unknown().nullish(),
  "servicePrincipalKey": SecretBaseCreate.nullish(),
  "tenant": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
  "servicePrincipalCredentialType": z.unknown().nullish(),
  "servicePrincipalCredential": SecretBaseCreate.nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const WarehouseLinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Warehouse"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": WarehouseLinkedServiceTypePropertiesCreate.nullish(),
});

const ServiceNowV2LinkedServiceTypePropertiesCreate: z.ZodType = z.object({
  "endpoint": z.unknown().nullish(),
  "authenticationType": z.string().nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "clientId": z.unknown().nullish(),
  "clientSecret": SecretBaseCreate.nullish(),
  "grantType": z.unknown().nullish(),
  "encryptedCredential": z.string().nullish(),
});

const ServiceNowV2LinkedServiceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNowV2"),
  "version": z.string().nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "description": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "typeProperties": ServiceNowV2LinkedServiceTypePropertiesCreate.nullish(),
});

const LinkedServiceCreate: z.ZodType = z.union([
  AzureStorageLinkedServiceCreate,
  AzureBlobStorageLinkedServiceCreate,
  AzureTableStorageLinkedServiceCreate,
  AzureSqlDWLinkedServiceCreate,
  SqlServerLinkedServiceCreate,
  AmazonRdsForSqlServerLinkedServiceCreate,
  AzureSqlDatabaseLinkedServiceCreate,
  AzureSqlMILinkedServiceCreate,
  AzureBatchLinkedServiceCreate,
  AzureKeyVaultLinkedServiceCreate,
  CosmosDbLinkedServiceCreate,
  DynamicsLinkedServiceCreate,
  DynamicsCrmLinkedServiceCreate,
  CommonDataServiceForAppsLinkedServiceCreate,
  HDInsightLinkedServiceCreate,
  FileServerLinkedServiceCreate,
  AzureFileStorageLinkedServiceCreate,
  AmazonS3CompatibleLinkedServiceCreate,
  OracleCloudStorageLinkedServiceCreate,
  GoogleCloudStorageLinkedServiceCreate,
  OracleLinkedServiceCreate,
  AmazonRdsForOracleLinkedServiceCreate,
  AzureMySqlLinkedServiceCreate,
  MySqlLinkedServiceCreate,
  PostgreSqlLinkedServiceCreate,
  PostgreSqlV2LinkedServiceCreate,
  SybaseLinkedServiceCreate,
  Db2LinkedServiceCreate,
  TeradataLinkedServiceCreate,
  AzureMLLinkedServiceCreate,
  AzureMLServiceLinkedServiceCreate,
  OdbcLinkedServiceCreate,
  InformixLinkedServiceCreate,
  MicrosoftAccessLinkedServiceCreate,
  HdfsLinkedServiceCreate,
  ODataLinkedServiceCreate,
  WebLinkedServiceCreate,
  CassandraLinkedServiceCreate,
  MongoDbLinkedServiceCreate,
  MongoDbAtlasLinkedServiceCreate,
  MongoDbV2LinkedServiceCreate,
  CosmosDbMongoDbApiLinkedServiceCreate,
  AzureDataLakeStoreLinkedServiceCreate,
  AzureBlobFSLinkedServiceCreate,
  Office365LinkedServiceCreate,
  SalesforceLinkedServiceCreate,
  SalesforceServiceCloudLinkedServiceCreate,
  SapCloudForCustomerLinkedServiceCreate,
  SapEccLinkedServiceCreate,
  SapOpenHubLinkedServiceCreate,
  SapOdpLinkedServiceCreate,
  RestServiceLinkedServiceCreate,
  TeamDeskLinkedServiceCreate,
  QuickbaseLinkedServiceCreate,
  SmartsheetLinkedServiceCreate,
  ZendeskLinkedServiceCreate,
  DataworldLinkedServiceCreate,
  AppFiguresLinkedServiceCreate,
  AsanaLinkedServiceCreate,
  TwilioLinkedServiceCreate,
  GoogleSheetsLinkedServiceCreate,
  AmazonS3LinkedServiceCreate,
  AmazonRedshiftLinkedServiceCreate,
  CustomDataSourceLinkedServiceCreate,
  AzureSearchLinkedServiceCreate,
  HttpLinkedServiceCreate,
  FtpServerLinkedServiceCreate,
  SftpServerLinkedServiceCreate,
  SapBWLinkedServiceCreate,
  SapHanaLinkedServiceCreate,
  AmazonMWSLinkedServiceCreate,
  AzurePostgreSqlLinkedServiceCreate,
  ConcurLinkedServiceCreate,
  CouchbaseLinkedServiceCreate,
  DrillLinkedServiceCreate,
  EloquaLinkedServiceCreate,
  GoogleBigQueryLinkedServiceCreate,
  GoogleBigQueryV2LinkedServiceCreate,
  GreenplumLinkedServiceCreate,
  HBaseLinkedServiceCreate,
  HiveLinkedServiceCreate,
  HubspotLinkedServiceCreate,
  ImpalaLinkedServiceCreate,
  JiraLinkedServiceCreate,
  MagentoLinkedServiceCreate,
  MariaDBLinkedServiceCreate,
  AzureMariaDBLinkedServiceCreate,
  MarketoLinkedServiceCreate,
  PaypalLinkedServiceCreate,
  PhoenixLinkedServiceCreate,
  PrestoLinkedServiceCreate,
  QuickBooksLinkedServiceCreate,
  ServiceNowLinkedServiceCreate,
  ShopifyLinkedServiceCreate,
  SparkLinkedServiceCreate,
  SquareLinkedServiceCreate,
  XeroLinkedServiceCreate,
  ZohoLinkedServiceCreate,
  VerticaLinkedServiceCreate,
  NetezzaLinkedServiceCreate,
  SalesforceMarketingCloudLinkedServiceCreate,
  HDInsightOnDemandLinkedServiceCreate,
  AzureDataLakeAnalyticsLinkedServiceCreate,
  AzureDatabricksLinkedServiceCreate,
  AzureDatabricksDeltaLakeLinkedServiceCreate,
  ResponsysLinkedServiceCreate,
  DynamicsAXLinkedServiceCreate,
  OracleServiceCloudLinkedServiceCreate,
  GoogleAdWordsLinkedServiceCreate,
  SapTableLinkedServiceCreate,
  AzureDataExplorerLinkedServiceCreate,
  AzureFunctionLinkedServiceCreate,
  SnowflakeLinkedServiceCreate,
  SnowflakeV2LinkedServiceCreate,
  SharePointOnlineListLinkedServiceCreate,
  AzureSynapseArtifactsLinkedServiceCreate,
  LakeHouseLinkedServiceCreate,
  SalesforceV2LinkedServiceCreate,
  SalesforceServiceCloudV2LinkedServiceCreate,
  WarehouseLinkedServiceCreate,
  ServiceNowV2LinkedServiceCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "version": z.string().nullish(),
    "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
    "description": z.string().nullish(),
    "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
      .nullish(),
    "annotations": z.array(z.unknown()).nullish(),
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

const IntegrationRuntimeReference = z.looseObject({
  "type": z.string().describe("Type of integration runtime.").nullish(),
  "referenceName": z.string().describe("Reference integration runtime name.")
    .nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for integration runtime.",
  ).nullish(),
});

const ParameterSpecification = z.looseObject({
  "type": z.string().describe("Parameter type.").nullish(),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const LinkedService = z.looseObject({
  "type": z.string().describe("Type of linked service.").nullish(),
  "version": z.string().describe("Version of the linked service.").nullish(),
  "connectVia": IntegrationRuntimeReference.describe(
    "The integration runtime reference.",
  ).nullish(),
  "description": z.string().describe("Linked service description.").nullish(),
  "parameters": z.record(z.string(), ParameterSpecification.nullable())
    .describe("Parameters for linked service.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the linked service.",
  ).nullish(),
});

const LinkedServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The linked service name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LinkedService.describe("Properties of linked service.")
    .nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LinkedServiceCreate.nullish(),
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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "name": z.string().describe(
    "Name of the factory-linkedservice (path parameter linkedServiceName).",
  ).optional(),
  "properties": LinkedServiceInput.describe("Properties of linked service.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/linkedservices. Registered at `@swamp/azure/datafactory/factory-linkedservice`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-linkedservice",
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
        "Microsoft.DataFactory/factories/linkedservices as last read from Azure",
      schema: LinkedServiceResource,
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
        "A factory-linkedservice found by list, named from its ARM ID",
      schema: LinkedServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-linkedservice, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the linkedService entity.  Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
        ).optional(),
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
      description: "Gets a linked service.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the linked service entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-linkedservice is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the linked service entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a linked service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-linkedservice resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
      arguments: z.object({
        listOperation: z.enum(["listByFactory"]).default("listByFactory")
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
