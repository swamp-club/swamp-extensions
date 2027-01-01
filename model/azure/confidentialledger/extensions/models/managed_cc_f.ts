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

// Auto-generated extension model for @swamp/azure/confidentialledger/managed-cc-f
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConfidentialLedger/managedCCFs.
 *
 * Managed CCF. Contains the properties of Managed CCF Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/managedCCFs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
    ],
  },
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}/backup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restoreRegion",
        "wire": "restoreRegion",
      },
      {
        "arg": "uri",
        "wire": "uri",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "fileShareName",
        "wire": "fileShareName",
      },
      {
        "arg": "restoreRegion",
        "wire": "restoreRegion",
      },
      {
        "arg": "uri",
        "wire": "uri",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConfidentialLedger",
    "resourceType": "managedCCFs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/managedCCFs/{appName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "appName": "name",
    },
    "knownApiVersions": [
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-23",
        null,
      ],
      [
        "tags",
        "2026-02-23",
        null,
      ],
      [
        "location",
        "2026-02-23",
        null,
      ],
      [
        "properties",
        "2026-02-23",
        null,
      ],
      [
        "properties.memberIdentityCertificates",
        "2026-02-23",
        null,
      ],
      [
        "properties.memberIdentityCertificates[].certificate",
        "2026-02-23",
        null,
      ],
      [
        "properties.memberIdentityCertificates[].encryptionkey",
        "2026-02-23",
        null,
      ],
      [
        "properties.memberIdentityCertificates[].tags",
        "2026-02-23",
        null,
      ],
      [
        "properties.deploymentType",
        "2026-02-23",
        null,
      ],
      [
        "properties.deploymentType.languageRuntime",
        "2026-02-23",
        null,
      ],
      [
        "properties.deploymentType.appSourceUri",
        "2026-02-23",
        null,
      ],
      [
        "properties.runningState",
        "2026-02-23",
        null,
      ],
      [
        "properties.nodeCount",
        "2026-02-23",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MemberIdentityCertificateInput = z.object({
  "certificate": z.string().describe("Member Identity Certificate").nullish(),
  "encryptionkey": z.string().describe(
    "Member Identity Certificate Encryption Key",
  ).nullish(),
  "tags": z.unknown().describe("Anything").nullish(),
});

const DeploymentTypeInput = z.object({
  "languageRuntime": z.string().describe(
    "Unique name for the Managed CCF. Known values: CPP, JS.",
  ).nullish(),
  "appSourceUri": z.string().describe("Source Uri containing ManagedCCF code")
    .nullish(),
});

const ManagedCCFPropertiesInput = z.object({
  "memberIdentityCertificates": z.array(MemberIdentityCertificateInput)
    .describe("List of member identity certificates for  Managed CCF")
    .nullish(),
  "deploymentType": DeploymentTypeInput.describe(
    "Deployment Type of Managed CCF",
  ).nullish(),
  "runningState": z.string().describe(
    "Object representing RunningState for Managed CCF. Known values: Active, Paused, Unknown, Pausing, Resuming.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Number of CCF nodes in the Managed CCF.",
  ).nullish(),
});

const MemberIdentityCertificateCreate: z.ZodType = z.object({
  "certificate": z.string().nullish(),
  "encryptionkey": z.string().nullish(),
  "tags": z.unknown().nullish(),
});

const DeploymentTypeCreate: z.ZodType = z.object({
  "languageRuntime": z.string().nullish(),
  "appSourceUri": z.string().nullish(),
});

const ManagedCCFPropertiesCreate: z.ZodType = z.object({
  "memberIdentityCertificates": z.array(MemberIdentityCertificateCreate)
    .nullish(),
  "deploymentType": DeploymentTypeCreate.nullish(),
  "runningState": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
});

const MemberIdentityCertificateUpdate: z.ZodType = z.object({
  "certificate": z.string().nullish(),
  "encryptionkey": z.string().nullish(),
  "tags": z.unknown().nullish(),
});

const DeploymentTypeUpdate: z.ZodType = z.object({
  "languageRuntime": z.string().nullish(),
  "appSourceUri": z.string().nullish(),
});

const ManagedCCFPropertiesUpdate: z.ZodType = z.object({
  "memberIdentityCertificates": z.array(MemberIdentityCertificateUpdate)
    .nullish(),
  "deploymentType": DeploymentTypeUpdate.nullish(),
  "runningState": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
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

const MemberIdentityCertificate = z.looseObject({
  "certificate": z.string().describe("Member Identity Certificate").nullish(),
  "encryptionkey": z.string().describe(
    "Member Identity Certificate Encryption Key",
  ).nullish(),
  "tags": z.unknown().describe("Anything").nullish(),
});

const DeploymentType = z.looseObject({
  "languageRuntime": z.string().describe("Unique name for the Managed CCF.")
    .nullish(),
  "appSourceUri": z.string().describe("Source Uri containing ManagedCCF code")
    .nullish(),
});

const ManagedCCFProperties = z.looseObject({
  "appName": z.string().describe("Unique name for the Managed CCF.").nullish(),
  "appUri": z.string().describe("Endpoint for calling Managed CCF Service.")
    .nullish(),
  "identityServiceUri": z.string().describe(
    "Endpoint for accessing network identity.",
  ).nullish(),
  "memberIdentityCertificates": z.array(MemberIdentityCertificate).describe(
    "List of member identity certificates for  Managed CCF",
  ).nullish(),
  "deploymentType": DeploymentType.describe("Deployment Type of Managed CCF")
    .nullish(),
  "runningState": z.string().describe(
    "Object representing RunningState for Managed CCF.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of Managed CCF Resource",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Number of CCF nodes in the Managed CCF.",
  ).nullish(),
  "enclavePlatform": z.string().describe("Enclave platform of Managed CCF.")
    .nullish(),
});

const ManagedCCF = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Managed CCF").nullish(),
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
  "properties": ManagedCCFProperties.describe(
    "Properties of Managed CCF Resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedCCFPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ManagedCCFPropertiesUpdate.nullish(),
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
    "Name of the managed-cc-f (path parameter appName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedCCFPropertiesInput.describe(
    "Properties of Managed CCF Resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConfidentialLedger/managedCCFs. Registered at `@swamp/azure/confidentialledger/managed-cc-f`. */
export const model = {
  type: "@swamp/azure/confidentialledger/managed-cc-f",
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
        "Microsoft.ConfidentialLedger/managedCCFs as last read from Azure",
      schema: ManagedCCF,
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
      description: "A managed-cc-f found by list, named from its ARM ID",
      schema: ManagedCCF,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cc-f, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the properties of a Managed CCF app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cc-f is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates properties of Managed CCF",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing Managed CCF.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cc-f resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the list operation. eg. $filter=ledgerType eq 'Public'",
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
    "backup": {
      description: "Backs up a Managed CCF Resource.",
      arguments: z.object({
        "restoreRegion": z.string().describe(
          "The region where the backup of the managed CCF resource will eventually be restored to.",
        ).nullish(),
        "uri": z.string().meta({ sensitive: true }).describe(
          "SAS URI used to access the backup Fileshare.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["backup"], "backup", args, true),
    },
    "restore": {
      description: "Restores a Managed CCF Resource.",
      arguments: z.object({
        "fileShareName": z.string().describe(
          "Fileshare where the managed CCF resource backup is stored.",
        ).nullish(),
        "restoreRegion": z.string().describe(
          "The region the managed CCF resource is being restored to.",
        ).nullish(),
        "uri": z.string().meta({ sensitive: true }).describe(
          "SAS URI used to access the backup Fileshare.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
  },
};
