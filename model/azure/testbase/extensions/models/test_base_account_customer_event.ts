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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account-customer-event
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts/customerEvents.
 *
 * Gets a Test Base CustomerEvent.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/customerEvents/{customerEventName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/customerEvents/{customerEventName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/customerEvents/{customerEventName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "list:listByTestBaseAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/customerEvents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TestBase",
    "resourceType": "testBaseAccounts/customerEvents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/customerEvents/{customerEventName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "testBaseAccountName",
      "customerEventName": "name",
    },
    "knownApiVersions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserObjectReceiverValueInput = z.object({
  "userObjectIds": z.array(z.string()).describe("user object ids.").nullish(),
});

const SubscriptionReceiverValueInput = z.object({
  "subscriptionId": z.string().describe(
    "The subscription id of the notification receiver.",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "The subscription name of the notification receiver.",
  ).nullish(),
  "role": z.string().describe("The role of the notification receiver.")
    .nullish(),
});

const DistributionGroupListReceiverValueInput = z.object({
  "distributionGroups": z.array(z.string()).describe(
    "The list of distribution groups.",
  ).nullish(),
});

const NotificationReceiverValueInput = z.object({
  "userObjectReceiverValue": UserObjectReceiverValueInput.describe(
    "The user object receiver value.",
  ).nullish(),
  "subscriptionReceiverValue": SubscriptionReceiverValueInput.describe(
    "The user object receiver value.",
  ).nullish(),
  "distributionGroupListReceiverValue": DistributionGroupListReceiverValueInput
    .describe("The user object receiver value.").nullish(),
});

const NotificationEventReceiverInput = z.object({
  "receiverType": z.string().describe(
    "The type of the notification event receiver.",
  ).nullish(),
  "receiverValue": NotificationReceiverValueInput.describe(
    "The notification event receiver value.",
  ).nullish(),
});

const CustomerEventPropertiesInput = z.object({
  "eventName": z.string().describe("The name of the event subscribed to."),
  "receivers": z.array(NotificationEventReceiverInput).describe(
    "The notification event receivers.",
  ),
});

const UserObjectReceiverValueCreate: z.ZodType = z.object({
  "userObjectIds": z.array(z.string()).nullish(),
});

const SubscriptionReceiverValueCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "subscriptionName": z.string().nullish(),
  "role": z.string().nullish(),
});

const DistributionGroupListReceiverValueCreate: z.ZodType = z.object({
  "distributionGroups": z.array(z.string()).nullish(),
});

const NotificationReceiverValueCreate: z.ZodType = z.object({
  "userObjectReceiverValue": UserObjectReceiverValueCreate.nullish(),
  "subscriptionReceiverValue": SubscriptionReceiverValueCreate.nullish(),
  "distributionGroupListReceiverValue": DistributionGroupListReceiverValueCreate
    .nullish(),
});

const NotificationEventReceiverCreate: z.ZodType = z.object({
  "receiverType": z.string().nullish(),
  "receiverValue": NotificationReceiverValueCreate.nullish(),
});

const CustomerEventPropertiesCreate: z.ZodType = z.object({
  "eventName": z.string().nullish(),
  "receivers": z.array(NotificationEventReceiverCreate).nullish(),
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

const UserObjectReceiverValue = z.looseObject({
  "userObjectIds": z.array(z.string()).describe("user object ids.").nullish(),
});

const SubscriptionReceiverValue = z.looseObject({
  "subscriptionId": z.string().describe(
    "The subscription id of the notification receiver.",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "The subscription name of the notification receiver.",
  ).nullish(),
  "role": z.string().describe("The role of the notification receiver.")
    .nullish(),
});

const DistributionGroupListReceiverValue = z.looseObject({
  "distributionGroups": z.array(z.string()).describe(
    "The list of distribution groups.",
  ).nullish(),
});

const NotificationReceiverValue = z.looseObject({
  "userObjectReceiverValue": UserObjectReceiverValue.describe(
    "The user object receiver value.",
  ).nullish(),
  "subscriptionReceiverValue": SubscriptionReceiverValue.describe(
    "The user object receiver value.",
  ).nullish(),
  "distributionGroupListReceiverValue": DistributionGroupListReceiverValue
    .describe("The user object receiver value.").nullish(),
});

const NotificationEventReceiver = z.looseObject({
  "receiverType": z.string().describe(
    "The type of the notification event receiver.",
  ).nullish(),
  "receiverValue": NotificationReceiverValue.describe(
    "The notification event receiver value.",
  ).nullish(),
});

const CustomerEventProperties = z.looseObject({
  "eventName": z.string().describe("The name of the event subscribed to.")
    .nullish(),
  "receivers": z.array(NotificationEventReceiver).describe(
    "The notification event receivers.",
  ).nullish(),
});

const CustomerEventResource = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomerEventProperties.describe(
    "Customer Notification Event properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CustomerEventPropertiesCreate.nullish(),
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
  "testBaseAccountName": z.string().describe(
    "Path parameter testBaseAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the test-base-account-customer-event (path parameter customerEventName).",
  ).optional(),
  "properties": CustomerEventPropertiesInput.describe(
    "Customer Notification Event properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts/customerEvents. Registered at `@swamp/azure/testbase/test-base-account-customer-event`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account-customer-event",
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
        "Microsoft.TestBase/testBaseAccounts/customerEvents as last read from Azure",
      schema: CustomerEventResource,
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
        "A test-base-account-customer-event found by list, named from its ARM ID",
      schema: CustomerEventResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the test-base-account-customer-event, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Test Base CustomerEvent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account-customer-event is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a Test Base Customer Event.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List test-base-account-customer-event resources; each is stored as an item named from its ARM ID. Operations: listByTestBaseAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByTestBaseAccount"]).default(
          "listByTestBaseAccount",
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
