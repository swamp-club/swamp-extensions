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

// Auto-generated extension model for @swamp/azure/kore-agentplatform/organization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Kore.AgentPlatform/organizations.
 *
 * An Organization resource in the Kore.AgentPlatform provider.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Kore.AgentPlatform/organizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "listWorkspaces": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/listWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Kore.AgentPlatform",
    "resourceType": "organizations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.marketplaceDetails",
        null,
        "2026-07-01-preview",
      ],
    ],
  },
  read: OPS.get,
};

const OfferDetailsInput = z.object({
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

const MarketplaceDetailsInput = z.object({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": OfferDetailsInput.describe(
    "Offer details for the marketplace that is selected by the user",
  ),
});

const DefaultWorkspacePropertiesInput = z.object({
  "name": z.string().describe("Display name of the default Workspace."),
  "product": z.string().describe(
    "Marketplace product selected for this Workspace. Known values: aiforwork, aiforservice.",
  ).nullish(),
  "marketplaceDetails": z.array(MarketplaceDetailsInput).describe(
    "Azure Marketplace SaaS subscriptions linked to this Workspace.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ),
});

const OrganizationPartnerPropertiesInput = z.object({
  "organizationName": z.string().describe(
    "Display name of the Organization on the partner side.",
  ),
  "billingEmail": z.string().describe(
    "Billing contact email address for the Organization.",
  ),
  "ownerEmail": z.string().describe(
    "Initial owner email for the Organization. JIT-provisioned by the partner if the user does not already exist.",
  ),
  "defaultWorkspace": DefaultWorkspacePropertiesInput.describe(
    "Default Workspace created atomically with the Organization.\nRequired at create time and immutable thereafter.\nAfter create, manage workspaces (including this default) via the standard\nWorkspace child resource operations. Set at create; cannot change.",
  ),
});

const UserDetailsInput = z.object({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "emailAddress": z.string().describe("Email address of the user").nullish(),
  "upn": z.string().describe("User's principal name").nullish(),
  "phoneNumber": z.string().describe("User's phone number").nullish(),
  "alternateEmail": z.string().describe("Alternate email address of the user.")
    .nullish(),
  "address": z.string().describe("Mailing or office address.").nullish(),
});

const CompanyDetailsInput = z.object({
  "companyName": z.string().describe("Company name.").nullish(),
  "officeAddress": z.string().describe("Office address of the company.")
    .nullish(),
  "country": z.string().describe("Country or region of the company.").nullish(),
  "domain": z.string().describe("Primary domain of the company.").nullish(),
  "businessType": z.string().describe("Industry or line of business.")
    .nullish(),
  "numberOfEmployees": z.number().int().describe(
    "Approximate number of employees.",
  ).nullish(),
});

const OrganizationPropertiesInput = z.object({
  "marketplaceDetails": z.array(MarketplaceDetailsInput).describe(
    "Azure Marketplace SaaS subscriptions linked to this Organization.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ),
  "partnerProperties": OrganizationPartnerPropertiesInput.describe(
    "Partner-specific (Kore) Organization properties.",
  ),
  "user": UserDetailsInput.describe(
    "Azure customer profile metadata used by the partner for JIT provisioning.",
  ),
  "companyDetails": CompanyDetailsInput.describe(
    "Organization-tier company metadata.",
  ).nullish(),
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
  "subscriptionId": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
  "offerDetails": OfferDetailsCreate.nullish(),
});

const DefaultWorkspacePropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "product": z.string().nullish(),
  "marketplaceDetails": z.array(MarketplaceDetailsCreate).nullish(),
});

const OrganizationPartnerPropertiesCreate: z.ZodType = z.object({
  "organizationName": z.string().nullish(),
  "billingEmail": z.string().nullish(),
  "ownerEmail": z.string().nullish(),
  "defaultWorkspace": DefaultWorkspacePropertiesCreate.nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "alternateEmail": z.string().nullish(),
  "address": z.string().nullish(),
});

const CompanyDetailsCreate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "officeAddress": z.string().nullish(),
  "country": z.string().nullish(),
  "domain": z.string().nullish(),
  "businessType": z.string().nullish(),
  "numberOfEmployees": z.number().int().nullish(),
});

const OrganizationPropertiesCreate: z.ZodType = z.object({
  "marketplaceDetails": z.array(MarketplaceDetailsCreate).nullish(),
  "partnerProperties": OrganizationPartnerPropertiesCreate.nullish(),
  "user": UserDetailsCreate.nullish(),
  "companyDetails": CompanyDetailsCreate.nullish(),
});

const OfferDetailsUpdate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const MarketplaceDetailsUpdate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
  "offerDetails": OfferDetailsUpdate.nullish(),
});

const OrganizationPartnerPropertiesUpdateUpdate: z.ZodType = z.object({
  "organizationName": z.string().nullish(),
  "billingEmail": z.string().nullish(),
  "ownerEmail": z.string().nullish(),
});

const UserDetailsUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "alternateEmail": z.string().nullish(),
  "address": z.string().nullish(),
});

const CompanyDetailsUpdate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "officeAddress": z.string().nullish(),
  "country": z.string().nullish(),
  "domain": z.string().nullish(),
  "businessType": z.string().nullish(),
  "numberOfEmployees": z.number().int().nullish(),
});

