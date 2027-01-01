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

// Auto-generated extension model for @swamp/azure/subscriptions-admin/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscriptions.Admin operations with no resource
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
  "checkIdentityHealth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/checkIdentityHealth",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "moveSubscriptions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/moveSubscriptions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetDelegatedProviderOffer",
        "wire": "targetDelegatedProviderOffer",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01",
    ],
  },
  "restoreData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/restoreData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "updateEncryption": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/updateEncryption",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01",
    ],
  },
  "validateMoveSubscriptions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/validateMoveSubscriptions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetDelegatedProviderOffer",
        "wire": "targetDelegatedProviderOffer",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkIdentityHealth": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "checkIdentityHealth",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "moveSubscriptions": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "moveSubscriptions",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "restoreData": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "restoreData",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "updateEncryption": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "updateEncryption",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "validateMoveSubscriptions": {
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "validateMoveSubscriptions",
    "instancePath": "/providers/Microsoft.Subscriptions.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-11-01",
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

/** Swamp extension model for Microsoft.Subscriptions.Admin operations. Registered at `@swamp/azure/subscriptions-admin/provider`. */
export const model = {
  type: "@swamp/azure/subscriptions-admin/provider",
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
    "checkIdentityHealth": {
      description: "Checks the identity health",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkIdentityHealth"],
          OPS["checkIdentityHealth"],
          "checkIdentityHealth",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Get the list of subscriptions.",
      arguments: z.object({
        "name": z.string().describe("The resource name to verify.").nullish(),
        "resourceType": z.string().describe("The resource type to verify.")
          .nullish(),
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
    "moveSubscriptions": {
      description: "Move subscriptions between delegated provider offers.",
      arguments: z.object({
        "targetDelegatedProviderOffer": z.string().describe(
          "The delegated provider offer identifier (from the Admin context) that the subscriptions to be moved to.",
        ).nullish(),
        "resources": z.array(z.string()).describe(
          "A collection of subscriptions to move to the target delegated provider offer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["moveSubscriptions"],
          OPS["moveSubscriptions"],
          "moveSubscriptions",
          args,
          false,
        ),
    },
    "restoreData": {
      description: "Restores the data",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["restoreData"],
          OPS["restoreData"],
          "restoreData",
          args,
          false,
        ),
    },
    "updateEncryption": {
      description: "Update the encryption settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["updateEncryption"],
          OPS["updateEncryption"],
          "updateEncryption",
          args,
          false,
        ),
    },
    "validateMoveSubscriptions": {
      description:
        "Validate that user subscriptions can be moved between delegated provider offers.",
      arguments: z.object({
        "targetDelegatedProviderOffer": z.string().describe(
          "The delegated provider offer identifier (from the Admin context) that the subscriptions to be moved to.",
        ).nullish(),
        "resources": z.array(z.string()).describe(
          "A collection of subscriptions to move to the target delegated provider offer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateMoveSubscriptions"],
          OPS["validateMoveSubscriptions"],
          "validateMoveSubscriptions",
          args,
          false,
        ),
    },
  },
};
