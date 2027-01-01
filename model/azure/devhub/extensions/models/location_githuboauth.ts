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

// Auto-generated extension model for @swamp/azure/devhub/location-githuboauth
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevHub/locations/githuboauth.
 *
 * Singleton response of GitHubOAuth containing
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth/default",
    "lro": false,
    "query": [
      {
        "arg": "code",
        "wire": "code",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "list:listGitHubOAuth": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "gitHubOAuth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth/default/getGitHubOAuthInfo",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "redirectUrl",
        "wire": "redirectUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/githuboauth",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const GitHubOAuthProperties = z.looseObject({
  "username": z.string().describe("user making request").nullish(),
});

const GitHubOAuthResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GitHubOAuthProperties.describe("Properties of a workflow.")
    .nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
});

/** Swamp extension model for Microsoft.DevHub/locations/githuboauth. Registered at `@swamp/azure/devhub/location-githuboauth`. */
export const model = {
  type: "@swamp/azure/devhub/location-githuboauth",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
    state: {
      description:
        "Microsoft.DevHub/locations/githuboauth as last read from Azure",
      schema: GitHubOAuthResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A location-githuboauth found by list, named from its ARM ID",
      schema: GitHubOAuthResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Callback URL to hit once authenticated with GitHub App to have the service store the OAuth token.",
      arguments: z.object({
        "code": z.string().describe(
          "The code response from authenticating the GitHub App.",
        ),
        "state": z.string().describe(
          "The state response from authenticating the GitHub App.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-githuboauth is gone.",
      arguments: z.object({
        "code": z.string().describe(
          "The code response from authenticating the GitHub App.",
        ),
        "state": z.string().describe(
          "The state response from authenticating the GitHub App.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-githuboauth resources; each is stored as an item named from its ARM ID. Operations: listGitHubOAuth.",
      arguments: z.object({
        listOperation: z.enum(["listGitHubOAuth"]).default("listGitHubOAuth")
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
    "gitHubOAuth": {
      description:
        "Gets GitHubOAuth info used to authenticate users with the Developer Hub GitHub App.",
      arguments: z.object({
        "redirectUrl": z.string().describe(
          "The URL the client will redirect to on successful authentication. If empty, no redirect will occur.",
        ).nullish(),
        "code": z.string().describe(
          "The code response from authenticating the GitHub App.",
        ),
        "state": z.string().describe(
          "The state response from authenticating the GitHub App.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gitHubOAuth"],
          "gitHubOAuth",
          args,
          true,
        ),
    },
  },
};
