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

// Auto-generated extension model for @swamp/azure/codesigning/code-signing-account-certificate-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CodeSigning/codeSigningAccounts/certificateProfiles.
 *
 * Certificate profile resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-15-preview",
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-15-preview",
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-15-preview",
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
  },
  "list:listByCodeSigningAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-15-preview",
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
  },
  "revokeCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}/revokeCertificate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "serialNumber",
        "wire": "serialNumber",
      },
      {
        "arg": "thumbprint",
        "wire": "thumbprint",
      },
      {
        "arg": "effectiveAt",
        "wire": "effectiveAt",
      },
      {
        "arg": "reason",
        "wire": "reason",
      },
      {
        "arg": "remarks",
        "wire": "remarks",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
  },
  "revokeCertificates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}/revokeCertificates",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "revokeCertificates",
        "wire": "revokeCertificates",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CodeSigning",
    "resourceType": "codeSigningAccounts/certificateProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CodeSigning/codeSigningAccounts/{accountName}/certificateProfiles/{profileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "profileName": "name",
    },
    "knownApiVersions": [
      "2026-05-15-preview",
      "2025-10-13",
      "2024-09-30-preview",
      "2024-02-05-preview",
    ],
    "fieldVersions": [
      [
        "properties.programType",
        "2026-05-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificateProfilePropertiesInput = z.object({
  "profileType": z.string().describe(
    "Profile type of the certificate. Known values: PublicTrust, PrivateTrust, PrivateTrustCIPolicy, VBSEnclave, PublicTrustTest.",
  ),
  "includeStreetAddress": z.boolean().describe(
    "Whether to include STREET in the certificate subject name.",
  ).nullish(),
  "includeCity": z.boolean().describe(
    "Whether to include L in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "includeState": z.boolean().describe(
    "Whether to include S in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "includeCountry": z.boolean().describe(
    "Whether to include C in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "includePostalCode": z.boolean().describe(
    "Whether to include PC in the certificate subject name.",
  ).nullish(),
  "identityValidationId": z.string().describe(
    "Identity validation id used for the certificate subject name.",
  ),
  "programType": z.string().describe(
    "Indicates whether the resource is intended for a specific usage scenario.",
  ).nullish(),
});

const CertificateProfilePropertiesCreate: z.ZodType = z.object({
  "profileType": z.string().nullish(),
  "includeStreetAddress": z.boolean().nullish(),
  "includeCity": z.boolean().nullish(),
  "includeState": z.boolean().nullish(),
  "includeCountry": z.boolean().nullish(),
  "includePostalCode": z.boolean().nullish(),
  "identityValidationId": z.string().nullish(),
  "programType": z.string().nullish(),
});

