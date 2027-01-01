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

// Auto-generated extension model for @swamp/azure/datadog/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Datadog operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/activateSaaS",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceId",
        "wire": "saaSResourceId",
      },
      {
        "arg": "userInfo",
        "wire": "userInfo",
      },
      {
        "arg": "datadogOrganizationProperties",
        "wire": "datadogOrganizationProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
    ],
  },
  "marketplaceAgreementsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "createOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements/default",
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
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "creationSupportedList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/subscriptionStatuses",
    "lro": false,
    "query": [
      {
        "arg": "datadogOrganizationId",
        "wire": "datadogOrganizationId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
    ],
  },
  "creationSupportedGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/subscriptionStatuses/default",
    "lro": false,
    "query": [
      {
        "arg": "datadogOrganizationId",
        "wire": "datadogOrganizationId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "activateResource": {
    "provider": "Microsoft.Datadog",
    "resourceType": "activateSaaS",
    "instancePath": "/providers/Microsoft.Datadog/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
    ],
    "fieldVersions": [],
  },
  "marketplaceAgreementsList": {
    "provider": "Microsoft.Datadog",
    "resourceType": "agreements",
    "instancePath": "/providers/Microsoft.Datadog/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "createOrUpdate": {
    "provider": "Microsoft.Datadog",
    "resourceType": "agreements/default",
    "instancePath": "/providers/Microsoft.Datadog/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "creationSupportedList": {
    "provider": "Microsoft.Datadog",
    "resourceType": "subscriptionStatuses",
    "instancePath": "/providers/Microsoft.Datadog/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  "creationSupportedGet": {
    "provider": "Microsoft.Datadog",
    "resourceType": "subscriptionStatuses/default",
    "instancePath": "/providers/Microsoft.Datadog/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
};

const UserInfoInput = z.object({
  "name": z.string().describe("Name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Datadog for contacting them if needed",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by Datadog for contacting them if needed",
  ).nullish(),
});

const DatadogOrganizationPropertiesInput = z.object({
  "name": z.string().describe(
    "Name of the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "id": z.string().describe(
    "Id of the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "linkingAuthCode": z.string().meta({ sensitive: true }).describe(
    "The auth code used to linking to an existing Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "linkingClientId": z.string().meta({ sensitive: true }).describe(
    "The client_id from an existing in exchange for an auth token to link organization. Set at create; cannot change.",
  ).nullish(),
  "redirectUri": z.string().describe(
    "The redirect URI for linking. Set at create; cannot change.",
  ).nullish(),
  "apiKey": z.string().meta({ sensitive: true }).describe(
    "Api key associated to the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "applicationKey": z.string().meta({ sensitive: true }).describe(
    "Application key associated to the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "The Id of the Enterprise App used for Single sign on. Set at create; cannot change.",
  ).nullish(),
  "cspm": z.boolean().describe(
    "The configuration which describes the state of cloud security posture management. This collects configuration information for all resources in a subscription and track conformance to industry benchmarks.",
  ).nullish(),
  "resourceCollection": z.boolean().describe(
    "The configuration which describes the state of resource collection. This collects configuration information for all resources in a subscription.",
  ).nullish(),
});

const DatadogAgreementPropertiesInput = z.object({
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

/** Swamp extension model for Microsoft.Datadog operations. Registered at `@swamp/azure/datadog/provider`. */
export const model = {
  type: "@swamp/azure/datadog/provider",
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
    "activateResource": {
      description:
        "Resolve the token to get the SaaS resource ID and activate the SaaS resource",
      arguments: z.object({
        "saaSResourceId": z.string().describe(
          "SaaS resource id of marketplace saas subscription to be activated.",
        ).nullish(),
        "userInfo": UserInfoInput.describe(
          "User information of the person activating the SaaS resource.",
        ).nullish(),
        "datadogOrganizationProperties": DatadogOrganizationPropertiesInput
          .describe(
            "Datadog organization properties to link the Saas resource to.",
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
      description: "List Datadog marketplace agreements in the subscription.",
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
    "createOrUpdate": {
      description: "Create Datadog marketplace agreement in the subscription.",
      arguments: z.object({
        "properties": DatadogAgreementPropertiesInput.describe(
          "Represents the properties of the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdate"],
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          false,
        ),
    },
    "creationSupportedList": {
      description:
        "Informs if the current subscription is being already monitored for selected Datadog organization.",
      arguments: z.object({
        "datadogOrganizationId": z.string().describe("Datadog Organization Id"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["creationSupportedList"],
          OPS["creationSupportedList"],
          "creationSupportedList",
          args,
          false,
        ),
    },
    "creationSupportedGet": {
      description:
        "Informs if the current subscription is being already monitored for selected Datadog organization.",
      arguments: z.object({
        "datadogOrganizationId": z.string().describe("Datadog Organization Id"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["creationSupportedGet"],
          OPS["creationSupportedGet"],
          "creationSupportedGet",
          args,
          false,
        ),
    },
  },
};
