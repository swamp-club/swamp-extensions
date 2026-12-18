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

// Auto-generated extension model for @swamp/azure/certificateregistration/certificate-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CertificateRegistration/certificateOrders.
 *
 * SSL certificate purchase order.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CertificateRegistration/certificateOrders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "reissue": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/reissue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "renew": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/renew",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "resendEmail": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/resendEmail",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "resendRequestEmails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/resendRequestEmails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "retrieveSiteSeal": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/retrieveSiteSeal",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "lightTheme",
        "wire": "lightTheme",
      },
      {
        "arg": "locale",
        "wire": "locale",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "verifyDomainOwnership": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/verifyDomainOwnership",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "retrieveCertificateActions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/retrieveCertificateActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
  "retrieveCertificateEmailHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}/retrieveEmailHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CertificateRegistration",
    "resourceType": "certificateOrders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CertificateRegistration/certificateOrders/{certificateOrderName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "certificateOrderName": "name",
    },
    "knownApiVersions": [
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AppServiceCertificateInput = z.object({
  "keyVaultId": z.string().describe("Key Vault resource Id.").nullish(),
  "keyVaultSecretName": z.string().describe("Key Vault secret name.").nullish(),
});

const AppServiceCertificateOrderPropertiesInput = z.object({
  "certificates": z.record(z.string(), AppServiceCertificateInput.nullable())
    .describe("State of the Key Vault secret.").nullish(),
  "distinguishedName": z.string().describe(
    "Certificate distinguished name. Set at create; cannot change.",
  ).nullish(),
  "validityInYears": z.number().int().describe(
    "Duration in years (must be 1). Set at create; cannot change.",
  ).nullish(),
  "keySize": z.number().int().describe(
    "Certificate key size. Set at create; cannot change.",
  ).nullish(),
  "productType": z.enum([
    "StandardDomainValidatedSsl",
    "StandardDomainValidatedWildCardSsl",
  ]).describe("Certificate product type. Set at create; cannot change."),
  "autoRenew": z.boolean().describe(
    "<code>true</code> if the certificate should be automatically renewed when it expires; otherwise, <code>false</code>.",
  ).nullish(),
  "csr": z.string().describe(
    "Last CSR that was created for this order. Set at create; cannot change.",
  ).nullish(),
});

const AppServiceCertificateCreate: z.ZodType = z.object({
  "keyVaultId": z.string().nullish(),
  "keyVaultSecretName": z.string().nullish(),
});

const AppServiceCertificateOrderPropertiesCreate: z.ZodType = z.object({
  "certificates": z.record(z.string(), AppServiceCertificateCreate.nullable())
    .nullish(),
  "distinguishedName": z.string().nullish(),
  "validityInYears": z.number().int().nullish(),
  "keySize": z.number().int().nullish(),
  "productType": z.string().nullish(),
  "autoRenew": z.boolean().nullish(),
  "csr": z.string().nullish(),
});

const AppServiceCertificateUpdate: z.ZodType = z.object({
  "keyVaultId": z.string().nullish(),
  "keyVaultSecretName": z.string().nullish(),
});

const AppServiceCertificateOrderPatchResourcePropertiesUpdate: z.ZodType = z
  .object({
    "certificates": z.record(z.string(), AppServiceCertificateUpdate.nullable())
      .nullish(),
    "autoRenew": z.boolean().nullish(),
  });

const ReissueCertificateOrderRequestPropertiesInput = z.object({
  "keySize": z.number().int().describe("Certificate Key Size.").nullish(),
  "delayExistingRevokeInHours": z.number().int().describe(
    "Delay in hours to revoke existing certificate after the new certificate is issued.",
  ).nullish(),
  "csr": z.string().describe("Csr to be used for re-key operation.").nullish(),
  "isPrivateKeyExternal": z.boolean().describe(
    "Should we change the ASC type (from managed private key to external private key and vice versa).",
  ).nullish(),
});

const RenewCertificateOrderRequestPropertiesInput = z.object({
  "keySize": z.number().int().describe("Certificate Key Size.").nullish(),
  "csr": z.string().describe("Csr to be used for re-key operation.").nullish(),
  "isPrivateKeyExternal": z.boolean().describe(
    "Should we change the ASC type (from managed private key to external private key and vice versa).",
  ).nullish(),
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

const AppServiceCertificate = z.looseObject({
  "keyVaultId": z.string().describe("Key Vault resource Id.").nullish(),
  "keyVaultSecretName": z.string().describe("Key Vault secret name.").nullish(),
  "provisioningState": z.string().describe("Status of the Key Vault secret.")
    .nullish(),
});

const CertificateDetails = z.looseObject({
  "version": z.number().int().describe("Certificate Version.").nullish(),
  "serialNumber": z.string().describe("Certificate Serial Number.").nullish(),
  "thumbprint": z.string().describe("Certificate Thumbprint.").nullish(),
  "subject": z.string().describe("Certificate Subject.").nullish(),
  "notBefore": z.string().describe("Date Certificate is valid from.").nullish(),
  "notAfter": z.string().describe("Date Certificate is valid to.").nullish(),
  "signatureAlgorithm": z.string().describe("Certificate Signature algorithm.")
    .nullish(),
  "issuer": z.string().describe("Certificate Issuer.").nullish(),
  "rawData": z.string().describe("Raw certificate data.").nullish(),
});

const CertificateOrderContact = z.looseObject({
  "email": z.string().nullish(),
  "nameFirst": z.string().nullish(),
  "nameLast": z.string().nullish(),
  "phone": z.string().nullish(),
});

const AppServiceCertificateOrderProperties = z.looseObject({
  "certificates": z.record(z.string(), AppServiceCertificate.nullable())
    .describe("State of the Key Vault secret.").nullish(),
  "distinguishedName": z.string().describe("Certificate distinguished name.")
    .nullish(),
  "domainVerificationToken": z.string().describe("Domain verification token.")
    .nullish(),
  "validityInYears": z.number().int().describe("Duration in years (must be 1).")
    .nullish(),
  "keySize": z.number().int().describe("Certificate key size.").nullish(),
  "productType": z.string().describe("Certificate product type.").nullish(),
  "autoRenew": z.boolean().describe(
    "<code>true</code> if the certificate should be automatically renewed when it expires; otherwise, <code>false</code>.",
  ).nullish(),
  "provisioningState": z.string().describe("Status of certificate order.")
    .nullish(),
  "status": z.string().describe("Current order status.").nullish(),
  "signedCertificate": CertificateDetails.describe("Signed certificate.")
    .nullish(),
  "csr": z.string().describe("Last CSR that was created for this order.")
    .nullish(),
  "intermediate": CertificateDetails.describe("Intermediate certificate.")
    .nullish(),
  "root": CertificateDetails.describe("Root certificate.").nullish(),
  "serialNumber": z.string().describe(
    "Current serial number of the certificate.",
  ).nullish(),
  "lastCertificateIssuanceTime": z.string().describe(
    "Certificate last issuance time.",
  ).nullish(),
  "expirationTime": z.string().describe("Certificate expiration time.")
    .nullish(),
  "isPrivateKeyExternal": z.boolean().describe(
    "<code>true</code> if private key is external; otherwise, <code>false</code>.",
  ).nullish(),
  "appServiceCertificateNotRenewableReasons": z.array(z.string()).describe(
    "Reasons why App Service Certificate is not renewable at the current moment.",
  ).nullish(),
  "nextAutoRenewalTimeStamp": z.string().describe(
    "Time stamp when the certificate would be auto renewed next",
  ).nullish(),
  "contact": CertificateOrderContact.describe("Contact info").nullish(),
});

const AppServiceCertificateOrder = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the certificate order..").nullish(),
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
  "properties": AppServiceCertificateOrderProperties.describe(
    "AppServiceCertificateOrder resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppServiceCertificateOrderPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": AppServiceCertificateOrderPatchResourcePropertiesUpdate
    .nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the certificate-order (path parameter certificateOrderName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "certificates": z.record(z.string(), AppServiceCertificateInput.nullable())
      .describe("State of the Key Vault secret.").nullish(),
    "distinguishedName": z.string().describe(
      "Certificate distinguished name. Set at create; cannot change.",
    ).nullish(),
    "validityInYears": z.number().int().describe(
      "Duration in years (must be 1). Set at create; cannot change.",
    ).nullish(),
    "keySize": z.number().int().describe(
      "Certificate key size. Set at create; cannot change.",
    ).nullish(),
    "productType": z.enum([
      "StandardDomainValidatedSsl",
      "StandardDomainValidatedWildCardSsl",
    ]).describe("Certificate product type. Set at create; cannot change.")
      .nullish(),
    "autoRenew": z.boolean().describe(
      "<code>true</code> if the certificate should be automatically renewed when it expires; otherwise, <code>false</code>.",
    ).nullish(),
    "csr": z.string().describe(
      "Last CSR that was created for this order. Set at create; cannot change.",
    ).nullish(),
  }).describe("AppServiceCertificateOrder resource specific properties")
    .nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
});

/** Swamp extension model for Microsoft.CertificateRegistration/certificateOrders. Registered at `@swamp/azure/certificateregistration/certificate-order`. */
export const model = {
  type: "@swamp/azure/certificateregistration/certificate-order",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.CertificateRegistration/certificateOrders as last read from Azure",
      schema: AppServiceCertificateOrder,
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
      description: "A certificate-order found by list, named from its ARM ID",
      schema: AppServiceCertificateOrder,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the certificate-order, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Get a certificate order.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the certificate-order is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Create or update a certificate purchase order.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Delete an existing certificate order.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List certificate-order resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "reissue": {
      description: "Description for Reissue an existing certificate order.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": ReissueCertificateOrderRequestPropertiesInput.describe(
          "ReissueCertificateOrderRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reissue"], "reissue", args, true),
    },
    "renew": {
      description: "Description for Renew an existing certificate order.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": RenewCertificateOrderRequestPropertiesInput.describe(
          "RenewCertificateOrderRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["renew"], "renew", args, true),
    },
    "resendEmail": {
      description: "Description for Resend certificate email.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resendEmail"],
          "resendEmail",
          args,
          true,
        ),
    },
    "resendRequestEmails": {
      description:
        "Resend domain verification ownership email containing steps on how to verify a domain for a given certificate order",
      arguments: z.object({
        "nameArg": z.string().describe("Name of the object.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resendRequestEmails"],
          "resendRequestEmails",
          args,
          true,
        ),
    },
    "retrieveSiteSeal": {
      description:
        "This method is used to obtain the site seal information for an issued certificate. A site seal is a graphic that the certificate purchaser can embed on their web site to show their visitors information about their SSL certificate. If a web site visitor clicks on the site seal image, a pop-up page is displayed that contains detailed information about the SSL certificate. The site seal token is used to link the site seal graphic image to the appropriate certificate details pop-up page display when a user clicks on the site seal. The site seal images are expected to be static images and hosted by the reseller, to minimize delays for customer page load times.",
      arguments: z.object({
        "lightTheme": z.boolean().describe(
          "If <code>true</code> use the light color theme for site seal; otherwise, use the default color theme.",
        ).nullish(),
        "locale": z.string().describe("Locale of site seal.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveSiteSeal"],
          "retrieveSiteSeal",
          args,
          false,
        ),
    },
    "verifyDomainOwnership": {
      description:
        "Description for Verify domain ownership for this certificate order.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["verifyDomainOwnership"],
          "verifyDomainOwnership",
          args,
          true,
        ),
    },
    "retrieveCertificateActions": {
      description: "Description for Retrieve the list of certificate actions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveCertificateActions"],
          "retrieveCertificateActions",
          args,
          false,
        ),
    },
    "retrieveCertificateEmailHistory": {
      description: "Description for Retrieve email history.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveCertificateEmailHistory"],
          "retrieveCertificateEmailHistory",
          args,
          false,
        ),
    },
  },
};
