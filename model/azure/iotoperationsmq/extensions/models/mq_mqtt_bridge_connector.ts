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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-mqtt-bridge-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/mqttBridgeConnector.
 *
 * MQ mqttBridgeConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector/{mqttBridgeConnectorName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector/{mqttBridgeConnectorName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector/{mqttBridgeConnectorName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector/{mqttBridgeConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByMqResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector",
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
    "resourceType": "mq/mqttBridgeConnector",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/mqttBridgeConnector/{mqttBridgeConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "mqttBridgeConnectorName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContainerImageInput = z.object({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name."),
  "tag": z.string().describe("The Docker  image tag."),
});

const LocalBrokerKubernetesAuthenticationInput = z.object({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethodsInput = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationInput.describe(
    "Kubernetes local broker authentication method.",
  ),
});

const LocalBrokerConnectionTlsInput = z.object({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpecInput = z.object({
  "authentication": LocalBrokerAuthenticationMethodsInput.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTlsInput.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerationsInput = z.object({
  "effect": z.string().describe("Toleration effect."),
  "key": z.string().describe("Toleration key."),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ),
  "value": z.string().describe("Toleration Value."),
});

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

const MqttBridgeRemoteBrokerX509AuthenticationInput = z.object({
  "keyVault": KeyVaultCertificatePropertiesInput.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const ManagedIdentityAuthenticationInput = z.object({
  "audience": z.string().describe("Token audience."),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const MqttBridgeRemoteBrokerAuthenticationMethodsInput = z.object({
  "x509": MqttBridgeRemoteBrokerX509AuthenticationInput.describe(
    "X509 remote broker authentication method.",
  ).nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationInput.describe(
    "Managed identity remote broker authentication method.",
  ).nullish(),
});

const MqttBridgeRemoteBrokerConnectionTlsInput = z.object({
  "tlsEnabled": z.boolean().describe(
    "Tls Enabled on Remote Broker Connection.",
  ),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate name for Remote Broker.",
  ).nullish(),
});

const MqttBridgeRemoteBrokerConnectionSpecInput = z.object({
  "authentication": MqttBridgeRemoteBrokerAuthenticationMethodsInput.describe(
    "The remote broker authentication methods. NOTE - Enum only one method is allowed to be passed.",
  ),
  "endpoint": z.string().describe(
    "The endpoint of remote broker to connect to.",
  ),
  "protocol": z.string().describe(
    "Protocol for remote connection. Known values: mqtt, webSocket.",
  ).nullish(),
  "tls": MqttBridgeRemoteBrokerConnectionTlsInput.describe(
    "TLS details for Remote broker Connection.",
  ),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ContainerImageCreate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const LocalBrokerKubernetesAuthenticationCreate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsCreate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationCreate.nullish(),
});

const LocalBrokerConnectionTlsCreate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecCreate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsCreate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsCreate.nullish(),
});

const NodeTolerationsCreate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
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

const MqttBridgeRemoteBrokerX509AuthenticationCreate: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const ManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const MqttBridgeRemoteBrokerAuthenticationMethodsCreate: z.ZodType = z.object({
  "x509": MqttBridgeRemoteBrokerX509AuthenticationCreate.nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationCreate
    .nullish(),
});

const MqttBridgeRemoteBrokerConnectionTlsCreate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const MqttBridgeRemoteBrokerConnectionSpecCreate: z.ZodType = z.object({
  "authentication": MqttBridgeRemoteBrokerAuthenticationMethodsCreate.nullish(),
  "endpoint": z.string().nullish(),
  "protocol": z.string().nullish(),
  "tls": MqttBridgeRemoteBrokerConnectionTlsCreate.nullish(),
});

const MqttBridgeConnectorPropertiesCreate: z.ZodType = z.object({
  "bridgeInstances": z.number().int().nullish(),
  "clientIdPrefix": z.string().nullish(),
  "image": ContainerImageCreate.nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecCreate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsCreate.nullish(),
  "protocol": z.string().nullish(),
  "remoteBrokerConnection": MqttBridgeRemoteBrokerConnectionSpecCreate
    .nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ContainerImageUpdate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const LocalBrokerKubernetesAuthenticationUpdate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsUpdate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationUpdate.nullish(),
});

const LocalBrokerConnectionTlsUpdate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecUpdate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsUpdate.nullish(),
});

const NodeTolerationsUpdate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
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

const MqttBridgeRemoteBrokerX509AuthenticationUpdate: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const ManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const MqttBridgeRemoteBrokerAuthenticationMethodsUpdate: z.ZodType = z.object({
  "x509": MqttBridgeRemoteBrokerX509AuthenticationUpdate.nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationUpdate
    .nullish(),
});

const MqttBridgeRemoteBrokerConnectionTlsUpdate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const MqttBridgeRemoteBrokerConnectionSpecUpdate: z.ZodType = z.object({
  "authentication": MqttBridgeRemoteBrokerAuthenticationMethodsUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "protocol": z.string().nullish(),
  "tls": MqttBridgeRemoteBrokerConnectionTlsUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "bridgeInstances": z.number().int().nullish(),
  "clientIdPrefix": z.string().nullish(),
  "image": ContainerImageUpdate.nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecUpdate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsUpdate.nullish(),
  "protocol": z.string().nullish(),
  "remoteBrokerConnection": MqttBridgeRemoteBrokerConnectionSpecUpdate
    .nullish(),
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

const ContainerImage = z.looseObject({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name.").nullish(),
  "tag": z.string().describe("The Docker  image tag.").nullish(),
});

const LocalBrokerKubernetesAuthentication = z.looseObject({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethods = z.looseObject({
  "kubernetes": LocalBrokerKubernetesAuthentication.describe(
    "Kubernetes local broker authentication method.",
  ).nullish(),
});

const LocalBrokerConnectionTls = z.looseObject({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpec = z.looseObject({
  "authentication": LocalBrokerAuthenticationMethods.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTls.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerations = z.looseObject({
  "effect": z.string().describe("Toleration effect.").nullish(),
  "key": z.string().describe("Toleration key.").nullish(),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ).nullish(),
  "value": z.string().describe("Toleration Value.").nullish(),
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

const MqttBridgeRemoteBrokerX509Authentication = z.looseObject({
  "keyVault": KeyVaultCertificateProperties.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const ManagedIdentityAuthentication = z.looseObject({
  "audience": z.string().describe("Token audience.").nullish(),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const MqttBridgeRemoteBrokerAuthenticationMethods = z.looseObject({
  "x509": MqttBridgeRemoteBrokerX509Authentication.describe(
    "X509 remote broker authentication method.",
  ).nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthentication.describe(
    "Managed identity remote broker authentication method.",
  ).nullish(),
});

const MqttBridgeRemoteBrokerConnectionTls = z.looseObject({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Remote Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate name for Remote Broker.",
  ).nullish(),
});

const MqttBridgeRemoteBrokerConnectionSpec = z.looseObject({
  "authentication": MqttBridgeRemoteBrokerAuthenticationMethods.describe(
    "The remote broker authentication methods. NOTE - Enum only one method is allowed to be passed.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The endpoint of remote broker to connect to.",
  ).nullish(),
  "protocol": z.string().describe("Protocol for remote connection.").nullish(),
  "tls": MqttBridgeRemoteBrokerConnectionTls.describe(
    "TLS details for Remote broker Connection.",
  ).nullish(),
});

const MqttBridgeConnectorProperties = z.looseObject({
  "bridgeInstances": z.number().int().describe(
    "The number of instances to deploy for a bridge rollout.",
  ).nullish(),
  "clientIdPrefix": z.string().describe(
    "The client id prefix of the dynamically generated client ids.",
  ).nullish(),
  "image": ContainerImage.describe("The details of MqttBridge Docker Image.")
    .nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpec.describe(
    "The details for connecting with Local Broker.",
  ).nullish(),
  "logLevel": z.string().describe(
    "The log level of the Bridge Connector instances.",
  ).nullish(),
  "nodeTolerations": NodeTolerations.describe(
    "The Node Tolerations for the Bridge Connector pods.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for connecting with Brokers.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "remoteBrokerConnection": MqttBridgeRemoteBrokerConnectionSpec.describe(
    "The details for connecting with Remote Broker.",
  ).nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const MqttBridgeConnectorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ mqttBridgeConnector resource")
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
  "properties": MqttBridgeConnectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MqttBridgeConnectorPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the mq-mqtt-bridge-connector (path parameter mqttBridgeConnectorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "bridgeInstances": z.number().int().describe(
      "The number of instances to deploy for a bridge rollout.",
    ).nullish(),
    "clientIdPrefix": z.string().describe(
      "The client id prefix of the dynamically generated client ids.",
    ).nullish(),
    "image": ContainerImageInput.describe(
      "The details of MqttBridge Docker Image.",
    ).nullish(),
    "localBrokerConnection": LocalBrokerConnectionSpecInput.describe(
      "The details for connecting with Local Broker.",
    ).nullish(),
    "logLevel": z.string().describe(
      "The log level of the Bridge Connector instances.",
    ).nullish(),
    "nodeTolerations": NodeTolerationsInput.describe(
      "The Node Tolerations for the Bridge Connector pods.",
    ).nullish(),
    "protocol": z.string().describe(
      "The protocol to use for connecting with Brokers. Known values: v3, v5.",
    ).nullish(),
    "remoteBrokerConnection": MqttBridgeRemoteBrokerConnectionSpecInput
      .describe("The details for connecting with Remote Broker.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/mqttBridgeConnector. Registered at `@swamp/azure/iotoperationsmq/mq-mqtt-bridge-connector`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-mqtt-bridge-connector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/mqttBridgeConnector as last read from Azure",
      schema: MqttBridgeConnectorResource,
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
        "A mq-mqtt-bridge-connector found by list, named from its ARM ID",
      schema: MqttBridgeConnectorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-mqtt-bridge-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MqttBridgeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-mqtt-bridge-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MqttBridgeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MqttBridgeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-mqtt-bridge-connector resources; each is stored as an item named from its ARM ID. Operations: listByMqResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMqResource"]).default("listByMqResource")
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