const OrganizationPropertiesUpdateUpdate: z.ZodType = z.object({
  "marketplaceDetails": z.array(MarketplaceDetailsUpdate).nullish(),
  "partnerProperties": OrganizationPartnerPropertiesUpdateUpdate.nullish(),
  "user": UserDetailsUpdate.nullish(),
  "companyDetails": CompanyDetailsUpdate.nullish(),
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

const OfferDetails = z.looseObject({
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

const MarketplaceDetails = z.looseObject({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "subscriptionStatus": z.string().describe("Marketplace subscription status")
    .nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": OfferDetails.describe(
    "Offer details for the marketplace that is selected by the user",
  ).nullish(),
});

const DefaultWorkspaceProperties = z.looseObject({
  "name": z.string().describe("Display name of the default Workspace.")
    .nullish(),
  "product": z.string().describe(
    "Marketplace product selected for this Workspace.",
  ).nullish(),
  "marketplaceDetails": z.array(MarketplaceDetails).describe(
    "Azure Marketplace SaaS subscriptions linked to this Workspace.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ).nullish(),
});

const OrganizationPartnerProperties = z.looseObject({
  "organizationName": z.string().describe(
    "Display name of the Organization on the partner side.",
  ).nullish(),
  "billingEmail": z.string().describe(
    "Billing contact email address for the Organization.",
  ).nullish(),
  "ownerEmail": z.string().describe(
    "Initial owner email for the Organization. JIT-provisioned by the partner if the user does not already exist.",
  ).nullish(),
  "defaultWorkspace": DefaultWorkspaceProperties.describe(
    "Default Workspace created atomically with the Organization.\nRequired at create time and immutable thereafter.\nAfter create, manage workspaces (including this default) via the standard\nWorkspace child resource operations.",
  ).nullish(),
  "partnerResourceId": z.string().describe(
    'Partner-issued Organization identifier (e.g., "org_01...").',
  ).nullish(),
});

const UserDetails = z.looseObject({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "emailAddress": z.string().describe("Email address of the user").nullish(),
  "upn": z.string().describe("User's principal name").nullish(),
  "phoneNumber": z.string().describe("User's phone number").nullish(),
  "alternateEmail": z.string().describe("Alternate email address of the user.")
    .nullish(),
  "address": z.string().describe("Mailing or office address.").nullish(),
});

const CompanyDetails = z.looseObject({
  "companyName": z.string().describe("Company name.").nullish(),
  "officeAddress": z.string().describe("Office address of the company.")
    .nullish(),
  "country": z.string().describe("Country or region of the company.").nullish(),
  "domain": z.string().describe("Primary domain of the company.").nullish(),
  "businessType": z.string().describe("Industry or line of business.")
    .nullish(),
  "numberOfEmployees": z.number().int().describe(
    "Approximate number of employees.",
  ).nullish(),
});

const SingleSignOnProperties = z.looseObject({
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
  "marketplaceDetails": z.array(MarketplaceDetails).describe(
    "Azure Marketplace SaaS subscriptions linked to this Organization.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ).nullish(),
  "partnerProperties": OrganizationPartnerProperties.describe(
    "Partner-specific (Kore) Organization properties.",
  ).nullish(),
  "user": UserDetails.describe(
    "Azure customer profile metadata used by the partner for JIT provisioning.",
  ).nullish(),
  "companyDetails": CompanyDetails.describe(
    "Organization-tier company metadata.",
  ).nullish(),
  "singleSignOn": SingleSignOnProperties.describe(
    "Single sign-on metadata returned by the partner after Organization creation.",
  ).nullish(),
  "defaultWorkspaceId": z.string().describe(
    "Partner-issued identifier of the default Workspace for this Organization.",
  ).nullish(),
  "workspaceCount": z.number().int().describe(
    "Total count of Workspaces under this Organization.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const OrganizationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Organization.").nullish(),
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
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OrganizationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": OrganizationPropertiesUpdateUpdate.nullish(),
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
    "marketplaceDetails": z.array(MarketplaceDetailsInput).describe(
      "Azure Marketplace SaaS subscriptions linked to this Organization.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
    ).nullish(),
    "partnerProperties": z.object({
      "organizationName": z.string().describe(
        "Display name of the Organization on the partner side.",
      ).nullish(),
      "billingEmail": z.string().describe(
        "Billing contact email address for the Organization.",
      ).nullish(),
      "ownerEmail": z.string().describe(
        "Initial owner email for the Organization. JIT-provisioned by the partner if the user does not already exist.",
      ).nullish(),
      "defaultWorkspace": DefaultWorkspacePropertiesInput.describe(
        "Default Workspace created atomically with the Organization.\nRequired at create time and immutable thereafter.\nAfter create, manage workspaces (including this default) via the standard\nWorkspace child resource operations. Set at create; cannot change.",
      ).nullish(),
    }).describe("Partner-specific (Kore) Organization properties.").nullish(),
    "user": UserDetailsInput.describe(
      "Azure customer profile metadata used by the partner for JIT provisioning.",
    ).nullish(),
    "companyDetails": CompanyDetailsInput.describe(
      "Organization-tier company metadata.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Kore.AgentPlatform/organizations. Registered at `@swamp/azure/kore-agentplatform/organization`. */
export const model = {
  type: "@swamp/azure/kore-agentplatform/organization",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Kore.AgentPlatform/organizations as last read from Azure",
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
      description: "Get an Organization.",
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
      description:
        "Update mutable properties of an Organization (long-running).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an Organization (long-running).",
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
    "listWorkspaces": {
      description:
        "Lists all Workspaces in the Kore Organization, including Workspaces not managed through Liftr.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWorkspaces"],
          "listWorkspaces",
          args,
          false,
        ),
    },
  },
};
