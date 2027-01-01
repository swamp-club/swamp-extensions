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

// Auto-generated extension model for @swamp/azure/aadiam/private-link-for-azure-ad-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.aadiam/privateLinkForAzureAd/privateLinkResources.
 *
 * Gets the private link resources that need to be created for a policy of AzureAD.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.aadiam/privateLinkForAzureAd/{policyName}/privateLinkResources/{groupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
  "list:listByPrivateLinkPolicy": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.aadiam/privateLinkForAzureAd/{policyName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.aadiam",
    "resourceType": "privateLinkForAzureAd/privateLinkResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.aadiam/privateLinkForAzureAd/{policyName}/privateLinkResources/{groupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "policyName": "policyName",
      "groupName": "name",
    },
    "knownApiVersions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateLinkResourceProperties = z.looseObject({
  "groupId": z.string().describe("The private link resource group id.")
    .nullish(),
  "requiredMembers": z.array(z.string()).describe(
    "The private link resource required member names.",
  ).nullish(),
});

const PrivateLinkResource = z.looseObject({
  "id": z.string().describe(
    "The unique resource identifier of the Azure AD PrivateLink Policy.",
  ).nullish(),
  "name": z.string().describe("The name of the Azure AD PrivateLink Policy.")
    .nullish(),
  "type": z.string().describe("The type of Azure resource.").nullish(),
  "properties": PrivateLinkResourceProperties.describe("Resource properties.")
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "policyName": z.string().describe("Path parameter policyName.").optional(),
  "name": z.string().describe(
    "Name of the private-link-for-azure-ad-resource (path parameter groupName).",
  ).optional(),
});

/** Swamp extension model for microsoft.aadiam/privateLinkForAzureAd/privateLinkResources. Registered at `@swamp/azure/aadiam/private-link-for-azure-ad-resource`. */
export const model = {
  type: "@swamp/azure/aadiam/private-link-for-azure-ad-resource",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, policyName, name",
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
        "microsoft.aadiam/privateLinkForAzureAd/privateLinkResources as last read from Azure",
      schema: PrivateLinkResource,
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
        "A private-link-for-azure-ad-resource found by list, named from its ARM ID",
      schema: PrivateLinkResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the private link resources that need to be created for a policy of AzureAD.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-for-azure-ad-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List private-link-for-azure-ad-resource resources; each is stored as an item named from its ARM ID. Operations: listByPrivateLinkPolicy.",
      arguments: z.object({
        listOperation: z.enum(["listByPrivateLinkPolicy"]).default(
          "listByPrivateLinkPolicy",
        )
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
  },
};
