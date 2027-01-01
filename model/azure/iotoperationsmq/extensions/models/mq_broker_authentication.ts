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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-broker-authentication
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/authentication.
 *
 * MQ broker/authentication resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication/{authenticationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication/{authenticationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication/{authenticationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication/{authenticationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByBrokerResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/broker/authentication",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authentication/{authenticationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "brokerName": "brokerName",
      "authenticationName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const KeyVaultCredentialsPropertiesInput = z.object({
  "servicePrincipalLocalSecretName": z.string().describe(
    "KeyVault service principal local secret name.",
  ),
});

const KeyVaultConnectionPropertiesInput = z.object({
  "credentials": KeyVaultCredentialsPropertiesInput.describe(
    "KeyVault credentials.",
  ),
  "directoryId": z.string().describe("KeyVault directoryId."),
  "name": z.string().describe("KeyVault name."),
});

const KeyVaultSecretObjectInput = z.object({
  "name": z.string().describe("KeyVault secret name."),
  "version": z.string().describe("KeyVault secret version.").nullish(),
});

const KeyVaultCertificatePropertiesInput = z.object({
  "vault": KeyVaultConnectionPropertiesInput.describe("KeyVault properties."),
  "vaultCaChainSecret": KeyVaultSecretObjectInput.describe(
    "KeyVault CA chain secret details.",
  ).nullish(),
  "vaultCert": KeyVaultSecretObjectInput.describe(
    "KeyVault Cert secret details.",
  ),
});

const BrokerAuthenticatorCustomAuthX509Input = z.object({
  "keyVault": KeyVaultCertificatePropertiesInput.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const BrokerAuthenticatorCustomAuthInput = z.object({
  "x509": BrokerAuthenticatorCustomAuthX509Input.describe(
    "X509 Custom Auth type details.",
  ),
});

const BrokerAuthenticatorMethodCustomInput = z.object({
  "auth": BrokerAuthenticatorCustomAuthInput.describe(
    "Custom Broker Authentication Method.",
  ).nullish(),
  "caCertConfigMap": z.string().describe("CA cert config map to use.")
    .nullish(),
  "endpoint": z.string().describe("Endpoint to connect to."),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Configuration Headers to use.",
  ).nullish(),
});

const BrokerAuthenticatorMethodSatInput = z.object({
  "audiences": z.array(z.string()).describe("List of allowed audience."),
});

const BrokerAuthenticatorMethodSvidInput = z.object({
  "agentSocketPath": z.string().describe(
    "Mounted socket path for spiffe agent.",
  ),
  "identityMaxRetry": z.number().int().describe(
    "Maximum number of re-tries to fetch identity.",
  ).nullish(),
  "identityWaitRetryMs": z.number().int().describe(
    "Maximum time to wait before fetching identity again.",
  ).nullish(),
});

const KeyVaultSecretPropertiesInput = z.object({
  "vault": KeyVaultConnectionPropertiesInput.describe("KeyVault properties."),
  "vaultSecret": KeyVaultSecretObjectInput.describe("KeyVault secret details."),
});

const BrokerAuthenticatorMethodUsernamePasswordInput = z.object({
  "keyVault": KeyVaultSecretPropertiesInput.describe(
    "Keyvault username password secret properties.",
  ).nullish(),
  "secretName": z.string().describe(
    "Secret where username and password are stored.",
  ).nullish(),
});

const BrokerAuthenticatorMethodX509AttributesInput = z.object({
  "keyVault": KeyVaultSecretPropertiesInput.describe(
    "Keyvault x509 attributes secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where x509 attributes are stored.")
    .nullish(),
});

const BrokerAuthenticatorMethodX509Input = z.object({
  "attributes": BrokerAuthenticatorMethodX509AttributesInput.describe(
    "K8S Secret name to mount for username and password.",
  ).nullish(),
  "trustedClientCaCertConfigMap": z.string().describe(
    "Trusted client ca cert config map.",
  ).nullish(),
});

const BrokerAuthenticatorMethodsInput = z.object({
  "custom": BrokerAuthenticatorMethodCustomInput.describe(
    "Custom Authentication Method.",
  ).nullish(),
  "sat": BrokerAuthenticatorMethodSatInput.describe(
    "Service Account Token Method.",
  ).nullish(),
  "svid": BrokerAuthenticatorMethodSvidInput.describe(
    "Service Account Token Method.",
  ).nullish(),
  "usernamePassword": BrokerAuthenticatorMethodUsernamePasswordInput.describe(
    "UsernamePassword Method.",
  ).nullish(),
  "x509": BrokerAuthenticatorMethodX509Input.describe("X509 Method.").nullish(),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const KeyVaultCredentialsPropertiesCreate: z.ZodType = z.object({
  "servicePrincipalLocalSecretName": z.string().nullish(),
});

const KeyVaultConnectionPropertiesCreate: z.ZodType = z.object({
  "credentials": KeyVaultCredentialsPropertiesCreate.nullish(),
  "directoryId": z.string().nullish(),
  "name": z.string().nullish(),
});

const KeyVaultSecretObjectCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KeyVaultCertificatePropertiesCreate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesCreate.nullish(),
  "vaultCaChainSecret": KeyVaultSecretObjectCreate.nullish(),
  "vaultCert": KeyVaultSecretObjectCreate.nullish(),
});

const BrokerAuthenticatorCustomAuthX509Create: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorCustomAuthCreate: z.ZodType = z.object({
  "x509": BrokerAuthenticatorCustomAuthX509Create.nullish(),
});

const BrokerAuthenticatorMethodCustomCreate: z.ZodType = z.object({
  "auth": BrokerAuthenticatorCustomAuthCreate.nullish(),
  "caCertConfigMap": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
});

const BrokerAuthenticatorMethodSatCreate: z.ZodType = z.object({
  "audiences": z.array(z.string()).nullish(),
});

const BrokerAuthenticatorMethodSvidCreate: z.ZodType = z.object({
  "agentSocketPath": z.string().nullish(),
  "identityMaxRetry": z.number().int().nullish(),
  "identityWaitRetryMs": z.number().int().nullish(),
});

const KeyVaultSecretPropertiesCreate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesCreate.nullish(),
  "vaultSecret": KeyVaultSecretObjectCreate.nullish(),
});

const BrokerAuthenticatorMethodUsernamePasswordCreate: z.ZodType = z.object({
  "keyVault": KeyVaultSecretPropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorMethodX509AttributesCreate: z.ZodType = z.object({
  "keyVault": KeyVaultSecretPropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorMethodX509Create: z.ZodType = z.object({
  "attributes": BrokerAuthenticatorMethodX509AttributesCreate.nullish(),
  "trustedClientCaCertConfigMap": z.string().nullish(),
});

const BrokerAuthenticatorMethodsCreate: z.ZodType = z.object({
  "custom": BrokerAuthenticatorMethodCustomCreate.nullish(),
  "sat": BrokerAuthenticatorMethodSatCreate.nullish(),
  "svid": BrokerAuthenticatorMethodSvidCreate.nullish(),
  "usernamePassword": BrokerAuthenticatorMethodUsernamePasswordCreate.nullish(),
  "x509": BrokerAuthenticatorMethodX509Create.nullish(),
});

const BrokerAuthenticationPropertiesCreate: z.ZodType = z.object({
  "authenticationMethods": z.array(BrokerAuthenticatorMethodsCreate).nullish(),
  "listenerRef": z.array(z.string()).nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const KeyVaultCredentialsPropertiesUpdate: z.ZodType = z.object({
  "servicePrincipalLocalSecretName": z.string().nullish(),
});

const KeyVaultConnectionPropertiesUpdate: z.ZodType = z.object({
  "credentials": KeyVaultCredentialsPropertiesUpdate.nullish(),
  "directoryId": z.string().nullish(),
  "name": z.string().nullish(),
});

const KeyVaultSecretObjectUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KeyVaultCertificatePropertiesUpdate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesUpdate.nullish(),
  "vaultCaChainSecret": KeyVaultSecretObjectUpdate.nullish(),
  "vaultCert": KeyVaultSecretObjectUpdate.nullish(),
});

const BrokerAuthenticatorCustomAuthX509Update: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorCustomAuthUpdate: z.ZodType = z.object({
  "x509": BrokerAuthenticatorCustomAuthX509Update.nullish(),
});

const BrokerAuthenticatorMethodCustomUpdate: z.ZodType = z.object({
  "auth": BrokerAuthenticatorCustomAuthUpdate.nullish(),
  "caCertConfigMap": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
});

const BrokerAuthenticatorMethodSatUpdate: z.ZodType = z.object({
  "audiences": z.array(z.string()).nullish(),
});

const BrokerAuthenticatorMethodSvidUpdate: z.ZodType = z.object({
  "agentSocketPath": z.string().nullish(),
  "identityMaxRetry": z.number().int().nullish(),
  "identityWaitRetryMs": z.number().int().nullish(),
});

const KeyVaultSecretPropertiesUpdate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesUpdate.nullish(),
  "vaultSecret": KeyVaultSecretObjectUpdate.nullish(),
});

const BrokerAuthenticatorMethodUsernamePasswordUpdate: z.ZodType = z.object({
  "keyVault": KeyVaultSecretPropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorMethodX509AttributesUpdate: z.ZodType = z.object({
  "keyVault": KeyVaultSecretPropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const BrokerAuthenticatorMethodX509Update: z.ZodType = z.object({
  "attributes": BrokerAuthenticatorMethodX509AttributesUpdate.nullish(),
  "trustedClientCaCertConfigMap": z.string().nullish(),
});

const BrokerAuthenticatorMethodsUpdate: z.ZodType = z.object({
  "custom": BrokerAuthenticatorMethodCustomUpdate.nullish(),
  "sat": BrokerAuthenticatorMethodSatUpdate.nullish(),
  "svid": BrokerAuthenticatorMethodSvidUpdate.nullish(),
  "usernamePassword": BrokerAuthenticatorMethodUsernamePasswordUpdate.nullish(),
  "x509": BrokerAuthenticatorMethodX509Update.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "authenticationMethods": z.array(BrokerAuthenticatorMethodsUpdate).nullish(),
  "listenerRef": z.array(z.string()).nullish(),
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

const KeyVaultCredentialsProperties = z.looseObject({
  "servicePrincipalLocalSecretName": z.string().describe(
    "KeyVault service principal local secret name.",
  ).nullish(),
});

const KeyVaultConnectionProperties = z.looseObject({
  "credentials": KeyVaultCredentialsProperties.describe("KeyVault credentials.")
    .nullish(),
  "directoryId": z.string().describe("KeyVault directoryId.").nullish(),
  "name": z.string().describe("KeyVault name.").nullish(),
});

const KeyVaultSecretObject = z.looseObject({
  "name": z.string().describe("KeyVault secret name.").nullish(),
  "version": z.string().describe("KeyVault secret version.").nullish(),
});

const KeyVaultCertificateProperties = z.looseObject({
  "vault": KeyVaultConnectionProperties.describe("KeyVault properties.")
    .nullish(),
  "vaultCaChainSecret": KeyVaultSecretObject.describe(
    "KeyVault CA chain secret details.",
  ).nullish(),
  "vaultCert": KeyVaultSecretObject.describe("KeyVault Cert secret details.")
    .nullish(),
});

const BrokerAuthenticatorCustomAuthX509 = z.looseObject({
  "keyVault": KeyVaultCertificateProperties.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const BrokerAuthenticatorCustomAuth = z.looseObject({
  "x509": BrokerAuthenticatorCustomAuthX509.describe(
    "X509 Custom Auth type details.",
  ).nullish(),
});

const BrokerAuthenticatorMethodCustom = z.looseObject({
  "auth": BrokerAuthenticatorCustomAuth.describe(
    "Custom Broker Authentication Method.",
  ).nullish(),
  "caCertConfigMap": z.string().describe("CA cert config map to use.")
    .nullish(),
  "endpoint": z.string().describe("Endpoint to connect to.").nullish(),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Configuration Headers to use.",
  ).nullish(),
});

const BrokerAuthenticatorMethodSat = z.looseObject({
  "audiences": z.array(z.string()).describe("List of allowed audience.")
    .nullish(),
});

const BrokerAuthenticatorMethodSvid = z.looseObject({
  "agentSocketPath": z.string().describe(
    "Mounted socket path for spiffe agent.",
  ).nullish(),
  "identityMaxRetry": z.number().int().describe(
    "Maximum number of re-tries to fetch identity.",
  ).nullish(),
  "identityWaitRetryMs": z.number().int().describe(
    "Maximum time to wait before fetching identity again.",
  ).nullish(),
});

const KeyVaultSecretProperties = z.looseObject({
  "vault": KeyVaultConnectionProperties.describe("KeyVault properties.")
    .nullish(),
  "vaultSecret": KeyVaultSecretObject.describe("KeyVault secret details.")
    .nullish(),
});

const BrokerAuthenticatorMethodUsernamePassword = z.looseObject({
  "keyVault": KeyVaultSecretProperties.describe(
    "Keyvault username password secret properties.",
  ).nullish(),
  "secretName": z.string().describe(
    "Secret where username and password are stored.",
  ).nullish(),
});

const BrokerAuthenticatorMethodX509Attributes = z.looseObject({
  "keyVault": KeyVaultSecretProperties.describe(
    "Keyvault x509 attributes secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where x509 attributes are stored.")
    .nullish(),
});

const BrokerAuthenticatorMethodX509 = z.looseObject({
  "attributes": BrokerAuthenticatorMethodX509Attributes.describe(
    "K8S Secret name to mount for username and password.",
  ).nullish(),
  "trustedClientCaCertConfigMap": z.string().describe(
    "Trusted client ca cert config map.",
  ).nullish(),
});

const BrokerAuthenticatorMethods = z.looseObject({
  "custom": BrokerAuthenticatorMethodCustom.describe(
    "Custom Authentication Method.",
  ).nullish(),
  "sat": BrokerAuthenticatorMethodSat.describe("Service Account Token Method.")
    .nullish(),
  "svid": BrokerAuthenticatorMethodSvid.describe(
    "Service Account Token Method.",
  ).nullish(),
  "usernamePassword": BrokerAuthenticatorMethodUsernamePassword.describe(
    "UsernamePassword Method.",
  ).nullish(),
  "x509": BrokerAuthenticatorMethodX509.describe("X509 Method.").nullish(),
});

const BrokerAuthenticationProperties = z.looseObject({
  "authenticationMethods": z.array(BrokerAuthenticatorMethods).describe(
    "The list of authentication methods supported by the Authentication Resource. For each array element, NOTE - Enum only authenticator type supported.",
  ).nullish(),
  "listenerRef": z.array(z.string()).describe(
    "The array of listener Resources it supports.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerAuthenticationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ broker/authentication resource")
    .nullish(),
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
  "properties": BrokerAuthenticationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BrokerAuthenticationPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "brokerName": z.string().describe("Path parameter brokerName.").optional(),
  "name": z.string().describe(
    "Name of the mq-broker-authentication (path parameter authenticationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "authenticationMethods": z.array(BrokerAuthenticatorMethodsInput).describe(
      "The list of authentication methods supported by the Authentication Resource. For each array element, NOTE - Enum only authenticator type supported.",
    ).nullish(),
    "listenerRef": z.array(z.string()).describe(
      "The array of listener Resources it supports.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/authentication. Registered at `@swamp/azure/iotoperationsmq/mq-broker-authentication`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-broker-authentication",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, brokerName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/broker/authentication as last read from Azure",
      schema: BrokerAuthenticationResource,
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
        "A mq-broker-authentication found by list, named from its ARM ID",
      schema: BrokerAuthenticationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-broker-authentication, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BrokerAuthenticationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-broker-authentication is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BrokerAuthenticationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BrokerAuthenticationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-broker-authentication resources; each is stored as an item named from its ARM ID. Operations: listByBrokerResource.",
      arguments: z.object({
        listOperation: z.enum(["listByBrokerResource"]).default(
          "listByBrokerResource",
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
