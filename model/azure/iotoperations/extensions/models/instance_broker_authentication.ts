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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-broker-authentication
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/brokers/authentications.
 *
 * Instance broker authentication resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authentications/{authenticationName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authentications/{authenticationName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authentications/{authenticationName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authentications",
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
    "resourceType": "instances/brokers/authentications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authentications/{authenticationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "brokerName": "brokerName",
      "authenticationName": "name",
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
        "properties.authenticationMethods",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].method",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.auth",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.auth.x509",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.auth.x509.secretRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.caCertConfigMap",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.endpoint",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].customSettings.headers",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].serviceAccountTokenSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].serviceAccountTokenSettings.audiences",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].x509Settings",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].x509Settings.authorizationAttributes",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].x509Settings.trustedClientCaCert",
        "2024-11-01",
        null,
      ],
      [
        "properties.authenticationMethods[].x509Settings.additionalValidation",
        "2025-10-01",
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

const X509ManualCertificateInput = z.object({
  "secretRef": z.string().describe(
    "Kubernetes secret containing an X.509 client certificate. This is a reference to the secret through an identifying name, not the secret itself.",
  ),
});

const BrokerAuthenticatorCustomAuthInput = z.object({
  "x509": X509ManualCertificateInput.describe("X509 Custom Auth type details."),
});

const BrokerAuthenticatorMethodCustomInput = z.object({
  "auth": BrokerAuthenticatorCustomAuthInput.describe(
    "Optional authentication needed for authenticating with the custom authentication server.",
  ).nullish(),
  "caCertConfigMap": z.string().describe(
    "Optional CA certificate for validating the custom authentication server's certificate.",
  ).nullish(),
  "endpoint": z.string().describe(
    "Endpoint of the custom authentication server. Must be an HTTPS endpoint.",
  ),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Additional HTTP headers to pass to the custom authentication server.",
  ).nullish(),
});

const BrokerAuthenticatorMethodSatInput = z.object({
  "audiences": z.array(z.string()).describe("List of allowed audience."),
});

const BrokerAuthenticatorMethodX509AttributesInput = z.object({
  "attributes": z.record(z.string(), z.string().nullable()).describe(
    "Attributes object.",
  ),
  "subject": z.string().describe("Subject of the X509 attribute."),
});

const BrokerAuthenticatorMethodX509Input = z.object({
  "authorizationAttributes": z.record(
    z.string(),
    BrokerAuthenticatorMethodX509AttributesInput.nullable(),
  ).describe("X509 authorization attributes properties.").nullish(),
  "trustedClientCaCert": z.string().describe(
    "Name of the trusted client ca cert resource.",
  ).nullish(),
  "additionalValidation": z.string().describe(
    "X509 authentication attributes properties. Known values: None, AzureDeviceRegistry.",
  ).nullish(),
});

const BrokerAuthenticatorMethodsInput = z.object({
  "method": z.string().describe(
    "Custom authentication configuration. Known values: Custom, ServiceAccountToken, X509.",
  ),
  "customSettings": BrokerAuthenticatorMethodCustomInput.describe(
    "Custom authentication configuration.",
  ).nullish(),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSatInput.describe(
    "ServiceAccountToken authentication configuration.",
  ).nullish(),
  "x509Settings": BrokerAuthenticatorMethodX509Input.describe(
    "X.509 authentication configuration.",
  ).nullish(),
});

