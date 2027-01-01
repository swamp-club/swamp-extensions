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

// Auto-generated extension model for @swamp/azure/datamigration/service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/services.
 *
 * An Azure Database Migration Service (classic) resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
    "lro": true,
    "query": [
      {
        "arg": "deleteRunningTasks",
        "wire": "deleteRunningTasks",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataMigration/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "checkStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/checkStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "checkChildrenNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "groupName": "groupName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2018-04-19",
        null,
      ],
      [
        "properties.publicKey",
        "2018-04-19",
        null,
      ],
      [
        "properties.virtualSubnetId",
        "2018-04-19",
        null,
      ],
      [
        "properties.virtualNicId",
        "2021-06-30",
        null,
      ],
      [
        "properties.autoStopDelay",
        "2025-06-30",
        null,
      ],
      [
        "properties.deleteResourcesOnStop",
        "2025-06-30",
        null,
      ],
      [
        "etag",
        "2018-04-19",
        null,
      ],
      [
        "kind",
        "2018-04-19",
        null,
      ],
      [
        "sku",
        "2018-04-19",
        null,
      ],
      [
        "sku.name",
        "2018-04-19",
        null,
      ],
      [
        "sku.tier",
        "2018-04-19",
        null,
      ],
      [
        "sku.family",
        "2018-04-19",
        null,
      ],
      [
        "sku.size",
        "2018-04-19",
        null,
      ],
      [
        "sku.capacity",
        "2018-04-19",
        null,
      ],
      [
        "location",
        "2018-04-19",
        null,
      ],
      [
        "tags",
        "2018-04-19",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataMigrationServicePropertiesInput = z.object({
  "publicKey": z.string().describe(
    "The public key of the service, used to encrypt secrets sent to the service",
  ).nullish(),
  "virtualSubnetId": z.string().describe(
    "The ID of the Microsoft.Network/virtualNetworks/subnets resource to which the service should be joined",
  ).nullish(),
  "virtualNicId": z.string().describe(
    "The ID of the Microsoft.Network/networkInterfaces resource which the service have",
  ).nullish(),
  "autoStopDelay": z.string().describe(
    "The time delay before the service is auto-stopped when idle.",
  ).nullish(),
  "deleteResourcesOnStop": z.boolean().describe(
    "Whether service resources should be deleted when stopped. (Turned on by default)",
  ).nullish(),
});

const ServiceSkuInput = z.object({
  "name": z.string().describe("The unique name of the SKU, such as 'P3'")
    .nullish(),
  "tier": z.string().describe(
    "The tier of the SKU, such as 'Basic', 'General Purpose', or 'Business Critical'",
  ).nullish(),
  "family": z.string().describe(
    "The SKU family, used when the service has multiple performance classes within a tier, such as 'A', 'D', etc. for virtual machines",
  ).nullish(),
  "size": z.string().describe(
    "The size of the SKU, used when the name alone does not denote a service size or when a SKU has multiple performance classes within a family, e.g. 'A1' for virtual machines",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The capacity of the SKU, if it supports scaling",
  ).nullish(),
});

const DataMigrationServicePropertiesCreate: z.ZodType = z.object({
  "publicKey": z.string().nullish(),
  "virtualSubnetId": z.string().nullish(),
  "virtualNicId": z.string().nullish(),
  "autoStopDelay": z.string().nullish(),
  "deleteResourcesOnStop": z.boolean().nullish(),
});

const ServiceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "family": z.string().nullish(),
  "size": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DataMigrationServicePropertiesUpdate: z.ZodType = z.object({
  "publicKey": z.string().nullish(),
  "virtualSubnetId": z.string().nullish(),
  "virtualNicId": z.string().nullish(),
  "autoStopDelay": z.string().nullish(),
  "deleteResourcesOnStop": z.boolean().nullish(),
});

const ServiceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "family": z.string().nullish(),
  "size": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const DataMigrationServiceProperties = z.looseObject({
  "provisioningState": z.string().describe("The resource's provisioning state")
    .nullish(),
  "publicKey": z.string().describe(
    "The public key of the service, used to encrypt secrets sent to the service",
  ).nullish(),
  "virtualSubnetId": z.string().describe(
    "The ID of the Microsoft.Network/virtualNetworks/subnets resource to which the service should be joined",
  ).nullish(),
  "virtualNicId": z.string().describe(
    "The ID of the Microsoft.Network/networkInterfaces resource which the service have",
  ).nullish(),
  "autoStopDelay": z.string().describe(
    "The time delay before the service is auto-stopped when idle.",
  ).nullish(),
  "deleteResourcesOnStop": z.boolean().describe(
    "Whether service resources should be deleted when stopped. (Turned on by default)",
  ).nullish(),
});

const ServiceSku = z.looseObject({
  "name": z.string().describe("The unique name of the SKU, such as 'P3'")
    .nullish(),
  "tier": z.string().describe(
    "The tier of the SKU, such as 'Basic', 'General Purpose', or 'Business Critical'",
  ).nullish(),
  "family": z.string().describe(
    "The SKU family, used when the service has multiple performance classes within a tier, such as 'A', 'D', etc. for virtual machines",
  ).nullish(),
  "size": z.string().describe(
    "The size of the SKU, used when the name alone does not denote a service size or when a SKU has multiple performance classes within a family, e.g. 'A1' for virtual machines",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The capacity of the SKU, if it supports scaling",
  ).nullish(),
});

const DataMigrationService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the service").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataMigrationServiceProperties.describe(
    "Custom service properties",
  ).nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. Ignored if submitted",
  ).nullish(),
  "kind": z.string().describe(
    "The resource kind. Only 'vm' (the default) is supported.",
  ).nullish(),
  "sku": ServiceSku.describe("Service SKU").nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataMigrationServicePropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "kind": z.string().nullish(),
  "sku": ServiceSkuCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DataMigrationServicePropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
  "kind": z.string().nullish(),
  "sku": ServiceSkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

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
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "name": z.string().describe(
    "Name of the service (path parameter serviceName).",
  ).optional(),
  "properties": DataMigrationServicePropertiesInput.describe(
    "Custom service properties",
  ).nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. Ignored if submitted",
  ).nullish(),
  "kind": z.string().describe(
    "The resource kind. Only 'vm' (the default) is supported.",
  ).nullish(),
  "sku": ServiceSkuInput.describe("Service SKU").nullish(),
  "location": z.string().describe("Set at create; cannot change.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/services. Registered at `@swamp/azure/datamigration/service`. */
export const model = {
  type: "@swamp/azure/datamigration/service",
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
      description: "Microsoft.DataMigration/services as last read from Azure",
      schema: DataMigrationService,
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
      description: "A service found by list, named from its ARM ID",
      schema: DataMigrationService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service, or converge it to the definition (PUT is idempotent).",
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
        "The services resource is the top-level resource that represents the Azure Database Migration Service (classic). The GET method retrieves information about a service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        'The services resource is the top-level resource that represents the Azure Database Migration Service (classic). The PATCH method updates an existing service. This method can change the kind, SKU, and network of the service, but if tasks are currently running (i.e. the service is busy), this will fail with 400 Bad Request ("ServiceIsBusy").',
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The services resource is the top-level resource that represents the Azure Database Migration Service (classic). The DELETE method deletes a service. Any running tasks will be canceled.",
      arguments: z.object({
        "deleteRunningTasks": z.boolean().describe(
          "Delete the resource even if it contains running tasks",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "checkStatus": {
      description:
        "The services resource is the top-level resource that represents the Azure Database Migration Service (classic). This action performs a health check and returns the status of the service and virtual machine size.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkStatus"],
          "checkStatus",
          args,
          true,
        ),
    },
    "start": {
      description:
        "The services resource is the top-level resource that represents the Azure Database Migration Service (classic). This action starts the service and the service can be used for data migration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "The services resource is the top-level resource that represents the Azure Database Migration Service (classic). This action stops the service and the service cannot be used for data migration. The service owner won't be billed when the service is stopped.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "listSkus": {
      description:
        "The services resource is the top-level resource that represents the Database Migration Service (classic). The skus action returns the list of SKUs that a service resource can be updated to.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
    "checkChildrenNameAvailability": {
      description:
        "This method checks whether a proposed nested resource name is valid and available.",
      arguments: z.object({
        "nameArg": z.string().describe("The proposed resource name").nullish(),
        "type": z.string().describe(
          "The resource type chain (e.g. virtualMachines/extensions)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkChildrenNameAvailability"],
          "checkChildrenNameAvailability",
          args,
          true,
        ),
    },
  },
};
