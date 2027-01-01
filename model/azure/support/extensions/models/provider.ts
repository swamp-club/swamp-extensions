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

// Auto-generated extension model for @swamp/azure/support/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Support operations with no resource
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
  "checkNameAvailability": {
    "verb": "POST",
    "path": "/providers/Microsoft.Support/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
  },
  "classifyServices": {
    "verb": "POST",
    "path": "/providers/Microsoft.Support/classifyServices",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "issueSummary",
        "wire": "issueSummary",
      },
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "additionalContext",
        "wire": "additionalContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
  },
  "lookUpResourceId": {
    "verb": "POST",
    "path": "/providers/Microsoft.Support/lookUpResourceId",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "identifier",
        "wire": "identifier",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
      "2021-06-01-preview",
    ],
  },
  "supportTicketsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
  "classifyServicesClassifyServices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/classifyServices",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "issueSummary",
        "wire": "issueSummary",
      },
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "additionalContext",
        "wire": "additionalContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
  },
  "classifyProblems": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/services/{problemServiceName}/classifyProblems",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "issueSummary",
        "wire": "issueSummary",
      },
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "problemServiceName": "problemServiceName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Support",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "classifyServices": {
    "provider": "Microsoft.Support",
    "resourceType": "classifyServices",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "lookUpResourceId": {
    "provider": "Microsoft.Support",
    "resourceType": "lookUpResourceId",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "supportTicketsCheckNameAvailability": {
    "provider": "Microsoft.Support",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "classifyServicesClassifyServices": {
    "provider": "Microsoft.Support",
    "resourceType": "classifyServices",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "classifyProblems": {
    "provider": "Microsoft.Support",
    "resourceType": "services/classifyProblems",
    "instancePath": "/providers/Microsoft.Support/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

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

/** Swamp extension model for Microsoft.Support operations. Registered at `@swamp/azure/support/provider`. */
export const model = {
  type: "@swamp/azure/support/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: classifyProblems",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "checkNameAvailability": {
      description:
        "Check the availability of a resource name. This API should be used to check the uniqueness of the name for support ticket creation for the selected subscription.",
      arguments: z.object({
        "name": z.string().describe("The resource name to validate.").nullish(),
        "type": z.enum([
          "Microsoft.Support/supportTickets",
          "Microsoft.Support/communications",
        ]).describe("The type of resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "classifyServices": {
      description: "Classify the list of right Azure services.",
      arguments: z.object({
        "issueSummary": z.string().describe(
          "Natural language description of the customer’s issue.",
        ).nullish(),
        "resourceId": z.string().describe(
          "ARM resource Id of the resource that is having the issue.",
        ).nullish(),
        "additionalContext": z.string().describe(
          "Additional information in the form of a string.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["classifyServices"],
          OPS["classifyServices"],
          "classifyServices",
          args,
          false,
        ),
    },
    "lookUpResourceId": {
      description:
        "This operation fetches ARM resource id of support resource type.",
      arguments: z.object({
        "identifier": z.string().describe(
          "The System generated Id that is unique. Use supportTicketId property for Microsoft.Support/supportTickets resource type.",
        ).nullish(),
        "type": z.enum(["Microsoft.Support/supportTickets"]).describe(
          "The type of resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["lookUpResourceId"],
          OPS["lookUpResourceId"],
          "lookUpResourceId",
          args,
          false,
        ),
    },
    "supportTicketsCheckNameAvailability": {
      description:
        "Check the availability of a resource name. This API should be used to check the uniqueness of the name for support ticket creation for the selected subscription.",
      arguments: z.object({
        "name": z.string().describe("The resource name to validate.").nullish(),
        "type": z.enum([
          "Microsoft.Support/supportTickets",
          "Microsoft.Support/communications",
        ]).describe("The type of resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["supportTicketsCheckNameAvailability"],
          OPS["supportTicketsCheckNameAvailability"],
          "supportTicketsCheckNameAvailability",
          args,
          false,
        ),
    },
    "classifyServicesClassifyServices": {
      description: "Classify the list of right Azure services.",
      arguments: z.object({
        "issueSummary": z.string().describe(
          "Natural language description of the customer’s issue.",
        ).nullish(),
        "resourceId": z.string().describe(
          "ARM resource Id of the resource that is having the issue.",
        ).nullish(),
        "additionalContext": z.string().describe(
          "Additional information in the form of a string.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["classifyServicesClassifyServices"],
          OPS["classifyServicesClassifyServices"],
          "classifyServicesClassifyServices",
          args,
          false,
        ),
    },
    "classifyProblems": {
      description:
        "Classify the right problem classifications (categories) available for a specific Azure service.",
      arguments: z.object({
        "problemServiceName": z.string().describe(
          "Path parameter problemServiceName.",
        ),
        "issueSummary": z.string().describe(
          "Natural language description of the customer’s issue.",
        ).nullish(),
        "resourceId": z.string().describe(
          "ARM resource Id of the resource that is having the issue.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["classifyProblems"],
          OPS["classifyProblems"],
          "classifyProblems",
          args,
          false,
        ),
    },
  },
};