const BrokerAuthenticationPropertiesInput = z.object({
  "authenticationMethods": z.array(BrokerAuthenticatorMethodsInput).describe(
    "Defines a set of Broker authentication methods to be used on `BrokerListeners`. For each array element one authenticator type supported.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const X509ManualCertificateCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const BrokerAuthenticatorCustomAuthCreate: z.ZodType = z.object({
  "x509": X509ManualCertificateCreate.nullish(),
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

const BrokerAuthenticatorMethodX509AttributesCreate: z.ZodType = z.object({
  "attributes": z.record(z.string(), z.string().nullable()).nullish(),
  "subject": z.string().nullish(),
});

const BrokerAuthenticatorMethodX509Create: z.ZodType = z.object({
  "authorizationAttributes": z.record(
    z.string(),
    BrokerAuthenticatorMethodX509AttributesCreate.nullable(),
  ).nullish(),
  "trustedClientCaCert": z.string().nullish(),
  "additionalValidation": z.string().nullish(),
});

const BrokerAuthenticatorMethodsCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "customSettings": BrokerAuthenticatorMethodCustomCreate.nullish(),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSatCreate.nullish(),
  "x509Settings": BrokerAuthenticatorMethodX509Create.nullish(),
});

const BrokerAuthenticationPropertiesCreate: z.ZodType = z.object({
  "authenticationMethods": z.array(BrokerAuthenticatorMethodsCreate).nullish(),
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

const X509ManualCertificate = z.looseObject({
  "secretRef": z.string().describe(
    "Kubernetes secret containing an X.509 client certificate. This is a reference to the secret through an identifying name, not the secret itself.",
  ).nullish(),
});

const BrokerAuthenticatorCustomAuth = z.looseObject({
  "x509": X509ManualCertificate.describe("X509 Custom Auth type details.")
    .nullish(),
});

const BrokerAuthenticatorMethodCustom = z.looseObject({
  "auth": BrokerAuthenticatorCustomAuth.describe(
    "Optional authentication needed for authenticating with the custom authentication server.",
  ).nullish(),
  "caCertConfigMap": z.string().describe(
    "Optional CA certificate for validating the custom authentication server's certificate.",
  ).nullish(),
  "endpoint": z.string().describe(
    "Endpoint of the custom authentication server. Must be an HTTPS endpoint.",
  ).nullish(),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Additional HTTP headers to pass to the custom authentication server.",
  ).nullish(),
});

const BrokerAuthenticatorMethodSat = z.looseObject({
  "audiences": z.array(z.string()).describe("List of allowed audience.")
    .nullish(),
});

const BrokerAuthenticatorMethodX509Attributes = z.looseObject({
  "attributes": z.record(z.string(), z.string().nullable()).describe(
    "Attributes object.",
  ).nullish(),
  "subject": z.string().describe("Subject of the X509 attribute.").nullish(),
});

const BrokerAuthenticatorMethodX509 = z.looseObject({
  "authorizationAttributes": z.record(
    z.string(),
    BrokerAuthenticatorMethodX509Attributes.nullable(),
  ).describe("X509 authorization attributes properties.").nullish(),
  "trustedClientCaCert": z.string().describe(
    "Name of the trusted client ca cert resource.",
  ).nullish(),
  "additionalValidation": z.string().describe(
    "X509 authentication attributes properties.",
  ).nullish(),
});

const BrokerAuthenticatorMethods = z.looseObject({
  "method": z.string().describe("Custom authentication configuration.")
    .nullish(),
  "customSettings": BrokerAuthenticatorMethodCustom.describe(
    "Custom authentication configuration.",
  ).nullish(),
  "serviceAccountTokenSettings": BrokerAuthenticatorMethodSat.describe(
    "ServiceAccountToken authentication configuration.",
  ).nullish(),
  "x509Settings": BrokerAuthenticatorMethodX509.describe(
    "X.509 authentication configuration.",
  ).nullish(),
});

const BrokerAuthenticationProperties = z.looseObject({
  "authenticationMethods": z.array(BrokerAuthenticatorMethods).describe(
    "Defines a set of Broker authentication methods to be used on `BrokerListeners`. For each array element one authenticator type supported.",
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

const BrokerAuthenticationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Instance broker authentication resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BrokerAuthenticationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BrokerAuthenticationPropertiesCreate.nullish(),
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
    "Name of the instance-broker-authentication (path parameter authenticationName).",
  ).optional(),
  "properties": BrokerAuthenticationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/brokers/authentications. Registered at `@swamp/azure/iotoperations/instance-broker-authentication`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-broker-authentication",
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
        "Microsoft.IoTOperations/instances/brokers/authentications as last read from Azure",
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
        "A instance-broker-authentication found by list, named from its ARM ID",
      schema: BrokerAuthenticationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-broker-authentication, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the instance-broker-authentication is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BrokerAuthenticationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-broker-authentication resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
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
