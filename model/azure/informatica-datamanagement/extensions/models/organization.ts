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

// Auto-generated extension model for @swamp/azure/informatica-datamanagement/organization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Informatica.DataManagement/organizations.
 *
 * An Organization Resource by Informatica.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Informatica.DataManagement/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "getServerlessMetadata": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/getServerlessMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "getAllServerlessRuntimes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/getAllServerlessRuntimes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Informatica.DataManagement",
    "resourceType": "organizations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "name",
    },
    "knownApiVersions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const InformaticaPropertiesInput: z.ZodType = z.object({
  "organizationId": z.string().describe("Organization id").nullish(),
  "organizationName": z.string().describe("Organization name").nullish(),
  "informaticaRegion": z.string().describe("Informatica organization region")
    .nullish(),
  "singleSignOnUrl": z.string().describe(
    "Single sing on URL for informatica organization",
  ).nullish(),
});

const OfferDetailsInput: z.ZodType = z.object({
  "publisherId": z.string().describe("Id of the product publisher."),
  "offerId": z.string().describe("Id of the product offering."),
  "planId": z.string().describe("Id of the product offer plan."),
  "planName": z.string().describe("Name of the product offer plan."),
  "termUnit": z.string().describe("Offer plan term unit.").nullish(),
  "termId": z.string().describe("Offer plan term id."),
});

const MarketplaceDetailsInput: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "offerDetails": OfferDetailsInput.describe("Marketplace offer details."),
});

const UserDetailsInput: z.ZodType = z.object({
  "firstName": z.string().describe("User first name.").nullish(),
  "lastName": z.string().describe("User last name.").nullish(),
  "emailAddress": z.string().describe("User email address.").nullish(),
  "upn": z.string().describe("UPN of user").nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by for contacting them if needed",
  ).nullish(),
});

const CompanyDetailsInput: z.ZodType = z.object({
  "companyName": z.string().describe("company Name").nullish(),
  "officeAddress": z.string().describe("Office Address").nullish(),
  "country": z.string().describe("Country name").nullish(),
  "domain": z.string().describe("Domain name").nullish(),
  "business": z.string().describe("Business phone number").nullish(),
  "numberOfEmployees": z.number().int().describe("Number Of Employees")
    .nullish(),
});

const LinkOrganizationInput: z.ZodType = z.object({
  "token": z.string().meta({ sensitive: true }).describe(
    "Link organization token Set at create; cannot change.",
  ).nullish(),
});

const OrganizationPropertiesInput: z.ZodType = z.object({
  "informaticaProperties": InformaticaPropertiesInput.describe(
    "Informatica Organization properties.",
  ).nullish(),
  "marketplaceDetails": MarketplaceDetailsInput.describe("Marketplace details.")
    .nullish(),
  "userDetails": UserDetailsInput.describe("User details").nullish(),
  "companyDetails": CompanyDetailsInput.describe("Company details.").nullish(),
  "linkOrganization": LinkOrganizationInput.describe(
    "Link Organization Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const OfferDetailsUpdateInput: z.ZodType = z.object({
  "publisherId": z.string().describe("Id of the product publisher.").nullish(),
  "offerId": z.string().describe("Id of the product offering.").nullish(),
  "planId": z.string().describe("Id of the product offer plan.").nullish(),
  "planName": z.string().describe("Name of the product offer plan.").nullish(),
  "termUnit": z.string().describe("Offer plan term unit.").nullish(),
  "termId": z.string().describe("Offer plan term id.").nullish(),
});

const MarketplaceDetailsUpdateInput: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "offerDetails": OfferDetailsUpdateInput.describe("Marketplace offer details.")
    .nullish(),
});

const UserDetailsUpdateInput: z.ZodType = z.object({
  "firstName": z.string().describe("User first name.").nullish(),
  "lastName": z.string().describe("User last name.").nullish(),
  "emailAddress": z.string().describe("User email address.").nullish(),
  "upn": z.string().describe("UPN of user").nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by for contacting them if needed",
  ).nullish(),
});

const CompanyDetailsUpdateInput: z.ZodType = z.object({
  "companyName": z.string().describe("company Name").nullish(),
  "officeAddress": z.string().describe("Office Address").nullish(),
  "country": z.string().describe("Country name").nullish(),
  "domain": z.string().describe("Domain name").nullish(),
  "business": z.string().describe("Business phone number").nullish(),
  "numberOfEmployees": z.number().int().describe("Number Of Employees")
    .nullish(),
});

