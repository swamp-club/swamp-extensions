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

// Auto-generated extension model for @swamp/azure/appcomplianceautomation/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppComplianceAutomation operations with no resource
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
    "path":
      "/providers/Microsoft.AppComplianceAutomation/checkNameAvailability",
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
      "2024-06-27",
    ],
  },
  "getCollectionCount": {
    "verb": "POST",
    "path": "/providers/Microsoft.AppComplianceAutomation/getCollectionCount",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "getOverviewStatus": {
    "verb": "POST",
    "path": "/providers/Microsoft.AppComplianceAutomation/getOverviewStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "listInUseStorageAccounts": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/listInUseStorageAccounts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptionIds",
        "wire": "subscriptionIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "onboard": {
    "verb": "POST",
    "path": "/providers/Microsoft.AppComplianceAutomation/onboard",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptionIds",
        "wire": "subscriptionIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "triggerEvaluation": {
    "verb": "POST",
    "path": "/providers/Microsoft.AppComplianceAutomation/triggerEvaluation",
    "lro": true,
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
      "2024-06-27",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  "getCollectionCount": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "getCollectionCount",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  "getOverviewStatus": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "getOverviewStatus",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  "listInUseStorageAccounts": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "listInUseStorageAccounts",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  "onboard": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "onboard",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  "triggerEvaluation": {
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "triggerEvaluation",
    "instancePath": "/providers/Microsoft.AppComplianceAutomation/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-06-27",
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
});

/** Swamp extension model for Microsoft.AppComplianceAutomation operations. Registered at `@swamp/azure/appcomplianceautomation/provider`. */
export const model = {
  type: "@swamp/azure/appcomplianceautomation/provider",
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
      description: "Check if the given name is available for a report.",
      arguments: z.object({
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
    "getCollectionCount": {
      description: "Get the count of reports.",
      arguments: z.object({
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCollectionCount"],
          OPS["getCollectionCount"],
          "getCollectionCount",
          args,
          false,
        ),
    },
    "getOverviewStatus": {
      description: "Get the resource overview status.",
      arguments: z.object({
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getOverviewStatus"],
          OPS["getOverviewStatus"],
          "getOverviewStatus",
          args,
          false,
        ),
    },
    "listInUseStorageAccounts": {
      description:
        "List the storage accounts which are in use by related reports",
      arguments: z.object({
        "subscriptionIds": z.array(z.string()).describe(
          "List of subscription ids to be query. If the list is null or empty, the API will query all the subscriptions of the user.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listInUseStorageAccounts"],
          OPS["listInUseStorageAccounts"],
          "listInUseStorageAccounts",
          args,
          false,
        ),
    },
    "onboard": {
      description:
        "Onboard given subscriptions to Microsoft.AppComplianceAutomation provider.",
      arguments: z.object({
        "subscriptionIds": z.array(z.string()).describe(
          "List of subscription ids to be onboarded",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["onboard"],
          OPS["onboard"],
          "onboard",
          args,
          false,
        ),
    },
    "triggerEvaluation": {
      description: "Trigger quick evaluation for the given subscriptions.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "List of resource ids to be evaluated",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerEvaluation"],
          OPS["triggerEvaluation"],
          "triggerEvaluation",
          args,
          false,
        ),
    },
  },
};
