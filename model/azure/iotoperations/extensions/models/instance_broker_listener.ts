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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-broker-listener
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/brokers/listeners.
 *
 * Instance broker resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/listeners/{listenerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/listeners/{listenerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/listeners/{listenerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/listeners",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/brokers/listeners",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/listeners/{listenerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "brokerName": "brokerName",
      "listenerName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.serviceName",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].authenticationRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].authorizationRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].nodePort",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].port",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].protocol",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.duration",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.secretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.renewBefore",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.issuerRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.issuerRef.group",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.issuerRef.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.issuerRef.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.privateKey",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.privateKey.algorithm",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.privateKey.rotationPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.san",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.san.dns",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.certManagerCertificateSpec.san.ip",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.manual",
        "2024-11-01",
        null,
      ],
      [
        "properties.ports[].tls.manual.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.serviceType",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertManagerIssuerRefInput = z.object({
  "group": z.string().describe("group of issuer.").nullish(),
  "kind": z.string().describe(
    "kind of issuer (Issuer or ClusterIssuer). Known values: Issuer, ClusterIssuer.",
  ),
  "name": z.string().describe("name of issuer."),
});

const CertManagerPrivateKeyInput = z.object({
  "algorithm": z.string().describe(
    "algorithm for private key. Known values: Ec256, Ec384, Ec521, Ed25519, Rsa2048, Rsa4096, Rsa8192.",
  ),
  "rotationPolicy": z.string().describe(
    "cert-manager private key rotationPolicy. Known values: Always, Never.",
  ),
});

const SanForCertInput = z.object({
  "dns": z.array(z.string()).describe("DNS SANs."),
  "ip": z.array(z.string()).describe("IP address SANs."),
});

const CertManagerCertificateSpecInput = z.object({
  "duration": z.string().describe(
    "Lifetime of certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "secretName": z.string().describe(
    "Secret for storing server certificate. Any existing data will be overwritten. This is a reference to the secret through an identifying name, not the secret itself.",
  ).nullish(),
  "renewBefore": z.string().describe(
    "When to begin renewing certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "issuerRef": CertManagerIssuerRefInput.describe("cert-manager issuerRef."),
  "privateKey": CertManagerPrivateKeyInput.describe(
    "Type of certificate private key.",
  ).nullish(),
  "san": SanForCertInput.describe(
    "Additional Subject Alternative Names (SANs) to include in the certificate.",
  ).nullish(),
});

const X509ManualCertificateInput = z.object({
  "secretRef": z.string().describe(
    "Kubernetes secret containing an X.509 client certificate. This is a reference to the secret through an identifying name, not the secret itself.",
  ),
});

const TlsCertMethodInput = z.object({
  "mode": z.string().describe(
    "Mode of TLS server certificate management. Known values: Automatic, Manual.",
  ),
  "certManagerCertificateSpec": CertManagerCertificateSpecInput.describe(
    "Option 1 - Automatic TLS server certificate management with cert-manager.",
  ).nullish(),
  "manual": X509ManualCertificateInput.describe(
    "Option 2 - Manual TLS server certificate management through a defined secret.",
  ).nullish(),
});

const ListenerPortInput = z.object({
  "authenticationRef": z.string().describe(
    "Reference to client authentication settings. Omit to disable authentication.",
  ).nullish(),
  "authorizationRef": z.string().describe(
    "Reference to client authorization settings. Omit to disable authorization.",
  ).nullish(),
  "nodePort": z.number().int().describe(
    "Kubernetes node port. Only relevant when this port is associated with a `NodePort` listener.",
  ).nullish(),
  "port": z.number().int().describe(
    "TCP port for accepting client connections.",
  ),
  "protocol": z.string().describe(
    "Protocol to use for client connections. Known values: Mqtt, WebSockets.",
  ).nullish(),
  "tls": TlsCertMethodInput.describe(
    "TLS server certificate settings for this port. Omit to disable TLS.",
  ).nullish(),
});

const BrokerListenerPropertiesInput = z.object({
  "serviceName": z.string().describe(
    "Kubernetes Service name of this listener.",
  ).nullish(),
  "ports": z.array(ListenerPortInput).describe(
    "Ports on which this listener accepts client connections.",
  ),
  "serviceType": z.string().describe(
    "Kubernetes Service type of this listener. Known values: ClusterIp, LoadBalancer, NodePort.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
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
});

const SanForCertCreate: z.ZodType = z.object({
  "dns": z.array(z.string()).nullish(),
  "ip": z.array(z.string()).nullish(),
});

const CertManagerCertificateSpecCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "secretName": z.string().nullish(),
  "renewBefore": z.string().nullish(),
  "issuerRef": CertManagerIssuerRefCreate.nullish(),
  "privateKey": CertManagerPrivateKeyCreate.nullish(),
  "san": SanForCertCreate.nullish(),
});

const X509ManualCertificateCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const TlsCertMethodCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "certManagerCertificateSpec": CertManagerCertificateSpecCreate.nullish(),
  "manual": X509ManualCertificateCreate.nullish(),
});

