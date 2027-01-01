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

// Auto-generated extension model for @swamp/azure/datashare/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare operations with no resource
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
  "listInvitations": {
    "verb": "GET",
    "path": "/providers/Microsoft.DataShare/listInvitations",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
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
  "activateEmail": {
    "verb": "POST",
    "path": "/providers/Microsoft.DataShare/locations/{location}/activateEmail",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "activationCode",
        "wire": "activationCode",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-09-01",
      "2019-11-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "registerEmail": {
    "verb": "POST",
    "path": "/providers/Microsoft.DataShare/locations/{location}/registerEmail",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-09-01",
      "2019-11-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "rejectInvitation": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.DataShare/locations/{location}/rejectInvitation",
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
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listInvitations": {
    "provider": "Microsoft.DataShare",
    "resourceType": "listInvitations",
    "instancePath": "/providers/Microsoft.DataShare/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "activateEmail": {
    "provider": "Microsoft.DataShare",
    "resourceType": "locations/activateEmail",
    "instancePath": "/providers/Microsoft.DataShare/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-08-01",
      "2020-09-01",
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  "registerEmail": {
    "provider": "Microsoft.DataShare",
    "resourceType": "locations/registerEmail",
    "instancePath": "/providers/Microsoft.DataShare/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-08-01",
      "2020-09-01",
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  "rejectInvitation": {
    "provider": "Microsoft.DataShare",
    "resourceType": "locations/rejectInvitation",
    "instancePath": "/providers/Microsoft.DataShare/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ConsumerInvitationPropertiesInput = z.object({
  "invitationId": z.string().describe("Unique id of the invitation."),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataShare operations. Registered at `@swamp/azure/datashare/provider`. */
export const model = {
  type: "@swamp/azure/datashare/provider",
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
    "listInvitations": {
      description: "Lists invitations",
      arguments: z.object({
        "$skipToken": z.string().describe("The continuation token").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listInvitations"],
          OPS["listInvitations"],
          "listInvitations",
          args,
          false,
        ),
    },
    "activateEmail": {
      description: "Activate the email registration for the current tenant",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "activationCode": z.string().describe(
          "Activation code for the registration",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["activateEmail"],
          OPS["activateEmail"],
          "activateEmail",
          args,
          false,
        ),
    },
    "registerEmail": {
      description: "Register an email for the current tenant",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["registerEmail"],
          OPS["registerEmail"],
          "registerEmail",
          args,
          false,
        ),
    },
    "rejectInvitation": {
      description: "Reject an invitation",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "properties": ConsumerInvitationPropertiesInput.describe(
          "Properties on the account",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["rejectInvitation"],
          OPS["rejectInvitation"],
          "rejectInvitation",
          args,
          false,
        ),
    },
  },
};
