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

// Auto-generated extension model for @swamp/azure/programmableconnectivity/gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProgrammableConnectivity/gateways.
 *
 * Get a Gateway resource by name.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways/{gatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways/{gatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProgrammableConnectivity/gateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProgrammableConnectivity",
    "resourceType": "gateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/gateways/{gatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayName": "name",
    },
    "knownApiVersions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.configuredApplication",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.name",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.applicationDescription",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.category",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.commercialName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.privacyRightsRequestEmailAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplication.privacyPolicyUrl",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.name",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.legalName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.tradingName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.organizationDescription",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.taxNumber",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.organizationType",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.organizationIdentificationId",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.organizationIdentificationIssuer",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.organizationIdentificationType",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.contactEmailAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.legalRepresentative",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.legalRepresentative.familyName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.legalRepresentative.givenName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.legalRepresentative.emailAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.privacyManager",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.privacyManager.familyName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.privacyManager.givenName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.privacyManager.emailAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.dataProtectionOfficer",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.dataProtectionOfficer.familyName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.dataProtectionOfficer.givenName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.dataProtectionOfficer.emailAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.streetNumber",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.streetName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.locality",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.city",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.stateOrProvince",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.postalCode",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.registeredGeographicAddress.countryCode",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.privacyPolicyUrl",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives[].countryCode",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives[].representative",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives[].representative.familyName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives[].representative.givenName",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.configuredApplicationOwner.localRepresentatives[].representative.emailAddress",
        "2025-03-30-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationPropertiesInput = z.object({
  "name": z.string().describe("Name of the application."),
  "applicationDescription": z.string().describe(
    "Description of the application.",
  ),
  "category": z.string().describe(
    "The category of the application. Known values: Agriculture, Art and design, Auto and vehicle, Beauty, Books and reference, Business, Construction, Defense, Developer tools, Education, Engineering, Events and entertainment, Finance, Food and drink, Games, Health and fitness, Healthcare, Information, Kids, Libraries and demo, Lifestyle, Manufacturing, Maps and navigation, Media, Medical, Mining, Music and audio, News and magazines, Organizations, Other, Photo and video, Productivity, Public service, Real estate, Shopping, Social networking and communications, Sports, Tourism, Utilities, Trading, Transportation, Travel and local, Water, Weather.",
  ),
  "commercialName": z.string().describe("Commercial name of the application."),
  "privacyRightsRequestEmailAddress": z.string().describe(
    "Privacy rights request email address.",
  ),
  "privacyPolicyUrl": z.string().describe(
    "URL for the organization's privacy policy.",
  ),
});

const PersonInput = z.object({
  "familyName": z.string().describe("Family name of the contactable person."),
  "givenName": z.string().describe("Given name of the contactable person."),
  "emailAddress": z.string().describe(
    "Email address of the contactable person.",
  ),
});

const GeographicAddressInput = z.object({
  "streetNumber": z.string().describe("Street Number of the address.")
    .nullish(),
  "streetName": z.string().describe("Street Name of the address.").nullish(),
  "locality": z.string().describe("Locality of the address.").nullish(),
  "city": z.string().describe("City of the address.").nullish(),
  "stateOrProvince": z.string().describe("State or province of the address.")
    .nullish(),
  "postalCode": z.string().describe("Postal code of the address.").nullish(),
  "countryCode": z.string().describe("Country code of the address."),
});

const LocalRepresentativeInput = z.object({
  "countryCode": z.string().describe(
    "Country code for the country/region the local representative is representing.",
  ),
  "representative": PersonInput.describe(
    "Local representative for this country/region.",
  ),
});

