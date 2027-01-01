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

// Auto-generated extension model for @swamp/azure/automation/automation-account-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/nodes.
 *
 * Definition of a DscNode
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$inlinecount",
        "wire": "$inlinecount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "listByNode": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}/reports",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/nodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "nodeId": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DscNodeConfigurationAssociationPropertyInput = z.object({
  "name": z.string().describe(
    "Gets or sets the name of the dsc node configuration.",
  ).nullish(),
});

const DscNodeUpdateParametersPropertiesInput = z.object({
  "nodeConfiguration": DscNodeConfigurationAssociationPropertyInput.describe(
    "Gets or sets the configuration of the node.",
  ).nullish(),
});

const DscNodeConfigurationAssociationPropertyUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DscNodeUpdateParametersPropertiesUpdate: z.ZodType = z.object({
  "nodeConfiguration": DscNodeConfigurationAssociationPropertyUpdate.nullish(),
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

const DscNodeConfigurationAssociationProperty = z.looseObject({
  "name": z.string().describe(
    "Gets or sets the name of the dsc node configuration.",
  ).nullish(),
});

const DscNodeExtensionHandlerAssociationProperty = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the extension handler.")
    .nullish(),
  "version": z.string().describe(
    "Gets or sets the version of the extension handler.",
  ).nullish(),
});

const DscNodeProperties = z.looseObject({
  "lastSeen": z.string().describe(
    "Gets or sets the last seen time of the node.",
  ).nullish(),
  "registrationTime": z.string().describe(
    "Gets or sets the registration time of the node.",
  ).nullish(),
  "ip": z.string().describe("Gets or sets the ip of the node.").nullish(),
  "accountId": z.string().describe("Gets or sets the account id of the node.")
    .nullish(),
  "nodeConfiguration": DscNodeConfigurationAssociationProperty.nullable()
    .describe("Gets or sets the configuration of the node.").nullish(),
  "status": z.string().describe("Gets or sets the status of the node.")
    .nullish(),
  "nodeId": z.string().describe("Gets or sets the node id.").nullish(),
  "etag": z.string().describe("Gets or sets the etag of the resource.")
    .nullish(),
  "totalCount": z.number().int().describe(
    "Gets the total number of records matching filter criteria.",
  ).nullish(),
  "extensionHandler": z.array(DscNodeExtensionHandlerAssociationProperty)
    .describe(
      "Gets or sets the list of extensionHandler properties for a Node.",
    ).nullish(),
});

const DscNode = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The node id.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DscNodeProperties.describe("The properties of a DscNode.")
    .nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "nodeId": z.string().nullish(),
  "properties": DscNodeUpdateParametersPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-node (path parameter nodeId).",
  ).optional(),
  "nodeId": z.string().describe("Gets or sets the id of the dsc node.")
    .nullish(),
  "properties": DscNodeUpdateParametersPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/nodes. Registered at `@swamp/azure/automation/automation-account-node`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-node",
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
        "Microsoft.Automation/automationAccounts/nodes as last read from Azure",
      schema: DscNode,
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
        "A automation-account-node found by list, named from its ARM ID",
      schema: DscNode,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Retrieve the dsc node identified by node id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the dsc node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the dsc node identified by node id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-node resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$skip": z.number().int().describe("The number of rows to skip.")
          .optional(),
        "$top": z.number().int().describe("The number of rows to take.")
          .optional(),
        "$inlinecount": z.string().describe("Return total rows.").optional(),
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
    "listByNode": {
      description: "Retrieve the Dsc node report list by node id.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByNode"],
          "listByNode",
          args,
          false,
        ),
    },
  },
};
