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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-capacity-pool-volume-bucket
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/buckets.
 *
 * Bucket resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "generateCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}/generateCredentials",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyPairExpiryDays",
        "wire": "keyPairExpiryDays",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
  },
  "generateAkvCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}/generateAkvCredentials",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyPairExpiryDays",
        "wire": "keyPairExpiryDays",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "refreshCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}/refreshCertificate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/capacityPools/volumes/buckets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/buckets/{bucketName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "volumeName": "volumeName",
      "bucketName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.path",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser.nfsUser",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser.nfsUser.userId",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser.nfsUser.groupId",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser.cifsUser",
        "2025-06-01",
        null,
      ],
      [
        "properties.fileSystemUser.cifsUser.username",
        "2025-06-01",
        null,
      ],
      [
        "properties.server",
        "2025-06-01",
        null,
      ],
      [
        "properties.server.fqdn",
        "2025-06-01",
        null,
      ],
      [
        "properties.server.certificateObject",
        "2026-01-01",
        null,
      ],
      [
        "properties.server.onCertificateConflictAction",
        "2026-01-01",
        null,
      ],
      [
        "properties.permissions",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.certificateAkvDetails",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.certificateAkvDetails.certificateKeyVaultUri",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.certificateAkvDetails.certificateName",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.certificateAkvDetails.userAssignedIdentity",
        "2026-04-01",
        null,
      ],
      [
        "properties.akvDetails.credentialsAkvDetails",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.credentialsAkvDetails.credentialsKeyVaultUri",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.credentialsAkvDetails.secretName",
        "2025-06-01",
        null,
      ],
      [
        "properties.akvDetails.credentialsAkvDetails.userAssignedIdentity",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NfsUserInput = z.object({
  "userId": z.number().int().describe("The NFS user's UID").nullish(),
  "groupId": z.number().int().describe("The NFS user's GID").nullish(),
});

const CifsUserInput = z.object({
  "username": z.string().describe("The CIFS user's username").nullish(),
});

const FileSystemUserInput = z.object({
  "nfsUser": NfsUserInput.describe(
    "The effective NFS User ID and Group ID when accessing the volume data.",
  ).nullish(),
  "cifsUser": CifsUserInput.describe(
    "The effective CIFS username when accessing the volume data.",
  ).nullish(),
});

const BucketServerPropertiesInput = z.object({
  "fqdn": z.string().describe(
    "The host part of the bucket URL, resolving to the bucket IP address and allowed by the server certificate.",
  ).nullish(),
  "certificateObject": z.string().meta({ sensitive: true }).describe(
    "The base64-encoded contents of a PEM file, which includes both the bucket server's certificate and private key. It is generated by the end user and allows the user to access volume data in a read-only manner.\nNote: This is only used when Azure Key Vault is not configured. This property is mutually exclusive with the Azure Key Vault 'akv' properties.",
  ).nullish(),
  "onCertificateConflictAction": z.string().describe(
    "Action to take when there is a certificate conflict.\nPossible values include: 'Update', 'Fail' Known values: Update, Fail.",
  ).nullish(),
});

const CertificateAkvDetailsInput = z.object({
  "certificateKeyVaultUri": z.string().describe(
    "The base URI of the Azure Key Vault that is used when retrieving the bucket certificate.",
  ).nullish(),
  "certificateName": z.string().describe(
    "The name of the bucket server certificate stored in the Azure Key Vault.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "Optional resource ID of the managed identity that has access to the Azure Key Vault (AKV) secret. If a value is provided, it is used to find a matching entry in the account's collection of user-assigned managed identities. If no match is found, an exception is thrown. If no value is provided, the system-assigned managed identity is used.",
  ).nullish(),
});

const CredentialsAkvDetailsInput = z.object({
  "credentialsKeyVaultUri": z.string().describe(
    "The base URI of the Azure Key Vault that is used when storing the bucket credentials.",
  ).nullish(),
  "secretName": z.string().describe(
    'The name of the secret stored in Azure Key Vault. The associated key pair has the following structure:\n\n{\n"access_key_id": "<REDACTED>",\n"secret_access_key": "<REDACTED>"\n}',
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "Optional resource ID of the managed identity that has access to the Azure Key Vault (AKV) secret. If a value is provided, it is used to find a matching entry in the account's collection of user-assigned managed identities. If no match is found, an exception is thrown. If no value is provided, the system-assigned managed identity is used.",
  ).nullish(),
});

const AzureKeyVaultDetailsInput = z.object({
  "certificateAkvDetails": CertificateAkvDetailsInput.describe(
    "Specifies the Azure Key Vault settings for retrieving the bucket server certificate.",
  ).nullish(),
  "credentialsAkvDetails": CredentialsAkvDetailsInput.describe(
    "Specifies the Azure Key Vault settings for storing the bucket credentials.",
  ).nullish(),
});

const BucketPropertiesInput = z.object({
  "path": z.string().describe(
    "The volume path mounted inside the bucket. The default is the root path '/' if no value is provided when the bucket is created. Set at create; cannot change.",
  ).nullish(),
  "fileSystemUser": FileSystemUserInput.describe(
    "File System user having access to volume data. For Unix, this is the user's uid and gid. For Windows, this is the user's username. Note that the Unix and Windows user details are mutually exclusive, meaning one or other must be supplied, but not both.",
  ).nullish(),
  "server": BucketServerPropertiesInput.describe(
    "Properties of the server managing the lifecycle of volume buckets",
  ).nullish(),
  "permissions": z.string().describe(
    "Access permissions for the bucket. Either ReadOnly or ReadWrite. The default is ReadOnly if no value is provided during bucket creation. Known values: ReadOnly, ReadWrite.",
  ).nullish(),
  "akvDetails": AzureKeyVaultDetailsInput.describe(
    "Specifies the Azure Key Vault settings. These are used when\na) retrieving the bucket server certificate, and\nb) storing the bucket credentials\n\nNotes:\n\n1. If a bucket certificate was previously provided directly using the certificateObject property, it is possible to subsequently use the Azure Key Vault for certificate management by using these 'akvDetails' properties. However, once Azure Key Vault is configured, it is no longer possible to provide the certificate directly via the certificateObject property.\n2. These properties are mutually exclusive with the server.certificateObject property.",
  ).nullish(),
});

const NfsUserCreate: z.ZodType = z.object({
  "userId": z.number().int().nullish(),
  "groupId": z.number().int().nullish(),
});

const CifsUserCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
});

