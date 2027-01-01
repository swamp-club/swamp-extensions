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

// Auto-generated extension model for @swamp/azure/help/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Help operations with no resource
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
    "path": "/{scope}/providers/Microsoft.Help/checkNameAvailability",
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
      "2024-03-01-preview",
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "discoverySolutionList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Help/discoverySolutions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "discoverSolutions": {
    "verb": "POST",
    "path": "/providers/Microsoft.Help/discoverSolutions",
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
        "arg": "serviceId",
        "wire": "serviceId",
      },
      {
        "arg": "additionalContext",
        "wire": "additionalContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
    ],
  },
  "discoverySolutionList2": {
    "verb": "GET",
    "path": "/providers/Microsoft.Help/discoverySolutions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
    ],
  },
  "discoverSolutionsBySubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Help/discoverSolutions",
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
        "arg": "serviceId",
        "wire": "serviceId",
      },
      {
        "arg": "additionalContext",
        "wire": "additionalContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Help",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Help/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "discoverySolutionList": {
    "provider": "Microsoft.Help",
    "resourceType": "discoverySolutions",
    "instancePath": "/providers/Microsoft.Help/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "discoverSolutions": {
    "provider": "Microsoft.Help",
    "resourceType": "discoverSolutions",
    "instancePath": "/providers/Microsoft.Help/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "discoverySolutionList2": {
    "provider": "Microsoft.Help",
    "resourceType": "discoverySolutions",
    "instancePath": "/providers/Microsoft.Help/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "discoverSolutionsBySubscription": {
    "provider": "Microsoft.Help",
    "resourceType": "discoverSolutions",
    "instancePath": "/providers/Microsoft.Help/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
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

/** Swamp extension model for Microsoft.Help operations. Registered at `@swamp/azure/help/provider`. */
export const model = {
  type: "@swamp/azure/help/provider",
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
    "checkNameAvailability": {
      description:
        "This API is used to check the uniqueness of a resource name used for a diagnostic, troubleshooter or solutions",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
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
    "discoverySolutionList": {
      description:
        "Lists the relevant Azure diagnostics and solutions using [problemClassification API](https://learn.microsoft.com/rest/api/support/problem-classifications/list?tabs=HTTP)) AND  resourceUri or resourceType.<br/> Discovery Solutions is the initial entry point within Help API, which identifies relevant Azure diagnostics and solutions. <br/><br/> Required Input :  problemClassificationId (Use the [problemClassification API](https://learn.microsoft.com/rest/api/support/problem-classifications/list?tabs=HTTP)) <br/>Optional input: resourceUri OR resource Type <br/><br/> <b>Note: </b>  ‘requiredInputs’ from Discovery solutions response must be passed via ‘additionalParameters’ as an input to Diagnostics and Solutions API.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "'ProblemClassificationId' is a mandatory filter to get solutions ids. It also supports optional 'ResourceType' and 'SolutionType' filters. The [$filter](https://learn.microsoft.com/en-us/odata/webapi/first-odata-api#filter) supports only 'and', 'or' and 'eq' operators. Example: $filter=ProblemClassificationId eq '1ddda5b4-cf6c-4d4f-91ad-bc38ab0e811e'",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoverySolutionList"],
          OPS["discoverySolutionList"],
          "discoverySolutionList",
          args,
          false,
        ),
    },
    "discoverSolutions": {
      description:
        "Search for relevant Azure Diagnostics, Solutions and Troubleshooters using a natural language issue summary.",
      arguments: z.object({
        "issueSummary": z.string().describe(
          "Natural language description of the issue.",
        ).nullish(),
        "resourceId": z.string().describe(
          "ARM resource Id of the resource that is having the issue. Only applicable for Discovery Solution NLP Subscription Scope.",
        ).nullish(),
        "serviceId": z.string().describe(
          "ARM service Id of the service that is having the issue. For more information on service Id see https://learn.microsoft.com/rest/api/support/services/list?tabs=HTTP.",
        ).nullish(),
        "additionalContext": z.string().describe(
          "Additional information in the form of a string.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoverSolutions"],
          OPS["discoverSolutions"],
          "discoverSolutions",
          args,
          false,
        ),
    },
    "discoverySolutionList2": {
      description:
        "Lists the relevant Azure Diagnostics, Solutions and Troubleshooters using [problemClassification API](https://learn.microsoft.com/rest/api/support/problem-classifications/list?tabs=HTTP)) AND  resourceUri or resourceType.<br/> Discovery Solutions is the initial entry point within Help API, which identifies relevant Azure diagnostics and solutions. <br/><br/> Required Input :  problemClassificationId (Use the [problemClassification API](https://learn.microsoft.com/rest/api/support/problem-classifications/list?tabs=HTTP)) <br/>Optional input: resourceUri OR resource Type <br/><br/> <b>Note: </b>  ‘requiredInputs’ from Discovery solutions response must be passed via ‘additionalParameters’ as an input to Diagnostics and Solutions API.",
      arguments: z.object({
        "$filter": z.string().describe(
          "'ProblemClassificationId' is a mandatory filter to get solutions ids. It also supports optional 'ResourceType' and 'SolutionType' filters. The [$filter](https://learn.microsoft.com/en-us/odata/webapi/first-odata-api#filter) supports only 'and', 'or' and 'eq' operators. Example: $filter=ProblemClassificationId eq '1ddda5b4-cf6c-4d4f-91ad-bc38ab0e811e'",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoverySolutionList2"],
          OPS["discoverySolutionList2"],
          "discoverySolutionList2",
          args,
          false,
        ),
    },
    "discoverSolutionsBySubscription": {
      description:
        "Search for relevant Azure Diagnostics, Solutions and Troubleshooters using a natural language issue summary and subscription.",
      arguments: z.object({
        "issueSummary": z.string().describe(
          "Natural language description of the issue.",
        ).nullish(),
        "resourceId": z.string().describe(
          "ARM resource Id of the resource that is having the issue. Only applicable for Discovery Solution NLP Subscription Scope.",
        ).nullish(),
        "serviceId": z.string().describe(
          "ARM service Id of the service that is having the issue. For more information on service Id see https://learn.microsoft.com/rest/api/support/services/list?tabs=HTTP.",
        ).nullish(),
        "additionalContext": z.string().describe(
          "Additional information in the form of a string.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoverSolutionsBySubscription"],
          OPS["discoverSolutionsBySubscription"],
          "discoverSolutionsBySubscription",
          args,
          false,
        ),
    },
  },
};
