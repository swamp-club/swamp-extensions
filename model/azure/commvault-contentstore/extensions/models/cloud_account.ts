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

// Auto-generated extension model for @swamp/azure/commvault-contentstore/cloud-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Commvault.ContentStore/cloudAccounts.
 *
 * Get a CloudAccount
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Commvault.ContentStore/cloudAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/linkSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceId",
        "wire": "saaSResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Commvault.ContentStore",
    "resourceType": "cloudAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudAccountName": "name",
    },
    "knownApiVersions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-09-30",
        null,
      ],
      [
        "location",
        "2026-09-30",
        null,
      ],
      [
        "properties",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.subscriptionId",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.saasResourceId",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.publisherId",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.offerId",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.planId",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.planName",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.termUnit",
        "2026-09-30",
        null,
      ],
      [
        "properties.marketplace.offerDetails.termId",
        "2026-09-30",
        null,
      ],
      [
        "properties.user",
        "2026-09-30",
        null,
      ],
      [
        "properties.user.firstName",
        "2026-09-30",
        null,
      ],
      [
        "properties.user.lastName",
        "2026-09-30",
        null,
      ],
      [
        "properties.user.emailAddress",
        "2026-09-30",
        null,
      ],
      [
        "properties.user.upn",
        "2026-09-30",
        null,
      ],
      [
        "properties.user.phoneNumber",
        "2026-09-30",
        null,
      ],
      [
        "properties.company",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.jobTitle",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.companyName",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.website",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.street",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.city",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.country",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.postalCode",
        "2026-09-30",
        null,
      ],
      [
        "properties.company.state",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate[].roleName",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate[].entities",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate[].entities[].id",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate[].entities[].displayName",
        "2026-09-30",
        null,
      ],
      [
        "properties.roleAssignmentsOnCcaCreate[].entities[].entityType",
        "2026-09-30",
        null,
      ],
      [
        "identity",
        "2026-09-30",
        null,
      ],
      [
        "identity.type",
        "2026-09-30",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-09-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LiftrBaseOfferDetailsInput = z.object({
  "publisherId": z.string().describe("Publisher Id for the marketplace offer"),
  "offerId": z.string().describe("Offer Id for the marketplace offer"),
  "planId": z.string().describe("Plan Id for the marketplace offer").nullish(),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
});

const LiftrBaseMarketplaceDetailsInput = z.object({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": LiftrBaseOfferDetailsInput.describe(
    "Offer details for the marketplace that is selected by the user",
  ),
});

const LiftrBaseUserDetailsInput = z.object({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "emailAddress": z.string().describe("Email address of the user").nullish(),
  "upn": z.string().describe("User's principal name").nullish(),
  "phoneNumber": z.string().describe("User's phone number").nullish(),
});

const CompanyProfileInput = z.object({
  "jobTitle": z.string().describe("Job title").nullish(),
  "companyName": z.string().describe("Company name").nullish(),
  "website": z.string().describe("Company website").nullish(),
  "street": z.string().describe("Street address").nullish(),
  "city": z.string().describe("City of the company address.").nullish(),
  "country": z.string().describe("Country of the company address.").nullish(),
  "postalCode": z.string().describe("Postal code").nullish(),
  "state": z.string().describe("State or province of the company address.")
    .nullish(),
});

const EntityInfoInput = z.object({
  "id": z.string().describe("The unique identifier (UUID) of the Entra entity")
    .nullish(),
  "displayName": z.string().describe("The display name of the Entra entity")
    .nullish(),
  "entityType": z.string().describe(
    "The type of entity - user or group Known values: User, Group.",
  ).nullish(),
});

const RoleAssignmentInput = z.object({
  "roleName": z.string().describe(
    "The name of the Commvault role Known values: BackupAdmin, BackupOperator, BackupUser, SecurityAdmin, MultiPersonAuthorization.",
  ),
  "entities": z.array(EntityInfoInput).describe(
    "The Entra entities (users or groups) assigned to this role",
  ),
});