const ListenerPortCreate: z.ZodType = z.object({
  "authenticationRef": z.string().nullish(),
  "authorizationRef": z.string().nullish(),
  "nodePort": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "tls": TlsCertMethodCreate.nullish(),
});

const BrokerListenerPropertiesCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
  "ports": z.array(ListenerPortCreate).nullish(),
  "serviceType": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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
  "rotationPolicy": z.string().describe(
    "cert-manager private key rotationPolicy.",
  ).nullish(),
});

const SanForCert = z.looseObject({
  "dns": z.array(z.string()).describe("DNS SANs.").nullish(),
  "ip": z.array(z.string()).describe("IP address SANs.").nullish(),
});

const CertManagerCertificateSpec = z.looseObject({
  "duration": z.string().describe(
    "Lifetime of certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "secretName": z.string().describe(
    "Secret for storing server certificate. Any existing data will be overwritten. This is a reference to the secret through an identifying name, not the secret itself.",
  ).nullish(),
  "renewBefore": z.string().describe(
    "When to begin renewing certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "issuerRef": CertManagerIssuerRef.describe("cert-manager issuerRef.")
    .nullish(),
  "privateKey": CertManagerPrivateKey.describe(
    "Type of certificate private key.",
  ).nullish(),
  "san": SanForCert.describe(
    "Additional Subject Alternative Names (SANs) to include in the certificate.",
  ).nullish(),
});

const X509ManualCertificate = z.looseObject({
  "secretRef": z.string().describe(
    "Kubernetes secret containing an X.509 client certificate. This is a reference to the secret through an identifying name, not the secret itself.",
  ).nullish(),
});

const TlsCertMethod = z.looseObject({
  "mode": z.string().describe("Mode of TLS server certificate management.")
    .nullish(),
  "certManagerCertificateSpec": CertManagerCertificateSpec.describe(
    "Option 1 - Automatic TLS server certificate management with cert-manager.",
  ).nullish(),
  "manual": X509ManualCertificate.describe(
    "Option 2 - Manual TLS server certificate management through a defined secret.",
  ).nullish(),
});

const ListenerPort = z.looseObject({
  "authenticationRef": z.string().describe(
    "Reference to client authentication settings. Omit to disable authentication.",
  ).nullish(),
  "authorizationRef": z.string().describe(
    "Reference to client authorization settings. Omit to disable authorization.",
  ).nullish(),
  "nodePort": z.number().int().describe(
    "Kubernetes node port. Only relevant when this port is associated with a `NodePort` listener.",
  ).nullish(),
  "port": z.number().int().describe(
    "TCP port for accepting client connections.",
  ).nullish(),
  "protocol": z.string().describe("Protocol to use for client connections.")
    .nullish(),
  "tls": TlsCertMethod.describe(
    "TLS server certificate settings for this port. Omit to disable TLS.",
  ).nullish(),
});

const BrokerListenerProperties = z.looseObject({
  "serviceName": z.string().describe(
    "Kubernetes Service name of this listener.",
  ).nullish(),
  "ports": z.array(ListenerPort).describe(
    "Ports on which this listener accepts client connections.",
  ).nullish(),
  "serviceType": z.string().describe(
    "Kubernetes Service type of this listener.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerListenerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Instance broker listener resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BrokerListenerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BrokerListenerPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "brokerName": z.string().describe("Path parameter brokerName.").optional(),
  "name": z.string().describe(
    "Name of the instance-broker-listener (path parameter listenerName).",
  ).optional(),
  "properties": BrokerListenerPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/brokers/listeners. Registered at `@swamp/azure/iotoperations/instance-broker-listener`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-broker-listener",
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
        "Microsoft.IoTOperations/instances/brokers/listeners as last read from Azure",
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
      description:
        "A instance-broker-listener found by list, named from its ARM ID",
      schema: BrokerListenerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-broker-listener, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the instance-broker-listener is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BrokerListenerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-broker-listener resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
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
