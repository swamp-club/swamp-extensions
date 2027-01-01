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

// Auto-generated extension model for @swamp/azure/eventgrid/partner-namespace-event-channel
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/partnerNamespaces/eventChannels.
 *
 * Get properties of an event channel.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/eventChannels/{eventChannelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/eventChannels/{eventChannelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/eventChannels/{eventChannelName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listByPartnerNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/eventChannels",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "partnerNamespaces/eventChannels",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/eventChannels/{eventChannelName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "partnerNamespaceName": "partnerNamespaceName",
      "eventChannelName": "name",
    },
    "knownApiVersions": [
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.filter.enableAdvancedFilteringOnArrays",
        "2020-10-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EventChannelSourceInput = z.object({
  "source": z.string().describe(
    "The identifier of the resource that's the source of the events.\r\nThis represents a unique resource in the partner's resource model.",
  ).nullish(),
});

const EventChannelDestinationInput = z.object({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the customer creating the event channel. The partner topic\r\nassociated with the event channel will be created under this Azure subscription.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Azure Resource Group of the customer creating the event channel. The partner topic\r\nassociated with the event channel will be created under this resource group.",
  ).nullish(),
  "partnerTopicName": z.string().describe(
    "Name of the partner topic associated with the event channel.",
  ).nullish(),
});

const AdvancedFilterInput = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others. Known values: NumberIn, NumberNotIn, NumberLessThan, NumberGreaterThan, NumberLessThanOrEquals, NumberGreaterThanOrEquals, BoolEquals, StringIn, StringNotIn, StringBeginsWith, StringEndsWith, StringContains, NumberInRange, NumberNotInRange, StringNotBeginsWith, StringNotEndsWith, StringNotContains, IsNullOrUndefined, IsNotNull.",
  ),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const EventChannelFilterInput = z.object({
  "enableAdvancedFilteringOnArrays": z.boolean().describe(
    "Allows advanced filters to be evaluated against an array of values instead of expecting a singular value. The default value is either false or null.",
  ).nullish(),
  "advancedFilters": z.array(AdvancedFilterInput).describe(
    "An array of advanced filters that are used for filtering event channels.",
  ).nullish(),
});

const EventChannelPropertiesInput = z.object({
  "source": EventChannelSourceInput.describe(
    "Source of the event channel. This represents a unique resource in the partner's resource model.",
  ).nullish(),
  "destination": EventChannelDestinationInput.describe(
    "Represents the destination of an event channel.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the event channel. If this timer expires while the corresponding partner topic is never activated,\r\nthe event channel and corresponding partner topic are deleted.",
  ).nullish(),
  "filter": EventChannelFilterInput.describe(
    "Information about the filter for the event channel.",
  ).nullish(),
  "partnerTopicFriendlyDescription": z.string().describe(
    "Friendly description about the topic. This can be set by the publisher/partner to show custom description for the customer partner topic.\r\nThis will be helpful to remove any ambiguity of the origin of creation of the partner topic for the customer.",
  ).nullish(),
});

const EventChannelSourceCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
});

const EventChannelDestinationCreate: z.ZodType = z.object({
  "azureSubscriptionId": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "partnerTopicName": z.string().nullish(),
});

const NumberInAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberNotInAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberLessThanAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberLessThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberGreaterThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberLessThanOrEqualsAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberLessThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanOrEqualsAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberGreaterThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const BoolEqualsAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("BoolEquals"),
  "key": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const StringInAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotInAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringBeginsWithAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringEndsWithAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringContainsAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const NumberInRangeAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const NumberNotInRangeAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("NumberNotInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const StringNotBeginsWithAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringNotBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotEndsWithAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringNotEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotContainsAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("StringNotContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IsNullOrUndefinedAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("IsNullOrUndefined"),
  "key": z.string().nullish(),
});

const IsNotNullAdvancedFilterCreate: z.ZodType = z.looseObject({
  "operatorType": z.literal("IsNotNull"),
  "key": z.string().nullish(),
});

