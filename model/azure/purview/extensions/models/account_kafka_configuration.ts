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

// Auto-generated extension model for @swamp/azure/purview/account-kafka-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Purview/accounts/kafkaConfigurations.
 *
 * The configuration of the event streaming service resource attached to the Purview account for kafka notifications.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/kafkaConfigurations/{kafkaConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/kafkaConfigurations/{kafkaConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/kafkaConfigurations/{kafkaConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/kafkaConfigurations",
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
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Purview",
    "resourceType": "accounts/kafkaConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/kafkaConfigurations/{kafkaConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "kafkaConfigurationName": "name",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CredentialsInput = z.object({
  "identityId": z.string().describe("Identity identifier for UserAssign type.")
    .nullish(),
  "type": z.string().describe(
    "Identity Type. Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
});

const KafkaConfigurationPropertiesInput = z.object({
  "consumerGroup": z.string().describe("Consumer group for hook event hub.")
    .nullish(),
  "credentials": CredentialsInput.describe(
    "Credentials to access the event streaming service attached to the purview account.",
  ).nullish(),
  "eventHubPartitionId": z.string().describe(
    "Optional partition Id for notification event hub. If not set, all partitions will be leveraged.",
  ).nullish(),
  "eventHubResourceId": z.string().nullish(),
  "eventHubType": z.string().describe(
    "The event hub type. Known values: Notification, Hook.",
  ).nullish(),
  "eventStreamingState": z.string().describe(
    "The state of the event streaming service Known values: Disabled, Enabled.",
  ).nullish(),
  "eventStreamingType": z.string().describe(
    "The event streaming service type Known values: None, Managed, Azure.",
  ).nullish(),
});

const CredentialsCreate: z.ZodType = z.object({
  "identityId": z.string().nullish(),
  "type": z.string().nullish(),
});

const KafkaConfigurationPropertiesCreate: z.ZodType = z.object({
  "consumerGroup": z.string().nullish(),
  "credentials": CredentialsCreate.nullish(),
  "eventHubPartitionId": z.string().nullish(),
  "eventHubResourceId": z.string().nullish(),
  "eventHubType": z.string().nullish(),
  "eventStreamingState": z.string().nullish(),
  "eventStreamingType": z.string().nullish(),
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

const Credentials = z.looseObject({
  "identityId": z.string().describe("Identity identifier for UserAssign type.")
    .nullish(),
  "type": z.string().describe("Identity Type.").nullish(),
});

const KafkaConfigurationProperties = z.looseObject({
  "consumerGroup": z.string().describe("Consumer group for hook event hub.")
    .nullish(),
  "credentials": Credentials.describe(
    "Credentials to access the event streaming service attached to the purview account.",
  ).nullish(),
  "eventHubPartitionId": z.string().describe(
    "Optional partition Id for notification event hub. If not set, all partitions will be leveraged.",
  ).nullish(),
  "eventHubResourceId": z.string().nullish(),
  "eventHubType": z.string().describe("The event hub type.").nullish(),
  "eventStreamingState": z.string().describe(
    "The state of the event streaming service",
  ).nullish(),
  "eventStreamingType": z.string().describe("The event streaming service type")
    .nullish(),
});

const KafkaConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of kafka configuration.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": KafkaConfigurationProperties.describe(
    "The kafka configuration properties of the event streaming service attached to the Purview account for kafka notifications.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": KafkaConfigurationPropertiesCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-kafka-configuration (path parameter kafkaConfigurationName).",
  ).optional(),
  "properties": KafkaConfigurationPropertiesInput.describe(
    "The kafka configuration properties of the event streaming service attached to the Purview account for kafka notifications.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Purview/accounts/kafkaConfigurations. Registered at `@swamp/azure/purview/account-kafka-configuration`. */
export const model = {
  type: "@swamp/azure/purview/account-kafka-configuration",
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
        "Microsoft.Purview/accounts/kafkaConfigurations as last read from Azure",
      schema: KafkaConfiguration,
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
        "A account-kafka-configuration found by list, named from its ARM ID",
      schema: KafkaConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-kafka-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the kafka configuration for the account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-kafka-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a KafkaConfiguration resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-kafka-configuration resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("The skip token.").optional(),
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
