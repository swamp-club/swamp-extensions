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

// Auto-generated extension model for @swamp/azure/cdn/profile-custom-domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/customDomains.
 *
 * Friendly domain name mapping to the endpoint hostname that the customer provides for branding purposes, e.g. www.contoso.com.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "refreshValidationToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}/refreshValidationToken",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/customDomains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/customDomains/{customDomainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "customDomainName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.tlsSettings.cipherSuiteSetType",
        "2025-04-15",
        null,
      ],
      [
        "properties.tlsSettings.customizedCipherSuiteSet",
        "2025-04-15",
        null,
      ],
      [
        "properties.tlsSettings.customizedCipherSuiteSet.cipherSuiteSetForTls12",
        "2025-04-15",
        null,
      ],
      [
        "properties.tlsSettings.customizedCipherSuiteSet.cipherSuiteSetForTls13",
        "2025-04-15",
        null,
      ],
      [
        "properties.tlsSettings.serverTlsGroupPolicy",
        "2026-07-01",
        null,
      ],
      [
        "properties.tlsSettings.serverTlsGroups",
        "2026-07-01",
        null,
      ],
      [
        "properties.mtlsSettings",
        "2025-12-01",
        null,
      ],
      [
        "properties.mtlsSettings.scenario",
        "2025-06-01",
        null,
      ],
      [
        "properties.preValidatedCustomDomainResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.preValidatedCustomDomainResourceId.id",
        "2021-06-01",
        null,
      ],
      [
        "properties.extendedProperties",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AFDDomainHttpsCustomizedCipherSuiteSetInput = z.object({
  "cipherSuiteSetForTls12": z.array(z.string()).describe(
    "Cipher suites for TLS 1.2. Required at least one in minimumTlsVersion TLS 1.2.",
  ).nullish(),
  "cipherSuiteSetForTls13": z.array(z.string()).describe(
    "Cipher suites for TLS 1.3. Required at least one in minimumTlsVersion TLS 1.2, TLS 1.3.",
  ).nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const AFDDomainHttpsParametersInput = z.object({
  "certificateType": z.string().describe(
    "Defines the source of the SSL certificate. Known values: CustomerCertificate, ManagedCertificate, AzureFirstPartyManagedCertificate.",
  ),
  "cipherSuiteSetType": z.string().describe(
    "cipher suite set type that will be used for Https Known values: Customized, TLS10_2019, TLS12_2022, TLS12_2023.",
  ).nullish(),
  "minimumTlsVersion": z.enum(["TLS10", "TLS12", "TLS13"]).describe(
    "TLS protocol version that will be used for Https when cipherSuiteSetType is Customized.",
  ).nullish(),
  "customizedCipherSuiteSet": AFDDomainHttpsCustomizedCipherSuiteSetInput
    .describe(
      "Customized cipher suites object that will be used for Https when cipherSuiteSetType is Customized.",
    ).nullish(),
  "serverTlsGroupPolicy": z.string().describe(
    "Server TLS group policy that will be used for Https. Known values: Standard, Enhanced, Custom.",
  ).nullish(),
  "serverTlsGroups": z.array(z.string()).describe(
    "Server TLS groups that will be used for Https when serverTlsGroupPolicy is Custom.",
  ).nullish(),
  "secret": ResourceReferenceInput.describe(
    "Resource reference to the secret. ie. subs/rg/profile/secret",
  ).nullish(),
});

const AFDDomainMtlsParametersInput = z.looseObject({
  "scenario": z.string().describe(
    "Supported scenarios for establishing mTLS connection. Known values: ClientCertificateRequiredAndValidated, ClientCertificateRequiredAndOriginValidates, ClientCertificateValidatedIfPresented, CompleteMtlsPassthroughToOrigin.",
  ),
});

const AFDDomainPropertiesInput = z.object({
  "tlsSettings": AFDDomainHttpsParametersInput.describe(
    "The configuration specifying how to enable HTTPS for the domain - using AzureFrontDoor managed certificate or user's own certificate. If not specified, enabling ssl uses AzureFrontDoor managed certificate by default.",
  ).nullish(),
  "mtlsSettings": AFDDomainMtlsParametersInput.describe(
    "The configuration specifying how to enable mutual TLS for the domain, including specifying allowed FQDNs and which server certificate(s) to use.",
  ).nullish(),
  "azureDnsZone": ResourceReferenceInput.describe(
    "Resource reference to the Azure DNS zone",
  ).nullish(),
  "preValidatedCustomDomainResourceId": ResourceReferenceInput.describe(
    "Resource reference to the Azure resource where custom domain ownership was prevalidated",
  ).nullish(),
  "hostName": z.string().describe(
    "The host name of the domain. Must be a domain name.",
  ),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing migration properties for domains.",
  ).nullish(),
});

const AFDDomainHttpsCustomizedCipherSuiteSetCreate: z.ZodType = z.object({
  "cipherSuiteSetForTls12": z.array(z.string()).nullish(),
  "cipherSuiteSetForTls13": z.array(z.string()).nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AFDDomainHttpsParametersCreate: z.ZodType = z.object({
  "certificateType": z.string().nullish(),
  "cipherSuiteSetType": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "customizedCipherSuiteSet": AFDDomainHttpsCustomizedCipherSuiteSetCreate
    .nullish(),
  "serverTlsGroupPolicy": z.string().nullish(),
  "serverTlsGroups": z.array(z.string()).nullish(),
  "secret": ResourceReferenceCreate.nullish(),
});

const ClientCertificateRequiredAndValidatedAdvancedSettingsCreate: z.ZodType = z
  .object({
    "scenario": z.literal("ClientCertificateRequiredAndValidated"),
    "secrets": z.array(ResourceReferenceCreate).nullish(),
    "allowedFqdns": z.array(z.string()).nullish(),
    "certificateRevocationCheck": z.string().nullish(),
  });

const ClientCertificateRequiredAndOriginValidatesAdvancedSettingsCreate:
  z.ZodType = z.object({
    "scenario": z.literal("ClientCertificateRequiredAndOriginValidates"),
  });

const ClientCertificateValidatedIfPresentedAdvancedSettingsCreate: z.ZodType = z
  .object({
    "scenario": z.literal("ClientCertificateValidatedIfPresented"),
    "secrets": z.array(ResourceReferenceCreate).nullish(),
    "allowedFqdns": z.array(z.string()).nullish(),
    "certificateRevocationCheck": z.string().nullish(),
  });

const CompleteMtlsPassthroughToOriginAdvancedSettingsCreate: z.ZodType = z
  .object({
    "scenario": z.literal("CompleteMtlsPassthroughToOrigin"),
  });

const AFDDomainMtlsParametersCreate: z.ZodType = z.union([
  ClientCertificateRequiredAndValidatedAdvancedSettingsCreate,
  ClientCertificateRequiredAndOriginValidatesAdvancedSettingsCreate,
  ClientCertificateValidatedIfPresentedAdvancedSettingsCreate,
  CompleteMtlsPassthroughToOriginAdvancedSettingsCreate,
  z.object({
    "scenario": z.string().nullish(),
  }),
]);

const AFDDomainPropertiesCreate: z.ZodType = z.object({
  "tlsSettings": AFDDomainHttpsParametersCreate.nullish(),
  "mtlsSettings": AFDDomainMtlsParametersCreate.nullish(),
  "azureDnsZone": ResourceReferenceCreate.nullish(),
  "preValidatedCustomDomainResourceId": ResourceReferenceCreate.nullish(),
  "hostName": z.string().nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const AFDDomainHttpsCustomizedCipherSuiteSetUpdate: z.ZodType = z.object({
  "cipherSuiteSetForTls12": z.array(z.string()).nullish(),
  "cipherSuiteSetForTls13": z.array(z.string()).nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AFDDomainHttpsParametersUpdate: z.ZodType = z.object({
  "certificateType": z.string().nullish(),
  "cipherSuiteSetType": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "customizedCipherSuiteSet": AFDDomainHttpsCustomizedCipherSuiteSetUpdate
    .nullish(),
  "serverTlsGroupPolicy": z.string().nullish(),
  "serverTlsGroups": z.array(z.string()).nullish(),
  "secret": ResourceReferenceUpdate.nullish(),
});

const ClientCertificateRequiredAndValidatedAdvancedSettingsUpdate: z.ZodType = z
  .object({
    "scenario": z.literal("ClientCertificateRequiredAndValidated"),
    "secrets": z.array(ResourceReferenceUpdate).nullish(),
    "allowedFqdns": z.array(z.string()).nullish(),
    "certificateRevocationCheck": z.string().nullish(),
  });

const ClientCertificateRequiredAndOriginValidatesAdvancedSettingsUpdate:
  z.ZodType = z.object({
    "scenario": z.literal("ClientCertificateRequiredAndOriginValidates"),
  });

const ClientCertificateValidatedIfPresentedAdvancedSettingsUpdate: z.ZodType = z
  .object({
    "scenario": z.literal("ClientCertificateValidatedIfPresented"),
    "secrets": z.array(ResourceReferenceUpdate).nullish(),
    "allowedFqdns": z.array(z.string()).nullish(),
    "certificateRevocationCheck": z.string().nullish(),
  });

const CompleteMtlsPassthroughToOriginAdvancedSettingsUpdate: z.ZodType = z
  .object({
    "scenario": z.literal("CompleteMtlsPassthroughToOrigin"),
  });

const AFDDomainMtlsParametersUpdate: z.ZodType = z.union([
  ClientCertificateRequiredAndValidatedAdvancedSettingsUpdate,
  ClientCertificateRequiredAndOriginValidatesAdvancedSettingsUpdate,
  ClientCertificateValidatedIfPresentedAdvancedSettingsUpdate,
  CompleteMtlsPassthroughToOriginAdvancedSettingsUpdate,
  z.object({
    "scenario": z.string().nullish(),
  }),
]);

const AFDDomainUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "tlsSettings": AFDDomainHttpsParametersUpdate.nullish(),
  "mtlsSettings": AFDDomainMtlsParametersUpdate.nullish(),
  "azureDnsZone": ResourceReferenceUpdate.nullish(),
  "preValidatedCustomDomainResourceId": ResourceReferenceUpdate.nullish(),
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

const AFDDomainHttpsCustomizedCipherSuiteSet = z.looseObject({
  "cipherSuiteSetForTls12": z.array(z.string()).describe(
    "Cipher suites for TLS 1.2. Required at least one in minimumTlsVersion TLS 1.2.",
  ).nullish(),
  "cipherSuiteSetForTls13": z.array(z.string()).describe(
    "Cipher suites for TLS 1.3. Required at least one in minimumTlsVersion TLS 1.2, TLS 1.3.",
  ).nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const AFDDomainHttpsParameters = z.looseObject({
  "certificateType": z.string().describe(
    "Defines the source of the SSL certificate.",
  ).nullish(),
  "cipherSuiteSetType": z.string().describe(
    "cipher suite set type that will be used for Https",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "TLS protocol version that will be used for Https when cipherSuiteSetType is Customized.",
  ).nullish(),
  "customizedCipherSuiteSet": AFDDomainHttpsCustomizedCipherSuiteSet.describe(
    "Customized cipher suites object that will be used for Https when cipherSuiteSetType is Customized.",
  ).nullish(),
  "serverTlsGroupPolicy": z.string().describe(
    "Server TLS group policy that will be used for Https.",
  ).nullish(),
  "serverTlsGroups": z.array(z.string()).describe(
    "Server TLS groups that will be used for Https when serverTlsGroupPolicy is Custom.",
  ).nullish(),
  "secret": ResourceReference.describe(
    "Resource reference to the secret. ie. subs/rg/profile/secret",
  ).nullish(),
});

const AFDDomainMtlsParameters = z.looseObject({
  "scenario": z.string().describe(
    "Supported scenarios for establishing mTLS connection.",
  ).nullish(),
});

const DomainValidationProperties = z.looseObject({
  "validationToken": z.string().describe(
    "Challenge used for DNS TXT record or file based validation",
  ).nullish(),
  "expirationDate": z.string().describe("The date time that the token expires")
    .nullish(),
});

const AFDDomainProperties = z.looseObject({
  "profileName": z.string().describe(
    "The name of the profile which holds the domain.",
  ).nullish(),
  "tlsSettings": AFDDomainHttpsParameters.describe(
    "The configuration specifying how to enable HTTPS for the domain - using AzureFrontDoor managed certificate or user's own certificate. If not specified, enabling ssl uses AzureFrontDoor managed certificate by default.",
  ).nullish(),
  "mtlsSettings": AFDDomainMtlsParameters.describe(
    "The configuration specifying how to enable mutual TLS for the domain, including specifying allowed FQDNs and which server certificate(s) to use.",
  ).nullish(),
  "azureDnsZone": ResourceReference.describe(
    "Resource reference to the Azure DNS zone",
  ).nullish(),
  "preValidatedCustomDomainResourceId": ResourceReference.describe(
    "Resource reference to the Azure resource where custom domain ownership was prevalidated",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
  "domainValidationState": z.string().describe(
    "Provisioning substate shows the progress of custom HTTPS enabling/disabling process step by step. DCV stands for DomainControlValidation.",
  ).nullish(),
  "hostName": z.string().describe(
    "The host name of the domain. Must be a domain name.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing migration properties for domains.",
  ).nullish(),
  "validationProperties": DomainValidationProperties.describe(
    "Values the customer needs to validate domain ownership",
  ).nullish(),
});

const AFDDomain = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the domain under the profile which is unique globally.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AFDDomainProperties.describe(
    "The JSON object that contains the properties of the domain to create.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AFDDomainPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AFDDomainUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-custom-domain (path parameter customDomainName).",
  ).optional(),
  "properties": z.object({
    "tlsSettings": AFDDomainHttpsParametersInput.describe(
      "The configuration specifying how to enable HTTPS for the domain - using AzureFrontDoor managed certificate or user's own certificate. If not specified, enabling ssl uses AzureFrontDoor managed certificate by default.",
    ).nullish(),
    "mtlsSettings": z.looseObject({
      "scenario": z.union([
        z.string(),
        z.literal("ClientCertificateRequiredAndValidated"),
        z.literal("ClientCertificateRequiredAndOriginValidates"),
        z.literal("ClientCertificateValidatedIfPresented"),
        z.literal("CompleteMtlsPassthroughToOrigin"),
      ]).describe(
        "Supported scenarios for establishing mTLS connection. Known values: ClientCertificateRequiredAndValidated, ClientCertificateRequiredAndOriginValidates, ClientCertificateValidatedIfPresented, CompleteMtlsPassthroughToOrigin.",
      ).nullish(),
      "secrets": z.array(ResourceReferenceInput).describe(
        "List of one or two of Resource References (ie. subs/rg/profile/secret) to Secrets of type MtlsCertificateChain to use in mutual TLS handshake as the trusted issuer certificate chain.",
      ).nullish(),
      "allowedFqdns": z.array(z.string()).describe(
        "List of FQDNs that will be accepted for mutual TLS validation.",
      ).nullish(),
      "certificateRevocationCheck": z.string().describe(
        "Set to Enabled by default. If set to Disabled, revocation status of client certificate chain will be checked before establishing mutual TLS connection. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe(
      "The configuration specifying how to enable mutual TLS for the domain, including specifying allowed FQDNs and which server certificate(s) to use.",
    ).nullish(),
    "azureDnsZone": ResourceReferenceInput.describe(
      "Resource reference to the Azure DNS zone",
    ).nullish(),
    "preValidatedCustomDomainResourceId": ResourceReferenceInput.describe(
      "Resource reference to the Azure resource where custom domain ownership was prevalidated",
    ).nullish(),
    "hostName": z.string().describe(
      "The host name of the domain. Must be a domain name.",
    ).nullish(),
    "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
      "Key-Value pair representing migration properties for domains.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the domain to create.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/customDomains. Registered at `@swamp/azure/cdn/profile-custom-domain`. */
export const model = {
  type: "@swamp/azure/cdn/profile-custom-domain",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Cdn/profiles/customDomains as last read from Azure",
      schema: AFDDomain,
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
        "A profile-custom-domain found by list, named from its ARM ID",
      schema: AFDDomain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-custom-domain, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing AzureFrontDoor domain with the specified domain name under the specified subscription, resource group and profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-custom-domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing domain within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing AzureFrontDoor domain with the specified domain name under the specified subscription, resource group and profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-custom-domain resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
    "refreshValidationToken": {
      description: "Updates the domain validation token.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshValidationToken"],
          "refreshValidationToken",
          args,
          true,
        ),
    },
  },
};
