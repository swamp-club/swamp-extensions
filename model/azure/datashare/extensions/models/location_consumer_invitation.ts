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

// Auto-generated extension model for @swamp/azure/datashare/location-consumer-invitation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/locations/consumerInvitations.
 *
 * Get an invitation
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
      "/providers/Microsoft.DataShare/locations/{location}/consumerInvitations/{invitationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataShare",
    "resourceType": "locations/consumerInvitations",
    "instancePath":
      "/providers/Microsoft.DataShare/locations/{location}/consumerInvitations/{invitationId}",
    "pathParams": {
      "location": "location",
      "invitationId": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData = z.looseObject({
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const ConsumerInvitationProperties = z.looseObject({
  "dataSetCount": z.number().int().describe("Number of data sets in a share")
    .nullish(),
  "description": z.string().describe(
    "Description shared when the invitation was created",
  ).nullish(),
  "expirationDate": z.string().describe(
    "The expiration date for the share subscription created by accepting the invitation.",
  ).nullish(),
  "invitationId": z.string().describe("Unique id of the invitation.").nullish(),
  "invitationStatus": z.string().describe("The status of the invitation.")
    .nullish(),
  "location": z.string().describe("invitation location").nullish(),
  "providerEmail": z.string().describe(
    "Email of the provider who created the resource",
  ).nullish(),
  "providerName": z.string().describe(
    "Name of the provider who created the resource",
  ).nullish(),
  "providerTenantName": z.string().describe(
    "Tenant name of the provider who created the resource",
  ).nullish(),
  "respondedAt": z.string().describe(
    "The time the recipient responded to the invitation.",
  ).nullish(),
  "sentAt": z.string().describe(
    "Gets the time at which the invitation was sent.",
  ).nullish(),
  "shareName": z.string().describe("Gets the source share Name.").nullish(),
  "termsOfUse": z.string().describe(
    "Terms of use shared when the invitation was created",
  ).nullish(),
  "userEmail": z.string().describe("Email of the user who created the resource")
    .nullish(),
  "userName": z.string().describe("Name of the user who created the resource")
    .nullish(),
});

const ConsumerInvitation = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "properties": ConsumerInvitationProperties.describe(
    "Properties on the account",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-consumer-invitation (path parameter invitationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataShare/locations/consumerInvitations. Registered at `@swamp/azure/datashare/location-consumer-invitation`. */
export const model = {
  type: "@swamp/azure/datashare/location-consumer-invitation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: location, name",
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
        "Microsoft.DataShare/locations/consumerInvitations as last read from Azure",
      schema: ConsumerInvitation,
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
      description: "Get an invitation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-consumer-invitation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