const ApplicationOwnerPropertiesInput = z.object({
  "name": z.string().describe(
    "Common name of the organization owning the application.",
  ),
  "legalName": z.string().describe(
    "Legal name of the organization owning the application.",
  ),
  "tradingName": z.string().describe(
    "Trading name of the organization owning the application.",
  ),
  "organizationDescription": z.string().describe(
    "A description of the organization owning the application.",
  ),
  "taxNumber": z.string().describe(
    "Unique Tax Number for the user's organization in the country/region the APC Gateway is being purchased.",
  ),
  "organizationType": z.string().describe(
    "The type of organization that the Application Owner is. Known values: Academic scientific organization, For profit organization, Governmental organization, Industry consortium, International organization, Non-governmental organization, Non-profit organization, Organizational unit.",
  ),
  "organizationIdentificationId": z.string().describe(
    "ID number for official identification of the organization.",
  ),
  "organizationIdentificationIssuer": z.string().describe(
    "Issuing organization of the ID for official identification of the organization.",
  ),
  "organizationIdentificationType": z.string().describe(
    "Type of official identification of the organization.",
  ),
  "contactEmailAddress": z.string().describe(
    "Email address for the person responsible for the use of Network APIs in this application.",
  ),
  "legalRepresentative": PersonInput.describe(
    "Legal representative of the organization.",
  ),
  "privacyManager": PersonInput.describe(
    "Privacy manager of the organization.",
  ),
  "dataProtectionOfficer": PersonInput.describe(
    "Data Protection Officer of the organization.",
  ),
  "registeredGeographicAddress": GeographicAddressInput.describe(
    "Registered Geographic address.",
  ),
  "privacyPolicyUrl": z.string().describe(
    "URL for the organization's privacy policy.",
  ),
  "localRepresentatives": z.array(LocalRepresentativeInput).describe(
    "List of local representatives.",
  ),
});

const GatewayPropertiesInput = z.object({
  "configuredApplication": ApplicationPropertiesInput.describe(
    "Details about the Application that would use the Operator's Network APIs.",
  ),
  "configuredApplicationOwner": ApplicationOwnerPropertiesInput.describe(
    "Details about the Organization owning the Application that would use the Operator's Network APIs.",
  ),
});

const ApplicationPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "applicationDescription": z.string().nullish(),
  "category": z.string().nullish(),
  "commercialName": z.string().nullish(),
  "privacyRightsRequestEmailAddress": z.string().nullish(),
  "privacyPolicyUrl": z.string().nullish(),
});

const PersonCreate: z.ZodType = z.object({
  "familyName": z.string().nullish(),
  "givenName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
});

const GeographicAddressCreate: z.ZodType = z.object({
  "streetNumber": z.string().nullish(),
  "streetName": z.string().nullish(),
  "locality": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "countryCode": z.string().nullish(),
});

const LocalRepresentativeCreate: z.ZodType = z.object({
  "countryCode": z.string().nullish(),
  "representative": PersonCreate.nullish(),
});

const ApplicationOwnerPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "legalName": z.string().nullish(),
  "tradingName": z.string().nullish(),
  "organizationDescription": z.string().nullish(),
  "taxNumber": z.string().nullish(),
  "organizationType": z.string().nullish(),
  "organizationIdentificationId": z.string().nullish(),
  "organizationIdentificationIssuer": z.string().nullish(),
  "organizationIdentificationType": z.string().nullish(),
  "contactEmailAddress": z.string().nullish(),
  "legalRepresentative": PersonCreate.nullish(),
  "privacyManager": PersonCreate.nullish(),
  "dataProtectionOfficer": PersonCreate.nullish(),
  "registeredGeographicAddress": GeographicAddressCreate.nullish(),
  "privacyPolicyUrl": z.string().nullish(),
  "localRepresentatives": z.array(LocalRepresentativeCreate).nullish(),
});

