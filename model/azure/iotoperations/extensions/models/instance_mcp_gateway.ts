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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-mcp-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/mcpGateways.
 *
 * The configuration of the instance's client-facing MCP gateway.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpGateways/{mcpGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpGateways/{mcpGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpGateways/{mcpGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "list:listByInstanceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/mcpGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpGateways/{mcpGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "mcpGatewayName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BrokerAuthenticatorMethodSatInput = z.object({
  "audiences": z.array(z.string()).describe("List of allowed audience."),
});

const McpGatewayAuthenticationInput = z.object({
  "method": z.string().describe(
    "The incoming authentication method. Only ServiceAccountToken is supported. Known values: ServiceAccountToken.",
  ),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSatInput.describe(
    "The accepted incoming token audiences, independent of outbound backend tokens.\nWhen omitted, the gateway accepts the default audience `aio-mcp-frontend`.",
  ).nullish(),
});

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

const McpGatewayEndpointInput = z.object({
  "servicePort": z.number().int().describe(
    "The Kubernetes Service port, distinct from the owner-managed container port.",
  ).nullish(),
  "authentication": McpGatewayAuthenticationInput.describe(
    "The required authentication for incoming client requests.",
  ),
  "tls": TlsCertMethodInput.describe(
    "The required serving TLS configuration, using the same certificate settings as BrokerListener.",
  ),
});

const McpGatewayPropertiesInput = z.object({
  "endpoint": McpGatewayEndpointInput.describe(
    "The incoming HTTPS endpoint. Backend registration and trust remain connection-owned.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const BrokerAuthenticatorMethodSatCreate: z.ZodType = z.object({
  "audiences": z.array(z.string()).nullish(),
});

const McpGatewayAuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSatCreate.nullish(),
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

const McpGatewayEndpointCreate: z.ZodType = z.object({
  "servicePort": z.number().int().nullish(),
  "authentication": McpGatewayAuthenticationCreate.nullish(),
  "tls": TlsCertMethodCreate.nullish(),
});

const McpGatewayPropertiesCreate: z.ZodType = z.object({
  "endpoint": McpGatewayEndpointCreate.nullish(),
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

const BrokerAuthenticatorMethodSat = z.looseObject({
  "audiences": z.array(z.string()).describe("List of allowed audience.")
    .nullish(),
});

const McpGatewayAuthentication = z.looseObject({
  "method": z.string().describe(
    "The incoming authentication method. Only ServiceAccountToken is supported.",
  ).nullish(),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSat.describe(
    "The accepted incoming token audiences, independent of outbound backend tokens.\nWhen omitted, the gateway accepts the default audience `aio-mcp-frontend`.",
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

const McpGatewayEndpoint = z.looseObject({
  "servicePort": z.number().int().describe(
    "The Kubernetes Service port, distinct from the owner-managed container port.",
  ).nullish(),
  "authentication": McpGatewayAuthentication.describe(
    "The required authentication for incoming client requests.",
  ).nullish(),
  "tls": TlsCertMethod.describe(
    "The required serving TLS configuration, using the same certificate settings as BrokerListener.",
  ).nullish(),
});

const ResourceHealthStatus = z.looseObject({
  "status": z.string().describe("The high-level health status of the resource.")
    .nullish(),
  "lastTransitionTime": z.string().describe(
    "The timestamp (RFC3339) when the health status last changed.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "The timestamp (RFC3339) when the health status was last updated, even if the status did not change.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable message describing the last transition.",
  ).nullish(),
  "reasonCode": z.string().describe(
    "Unique, CamelCase reason code describing the cause of the last health state transition.",
  ).nullish(),
});

const McpGatewayStatus = z.looseObject({
  "healthState": ResourceHealthStatus.describe(
    "Gateway runtime health. AIO MCP and other backend health remain on their connections.",
  ).nullish(),
});

const McpGatewayProperties = z.looseObject({
  "endpoint": McpGatewayEndpoint.describe(
    "The incoming HTTPS endpoint. Backend registration and trust remain connection-owned.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last provisioning operation.").nullish(),
  "status": McpGatewayStatus.describe(
    "The health of the gateway itself, without aggregating backend health.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const McpGatewayResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the instance's MCP gateway resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": McpGatewayProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The custom location of the gateway's Kubernetes cluster.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": McpGatewayPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the instance-mcp-gateway (path parameter mcpGatewayName).",
  ).optional(),
  "properties": McpGatewayPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The custom location of the gateway's Kubernetes cluster. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/mcpGateways. Registered at `@swamp/azure/iotoperations/instance-mcp-gateway`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-mcp-gateway",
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
        "Microsoft.IoTOperations/instances/mcpGateways as last read from Azure",
      schema: McpGatewayResource,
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
        "A instance-mcp-gateway found by list, named from its ARM ID",
      schema: McpGatewayResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-mcp-gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a McpGatewayResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-mcp-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a McpGatewayResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-mcp-gateway resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
      arguments: z.object({
        listOperation: z.enum(["listByInstanceResource"]).default(
          "listByInstanceResource",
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
