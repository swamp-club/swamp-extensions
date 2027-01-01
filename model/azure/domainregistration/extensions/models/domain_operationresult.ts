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

// Auto-generated extension model for @swamp/azure/domainregistration/domain-operationresult
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DomainRegistration/domains/operationresults.
 *
 * Retrieves the latest status of a domain purchase operation
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}/operationresults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "domains/operationresults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}/operationresults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "domainName": "domainName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Address = z.looseObject({
  "address1": z.string().describe("Address 1").nullish(),
  "address2": z.string().describe("Address 2").nullish(),
  "city": z.string().describe("City").nullish(),
  "country": z.string().describe("Country").nullish(),
  "postalCode": z.string().describe("Postal code").nullish(),
  "state": z.string().describe("State").nullish(),
});

const Contact = z.looseObject({
  "addressMailing": Address.describe("Mailing address").nullish(),
  "email": z.string().describe("Email address").nullish(),
  "fax": z.string().describe("Fax number").nullish(),
  "jobTitle": z.string().describe("Job title").nullish(),
  "nameFirst": z.string().describe("First name").nullish(),
  "nameLast": z.string().describe("Last name").nullish(),
  "nameMiddle": z.string().describe("Middle name").nullish(),
  "organization": z.string().describe("Organization").nullish(),
  "phone": z.string().describe("Phone number").nullish(),
});

const HostName = z.looseObject({
  "name": z.string().describe("Name of the hostname").nullish(),
  "siteNames": z.array(z.string()).describe(
    "List of sites the hostname is assigned to. This list will have more than one site only if the hostname is pointing to a Traffic Manager",
  ).nullish(),
  "azureResourceName": z.string().describe(
    "Name of the Azure resource the hostname is assigned to. If it is assigned to a traffic manager then it will be the traffic manager name otherwise it will be the website name",
  ).nullish(),
  "azureResourceType": z.string().describe(
    "Type of the Azure resource the hostname is assigned to",
  ).nullish(),
  "customHostNameDnsRecordType": z.string().describe("Type of the Dns record")
    .nullish(),
  "hostNameType": z.string().describe("Type of the hostname").nullish(),
});

const DomainPurchaseConsent = z.looseObject({
  "agreementKeys": z.array(z.string()).describe(
    "List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements Api under TopLevelDomain resource",
  ).nullish(),
  "agreedBy": z.string().describe("Client IP address").nullish(),
  "agreedAt": z.string().describe("Timestamp when the agreements were accepted")
    .nullish(),
});

const Domain = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "contactAdmin": Contact.describe("Admin contact information").nullish(),
    "contactBilling": Contact.describe("Billing contact information").nullish(),
    "contactRegistrant": Contact.describe("Registrant contact information")
      .nullish(),
    "contactTech": Contact.describe("Technical contact information").nullish(),
    "registrationStatus": z.string().describe("Domain registration status")
      .nullish(),
    "provisioningState": z.string().describe("Domain provisioning state")
      .nullish(),
    "nameServers": z.array(z.string()).describe("Name servers").nullish(),
    "privacy": z.boolean().describe(
      "If true then domain privacy is enabled for this domain",
    ).nullish(),
    "createdTime": z.string().describe("Domain creation timestamp").nullish(),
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
    "managedHostNames": z.array(HostName).describe(
      "All hostnames derived from the domain and assigned to Azure resources",
    ).nullish(),
    "consent": DomainPurchaseConsent.describe("Legal agreement consent")
      .nullish(),
    "domainNotRenewableReasons": z.array(z.string()).describe(
      "Reasons why domain is not renewable",
    ).nullish(),
  }).nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "domainName": z.string().describe("Path parameter domainName.").optional(),
  "name": z.string().describe(
    "Name of the domain-operationresult (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DomainRegistration/domains/operationresults. Registered at `@swamp/azure/domainregistration/domain-operationresult`. */
export const model = {
  type: "@swamp/azure/domainregistration/domain-operationresult",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, domainName, name",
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
        "Microsoft.DomainRegistration/domains/operationresults as last read from Azure",
      schema: Domain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Retrieves the latest status of a domain purchase operation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain-operationresult is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