const OrganizationPropertiesCustomUpdateInput: z.ZodType = z.object({
  "informaticaOrganizationProperties": z.lazy(() =>
    InformaticaOrganizationResourceUpdateInput
  ).describe("Informatica Organization properties").nullish(),
  "marketplaceDetails": MarketplaceDetailsUpdateInput.describe(
    "Marketplace details",
  ).nullish(),
  "userDetails": UserDetailsUpdateInput.describe("User details").nullish(),
  "companyDetails": CompanyDetailsUpdateInput.describe("Company Details")
    .nullish(),
  "existingResourceId": z.string().describe("Existing Resource Id").nullish(),
});

const InformaticaOrganizationResourceUpdateInput: z.ZodType = z.object({
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": OrganizationPropertiesCustomUpdateInput.describe(
    "Patchable PropertieInformaticaOrganizationPropertiesUpdates of the Organization observability resource",
  ).nullish(),
});

const InformaticaPropertiesCreate: z.ZodType = z.object({
  "organizationId": z.string().nullish(),
  "organizationName": z.string().nullish(),
  "informaticaRegion": z.string().nullish(),
  "singleSignOnUrl": z.string().nullish(),
});

const OfferDetailsCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const MarketplaceDetailsCreate: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().nullish(),
  "offerDetails": OfferDetailsCreate.nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const CompanyDetailsCreate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "officeAddress": z.string().nullish(),
  "country": z.string().nullish(),
  "domain": z.string().nullish(),
  "business": z.string().nullish(),
  "numberOfEmployees": z.number().int().nullish(),
});

const LinkOrganizationCreate: z.ZodType = z.object({
  "token": z.string().nullish(),
});

const OrganizationPropertiesCreate: z.ZodType = z.object({
  "informaticaProperties": InformaticaPropertiesCreate.nullish(),
  "marketplaceDetails": MarketplaceDetailsCreate.nullish(),
  "userDetails": UserDetailsCreate.nullish(),
  "companyDetails": CompanyDetailsCreate.nullish(),
  "linkOrganization": LinkOrganizationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const InformaticaOrganizationResourceUpdateUpdate: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.lazy(() => OrganizationPropertiesCustomUpdateUpdate)
    .nullish(),
});

const OfferDetailsUpdateUpdate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const MarketplaceDetailsUpdateUpdate: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().nullish(),
  "offerDetails": OfferDetailsUpdateUpdate.nullish(),
});

const UserDetailsUpdateUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const CompanyDetailsUpdateUpdate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "officeAddress": z.string().nullish(),
  "country": z.string().nullish(),
  "domain": z.string().nullish(),
  "business": z.string().nullish(),
  "numberOfEmployees": z.number().int().nullish(),
});

const OrganizationPropertiesCustomUpdateUpdate: z.ZodType = z.object({
  "informaticaOrganizationProperties":
    InformaticaOrganizationResourceUpdateUpdate.nullish(),
  "marketplaceDetails": MarketplaceDetailsUpdateUpdate.nullish(),
  "userDetails": UserDetailsUpdateUpdate.nullish(),
  "companyDetails": CompanyDetailsUpdateUpdate.nullish(),
  "existingResourceId": z.string().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const InformaticaProperties: z.ZodType = z.looseObject({
  "organizationId": z.string().describe("Organization id").nullish(),
  "organizationName": z.string().describe("Organization name").nullish(),
  "informaticaRegion": z.string().describe("Informatica organization region")
    .nullish(),
  "singleSignOnUrl": z.string().describe(
    "Single sing on URL for informatica organization",
  ).nullish(),
});

const OfferDetails: z.ZodType = z.looseObject({
  "publisherId": z.string().describe("Id of the product publisher.").nullish(),
  "offerId": z.string().describe("Id of the product offering.").nullish(),
  "planId": z.string().describe("Id of the product offer plan.").nullish(),
  "planName": z.string().describe("Name of the product offer plan.").nullish(),
  "termUnit": z.string().describe("Offer plan term unit.").nullish(),
  "termId": z.string().describe("Offer plan term id.").nullish(),
});

const MarketplaceDetails: z.ZodType = z.looseObject({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace subscription status of a resource",
  ).nullish(),
  "offerDetails": OfferDetails.describe("Marketplace offer details.").nullish(),
});

const UserDetails: z.ZodType = z.looseObject({
  "firstName": z.string().describe("User first name.").nullish(),
  "lastName": z.string().describe("User last name.").nullish(),
  "emailAddress": z.string().describe("User email address.").nullish(),
  "upn": z.string().describe("UPN of user").nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by for contacting them if needed",
  ).nullish(),
});

