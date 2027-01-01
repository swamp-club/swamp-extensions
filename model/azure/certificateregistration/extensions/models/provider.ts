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

// Auto-generated extension model for @swamp/azure/certificateregistration/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CertificateRegistration operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "validatePurchaseInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CertificateRegistration/validateCertificateRegistrationInformation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "kind",
        "wire": "kind",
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
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "validatePurchaseInformation": {
    "provider": "Microsoft.CertificateRegistration",
    "resourceType": "validateCertificateRegistrationInformation",
    "instancePath": "/providers/Microsoft.CertificateRegistration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    "fieldVersions": [],
  },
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
});

/** Swamp extension model for Microsoft.CertificateRegistration operations. Registered at `@swamp/azure/certificateregistration/provider`. */
export const model = {
  type: "@swamp/azure/certificateregistration/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "validatePurchaseInformation": {
      description:
        "Description for Validate information for a certificate order.",
      arguments: z.object({
        "name": z.string().describe("Name of the certificate order..")
          .nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "location": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "properties": AppServiceCertificateOrderPropertiesInput.describe(
          "AppServiceCertificateOrder resource specific properties",
        ).nullish(),
        "kind": z.string().describe("Kind of resource").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validatePurchaseInformation"],
          OPS["validatePurchaseInformation"],
          "validatePurchaseInformation",
          args,
          false,
        ),
    },
  },
};
