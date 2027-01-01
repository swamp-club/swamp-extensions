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

// Auto-generated extension model for @swamp/azure/eventhub/namespace-eventhub
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/namespaces/eventhubs.
 *
 * Single item in List or Get Event Hub operation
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/eventhubs/{eventHubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/eventhubs/{eventHubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/eventhubs/{eventHubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/eventhubs",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "namespaces/eventhubs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/eventhubs/{eventHubName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "eventHubName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
    "fieldVersions": [
      [
        "properties.captureDescription",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.enabled",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.encoding",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.intervalInSeconds",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.sizeLimitInBytes",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.name",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.identity",
        "2024-01-01",
        null,
      ],
      [
        "properties.captureDescription.destination.identity.type",
        "2024-01-01",
        null,
      ],
      [
        "properties.captureDescription.destination.identity.userAssignedIdentity",
        "2024-01-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.storageAccountResourceId",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.blobContainer",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.archiveNameFormat",
        "2017-04-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.dataLakeSubscriptionId",
        "2021-11-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.dataLakeAccountName",
        "2021-11-01",
        null,
      ],
      [
        "properties.captureDescription.destination.properties.dataLakeFolderPath",
        "2021-11-01",
        null,
      ],
      [
        "properties.captureDescription.skipEmptyArchives",
        "2017-04-01",
        null,
      ],
      [
        "properties.retentionDescription",
        "2024-01-01",
        null,
      ],
      [
        "properties.retentionDescription.cleanupPolicy",
        "2024-01-01",
        null,
      ],
      [
        "properties.retentionDescription.retentionTimeInHours",
        "2024-01-01",
        null,
      ],
      [
        "properties.retentionDescription.minCompactionLagTimeInMinutes",
        "2026-01-01",
        null,
      ],
      [
        "properties.retentionDescription.tombstoneRetentionTimeInHours",
        "2024-01-01",
        null,
      ],
      [
        "properties.messageTimestampDescription",
        "2026-01-01",
        null,
      ],
      [
        "properties.messageTimestampDescription.timestampType",
        "2026-01-01",
        null,
      ],
      [
        "properties.userMetadata",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CaptureIdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "UserAssigned"]).describe(
    "Type of Azure Active Directory Managed Identity.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "ARM ID of Managed User Identity. This property is required is the type is UserAssignedIdentity. If type is SystemAssigned, then the System Assigned Identity Associated with the namespace will be used.",
  ).nullish(),
});

const DestinationPropertiesInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "Resource id of the storage account to be used to create the blobs",
  ).nullish(),
  "blobContainer": z.string().describe("Blob container Name").nullish(),
  "archiveNameFormat": z.string().describe(
    "Blob naming convention for archive, e.g. {Namespace}/{EventHub}/{PartitionId}/{Year}/{Month}/{Day}/{Hour}/{Minute}/{Second}. Here all the parameters (Namespace,EventHub .. etc) are mandatory irrespective of order",
  ).nullish(),
  "dataLakeSubscriptionId": z.string().describe(
    "Subscription Id of Azure Data Lake Store",
  ).nullish(),
  "dataLakeAccountName": z.string().describe(
    "The Azure Data Lake Store name for the captured events",
  ).nullish(),
  "dataLakeFolderPath": z.string().describe(
    "The destination folder path for the captured events",
  ).nullish(),
});

const DestinationInput = z.object({
  "name": z.string().describe("Name for capture destination").nullish(),
  "identity": CaptureIdentityInput.describe(
    "A value that indicates whether capture description is enabled.",
  ).nullish(),
  "properties": DestinationPropertiesInput.describe(
    "Properties describing the storage account, blob container and archive name format for capture destination",
  ).nullish(),
});