const CompanyDetails: z.ZodType = z.looseObject({
  "companyName": z.string().describe("company Name").nullish(),
  "officeAddress": z.string().describe("Office Address").nullish(),
  "country": z.string().describe("Country name").nullish(),
  "domain": z.string().describe("Domain name").nullish(),
  "business": z.string().describe("Business phone number").nullish(),
  "numberOfEmployees": z.number().int().describe("Number Of Employees")
    .nullish(),
});

const LinkOrganization: z.ZodType = z.looseObject({
  "token": z.string().meta({ sensitive: true }).describe(
    "Link organization token",
  ).nullish(),
});

const OrganizationProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning State of the resource.",
  ).nullish(),
  "informaticaProperties": InformaticaProperties.describe(
    "Informatica Organization properties.",
  ).nullish(),
  "marketplaceDetails": MarketplaceDetails.describe("Marketplace details.")
    .nullish(),
  "userDetails": UserDetails.describe("User details").nullish(),
  "companyDetails": CompanyDetails.describe("Company details.").nullish(),
  "linkOrganization": LinkOrganization.describe("Link Organization").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const InformaticaOrganizationResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Organizations resource").nullish(),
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
  "properties": OrganizationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OrganizationPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": OrganizationPropertiesCustomUpdateUpdate.nullish(),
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
    "Name of the organization (path parameter organizationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "informaticaProperties": InformaticaPropertiesInput.describe(
      "Informatica Organization properties.",
    ).nullish(),
    "marketplaceDetails": z.object({
      "marketplaceSubscriptionId": z.string().describe(
        "Marketplace Subscription Id",
      ).nullish(),
      "offerDetails": z.object({
        "publisherId": z.string().describe("Id of the product publisher.")
          .nullish(),
        "offerId": z.string().describe("Id of the product offering.").nullish(),
        "planId": z.string().describe("Id of the product offer plan.")
          .nullish(),
        "planName": z.string().describe("Name of the product offer plan.")
          .nullish(),
        "termUnit": z.string().describe("Offer plan term unit.").nullish(),
        "termId": z.string().describe("Offer plan term id.").nullish(),
      }).describe("Marketplace offer details.").nullish(),
    }).describe("Marketplace details.").nullish(),
    "userDetails": z.object({
      "firstName": z.string().describe("User first name.").nullish(),
      "lastName": z.string().describe("User last name.").nullish(),
      "emailAddress": z.string().describe("User email address.").nullish(),
      "upn": z.string().describe("UPN of user").nullish(),
      "phoneNumber": z.string().describe(
        "Phone number of the user used by for contacting them if needed",
      ).nullish(),
    }).describe("User details").nullish(),
    "companyDetails": z.object({
      "companyName": z.string().describe("company Name").nullish(),
      "officeAddress": z.string().describe("Office Address").nullish(),
      "country": z.string().describe("Country name").nullish(),
      "domain": z.string().describe("Domain name").nullish(),
      "business": z.string().describe("Business phone number").nullish(),
      "numberOfEmployees": z.number().int().describe("Number Of Employees")
        .nullish(),
    }).describe("Company details.").nullish(),
    "linkOrganization": LinkOrganizationInput.describe(
      "Link Organization Set at create; cannot change.",
    ).nullish(),
    "informaticaOrganizationProperties":
      InformaticaOrganizationResourceUpdateInput.describe(
        "Informatica Organization properties",
      ).nullish(),
    "existingResourceId": z.string().describe("Existing Resource Id").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Informatica.DataManagement/organizations. Registered at `@swamp/azure/informatica-datamanagement/organization`. */
export const model = {
  type: "@swamp/azure/informatica-datamanagement/organization",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Informatica.DataManagement/organizations as last read from Azure",
      schema: InformaticaOrganizationResource,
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
      description: "A organization found by list, named from its ARM ID",
      schema: InformaticaOrganizationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a InformaticaOrganizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a InformaticaOrganizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a InformaticaOrganizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "getServerlessMetadata": {
      description: "Gets Metadata of the serverless runtime environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getServerlessMetadata"],
          "getServerlessMetadata",
          args,
          false,
        ),
    },
    "getAllServerlessRuntimes": {
      description:
        "Gets all serverless runtime resources in a given informatica organization resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAllServerlessRuntimes"],
          "getAllServerlessRuntimes",
          args,
          false,
        ),
    },
  },
};
