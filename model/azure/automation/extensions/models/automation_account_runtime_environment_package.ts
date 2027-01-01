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

// Auto-generated extension model for @swamp/azure/automation/automation-account-runtime-environment-package
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/runtimeEnvironments/packages.
 *
 * Definition of the Package type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages/{packageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages/{packageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages/{packageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages/{packageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
  "list:listByRuntimeEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/runtimeEnvironments/packages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runtimeEnvironments/{runtimeEnvironmentName}/packages/{packageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "runtimeEnvironmentName": "runtimeEnvironmentName",
      "packageName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink.uri",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink.contentHash",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink.contentHash.algorithm",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink.contentHash.value",
        "2024-10-23",
        null,
      ],
      [
        "properties.contentLink.version",
        "2024-10-23",
        null,
      ],
      [
        "allOf",
        "2024-10-23",
        null,
      ],
      [
        "allOf.tags",
        "2024-10-23",
        null,
      ],
      [
        "allOf.location",
        "2024-10-23",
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

const ContentLinkInput = z.object({
  "uri": z.string().describe("Gets or sets the uri of content.").nullish(),
  "contentHash": ContentHashInput.describe("Gets or sets the hash.").nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const TrackedResourceInput = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ),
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

const PackageCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "contentLink": ContentLinkCreate.nullish(),
});

const TrackedResourceCreate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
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

const PackageUpdatePropertiesUpdate: z.ZodType = z.object({
  "contentLink": ContentLinkUpdate.nullish(),
});

const TrackedResourceUpdate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const PackageErrorInfo = z.looseObject({
  "code": z.string().describe("Package import error code.").nullish(),
  "message": z.string().describe("Package import error message.").nullish(),
});

const PackageProperties = z.looseObject({
  "default": z.boolean().describe(
    "Gets or sets the isGlobal flag of the package.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the version of the Package.")
    .nullish(),
  "sizeInBytes": z.number().int().describe(
    "Gets or sets the size in bytes of the Package.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the Package.",
  ).nullish(),
  "contentLink": ContentLink.describe(
    "Gets or sets the contentLink of the Package.",
  ).nullish(),
  "error": PackageErrorInfo.describe(
    "Gets or sets the error info of the Package.",
  ).nullish(),
  "allOf": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const Package = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The Package name.").nullish(),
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
  "properties": PackageProperties.describe(
    "Gets or sets the Package properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PackageCreateOrUpdatePropertiesCreate.nullish(),
  "allOf": TrackedResourceCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PackageUpdatePropertiesUpdate.nullish(),
  "allOf": TrackedResourceUpdate.nullish(),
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
  "runtimeEnvironmentName": z.string().describe(
    "Path parameter runtimeEnvironmentName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-runtime-environment-package (path parameter packageName).",
  ).optional(),
  "properties": z.object({
    "contentLink": ContentLinkInput.describe(
      "Gets or sets the package content link.",
    ).nullish(),
  }).describe("Gets or sets the package create properties.").nullish(),
  "allOf": TrackedResourceInput.describe(
    "The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/runtimeEnvironments/packages. Registered at `@swamp/azure/automation/automation-account-runtime-environment-package`. */
export const model = {
  type:
    "@swamp/azure/automation/automation-account-runtime-environment-package",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, runtimeEnvironmentName, name, properties, allOf",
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
        "Microsoft.Automation/automationAccounts/runtimeEnvironments/packages as last read from Azure",
      schema: Package,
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
        "A automation-account-runtime-environment-package found by list, named from its ARM ID",
      schema: Package,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-runtime-environment-package, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve the Package identified by Package name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-runtime-environment-package is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the Package identified by Package name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the package by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-runtime-environment-package resources; each is stored as an item named from its ARM ID. Operations: listByRuntimeEnvironment.",
      arguments: z.object({
        listOperation: z.enum(["listByRuntimeEnvironment"]).default(
          "listByRuntimeEnvironment",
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