const CloudAccountPropertiesInput = z.object({
  "marketplace": LiftrBaseMarketplaceDetailsInput.describe(
    "Marketplace details of the resource.",
  ),
  "user": LiftrBaseUserDetailsInput.describe("Details of the user."),
  "company": CompanyProfileInput.describe(
    "Optional company details for the cloud account",
  ).nullish(),
  "roleAssignmentsOnCcaCreate": z.array(RoleAssignmentInput).describe(
    "Role assignments to provision during CCA creation. Each entry maps a Commvault role to its assigned Entra principals. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const LiftrBaseOfferDetailsCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const LiftrBaseMarketplaceDetailsCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
  "offerDetails": LiftrBaseOfferDetailsCreate.nullish(),
});

const LiftrBaseUserDetailsCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const CompanyProfileCreate: z.ZodType = z.object({
  "jobTitle": z.string().nullish(),
  "companyName": z.string().nullish(),
  "website": z.string().nullish(),
  "street": z.string().nullish(),
  "city": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "state": z.string().nullish(),
});

const EntityInfoCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "displayName": z.string().nullish(),
  "entityType": z.string().nullish(),
});

const RoleAssignmentCreate: z.ZodType = z.object({
  "roleName": z.string().nullish(),
  "entities": z.array(EntityInfoCreate).nullish(),
});

