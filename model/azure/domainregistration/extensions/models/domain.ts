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

// Auto-generated extension model for @swamp/azure/domainregistration/domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DomainRegistration/domains.
 *
 * Information about a domain.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}",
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
      "2015-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}",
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
      "2015-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}",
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
      "2015-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}",
    "lro": false,
    "query": [
      {
        "arg": "forceHardDeleteDomain",
        "wire": "forceHardDeleteDomain",
      },
    ],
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
      "2015-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains",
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
      "2015-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DomainRegistration/domains",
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
      "2015-04-01",
    ],
  },
  "renew": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}/renew",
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
      "2015-04-01",
    ],
  },
  "transferOut": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}/transferOut",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DomainRegistration",
    "resourceType": "domains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DomainRegistration/domains/{domainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "domainName": "name",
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
      "2015-04-01",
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

const AddressInput = z.object({
  "address1": z.string().describe("First line of an Address."),
  "address2": z.string().describe("The second line of the Address. Optional.")
    .nullish(),
  "city": z.string().describe("The city for the address."),
  "country": z.string().describe("The country for the address."),
  "postalCode": z.string().describe("The postal code for the address."),
  "state": z.string().describe("The state or province for the address."),
});

const ContactInput = z.object({
  "addressMailing": AddressInput.describe("Mailing address.").nullish(),
  "email": z.string().describe("Email address."),
  "fax": z.string().describe("Fax number.").nullish(),
  "jobTitle": z.string().describe("Job title.").nullish(),
  "nameFirst": z.string().describe("First name."),
  "nameLast": z.string().describe("Last name."),
  "nameMiddle": z.string().describe("Middle name.").nullish(),
  "organization": z.string().describe("Organization contact belongs to.")
    .nullish(),
  "phone": z.string().describe("Phone number."),
});

const DomainPurchaseConsentInput = z.object({
  "agreementKeys": z.array(z.string()).describe(
    "List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements API under <code>TopLevelDomain</code> resource.",
  ).nullish(),
  "agreedBy": z.string().describe("Client IP address.").nullish(),
  "agreedAt": z.string().describe(
    "Timestamp when the agreements were accepted.",
  ).nullish(),
});

const DomainPropertiesInput = z.object({
  "contactAdmin": ContactInput.describe(
    "Administrative contact. Set at create; cannot change.",
  ),
  "contactBilling": ContactInput.describe(
    "Billing contact. Set at create; cannot change.",
  ),
  "contactRegistrant": ContactInput.describe(
    "Registrant contact. Set at create; cannot change.",
  ),
  "contactTech": ContactInput.describe(
    "Technical contact. Set at create; cannot change.",
  ),
  "privacy": z.boolean().describe(
    "<code>true</code> if domain privacy is enabled for this domain; otherwise, <code>false</code>.",
  ).nullish(),
  "autoRenew": z.boolean().describe(
    "<code>true</code> if the domain should be automatically renewed; otherwise, <code>false</code>.",
  ).nullish(),
  "consent": DomainPurchaseConsentInput.describe(
    "Legal agreement consent. Set at create; cannot change.",
  ),
  "dnsType": z.enum(["AzureDns", "DefaultDomainRegistrarDns"]).describe(
    "Current DNS type",
  ).nullish(),
  "dnsZoneId": z.string().describe("Azure DNS Zone to use").nullish(),
  "targetDnsType": z.enum(["AzureDns", "DefaultDomainRegistrarDns"]).describe(
    "Target DNS type (would be used for migration)",
  ).nullish(),
  "authCode": z.string().describe(
    "Authorization code for the domain. Set at create; cannot change.",
  ).nullish(),
});

const AddressCreate: z.ZodType = z.object({
  "address1": z.string().nullish(),
  "address2": z.string().nullish(),
  "city": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "state": z.string().nullish(),
});

const ContactCreate: z.ZodType = z.object({
  "addressMailing": AddressCreate.nullish(),
  "email": z.string().nullish(),
  "fax": z.string().nullish(),
  "jobTitle": z.string().nullish(),
  "nameFirst": z.string().nullish(),
  "nameLast": z.string().nullish(),
  "nameMiddle": z.string().nullish(),
  "organization": z.string().nullish(),
  "phone": z.string().nullish(),
});

