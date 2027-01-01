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

// Auto-generated extension model for @swamp/azure/sql/server-dev-ops-auditing-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/devOpsAuditingSettings.
 *
 * A server DevOps auditing settings.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/devOpsAuditingSettings/{devOpsAuditingSettingsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/devOpsAuditingSettings/{devOpsAuditingSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/devOpsAuditingSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/devOpsAuditingSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/devOpsAuditingSettings/{devOpsAuditingSettingsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "devOpsAuditingSettingsName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.isAzureMonitorTargetEnabled",
        "2021-11-01",
        null,
      ],
      [
        "properties.isManagedIdentityInUse",
        "2023-08-01",
        null,
      ],
      [
        "properties.state",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageEndpoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageAccountAccessKey",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageAccountSubscriptionId",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServerDevOpsAuditSettingsPropertiesInput = z.object({
  "isAzureMonitorTargetEnabled": z.boolean().describe(
    "Specifies whether DevOps audit events are sent to Azure Monitor.\nIn order to send the events to Azure Monitor, specify 'State' as 'Enabled' and 'IsAzureMonitorTargetEnabled' as true.\n\nWhen using REST API to configure DevOps audit, Diagnostic Settings with 'DevOpsOperationsAudit' diagnostic logs category on the master database should be also created.\n\nDiagnostic Settings URI format:\nPUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Sql/servers/{serverName}/databases/master/providers/microsoft.insights/diagnosticSettings/{settingsName}?api-version=2017-05-01-preview\n\nFor more information, see [Diagnostic Settings REST API](https://go.microsoft.com/fwlink/?linkid=2033207)\nor [Diagnostic Settings PowerShell](https://go.microsoft.com/fwlink/?linkid=2033043)",
  ).nullish(),
  "isManagedIdentityInUse": z.boolean().describe(
    "Specifies whether Managed Identity is used to access blob storage",
  ).nullish(),
  "state": z.enum(["Enabled", "Disabled"]).describe(
    "Specifies the state of the audit. If state is Enabled, storageEndpoint or isAzureMonitorTargetEnabled are required.",
  ),
  "storageEndpoint": z.string().describe(
    "Specifies the blob storage endpoint (e.g. https://MyAccount.blob.core.windows.net). If state is Enabled, storageEndpoint or isAzureMonitorTargetEnabled is required.",
  ).nullish(),
  "storageAccountAccessKey": z.string().meta({ sensitive: true }).describe(
    "Specifies the identifier key of the auditing storage account.\nIf state is Enabled and storageEndpoint is specified, not specifying the storageAccountAccessKey will use SQL server system-assigned managed identity to access the storage.\nPrerequisites for using managed identity authentication:\n1. Assign SQL Server a system-assigned managed identity in Azure Active Directory (AAD).\n2. Grant SQL Server identity access to the storage account by adding 'Storage Blob Data Contributor' RBAC role to the server identity.\nFor more information, see [Auditing to storage using Managed Identity authentication](https://go.microsoft.com/fwlink/?linkid=2114355)",
  ).nullish(),
  "storageAccountSubscriptionId": z.string().describe(
    "Specifies the blob storage subscription Id.",
  ).nullish(),
});

const ServerDevOpsAuditSettingsPropertiesCreate: z.ZodType = z.object({
  "isAzureMonitorTargetEnabled": z.boolean().nullish(),
  "isManagedIdentityInUse": z.boolean().nullish(),
  "state": z.string().nullish(),
  "storageEndpoint": z.string().nullish(),
  "storageAccountAccessKey": z.string().nullish(),
  "storageAccountSubscriptionId": z.string().nullish(),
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

const ServerDevOpsAuditSettingsProperties = z.looseObject({
  "isAzureMonitorTargetEnabled": z.boolean().describe(
    "Specifies whether DevOps audit events are sent to Azure Monitor.\nIn order to send the events to Azure Monitor, specify 'State' as 'Enabled' and 'IsAzureMonitorTargetEnabled' as true.\n\nWhen using REST API to configure DevOps audit, Diagnostic Settings with 'DevOpsOperationsAudit' diagnostic logs category on the master database should be also created.\n\nDiagnostic Settings URI format:\nPUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Sql/servers/{serverName}/databases/master/providers/microsoft.insights/diagnosticSettings/{settingsName}?api-version=2017-05-01-preview\n\nFor more information, see [Diagnostic Settings REST API](https://go.microsoft.com/fwlink/?linkid=2033207)\nor [Diagnostic Settings PowerShell](https://go.microsoft.com/fwlink/?linkid=2033043)",
  ).nullish(),
  "isManagedIdentityInUse": z.boolean().describe(
    "Specifies whether Managed Identity is used to access blob storage",
  ).nullish(),
  "state": z.string().describe(
    "Specifies the state of the audit. If state is Enabled, storageEndpoint or isAzureMonitorTargetEnabled are required.",
  ).nullish(),
  "storageEndpoint": z.string().describe(
    "Specifies the blob storage endpoint (e.g. https://MyAccount.blob.core.windows.net). If state is Enabled, storageEndpoint or isAzureMonitorTargetEnabled is required.",
  ).nullish(),
  "storageAccountAccessKey": z.string().meta({ sensitive: true }).describe(
    "Specifies the identifier key of the auditing storage account.\nIf state is Enabled and storageEndpoint is specified, not specifying the storageAccountAccessKey will use SQL server system-assigned managed identity to access the storage.\nPrerequisites for using managed identity authentication:\n1. Assign SQL Server a system-assigned managed identity in Azure Active Directory (AAD).\n2. Grant SQL Server identity access to the storage account by adding 'Storage Blob Data Contributor' RBAC role to the server identity.\nFor more information, see [Auditing to storage using Managed Identity authentication](https://go.microsoft.com/fwlink/?linkid=2114355)",
  ).nullish(),
  "storageAccountSubscriptionId": z.string().describe(
    "Specifies the blob storage subscription Id.",
  ).nullish(),
});

const ServerDevOpsAuditingSettings = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ServerDevOpsAuditSettingsProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServerDevOpsAuditSettingsPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the server-dev-ops-auditing-setting (path parameter devOpsAuditingSettingsName).",
  ).optional(),
  "properties": ServerDevOpsAuditSettingsPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/devOpsAuditingSettings. Registered at `@swamp/azure/sql/server-dev-ops-auditing-setting`. */
export const model = {
  type: "@swamp/azure/sql/server-dev-ops-auditing-setting",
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
        "Microsoft.Sql/servers/devOpsAuditingSettings as last read from Azure",
      schema: ServerDevOpsAuditingSettings,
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
        "A server-dev-ops-auditing-setting found by list, named from its ARM ID",
      schema: ServerDevOpsAuditingSettings,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-dev-ops-auditing-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a server's DevOps audit settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-dev-ops-auditing-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List server-dev-ops-auditing-setting resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
      arguments: z.object({
        listOperation: z.enum(["listByServer"]).default("listByServer")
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
