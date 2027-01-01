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

// Auto-generated extension model for @swamp/azure/confidentialledger/ledger
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConfidentialLedger/ledgers.
 *
 * Confidential Ledger. Contains the properties of Confidential Ledger Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers",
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
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/ledgers",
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
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2022-05-13",
    ],
  },
  "filesExport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}/filesExport",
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
      "2026-05-22-preview",
      "2026-02-23",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}/restore",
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
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}/backup",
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
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConfidentialLedger",
    "resourceType": "ledgers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConfidentialLedger/ledgers/{ledgerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ledgerName": "name",
    },
    "knownApiVersions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-23",
        null,
      ],
      [
        "tags",
        "2022-05-13",
        null,
      ],
      [
        "location",
        "2022-05-13",
        null,
      ],
      [
        "properties",
        "2022-05-13",
        null,
      ],
      [
        "properties.runningState",
        "2026-02-23",
        null,
      ],
      [
        "properties.ledgerType",
        "2022-05-13",
        null,
      ],
      [
        "properties.ledgerSku",
        "2026-02-23",
        null,
      ],
      [
        "properties.aadBasedSecurityPrincipals",
        "2022-05-13",
        null,
      ],
      [
        "properties.aadBasedSecurityPrincipals[].principalId",
        "2022-05-13",
        null,
      ],
      [
        "properties.aadBasedSecurityPrincipals[].tenantId",
        "2022-05-13",
        null,
      ],
      [
        "properties.aadBasedSecurityPrincipals[].ledgerRoleName",
        "2022-05-13",
        null,
      ],
      [
        "properties.certBasedSecurityPrincipals",
        "2022-05-13",
        null,
      ],
      [
        "properties.certBasedSecurityPrincipals[].cert",
        "2022-05-13",
        null,
      ],
      [
        "properties.certBasedSecurityPrincipals[].ledgerRoleName",
        "2022-05-13",
        null,
      ],
      [
        "properties.hostLevel",
        "2026-02-23",
        null,
      ],
      [
        "properties.maxBodySizeInMb",
        "2026-02-23",
        null,
      ],
      [
        "properties.subjectName",
        "2026-02-23",
        null,
      ],
      [
        "properties.nodeCount",
        "2026-02-23",
        null,
      ],
      [
        "properties.writeLBAddressPrefix",
        "2026-02-23",
        null,
      ],
      [
        "properties.workerThreads",
        "2026-02-23",
        null,
      ],
      [
        "properties.applicationType",
        "2026-02-23",
        null,
      ],
      [
        "properties.scittConfiguration",
        "2026-02-23",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AADBasedSecurityPrincipalInput = z.object({
  "principalId": z.string().describe(
    "UUID/GUID based Principal Id of the Security Principal",
  ).nullish(),
  "tenantId": z.string().describe(
    "UUID/GUID based Tenant Id of the Security Principal",
  ).nullish(),
  "ledgerRoleName": z.string().describe(
    "LedgerRole associated with the Security Principal of Ledger Known values: Reader, Contributor, Administrator.",
  ).nullish(),
});

const CertBasedSecurityPrincipalInput = z.object({
  "cert": z.string().describe("Public key of the user cert (.pem or .cer)")
    .nullish(),
  "ledgerRoleName": z.string().describe(
    "LedgerRole associated with the Security Principal of Ledger Known values: Reader, Contributor, Administrator.",
  ).nullish(),
});

const LedgerPropertiesInput = z.object({
  "runningState": z.string().describe(
    "Object representing RunningState for Ledger. Known values: Active, Paused, Unknown, Pausing, Resuming.",
  ).nullish(),
  "ledgerType": z.string().describe(
    "Type of Confidential Ledger Known values: Unknown, Public, Private.",
  ).nullish(),
  "ledgerSku": z.string().describe(
    "SKU associated with the ledger Known values: Standard, Basic, Unknown.",
  ).nullish(),
  "aadBasedSecurityPrincipals": z.array(AADBasedSecurityPrincipalInput)
    .describe("Array of all AAD based Security Principals.").nullish(),
  "certBasedSecurityPrincipals": z.array(CertBasedSecurityPrincipalInput)
    .describe("Array of all cert based Security Principals.").nullish(),
  "hostLevel": z.string().describe(
    "CCF Property for the logging level for the untrusted host: Trace, Debug, Info, Fail, Fatal.",
  ).nullish(),
  "maxBodySizeInMb": z.number().int().describe(
    "CCF Property for the maximum size of the http request body: 1MB, 5MB, 10MB.",
  ).nullish(),
  "subjectName": z.string().describe(
    "CCF Property for the subject name to include in the node certificate. Default: CN=CCF Node.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Number of CCF nodes in the ACC Ledger.",
  ).nullish(),
  "writeLBAddressPrefix": z.string().describe(
    "Prefix for the write load balancer. Example: write",
  ).nullish(),
  "workerThreads": z.number().int().describe(
    "Number of additional threads processing incoming client requests in the enclave (modify with care!)",
  ).nullish(),
  "applicationType": z.string().describe(
    "Application type of the Confidential Ledger. Known values: ConfidentialLedger, CodeTransparency.",
  ).nullish(),
  "scittConfiguration": z.string().describe(
    "The SCITT Configuration that needs to be set for the Confidential Ledger.",
  ).nullish(),
});

const AADBasedSecurityPrincipalCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ledgerRoleName": z.string().nullish(),
});

