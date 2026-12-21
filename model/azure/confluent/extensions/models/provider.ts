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

// Auto-generated extension model for @swamp/azure/confluent/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent operations with no resource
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
  "activateResource": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/activateSaaS",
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
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
  },
  "marketplaceAgreementsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements",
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
  "marketplaceAgreementsCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements/default",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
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
      "2021-12-01",
      "2021-09-01-preview",
      "2021-03-01-preview",
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "activateResource": {
    "provider": "Microsoft.Confluent",
    "resourceType": "activateSaaS",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
    ],
    "fieldVersions": [],
  },
  "marketplaceAgreementsList": {
    "provider": "Microsoft.Confluent",
    "resourceType": "agreements",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    "fieldVersions": [],
  },
  "marketplaceAgreementsCreate": {
    "provider": "Microsoft.Confluent",
    "resourceType": "agreements/default",
    "instancePath": "/providers/Microsoft.Confluent/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    "fieldVersions": [],
  },
};

const ConfluentAgreementPropertiesInput = z.object({
  "publisher": z.string().describe("Publisher identifier string.").nullish(),
  "product": z.string().describe("Product identifier string.").nullish(),
  "plan": z.string().describe("Plan identifier string.").nullish(),
  "licenseTextLink": z.string().describe(
    "Link to HTML with Microsoft and Publisher terms.",
  ).nullish(),
  "privacyPolicyLink": z.string().describe(
    "Link to the privacy policy of the publisher.",
  ).nullish(),
  "retrieveDatetime": z.string().describe(
    "Date and time in UTC of when the terms were accepted. This is empty if Accepted is false.",
  ).nullish(),
  "signature": z.string().describe("Terms signature.").nullish(),
  "accepted": z.boolean().describe(
    "If any version of the terms have been accepted, otherwise false.",
  ).nullish(),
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

/** Swamp extension model for Microsoft.Confluent operations. Registered at `@swamp/azure/confluent/provider`. */
export const model = {
  type: "@swamp/azure/confluent/provider",
  version: "2026.12.21.1",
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
    "activateResource": {
      description:
        "Resolve the token to get the SaaS resource ID and activate the SaaS resource",
      arguments: z.object({
        "saasGuid": z.string().describe(
          "SaaS guid for Activate and Validate SaaS Resource",
        ).nullish(),
        "publisherId": z.string().describe(
          "Publisher Id for Confluent resource",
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
    "marketplaceAgreementsList": {
      description: "List Confluent marketplace agreements in the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplaceAgreementsList"],
          OPS["marketplaceAgreementsList"],
          "marketplaceAgreementsList",
          args,
          false,
        ),
    },
    "marketplaceAgreementsCreate": {
      description:
        "Create Confluent Marketplace agreement in the subscription.",
      arguments: z.object({
        "properties": ConfluentAgreementPropertiesInput.describe(
          "Represents the properties of the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplaceAgreementsCreate"],
          OPS["marketplaceAgreementsCreate"],
          "marketplaceAgreementsCreate",
          args,
          false,
        ),
    },
  },
};
