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

// Auto-generated extension model for @swamp/azure/sqlvirtualmachine/sql-virtual-machine-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups.
 *
 * A SQL virtual machine group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "listBySqlVmGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}/sqlVirtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SqlVirtualMachine",
    "resourceType": "sqlVirtualMachineGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups/{sqlVirtualMachineGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlVirtualMachineGroupName": "name",
    },
    "knownApiVersions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01",
        null,
      ],
      [
        "tags",
        "2022-02-01",
        null,
      ],
      [
        "location",
        "2022-02-01",
        null,
      ],
      [
        "properties",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlImageOffer",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlImageSku",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.domainFqdn",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.ouPath",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.clusterBootstrapAccount",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.clusterOperatorAccount",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.sqlServiceAccount",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.isSqlServiceAccountGmsa",
        "2023-10-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.fileShareWitnessPath",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.storageAccountUrl",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.storageAccountPrimaryKey",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainProfile.clusterSubnetType",
        "2022-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WsfcDomainProfileInput = z.object({
  "domainFqdn": z.string().describe(
    "Fully qualified name of the domain. Set at create; cannot change.",
  ).nullish(),
  "ouPath": z.string().describe(
    "Organizational Unit path in which the nodes and cluster will be present. Set at create; cannot change.",
  ).nullish(),
  "clusterBootstrapAccount": z.string().describe(
    "Account name used for creating cluster (at minimum needs permissions to 'Create Computer Objects' in domain). Set at create; cannot change.",
  ).nullish(),
  "clusterOperatorAccount": z.string().describe(
    "Account name used for operating cluster i.e. will be part of administrators group on all the participating virtual machines in the cluster.",
  ).nullish(),
  "sqlServiceAccount": z.string().describe(
    "Account name under which SQL service will run on all participating SQL virtual machines in the cluster.",
  ).nullish(),
  "isSqlServiceAccountGmsa": z.boolean().describe(
    "The flag to check if SQL service account is GMSA.",
  ).nullish(),
  "fileShareWitnessPath": z.string().describe(
    "Optional path for fileshare witness. Set at create; cannot change.",
  ).nullish(),
  "storageAccountUrl": z.string().describe(
    "Fully qualified ARM resource id of the witness storage account. Set at create; cannot change.",
  ).nullish(),
  "storageAccountPrimaryKey": z.string().meta({ sensitive: true }).describe(
    "Primary key of the witness storage account. Set at create; cannot change.",
  ).nullish(),
  "clusterSubnetType": z.string().describe(
    "Cluster subnet type. Known values: SingleSubnet, MultiSubnet. Set at create; cannot change.",
  ).nullish(),
});

const SqlVirtualMachineGroupPropertiesInput = z.object({
  "sqlImageOffer": z.string().describe(
    "SQL image offer. Examples may include SQL2016-WS2016, SQL2017-WS2016. Set at create; cannot change.",
  ).nullish(),
  "sqlImageSku": z.string().describe(
    "SQL image sku. Known values: Developer, Enterprise. Set at create; cannot change.",
  ).nullish(),
  "wsfcDomainProfile": WsfcDomainProfileInput.describe(
    "Cluster Active Directory domain profile. Set at create; cannot change.",
  ).nullish(),
});

const WsfcDomainProfileCreate: z.ZodType = z.object({
  "domainFqdn": z.string().nullish(),
  "ouPath": z.string().nullish(),
  "clusterBootstrapAccount": z.string().nullish(),
  "clusterOperatorAccount": z.string().nullish(),
  "sqlServiceAccount": z.string().nullish(),
  "isSqlServiceAccountGmsa": z.boolean().nullish(),
  "fileShareWitnessPath": z.string().nullish(),
  "storageAccountUrl": z.string().nullish(),
  "storageAccountPrimaryKey": z.string().nullish(),
  "clusterSubnetType": z.string().nullish(),
});

const SqlVirtualMachineGroupPropertiesCreate: z.ZodType = z.object({
  "sqlImageOffer": z.string().nullish(),
  "sqlImageSku": z.string().nullish(),
  "wsfcDomainProfile": WsfcDomainProfileCreate.nullish(),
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

const WsfcDomainProfile = z.looseObject({
  "domainFqdn": z.string().describe("Fully qualified name of the domain.")
    .nullish(),
  "ouPath": z.string().describe(
    "Organizational Unit path in which the nodes and cluster will be present.",
  ).nullish(),
  "clusterBootstrapAccount": z.string().describe(
    "Account name used for creating cluster (at minimum needs permissions to 'Create Computer Objects' in domain).",
  ).nullish(),
  "clusterOperatorAccount": z.string().describe(
    "Account name used for operating cluster i.e. will be part of administrators group on all the participating virtual machines in the cluster.",
  ).nullish(),
  "sqlServiceAccount": z.string().describe(
    "Account name under which SQL service will run on all participating SQL virtual machines in the cluster.",
  ).nullish(),
  "isSqlServiceAccountGmsa": z.boolean().describe(
    "The flag to check if SQL service account is GMSA.",
  ).nullish(),
  "fileShareWitnessPath": z.string().describe(
    "Optional path for fileshare witness.",
  ).nullish(),
  "storageAccountUrl": z.string().describe(
    "Fully qualified ARM resource id of the witness storage account.",
  ).nullish(),
  "storageAccountPrimaryKey": z.string().meta({ sensitive: true }).describe(
    "Primary key of the witness storage account.",
  ).nullish(),
  "clusterSubnetType": z.string().describe("Cluster subnet type.").nullish(),
});

const SqlVirtualMachineGroupProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state to track the async operation status.",
  ).nullish(),
  "sqlImageOffer": z.string().describe(
    "SQL image offer. Examples may include SQL2016-WS2016, SQL2017-WS2016.",
  ).nullish(),
  "sqlImageSku": z.string().describe("SQL image sku.").nullish(),
  "scaleType": z.string().describe("Scale type.").nullish(),
  "clusterManagerType": z.string().describe(
    "Type of cluster manager: Windows Server Failover Cluster (WSFC), implied by the scale type of the group and the OS type.",
  ).nullish(),
  "clusterConfiguration": z.string().describe("Cluster type.").nullish(),
  "wsfcDomainProfile": WsfcDomainProfile.describe(
    "Cluster Active Directory domain profile.",
  ).nullish(),
});

const SqlVirtualMachineGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the SQL virtual machine group.")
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
  "properties": SqlVirtualMachineGroupProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlVirtualMachineGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the sql-virtual-machine-group (path parameter sqlVirtualMachineGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlVirtualMachineGroupPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups. Registered at `@swamp/azure/sqlvirtualmachine/sql-virtual-machine-group`. */
export const model = {
  type: "@swamp/azure/sqlvirtualmachine/sql-virtual-machine-group",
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
        "Microsoft.SqlVirtualMachine/sqlVirtualMachineGroups as last read from Azure",
      schema: SqlVirtualMachineGroup,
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
        "A sql-virtual-machine-group found by list, named from its ARM ID",
      schema: SqlVirtualMachineGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-virtual-machine-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a SQL virtual machine group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-virtual-machine-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates SQL virtual machine group tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a SQL virtual machine group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-virtual-machine-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listBySqlVmGroup": {
      description:
        "Gets the list of sql virtual machines in a SQL virtual machine group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySqlVmGroup"],
          "listBySqlVmGroup",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
