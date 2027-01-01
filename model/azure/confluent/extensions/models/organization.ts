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

// Auto-generated extension model for @swamp/azure/confluent/organization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations.
 *
 * Organization resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}",
    "lro": true,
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/organizations",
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
  "getClusterAPIKey": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/apiKeys/{apiKeyId}",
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
    ],
    "pathArgs": {
      "apiKeyId": "apiKeyId",
    },
  },
  "listRegions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/listRegions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
    ],
  },
  "listUsers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listUsers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "listServiceAccounts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listServiceAccounts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "listInvitations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listInvitations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "inviteUser": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/createInvitation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "organizationId",
        "wire": "organizationId",
      },
      {
        "arg": "email",
        "wire": "email",
      },
      {
        "arg": "upn",
        "wire": "upn",
      },
      {
        "arg": "invitedUserDetails",
        "wire": "invitedUserDetails",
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
  },
  "listEnvironments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "listClusters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listClusters",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "listRoleBindings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listRoleBindings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
  },
  "createRoleBinding": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/createRoleBinding",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "principal",
        "wire": "principal",
      },
      {
        "arg": "role_name",
        "wire": "role_name",
      },
      {
        "arg": "crn_pattern",
        "wire": "crn_pattern",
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
    ],
  },
  "listRoleBindingNameList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/listRoleBindingNameList",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchFilters",
        "wire": "searchFilters",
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
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/linkSaaS",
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
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
  },
  "deleteRoleBinding": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/access/default/deleteRoleBinding/{roleBindingId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
    "pathArgs": {
      "roleBindingId": "roleBindingId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "name",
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
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties.offerDetail.termId",
        "2023-08-22",
        null,
      ],
      [
        "properties.offerDetail.privateOfferId",
        "2023-08-22",
        null,
      ],
      [
        "properties.offerDetail.privateOfferIds",
        "2023-08-22",
        null,
      ],
      [
        "properties.offerDetail.status",
        "2023-08-22",
        null,
      ],
      [
        "properties.offerDetail.saasResourceId",
        "2026-12-10-preview",
        null,
      ],
      [
        "properties.userDetail.userPrincipalName",
        "2023-08-22",
        null,
      ],
      [
        "properties.userDetail.aadEmail",
        "2023-08-22",
        null,
      ],
      [
        "properties.linkOrganization",
        "2023-08-22",
        null,
      ],
      [
        "properties.linkOrganization.token",
        "2023-08-22",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const OfferDetailCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "id": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
  "privateOfferId": z.string().nullish(),
  "privateOfferIds": z.array(z.string()).nullish(),
  "status": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
});

const UserDetailCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "userPrincipalName": z.string().nullish(),
  "aadEmail": z.string().nullish(),
});

const LinkOrganizationCreate: z.ZodType = z.object({
  "token": z.string().nullish(),
});

const OrganizationResourcePropertiesCreate: z.ZodType = z.object({
  "offerDetail": OfferDetailCreate.nullish(),
  "userDetail": UserDetailCreate.nullish(),
  "linkOrganization": LinkOrganizationCreate.nullish(),
});

