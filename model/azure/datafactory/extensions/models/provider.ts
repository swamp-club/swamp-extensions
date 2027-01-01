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

// Auto-generated extension model for @swamp/azure/datafactory/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory operations with no resource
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
  "configureFactoryRepo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataFactory/locations/{locationId}/configureFactoryRepo",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "factoryResourceId",
        "wire": "factoryResourceId",
      },
      {
        "arg": "repoConfiguration",
        "wire": "repoConfiguration",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "locationId": "locationId",
    },
  },
  "getFeatureValue": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataFactory/locations/{locationId}/getFeatureValue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureName",
        "wire": "featureName",
      },
      {
        "arg": "featureType",
        "wire": "featureType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "locationId": "locationId",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "configureFactoryRepo": {
    "provider": "Microsoft.DataFactory",
    "resourceType": "locations/configureFactoryRepo",
    "instancePath": "/providers/Microsoft.DataFactory/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "getFeatureValue": {
    "provider": "Microsoft.DataFactory",
    "resourceType": "locations/getFeatureValue",
    "instancePath": "/providers/Microsoft.DataFactory/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
};

const FactoryRepoConfigurationInput = z.looseObject({
  "type": z.string().describe("Type of repo configuration."),
  "accountName": z.string().describe("Account name."),
  "repositoryName": z.string().describe("Repository name."),
  "collaborationBranch": z.string().describe("Collaboration branch."),
  "rootFolder": z.string().describe("Root folder."),
  "lastCommitId": z.string().describe("Last commit id.").nullish(),
  "disablePublish": z.boolean().describe(
    "Disable manual publish operation in ADF studio to favor automated publish.",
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

/** Swamp extension model for Microsoft.DataFactory operations. Registered at `@swamp/azure/datafactory/provider`. */
export const model = {
  type: "@swamp/azure/datafactory/provider",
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
    "configureFactoryRepo": {
      description: "Updates a factory's repo information.",
      arguments: z.object({
        "locationId": z.string().describe("Path parameter locationId."),
        "factoryResourceId": z.string().describe("The factory resource id.")
          .nullish(),
        "repoConfiguration": FactoryRepoConfigurationInput.describe(
          "Git repo information of the factory.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configureFactoryRepo"],
          OPS["configureFactoryRepo"],
          "configureFactoryRepo",
          args,
          false,
        ),
    },
    "getFeatureValue": {
      description: "Get exposure control feature for specific location.",
      arguments: z.object({
        "locationId": z.string().describe("Path parameter locationId."),
        "featureName": z.string().describe("The feature name.").nullish(),
        "featureType": z.string().describe("The feature type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getFeatureValue"],
          OPS["getFeatureValue"],
          "getFeatureValue",
          args,
          false,
        ),
    },
  },
};
