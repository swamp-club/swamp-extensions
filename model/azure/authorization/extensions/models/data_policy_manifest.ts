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

// Auto-generated extension model for @swamp/azure/authorization/data-policy-manifest
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/dataPolicyManifests.
 *
 * The data policy manifest.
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
      "/providers/Microsoft.Authorization/dataPolicyManifests/{policyMode}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2020-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Authorization/dataPolicyManifests",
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
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "dataPolicyManifests",
    "instancePath":
      "/providers/Microsoft.Authorization/dataPolicyManifests/{policyMode}",
    "pathParams": {
      "policyMode": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2020-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AliasPattern = z.looseObject({
  "phrase": z.string().describe("The alias pattern phrase.").nullish(),
  "variable": z.string().describe("The alias pattern variable.").nullish(),
  "type": z.string().describe("The pattern for an alias path.").nullish(),
});

const AliasPathMetadata = z.looseObject({
  "type": z.string().describe(
    "The type of the token that the alias path is referring to.",
  ).nullish(),
  "attributes": z.string().describe(
    "The attributes of the token that the alias path is referring to.",
  ).nullish(),
});

const AliasPath = z.looseObject({
  "path": z.string().describe("The path of an alias.").nullish(),
  "apiVersions": z.array(z.string()).describe("The API versions.").nullish(),
  "pattern": AliasPattern.describe("The pattern for an alias path.").nullish(),
  "metadata": AliasPathMetadata.describe(
    "The metadata of the alias path. If missing, fall back to the default metadata of the alias.",
  ).nullish(),
});

const Alias = z.looseObject({
  "name": z.string().describe("The alias name.").nullish(),
  "paths": z.array(AliasPath).describe("The paths for an alias.").nullish(),
  "type": z.string().describe("The type of the alias.").nullish(),
  "defaultPath": z.string().describe("The default path for an alias.")
    .nullish(),
  "defaultPattern": AliasPattern.describe("The default pattern for an alias.")
    .nullish(),
  "defaultMetadata": AliasPathMetadata.describe(
    "The default alias path metadata. Applies to the default path and to any alias path that doesn't have metadata.",
  ).nullish(),
});

const ResourceTypeAliases = z.looseObject({
  "resourceType": z.string().describe("The resource type name.").nullish(),
  "aliases": z.array(Alias).describe("The aliases for property names.")
    .nullish(),
});

const DataEffect = z.looseObject({
  "name": z.string().describe("The data effect name.").nullish(),
  "detailsSchema": z.unknown().describe("The data effect details schema.")
    .nullish(),
});

const DataManifestCustomResourceFunctionDefinition = z.looseObject({
  "name": z.string().describe(
    "The function name as it will appear in the policy rule. eg - 'vault'.",
  ).nullish(),
  "fullyQualifiedResourceType": z.string().describe(
    "The fully qualified control plane resource type that this function represents. eg - 'Microsoft.KeyVault/vaults'.",
  ).nullish(),
  "defaultProperties": z.array(z.string()).describe(
    'The top-level properties that can be selected on the function\'s output. eg - [ \\"name\\", \\"location\\" ] if vault().name and vault().location are supported.',
  ).nullish(),
  "allowCustomProperties": z.boolean().describe(
    "A value indicating whether the custom properties within the property bag are allowed. Needs api-version to be specified in the policy rule eg - vault('2019-06-01').",
  ).nullish(),
});

const DataManifestResourceFunctionsDefinition = z.looseObject({
  "standard": z.array(z.string()).describe(
    "The standard resource functions (subscription and/or resourceGroup).",
  ).nullish(),
  "custom": z.array(DataManifestCustomResourceFunctionDefinition).describe(
    "An array of data manifest custom resource definitions.",
  ).nullish(),
});

const DataPolicyManifestProperties = z.looseObject({
  "namespaces": z.array(z.string()).describe(
    "The list of namespaces for the data policy manifest.",
  ).nullish(),
  "policyMode": z.string().describe(
    "The policy mode of the data policy manifest.",
  ).nullish(),
  "isBuiltInOnly": z.boolean().describe(
    "A value indicating whether policy mode is allowed only in built-in definitions.",
  ).nullish(),
  "resourceTypeAliases": z.array(ResourceTypeAliases).describe(
    "An array of resource type aliases.",
  ).nullish(),
  "effects": z.array(DataEffect).describe("The effect definition.").nullish(),
  "fieldValues": z.array(z.string()).describe(
    "The non-alias field accessor values that can be used in the policy rule.",
  ).nullish(),
  "resourceFunctions": DataManifestResourceFunctionsDefinition.describe(
    "The resource functions definition specified in the data manifest.",
  ).nullish(),
});

const DataPolicyManifest = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DataPolicyManifest").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataPolicyManifestProperties.describe(
    "The resource-specific properties for this resource.",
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
    "Name of the data-policy-manifest (path parameter policyMode).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Authorization/dataPolicyManifests. Registered at `@swamp/azure/authorization/data-policy-manifest`. */
export const model = {
  type: "@swamp/azure/authorization/data-policy-manifest",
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
        "Microsoft.Authorization/dataPolicyManifests as last read from Azure",
      schema: DataPolicyManifest,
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
        "A data-policy-manifest found by list, named from its ARM ID",
      schema: DataPolicyManifest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "This operation retrieves the data policy manifest with the given policy mode.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-policy-manifest is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List data-policy-manifest resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: \\\"namespace eq '{value}'\\\". If $filter is not provided, no filtering is performed. If $filter=namespace eq '{value}' is provided, the returned list only includes all data policy manifests that have a namespace matching the provided value.",
        ).optional(),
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
