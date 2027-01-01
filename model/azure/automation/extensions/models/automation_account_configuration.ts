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

// Auto-generated extension model for @swamp/azure/automation/automation-account-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/configurations.
 *
 * Definition of the configuration type.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "getContent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}/content",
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
      "2019-06-01",
      "2015-10-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/configurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/configurations/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "configurationName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2015-10-31",
    ],
    "fieldVersions": [],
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

const DscConfigurationParameterInput = z.object({
  "type": z.string().describe("Gets or sets the type of the parameter.")
    .nullish(),
  "isMandatory": z.boolean().describe(
    "Gets or sets a Boolean value to indicate whether the parameter is mandatory or not.",
  ).nullish(),
  "position": z.number().int().describe(
    "Get or sets the position of the parameter.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Gets or sets the default value of parameter.",
  ).nullish(),
});

const DscConfigurationCreateOrUpdatePropertiesInput = z.object({
  "logVerbose": z.boolean().describe("Gets or sets verbose log option.")
    .nullish(),
  "logProgress": z.boolean().describe("Gets or sets progress log option.")
    .nullish(),
  "source": ContentSourceInput.describe("Gets or sets the source."),
  "parameters": z.record(z.string(), DscConfigurationParameterInput.nullable())
    .describe("Gets or sets the configuration parameters.").nullish(),
  "description": z.string().describe(
    "Gets or sets the description of the configuration.",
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

const DscConfigurationParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "isMandatory": z.boolean().nullish(),
  "position": z.number().int().nullish(),
  "defaultValue": z.string().nullish(),
});

const DscConfigurationCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "logVerbose": z.boolean().nullish(),
  "logProgress": z.boolean().nullish(),
  "source": ContentSourceCreate.nullish(),
  "parameters": z.record(z.string(), DscConfigurationParameterCreate.nullable())
    .nullish(),
  "description": z.string().nullish(),
});

const ContentHashUpdate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContentSourceUpdate: z.ZodType = z.object({
  "hash": ContentHashUpdate.nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "version": z.string().nullish(),
});

const DscConfigurationParameterUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "isMandatory": z.boolean().nullish(),
  "position": z.number().int().nullish(),
  "defaultValue": z.string().nullish(),
});

const DscConfigurationCreateOrUpdatePropertiesUpdate: z.ZodType = z.object({
  "logVerbose": z.boolean().nullish(),
  "logProgress": z.boolean().nullish(),
  "source": ContentSourceUpdate.nullish(),
  "parameters": z.record(z.string(), DscConfigurationParameterUpdate.nullable())
    .nullish(),
  "description": z.string().nullish(),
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

const DscConfigurationParameter = z.looseObject({
  "type": z.string().describe("Gets or sets the type of the parameter.")
    .nullish(),
  "isMandatory": z.boolean().describe(
    "Gets or sets a Boolean value to indicate whether the parameter is mandatory or not.",
  ).nullish(),
  "position": z.number().int().describe(
    "Get or sets the position of the parameter.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Gets or sets the default value of parameter.",
  ).nullish(),
});

const ContentHash = z.looseObject({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ).nullish(),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ).nullish(),
});

const ContentSource = z.looseObject({
  "hash": ContentHash.describe("Gets or sets the hash.").nullish(),
  "type": z.string().describe("Gets or sets the content source type.")
    .nullish(),
  "value": z.string().describe(
    "Gets or sets the value of the content. This is based on the content source type.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const DscConfigurationProperties = z.looseObject({
  "provisioningState": z.literal("Succeeded").describe(
    "Gets or sets the provisioning state of the configuration.",
  ).nullish(),
  "jobCount": z.number().int().describe(
    "Gets or sets the job count of the configuration.",
  ).nullish(),
  "parameters": z.record(z.string(), DscConfigurationParameter.nullable())
    .describe("Gets or sets the configuration parameters.").nullish(),
  "source": ContentSource.describe("Gets or sets the source.").nullish(),
  "state": z.string().describe("Gets or sets the state of the configuration.")
    .nullish(),
  "logVerbose": z.boolean().describe("Gets or sets verbose log option.")
    .nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "nodeConfigurationCount": z.number().int().describe(
    "Gets the number of compiled node configurations.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
});

const DscConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The configuration name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": DscConfigurationProperties.describe(
    "Gets or sets the configuration properties.",
  ).nullish(),
  "etag": z.string().describe("Gets or sets the etag of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DscConfigurationCreateOrUpdatePropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DscConfigurationCreateOrUpdatePropertiesUpdate.nullish(),
  "name": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-configuration (path parameter configurationName).",
  ).optional(),
  "properties": DscConfigurationCreateOrUpdatePropertiesInput.describe(
    "Gets or sets configuration create or update properties.",
  ).nullish(),
  "location": z.string().describe("Gets or sets the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/configurations. Registered at `@swamp/azure/automation/automation-account-configuration`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-configuration",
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
        "Microsoft.Automation/automationAccounts/configurations as last read from Azure",
      schema: DscConfiguration,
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
        "A automation-account-configuration found by list, named from its ARM ID",
      schema: DscConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve the configuration identified by configuration name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Create the configuration identified by configuration name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the dsc configuration identified by configuration name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-configuration resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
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
    "getContent": {
      description:
        "Retrieve the configuration script identified by configuration name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getContent"],
          "getContent",
          args,
          false,
        ),
    },
  },
};
