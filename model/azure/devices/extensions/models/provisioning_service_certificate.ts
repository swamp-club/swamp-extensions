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

// Auto-generated extension model for @swamp/azure/devices/provisioning-service-certificate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices/provisioningServices/certificates.
 *
 * The X509 Certificate.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}",
    "lro": false,
    "query": [
      {
        "arg": "certificate.name",
        "wire": "certificate.name",
      },
      {
        "arg": "certificate.rawBytes",
        "wire": "certificate.rawBytes",
      },
      {
        "arg": "certificate.isVerified",
        "wire": "certificate.isVerified",
      },
      {
        "arg": "certificate.purpose",
        "wire": "certificate.purpose",
      },
      {
        "arg": "certificate.created",
        "wire": "certificate.created",
      },
      {
        "arg": "certificate.lastUpdated",
        "wire": "certificate.lastUpdated",
      },
      {
        "arg": "certificate.hasPrivateKey",
        "wire": "certificate.hasPrivateKey",
      },
      {
        "arg": "certificate.nonce",
        "wire": "certificate.nonce",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "generateVerificationCode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}/generateVerificationCode",
    "lro": false,
    "query": [
      {
        "arg": "certificate.name",
        "wire": "certificate.name",
      },
      {
        "arg": "certificate.rawBytes",
        "wire": "certificate.rawBytes",
      },
      {
        "arg": "certificate.isVerified",
        "wire": "certificate.isVerified",
      },
      {
        "arg": "certificate.purpose",
        "wire": "certificate.purpose",
      },
      {
        "arg": "certificate.created",
        "wire": "certificate.created",
      },
      {
        "arg": "certificate.lastUpdated",
        "wire": "certificate.lastUpdated",
      },
      {
        "arg": "certificate.hasPrivateKey",
        "wire": "certificate.hasPrivateKey",
      },
      {
        "arg": "certificate.nonce",
        "wire": "certificate.nonce",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "verifyCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}/verify",
    "lro": false,
    "query": [
      {
        "arg": "certificate.name",
        "wire": "certificate.name",
      },
      {
        "arg": "certificate.rawBytes",
        "wire": "certificate.rawBytes",
      },
      {
        "arg": "certificate.isVerified",
        "wire": "certificate.isVerified",
      },
      {
        "arg": "certificate.purpose",
        "wire": "certificate.purpose",
      },
      {
        "arg": "certificate.created",
        "wire": "certificate.created",
      },
      {
        "arg": "certificate.lastUpdated",
        "wire": "certificate.lastUpdated",
      },
      {
        "arg": "certificate.hasPrivateKey",
        "wire": "certificate.hasPrivateKey",
      },
      {
        "arg": "certificate.nonce",
        "wire": "certificate.nonce",
      },
    ],
    "bodyFields": [
      {
        "arg": "certificate",
        "wire": "certificate",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Devices",
    "resourceType": "provisioningServices/certificates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/certificates/{certificateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "provisioningServiceName": "provisioningServiceName",
      "certificateName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-08-31",
        null,
      ],
      [
        "properties",
        "2022-02-05",
        null,
      ],
      [
        "properties.isVerified",
        "2022-02-05",
        null,
      ],
      [
        "properties.certificate",
        "2022-02-05",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificatePropertiesInput = z.object({
  "isVerified": z.boolean().describe(
    "Determines whether certificate has been verified.",
  ).nullish(),
  "certificate": z.string().describe(
    "base-64 representation of X509 certificate .cer file or just .pem file content.",
  ).nullish(),
});

const CertificatePropertiesCreate: z.ZodType = z.object({
  "isVerified": z.boolean().nullish(),
  "certificate": z.string().nullish(),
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

const CertificateProperties = z.looseObject({
  "subject": z.string().describe("The certificate's subject name.").nullish(),
  "expiry": z.string().describe("The certificate's expiration date and time.")
    .nullish(),
  "thumbprint": z.string().describe("The certificate's thumbprint.").nullish(),
  "isVerified": z.boolean().describe(
    "Determines whether certificate has been verified.",
  ).nullish(),
  "certificate": z.string().describe(
    "base-64 representation of X509 certificate .cer file or just .pem file content.",
  ).nullish(),
  "created": z.string().describe("The certificate's creation date and time.")
    .nullish(),
  "updated": z.string().describe("The certificate's last update date and time.")
    .nullish(),
});

const CertificateResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the certificate to retrieve.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CertificateProperties.describe("properties of a certificate")
    .nullish(),
  "etag": z.string().describe("The entity tag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CertificatePropertiesCreate.nullish(),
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
  "provisioningServiceName": z.string().describe(
    "Path parameter provisioningServiceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the provisioning-service-certificate (path parameter certificateName).",
  ).optional(),
  "properties": CertificatePropertiesInput.describe(
    "properties of a certificate",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Devices/provisioningServices/certificates. Registered at `@swamp/azure/devices/provisioning-service-certificate`. */
export const model = {
  type: "@swamp/azure/devices/provisioning-service-certificate",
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
        "Microsoft.Devices/provisioningServices/certificates as last read from Azure",
      schema: CertificateResponse,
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
        "A provisioning-service-certificate found by list, named from its ARM ID",
      schema: CertificateResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provisioning-service-certificate, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the certificate. This is required to update an existing certificate, and ignored while creating a brand new certificate.",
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
      description: "Get the certificate from the provisioning service.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the certificate.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provisioning-service-certificate is gone.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the certificate.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified certificate associated with the Provisioning Service",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the certificate"),
        "certificate.name": z.string().describe(
          "This is optional, and it is the Common Name of the certificate.",
        ).optional(),
        "certificate.rawBytes": z.string().describe(
          "Raw data within the certificate.",
        ).optional(),
        "certificate.isVerified": z.boolean().describe(
          "Indicates if certificate has been verified by owner of the private key.",
        ).optional(),
        "certificate.purpose": z.string().describe(
          "A description that mentions the purpose of the certificate. Known values: clientAuthentication, serverAuthentication.",
        ).optional(),
        "certificate.created": z.string().describe(
          "Time the certificate is created.",
        ).optional(),
        "certificate.lastUpdated": z.string().describe(
          "Certificate last updated time.",
        ).optional(),
        "certificate.hasPrivateKey": z.boolean().describe(
          "Indicates if the certificate contains a private key.",
        ).optional(),
        "certificate.nonce": z.string().describe(
          "Random number generated to indicate Proof of Possession.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provisioning-service-certificate resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "generateVerificationCode": {
      description: "Generate verification code for Proof of Possession.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the certificate. This is required to update an existing certificate, and ignored while creating a brand new certificate.",
        ),
        "certificate.name": z.string().describe(
          "Common Name for the certificate.",
        ).optional(),
        "certificate.rawBytes": z.string().describe("Raw data of certificate.")
          .optional(),
        "certificate.isVerified": z.boolean().describe(
          "Indicates if the certificate has been verified by owner of the private key.",
        ).optional(),
        "certificate.purpose": z.string().describe(
          "Description mentioning the purpose of the certificate. Known values: clientAuthentication, serverAuthentication.",
        ).optional(),
        "certificate.created": z.string().describe(
          "Time the certificate is created.",
        ).optional(),
        "certificate.lastUpdated": z.string().describe(
          "Certificate last updated time.",
        ).optional(),
        "certificate.hasPrivateKey": z.boolean().describe(
          "Indicates if the certificate contains private key.",
        ).optional(),
        "certificate.nonce": z.string().describe(
          "Random number generated to indicate Proof of Possession.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateVerificationCode"],
          "generateVerificationCode",
          args,
          true,
        ),
    },
    "verifyCertificate": {
      description:
        "Verifies the certificate's private key possession by providing the leaf cert issued by the verifying pre uploaded certificate.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the certificate."),
        "certificate.name": z.string().describe(
          "Common Name for the certificate.",
        ).optional(),
        "certificate.rawBytes": z.string().describe("Raw data of certificate.")
          .optional(),
        "certificate.isVerified": z.boolean().describe(
          "Indicates if the certificate has been verified by owner of the private key.",
        ).optional(),
        "certificate.purpose": z.string().describe(
          "Describe the purpose of the certificate. Known values: clientAuthentication, serverAuthentication.",
        ).optional(),
        "certificate.created": z.string().describe(
          "Time the certificate is created.",
        ).optional(),
        "certificate.lastUpdated": z.string().describe(
          "Certificate last updated time.",
        ).optional(),
        "certificate.hasPrivateKey": z.boolean().describe(
          "Indicates if the certificate contains private key.",
        ).optional(),
        "certificate.nonce": z.string().describe(
          "Random number generated to indicate Proof of Possession.",
        ).optional(),
        "certificate": z.string().describe(
          "base-64 representation of X509 certificate .cer file or just .pem file content.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["verifyCertificate"],
          "verifyCertificate",
          args,
          true,
        ),
    },
  },
};