const RevokeCertificateInput = z.object({
  "serialNumber": z.string().describe("Serial number of the certificate."),
  "thumbprint": z.string().describe("Thumbprint of the certificate."),
  "effectiveAt": z.string().describe(
    "The timestamp when the revocation is effective.",
  ),
  "reason": z.string().describe("Reason for the revocation."),
  "remarks": z.string().describe("Remarks for the revocation.").nullish(),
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

const Revocation = z.looseObject({
  "requestedAt": z.string().describe(
    "The timestamp when the revocation is requested.",
  ).nullish(),
  "effectiveAt": z.string().describe(
    "The timestamp when the revocation is effective.",
  ).nullish(),
  "reason": z.string().describe("Reason for revocation.").nullish(),
  "remarks": z.string().describe("Remarks for the revocation.").nullish(),
  "status": z.string().describe("Status of the revocation.").nullish(),
  "failureReason": z.string().describe("Reason for the revocation failure.")
    .nullish(),
});

const Certificate = z.looseObject({
  "serialNumber": z.string().describe("Serial number of the certificate.")
    .nullish(),
  "enhancedKeyUsage": z.string().describe(
    "Enhanced key usage of the certificate.",
  ).nullish(),
  "subjectName": z.string().describe("Subject name of the certificate.")
    .nullish(),
  "thumbprint": z.string().describe("Thumbprint of the certificate.").nullish(),
  "createdDate": z.string().describe("Certificate created date.").nullish(),
  "expiryDate": z.string().describe("Certificate expiry date.").nullish(),
  "status": z.string().describe("Status of the certificate.").nullish(),
  "revocation": Revocation.describe("Revocations history of a certificate.")
    .nullish(),
});

const CertificateProfileProperties = z.looseObject({
  "profileType": z.string().describe("Profile type of the certificate.")
    .nullish(),
  "commonName": z.string().describe(
    "Used as CN in the certificate subject name.",
  ).nullish(),
  "organization": z.string().describe(
    "Used as O in the certificate subject name.",
  ).nullish(),
  "organizationUnit": z.string().describe(
    "Used as OU in the private trust certificate subject name.",
  ).nullish(),
  "streetAddress": z.string().describe(
    "Used as STREET in the certificate subject name.",
  ).nullish(),
  "includeStreetAddress": z.boolean().describe(
    "Whether to include STREET in the certificate subject name.",
  ).nullish(),
  "city": z.string().describe("Used as L in the certificate subject name.")
    .nullish(),
  "includeCity": z.boolean().describe(
    "Whether to include L in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "state": z.string().describe("Used as S in the certificate subject name.")
    .nullish(),
  "includeState": z.boolean().describe(
    "Whether to include S in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "country": z.string().describe("Used as C in the certificate subject name.")
    .nullish(),
  "includeCountry": z.boolean().describe(
    "Whether to include C in the certificate subject name. Applicable only for private trust, private trust ci profile types",
  ).nullish(),
  "postalCode": z.string().describe(
    "Used as PC in the certificate subject name.",
  ).nullish(),
  "includePostalCode": z.boolean().describe(
    "Whether to include PC in the certificate subject name.",
  ).nullish(),
  "enhancedKeyUsage": z.string().describe(
    "Enhanced key usage of the certificate.",
  ).nullish(),
  "identityValidationId": z.string().describe(
    "Identity validation id used for the certificate subject name.",
  ).nullish(),
  "programType": z.string().describe(
    "Indicates whether the resource is intended for a specific usage scenario.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Status of the current operation on certificate profile.",
  ).nullish(),
  "status": z.string().describe("Status of the certificate profile.").nullish(),
  "certificates": z.array(Certificate).describe("List of renewed certificates.")
    .nullish(),
});

const CertificateProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Certificate profile name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CertificateProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CertificateProfilePropertiesCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the code-signing-account-certificate-profile (path parameter profileName).",
  ).optional(),
  "properties": CertificateProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CodeSigning/codeSigningAccounts/certificateProfiles. Registered at `@swamp/azure/codesigning/code-signing-account-certificate-profile`. */
export const model = {
  type: "@swamp/azure/codesigning/code-signing-account-certificate-profile",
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
        "Microsoft.CodeSigning/codeSigningAccounts/certificateProfiles as last read from Azure",
      schema: CertificateProfile,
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
        "A code-signing-account-certificate-profile found by list, named from its ARM ID",
      schema: CertificateProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the code-signing-account-certificate-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Get details of a certificate profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the code-signing-account-certificate-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a certificate profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List code-signing-account-certificate-profile resources; each is stored as an item named from its ARM ID. Operations: listByCodeSigningAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByCodeSigningAccount"]).default(
          "listByCodeSigningAccount",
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
    "revokeCertificate": {
      description: "Revoke a certificate under a certificate profile.",
      arguments: z.object({
        "serialNumber": z.string().describe("Serial number of the certificate.")
          .nullish(),
        "thumbprint": z.string().describe("Thumbprint of the certificate.")
          .nullish(),
        "effectiveAt": z.string().describe(
          "The timestamp when the revocation is effective.",
        ).nullish(),
        "reason": z.string().describe("Reason for the revocation.").nullish(),
        "remarks": z.string().describe("Remarks for the revocation.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeCertificate"],
          "revokeCertificate",
          args,
          true,
        ),
    },
    "revokeCertificates": {
      description: "Revokes certificates under a certificate profile.",
      arguments: z.object({
        "revokeCertificates": z.array(RevokeCertificateInput).describe(
          "List of certificates to be revoked in a certificate profile.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeCertificates"],
          "revokeCertificates",
          args,
          true,
        ),
    },
  },
};
