// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-broker-listener
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/listener.
 *
 * MQ broker/listener resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener/{listenerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener/{listenerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener/{listenerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener/{listenerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener",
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
    "resourceType": "mq/broker/listener",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/listener/{listenerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "brokerName": "brokerName",
      "listenerName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CertManagerIssuerRefInput = z.object({
  "group": z.string().describe("group of issuer."),
  "kind": z.string().describe("kind of issuer (Issuer or ClusterIssuer)."),
  "name": z.string().describe("name of issuer."),
});

const CertManagerPrivateKeyInput = z.object({
  "algorithm": z.string().describe("algorithm for private key."),
  "rotationPolicy": z.string().describe("cert-manager rotationPolicy."),
  "size": z.number().int().describe("size of private key."),
});

const SanForCertInput = z.object({
  "dns": z.array(z.string()).describe("DNS SANs."),
  "ip": z.array(z.string()).describe("IP address SANs."),
});

const AutomaticCertMethodInput = z.object({
  "duration": z.string().describe(
    "Lifetime of automatically-managed certificate.",
  ).nullish(),
  "issuerRef": CertManagerIssuerRefInput.describe("cert-manager issuerRef."),
  "privateKey": CertManagerPrivateKeyInput.describe("Cert Manager private key.")
    .nullish(),
  "renewBefore": z.string().describe(
    "When to begin renewing automatically-managed certificate.",
  ).nullish(),
  "san": SanForCertInput.describe(
    "Additional SANs to include in the certificate.",
  ).nullish(),
  "secretName": z.string().describe(
    "Secret for storing server certificate. Any existing data will be overwritten.",
  ).nullish(),
  "secretNamespace": z.string().describe(
    "Certificate K8S namespace. Omit to use default namespace.",
  ).nullish(),
});

const ManualCertMethodInput = z.object({
  "secretName": z.string().describe("secret containing TLS cert."),
  "secretNamespace": z.string().describe(
    "namespace of secret; omit to use default namespace.",
  ).nullish(),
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

const TlsCertMethodInput = z.object({
  "automatic": AutomaticCertMethodInput.describe(
    "Option 1 - Automatic TLS server certificate management with cert-manager.",
  ).nullish(),
  "manual": ManualCertMethodInput.describe(
    "Option 2 - Manual TLS server certificate management through a defined secret.",
  ).nullish(),
  "keyVault": KeyVaultCertificatePropertiesInput.describe(
    "Option 3 - TLS server certificate retrieved from Key Vault..",
  ).nullish(),
});

const BrokerListenerPropertiesInput = z.object({
  "authenticationEnabled": z.boolean().describe(
    "The flag for enabling Authentication rules on Listener Port.",
  ).nullish(),
  "authorizationEnabled": z.boolean().describe(
    "The flag for enabling Authorization policies on Listener Port. false - AllowAll, true - Use Authorization resource rules if present.",
  ).nullish(),
  "brokerRef": z.string().describe(
    "The k8s cr/resource reference of mq/broker.",
  ),
  "nodePort": z.number().int().describe(
    "The node port to use on the Host node.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port to start Listening for connections on.",
  ),
  "serviceName": z.string().describe(
    "The service name to expose Listener port on.",
  ).nullish(),
  "serviceType": z.string().describe(
    "The Kubernetes Service type to deploy for Listener. Known values: clusterIp, loadBalancer, nodePort.",
  ).nullish(),
  "tls": TlsCertMethodInput.describe(
    "Defines configuration of a TLS server certificate. NOTE Enum - Only one TLS Cert method is supported",
  ).nullish(),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const CertManagerIssuerRefCreate: z.ZodType = z.object({
  "group": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const CertManagerPrivateKeyCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "rotationPolicy": z.string().nullish(),
  "size": z.number().int().nullish(),
});

const SanForCertCreate: z.ZodType = z.object({
  "dns": z.array(z.string()).nullish(),
  "ip": z.array(z.string()).nullish(),
});

const AutomaticCertMethodCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "issuerRef": CertManagerIssuerRefCreate.nullish(),
  "privateKey": CertManagerPrivateKeyCreate.nullish(),
  "renewBefore": z.string().nullish(),
  "san": SanForCertCreate.nullish(),
  "secretName": z.string().nullish(),
  "secretNamespace": z.string().nullish(),
});

const ManualCertMethodCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "secretNamespace": z.string().nullish(),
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

const TlsCertMethodCreate: z.ZodType = z.object({
  "automatic": AutomaticCertMethodCreate.nullish(),
  "manual": ManualCertMethodCreate.nullish(),
  "keyVault": KeyVaultCertificatePropertiesCreate.nullish(),
});

const BrokerListenerPropertiesCreate: z.ZodType = z.object({
  "authenticationEnabled": z.boolean().nullish(),
  "authorizationEnabled": z.boolean().nullish(),
  "brokerRef": z.string().nullish(),
  "nodePort": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "serviceName": z.string().nullish(),
  "serviceType": z.string().nullish(),
  "tls": TlsCertMethodCreate.nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const CertManagerIssuerRefUpdate: z.ZodType = z.object({
  "group": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const CertManagerPrivateKeyUpdate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "rotationPolicy": z.string().nullish(),
  "size": z.number().int().nullish(),
});

const SanForCertUpdate: z.ZodType = z.object({
  "dns": z.array(z.string()).nullish(),
  "ip": z.array(z.string()).nullish(),
});

const AutomaticCertMethodUpdate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "issuerRef": CertManagerIssuerRefUpdate.nullish(),
  "privateKey": CertManagerPrivateKeyUpdate.nullish(),
  "renewBefore": z.string().nullish(),
  "san": SanForCertUpdate.nullish(),
  "secretName": z.string().nullish(),
  "secretNamespace": z.string().nullish(),
});

const ManualCertMethodUpdate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "secretNamespace": z.string().nullish(),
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

const TlsCertMethodUpdate: z.ZodType = z.object({
  "automatic": AutomaticCertMethodUpdate.nullish(),
  "manual": ManualCertMethodUpdate.nullish(),
  "keyVault": KeyVaultCertificatePropertiesUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "authenticationEnabled": z.boolean().nullish(),
  "authorizationEnabled": z.boolean().nullish(),
  "brokerRef": z.string().nullish(),
  "nodePort": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "serviceName": z.string().nullish(),
  "serviceType": z.string().nullish(),
  "tls": TlsCertMethodUpdate.nullish(),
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

const CertManagerIssuerRef = z.looseObject({
  "group": z.string().describe("group of issuer.").nullish(),
  "kind": z.string().describe("kind of issuer (Issuer or ClusterIssuer).")
    .nullish(),
  "name": z.string().describe("name of issuer.").nullish(),
});

const CertManagerPrivateKey = z.looseObject({
  "algorithm": z.string().describe("algorithm for private key.").nullish(),
  "rotationPolicy": z.string().describe("cert-manager rotationPolicy.")
    .nullish(),
  "size": z.number().int().describe("size of private key.").nullish(),
});

const SanForCert = z.looseObject({
  "dns": z.array(z.string()).describe("DNS SANs.").nullish(),
  "ip": z.array(z.string()).describe("IP address SANs.").nullish(),
});

const AutomaticCertMethod = z.looseObject({
  "duration": z.string().describe(
    "Lifetime of automatically-managed certificate.",
  ).nullish(),
  "issuerRef": CertManagerIssuerRef.describe("cert-manager issuerRef.")
    .nullish(),
  "privateKey": CertManagerPrivateKey.describe("Cert Manager private key.")
    .nullish(),
  "renewBefore": z.string().describe(
    "When to begin renewing automatically-managed certificate.",
  ).nullish(),
  "san": SanForCert.describe("Additional SANs to include in the certificate.")
    .nullish(),
  "secretName": z.string().describe(
    "Secret for storing server certificate. Any existing data will be overwritten.",
  ).nullish(),
  "secretNamespace": z.string().describe(
    "Certificate K8S namespace. Omit to use default namespace.",
  ).nullish(),
});

const ManualCertMethod = z.looseObject({
  "secretName": z.string().describe("secret containing TLS cert.").nullish(),
  "secretNamespace": z.string().describe(
    "namespace of secret; omit to use default namespace.",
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

const TlsCertMethod = z.looseObject({
  "automatic": AutomaticCertMethod.describe(
    "Option 1 - Automatic TLS server certificate management with cert-manager.",
  ).nullish(),
  "manual": ManualCertMethod.describe(
    "Option 2 - Manual TLS server certificate management through a defined secret.",
  ).nullish(),
  "keyVault": KeyVaultCertificateProperties.describe(
    "Option 3 - TLS server certificate retrieved from Key Vault..",
  ).nullish(),
});

const BrokerListenerProperties = z.looseObject({
  "authenticationEnabled": z.boolean().describe(
    "The flag for enabling Authentication rules on Listener Port.",
  ).nullish(),
  "authorizationEnabled": z.boolean().describe(
    "The flag for enabling Authorization policies on Listener Port. false - AllowAll, true - Use Authorization resource rules if present.",
  ).nullish(),
  "brokerRef": z.string().describe(
    "The k8s cr/resource reference of mq/broker.",
  ).nullish(),
  "nodePort": z.number().int().describe(
    "The node port to use on the Host node.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port to start Listening for connections on.",
  ).nullish(),
  "serviceName": z.string().describe(
    "The service name to expose Listener port on.",
  ).nullish(),
  "serviceType": z.string().describe(
    "The Kubernetes Service type to deploy for Listener.",
  ).nullish(),
  "tls": TlsCertMethod.describe(
    "Defines configuration of a TLS server certificate. NOTE Enum - Only one TLS Cert method is supported",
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

const BrokerListenerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ broker/listener resource").nullish(),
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
  "properties": BrokerListenerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BrokerListenerPropertiesCreate.nullish(),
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
    "Name of the mq-broker-listener (path parameter listenerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "authenticationEnabled": z.boolean().describe(
      "The flag for enabling Authentication rules on Listener Port.",
    ).nullish(),
    "authorizationEnabled": z.boolean().describe(
      "The flag for enabling Authorization policies on Listener Port. false - AllowAll, true - Use Authorization resource rules if present.",
    ).nullish(),
    "brokerRef": z.string().describe(
      "The k8s cr/resource reference of mq/broker.",
    ).nullish(),
    "nodePort": z.number().int().describe(
      "The node port to use on the Host node.",
    ).nullish(),
    "port": z.number().int().describe(
      "The port to start Listening for connections on.",
    ).nullish(),
    "serviceName": z.string().describe(
      "The service name to expose Listener port on.",
    ).nullish(),
    "serviceType": z.string().describe(
      "The Kubernetes Service type to deploy for Listener. Known values: clusterIp, loadBalancer, nodePort.",
    ).nullish(),
    "tls": TlsCertMethodInput.describe(
      "Defines configuration of a TLS server certificate. NOTE Enum - Only one TLS Cert method is supported",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/listener. Registered at `@swamp/azure/iotoperationsmq/mq-broker-listener`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-broker-listener",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.IoTOperationsMQ/mq/broker/listener as last read from Azure",
      schema: BrokerListenerResource,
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
      description: "A mq-broker-listener found by list, named from its ARM ID",
      schema: BrokerListenerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-broker-listener, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BrokerListenerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-broker-listener is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BrokerListenerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BrokerListenerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-broker-listener resources; each is stored as an item named from its ARM ID. Operations: listByBrokerResource.",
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