const FileSystemUserCreate: z.ZodType = z.object({
  "nfsUser": NfsUserCreate.nullish(),
  "cifsUser": CifsUserCreate.nullish(),
});

const BucketServerPropertiesCreate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "certificateObject": z.string().nullish(),
  "onCertificateConflictAction": z.string().nullish(),
});

const CertificateAkvDetailsCreate: z.ZodType = z.object({
  "certificateKeyVaultUri": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const CredentialsAkvDetailsCreate: z.ZodType = z.object({
  "credentialsKeyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const AzureKeyVaultDetailsCreate: z.ZodType = z.object({
  "certificateAkvDetails": CertificateAkvDetailsCreate.nullish(),
  "credentialsAkvDetails": CredentialsAkvDetailsCreate.nullish(),
});

const BucketPropertiesCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "fileSystemUser": FileSystemUserCreate.nullish(),
  "server": BucketServerPropertiesCreate.nullish(),
  "permissions": z.string().nullish(),
  "akvDetails": AzureKeyVaultDetailsCreate.nullish(),
});

const NfsUserUpdate: z.ZodType = z.object({
  "userId": z.number().int().nullish(),
  "groupId": z.number().int().nullish(),
});

const CifsUserUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
});

const FileSystemUserUpdate: z.ZodType = z.object({
  "nfsUser": NfsUserUpdate.nullish(),
  "cifsUser": CifsUserUpdate.nullish(),
});

const BucketServerPatchPropertiesUpdate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "certificateObject": z.string().nullish(),
  "onCertificateConflictAction": z.string().nullish(),
});

