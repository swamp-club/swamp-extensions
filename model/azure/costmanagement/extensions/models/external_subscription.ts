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

// Auto-generated extension model for @swamp/azure/costmanagement/external-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/externalSubscriptions.
 *
 * Get an ExternalSubscription definition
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
      "/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.CostManagement/externalSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "externalSubscriptions",
    "instancePath":
      "/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}",
    "pathParams": {
      "externalSubscriptionName": "name",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectorCollectionErrorInfo = z.looseObject({
  "errorMessage": z.string().describe("Detailed error message").nullish(),
  "errorInnerMessage": z.string().describe("External Provider error message")
    .nullish(),
  "errorCode": z.string().describe("Short error code").nullish(),
  "errorStartTime": z.string().describe(
    "Time the error started occurring (Last time error occurred in lastChecked)",
  ).nullish(),
});

const ConnectorCollectionInfo = z.looseObject({
  "lastChecked": z.string().describe(
    "Last time the data acquisition process initiated connecting to the external provider",
  ).nullish(),
  "sourceLastUpdated": z.string().describe(
    "Source timestamp of external data currently available in Azure (eg AWS last processed CUR file timestamp)",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Last time the external data was updated into Azure",
  ).nullish(),
  "error": ConnectorCollectionErrorInfo.describe(
    "Error information of last collection",
  ).nullish(),
});

const ExternalSubscriptionProperties = z.looseObject({
  "displayName": z.string().describe("ExternalSubscription DisplayName")
    .nullish(),
  "managementGroupId": z.string().describe("Assigned ManagementGroupId")
    .nullish(),
  "providerBillingAccountId": z.string().describe(
    "Provider BillingAccountId (eg AWS Consolidated Account number)",
  ).nullish(),
  "providerAccountId": z.string().describe(
    "Provider AccountId (eg AWS Linked Account number)",
  ).nullish(),
  "externalBillingAccountId": z.string().describe(
    "Parent ExternalBillingAccountId",
  ).nullish(),
  "collectionInfo": ConnectorCollectionInfo.describe("Collection information")
    .nullish(),
});

const ExternalSubscriptionDefinition = z.looseObject({
  "id": z.string().describe("ExternalSubscription id").nullish(),
  "name": z.string().describe("ExternalSubscription name").nullish(),
  "type": z.string().describe("ExternalSubscription type").nullish(),
  "kind": z.string().describe("ExternalSubscription kind (eg aws)").nullish(),
  "properties": ExternalSubscriptionProperties.describe(
    "ExternalSubscription properties",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the external-subscription (path parameter externalSubscriptionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.CostManagement/externalSubscriptions. Registered at `@swamp/azure/costmanagement/external-subscription`. */
export const model = {
  type: "@swamp/azure/costmanagement/external-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.CostManagement/externalSubscriptions as last read from Azure",
      schema: ExternalSubscriptionDefinition,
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
        "A external-subscription found by list, named from its ARM ID",
      schema: ExternalSubscriptionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an ExternalSubscription definition",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the collectionInfo property. By default, collectionInfo is not included.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the external-subscription is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the collectionInfo property. By default, collectionInfo is not included.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List external-subscription resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
