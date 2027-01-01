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

// Auto-generated extension model for @swamp/azure/sql/server-database-auditing-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/auditingPolicies.
 *
 * Gets a database's table auditing policy. Table auditing is deprecated, use blob auditing instead.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/auditingPolicies/{tableAuditingPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/auditingPolicies/{tableAuditingPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/auditingPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/auditingPolicies/{tableAuditingPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "tableAuditingPolicyName": "name",
    },
    "knownApiVersions": [
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DatabaseTableAuditingPolicyPropertiesInput = z.object({
  "auditingState": z.string().describe("The state of the policy.").nullish(),
  "auditLogsTableName": z.string().describe("The audit logs table name.")
    .nullish(),
  "eventTypesToAudit": z.string().describe(
    "Comma-separated list of event types to audit.",
  ).nullish(),
  "fullAuditLogsTableName": z.string().describe(
    "The full audit logs table name.",
  ).nullish(),
  "retentionDays": z.string().describe(
    "The number of days to keep in the audit logs.",
  ).nullish(),
  "storageAccountKey": z.string().describe(
    "The key of the auditing storage account.",
  ).nullish(),
  "storageAccountName": z.string().describe("The table storage account name")
    .nullish(),
  "storageAccountResourceGroupName": z.string().describe(
    "The table storage account resource group name",
  ).nullish(),
  "storageAccountSecondaryKey": z.string().meta({ sensitive: true }).describe(
    "The secondary key of the auditing storage account.",
  ).nullish(),
  "storageAccountSubscriptionId": z.string().describe(
    "The table storage subscription Id.",
  ).nullish(),
  "storageTableEndpoint": z.string().describe("The storage table endpoint.")
    .nullish(),
  "useServerDefault": z.string().describe(
    "Whether server default is enabled or disabled.",
  ).nullish(),
});

const DatabaseTableAuditingPolicyPropertiesCreate: z.ZodType = z.object({
  "auditingState": z.string().nullish(),
  "auditLogsTableName": z.string().nullish(),
  "eventTypesToAudit": z.string().nullish(),
  "fullAuditLogsTableName": z.string().nullish(),
  "retentionDays": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageAccountResourceGroupName": z.string().nullish(),
  "storageAccountSecondaryKey": z.string().nullish(),
  "storageAccountSubscriptionId": z.string().nullish(),
  "storageTableEndpoint": z.string().nullish(),
  "useServerDefault": z.string().nullish(),
});

const DatabaseTableAuditingPolicyProperties = z.looseObject({
  "auditingState": z.string().describe("The state of the policy.").nullish(),
  "auditLogsTableName": z.string().describe("The audit logs table name.")
    .nullish(),
  "eventTypesToAudit": z.string().describe(
    "Comma-separated list of event types to audit.",
  ).nullish(),
  "fullAuditLogsTableName": z.string().describe(
    "The full audit logs table name.",
  ).nullish(),
  "retentionDays": z.string().describe(
    "The number of days to keep in the audit logs.",
  ).nullish(),
  "storageAccountKey": z.string().describe(
    "The key of the auditing storage account.",
  ).nullish(),
  "storageAccountName": z.string().describe("The table storage account name")
    .nullish(),
  "storageAccountResourceGroupName": z.string().describe(
    "The table storage account resource group name",
  ).nullish(),
  "storageAccountSecondaryKey": z.string().meta({ sensitive: true }).describe(
    "The secondary key of the auditing storage account.",
  ).nullish(),
  "storageAccountSubscriptionId": z.string().describe(
    "The table storage subscription Id.",
  ).nullish(),
  "storageTableEndpoint": z.string().describe("The storage table endpoint.")
    .nullish(),
  "useServerDefault": z.string().describe(
    "Whether server default is enabled or disabled.",
  ).nullish(),
});

const DatabaseTableAuditingPolicy = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "kind": z.string().describe("Resource kind.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "properties": DatabaseTableAuditingPolicyProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseTableAuditingPolicyPropertiesCreate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-auditing-policy (path parameter tableAuditingPolicyName).",
  ).optional(),
  "properties": DatabaseTableAuditingPolicyPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/auditingPolicies. Registered at `@swamp/azure/sql/server-database-auditing-policy`. */
export const model = {
  type: "@swamp/azure/sql/server-database-auditing-policy",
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
        "Microsoft.Sql/servers/databases/auditingPolicies as last read from Azure",
      schema: DatabaseTableAuditingPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-database-auditing-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets a database's table auditing policy. Table auditing is deprecated, use blob auditing instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-auditing-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
