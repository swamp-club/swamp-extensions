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

// Auto-generated extension model for @swamp/azure/azureterraform/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureTerraform operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "exportTerraform": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureTerraform/exportTerraform",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "targetProvider",
        "wire": "targetProvider",
      },
      {
        "arg": "fullProperties",
        "wire": "fullProperties",
      },
      {
        "arg": "maskSensitive",
        "wire": "maskSensitive",
      },
      {
        "arg": "includeRoleAssignment",
        "wire": "includeRoleAssignment",
      },
      {
        "arg": "includeExtensions",
        "wire": "includeExtensions",
      },
      {
        "arg": "includeManagedResource",
        "wire": "includeManagedResource",
      },
      {
        "arg": "excludeAzureResource",
        "wire": "excludeAzureResource",
      },
      {
        "arg": "excludeTerraformResource",
        "wire": "excludeTerraformResource",
      },
      {
        "arg": "query",
        "wire": "query",
      },
      {
        "arg": "namePattern",
        "wire": "namePattern",
      },
      {
        "arg": "recursive",
        "wire": "recursive",
      },
      {
        "arg": "includeResourceGroup",
        "wire": "includeResourceGroup",
      },
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "authorizationScopeFilter",
        "wire": "authorizationScopeFilter",
      },
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "resourceName",
        "wire": "resourceName",
      },
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
      {
        "arg": "resourceGroupName",
        "wire": "resourceGroupName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2023-07-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "exportTerraform": {
    "provider": "Microsoft.AzureTerraform",
    "resourceType": "exportTerraform",
    "instancePath": "/providers/Microsoft.AzureTerraform/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2023-07-01-preview",
    ],
    "fieldVersions": [],
  },
};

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
});

/** Swamp extension model for Microsoft.AzureTerraform operations. Registered at `@swamp/azure/azureterraform/provider`. */
export const model = {
  type: "@swamp/azure/azureterraform/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "exportTerraform": {
      description:
        "Exports the Terraform configuration of the specified resource(s).",
      arguments: z.object({
        "type": z.union([
          z.string(),
          z.literal("ExportQuery"),
          z.literal("ExportResource"),
          z.literal("ExportResourceGroup"),
        ]).describe(
          "The parameter type Known values: ExportResource, ExportResourceGroup, ExportQuery.",
        ).nullish(),
        "targetProvider": z.string().describe(
          "The target Azure Terraform provider. Defaults to `azurerm`. Known values: azurerm, azapi.",
        ).nullish(),
        "fullProperties": z.boolean().describe(
          "Whether to output all non-computed properties in the generated Terraform configuration. If set to `false` empty-valued properties will be omitted from the configuration. Defaults to `true`.",
        ).nullish(),
        "maskSensitive": z.boolean().describe(
          "Mask sensitive attributes in the Terraform configuration. Defaults to `true`.",
        ).nullish(),
        "includeRoleAssignment": z.boolean().describe(
          "Whether to include role assignments assigned to the resources exported. Defaults to `false`. This is deprecated in favor of `includeExtensions` (with `role-assignments` specified).",
        ).nullish(),
        "includeExtensions": z.array(z.string()).describe(
          "Include extension resource types directly associated to the resources exported",
        ).nullish(),
        "includeManagedResource": z.boolean().describe(
          "Whether to include internal resources managed by Azure in the exported configuration. Defaults to `false`.",
        ).nullish(),
        "excludeAzureResource": z.array(z.string()).describe(
          'Excludes specified Azure Resource Ids. Case-insensitive Azure Resource ID regular expression. Example: `["/subscriptions/[0-9a-f-]+/resourceGroups/my-rg.*"]`.',
        ).nullish(),
        "excludeTerraformResource": z.array(z.string()).describe(
          'Excludes specified Terraform resource types. Example: `["azurerm_virtual_network"]`.',
        ).nullish(),
        "query": z.string().describe(
          'The ARG where predicate. Multiple predicates can be combined using `and` operator. Example: `resourceGroup =~ "my-rg" and type =~ "microsoft.network/virtualnetworks"`. The default ARG table is `Resources`, use \'table\' property to query a different table.',
        ).nullish(),
        "namePattern": z.string().describe(
          "The id prefix for the exported Terraform resources. Defaults to `res-`.",
        ).nullish(),
        "recursive": z.boolean().describe(
          "Recursively includes child resources. Defaults to `false`.",
        ).nullish(),
        "includeResourceGroup": z.boolean().describe(
          "Includes the resource group in the exported Terraform resources. Defaults to `false`.",
        ).nullish(),
        "table": z.string().describe(
          "The ARG table name. Defaults to 'Resources'.",
        ).nullish(),
        "authorizationScopeFilter": z.string().describe(
          "The ARG Scope Filter parameter. Known values: AtScopeAndBelow, AtScopeAndAbove, AtScopeAboveAndBelow, AtScopeExact.",
        ).nullish(),
        "resourceIds": z.array(z.string()).describe(
          'The id(s) of the resource to be exported. Example: `["/subscriptions/12345678-1234-1234-1234-1234567890ab/resourceGroups/my-rg"].',
        ).nullish(),
        "resourceName": z.string().describe(
          "The Terraform id of the exported resource. Only effective when `resourceIds` contains only one item. Defaults to `res-0`.",
        ).nullish(),
        "resourceType": z.string().describe(
          "The Terraform resource type to map to. Only effective when `resourceIds` has one item. Example: `azurerm_virtual_network`. Automatic type mapping will be performed if not provided.",
        ).nullish(),
        "resourceGroupName": z.string().describe(
          "The name of the resource group to be exported.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["exportTerraform"],
          OPS["exportTerraform"],
          "exportTerraform",
          args,
          false,
        ),
    },
  },
};