const AdvancedFilterCreate: z.ZodType = z.union([
  NumberInAdvancedFilterCreate,
  NumberNotInAdvancedFilterCreate,
  NumberLessThanAdvancedFilterCreate,
  NumberGreaterThanAdvancedFilterCreate,
  NumberLessThanOrEqualsAdvancedFilterCreate,
  NumberGreaterThanOrEqualsAdvancedFilterCreate,
  BoolEqualsAdvancedFilterCreate,
  StringInAdvancedFilterCreate,
  StringNotInAdvancedFilterCreate,
  StringBeginsWithAdvancedFilterCreate,
  StringEndsWithAdvancedFilterCreate,
  StringContainsAdvancedFilterCreate,
  NumberInRangeAdvancedFilterCreate,
  NumberNotInRangeAdvancedFilterCreate,
  StringNotBeginsWithAdvancedFilterCreate,
  StringNotEndsWithAdvancedFilterCreate,
  StringNotContainsAdvancedFilterCreate,
  IsNullOrUndefinedAdvancedFilterCreate,
  IsNotNullAdvancedFilterCreate,
  z.object({
    "operatorType": z.string().nullish(),
    "key": z.string().nullish(),
  }),
]);

const EventChannelFilterCreate: z.ZodType = z.object({
  "enableAdvancedFilteringOnArrays": z.boolean().nullish(),
  "advancedFilters": z.array(AdvancedFilterCreate).nullish(),
});

const EventChannelPropertiesCreate: z.ZodType = z.object({
  "source": EventChannelSourceCreate.nullish(),
  "destination": EventChannelDestinationCreate.nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().nullish(),
  "filter": EventChannelFilterCreate.nullish(),
  "partnerTopicFriendlyDescription": z.string().nullish(),
});

const EventChannelSource = z.looseObject({
  "source": z.string().describe(
    "The identifier of the resource that's the source of the events.\r\nThis represents a unique resource in the partner's resource model.",
  ).nullish(),
});

const EventChannelDestination = z.looseObject({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the customer creating the event channel. The partner topic\r\nassociated with the event channel will be created under this Azure subscription.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Azure Resource Group of the customer creating the event channel. The partner topic\r\nassociated with the event channel will be created under this resource group.",
  ).nullish(),
  "partnerTopicName": z.string().describe(
    "Name of the partner topic associated with the event channel.",
  ).nullish(),
});

const AdvancedFilter = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others.",
  ).nullish(),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const EventChannelFilter = z.looseObject({
  "enableAdvancedFilteringOnArrays": z.boolean().describe(
    "Allows advanced filters to be evaluated against an array of values instead of expecting a singular value. The default value is either false or null.",
  ).nullish(),
  "advancedFilters": z.array(AdvancedFilter).describe(
    "An array of advanced filters that are used for filtering event channels.",
  ).nullish(),
});

const EventChannelProperties = z.looseObject({
  "source": EventChannelSource.describe(
    "Source of the event channel. This represents a unique resource in the partner's resource model.",
  ).nullish(),
  "destination": EventChannelDestination.describe(
    "Represents the destination of an event channel.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the event channel.",
  ).nullish(),
  "partnerTopicReadinessState": z.string().describe(
    "The readiness state of the corresponding partner topic.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the event channel. If this timer expires while the corresponding partner topic is never activated,\r\nthe event channel and corresponding partner topic are deleted.",
  ).nullish(),
  "filter": EventChannelFilter.describe(
    "Information about the filter for the event channel.",
  ).nullish(),
  "partnerTopicFriendlyDescription": z.string().describe(
    "Friendly description about the topic. This can be set by the publisher/partner to show custom description for the customer partner topic.\r\nThis will be helpful to remove any ambiguity of the origin of creation of the partner topic for the customer.",
  ).nullish(),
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

const EventChannel = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of the resource.")
    .nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
  "properties": EventChannelProperties.describe(
    "Properties of the EventChannel.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata relating to Event Channel resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EventChannelPropertiesCreate.nullish(),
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
  "partnerNamespaceName": z.string().describe(
    "Path parameter partnerNamespaceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the partner-namespace-event-channel (path parameter eventChannelName).",
  ).optional(),
  "properties": EventChannelPropertiesInput.describe(
    "Properties of the EventChannel.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/partnerNamespaces/eventChannels. Registered at `@swamp/azure/eventgrid/partner-namespace-event-channel`. */
export const model = {
  type: "@swamp/azure/eventgrid/partner-namespace-event-channel",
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
        "Microsoft.EventGrid/partnerNamespaces/eventChannels as last read from Azure",
      schema: EventChannel,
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
        "A partner-namespace-event-channel found by list, named from its ARM ID",
      schema: EventChannel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner-namespace-event-channel, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of an event channel.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner-namespace-event-channel is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete existing event channel.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List partner-namespace-event-channel resources; each is stored as an item named from its ARM ID. Operations: listByPartnerNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByPartnerNamespace"]).default(
          "listByPartnerNamespace",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