const AccessInvitedUserDetailsInput = z.object({
  "invitedEmail": z.string().describe(
    "UPN/Email of the user who is being invited",
  ).nullish(),
  "auth_type": z.string().describe("Auth type of the user").nullish(),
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

const OfferDetail = z.looseObject({
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "id": z.string().describe("Offer Id").nullish(),
  "planId": z.string().describe("Offer Plan Id").nullish(),
  "planName": z.string().describe("Offer Plan Name").nullish(),
  "termUnit": z.string().describe("Offer Plan Term unit").nullish(),
  "termId": z.string().describe("Offer Plan Term Id").nullish(),
  "privateOfferId": z.string().describe("Private Offer Id").nullish(),
  "privateOfferIds": z.array(z.string()).describe("Array of Private Offer Ids")
    .nullish(),
  "status": z.string().describe("SaaS Offer Status").nullish(),
  "saasResourceId": z.string().describe("ARM SaaS resource id").nullish(),
});

const UserDetail = z.looseObject({
  "firstName": z.string().describe("First name").nullish(),
  "lastName": z.string().describe("Last name").nullish(),
  "emailAddress": z.string().describe("Email address").nullish(),
  "userPrincipalName": z.string().describe("User principal name").nullish(),
  "aadEmail": z.string().describe("AAD email address").nullish(),
});

const LinkOrganization = z.looseObject({
  "token": z.string().meta({ sensitive: true }).describe("User auth token")
    .nullish(),
});

const OrganizationResourceProperties = z.looseObject({
  "createdTime": z.string().describe("The creation time of the resource.")
    .nullish(),
  "provisioningState": z.string().describe("Provision states for confluent RP")
    .nullish(),
  "organizationId": z.string().describe("Id of the Confluent organization.")
    .nullish(),
  "ssoUrl": z.string().describe("SSO url for the Confluent organization.")
    .nullish(),
  "offerDetail": OfferDetail.describe("Confluent offer detail").nullish(),
  "userDetail": UserDetail.describe("Subscriber detail").nullish(),
  "linkOrganization": LinkOrganization.describe(
    "Link an existing Confluent organization",
  ).nullish(),
});

const OrganizationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Organization resource name").nullish(),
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
  "properties": OrganizationResourceProperties.describe(
    "Organization resource properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OrganizationResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "properties": OrganizationResourcePropertiesInput.describe(
    "Organization resource properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations. Registered at `@swamp/azure/confluent/organization`. */
export const model = {
  type: "@swamp/azure/confluent/organization",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: deleteRoleBinding",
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
    state: {
      description: "Microsoft.Confluent/organizations as last read from Azure",
      schema: OrganizationResource,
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
      schema: OrganizationResource,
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
      description: "Get the properties of a specific Organization resource.",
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
      description: "Update Organization resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Organization resource",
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
    "getClusterAPIKey": {
      description: "Get API key details of a kafka or schema registry cluster",
      arguments: z.object({
        "apiKeyId": z.string().describe("Path parameter apiKeyId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getClusterAPIKey"],
          "getClusterAPIKey",
          args,
          false,
          "secretResult",
        ),
    },
    "listRegions": {
      description:
        "cloud provider regions available for creating Schema Registry clusters.",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRegions"],
          "listRegions",
          args,
          false,
        ),
    },
    "listUsers": {
      description: "Organization users details",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsers"],
          "listUsers",
          args,
          false,
        ),
    },
    "listServiceAccounts": {
      description: "Organization service accounts details",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listServiceAccounts"],
          "listServiceAccounts",
          args,
          false,
        ),
    },
    "listInvitations": {
      description: "Organization accounts invitation details",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listInvitations"],
          "listInvitations",
          args,
          false,
        ),
    },
    "inviteUser": {
      description: "Invite user to the organization",
      arguments: z.object({
        "organizationId": z.string().describe("Id of the organization")
          .nullish(),
        "email": z.string().describe("Email of the logged in user").nullish(),
        "upn": z.string().describe("Upn of the logged in user").nullish(),
        "invitedUserDetails": AccessInvitedUserDetailsInput.describe(
          "Details of the user who is being invited",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["inviteUser"],
          "inviteUser",
          args,
          true,
        ),
    },
    "listEnvironments": {
      description: "Environment list of an organization",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEnvironments"],
          "listEnvironments",
          args,
          false,
        ),
    },
    "listClusters": {
      description: "Cluster details",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusters"],
          "listClusters",
          args,
          false,
        ),
    },
    "listRoleBindings": {
      description: "Organization role bindings",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRoleBindings"],
          "listRoleBindings",
          args,
          false,
        ),
    },
    "createRoleBinding": {
      description: "Organization role bindings",
      arguments: z.object({
        "principal": z.string().describe(
          "The principal User or Group to bind the role to",
        ).nullish(),
        "role_name": z.string().describe(
          "The name of the role to bind to the principal",
        ).nullish(),
        "crn_pattern": z.string().describe(
          "A CRN that specifies the scope and resource patterns necessary for the role to bind",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createRoleBinding"],
          "createRoleBinding",
          args,
          true,
        ),
    },
    "listRoleBindingNameList": {
      description: "Organization role bindings",
      arguments: z.object({
        "searchFilters": z.record(z.string(), z.string().nullable()).describe(
          "Search filters for the request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRoleBindingNameList"],
          "listRoleBindingNameList",
          args,
          false,
        ),
    },
    "linkSaaS": {
      description:
        "Links a new SaaS to the Confluent organization of the underlying resource.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkSaaS"],
          "linkSaaS",
          args,
          true,
          "secretResult",
        ),
    },
    "latestLinkedSaaS": {
      description:
        "Returns the latest SaaS linked to the Confluent organization of the underlying resource.",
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
    "deleteRoleBinding": {
      description: "Organization role bindings",
      arguments: z.object({
        "roleBindingId": z.string().describe("Path parameter roleBindingId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteRoleBinding"],
          "deleteRoleBinding",
          args,
          true,
        ),
    },
  },
};
