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

// Auto-generated extension model for @swamp/azure/confluent/organization-api-key
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/apiKeys.
 *
 * Get API key details of a kafka or schema registry cluster
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/apiKeys/{apiKeyId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/apiKeys/{apiKeyId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/apiKeys",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/apiKeys/{apiKeyId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "apiKeyId": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SCMetadataEntity = z.looseObject({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
  "createdTimestamp": z.string().describe("Created Date Time").nullish(),
  "updatedTimestamp": z.string().describe("Updated Date time").nullish(),
  "deletedTimestamp": z.string().describe("Deleted Date time").nullish(),
});

const APIKeyResourceEntity = z.looseObject({
  "id": z.string().describe("Id of the resource").nullish(),
  "environment": z.string().describe("The environment of the api key")
    .nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the api key resource object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
  "kind": z.string().describe(
    "Type of the owner which can be service or user account",
  ).nullish(),
});

const APIKeyOwnerEntity = z.looseObject({
  "id": z.string().describe("API Key owner id").nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
  "kind": z.string().describe("Type of the owner service or user account")
    .nullish(),
});

const APIKeySpecEntity = z.looseObject({
  "description": z.string().describe("The description of the API Key")
    .nullish(),
  "name": z.string().describe("The name of the API Key").nullish(),
  "secret": z.string().meta({ sensitive: true }).describe("API Key Secret")
    .nullish(),
  "resource": APIKeyResourceEntity.describe("Specification of the cluster")
    .nullish(),
  "owner": APIKeyOwnerEntity.describe("Specification of the cluster").nullish(),
});

const APIKeyProperties = z.looseObject({
  "metadata": SCMetadataEntity.describe("Metadata of the record").nullish(),
  "spec": APIKeySpecEntity.describe("Specification of the API Key").nullish(),
});

const APIKeyRecord = z.looseObject({
  "kind": z.string().describe("Type of api key").nullish(),
  "id": z.string().describe("Id of the api key").nullish(),
  "properties": APIKeyProperties.describe("API Key Properties").nullish(),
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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-api-key (path parameter apiKeyId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/apiKeys. Registered at `@swamp/azure/confluent/organization-api-key`. */
export const model = {
  type: "@swamp/azure/confluent/organization-api-key",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, organizationName, name",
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
        "Microsoft.Confluent/organizations/apiKeys as last read from Azure",
      schema: APIKeyRecord,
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
      description: "Get API key details of a kafka or schema registry cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-api-key is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes API key of a kafka or schema registry cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
