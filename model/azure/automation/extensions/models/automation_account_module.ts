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

// Auto-generated extension model for @swamp/azure/automation/automation-account-module
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/modules.
 *
 * Definition of the module type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}",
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
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}",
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
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}",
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
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}",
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
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules",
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
      "2015-10-31",
    ],
  },
  "listByModule": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}/activities",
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
      "2015-10-31",
    ],
  },
  "listFieldsByModuleAndType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}/objectDataTypes/{typeName}/fields",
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
      "2015-10-31",
    ],
    "pathArgs": {
      "typeName": "typeName",
    },
  },
  "listByType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}/types/{typeName}/fields",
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
      "2015-10-31",
    ],
    "pathArgs": {
      "typeName": "typeName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/modules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "moduleName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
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

const ContentLinkInput = z.object({
  "uri": z.string().describe("Gets or sets the uri of content.").nullish(),
  "contentHash": ContentHashInput.describe("Gets or sets the hash.").nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const ContentHashCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContentLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "contentHash": ContentHashCreate.nullish(),
  "version": z.string().nullish(),
});

const ModuleCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "contentLink": ContentLinkCreate.nullish(),
});

const ContentHashUpdate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContentLinkUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "contentHash": ContentHashUpdate.nullish(),
  "version": z.string().nullish(),
});

const ModuleUpdatePropertiesUpdate: z.ZodType = z.object({
  "contentLink": ContentLinkUpdate.nullish(),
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

const ContentHash = z.looseObject({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ).nullish(),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ).nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("Gets or sets the uri of content.").nullish(),
  "contentHash": ContentHash.describe("Gets or sets the hash.").nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const ModuleErrorInfo = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
});

const ModuleProperties = z.looseObject({
  "isGlobal": z.boolean().describe(
    "Gets or sets the isGlobal flag of the module.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the version of the module.")
    .nullish(),
  "sizeInBytes": z.number().int().describe(
    "Gets or sets the size in bytes of the module.",
  ).nullish(),
  "activityCount": z.number().int().describe(
    "Gets or sets the activity count of the module.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the module.",
  ).nullish(),
  "contentLink": ContentLink.describe(
    "Gets or sets the contentLink of the module.",
  ).nullish(),
  "error": ModuleErrorInfo.describe(
    "Gets or sets the error info of the module.",
  ).nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
  "isComposite": z.boolean().describe(
    "Gets or sets type of module, if its composite or not.",
  ).nullish(),
});

const Module = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The module name.").nullish(),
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
  "properties": ModuleProperties.describe("Gets or sets the module properties.")
    .nullish(),
  "etag": z.string().describe("Gets or sets the etag of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ModuleCreateOrUpdatePropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ModuleUpdatePropertiesUpdate.nullish(),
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
    "Name of the automation-account-module (path parameter moduleName).",
  ).optional(),
  "properties": z.object({
    "contentLink": ContentLinkInput.describe(
      "Gets or sets the module content link.",
    ).nullish(),
  }).describe("Gets or sets the module create properties.").nullish(),
  "location": z.string().describe("Gets or sets the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/modules. Registered at `@swamp/azure/automation/automation-account-module`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-module",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, name, properties, location, tags",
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
        "Microsoft.Automation/automationAccounts/modules as last read from Azure",
      schema: Module,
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
        "A automation-account-module found by list, named from its ARM ID",
      schema: Module,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-module, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve the module identified by module name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-module is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the module identified by module name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the module by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-module resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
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
    "listByModule": {
      description:
        "Retrieve a list of activities in the module identified by module name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByModule"],
          "listByModule",
          args,
          false,
        ),
    },
    "listFieldsByModuleAndType": {
      description:
        "Retrieve a list of fields of a given type identified by module name.",
      arguments: z.object({
        "typeName": z.string().describe("Path parameter typeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFieldsByModuleAndType"],
          "listFieldsByModuleAndType",
          args,
          false,
        ),
    },
    "listByType": {
      description:
        "Retrieve a list of fields of a given type identified by module name.",
      arguments: z.object({
        "typeName": z.string().describe("Path parameter typeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByType"],
          "listByType",
          args,
          false,
        ),
    },
  },
};
