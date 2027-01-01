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

// Auto-generated extension model for @swamp/azure/education/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Education operations with no resource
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
  "labsListAll": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.Education/labs",
    "lro": false,
    "query": [
      {
        "arg": "includeBudget",
        "wire": "includeBudget",
      },
      {
        "arg": "includeDeleted",
        "wire": "includeDeleted",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
    },
  },
  "listAll": {
    "verb": "GET",
    "path": "/providers/Microsoft.Education/grants",
    "lro": false,
    "query": [
      {
        "arg": "includeAllocatedBudget",
        "wire": "includeAllocatedBudget",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "redeemInvitationCode": {
    "verb": "POST",
    "path": "/providers/Microsoft.Education/redeemInvitationCode",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "redeemCode",
        "wire": "redeemCode",
      },
      {
        "arg": "firstName",
        "wire": "firstName",
      },
      {
        "arg": "lastName",
        "wire": "lastName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "labsListAll": {
    "provider": "Microsoft.Education",
    "resourceType": "labs",
    "instancePath": "/providers/Microsoft.Education/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listAll": {
    "provider": "Microsoft.Education",
    "resourceType": "grants",
    "instancePath": "/providers/Microsoft.Education/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "redeemInvitationCode": {
    "provider": "Microsoft.Education",
    "resourceType": "redeemInvitationCode",
    "instancePath": "/providers/Microsoft.Education/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-12-01-preview",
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

/** Swamp extension model for Microsoft.Education operations. Registered at `@swamp/azure/education/provider`. */
export const model = {
  type: "@swamp/azure/education/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: labsListAll",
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
    "labsListAll": {
      description:
        "Get a list of labs associated with the provided billing account name and billing profile name.",
      arguments: z.object({
        "billingAccountName": z.string().describe(
          "Path parameter billingAccountName.",
        ),
        "billingProfileName": z.string().describe(
          "Path parameter billingProfileName.",
        ),
        "includeBudget": z.boolean().describe(
          "May be used to include budget information.",
        ).optional(),
        "includeDeleted": z.boolean().describe(
          "May be used to show deleted items.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["labsListAll"],
          OPS["labsListAll"],
          "labsListAll",
          args,
          false,
        ),
    },
    "listAll": {
      description: "Get a list of grants that Microsoft has provided.",
      arguments: z.object({
        "includeAllocatedBudget": z.boolean().describe(
          "May be used to include information about budget that has been allocated.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAll"],
          OPS["listAll"],
          "listAll",
          args,
          false,
        ),
    },
    "redeemInvitationCode": {
      description: "Redeem invite code to join a redeemable lab",
      arguments: z.object({
        "redeemCode": z.string().describe("redeem code").nullish(),
        "firstName": z.string().describe("first name of requester").nullish(),
        "lastName": z.string().describe("last name of requester").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["redeemInvitationCode"],
          OPS["redeemInvitationCode"],
          "redeemInvitationCode",
          args,
          false,
        ),
    },
  },
};
