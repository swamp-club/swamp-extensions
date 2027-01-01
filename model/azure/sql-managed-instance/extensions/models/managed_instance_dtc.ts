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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance-dtc
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances/dtc.
 *
 * SQL Managed Instance DTC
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/dtc/{dtcName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/dtc/{dtcName}",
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
    ],
  },
  "list:listByManagedInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/dtc",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances/dtc",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/dtc/{dtcName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "managedInstanceName",
      "dtcName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2023-08-01",
        null,
      ],
      [
        "properties.dtcEnabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.transactionManagerCommunicationSettings",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.transactionManagerCommunicationSettings.allowInboundEnabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.transactionManagerCommunicationSettings.allowOutboundEnabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.transactionManagerCommunicationSettings.authentication",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.xaTransactionsEnabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.snaLu6point2TransactionsEnabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.xaTransactionsDefaultTimeout",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.xaTransactionsMaximumTimeout",
        "2023-08-01",
        null,
      ],
      [
        "properties.externalDnsSuffixSearchList",
        "2023-08-01",
        null,
      ],
      [
        "properties.fqdnEnabled",
        "2025-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedInstanceDtcTransactionManagerCommunicationSettingsInput = z.object(
  {
    "allowInboundEnabled": z.boolean().describe(
      "Allow Inbound traffic to managed instance DTC.",
    ).nullish(),
    "allowOutboundEnabled": z.boolean().describe(
      "Allow Outbound traffic of managed instance DTC.",
    ).nullish(),
    "authentication": z.string().describe(
      "Authentication type of managed instance DTC.",
    ).nullish(),
  },
);

const ManagedInstanceDtcSecuritySettingsInput = z.object({
  "transactionManagerCommunicationSettings":
    ManagedInstanceDtcTransactionManagerCommunicationSettingsInput.describe(
      "Transaction Manager communication settings of managed instance DTC.",
    ).nullish(),
  "xaTransactionsEnabled": z.boolean().describe(
    "Allow XA Transactions to managed instance DTC.",
  ).nullish(),
  "snaLu6point2TransactionsEnabled": z.boolean().describe(
    "Allow SNA LU 6.2 Transactions to managed instance DTC.",
  ).nullish(),
  "xaTransactionsDefaultTimeout": z.number().int().describe(
    "Default timeout for XA Transactions (in seconds).",
  ).nullish(),
  "xaTransactionsMaximumTimeout": z.number().int().describe(
    "Maximum timeout for XA Transactions (in seconds).",
  ).nullish(),
});

const ManagedInstanceDtcPropertiesInput = z.object({
  "dtcEnabled": z.boolean().describe("Active status of managed instance DTC.")
    .nullish(),
  "securitySettings": ManagedInstanceDtcSecuritySettingsInput.describe(
    "Security settings of managed instance DTC.",
  ).nullish(),
  "externalDnsSuffixSearchList": z.array(z.string()).describe(
    "External dns suffix search list of managed instance DTC.",
  ).nullish(),
  "fqdnEnabled": z.boolean().describe(
    "Status of FQDN of managed instance DTC. Toggling this setting might trigger a restart of the managed instance.",
  ).nullish(),
});

const ManagedInstanceDtcTransactionManagerCommunicationSettingsCreate:
  z.ZodType = z.object({
    "allowInboundEnabled": z.boolean().nullish(),
    "allowOutboundEnabled": z.boolean().nullish(),
    "authentication": z.string().nullish(),
  });

const ManagedInstanceDtcSecuritySettingsCreate: z.ZodType = z.object({
  "transactionManagerCommunicationSettings":
    ManagedInstanceDtcTransactionManagerCommunicationSettingsCreate.nullish(),
  "xaTransactionsEnabled": z.boolean().nullish(),
  "snaLu6point2TransactionsEnabled": z.boolean().nullish(),
  "xaTransactionsDefaultTimeout": z.number().int().nullish(),
  "xaTransactionsMaximumTimeout": z.number().int().nullish(),
});

const ManagedInstanceDtcPropertiesCreate: z.ZodType = z.object({
  "dtcEnabled": z.boolean().nullish(),
  "securitySettings": ManagedInstanceDtcSecuritySettingsCreate.nullish(),
  "externalDnsSuffixSearchList": z.array(z.string()).nullish(),
  "fqdnEnabled": z.boolean().nullish(),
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

const ManagedInstanceDtcTransactionManagerCommunicationSettings = z.looseObject(
  {
    "allowInboundEnabled": z.boolean().describe(
      "Allow Inbound traffic to managed instance DTC.",
    ).nullish(),
    "allowOutboundEnabled": z.boolean().describe(
      "Allow Outbound traffic of managed instance DTC.",
    ).nullish(),
    "authentication": z.string().describe(
      "Authentication type of managed instance DTC.",
    ).nullish(),
  },
);

const ManagedInstanceDtcSecuritySettings = z.looseObject({
  "transactionManagerCommunicationSettings":
    ManagedInstanceDtcTransactionManagerCommunicationSettings.describe(
      "Transaction Manager communication settings of managed instance DTC.",
    ).nullish(),
  "xaTransactionsEnabled": z.boolean().describe(
    "Allow XA Transactions to managed instance DTC.",
  ).nullish(),
  "snaLu6point2TransactionsEnabled": z.boolean().describe(
    "Allow SNA LU 6.2 Transactions to managed instance DTC.",
  ).nullish(),
  "xaTransactionsDefaultTimeout": z.number().int().describe(
    "Default timeout for XA Transactions (in seconds).",
  ).nullish(),
  "xaTransactionsMaximumTimeout": z.number().int().describe(
    "Maximum timeout for XA Transactions (in seconds).",
  ).nullish(),
});

const ManagedInstanceDtcProperties = z.looseObject({
  "dtcEnabled": z.boolean().describe("Active status of managed instance DTC.")
    .nullish(),
  "securitySettings": ManagedInstanceDtcSecuritySettings.describe(
    "Security settings of managed instance DTC.",
  ).nullish(),
  "externalDnsSuffixSearchList": z.array(z.string()).describe(
    "External dns suffix search list of managed instance DTC.",
  ).nullish(),
  "dtcHostNameDnsSuffix": z.string().describe(
    "Host name dns suffix of managed instance DTC.",
  ).nullish(),
  "fqdnEnabled": z.boolean().describe(
    "Status of FQDN of managed instance DTC. Toggling this setting might trigger a restart of the managed instance.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of managed instance DTC.",
  ).nullish(),
});

const ManagedInstanceDtc = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed instance DTC.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedInstanceDtcProperties.describe("Resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedInstanceDtcPropertiesCreate.nullish(),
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
  "managedInstanceName": z.string().describe(
    "Path parameter managedInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the managed-instance-dtc (path parameter dtcName).",
  ).optional(),
  "properties": ManagedInstanceDtcPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances/dtc. Registered at `@swamp/azure/sql-managed-instance/managed-instance-dtc`. */
export const model = {
  type: "@swamp/azure/sql-managed-instance/managed-instance-dtc",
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
      description: "Microsoft.Sql/managedInstances/dtc as last read from Azure",
      schema: ManagedInstanceDtc,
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
        "A managed-instance-dtc found by list, named from its ARM ID",
      schema: ManagedInstanceDtc,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-instance-dtc, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets managed instance DTC settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance-dtc is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List managed-instance-dtc resources; each is stored as an item named from its ARM ID. Operations: listByManagedInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedInstance"]).default(
          "listByManagedInstance",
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
  },
};