const CloudAccountPropertiesCreate: z.ZodType = z.object({
  "marketplace": LiftrBaseMarketplaceDetailsCreate.nullish(),
  "user": LiftrBaseUserDetailsCreate.nullish(),
  "company": CompanyProfileCreate.nullish(),
  "roleAssignmentsOnCcaCreate": z.array(RoleAssignmentCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const CompanyProfileUpdate: z.ZodType = z.object({
  "jobTitle": z.string().nullish(),
  "companyName": z.string().nullish(),
  "website": z.string().nullish(),
  "street": z.string().nullish(),
  "city": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "state": z.string().nullish(),
});

const CloudAccountOfferDetailsUpdateUpdate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
  "planId": z.string().nullish(),
});

const CloudAccountMarketplaceUpdateUpdate: z.ZodType = z.object({
  "saasResourceId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "offerDetails": CloudAccountOfferDetailsUpdateUpdate.nullish(),
});

const CloudAccountUserUpdateUpdate: z.ZodType = z.object({
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
});

const CloudAccountUpdatePropertiesUpdate: z.ZodType = z.object({
  "company": CompanyProfileUpdate.nullish(),
  "marketplace": CloudAccountMarketplaceUpdateUpdate.nullish(),
  "user": CloudAccountUserUpdateUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const CloudAccountIdentityUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const LiftrBaseOfferDetails = z.looseObject({
  "publisherId": z.string().describe("Publisher Id for the marketplace offer")
    .nullish(),
  "offerId": z.string().describe("Offer Id for the marketplace offer")
    .nullish(),
  "planId": z.string().describe("Plan Id for the marketplace offer").nullish(),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
});

const LiftrBaseMarketplaceDetails = z.looseObject({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "subscriptionStatus": z.string().describe("Marketplace subscription status")
    .nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": LiftrBaseOfferDetails.describe(
    "Offer details for the marketplace that is selected by the user",
  ).nullish(),
});

const LiftrBaseUserDetails = z.looseObject({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "emailAddress": z.string().describe("Email address of the user").nullish(),
  "upn": z.string().describe("User's principal name").nullish(),
  "phoneNumber": z.string().describe("User's phone number").nullish(),
});

const CompanyProfile = z.looseObject({
  "jobTitle": z.string().describe("Job title").nullish(),
  "companyName": z.string().describe("Company name").nullish(),
  "website": z.string().describe("Company website").nullish(),
  "street": z.string().describe("Street address").nullish(),
  "city": z.string().describe("City of the company address.").nullish(),
  "country": z.string().describe("Country of the company address.").nullish(),
  "postalCode": z.string().describe("Postal code").nullish(),
  "state": z.string().describe("State or province of the company address.")
    .nullish(),
});

const EntityInfo = z.looseObject({
  "id": z.string().describe("The unique identifier (UUID) of the Entra entity")
    .nullish(),
  "displayName": z.string().describe("The display name of the Entra entity")
    .nullish(),
  "entityType": z.string().describe("The type of entity - user or group")
    .nullish(),
});

const RoleAssignment = z.looseObject({
  "roleName": z.string().describe("The name of the Commvault role").nullish(),
  "entities": z.array(EntityInfo).describe(
    "The Entra entities (users or groups) assigned to this role",
  ).nullish(),
});

const CloudAccountProperties = z.looseObject({
  "marketplace": LiftrBaseMarketplaceDetails.describe(
    "Marketplace details of the resource.",
  ).nullish(),
  "user": LiftrBaseUserDetails.describe("Details of the user.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "ssoUrl": z.string().describe("SSO URL for the Commvault Cloud Account")
    .nullish(),
  "company": CompanyProfile.describe(
    "Optional company details for the cloud account",
  ).nullish(),
  "roleAssignmentsOnCcaCreate": z.array(RoleAssignment).describe(
    "Role assignments to provision during CCA creation. Each entry maps a Commvault role to its assigned Entra principals.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const CloudAccount = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": CloudAccountProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudAccountPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CloudAccountUpdatePropertiesUpdate.nullish(),
  "identity": CloudAccountIdentityUpdateUpdate.nullish(),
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
    "Name of the cloud-account (path parameter cloudAccountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "marketplace": z.object({
      "subscriptionId": z.string().describe(
        "Azure subscription id for the the marketplace offer is purchased from",
      ).nullish(),
      "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
        .nullish(),
      "offerDetails": z.object({
        "publisherId": z.string().describe(
          "Publisher Id for the marketplace offer",
        ).nullish(),
        "offerId": z.string().describe("Offer Id for the marketplace offer")
          .nullish(),
        "planId": z.string().describe("Plan Id for the marketplace offer")
          .nullish(),
        "planName": z.string().describe("Plan Name for the marketplace offer")
          .nullish(),
        "termUnit": z.string().describe(
          "Plan Display Name for the marketplace offer",
        ).nullish(),
        "termId": z.string().describe(
          "Plan Display Name for the marketplace offer",
        ).nullish(),
      }).describe(
        "Offer details for the marketplace that is selected by the user",
      ).nullish(),
    }).describe("Marketplace details of the resource.").nullish(),
    "user": z.object({
      "firstName": z.string().describe("First name of the user").nullish(),
      "lastName": z.string().describe("Last name of the user").nullish(),
      "emailAddress": z.string().describe("Email address of the user")
        .nullish(),
      "upn": z.string().describe("User's principal name").nullish(),
      "phoneNumber": z.string().describe("User's phone number").nullish(),
    }).describe("Details of the user.").nullish(),
    "company": CompanyProfileInput.describe(
      "Optional company details for the cloud account",
    ).nullish(),
    "roleAssignmentsOnCcaCreate": z.array(RoleAssignmentInput).describe(
      "Role assignments to provision during CCA creation. Each entry maps a Commvault role to its assigned Entra principals. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Commvault.ContentStore/cloudAccounts. Registered at `@swamp/azure/commvault-contentstore/cloud-account`. */
export const model = {
  type: "@swamp/azure/commvault-contentstore/cloud-account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Commvault.ContentStore/cloudAccounts as last read from Azure",
      schema: CloudAccount,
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
      description: "A cloud-account found by list, named from its ARM ID",
      schema: CloudAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-account, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudAccount",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudAccount",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudAccount",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "latestLinkedSaaS": {
      description: "Returns the latest SaaS linked to the cloud account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["latestLinkedSaaS"],
          "latestLinkedSaaS",
          args,
          true,
        ),
    },
    "linkSaaS": {
      description: "Links a new SaaS to the cloud account.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["linkSaaS"], "linkSaaS", args, true),
    },
  },
};