const DomainPurchaseConsentCreate: z.ZodType = z.object({
  "agreementKeys": z.array(z.string()).nullish(),
  "agreedBy": z.string().nullish(),
  "agreedAt": z.string().nullish(),
});

const DomainPropertiesCreate: z.ZodType = z.object({
  "contactAdmin": ContactCreate.nullish(),
  "contactBilling": ContactCreate.nullish(),
  "contactRegistrant": ContactCreate.nullish(),
  "contactTech": ContactCreate.nullish(),
  "privacy": z.boolean().nullish(),
  "autoRenew": z.boolean().nullish(),
  "consent": DomainPurchaseConsentCreate.nullish(),
  "dnsType": z.string().nullish(),
  "dnsZoneId": z.string().nullish(),
  "targetDnsType": z.string().nullish(),
  "authCode": z.string().nullish(),
});

const DomainPatchResourcePropertiesUpdate: z.ZodType = z.object({
  "privacy": z.boolean().nullish(),
  "autoRenew": z.boolean().nullish(),
  "dnsType": z.string().nullish(),
  "dnsZoneId": z.string().nullish(),
  "targetDnsType": z.string().nullish(),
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

const Address = z.looseObject({
  "address1": z.string().describe("First line of an Address.").nullish(),
  "address2": z.string().describe("The second line of the Address. Optional.")
    .nullish(),
  "city": z.string().describe("The city for the address.").nullish(),
  "country": z.string().describe("The country for the address.").nullish(),
  "postalCode": z.string().describe("The postal code for the address.")
    .nullish(),
  "state": z.string().describe("The state or province for the address.")
    .nullish(),
});

const Contact = z.looseObject({
  "addressMailing": Address.describe("Mailing address.").nullish(),
  "email": z.string().describe("Email address.").nullish(),
  "fax": z.string().describe("Fax number.").nullish(),
  "jobTitle": z.string().describe("Job title.").nullish(),
  "nameFirst": z.string().describe("First name.").nullish(),
  "nameLast": z.string().describe("Last name.").nullish(),
  "nameMiddle": z.string().describe("Middle name.").nullish(),
  "organization": z.string().describe("Organization contact belongs to.")
    .nullish(),
  "phone": z.string().describe("Phone number.").nullish(),
});

const HostName = z.looseObject({
  "name": z.string().describe("Name of the hostname.").nullish(),
  "siteNames": z.array(z.string()).describe(
    "List of apps the hostname is assigned to. This list will have more than one app only if the hostname is pointing to a Traffic Manager.",
  ).nullish(),
  "azureResourceName": z.string().describe(
    "Name of the Azure resource the hostname is assigned to. If it is assigned to a Traffic Manager then it will be the Traffic Manager name otherwise it will be the app name.",
  ).nullish(),
  "azureResourceType": z.string().describe(
    "Type of the Azure resource the hostname is assigned to.",
  ).nullish(),
  "customHostNameDnsRecordType": z.string().describe("Type of the DNS record.")
    .nullish(),
  "hostNameType": z.string().describe("Type of the hostname.").nullish(),
});

const DomainPurchaseConsent = z.looseObject({
  "agreementKeys": z.array(z.string()).describe(
    "List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements API under <code>TopLevelDomain</code> resource.",
  ).nullish(),
  "agreedBy": z.string().describe("Client IP address.").nullish(),
  "agreedAt": z.string().describe(
    "Timestamp when the agreements were accepted.",
  ).nullish(),
});

const DomainProperties = z.looseObject({
  "contactAdmin": Contact.describe("Administrative contact.").nullish(),
  "contactBilling": Contact.describe("Billing contact.").nullish(),
  "contactRegistrant": Contact.describe("Registrant contact.").nullish(),
  "contactTech": Contact.describe("Technical contact.").nullish(),
  "registrationStatus": z.string().describe("Domain registration status.")
    .nullish(),
  "provisioningState": z.string().describe("Domain provisioning state.")
    .nullish(),
  "nameServers": z.array(z.string()).describe("Name servers.").nullish(),
  "privacy": z.boolean().describe(
    "<code>true</code> if domain privacy is enabled for this domain; otherwise, <code>false</code>.",
  ).nullish(),
  "createdTime": z.string().describe("Domain creation timestamp.").nullish(),
  "expirationTime": z.string().describe("Domain expiration timestamp.")
    .nullish(),
  "lastRenewedTime": z.string().describe(
    "Timestamp when the domain was renewed last time.",
  ).nullish(),
  "autoRenew": z.boolean().describe(
    "<code>true</code> if the domain should be automatically renewed; otherwise, <code>false</code>.",
  ).nullish(),
  "readyForDnsRecordManagement": z.boolean().describe(
    "<code>true</code> if Azure can assign this domain to App Service apps; otherwise, <code>false</code>. This value will be <code>true</code> if domain registration status is active and \\n it is hosted on name servers Azure has programmatic access to.",
  ).nullish(),
  "managedHostNames": z.array(HostName).describe(
    "All hostnames derived from the domain and assigned to Azure resources.",
  ).nullish(),
  "consent": DomainPurchaseConsent.describe("Legal agreement consent.")
    .nullish(),
  "domainNotRenewableReasons": z.array(z.string()).describe(
    "Reasons why domain is not renewable.",
  ).nullish(),
  "dnsType": z.string().describe("Current DNS type").nullish(),
  "dnsZoneId": z.string().describe("Azure DNS Zone to use").nullish(),
  "targetDnsType": z.string().describe(
    "Target DNS type (would be used for migration)",
  ).nullish(),
  "authCode": z.string().describe("Authorization code for the domain.")
    .nullish(),
});

const Domain = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the domain.").nullish(),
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
  "properties": DomainProperties.describe("Domain resource specific properties")
    .nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DomainPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": DomainPatchResourcePropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the domain (path parameter domainName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "contactAdmin": ContactInput.describe(
      "Administrative contact. Set at create; cannot change.",
    ).nullish(),
    "contactBilling": ContactInput.describe(
      "Billing contact. Set at create; cannot change.",
    ).nullish(),
    "contactRegistrant": ContactInput.describe(
      "Registrant contact. Set at create; cannot change.",
    ).nullish(),
    "contactTech": ContactInput.describe(
      "Technical contact. Set at create; cannot change.",
    ).nullish(),
    "privacy": z.boolean().describe(
      "<code>true</code> if domain privacy is enabled for this domain; otherwise, <code>false</code>.",
    ).nullish(),
    "autoRenew": z.boolean().describe(
      "<code>true</code> if the domain should be automatically renewed; otherwise, <code>false</code>.",
    ).nullish(),
    "consent": DomainPurchaseConsentInput.describe(
      "Legal agreement consent. Set at create; cannot change.",
    ).nullish(),
    "dnsType": z.enum(["AzureDns", "DefaultDomainRegistrarDns"]).describe(
      "Current DNS type",
    ).nullish(),
    "dnsZoneId": z.string().describe("Azure DNS Zone to use").nullish(),
    "targetDnsType": z.enum(["AzureDns", "DefaultDomainRegistrarDns"]).describe(
      "Target DNS type (would be used for migration)",
    ).nullish(),
    "authCode": z.string().describe(
      "Authorization code for the domain. Set at create; cannot change.",
    ).nullish(),
  }).describe("Domain resource specific properties").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
});

/** Swamp extension model for Microsoft.DomainRegistration/domains. Registered at `@swamp/azure/domainregistration/domain`. */
export const model = {
  type: "@swamp/azure/domainregistration/domain",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DomainRegistration/domains as last read from Azure",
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
    item: {
      description: "A domain found by list, named from its ARM ID",
      schema: Domain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the domain, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Get a domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Description for Creates or updates a domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Delete a domain.",
      arguments: z.object({
        "forceHardDeleteDomain": z.boolean().describe(
          "Specify <code>true</code> to delete the domain immediately. The default is <code>false</code> which deletes the domain after 24 hours.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List domain resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "renew": {
      description: "Description for Renew a domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["renew"], "renew", args, true),
    },
    "transferOut": {
      description: "Transfer out domain to another registrar",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transferOut"],
          "transferOut",
          args,
          true,
        ),
    },
  },
};
