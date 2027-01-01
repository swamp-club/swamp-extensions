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

// Auto-generated extension model for @swamp/azure/confluent/organization-environment-schema-registry-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/environments/schemaRegistryClusters.
 *
 * Get schema registry cluster by Id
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/schemaRegistryClusters/{clusterId}",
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
  "list:listSchemaRegistryClusters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/schemaRegistryClusters",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "pageToken",
        "wire": "pageToken",
      },
    ],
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/environments/schemaRegistryClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/schemaRegistryClusters/{clusterId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "environmentId": "environmentId",
      "clusterId": "name",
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

const SchemaRegistryClusterEnvironmentRegionEntity = z.looseObject({
  "id": z.string().describe("ID of the referred resource").nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
});

const SchemaRegistryClusterSpecEntity = z.looseObject({
  "name": z.string().describe("Name of the schema registry cluster").nullish(),
  "httpEndpoint": z.string().describe("Http endpoint of the cluster").nullish(),
  "package": z.string().describe(
    "Type of the cluster package Advanced, essentials",
  ).nullish(),
  "region": SchemaRegistryClusterEnvironmentRegionEntity.describe(
    "Region details of the schema registry cluster",
  ).nullish(),
  "environment": SchemaRegistryClusterEnvironmentRegionEntity.describe(
    "Environment details of the schema registry cluster",
  ).nullish(),
  "cloud": z.string().describe("The cloud service provider").nullish(),
});

const SchemaRegistryClusterStatusEntity = z.looseObject({
  "phase": z.string().describe("The lifecycle phase of the cluster").nullish(),
});

const SchemaRegistryClusterProperties = z.looseObject({
  "metadata": SCMetadataEntity.describe("Metadata of the record").nullish(),
  "spec": SchemaRegistryClusterSpecEntity.describe(
    "Specification of the schema registry cluster",
  ).nullish(),
  "status": SchemaRegistryClusterStatusEntity.describe(
    "Specification of the cluster status",
  ).nullish(),
});

const SchemaRegistryClusterRecord = z.looseObject({
  "kind": z.string().describe("Kind of the cluster").nullish(),
  "id": z.string().describe("Id of the cluster").nullish(),
  "properties": SchemaRegistryClusterProperties.describe(
    "Schema Registry Cluster Properties",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "environmentId": z.string().describe("Path parameter environmentId.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-environment-schema-registry-cluster (path parameter clusterId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/environments/schemaRegistryClusters. Registered at `@swamp/azure/confluent/organization-environment-schema-registry-cluster`. */
export const model = {
  type:
    "@swamp/azure/confluent/organization-environment-schema-registry-cluster",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, organizationName, environmentId, name",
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
        "Microsoft.Confluent/organizations/environments/schemaRegistryClusters as last read from Azure",
      schema: SchemaRegistryClusterRecord,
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
        "A organization-environment-schema-registry-cluster found by list, named from its ARM ID",
      schema: SchemaRegistryClusterRecord,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get schema registry cluster by Id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-environment-schema-registry-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List organization-environment-schema-registry-cluster resources; each is stored as an item named from its ARM ID. Operations: listSchemaRegistryClusters.",
      arguments: z.object({
        listOperation: z.enum(["listSchemaRegistryClusters"]).default(
          "listSchemaRegistryClusters",
        )
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Pagination size").optional(),
        "pageToken": z.string().describe(
          "An opaque pagination token to fetch the next set of records",
        ).optional(),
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
