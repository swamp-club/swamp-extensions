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

// Auto-generated extension model for @swamp/azure/costmanagement/cloud-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/cloudConnectors.
 *
 * Get a cloud connector definition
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.CostManagement/cloudConnectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/cloudConnectors/{connectorName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.CostManagement/cloudConnectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.CostManagement/cloudConnectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.CostManagement/cloudConnectors",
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
    "resourceType": "cloudConnectors",
    "instancePath":
      "/providers/Microsoft.CostManagement/cloudConnectors/{connectorName}",
    "pathParams": {
      "connectorName": "name",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectorPropertiesInput = z.object({
  "displayName": z.string().describe("Connector DisplayName").nullish(),
  "credentialsKey": z.string().describe(
    "Credentials authentication key (eg AWS ARN)",
  ).nullish(),
  "credentialsSecret": z.string().meta({ sensitive: true }).describe(
    "Credentials secret (eg AWS ExternalId)",
  ).nullish(),
  "reportId": z.string().describe(
    "Identifying source report. (For AWS this is a CUR report name, defined with Daily and with Resources)",
  ).nullish(),
  "defaultManagementGroupId": z.string().describe("Default ManagementGroupId")
    .nullish(),
  "subscriptionId": z.string().describe("Billing SubscriptionId").nullish(),
  "billingModel": z.string().describe(
    "Connector billing model Known values: trial, autoUpgrade, premium, expired.",
  ).nullish(),
});

const ConnectorPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "credentialsKey": z.string().nullish(),
  "credentialsSecret": z.string().nullish(),
  "reportId": z.string().nullish(),
  "defaultManagementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "billingModel": z.string().nullish(),
});

const ConnectorPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "credentialsKey": z.string().nullish(),
  "credentialsSecret": z.string().nullish(),
  "reportId": z.string().nullish(),
  "defaultManagementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "billingModel": z.string().nullish(),
});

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

const ConnectorProperties = z.looseObject({
  "displayName": z.string().describe("Connector DisplayName").nullish(),
  "providerBillingAccountId": z.string().describe(
    "Connector providerBillingAccountId, determined from credentials (eg AWS Consolidated account number)",
  ).nullish(),
  "providerBillingAccountDisplayName": z.string().describe(
    "The display name of the providerBillingAccountId as defined on the external provider",
  ).nullish(),
  "credentialsKey": z.string().describe(
    "Credentials authentication key (eg AWS ARN)",
  ).nullish(),
  "credentialsSecret": z.string().meta({ sensitive: true }).describe(
    "Credentials secret (eg AWS ExternalId)",
  ).nullish(),
  "reportId": z.string().describe(
    "Identifying source report. (For AWS this is a CUR report name, defined with Daily and with Resources)",
  ).nullish(),
  "createdOn": z.string().describe("Connector definition creation datetime")
    .nullish(),
  "modifiedOn": z.string().describe("Connector last modified datetime")
    .nullish(),
  "status": z.string().describe("Connector status").nullish(),
  "externalBillingAccountId": z.string().describe(
    "Associated ExternalBillingAccountId",
  ).nullish(),
  "defaultManagementGroupId": z.string().describe("Default ManagementGroupId")
    .nullish(),
  "subscriptionId": z.string().describe("Billing SubscriptionId").nullish(),
  "billingModel": z.string().describe("Connector billing model").nullish(),
  "daysTrialRemaining": z.number().int().describe(
    "Number of days remaining of trial",
  ).nullish(),
  "collectionInfo": ConnectorCollectionInfo.describe("Collection information")
    .nullish(),
});

const ConnectorDefinition = z.looseObject({
  "kind": z.string().describe("Connector kind (eg aws)").nullish(),
  "id": z.string().describe("Connector id").nullish(),
  "name": z.string().describe("Connector name").nullish(),
  "type": z.string().describe("Connector type").nullish(),
  "properties": ConnectorProperties.describe("Connector properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": ConnectorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": ConnectorPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-connector (path parameter connectorName).",
  ).optional(),
  "kind": z.string().describe("Connector kind (eg aws)").nullish(),
  "properties": ConnectorPropertiesInput.describe("Connector properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/cloudConnectors. Registered at `@swamp/azure/costmanagement/cloud-connector`. */
export const model = {
  type: "@swamp/azure/costmanagement/cloud-connector",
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
        "Microsoft.CostManagement/cloudConnectors as last read from Azure",
      schema: ConnectorDefinition,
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
      description: "A cloud-connector found by list, named from its ARM ID",
      schema: ConnectorDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a cloud connector definition",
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
        "Refresh stored state from Azure; records notFound when the cloud-connector is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the collectionInfo property. By default, collectionInfo is not included.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a cloud connector definition",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a cloud connector definition",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-connector resources; each is stored as an item named from its ARM ID. Operations: list.",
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
