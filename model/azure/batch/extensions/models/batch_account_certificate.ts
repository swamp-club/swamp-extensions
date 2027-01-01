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

// Auto-generated extension model for @swamp/azure/batch/batch-account-certificate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Batch/batchAccounts/certificates.
 *
 * Contains information about a certificate.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "list:listByBatchAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates",
    "lro": false,
    "query": [
      {
        "arg": "maxresults",
        "wire": "maxresults",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
  "cancelDeletion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}/cancelDelete",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Batch",
    "resourceType": "batchAccounts/certificates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/certificates/{certificateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "certificateName": "name",
    },
    "knownApiVersions": [
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [
      [
        "tags",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificateCreateOrUpdatePropertiesInput: z.ZodType = z.object({
  "thumbprintAlgorithm": z.string().describe(
    "This must match the first portion of the certificate name. Currently required to be 'SHA1'.",
  ).nullish(),
  "thumbprint": z.string().describe(
    "This must match the thumbprint from the name.",
  ).nullish(),
  "format": z.enum(["Pfx", "Cer"]).describe(
    "The format of the certificate - either Pfx or Cer. If omitted, the default is Pfx.",
  ).nullish(),
  "data": z.string().describe("The maximum size is 10KB."),
  "password": z.string().meta({ sensitive: true }).describe(
    "This must not be specified if the certificate format is Cer.",
  ).nullish(),
});

const CertificateCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "thumbprintAlgorithm": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "format": z.string().nullish(),
  "data": z.string().nullish(),
  "password": z.string().nullish(),
});

const CertificateCreateOrUpdatePropertiesUpdate: z.ZodType = z.object({
  "thumbprintAlgorithm": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "format": z.string().nullish(),
  "data": z.string().nullish(),
  "password": z.string().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const DeleteCertificateError: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
  ).nullish(),
  "message": z.string().describe(
    "A message describing the error, intended to be suitable for display in a user interface.",
  ).nullish(),
  "target": z.string().describe(
    "The target of the particular error. For example, the name of the property in error.",
  ).nullish(),
  "details": z.array(z.lazy(() => DeleteCertificateError)).describe(
    "A list of additional details about the error.",
  ).nullish(),
});

const CertificateProperties: z.ZodType = z.looseObject({
  "thumbprintAlgorithm": z.string().describe(
    "This must match the first portion of the certificate name. Currently required to be 'SHA1'.",
  ).nullish(),
  "thumbprint": z.string().describe(
    "This must match the thumbprint from the name.",
  ).nullish(),
  "format": z.string().describe(
    "The format of the certificate - either Pfx or Cer. If omitted, the default is Pfx.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource",
  ).nullish(),
  "provisioningStateTransitionTime": z.string().describe(
    "The time at which the certificate entered its current state.",
  ).nullish(),
  "previousProvisioningState": z.string().describe(
    "The previous provisioned state of the resource",
  ).nullish(),
  "previousProvisioningStateTransitionTime": z.string().describe(
    "The time at which the certificate entered its previous state.",
  ).nullish(),
  "publicData": z.string().describe("The public key of the certificate.")
    .nullish(),
  "deleteCertificateError": DeleteCertificateError.describe(
    "This is only returned when the certificate provisioningState is 'Failed'.",
  ).nullish(),
});

const Certificate: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The identifier for the certificate. This must be made up of algorithm and thumbprint separated by a dash, and must match the certificate data in the request. For example SHA1-a3d1c5.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CertificateProperties.describe(
    "The properties associated with the certificate.",
  ).nullish(),
  "etag": z.string().describe(
    "The ETag of the resource, used for concurrency statements.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CertificateCreateOrUpdatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CertificateCreateOrUpdatePropertiesUpdate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the batch-account-certificate (path parameter certificateName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": CertificateCreateOrUpdatePropertiesInput.describe(
    "The properties associated with the certificate.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Batch/batchAccounts/certificates. Registered at `@swamp/azure/batch/batch-account-certificate`. */
export const model = {
  type: "@swamp/azure/batch/batch-account-certificate",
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
        "Microsoft.Batch/batchAccounts/certificates as last read from Azure",
      schema: Certificate,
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
        "A batch-account-certificate found by list, named from its ARM ID",
      schema: Certificate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the batch-account-certificate, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (ETag) version of the certificate to update. A value of "*" can be used to apply the operation only if the certificate already exists. If omitted, this operation will always be applied.',
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new certificate to be created, but to prevent updating an existing certificate. Other values will be ignored.",
        ).optional(),
      }),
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
        "Warning: This operation is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the batch-account-certificate is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Warning: This operation is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (ETag) version of the certificate to update. This value can be omitted or set to "*" to apply the operation unconditionally.',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Warning: This operation is deprecated and will be removed after February, 2024. Please use the [Azure KeyVault Extension](https://learn.microsoft.com/azure/batch/batch-certificate-migration-guide) instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List batch-account-certificate resources; each is stored as an item named from its ARM ID. Operations: listByBatchAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBatchAccount"]).default(
          "listByBatchAccount",
        )
          .describe("Which list operation to call"),
        "maxresults": z.number().int().describe(
          "The maximum number of items to return in the response.",
        ).optional(),
        "$select": z.string().describe(
          'Comma separated list of properties that should be returned. e.g. "properties/provisioningState". Only top level properties under properties/ are valid for selection.',
        ).optional(),
        "$filter": z.string().describe(
          'OData filter expression. Valid properties for filtering are "properties/provisioningState", "properties/provisioningStateTransitionTime", "name".',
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
    "cancelDeletion": {
      description:
        "If you try to delete a certificate that is being used by a pool or compute node, the status of the certificate changes to deleteFailed. If you decide that you want to continue using the certificate, you can use this operation to set the status of the certificate back to active. If you intend to delete the certificate, you do not need to run this operation after the deletion failed. You must make sure that the certificate is not being used by any resources, and then you can try again to delete the certificate.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelDeletion"],
          "cancelDeletion",
          args,
          true,
        ),
    },
  },
};
