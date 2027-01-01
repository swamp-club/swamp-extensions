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

// Auto-generated extension model for @swamp/azure/napster-companionapi/organization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Napster.CompanionAPI/organizations.
 *
 * Get a OrganizationResource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Napster.CompanionAPI/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}/linkSaaS",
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
      "2026-08-11",
      "2025-12-24-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Napster.CompanionAPI",
    "resourceType": "organizations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Napster.CompanionAPI/organizations/{organizationname}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationname": "name",
    },
    "knownApiVersions": [
      "2026-08-11",
      "2025-12-24-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-08-11",
        null,
      ],
      [
        "location",
        "2026-08-11",
        null,
      ],
      [
        "properties",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.subscriptionId",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.saasResourceId",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.publisherId",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.offerId",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.planId",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.planName",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.termUnit",
        "2026-08-11",
        null,
      ],
      [
        "properties.marketplace.offerDetails.termId",
        "2026-08-11",
        null,
      ],
      [
        "properties.user",
        "2026-08-11",
        null,
      ],
      [
        "properties.user.firstName",
        "2026-08-11",
        null,
      ],
      [
        "properties.user.lastName",
        "2026-08-11",
        null,
      ],
      [
        "properties.user.emailAddress",
        "2026-08-11",
        null,
      ],
      [
        "properties.user.upn",
        "2026-08-11",
        null,
      ],
      [
        "properties.user.phoneNumber",
        "2026-08-11",
        null,
      ],
      [
        "properties.partnerProperties",
        "2026-08-11",
        null,
      ],
      [
        "properties.partnerProperties.application",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties.type",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties.state",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties.enterpriseAppId",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties.url",
        "2026-08-11",
        null,
      ],
      [
        "properties.singleSignOnProperties.aadDomains",
        "2026-08-11",
        null,
      ],
      [
        "identity",
        "2026-08-11",
        null,
      ],
      [
        "identity.type",
        "2026-08-11",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-08-11",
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

const PartnerPropertiesInput = z.object({
  "application": z.string().describe("Application name"),
});

const LiftrBaseSingleSignOnPropertiesV2Input = z.object({
  "type": z.string().describe(
    "Type of Single Sign-On mechanism being used Known values: Saml, OpenId.",
  ),
  "state": z.string().describe(
    "State of the Single Sign On for the resource Known values: Initial, Enable, Disable.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "AAD enterprise application Id used to setup SSO",
  ).nullish(),
  "url": z.string().describe(
    "URL for SSO to be used by the partner to redirect the user to their system",
  ).nullish(),
  "aadDomains": z.array(z.string()).describe(
    "List of AAD domains fetched from Microsoft Graph for user.",
  ).nullish(),
});

const OrganizationPropertiesInput = z.object({
  "marketplace": LiftrBaseMarketplaceDetailsInput.describe(
    "Marketplace details of the resource.",
  ),
  "user": LiftrBaseUserDetailsInput.describe("Details of the user."),
  "partnerProperties": PartnerPropertiesInput.describe("partner properties"),
  "singleSignOnProperties": LiftrBaseSingleSignOnPropertiesV2Input.describe(
    "Single sign-on properties",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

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

const PartnerPropertiesCreate: z.ZodType = z.object({
  "application": z.string().nullish(),
});

const LiftrBaseSingleSignOnPropertiesV2Create: z.ZodType = z.object({
  "type": z.string().nullish(),
  "state": z.string().nullish(),
  "enterpriseAppId": z.string().nullish(),
  "url": z.string().nullish(),
  "aadDomains": z.array(z.string()).nullish(),
});

const OrganizationPropertiesCreate: z.ZodType = z.object({
  "marketplace": LiftrBaseMarketplaceDetailsCreate.nullish(),
  "user": LiftrBaseUserDetailsCreate.nullish(),
  "partnerProperties": PartnerPropertiesCreate.nullish(),
  "singleSignOnProperties": LiftrBaseSingleSignOnPropertiesV2Create.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate:
  z.ZodType = z.object({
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

const PartnerProperties = z.looseObject({
  "application": z.string().describe("Application name").nullish(),
});

const LiftrBaseSingleSignOnPropertiesV2 = z.looseObject({
  "type": z.string().describe("Type of Single Sign-On mechanism being used")
    .nullish(),
  "state": z.string().describe("State of the Single Sign On for the resource")
    .nullish(),
  "enterpriseAppId": z.string().describe(
    "AAD enterprise application Id used to setup SSO",
  ).nullish(),
  "url": z.string().describe(
    "URL for SSO to be used by the partner to redirect the user to their system",
  ).nullish(),
  "aadDomains": z.array(z.string()).describe(
    "List of AAD domains fetched from Microsoft Graph for user.",
  ).nullish(),
});

const OrganizationProperties = z.looseObject({
  "marketplace": LiftrBaseMarketplaceDetails.describe(
    "Marketplace details of the resource.",
  ).nullish(),
  "user": LiftrBaseUserDetails.describe("Details of the user.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "partnerProperties": PartnerProperties.describe("partner properties")
    .nullish(),
  "singleSignOnProperties": LiftrBaseSingleSignOnPropertiesV2.describe(
    "Single sign-on properties",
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

const OrganizationResource = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate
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
    "Name of the organization (path parameter organizationname).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": OrganizationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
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

/** Swamp extension model for Napster.CompanionAPI/organizations. Registered at `@swamp/azure/napster-companionapi/organization`. */
export const model = {
  type: "@swamp/azure/napster-companionapi/organization",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
      description: "Napster.CompanionAPI/organizations as last read from Azure",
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
      description: "Get a OrganizationResource",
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
      description: "Update a OrganizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a OrganizationResource",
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
    "latestLinkedSaaS": {
      description:
        "Returns the latest SaaS linked to the Napster organization of the underlying monitor.",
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
      description:
        "Links a new SaaS to the Napster organization of the underlying monitor.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["linkSaaS"], "linkSaaS", args, true),
    },
  },
};
