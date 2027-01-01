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

// Auto-generated extension model for @swamp/azure/devices/iot-hub-certificate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices/IotHubs/certificates.
 *
 * The X509 Certificate.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByIotHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
  },
  "generateVerificationCode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}/generateVerificationCode",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "verify": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}/verify",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "certificate",
        "wire": "certificate",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Devices",
    "resourceType": "IotHubs/certificates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/certificates/{certificateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "certificateName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-11-01",
        null,
      ],
      [
        "properties",
        "2020-06-15",
        null,
      ],
      [
        "properties.isVerified",
        "2021-07-01",
        null,
      ],
      [
        "properties.certificate",
        "2020-06-15",
        null,
      ],
      [
        "properties.policyResourceId",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.certificateAuthorityResourceId",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificatePropertiesInput = z.object({
  "isVerified": z.boolean().describe(
    "Determines whether certificate has been verified.",
  ).nullish(),
  "certificate": z.string().describe("The certificate content").nullish(),
  "policyResourceId": z.string().describe(
    "The reference to policy stored in Azure Device Registry (ADR).",
  ).nullish(),
  "certificateAuthorityResourceId": z.string().describe(
    "Full certificate authority resource ID for ADR linked standard SKU hubs.",
  ).nullish(),
});

const CertificatePropertiesCreate: z.ZodType = z.object({
  "isVerified": z.boolean().nullish(),
  "certificate": z.string().nullish(),
  "policyResourceId": z.string().nullish(),
  "certificateAuthorityResourceId": z.string().nullish(),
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

const CertificateProperties = z.looseObject({
  "subject": z.string().describe("The certificate's subject name.").nullish(),
  "expiry": z.string().describe("The certificate's expiration date and time.")
    .nullish(),
  "thumbprint": z.string().describe("The certificate's thumbprint.").nullish(),
  "isVerified": z.boolean().describe(
    "Determines whether certificate has been verified.",
  ).nullish(),
  "created": z.string().describe("The certificate's create date and time.")
    .nullish(),
  "updated": z.string().describe("The certificate's last update date and time.")
    .nullish(),
  "certificate": z.string().describe("The certificate content").nullish(),
  "policyResourceId": z.string().describe(
    "The reference to policy stored in Azure Device Registry (ADR).",
  ).nullish(),
  "certificateAuthorityResourceId": z.string().describe(
    "Full certificate authority resource ID for ADR linked standard SKU hubs.",
  ).nullish(),
});

const CertificateDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the certificate").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CertificateProperties.describe(
    "The description of an X509 CA Certificate.",
  ).nullish(),
  "etag": z.string().describe("The entity tag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CertificatePropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the iot-hub-certificate (path parameter certificateName).",
  ).optional(),
  "properties": CertificatePropertiesInput.describe(
    "The description of an X509 CA Certificate.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Devices/IotHubs/certificates. Registered at `@swamp/azure/devices/iot-hub-certificate`. */
export const model = {
  type: "@swamp/azure/devices/iot-hub-certificate",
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
        "Microsoft.Devices/IotHubs/certificates as last read from Azure",
      schema: CertificateDescription,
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
      description: "A iot-hub-certificate found by list, named from its ARM ID",
      schema: CertificateDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the iot-hub-certificate, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Certificate. Do not specify for creating a brand new certificate. Required to update an existing certificate.",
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
      description: "Returns the certificate.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-hub-certificate is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing X509 certificate or does nothing if it does not exist.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the Certificate."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List iot-hub-certificate resources; each is stored as an item named from its ARM ID. Operations: listByIotHub.",
      arguments: z.object({
        listOperation: z.enum(["listByIotHub"]).default("listByIotHub")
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
    "generateVerificationCode": {
      description:
        "Generates verification code for proof of possession flow. The verification code will be used to generate a leaf certificate.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the Certificate."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateVerificationCode"],
          "generateVerificationCode",
          args,
          true,
        ),
    },
    "verify": {
      description:
        "Verifies the certificate's private key possession by providing the leaf cert issued by the verifying pre uploaded certificate.",
      arguments: z.object({
        "If-Match": z.string().describe("ETag of the Certificate."),
        "certificate": z.string().describe(
          "base-64 representation of X509 certificate .cer file or just .pem file content.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["verify"], "verify", args, true),
    },
  },
};
