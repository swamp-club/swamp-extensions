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

// Auto-generated extension model for @swamp/azure/hybridcompute/location-private-link-scope
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/locations/privateLinkScopes.
 *
 * Returns a Azure Arc PrivateLinkScope's validation details.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "locations/privateLinkScopes",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "privateLinkScopeId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionDetail = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "privateIpAddress": z.string().describe(
    "The private endpoint connection private ip address",
  ).nullish(),
  "linkIdentifier": z.string().describe(
    "The private endpoint connection link identifier",
  ).nullish(),
  "groupId": z.string().describe("The private endpoint connection group id")
    .nullish(),
  "memberName": z.string().describe(
    "The private endpoint connection member name",
  ).nullish(),
});

const PrivateLinkScopeValidationDetails = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Indicates whether machines associated with the private link scope can also use public Azure Arc service endpoints.",
  ).nullish(),
  "connectionDetails": z.array(ConnectionDetail).describe(
    "List of Private Endpoint Connection details.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-private-link-scope (path parameter privateLinkScopeId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HybridCompute/locations/privateLinkScopes. Registered at `@swamp/azure/hybridcompute/location-private-link-scope`. */
export const model = {
  type: "@swamp/azure/hybridcompute/location-private-link-scope",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.HybridCompute/locations/privateLinkScopes as last read from Azure",
      schema: PrivateLinkScopeValidationDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns a Azure Arc PrivateLinkScope's validation details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-private-link-scope is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