const CertBasedSecurityPrincipalCreate: z.ZodType = z.object({
  "cert": z.string().nullish(),
  "ledgerRoleName": z.string().nullish(),
});

const LedgerPropertiesCreate: z.ZodType = z.object({
  "runningState": z.string().nullish(),
  "ledgerType": z.string().nullish(),
  "ledgerSku": z.string().nullish(),
  "aadBasedSecurityPrincipals": z.array(AADBasedSecurityPrincipalCreate)
    .nullish(),
  "certBasedSecurityPrincipals": z.array(CertBasedSecurityPrincipalCreate)
    .nullish(),
  "hostLevel": z.string().nullish(),
  "maxBodySizeInMb": z.number().int().nullish(),
  "subjectName": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "writeLBAddressPrefix": z.string().nullish(),
  "workerThreads": z.number().int().nullish(),
  "applicationType": z.string().nullish(),
  "scittConfiguration": z.string().nullish(),
});

const AADBasedSecurityPrincipalUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ledgerRoleName": z.string().nullish(),
});

const CertBasedSecurityPrincipalUpdate: z.ZodType = z.object({
  "cert": z.string().nullish(),
  "ledgerRoleName": z.string().nullish(),
});

const LedgerPropertiesUpdate: z.ZodType = z.object({
  "runningState": z.string().nullish(),
  "ledgerType": z.string().nullish(),
  "ledgerSku": z.string().nullish(),
  "aadBasedSecurityPrincipals": z.array(AADBasedSecurityPrincipalUpdate)
    .nullish(),
  "certBasedSecurityPrincipals": z.array(CertBasedSecurityPrincipalUpdate)
    .nullish(),
  "hostLevel": z.string().nullish(),
  "maxBodySizeInMb": z.number().int().nullish(),
  "subjectName": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "writeLBAddressPrefix": z.string().nullish(),
  "workerThreads": z.number().int().nullish(),
  "applicationType": z.string().nullish(),
  "scittConfiguration": z.string().nullish(),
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

const AADBasedSecurityPrincipal = z.looseObject({
  "principalId": z.string().describe(
    "UUID/GUID based Principal Id of the Security Principal",
  ).nullish(),
  "tenantId": z.string().describe(
    "UUID/GUID based Tenant Id of the Security Principal",
  ).nullish(),
  "ledgerRoleName": z.string().describe(
    "LedgerRole associated with the Security Principal of Ledger",
  ).nullish(),
});

const CertBasedSecurityPrincipal = z.looseObject({
  "cert": z.string().describe("Public key of the user cert (.pem or .cer)")
    .nullish(),
  "ledgerRoleName": z.string().describe(
    "LedgerRole associated with the Security Principal of Ledger",
  ).nullish(),
});

const LedgerProperties = z.looseObject({
  "ledgerName": z.string().describe("Unique name for the Confidential Ledger.")
    .nullish(),
  "ledgerUri": z.string().describe("Endpoint for calling Ledger Service.")
    .nullish(),
  "identityServiceUri": z.string().describe(
    "Endpoint for accessing network identity.",
  ).nullish(),
  "ledgerInternalNamespace": z.string().describe(
    "Internal namespace for the Ledger",
  ).nullish(),
  "runningState": z.string().describe(
    "Object representing RunningState for Ledger.",
  ).nullish(),
  "ledgerType": z.string().describe("Type of Confidential Ledger").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of Ledger Resource",
  ).nullish(),
  "ledgerSku": z.string().describe("SKU associated with the ledger").nullish(),
  "aadBasedSecurityPrincipals": z.array(AADBasedSecurityPrincipal).describe(
    "Array of all AAD based Security Principals.",
  ).nullish(),
  "certBasedSecurityPrincipals": z.array(CertBasedSecurityPrincipal).describe(
    "Array of all cert based Security Principals.",
  ).nullish(),
  "hostLevel": z.string().describe(
    "CCF Property for the logging level for the untrusted host: Trace, Debug, Info, Fail, Fatal.",
  ).nullish(),
  "maxBodySizeInMb": z.number().int().describe(
    "CCF Property for the maximum size of the http request body: 1MB, 5MB, 10MB.",
  ).nullish(),
  "subjectName": z.string().describe(
    "CCF Property for the subject name to include in the node certificate. Default: CN=CCF Node.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Number of CCF nodes in the ACC Ledger.",
  ).nullish(),
  "writeLBAddressPrefix": z.string().describe(
    "Prefix for the write load balancer. Example: write",
  ).nullish(),
  "workerThreads": z.number().int().describe(
    "Number of additional threads processing incoming client requests in the enclave (modify with care!)",
  ).nullish(),
  "enclavePlatform": z.string().describe(
    "Enclave platform of the Confidential Ledger.",
  ).nullish(),
  "applicationType": z.string().describe(
    "Application type of the Confidential Ledger.",
  ).nullish(),
  "scittConfiguration": z.string().describe(
    "The SCITT Configuration that needs to be set for the Confidential Ledger.",
  ).nullish(),
  "storageUsageBytes": z.number().int().describe(
    "Current storage usage of the Confidential Ledger, in bytes.",
  ).nullish(),
});

const ConfidentialLedger = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Confidential Ledger").nullish(),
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
  "properties": LedgerProperties.describe(
    "Properties of Confidential Ledger Resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LedgerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LedgerPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the ledger (path parameter ledgerName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": LedgerPropertiesInput.describe(
    "Properties of Confidential Ledger Resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConfidentialLedger/ledgers. Registered at `@swamp/azure/confidentialledger/ledger`. */
export const model = {
  type: "@swamp/azure/confidentialledger/ledger",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: backup",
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
        "Microsoft.ConfidentialLedger/ledgers as last read from Azure",
      schema: ConfidentialLedger,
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
      description: "A ledger found by list, named from its ARM ID",
      schema: ConfidentialLedger,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ledger, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the properties of a Confidential Ledger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ledger is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates properties of Confidential Ledger",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing Confidential Ledger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ledger resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "filesExport": {
      description:
        "Copies the ledger files and the service certificate to a customer's storage account of choice.",
      arguments: z.object({
        "restoreRegion": z.string().describe(
          "The region where the exported ledger files will eventually be restored to.",
        ).nullish(),
        "uri": z.string().meta({ sensitive: true }).describe(
          "SAS URI used to access the Fileshare for exporting ledger files.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["filesExport"],
          "filesExport",
          args,
          true,
        ),
    },
    "restore": {
      description: "Restores a Confidential Ledger Resource.",
      arguments: z.object({
        "fileShareName": z.string().describe(
          "Fileshare where the ledger backup is stored.",
        ).nullish(),
        "restoreRegion": z.string().describe(
          "The region the ledger is being restored to.",
        ).nullish(),
        "uri": z.string().meta({ sensitive: true }).describe(
          "SAS URI used to access the backup fileshare.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
    "backup": {
      description:
        "Copies the ledger files and the service certificate to a customer's storage account of choice.",
      arguments: z.object({
        "restoreRegion": z.string().describe(
          "The region where the exported ledger files will eventually be restored to.",
        ).nullish(),
        "uri": z.string().meta({ sensitive: true }).describe(
          "SAS URI used to access the Fileshare for exporting ledger files.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["backup"], "backup", args, true),
    },
  },
};
