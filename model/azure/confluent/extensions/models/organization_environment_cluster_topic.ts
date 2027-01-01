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

// Auto-generated extension model for @swamp/azure/confluent/organization-environment-cluster-topic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/environments/clusters/topics.
 *
 * Details of topic record
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/topics/{topicName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/topics/{topicName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/topics/{topicName}",
    "lro": true,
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/topics",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/environments/clusters/topics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/topics/{topicName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "environmentId": "environmentId",
      "clusterId": "clusterId",
      "topicName": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TopicMetadataEntityInput = z.object({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
});

const TopicsRelatedLinkInput = z.object({
  "related": z.string().describe("Relationship of the topic").nullish(),
});

const TopicsInputConfigInput = z.object({
  "name": z.string().describe("Name of the topic input config").nullish(),
  "value": z.string().describe("Value of the topic input config").nullish(),
});

const TopicPropertiesInput = z.object({
  "kind": z.string().describe("Type of topic").nullish(),
  "topicId": z.string().describe("Topic Id returned by Confluent").nullish(),
  "metadata": TopicMetadataEntityInput.describe("Metadata of the record")
    .nullish(),
  "partitions": TopicsRelatedLinkInput.describe(
    "Partition Specification of the topic",
  ).nullish(),
  "configs": TopicsRelatedLinkInput.describe(
    "Config Specification of the topic",
  ).nullish(),
  "inputConfigs": z.array(TopicsInputConfigInput).describe(
    "Input Config Specification of the topic",
  ).nullish(),
  "partitionsReassignments": TopicsRelatedLinkInput.describe(
    "Partition Reassignment Specification of the topic",
  ).nullish(),
  "partitionsCount": z.string().describe("Partition count of the topic")
    .nullish(),
  "replicationFactor": z.string().describe("Replication factor of the topic")
    .nullish(),
});

const TopicMetadataEntityCreate: z.ZodType = z.object({
  "self": z.string().nullish(),
  "resourceName": z.string().nullish(),
});

const TopicsRelatedLinkCreate: z.ZodType = z.object({
  "related": z.string().nullish(),
});

const TopicsInputConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const TopicPropertiesCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "topicId": z.string().nullish(),
  "metadata": TopicMetadataEntityCreate.nullish(),
  "partitions": TopicsRelatedLinkCreate.nullish(),
  "configs": TopicsRelatedLinkCreate.nullish(),
  "inputConfigs": z.array(TopicsInputConfigCreate).nullish(),
  "partitionsReassignments": TopicsRelatedLinkCreate.nullish(),
  "partitionsCount": z.string().nullish(),
  "replicationFactor": z.string().nullish(),
});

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

const TopicMetadataEntity = z.looseObject({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
});

const TopicsRelatedLink = z.looseObject({
  "related": z.string().describe("Relationship of the topic").nullish(),
});

const TopicsInputConfig = z.looseObject({
  "name": z.string().describe("Name of the topic input config").nullish(),
  "value": z.string().describe("Value of the topic input config").nullish(),
});

const TopicProperties = z.looseObject({
  "kind": z.string().describe("Type of topic").nullish(),
  "topicId": z.string().describe("Topic Id returned by Confluent").nullish(),
  "metadata": TopicMetadataEntity.describe("Metadata of the record").nullish(),
  "partitions": TopicsRelatedLink.describe(
    "Partition Specification of the topic",
  ).nullish(),
  "configs": TopicsRelatedLink.describe("Config Specification of the topic")
    .nullish(),
  "inputConfigs": z.array(TopicsInputConfig).describe(
    "Input Config Specification of the topic",
  ).nullish(),
  "partitionsReassignments": TopicsRelatedLink.describe(
    "Partition Reassignment Specification of the topic",
  ).nullish(),
  "partitionsCount": z.string().describe("Partition count of the topic")
    .nullish(),
  "replicationFactor": z.string().describe("Replication factor of the topic")
    .nullish(),
});

const TopicRecord = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Confluent kafka or schema registry topic name")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TopicProperties.describe("Topic Properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TopicPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "clusterId": z.string().describe("Path parameter clusterId.").optional(),
  "name": z.string().describe(
    "Name of the organization-environment-cluster-topic (path parameter topicName).",
  ).optional(),
  "properties": TopicPropertiesInput.describe("Topic Properties").nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/environments/clusters/topics. Registered at `@swamp/azure/confluent/organization-environment-cluster-topic`. */
export const model = {
  type: "@swamp/azure/confluent/organization-environment-cluster-topic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.Confluent/organizations/environments/clusters/topics as last read from Azure",
      schema: TopicRecord,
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
        "A organization-environment-cluster-topic found by list, named from its ARM ID",
      schema: TopicRecord,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-environment-cluster-topic, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get confluent topic by Name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-environment-cluster-topic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete confluent topic by name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-environment-cluster-topic resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