const CaptureDescriptionInput = z.object({
  "enabled": z.boolean().describe(
    "A value that indicates whether capture description is enabled.",
  ).nullish(),
  "encoding": z.enum(["Avro", "AvroDeflate"]).describe(
    "Enumerates the possible values for the encoding format of capture description. Note: 'AvroDeflate' will be deprecated in New API Version",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The time window allows you to set the frequency with which the capture to Azure Blobs will happen, value should between 60 to 900 seconds",
  ).nullish(),
  "sizeLimitInBytes": z.number().int().describe(
    "The size window defines the amount of data built up in your Event Hub before an capture operation, value should be between 10485760 to 524288000 bytes",
  ).nullish(),
  "destination": DestinationInput.describe(
    "Properties of Destination where capture will be stored. (Storage Account, Blob Names)",
  ).nullish(),
  "skipEmptyArchives": z.boolean().describe(
    "A value that indicates whether to Skip Empty Archives",
  ).nullish(),
});

const RetentionDescriptionInput = z.object({
  "cleanupPolicy": z.string().describe(
    "Enumerates the possible values for cleanup policy Known values: Delete, Compact, DeleteOrCompact.",
  ).nullish(),
  "retentionTimeInHours": z.number().int().describe(
    "Number of hours to retain the events for this Event Hub. This should be positive value upto namespace SKU max. -1 is a special case where retention time is infinite, but the size of an entity is restricted and its size depends on namespace SKU type.",
  ).nullish(),
  "minCompactionLagTimeInMinutes": z.number().int().describe(
    "The minimum time a message will remain ineligible for compaction in the log. This value is used when cleanupPolicy is Compact or DeleteOrCompact.",
  ).nullish(),
  "tombstoneRetentionTimeInHours": z.number().int().describe(
    "Number of hours to retain the tombstone markers of a compacted Event Hub. This value is used when cleanupPolicy is Compact or DeleteOrCompact. Consumer must complete reading the tombstone marker within this specified amount of time if consumer begins from starting offset to ensure they get a valid snapshot for the specific key described by the tombstone marker within the compacted Event Hub",
  ).nullish(),
});

const MessageTimestampDescriptionInput = z.object({
  "timestampType": z.string().describe(
    'Denotes the type of timestamp the message will hold.Two types of timestamp types - "AppendTime" and "CreateTime". AppendTime refers the time in which message got appended inside broker log. CreateTime refers to the time in which the message was generated on source side and producers can set this timestamp while sending the message. Default value is AppendTime. If you are using AMQP protocol, CreateTime equals AppendTime and its behavior remains the same. Known values: LogAppend, Create.',
  ).nullish(),
});

const EventhubPropertiesInput = z.object({
  "messageRetentionInDays": z.number().int().describe(
    "Number of days to retain the events for this Event Hub, value should be 1 to 7 days",
  ).nullish(),
  "partitionCount": z.number().int().describe(
    "Number of partitions created for the Event Hub, allowed values are from 1 to 32 partitions.",
  ).nullish(),
  "status": z.enum([
    "Active",
    "Disabled",
    "Restoring",
    "SendDisabled",
    "ReceiveDisabled",
    "Creating",
    "Deleting",
    "Renaming",
    "Unknown",
  ]).describe("Enumerates the possible values for the status of the Event Hub.")
    .nullish(),
  "captureDescription": CaptureDescriptionInput.describe(
    "Properties of capture description",
  ).nullish(),
  "retentionDescription": RetentionDescriptionInput.describe(
    "Event Hub retention settings",
  ).nullish(),
  "messageTimestampDescription": MessageTimestampDescriptionInput.describe(
    "Properties of MessageTimestamp Description",
  ).nullish(),
  "userMetadata": z.string().describe("Gets and Sets Metadata of User.")
    .nullish(),
});

const CaptureIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const DestinationPropertiesCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "blobContainer": z.string().nullish(),
  "archiveNameFormat": z.string().nullish(),
  "dataLakeSubscriptionId": z.string().nullish(),
  "dataLakeAccountName": z.string().nullish(),
  "dataLakeFolderPath": z.string().nullish(),
});

const DestinationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "identity": CaptureIdentityCreate.nullish(),
  "properties": DestinationPropertiesCreate.nullish(),
});

const CaptureDescriptionCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "encoding": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "sizeLimitInBytes": z.number().int().nullish(),
  "destination": DestinationCreate.nullish(),
  "skipEmptyArchives": z.boolean().nullish(),
});

const RetentionDescriptionCreate: z.ZodType = z.object({
  "cleanupPolicy": z.string().nullish(),
  "retentionTimeInHours": z.number().int().nullish(),
  "minCompactionLagTimeInMinutes": z.number().int().nullish(),
  "tombstoneRetentionTimeInHours": z.number().int().nullish(),
});

const MessageTimestampDescriptionCreate: z.ZodType = z.object({
  "timestampType": z.string().nullish(),
});

const EventhubPropertiesCreate: z.ZodType = z.object({
  "messageRetentionInDays": z.number().int().nullish(),
  "partitionCount": z.number().int().nullish(),
  "status": z.string().nullish(),
  "captureDescription": CaptureDescriptionCreate.nullish(),
  "retentionDescription": RetentionDescriptionCreate.nullish(),
  "messageTimestampDescription": MessageTimestampDescriptionCreate.nullish(),
  "userMetadata": z.string().nullish(),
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

const CaptureIdentity = z.looseObject({
  "type": z.string().describe(
    "Type of Azure Active Directory Managed Identity.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "ARM ID of Managed User Identity. This property is required is the type is UserAssignedIdentity. If type is SystemAssigned, then the System Assigned Identity Associated with the namespace will be used.",
  ).nullish(),
});

const DestinationProperties = z.looseObject({
  "storageAccountResourceId": z.string().describe(
    "Resource id of the storage account to be used to create the blobs",
  ).nullish(),
  "blobContainer": z.string().describe("Blob container Name").nullish(),
  "archiveNameFormat": z.string().describe(
    "Blob naming convention for archive, e.g. {Namespace}/{EventHub}/{PartitionId}/{Year}/{Month}/{Day}/{Hour}/{Minute}/{Second}. Here all the parameters (Namespace,EventHub .. etc) are mandatory irrespective of order",
  ).nullish(),
  "dataLakeSubscriptionId": z.string().describe(
    "Subscription Id of Azure Data Lake Store",
  ).nullish(),
  "dataLakeAccountName": z.string().describe(
    "The Azure Data Lake Store name for the captured events",
  ).nullish(),
  "dataLakeFolderPath": z.string().describe(
    "The destination folder path for the captured events",
  ).nullish(),
});

const Destination = z.looseObject({
  "name": z.string().describe("Name for capture destination").nullish(),
  "identity": CaptureIdentity.describe(
    "A value that indicates whether capture description is enabled.",
  ).nullish(),
  "properties": DestinationProperties.describe(
    "Properties describing the storage account, blob container and archive name format for capture destination",
  ).nullish(),
});

const CaptureDescription = z.looseObject({
  "enabled": z.boolean().describe(
    "A value that indicates whether capture description is enabled.",
  ).nullish(),
  "encoding": z.string().describe(
    "Enumerates the possible values for the encoding format of capture description. Note: 'AvroDeflate' will be deprecated in New API Version",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The time window allows you to set the frequency with which the capture to Azure Blobs will happen, value should between 60 to 900 seconds",
  ).nullish(),
  "sizeLimitInBytes": z.number().int().describe(
    "The size window defines the amount of data built up in your Event Hub before an capture operation, value should be between 10485760 to 524288000 bytes",
  ).nullish(),
  "destination": Destination.describe(
    "Properties of Destination where capture will be stored. (Storage Account, Blob Names)",
  ).nullish(),
  "skipEmptyArchives": z.boolean().describe(
    "A value that indicates whether to Skip Empty Archives",
  ).nullish(),
});

const RetentionDescription = z.looseObject({
  "cleanupPolicy": z.string().describe(
    "Enumerates the possible values for cleanup policy",
  ).nullish(),
  "retentionTimeInHours": z.number().int().describe(
    "Number of hours to retain the events for this Event Hub. This should be positive value upto namespace SKU max. -1 is a special case where retention time is infinite, but the size of an entity is restricted and its size depends on namespace SKU type.",
  ).nullish(),
  "minCompactionLagTimeInMinutes": z.number().int().describe(
    "The minimum time a message will remain ineligible for compaction in the log. This value is used when cleanupPolicy is Compact or DeleteOrCompact.",
  ).nullish(),
  "tombstoneRetentionTimeInHours": z.number().int().describe(
    "Number of hours to retain the tombstone markers of a compacted Event Hub. This value is used when cleanupPolicy is Compact or DeleteOrCompact. Consumer must complete reading the tombstone marker within this specified amount of time if consumer begins from starting offset to ensure they get a valid snapshot for the specific key described by the tombstone marker within the compacted Event Hub",
  ).nullish(),
});

const MessageTimestampDescription = z.looseObject({
  "timestampType": z.string().describe(
    'Denotes the type of timestamp the message will hold.Two types of timestamp types - "AppendTime" and "CreateTime". AppendTime refers the time in which message got appended inside broker log. CreateTime refers to the time in which the message was generated on source side and producers can set this timestamp while sending the message. Default value is AppendTime. If you are using AMQP protocol, CreateTime equals AppendTime and its behavior remains the same.',
  ).nullish(),
});

const EventhubProperties = z.looseObject({
  "partitionIds": z.array(z.string()).describe(
    "Current number of shards on the Event Hub.",
  ).nullish(),
  "createdAt": z.string().describe("Exact time the Event Hub was created.")
    .nullish(),
  "updatedAt": z.string().describe("The exact time the message was updated.")
    .nullish(),
  "messageRetentionInDays": z.number().int().describe(
    "Number of days to retain the events for this Event Hub, value should be 1 to 7 days",
  ).nullish(),
  "partitionCount": z.number().int().describe(
    "Number of partitions created for the Event Hub, allowed values are from 1 to 32 partitions.",
  ).nullish(),
  "status": z.string().describe(
    "Enumerates the possible values for the status of the Event Hub.",
  ).nullish(),
  "captureDescription": CaptureDescription.describe(
    "Properties of capture description",
  ).nullish(),
  "retentionDescription": RetentionDescription.describe(
    "Event Hub retention settings",
  ).nullish(),
  "messageTimestampDescription": MessageTimestampDescription.describe(
    "Properties of MessageTimestamp Description",
  ).nullish(),
  "identifier": z.string().describe(
    "Denotes the unique identifier for event hub and is generated by service while creating topic. This identifier can be used in kafka runtime apis wherever a UUID is required e.g Fetch & Delete Topic. This identifier is not supported in AMQP runtime operations yet.",
  ).nullish(),
  "userMetadata": z.string().describe("Gets and Sets Metadata of User.")
    .nullish(),
});

const Eventhub = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The Event Hub name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EventhubProperties.describe(
    "Properties supplied to the Create Or Update Event Hub operation.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EventhubPropertiesCreate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-eventhub (path parameter eventHubName).",
  ).optional(),
  "properties": EventhubPropertiesInput.describe(
    "Properties supplied to the Create Or Update Event Hub operation.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventHub/namespaces/eventhubs. Registered at `@swamp/azure/eventhub/namespace-eventhub`. */
export const model = {
  type: "@swamp/azure/eventhub/namespace-eventhub",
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
        "Microsoft.EventHub/namespaces/eventhubs as last read from Azure",
      schema: Eventhub,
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
      description: "A namespace-eventhub found by list, named from its ARM ID",
      schema: Eventhub,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-eventhub, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets an Event Hubs description for the specified Event Hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-eventhub is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an Event Hub from the specified Namespace and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-eventhub resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "Skip is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skip parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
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
