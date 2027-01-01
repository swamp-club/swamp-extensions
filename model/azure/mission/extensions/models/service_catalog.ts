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

// Auto-generated extension model for @swamp/azure/mission/service-catalog
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/serviceCatalogs.
 *
 * ServiceCatalog Model Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Mission/serviceCatalogs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "serviceCatalogs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceCatalogName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ServiceCatalogItemInput = z.object({
  "serviceName": z.string().describe("Service name."),
  "version": z.string().describe(
    "Version of the service. If omitted, the newest active version is used, which upgrades an installed service. To keep an installed service unchanged, specify its installed version.",
  ).nullish(),
});

const ServiceCatalogItemCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
  "version": z.string().nullish(),
});

const ServiceCatalogPropertiesCreate: z.ZodType = z.object({
  "services": z.array(ServiceCatalogItemCreate).nullish(),
});

const ServiceCatalogItemUpdate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
  "version": z.string().nullish(),
});

const ServiceCatalogPatchPropertiesUpdate: z.ZodType = z.object({
  "services": z.array(ServiceCatalogItemUpdate).nullish(),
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

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const ServiceCatalogItem = z.looseObject({
  "serviceName": z.string().describe("Service name.").nullish(),
  "version": z.string().describe(
    "Version of the service. If omitted, the newest active version is used, which upgrades an installed service. To keep an installed service unchanged, specify its installed version.",
  ).nullish(),
  "availableVersions": z.array(z.string()).describe(
    "Active versions of this service, newest first. Any of these can be set as version. If version is not the first entry, an update is available; if version is not in the list, the installed version is retired.",
  ).nullish(),
  "templateSpecId": z.string().describe("Template spec resource ID.").nullish(),
});

const ServiceCatalogProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("The status of the last operation.").nullish(),
  "managedResourceGroupName": z.string().describe(
    "Managed resource group name.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "services": z.array(ServiceCatalogItem).describe(
    "The complete set of services in the service catalog. Each serviceName (case-insensitive) may appear at most once; an empty list means an empty catalog. On create or update, listed services are installed or updated, and installed services not in the list are removed. To keep an installed service unchanged, list it with its installed version; this is accepted even if that version is no longer offered.",
  ).nullish(),
});

const ServiceCatalogResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ServiceCatalog Resource")
    .nullish(),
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
  "properties": ServiceCatalogProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServiceCatalogPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ServiceCatalogPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "name": z.string().describe(
    "Name of the service-catalog (path parameter serviceCatalogName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "services": z.array(ServiceCatalogItemInput).describe(
      "The complete set of services in the service catalog. Each serviceName (case-insensitive) may appear at most once; an empty list means an empty catalog. On create or update, listed services are installed or updated, and installed services not in the list are removed. To keep an installed service unchanged, list it with its installed version; this is accepted even if that version is no longer offered.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Mission/serviceCatalogs. Registered at `@swamp/azure/mission/service-catalog`. */
export const model = {
  type: "@swamp/azure/mission/service-catalog",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Mission/serviceCatalogs as last read from Azure",
      schema: ServiceCatalogResource,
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
      description: "A service-catalog found by list, named from its ARM ID",
      schema: ServiceCatalogResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-catalog, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ServiceCatalogResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-catalog is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ServiceCatalogResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ServiceCatalogResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-catalog resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
