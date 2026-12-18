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

// Auto-generated extension model for @swamp/azure/deviceregistry/asset-endpoint-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/assetEndpointProfiles.
 *
 * Asset Endpoint Profile definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles/{assetEndpointProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles/{assetEndpointProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles/{assetEndpointProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles/{assetEndpointProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "assetEndpointProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assetEndpointProfiles/{assetEndpointProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "assetEndpointProfileName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.endpointProfileType",
        "2024-11-01",
        null,
      ],
      [
        "properties.userAuthentication",
        null,
        "2024-11-01",
      ],
      [
        "properties.userAuthentication.usernamePasswordCredentials.usernameReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.userAuthentication.usernamePasswordCredentials.usernameSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.userAuthentication.usernamePasswordCredentials.passwordReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.userAuthentication.usernamePasswordCredentials.passwordSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.userAuthentication.x509Credentials.certificateReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.userAuthentication.x509Credentials.certificateSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.usernamePasswordCredentials.usernameReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.authentication.usernamePasswordCredentials.usernameSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.usernamePasswordCredentials.passwordReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.authentication.usernamePasswordCredentials.passwordSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.x509Credentials.certificateReference",
        null,
        "2024-11-01",
      ],
      [
        "properties.authentication.x509Credentials.certificateSecretName",
        "2024-11-01",
        null,
      ],
      [
        "properties.transportAuthentication",
        null,
        "2024-11-01",
      ],
      [
        "properties.transportAuthentication.ownCertificates",
        null,
        "2024-11-01",
      ],
      [
        "properties.discoveredAssetEndpointProfileRef",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UsernamePasswordCredentialsInput = z.object({
  "usernameReference": z.string().describe(
    "A reference to secret containing the username.",
  ),
  "usernameSecretName": z.string().describe(
    "The name of the secret containing the username.",
  ),
  "passwordReference": z.string().describe(
    "A reference to secret containing the password.",
  ),
  "passwordSecretName": z.string().describe(
    "The name of the secret containing the password.",
  ),
});

const X509CredentialsInput = z.object({
  "certificateReference": z.string().describe(
    "A reference to secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ),
  "certificateSecretName": z.string().describe(
    "The name of the secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ),
});

const AuthenticationInput = z.object({
  "method": z.string().describe(
    "Defines the method to authenticate the user of the client at the server. Known values: Anonymous, Certificate, UsernamePassword.",
  ),
  "usernamePasswordCredentials": UsernamePasswordCredentialsInput.describe(
    "Defines the username and password references when UsernamePassword user authentication mode is selected.",
  ).nullish(),
  "x509Credentials": X509CredentialsInput.describe(
    "Defines the certificate reference when Certificate user authentication mode is selected.",
  ).nullish(),
});

const OwnCertificateInput = z.object({
  "certThumbprint": z.string().describe("Certificate thumbprint.").nullish(),
  "certSecretReference": z.string().describe(
    "Secret Reference name (cert and private key).",
  ).nullish(),
  "certPasswordReference": z.string().describe(
    "Secret Reference Name (Pfx or Pem password).",
  ).nullish(),
});

const TransportAuthenticationInput = z.object({
  "ownCertificates": z.array(OwnCertificateInput).describe(
    "Defines a reference to a secret which contains all certificates and private keys that can be used by the southbound connector connecting to the shop floor/OT device. The accepted extensions are .der for certificates and .pfx/.pem for private keys.",
  ),
});

const AssetEndpointProfilePropertiesInput = z.object({
  "targetAddress": z.string().describe(
    "The local valid URI specifying the network address/DNS name of a southbound device. The scheme part of the targetAddress URI specifies the type of the device. The additionalConfiguration field holds further connector type specific configuration.",
  ),
  "endpointProfileType": z.string().describe(
    "Defines the configuration for the connector type that is being used with the endpoint profile.",
  ),
  "userAuthentication": AuthenticationInput.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "authentication": AuthenticationInput.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "transportAuthentication": TransportAuthenticationInput.describe(
    "Defines the authentication mechanism for the southbound connector connecting to the shop floor/OT device.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains connectivity type specific further configuration (e.g. OPC UA, Modbus, ONVIF).",
  ).nullish(),
  "discoveredAssetEndpointProfileRef": z.string().describe(
    "Reference to a discovered asset endpoint profile. Populated only if the asset endpoint profile has been created from discovery flow. Discovered asset endpoint profile name must be provided. Set at create; cannot change.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type."),
  "name": z.string().describe("The extended location name."),
});

const UsernamePasswordCredentialsCreate: z.ZodType = z.object({
  "usernameReference": z.string().nullish(),
  "usernameSecretName": z.string().nullish(),
  "passwordReference": z.string().nullish(),
  "passwordSecretName": z.string().nullish(),
});

const X509CredentialsCreate: z.ZodType = z.object({
  "certificateReference": z.string().nullish(),
  "certificateSecretName": z.string().nullish(),
});

const AuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentialsCreate.nullish(),
  "x509Credentials": X509CredentialsCreate.nullish(),
});

const OwnCertificateCreate: z.ZodType = z.object({
  "certThumbprint": z.string().nullish(),
  "certSecretReference": z.string().nullish(),
  "certPasswordReference": z.string().nullish(),
});

const TransportAuthenticationCreate: z.ZodType = z.object({
  "ownCertificates": z.array(OwnCertificateCreate).nullish(),
});

const AssetEndpointProfilePropertiesCreate: z.ZodType = z.object({
  "targetAddress": z.string().nullish(),
  "endpointProfileType": z.string().nullish(),
  "userAuthentication": AuthenticationCreate.nullish(),
  "authentication": AuthenticationCreate.nullish(),
  "transportAuthentication": TransportAuthenticationCreate.nullish(),
  "additionalConfiguration": z.string().nullish(),
  "discoveredAssetEndpointProfileRef": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const UsernamePasswordCredentialsUpdate: z.ZodType = z.object({
  "usernameReference": z.string().nullish(),
  "usernameSecretName": z.string().nullish(),
  "passwordReference": z.string().nullish(),
  "passwordSecretName": z.string().nullish(),
});

const X509CredentialsUpdate: z.ZodType = z.object({
  "certificateReference": z.string().nullish(),
  "certificateSecretName": z.string().nullish(),
});

const AuthenticationUpdate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentialsUpdate.nullish(),
  "x509Credentials": X509CredentialsUpdate.nullish(),
});

const OwnCertificateUpdate: z.ZodType = z.object({
  "certThumbprint": z.string().nullish(),
  "certSecretReference": z.string().nullish(),
  "certPasswordReference": z.string().nullish(),
});

const TransportAuthenticationUpdate: z.ZodType = z.object({
  "ownCertificates": z.array(OwnCertificateUpdate).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "targetAddress": z.string().nullish(),
  "endpointProfileType": z.string().nullish(),
  "userAuthentication": AuthenticationUpdate.nullish(),
  "authentication": AuthenticationUpdate.nullish(),
  "transportAuthentication": TransportAuthenticationUpdate.nullish(),
  "additionalConfiguration": z.string().nullish(),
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

const UsernamePasswordCredentials = z.looseObject({
  "usernameReference": z.string().describe(
    "A reference to secret containing the username.",
  ).nullish(),
  "usernameSecretName": z.string().describe(
    "The name of the secret containing the username.",
  ).nullish(),
  "passwordReference": z.string().describe(
    "A reference to secret containing the password.",
  ).nullish(),
  "passwordSecretName": z.string().describe(
    "The name of the secret containing the password.",
  ).nullish(),
});

const X509Credentials = z.looseObject({
  "certificateReference": z.string().describe(
    "A reference to secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ).nullish(),
  "certificateSecretName": z.string().describe(
    "The name of the secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ).nullish(),
});

const Authentication = z.looseObject({
  "method": z.string().describe(
    "Defines the method to authenticate the user of the client at the server.",
  ).nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentials.describe(
    "Defines the username and password references when UsernamePassword user authentication mode is selected.",
  ).nullish(),
  "x509Credentials": X509Credentials.describe(
    "Defines the certificate reference when Certificate user authentication mode is selected.",
  ).nullish(),
});

const OwnCertificate = z.looseObject({
  "certThumbprint": z.string().describe("Certificate thumbprint.").nullish(),
  "certSecretReference": z.string().describe(
    "Secret Reference name (cert and private key).",
  ).nullish(),
  "certPasswordReference": z.string().describe(
    "Secret Reference Name (Pfx or Pem password).",
  ).nullish(),
});

const TransportAuthentication = z.looseObject({
  "ownCertificates": z.array(OwnCertificate).describe(
    "Defines a reference to a secret which contains all certificates and private keys that can be used by the southbound connector connecting to the shop floor/OT device. The accepted extensions are .der for certificates and .pfx/.pem for private keys.",
  ).nullish(),
});

const AssetEndpointProfileStatusError = z.looseObject({
  "code": z.number().int().describe(
    "Error code for classification of errors (ex: 400, 404, 500, etc.).",
  ).nullish(),
  "message": z.string().describe(
    "Human readable helpful error message to provide additional context for error (ex: “targetAddress 'foo' is not a valid url”).",
  ).nullish(),
});

const AssetEndpointProfileStatus = z.looseObject({
  "errors": z.array(AssetEndpointProfileStatusError).describe(
    "Array object to transfer and persist errors that originate from the Edge.",
  ).nullish(),
});

const AssetEndpointProfileProperties = z.looseObject({
  "uuid": z.string().describe("Globally unique, immutable, non-reusable id.")
    .nullish(),
  "targetAddress": z.string().describe(
    "The local valid URI specifying the network address/DNS name of a southbound device. The scheme part of the targetAddress URI specifies the type of the device. The additionalConfiguration field holds further connector type specific configuration.",
  ).nullish(),
  "endpointProfileType": z.string().describe(
    "Defines the configuration for the connector type that is being used with the endpoint profile.",
  ).nullish(),
  "userAuthentication": Authentication.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "authentication": Authentication.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "transportAuthentication": TransportAuthentication.describe(
    "Defines the authentication mechanism for the southbound connector connecting to the shop floor/OT device.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains connectivity type specific further configuration (e.g. OPC UA, Modbus, ONVIF).",
  ).nullish(),
  "discoveredAssetEndpointProfileRef": z.string().describe(
    "Reference to a discovered asset endpoint profile. Populated only if the asset endpoint profile has been created from discovery flow. Discovered asset endpoint profile name must be provided.",
  ).nullish(),
  "status": AssetEndpointProfileStatus.describe(
    "Read only object to reflect changes that have occurred on the Edge. Similar to Kubernetes status property for custom resources.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const AssetEndpointProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Asset Endpoint Profile name parameter.")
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
  "properties": AssetEndpointProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AssetEndpointProfilePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the asset-endpoint-profile (path parameter assetEndpointProfileName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "targetAddress": z.string().describe(
      "The local valid URI specifying the network address/DNS name of a southbound device. The scheme part of the targetAddress URI specifies the type of the device. The additionalConfiguration field holds further connector type specific configuration.",
    ).nullish(),
    "endpointProfileType": z.string().describe(
      "Defines the configuration for the connector type that is being used with the endpoint profile.",
    ).nullish(),
    "userAuthentication": AuthenticationInput.describe(
      "Defines the client authentication mechanism to the server.",
    ).nullish(),
    "authentication": AuthenticationInput.describe(
      "Defines the client authentication mechanism to the server.",
    ).nullish(),
    "transportAuthentication": TransportAuthenticationInput.describe(
      "Defines the authentication mechanism for the southbound connector connecting to the shop floor/OT device.",
    ).nullish(),
    "additionalConfiguration": z.string().describe(
      "Stringified JSON that contains connectivity type specific further configuration (e.g. OPC UA, Modbus, ONVIF).",
    ).nullish(),
    "discoveredAssetEndpointProfileRef": z.string().describe(
      "Reference to a discovered asset endpoint profile. Populated only if the asset endpoint profile has been created from discovery flow. Discovered asset endpoint profile name must be provided. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/assetEndpointProfiles. Registered at `@swamp/azure/deviceregistry/asset-endpoint-profile`. */
export const model = {
  type: "@swamp/azure/deviceregistry/asset-endpoint-profile",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/assetEndpointProfiles as last read from Azure",
      schema: AssetEndpointProfile,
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
        "A asset-endpoint-profile found by list, named from its ARM ID",
      schema: AssetEndpointProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the asset-endpoint-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AssetEndpointProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the asset-endpoint-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AssetEndpointProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AssetEndpointProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List asset-endpoint-profile resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
