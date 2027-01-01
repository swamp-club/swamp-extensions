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

// Auto-generated extension model for @swamp/azure/commvault-contentstore/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Commvault.ContentStore operations with no resource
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
  "countByProtectionGroups": {
    "verb": "POST",
    "path": "/providers/Commvault.ContentStore/protectedItemCount",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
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
    ],
  },
  "activateResource": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Commvault.ContentStore/activateSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saasGuid",
        "wire": "saasGuid",
      },
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
      {
        "arg": "activateSaaSRequestParam",
        "wire": "activateSaaSRequestParam",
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

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "countByProtectionGroups": {
    "provider": "Commvault.ContentStore",
    "resourceType": "protectedItemCount",
    "instancePath": "/providers/Commvault.ContentStore/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "activateResource": {
    "provider": "Commvault.ContentStore",
    "resourceType": "activateSaaS",
    "instancePath": "/providers/Commvault.ContentStore/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
    ],
    "fieldVersions": [],
  },
};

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

const ActivateSaaSRequestParamInput = z.object({
  "saasResourceId": z.string().describe(
    "Optional Marketplace SaaS resource identifier",
  ).nullish(),
  "user": LiftrBaseUserDetailsInput.describe("Optional user details").nullish(),
  "company": CompanyProfileInput.describe("Optional company details").nullish(),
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

/** Swamp extension model for Commvault.ContentStore operations. Registered at `@swamp/azure/commvault-contentstore/provider`. */
export const model = {
  type: "@swamp/azure/commvault-contentstore/provider",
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
    "countByProtectionGroups": {
      description:
        "Gets the count of protected items for provided CCA resource IDs across subscriptions.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "The list of CCA resource IDs. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["countByProtectionGroups"],
          OPS["countByProtectionGroups"],
          "countByProtectionGroups",
          args,
          false,
        ),
    },
    "activateResource": {
      description:
        "Resolve the token to get the SaaS resource ID and activate the SaaS resource",
      arguments: z.object({
        "saasGuid": z.string().describe(
          "SaaS guid for Activate and Validate SaaS Resource",
        ).nullish(),
        "publisherId": z.string().describe("Optional publisher identifier")
          .nullish(),
        "activateSaaSRequestParam": ActivateSaaSRequestParamInput.describe(
          "Optional activation request parameters containing user and company details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["activateResource"],
          OPS["activateResource"],
          "activateResource",
          args,
          false,
        ),
    },
  },
};
