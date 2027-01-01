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

// Auto-generated extension model for @swamp/azure/logic/integration-account-assembly
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/assemblies.
 *
 * Get an assembly for an integration account.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies/{assemblyArtifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies/{assemblyArtifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies/{assemblyArtifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "listContentCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies/{assemblyArtifactName}/listContentCallbackUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationAccounts/assemblies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/assemblies/{assemblyArtifactName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "assemblyArtifactName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContentLinkInput = z.object({
  "uri": z.string().describe("The content link URI.").nullish(),
});

const AssemblyPropertiesInput = z.object({
  "createdTime": z.string().describe("The artifact creation time.").nullish(),
  "changedTime": z.string().describe("The artifact changed time.").nullish(),
  "metadata": z.unknown().nullish(),
  "content": z.unknown().nullish(),
  "contentType": z.string().describe("The content type.").nullish(),
  "contentLink": ContentLinkInput.describe("The content link.").nullish(),
  "assemblyName": z.string().describe("The assembly name."),
  "assemblyVersion": z.string().describe("The assembly version.").nullish(),
  "assemblyCulture": z.string().describe("The assembly culture.").nullish(),
  "assemblyPublicKeyToken": z.string().describe(
    "The assembly public key token.",
  ).nullish(),
});

const ContentLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const AssemblyPropertiesCreate: z.ZodType = z.object({
  "createdTime": z.string().nullish(),
  "changedTime": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "content": z.unknown().nullish(),
  "contentType": z.string().nullish(),
  "contentLink": ContentLinkCreate.nullish(),
  "assemblyName": z.string().nullish(),
  "assemblyVersion": z.string().nullish(),
  "assemblyCulture": z.string().nullish(),
  "assemblyPublicKeyToken": z.string().nullish(),
});

const ContentHash = z.looseObject({
  "algorithm": z.string().describe("The algorithm of the content hash.")
    .nullish(),
  "value": z.string().describe("The value of the content hash.").nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("The content link URI.").nullish(),
  "contentVersion": z.string().describe("The content version.").nullish(),
  "contentSize": z.number().int().describe("The content size.").nullish(),
  "contentHash": ContentHash.describe("The content hash.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const AssemblyProperties = z.looseObject({
  "createdTime": z.string().describe("The artifact creation time.").nullish(),
  "changedTime": z.string().describe("The artifact changed time.").nullish(),
  "metadata": z.unknown().nullish(),
  "content": z.unknown().nullish(),
  "contentType": z.string().describe("The content type.").nullish(),
  "contentLink": ContentLink.describe("The content link.").nullish(),
  "assemblyName": z.string().describe("The assembly name.").nullish(),
  "assemblyVersion": z.string().describe("The assembly version.").nullish(),
  "assemblyCulture": z.string().describe("The assembly culture.").nullish(),
  "assemblyPublicKeyToken": z.string().describe(
    "The assembly public key token.",
  ).nullish(),
});

const AssemblyDefinition = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": AssemblyProperties.describe("The assembly properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AssemblyPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-assembly (path parameter assemblyArtifactName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": AssemblyPropertiesInput.describe("The assembly properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/assemblies. Registered at `@swamp/azure/logic/integration-account-assembly`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-assembly",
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
        "Microsoft.Logic/integrationAccounts/assemblies as last read from Azure",
      schema: AssemblyDefinition,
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
        "A integration-account-assembly found by list, named from its ARM ID",
      schema: AssemblyDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-account-assembly, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an assembly for an integration account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-assembly is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an assembly for an integration account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-assembly resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listContentCallbackUrl": {
      description:
        "Get the content callback url for an integration account assembly.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listContentCallbackUrl"],
          "listContentCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
