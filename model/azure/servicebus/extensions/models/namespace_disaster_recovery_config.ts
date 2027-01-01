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

// Auto-generated extension model for @swamp/azure/servicebus/namespace-disaster-recovery-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceBus/namespaces/disasterRecoveryConfigs.
 *
 * Single item in List or Get Alias(Disaster Recovery configuration) operation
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "breakPairing": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}/breakPairing",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "failOver": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}/failover",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceBus",
    "resourceType": "namespaces/disasterRecoveryConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/disasterRecoveryConfigs/{alias}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "alias": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArmDisasterRecoveryPropertiesInput = z.object({
  "partnerNamespace": z.string().describe(
    "ARM Id of the Primary/Secondary eventhub namespace name, which is part of GEO DR pairing",
  ).nullish(),
  "alternateName": z.string().describe(
    "Primary/Secondary eventhub namespace name, which is part of GEO DR pairing",
  ).nullish(),
});

const ArmDisasterRecoveryPropertiesCreate: z.ZodType = z.object({
  "partnerNamespace": z.string().nullish(),
  "alternateName": z.string().nullish(),
});

const FailoverPropertiesPropertiesInput = z.object({
  "IsSafeFailover": z.boolean().describe(
    "Safe failover is to indicate the service should wait for pending replication to finish before switching to the secondary.",
  ).nullish(),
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

const ArmDisasterRecoveryProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Alias(Disaster Recovery configuration) - possible values 'Accepted' or 'Succeeded' or 'Failed'",
  ).nullish(),
  "pendingReplicationOperationsCount": z.number().int().describe(
    "Number of entities pending to be replicated.",
  ).nullish(),
  "partnerNamespace": z.string().describe(
    "ARM Id of the Primary/Secondary eventhub namespace name, which is part of GEO DR pairing",
  ).nullish(),
  "alternateName": z.string().describe(
    "Primary/Secondary eventhub namespace name, which is part of GEO DR pairing",
  ).nullish(),
  "role": z.string().describe(
    "role of namespace in GEO DR - possible values 'Primary' or 'PrimaryNotReplicating' or 'Secondary'",
  ).nullish(),
});

const ArmDisasterRecovery = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The Disaster Recovery configuration name")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ArmDisasterRecoveryProperties.describe(
    "Properties required to the Create Or Update Alias(Disaster Recovery configurations)",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ArmDisasterRecoveryPropertiesCreate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-disaster-recovery-config (path parameter alias).",
  ).optional(),
  "properties": ArmDisasterRecoveryPropertiesInput.describe(
    "Properties required to the Create Or Update Alias(Disaster Recovery configurations)",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceBus/namespaces/disasterRecoveryConfigs. Registered at `@swamp/azure/servicebus/namespace-disaster-recovery-config`. */
export const model = {
  type: "@swamp/azure/servicebus/namespace-disaster-recovery-config",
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
        "Microsoft.ServiceBus/namespaces/disasterRecoveryConfigs as last read from Azure",
      schema: ArmDisasterRecovery,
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
        "A namespace-disaster-recovery-config found by list, named from its ARM ID",
      schema: ArmDisasterRecovery,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-disaster-recovery-config, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves Alias(Disaster Recovery configuration) for primary or secondary namespace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-disaster-recovery-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an Alias(Disaster Recovery configuration)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-disaster-recovery-config resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "breakPairing": {
      description:
        "This operation disables the Disaster Recovery and stops replicating changes from primary to secondary namespaces",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["breakPairing"],
          "breakPairing",
          args,
          true,
        ),
    },
    "failOver": {
      description:
        "Invokes GEO DR failover and reconfigure the alias to point to the secondary namespace",
      arguments: z.object({
        "propertiesArg": FailoverPropertiesPropertiesInput.describe(
          "Safe failover is to indicate the service should wait for pending replication to finish before switching to the secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failOver"], "failOver", args, true),
    },
  },
};
