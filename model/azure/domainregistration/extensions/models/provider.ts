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

// Auto-generated extension model for @swamp/azure/domainregistration/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DomainRegistration operations with no resource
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
  "checkAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DomainRegistration/checkDomainAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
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
      "2015-04-01",
    ],
  },
  "getControlCenterSsoRequest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DomainRegistration/generateSsoRequest",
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
      "2015-04-01",
    ],
  },
  "listRecommendations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DomainRegistration/listDomainRecommendations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keywords",
        "wire": "keywords",
      },
      {
        "arg": "maxDomainRecommendations",
        "wire": "maxDomainRecommendations",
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
      "2015-04-01",
    ],
  },
  "validateDomainPurchaseInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DomainRegistration/validateDomainRegistrationInformation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkAvailability": {
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "checkDomainAvailability",
    "instancePath": "/providers/Microsoft.DomainRegistration/provider",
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
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "getControlCenterSsoRequest": {
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "generateSsoRequest",
    "instancePath": "/providers/Microsoft.DomainRegistration/provider",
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
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "listRecommendations": {
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "listDomainRecommendations",
    "instancePath": "/providers/Microsoft.DomainRegistration/provider",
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
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "validateDomainPurchaseInformation": {
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "validateDomainRegistrationInformation",
    "instancePath": "/providers/Microsoft.DomainRegistration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
};

const AddressInput = z.object({
  "address1": z.string().describe("Address 1").nullish(),
  "address2": z.string().describe("Address 2").nullish(),
  "city": z.string().describe("City").nullish(),
  "country": z.string().describe("Country").nullish(),
  "postalCode": z.string().describe("Postal code").nullish(),
  "state": z.string().describe("State").nullish(),
});

const ContactInput = z.object({
  "addressMailing": AddressInput.describe("Mailing address").nullish(),
  "email": z.string().describe("Email address").nullish(),
  "fax": z.string().describe("Fax number").nullish(),
  "jobTitle": z.string().describe("Job title").nullish(),
  "nameFirst": z.string().describe("First name").nullish(),
  "nameLast": z.string().describe("Last name").nullish(),
  "nameMiddle": z.string().describe("Middle name").nullish(),
  "organization": z.string().describe("Organization").nullish(),
  "phone": z.string().describe("Phone number").nullish(),
});

const HostNameInput = z.object({
  "name": z.string().describe("Name of the hostname").nullish(),
  "siteNames": z.array(z.string()).describe(
    "List of sites the hostname is assigned to. This list will have more than one site only if the hostname is pointing to a Traffic Manager",
  ).nullish(),
  "azureResourceName": z.string().describe(
    "Name of the Azure resource the hostname is assigned to. If it is assigned to a traffic manager then it will be the traffic manager name otherwise it will be the website name",
  ).nullish(),
  "azureResourceType": z.enum(["Website", "TrafficManager"]).describe(
    "Type of the Azure resource the hostname is assigned to",
  ).nullish(),
  "customHostNameDnsRecordType": z.enum(["CName", "A"]).describe(
    "Type of the Dns record",
  ).nullish(),
  "hostNameType": z.enum(["Verified", "Managed"]).describe(
    "Type of the hostname",
  ).nullish(),
});

const DomainPurchaseConsentInput = z.object({
  "agreementKeys": z.array(z.string()).describe(
    "List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements Api under TopLevelDomain resource",
  ).nullish(),
  "agreedBy": z.string().describe("Client IP address").nullish(),
  "agreedAt": z.string().describe("Timestamp when the agreements were accepted")
    .nullish(),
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

/** Swamp extension model for Microsoft.DomainRegistration operations. Registered at `@swamp/azure/domainregistration/provider`. */
export const model = {
  type: "@swamp/azure/domainregistration/provider",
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
    "checkAvailability": {
      description:
        "Description for Check if a domain is available for registration.",
      arguments: z.object({
        "name": z.string().describe("Name of the object.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAvailability"],
          OPS["checkAvailability"],
          "checkAvailability",
          args,
          false,
        ),
    },
    "getControlCenterSsoRequest": {
      description:
        "Description for Generate a single sign-on request for the domain management portal.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getControlCenterSsoRequest"],
          OPS["getControlCenterSsoRequest"],
          "getControlCenterSsoRequest",
          args,
          false,
        ),
    },
    "listRecommendations": {
      description:
        "Description for Get domain name recommendations based on keywords.",
      arguments: z.object({
        "keywords": z.string().describe(
          "Keywords to be used for generating domain recommendations.",
        ).nullish(),
        "maxDomainRecommendations": z.number().int().describe(
          "Maximum number of recommendations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listRecommendations"],
          OPS["listRecommendations"],
          "listRecommendations",
          args,
          false,
        ),
    },
    "validateDomainPurchaseInformation": {
      description: "Validates domain registration information",
      arguments: z.object({
        "id": z.string().describe("Resource Id").nullish(),
        "name": z.string().describe("Resource Name").nullish(),
        "kind": z.string().describe("Kind of resource").nullish(),
        "location": z.string().describe("Resource Location").nullish(),
        "type": z.string().describe("Resource type").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags",
        ).nullish(),
        "properties": z.object({
          "name": z.string().describe("Name of the domain").nullish(),
          "contactAdmin": ContactInput.describe("Admin contact information")
            .nullish(),
          "contactBilling": ContactInput.describe("Billing contact information")
            .nullish(),
          "contactRegistrant": ContactInput.describe(
            "Registrant contact information",
          ).nullish(),
          "contactTech": ContactInput.describe("Technical contact information")
            .nullish(),
          "registrationStatus": z.enum([
            "Active",
            "Awaiting",
            "Cancelled",
            "Confiscated",
            "Disabled",
            "Excluded",
            "Expired",
            "Failed",
            "Held",
            "Locked",
            "Parked",
            "Pending",
            "Reserved",
            "Reverted",
            "Suspended",
            "Transferred",
            "Unknown",
            "Unlocked",
            "Unparked",
            "Updated",
            "JsonConverterFailed",
          ]).describe("Domain registration status").nullish(),
          "provisioningState": z.enum([
            "Succeeded",
            "Failed",
            "Canceled",
            "InProgress",
            "Deleting",
          ]).describe("Domain provisioning state").nullish(),
          "nameServers": z.array(z.string()).describe("Name servers").nullish(),
          "privacy": z.boolean().describe(
            "If true then domain privacy is enabled for this domain",
          ).nullish(),
          "createdTime": z.string().describe("Domain creation timestamp")
            .nullish(),
          "expirationTime": z.string().describe("Domain expiration timestamp")
            .nullish(),
          "lastRenewedTime": z.string().describe(
            "Timestamp when the domain was renewed last time",
          ).nullish(),
          "autoRenew": z.boolean().describe(
            "If true then domain will renewed automatically",
          ).nullish(),
          "readyForDnsRecordManagement": z.boolean().describe(
            "If true then Azure can assign this domain to Web Apps. This value will be true if domain registration status is active and it is hosted on name servers Azure has programmatic access to",
          ).nullish(),
          "managedHostNames": z.array(HostNameInput).describe(
            "All hostnames derived from the domain and assigned to Azure resources",
          ).nullish(),
          "consent": DomainPurchaseConsentInput.describe(
            "Legal agreement consent",
          ).nullish(),
          "domainNotRenewableReasons": z.array(z.string()).describe(
            "Reasons why domain is not renewable",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateDomainPurchaseInformation"],
          OPS["validateDomainPurchaseInformation"],
          "validateDomainPurchaseInformation",
          args,
          false,
        ),
    },
  },
};
