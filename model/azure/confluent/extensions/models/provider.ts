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

// Auto-generated extension model for @swamp/azure/confluent/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent operations with no resource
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
  "activateResource": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/activateSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saasGuid",
        "wire": "saasGuid",
      },
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
  },
  "marketplaceAgreementsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
  "marketplaceAgreementsCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements/default",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
  "validateOrganization": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidate",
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
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
    },
  },
  "validateOrganizationV2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidateV2",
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
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "activateResource": {
    "provider": "Microsoft.Confluent",
    "resourceType": "activateSaaS",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
    "fieldVersions": [],
  },
  "marketplaceAgreementsList": {
    "provider": "Microsoft.Confluent",
    "resourceType": "agreements",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
      "2020-03-01-preview",
      "2020-03-01",
    ],
    "fieldVersions": [],
  },
  "marketplaceAgreementsCreate": {
    "provider": "Microsoft.Confluent",
    "resourceType": "agreements/default",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
      "2020-03-01-preview",
      "2020-03-01",
    ],
    "fieldVersions": [],
  },
  "validateOrganization": {
    "provider": "Microsoft.Confluent",
    "resourceType": "validations/orgvalidate",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "validateOrganizationV2": {
    "provider": "Microsoft.Confluent",
    "resourceType": "validations/orgvalidateV2",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
      "2023-08-22",
    ],
    "fieldVersions": [],
  },
};

const ConfluentAgreementPropertiesInput = z.object({
  "publisher": z.string().describe("Publisher identifier string.").nullish(),
  "product": z.string().describe("Product identifier string.").nullish(),
  "plan": z.string().describe("Plan identifier string.").nullish(),
  "licenseTextLink": z.string().describe(
    "Link to HTML with Microsoft and Publisher terms.",
  ).nullish(),
  "privacyPolicyLink": z.string().describe(
    "Link to the privacy policy of the publisher.",
  ).nullish(),
  "retrieveDatetime": z.string().describe(
    "Date and time in UTC of when the terms were accepted. This is empty if Accepted is false.",
  ).nullish(),
  "signature": z.string().describe("Terms signature.").nullish(),
  "accepted": z.boolean().describe(
    "If any version of the terms have been accepted, otherwise false.",
  ).nullish(),
});

const OfferDetailInput = z.object({
  "publisherId": z.string().describe("Publisher Id"),
  "id": z.string().describe("Offer Id"),
  "planId": z.string().describe("Offer Plan Id"),
  "planName": z.string().describe("Offer Plan Name"),
  "termUnit": z.string().describe("Offer Plan Term unit"),
  "termId": z.string().describe("Offer Plan Term Id").nullish(),
  "privateOfferId": z.string().describe("Private Offer Id").nullish(),
  "privateOfferIds": z.array(z.string()).describe("Array of Private Offer Ids")
    .nullish(),
  "status": z.string().describe(
    "SaaS Offer Status Known values: Started, PendingFulfillmentStart, InProgress, Subscribed, Suspended, Reinstated, Succeeded, Failed, Unsubscribed, Updating.",
  ).nullish(),
  "saasResourceId": z.string().describe("ARM SaaS resource id").nullish(),
});

const UserDetailInput = z.object({
  "firstName": z.string().describe("First name").nullish(),
  "lastName": z.string().describe("Last name").nullish(),
  "emailAddress": z.string().describe("Email address"),
  "userPrincipalName": z.string().describe("User principal name").nullish(),
  "aadEmail": z.string().describe("AAD email address").nullish(),
});

const LinkOrganizationInput = z.object({
  "token": z.string().meta({ sensitive: true }).describe(
    "User auth token Set at create; cannot change.",
  ),
});

const OrganizationResourcePropertiesInput = z.object({
  "offerDetail": OfferDetailInput.describe("Confluent offer detail"),
  "userDetail": UserDetailInput.describe("Subscriber detail"),
  "linkOrganization": LinkOrganizationInput.describe(
    "Link an existing Confluent organization",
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

/** Swamp extension model for Microsoft.Confluent operations. Registered at `@swamp/azure/confluent/provider`. */
export const model = {
  type: "@swamp/azure/confluent/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: validateOrganization, validateOrganizationV2",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "activateResource": {
      description:
        "Resolve the token to get the SaaS resource ID and activate the SaaS resource",
      arguments: z.object({
        "saasGuid": z.string().describe(
          "SaaS guid for Activate and Validate SaaS Resource",
        ).nullish(),
        "publisherId": z.string().describe(
          "Publisher Id for Confluent resource",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["activateResource"],
          OPS["activateResource"],
          "activateResource",
          args,
          false,
        ),
    },
    "marketplaceAgreementsList": {
      description: "List Confluent marketplace agreements in the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplaceAgreementsList"],
          OPS["marketplaceAgreementsList"],
          "marketplaceAgreementsList",
          args,
          false,
        ),
    },
    "marketplaceAgreementsCreate": {
      description:
        "Create Confluent Marketplace agreement in the subscription.",
      arguments: z.object({
        "properties": ConfluentAgreementPropertiesInput.describe(
          "Represents the properties of the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplaceAgreementsCreate"],
          OPS["marketplaceAgreementsCreate"],
          "marketplaceAgreementsCreate",
          args,
          false,
        ),
    },
    "validateOrganization": {
      description: "Organization Validate proxy resource",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "organizationName": z.string().describe(
          "Path parameter organizationName.",
        ),
        "name": z.string().describe("Organization resource name").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "location": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "properties": OrganizationResourcePropertiesInput.describe(
          "Organization resource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateOrganization"],
          OPS["validateOrganization"],
          "validateOrganization",
          args,
          false,
          "secretResult",
        ),
    },
    "validateOrganizationV2": {
      description: "Organization Validate proxy resource",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "organizationName": z.string().describe(
          "Path parameter organizationName.",
        ),
        "name": z.string().describe("Organization resource name").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "location": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "properties": OrganizationResourcePropertiesInput.describe(
          "Organization resource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateOrganizationV2"],
          OPS["validateOrganizationV2"],
          "validateOrganizationV2",
          args,
          false,
        ),
    },
  },
};
