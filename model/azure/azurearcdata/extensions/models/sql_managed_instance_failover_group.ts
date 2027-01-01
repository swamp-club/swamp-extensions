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

// Auto-generated extension model for @swamp/azure/azurearcdata/sql-managed-instance-failover-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/sqlManagedInstances/failoverGroups.
 *
 * A failover group resource.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}/failoverGroups/{failoverGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}/failoverGroups/{failoverGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}/failoverGroups/{failoverGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}/failoverGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "sqlManagedInstances/failoverGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}/failoverGroups/{failoverGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlManagedInstanceName": "sqlManagedInstanceName",
      "failoverGroupName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.partnerManagedInstanceId",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.sharedName",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.sourceMI",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.partnerMI",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.partnerMirroringURL",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.partnerMirroringCert",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.partnerSyncMode",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.role",
        "2024-01-01",
        null,
      ],
      [
        "properties.status",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FailoverGroupSpecInput = z.looseObject({
  "sharedName": z.string().describe(
    "The shared name of the failover group for this SQL managed instance. Both SQL managed instance and its partner have to use the same shared name.",
  ).nullish(),
  "sourceMI": z.string().describe(
    "The name of the SQL managed instance with this failover group role.",
  ).nullish(),
  "partnerMI": z.string().describe(
    "The name of the partner SQL managed instance.",
  ).nullish(),
  "partnerMirroringURL": z.string().describe(
    "The mirroring endpoint URL of the partner SQL managed instance.",
  ).nullish(),
  "partnerMirroringCert": z.string().describe(
    "The mirroring endpoint public certificate for the partner SQL managed instance. Only PEM format is supported.",
  ).nullish(),
  "partnerSyncMode": z.string().describe(
    "The partner sync mode of the SQL managed instance. Known values: async, sync.",
  ).nullish(),
  "role": z.string().describe(
    "The role of the SQL managed instance in this failover group. Known values: primary, secondary, force-primary-allow-data-loss, force-secondary.",
  ),
});

const FailoverGroupPropertiesInput = z.looseObject({
  "partnerManagedInstanceId": z.string().describe(
    "The resource ID of the partner SQL managed instance.",
  ),
  "spec": FailoverGroupSpecInput.describe(
    "The specifications of the failover group resource.",
  ),
  "status": z.unknown().describe(
    "The status of the failover group custom resource.",
  ).nullish(),
});

const FailoverGroupSpecCreate: z.ZodType = z.looseObject({
  "sharedName": z.string().nullish(),
  "sourceMI": z.string().nullish(),
  "partnerMI": z.string().nullish(),
  "partnerMirroringURL": z.string().nullish(),
  "partnerMirroringCert": z.string().nullish(),
  "partnerSyncMode": z.string().nullish(),
  "role": z.string().nullish(),
});

const FailoverGroupPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "partnerManagedInstanceId": z.string().nullish(),
    "spec": FailoverGroupSpecCreate.nullish(),
    "status": z.unknown().nullish(),
  }),
);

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

const FailoverGroupSpec = z.looseObject({
  "sharedName": z.string().describe(
    "The shared name of the failover group for this SQL managed instance. Both SQL managed instance and its partner have to use the same shared name.",
  ).nullish(),
  "sourceMI": z.string().describe(
    "The name of the SQL managed instance with this failover group role.",
  ).nullish(),
  "partnerMI": z.string().describe(
    "The name of the partner SQL managed instance.",
  ).nullish(),
  "partnerMirroringURL": z.string().describe(
    "The mirroring endpoint URL of the partner SQL managed instance.",
  ).nullish(),
  "partnerMirroringCert": z.string().describe(
    "The mirroring endpoint public certificate for the partner SQL managed instance. Only PEM format is supported.",
  ).nullish(),
  "partnerSyncMode": z.string().describe(
    "The partner sync mode of the SQL managed instance.",
  ).nullish(),
  "role": z.string().describe(
    "The role of the SQL managed instance in this failover group.",
  ).nullish(),
});

const FailoverGroupProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the failover group resource.",
  ).nullish(),
  "partnerManagedInstanceId": z.string().describe(
    "The resource ID of the partner SQL managed instance.",
  ).nullish(),
  "spec": FailoverGroupSpec.describe(
    "The specifications of the failover group resource.",
  ).nullish(),
  "status": z.unknown().describe(
    "The status of the failover group custom resource.",
  ).nullish(),
});

const FailoverGroupResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Failover Group").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FailoverGroupProperties.describe("null").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FailoverGroupPropertiesCreate.nullish(),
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
  "sqlManagedInstanceName": z.string().describe(
    "Path parameter sqlManagedInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sql-managed-instance-failover-group (path parameter failoverGroupName).",
  ).optional(),
  "properties": FailoverGroupPropertiesInput.describe("null").nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/sqlManagedInstances/failoverGroups. Registered at `@swamp/azure/azurearcdata/sql-managed-instance-failover-group`. */
export const model = {
  type: "@swamp/azure/azurearcdata/sql-managed-instance-failover-group",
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
        "Microsoft.AzureArcData/sqlManagedInstances/failoverGroups as last read from Azure",
      schema: FailoverGroupResource,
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
        "A sql-managed-instance-failover-group found by list, named from its ARM ID",
      schema: FailoverGroupResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-managed-instance-failover-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves a failover group resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-managed-instance-failover-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a failover group resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-managed-instance-failover-group resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
