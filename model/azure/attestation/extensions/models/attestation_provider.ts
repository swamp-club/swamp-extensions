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

// Auto-generated extension model for @swamp/azure/attestation/attestation-provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Attestation/attestationProviders.
 *
 * Attestation service response message.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Attestation/attestationProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
  },
  "listByProvider": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Attestation",
    "resourceType": "attestationProviders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Attestation/attestationProviders/{providerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "providerName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2018-09-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2020-10-01",
        null,
      ],
      [
        "tags",
        "2020-10-01",
        null,
      ],
      [
        "properties",
        "2020-10-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-06-01",
        null,
      ],
      [
        "properties.policySigningCertificates",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].alg",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].crv",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].d",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].dp",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].dq",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].e",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].k",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].kid",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].kty",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].n",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].p",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].q",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].qi",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].use",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].x",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].x5c",
        "2020-10-01",
        null,
      ],
      [
        "properties.policySigningCertificates.keys[].y",
        "2020-10-01",
        null,
      ],
      [
        "properties.tpmAttestationAuthentication",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const JsonWebKeyInput = z.object({
  "alg": z.string().describe(
    'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
  ).nullish(),
  "crv": z.string().describe(
    'The "crv" (curve) parameter identifies the curve type',
  ).nullish(),
  "d": z.string().describe("RSA private exponent or ECC private key").nullish(),
  "dp": z.string().describe("RSA Private Key Parameter").nullish(),
  "dq": z.string().describe("RSA Private Key Parameter").nullish(),
  "e": z.string().describe("RSA public exponent, in Base64").nullish(),
  "k": z.string().describe("Symmetric key").nullish(),
  "kid": z.string().describe(
    'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
  ).nullish(),
  "kty": z.string().describe(
    'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
  ),
  "n": z.string().describe("RSA modulus, in Base64").nullish(),
  "p": z.string().describe("RSA secret prime").nullish(),
  "q": z.string().describe("RSA secret prime, with p < q").nullish(),
  "qi": z.string().describe("RSA Private Key Parameter").nullish(),
  "use": z.string().describe(
    'Use ("public key use") identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
  ).nullish(),
  "x": z.string().describe("X coordinate for the Elliptic Curve point")
    .nullish(),
  "x5c": z.array(z.string()).describe(
    'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
  ).nullish(),
  "y": z.string().describe("Y coordinate for the Elliptic Curve point")
    .nullish(),
});

const JsonWebKeySetInput = z.object({
  "keys": z.array(JsonWebKeyInput).describe(
    'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
  ).nullish(),
});

const JsonWebKeyCreate: z.ZodType = z.object({
  "alg": z.string().nullish(),
  "crv": z.string().nullish(),
  "d": z.string().nullish(),
  "dp": z.string().nullish(),
  "dq": z.string().nullish(),
  "e": z.string().nullish(),
  "k": z.string().nullish(),
  "kid": z.string().nullish(),
  "kty": z.string().nullish(),
  "n": z.string().nullish(),
  "p": z.string().nullish(),
  "q": z.string().nullish(),
  "qi": z.string().nullish(),
  "use": z.string().nullish(),
  "x": z.string().nullish(),
  "x5c": z.array(z.string()).nullish(),
  "y": z.string().nullish(),
});

const JsonWebKeySetCreate: z.ZodType = z.object({
  "keys": z.array(JsonWebKeyCreate).nullish(),
});

const AttestationServiceCreationSpecificParamsCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "policySigningCertificates": JsonWebKeySetCreate.nullish(),
  "tpmAttestationAuthentication": z.string().nullish(),
});

const AttestationServicePatchSpecificParamsUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "tpmAttestationAuthentication": z.string().nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const StatusResult = z.looseObject({
  "trustModel": z.string().describe("Trust model for the attestation provider.")
    .nullish(),
  "status": z.string().describe("Status of attestation service.").nullish(),
  "attestUri": z.string().describe("Gets the uri of attestation service")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Controls whether traffic from the public network is allowed to access the Attestation Provider APIs.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections associated with the attestation provider.",
  ).nullish(),
  "tpmAttestationAuthentication": z.string().describe(
    "The setting that controls whether authentication is enabled or disabled for TPM Attestation REST APIs.",
  ).nullish(),
});

const AttestationProvider = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the attestation provider.").nullish(),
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
  "properties": StatusResult.describe("Describes Attestation service status.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AttestationServiceCreationSpecificParamsCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AttestationServicePatchSpecificParamsUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the attestation-provider (path parameter providerName).",
  ).optional(),
  "location": z.string().describe(
    "The supported Azure location where the attestation provider should be created.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags that will be assigned to the attestation provider.",
  ).nullish(),
  "properties": z.object({
    "publicNetworkAccess": z.string().describe(
      "Controls whether traffic from the public network is allowed to access the Attestation Provider APIs. Known values: Enabled, Disabled.",
    ).nullish(),
    "policySigningCertificates": JsonWebKeySetInput.describe(
      "JSON Web Key Set defining a set of X.509 Certificates that will represent the parent certificate for the signing certificate used for policy operations",
    ).nullish(),
    "tpmAttestationAuthentication": z.string().describe(
      "The setting that controls whether authentication is enabled or disabled for TPM Attestation REST APIs. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Properties of the attestation provider").nullish(),
});

/** Swamp extension model for Microsoft.Attestation/attestationProviders. Registered at `@swamp/azure/attestation/attestation-provider`. */
export const model = {
  type: "@swamp/azure/attestation/attestation-provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, properties",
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
        "Microsoft.Attestation/attestationProviders as last read from Azure",
      schema: AttestationProvider,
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
        "A attestation-provider found by list, named from its ARM ID",
      schema: AttestationProvider,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the attestation-provider, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the status of Attestation Provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the attestation-provider is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the Attestation Provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Attestation Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List attestation-provider resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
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
    "listByProvider": {
      description:
        "Gets the private link resources supported for the attestation provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByProvider"],
          "listByProvider",
          args,
          false,
        ),
    },
  },
};
