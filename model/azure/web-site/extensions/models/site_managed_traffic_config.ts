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

// Auto-generated extension model for @swamp/azure/web-site/site-managed-traffic-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/managedTrafficConfig.
 *
 * Managed traffic configuration singleton resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/managedTrafficConfig/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/managedTrafficConfig/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "list:listManagedTrafficConfigs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/managedTrafficConfig",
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
      "2026-09-01",
      "2026-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/managedTrafficConfig",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/managedTrafficConfig/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EndpointTrafficConfigInput = z.object({
  "region": z.string().describe(
    "Normalized Azure region name (for example, eastus, westus).",
  ),
  "priority": z.number().int().describe(
    "Priority of the endpoint (1-1000). Lower values receive traffic first in priority routing.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the endpoint (1-1000). Higher values receive proportionally more traffic in weighted routing.",
  ).nullish(),
  "isWeightAutoComputed": z.boolean().describe(
    "Whether the weight was auto-computed from the silo's worker count.",
  ).nullish(),
});

const ManagedTrafficConfigPropertiesInput = z.object({
  "trafficMode": z.string().describe(
    "Traffic routing mode: Active (weighted) or Passive (priority-based failover). Known values: Active, Passive, Unknown.",
  ).nullish(),
  "endpoints": z.array(EndpointTrafficConfigInput).describe(
    "Per-region endpoint configurations controlling weight and priority.",
  ).nullish(),
});

const EndpointTrafficConfigCreate: z.ZodType = z.object({
  "region": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "isWeightAutoComputed": z.boolean().nullish(),
});

const ManagedTrafficConfigPropertiesCreate: z.ZodType = z.object({
  "trafficMode": z.string().nullish(),
  "endpoints": z.array(EndpointTrafficConfigCreate).nullish(),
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

const EndpointTrafficConfig = z.looseObject({
  "region": z.string().describe(
    "Normalized Azure region name (for example, eastus, westus).",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of the endpoint (1-1000). Lower values receive traffic first in priority routing.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the endpoint (1-1000). Higher values receive proportionally more traffic in weighted routing.",
  ).nullish(),
  "isWeightAutoComputed": z.boolean().describe(
    "Whether the weight was auto-computed from the silo's worker count.",
  ).nullish(),
});

const ManagedTrafficConfigProperties = z.looseObject({
  "trafficMode": z.string().describe(
    "Traffic routing mode: Active (weighted) or Passive (priority-based failover).",
  ).nullish(),
  "endpoints": z.array(EndpointTrafficConfig).describe(
    "Per-region endpoint configurations controlling weight and priority.",
  ).nullish(),
});

const ManagedTrafficConfigResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ManagedTrafficConfigResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedTrafficConfigProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedTrafficConfigPropertiesCreate.nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "properties": ManagedTrafficConfigPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/managedTrafficConfig. Registered at `@swamp/azure/web-site/site-managed-traffic-config`. */
export const model = {
  type: "@swamp/azure/web-site/site-managed-traffic-config",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/managedTrafficConfig as last read from Azure",
      schema: ManagedTrafficConfigResource,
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
        "A site-managed-traffic-config found by list, named from its ARM ID",
      schema: ManagedTrafficConfigResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-managed-traffic-config, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets managed traffic configuration for a Web App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-managed-traffic-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List site-managed-traffic-config resources; each is stored as an item named from its ARM ID. Operations: listManagedTrafficConfigs.",
      arguments: z.object({
        listOperation: z.enum(["listManagedTrafficConfigs"]).default(
          "listManagedTrafficConfigs",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Set to `endpoints` to return the endpoint collection without projection, including both weight and priority for every endpoint.",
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