const CertificateAkvDetailsUpdate: z.ZodType = z.object({
  "certificateKeyVaultUri": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const CredentialsAkvDetailsUpdate: z.ZodType = z.object({
  "credentialsKeyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const AzureKeyVaultDetailsUpdate: z.ZodType = z.object({
  "certificateAkvDetails": CertificateAkvDetailsUpdate.nullish(),
  "credentialsAkvDetails": CredentialsAkvDetailsUpdate.nullish(),
});

const BucketPatchPropertiesUpdate: z.ZodType = z.object({
  "fileSystemUser": FileSystemUserUpdate.nullish(),
  "server": BucketServerPatchPropertiesUpdate.nullish(),
  "permissions": z.string().nullish(),
  "akvDetails": AzureKeyVaultDetailsUpdate.nullish(),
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

const NfsUser = z.looseObject({
  "userId": z.number().int().describe("The NFS user's UID").nullish(),
  "groupId": z.number().int().describe("The NFS user's GID").nullish(),
});

const CifsUser = z.looseObject({
  "username": z.string().describe("The CIFS user's username").nullish(),
});

const FileSystemUser = z.looseObject({
  "nfsUser": NfsUser.describe(
    "The effective NFS User ID and Group ID when accessing the volume data.",
  ).nullish(),
  "cifsUser": CifsUser.describe(
    "The effective CIFS username when accessing the volume data.",
  ).nullish(),
});

const BucketServerProperties = z.looseObject({
  "fqdn": z.string().describe(
    "The host part of the bucket URL, resolving to the bucket IP address and allowed by the server certificate.",
  ).nullish(),
  "certificateCommonName": z.string().describe(
    "Certificate Common Name taken from the certificate installed on the bucket server",
  ).nullish(),
  "certificateExpiryDate": z.string().describe(
    "The bucket server's certificate expiry date.",
  ).nullish(),
  "ipAddress": z.string().describe("The bucket server's IPv4 address")
    .nullish(),
  "certificateObject": z.string().meta({ sensitive: true }).describe(
    "The base64-encoded contents of a PEM file, which includes both the bucket server's certificate and private key. It is generated by the end user and allows the user to access volume data in a read-only manner.\nNote: This is only used when Azure Key Vault is not configured. This property is mutually exclusive with the Azure Key Vault 'akv' properties.",
  ).nullish(),
  "onCertificateConflictAction": z.string().describe(
    "Action to take when there is a certificate conflict.\nPossible values include: 'Update', 'Fail'",
  ).nullish(),
});

const CertificateAkvDetails = z.looseObject({
  "certificateKeyVaultUri": z.string().describe(
    "The base URI of the Azure Key Vault that is used when retrieving the bucket certificate.",
  ).nullish(),
  "certificateName": z.string().describe(
    "The name of the bucket server certificate stored in the Azure Key Vault.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "Optional resource ID of the managed identity that has access to the Azure Key Vault (AKV) secret. If a value is provided, it is used to find a matching entry in the account's collection of user-assigned managed identities. If no match is found, an exception is thrown. If no value is provided, the system-assigned managed identity is used.",
  ).nullish(),
});

const CredentialsAkvDetails = z.looseObject({
  "credentialsKeyVaultUri": z.string().describe(
    "The base URI of the Azure Key Vault that is used when storing the bucket credentials.",
  ).nullish(),
  "secretName": z.string().describe(
    'The name of the secret stored in Azure Key Vault. The associated key pair has the following structure:\n\n{\n"access_key_id": "<REDACTED>",\n"secret_access_key": "<REDACTED>"\n}',
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "Optional resource ID of the managed identity that has access to the Azure Key Vault (AKV) secret. If a value is provided, it is used to find a matching entry in the account's collection of user-assigned managed identities. If no match is found, an exception is thrown. If no value is provided, the system-assigned managed identity is used.",
  ).nullish(),
});

const AzureKeyVaultDetails = z.looseObject({
  "certificateAkvDetails": CertificateAkvDetails.describe(
    "Specifies the Azure Key Vault settings for retrieving the bucket server certificate.",
  ).nullish(),
  "credentialsAkvDetails": CredentialsAkvDetails.describe(
    "Specifies the Azure Key Vault settings for storing the bucket credentials.",
  ).nullish(),
});

const BucketProperties = z.looseObject({
  "path": z.string().describe(
    "The volume path mounted inside the bucket. The default is the root path '/' if no value is provided when the bucket is created.",
  ).nullish(),
  "fileSystemUser": FileSystemUser.describe(
    "File System user having access to volume data. For Unix, this is the user's uid and gid. For Windows, this is the user's username. Note that the Unix and Windows user details are mutually exclusive, meaning one or other must be supplied, but not both.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Provisioning state of the resource").nullish(),
  "status": z.string().describe(
    'The bucket credentials status. There states:\n\n"NoCredentialsSet": Access and Secret key pair have not been generated.\n"CredentialsExpired": Access and Secret key pair have expired.\n"Active": The certificate has been installed and credentials are unexpired.',
  ).nullish(),
  "server": BucketServerProperties.describe(
    "Properties of the server managing the lifecycle of volume buckets",
  ).nullish(),
  "permissions": z.string().describe(
    "Access permissions for the bucket. Either ReadOnly or ReadWrite. The default is ReadOnly if no value is provided during bucket creation.",
  ).nullish(),
  "akvDetails": AzureKeyVaultDetails.describe(
    "Specifies the Azure Key Vault settings. These are used when\na) retrieving the bucket server certificate, and\nb) storing the bucket credentials\n\nNotes:\n\n1. If a bucket certificate was previously provided directly using the certificateObject property, it is possible to subsequently use the Azure Key Vault for certificate management by using these 'akvDetails' properties. However, once Azure Key Vault is configured, it is no longer possible to provide the certificate directly via the certificateObject property.\n2. These properties are mutually exclusive with the server.certificateObject property.",
  ).nullish(),
});

const Bucket = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the bucket").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BucketProperties.describe("Bucket properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BucketPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BucketPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "volumeName": z.string().describe("Path parameter volumeName.").optional(),
  "name": z.string().describe(
    "Name of the net-app-account-capacity-pool-volume-bucket (path parameter bucketName).",
  ).optional(),
  "properties": z.object({
    "path": z.string().describe(
      "The volume path mounted inside the bucket. The default is the root path '/' if no value is provided when the bucket is created. Set at create; cannot change.",
    ).nullish(),
    "fileSystemUser": FileSystemUserInput.describe(
      "File System user having access to volume data. For Unix, this is the user's uid and gid. For Windows, this is the user's username. Note that the Unix and Windows user details are mutually exclusive, meaning one or other must be supplied, but not both.",
    ).nullish(),
    "server": z.object({
      "fqdn": z.string().describe(
        "The host part of the bucket URL, resolving to the bucket IP address and allowed by the server certificate.",
      ).nullish(),
      "certificateObject": z.string().meta({ sensitive: true }).describe(
        "The base64-encoded contents of a PEM file, which includes both the bucket server's certificate and private key. It is generated by the end user and allows the user to access volume data in a read-only manner.\nNote: This is only used when Azure Key Vault is not configured. This property is mutually exclusive with the Azure Key Vault 'akv' properties.",
      ).nullish(),
      "onCertificateConflictAction": z.string().describe(
        "Action to take when there is a certificate conflict.\nPossible values include: 'Update', 'Fail' Known values: Update, Fail.",
      ).nullish(),
    }).describe(
      "Properties of the server managing the lifecycle of volume buckets",
    ).nullish(),
    "permissions": z.string().describe(
      "Access permissions for the bucket. Either ReadOnly or ReadWrite. The default is ReadOnly if no value is provided during bucket creation. Known values: ReadOnly, ReadWrite.",
    ).nullish(),
    "akvDetails": AzureKeyVaultDetailsInput.describe(
      "Specifies the Azure Key Vault settings. These are used when\na) retrieving the bucket server certificate, and\nb) storing the bucket credentials\n\nNotes:\n\n1. If a bucket certificate was previously provided directly using the certificateObject property, it is possible to subsequently use the Azure Key Vault for certificate management by using these 'akvDetails' properties. However, once Azure Key Vault is configured, it is no longer possible to provide the certificate directly via the certificateObject property.\n2. These properties are mutually exclusive with the server.certificateObject property.",
    ).nullish(),
  }).describe("Bucket properties").nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/buckets. Registered at `@swamp/azure/netapp/net-app-account-capacity-pool-volume-bucket`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account-capacity-pool-volume-bucket",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetApp/netAppAccounts/capacityPools/volumes/buckets as last read from Azure",
      schema: Bucket,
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
        "A net-app-account-capacity-pool-volume-bucket found by list, named from its ARM ID",
      schema: Bucket,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account-capacity-pool-volume-bucket, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the details of the specified volume's bucket. A bucket allows additional services, such as AI services, connect to the volume data contained in those buckets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-capacity-pool-volume-bucket is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the details of a volume bucket.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a volume's bucket.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-capacity-pool-volume-bucket resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "generateCredentials": {
      description:
        "Generate the access key and secret key used for accessing the specified volume bucket. Also return expiry date and time of key pair (in UTC).",
      arguments: z.object({
        "keyPairExpiryDays": z.number().int().describe(
          "The number of days from now until the newly generated Access and Secret key pair will expire.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateCredentials"],
          "generateCredentials",
          args,
          true,
          "secretResult",
        ),
    },
    "generateAkvCredentials": {
      description:
        "Generate the access key and secret key used for accessing the specified volume bucket and store in Azure Key Vault.",
      arguments: z.object({
        "keyPairExpiryDays": z.number().int().describe(
          "The number of days from now until the newly generated Access and Secret key pair will expire.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateAkvCredentials"],
          "generateAkvCredentials",
          args,
          true,
        ),
    },
    "refreshCertificate": {
      description:
        "This operation will fetch the certificate from Azure Key Vault and install it on the bucket server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshCertificate"],
          "refreshCertificate",
          args,
          true,
        ),
    },
  },
};
