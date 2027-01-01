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

// Auto-generated extension model for @swamp/azure/automation/automation-account-power-shell72-module
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/powerShell72Modules.
 *
 * Retrieve the module identified by module name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules/{moduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules/{moduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules/{moduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules/{moduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/powerShell72Modules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/powerShell72Modules/{moduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "moduleName": "name",
    },
    "knownApiVersions": [
      "2023-11-01",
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
  "uri": z.string().describe("Sets the uri of the content.").nullish(),
  "contentHash": ContentHashInput.describe("Sets the hash.").nullish(),
  "version": z.string().describe("Sets the version of the content.").nullish(),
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

const ContentHash = z.looseObject({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ).nullish(),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ).nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("Sets the uri of the content.").nullish(),
  "contentHash": ContentHash.describe("Sets the hash.").nullish(),
  "version": z.string().describe("Sets the version of the content.").nullish(),
});

const ModuleErrorInfo = z.looseObject({
  "code": z.string().describe("Gets the error code.").nullish(),
  "message": z.string().describe("Gets the error message.").nullish(),
});

const ModuleProperties = z.looseObject({
  "isGlobal": z.boolean().describe("Gets the isGlobal flag of the module.")
    .nullish(),
  "version": z.string().describe("Gets the version of the module.").nullish(),
  "sizeInBytes": z.number().int().describe(
    "Gets the size in bytes of the module.",
  ).nullish(),
  "activityCount": z.number().int().describe(
    "Gets the activity count of the module.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the module.",
  ).nullish(),
  "contentLink": ContentLink.describe(
    "Gets or sets the contentLink of the module.",
  ).nullish(),
  "error": ModuleErrorInfo.describe("Gets the error info of the module.")
    .nullish(),
  "creationTime": z.string().describe("Gets the creation time.").nullish(),
  "lastModifiedTime": z.string().describe("Gets the last modified time.")
    .nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
  "isComposite": z.boolean().describe(
    "Gets type of module, if its composite or not.",
  ).nullish(),
});

const Module = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The Azure Region where the resource lives")
    .nullish(),
  "properties": ModuleProperties.describe("Gets the module properties.")
    .nullish(),
  "etag": z.string().describe("Gets the etag of the resource.").nullish(),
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
    "Name of the automation-account-power-shell72-module (path parameter moduleName).",
  ).optional(),
  "properties": z.object({
    "contentLink": ContentLinkInput.describe("Sets the hash.").nullish(),
  }).describe("Sets the module create properties.").nullish(),
  "location": z.string().describe("Sets the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/powerShell72Modules. Registered at `@swamp/azure/automation/automation-account-power-shell72-module`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-power-shell72-module",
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
        "Microsoft.Automation/automationAccounts/powerShell72Modules as last read from Azure",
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
        "A automation-account-power-shell72-module found by list, named from its ARM ID",
      schema: Module,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-power-shell72-module, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the automation-account-power-shell72-module is gone.",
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
        "List automation-account-power-shell72-module resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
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
  },
};
