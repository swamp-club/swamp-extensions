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

// Auto-generated extension model for @swamp/azure/automation/automation-account-node-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/nodeConfigurations.
 *
 * Definition of the dsc node configuration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodeConfigurations/{nodeConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodeConfigurations/{nodeConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodeConfigurations/{nodeConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodeConfigurations",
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
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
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
    "resourceType": "automationAccounts/nodeConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodeConfigurations/{nodeConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "nodeConfigurationName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
    "fieldVersions": [
      [
        "properties",
        "2018-01-15",
        null,
      ],
      [
        "properties.source",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.hash",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.hash.algorithm",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.hash.value",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.type",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.value",
        "2018-01-15",
        null,
      ],
      [
        "properties.source.version",
        "2018-01-15",
        null,
      ],
      [
        "properties.configuration",
        "2018-01-15",
        null,
      ],
      [
        "properties.configuration.name",
        "2018-01-15",
        null,
      ],
      [
        "properties.incrementNodeConfigurationBuild",
        "2018-01-15",
        null,
      ],
      [
        "tags",
        "2018-01-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContentHashInput = z.object({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ),
});

const ContentSourceInput = z.object({
  "hash": ContentHashInput.describe("Gets or sets the hash.").nullish(),
  "type": z.string().describe(
    "Gets or sets the content source type. Known values: embeddedContent, uri.",
  ).nullish(),
  "value": z.string().describe(
    "Gets or sets the value of the content. This is based on the content source type.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const DscConfigurationAssociationPropertyInput = z.object({
  "name": z.string().describe("Gets or sets the name of the Dsc configuration.")
    .nullish(),
});

const DscNodeConfigurationCreateOrUpdateParametersPropertiesInput = z.object({
  "source": ContentSourceInput.describe("Gets or sets the source."),
  "configuration": DscConfigurationAssociationPropertyInput.describe(
    "Gets or sets the configuration of the node.",
  ),
  "incrementNodeConfigurationBuild": z.boolean().describe(
    "If a new build version of NodeConfiguration is required.",
  ).nullish(),
});

const ContentHashCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContentSourceCreate: z.ZodType = z.object({
  "hash": ContentHashCreate.nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "version": z.string().nullish(),
});

const DscConfigurationAssociationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DscNodeConfigurationCreateOrUpdateParametersPropertiesCreate: z.ZodType =
  z.object({
    "source": ContentSourceCreate.nullish(),
    "configuration": DscConfigurationAssociationPropertyCreate.nullish(),
    "incrementNodeConfigurationBuild": z.boolean().nullish(),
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

const DscConfigurationAssociationProperty = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the Dsc configuration.")
    .nullish(),
});

const DscNodeConfigurationProperties = z.looseObject({
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "creationTime": z.string().describe("Gets or sets creation time.").nullish(),
  "configuration": DscConfigurationAssociationProperty.describe(
    "Gets or sets the configuration of the node.",
  ).nullish(),
  "source": z.string().describe("Source of node configuration.").nullish(),
  "nodeCount": z.number().int().describe(
    "Number of nodes with this node configuration assigned",
  ).nullish(),
  "incrementNodeConfigurationBuild": z.boolean().describe(
    "If a new build version of NodeConfiguration is required.",
  ).nullish(),
});

const DscNodeConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The Dsc node configuration name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DscNodeConfigurationProperties.describe(
    "Gets or sets the configuration properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DscNodeConfigurationCreateOrUpdateParametersPropertiesCreate
    .nullish(),
  "name": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-node-configuration (path parameter nodeConfigurationName).",
  ).optional(),
  "properties": DscNodeConfigurationCreateOrUpdateParametersPropertiesInput
    .describe("Node configuration properties").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/nodeConfigurations. Registered at `@swamp/azure/automation/automation-account-node-configuration`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-node-configuration",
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
        "Microsoft.Automation/automationAccounts/nodeConfigurations as last read from Azure",
      schema: DscNodeConfiguration,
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
        "A automation-account-node-configuration found by list, named from its ARM ID",
      schema: DscNodeConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-node-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve the Dsc node configurations by node configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-node-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the Dsc node configurations by node configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-node-configuration resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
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
  },
};