const GatewayPropertiesCreate: z.ZodType = z.object({
  "configuredApplication": ApplicationPropertiesCreate.nullish(),
  "configuredApplicationOwner": ApplicationOwnerPropertiesCreate.nullish(),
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

const ApplicationProperties = z.looseObject({
  "name": z.string().describe("Name of the application.").nullish(),
  "applicationDescription": z.string().describe(
    "Description of the application.",
  ).nullish(),
  "category": z.string().describe("The category of the application.").nullish(),
  "commercialName": z.string().describe("Commercial name of the application.")
    .nullish(),
  "privacyRightsRequestEmailAddress": z.string().describe(
    "Privacy rights request email address.",
  ).nullish(),
  "privacyPolicyUrl": z.string().describe(
    "URL for the organization's privacy policy.",
  ).nullish(),
});

const Person = z.looseObject({
  "familyName": z.string().describe("Family name of the contactable person.")
    .nullish(),
  "givenName": z.string().describe("Given name of the contactable person.")
    .nullish(),
  "emailAddress": z.string().describe(
    "Email address of the contactable person.",
  ).nullish(),
});

const GeographicAddress = z.looseObject({
  "streetNumber": z.string().describe("Street Number of the address.")
    .nullish(),
  "streetName": z.string().describe("Street Name of the address.").nullish(),
  "locality": z.string().describe("Locality of the address.").nullish(),
  "city": z.string().describe("City of the address.").nullish(),
  "stateOrProvince": z.string().describe("State or province of the address.")
    .nullish(),
  "postalCode": z.string().describe("Postal code of the address.").nullish(),
  "countryCode": z.string().describe("Country code of the address.").nullish(),
});

const LocalRepresentative = z.looseObject({
  "countryCode": z.string().describe(
    "Country code for the country/region the local representative is representing.",
  ).nullish(),
  "representative": Person.describe(
    "Local representative for this country/region.",
  ).nullish(),
});

const ApplicationOwnerProperties = z.looseObject({
  "name": z.string().describe(
    "Common name of the organization owning the application.",
  ).nullish(),
  "legalName": z.string().describe(
    "Legal name of the organization owning the application.",
  ).nullish(),
  "tradingName": z.string().describe(
    "Trading name of the organization owning the application.",
  ).nullish(),
  "organizationDescription": z.string().describe(
    "A description of the organization owning the application.",
  ).nullish(),
  "taxNumber": z.string().describe(
    "Unique Tax Number for the user's organization in the country/region the APC Gateway is being purchased.",
  ).nullish(),
  "organizationType": z.string().describe(
    "The type of organization that the Application Owner is.",
  ).nullish(),
  "organizationIdentificationId": z.string().describe(
    "ID number for official identification of the organization.",
  ).nullish(),
  "organizationIdentificationIssuer": z.string().describe(
    "Issuing organization of the ID for official identification of the organization.",
  ).nullish(),
  "organizationIdentificationType": z.string().describe(
    "Type of official identification of the organization.",
  ).nullish(),
  "contactEmailAddress": z.string().describe(
    "Email address for the person responsible for the use of Network APIs in this application.",
  ).nullish(),
  "legalRepresentative": Person.describe(
    "Legal representative of the organization.",
  ).nullish(),
  "privacyManager": Person.describe("Privacy manager of the organization.")
    .nullish(),
  "dataProtectionOfficer": Person.describe(
    "Data Protection Officer of the organization.",
  ).nullish(),
  "registeredGeographicAddress": GeographicAddress.describe(
    "Registered Geographic address.",
  ).nullish(),
  "privacyPolicyUrl": z.string().describe(
    "URL for the organization's privacy policy.",
  ).nullish(),
  "localRepresentatives": z.array(LocalRepresentative).describe(
    "List of local representatives.",
  ).nullish(),
});

const GatewayProperties = z.looseObject({
  "operatorApiConnections": z.array(z.string()).describe(
    "List of Operator API Connections selected by the user.",
  ).nullish(),
  "gatewayBaseUrl": z.string().describe(
    "Base URL of the Gateway resource. This is the URL that the users would use to make Network API requests to the Operators via Azure.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The status of the last operation on the Gateway resource.",
  ).nullish(),
  "configuredApplication": ApplicationProperties.describe(
    "Details about the Application that would use the Operator's Network APIs.",
  ).nullish(),
  "configuredApplicationOwner": ApplicationOwnerProperties.describe(
    "Details about the Organization owning the Application that would use the Operator's Network APIs.",
  ).nullish(),
});

const Gateway = z.looseObject({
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
  "properties": GatewayProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GatewayPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the gateway (path parameter gatewayName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GatewayPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ProgrammableConnectivity/gateways. Registered at `@swamp/azure/programmableconnectivity/gateway`. */
export const model = {
  type: "@swamp/azure/programmableconnectivity/gateway",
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
        "Microsoft.ProgrammableConnectivity/gateways as last read from Azure",
      schema: Gateway,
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
      description: "A gateway found by list, named from its ARM ID",
      schema: Gateway,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Gateway resource by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Gateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gateway resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
