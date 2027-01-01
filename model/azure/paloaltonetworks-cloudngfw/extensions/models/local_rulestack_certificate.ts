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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-certificate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks/certificates.
 *
 * LocalRulestack Certificate Object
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "list:listByLocalRulestacks": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "localRulestacks/certificates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "localRulestackName": "localRulestackName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-08",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificateObjectInput = z.object({
  "certificateSignerResourceId": z.string().describe(
    "Resource Id of certificate signer, to be populated only when certificateSelfSigned is false",
  ).nullish(),
  "certificateSelfSigned": z.string().describe(
    "use certificate self signed Known values: TRUE, FALSE.",
  ),
  "auditComment": z.string().describe("comment for this object").nullish(),
  "description": z.string().describe("user description for this object")
    .nullish(),
  "etag": z.string().describe(
    "read only string representing last create or update",
  ).nullish(),
});

const CertificateObjectCreate: z.ZodType = z.object({
  "certificateSignerResourceId": z.string().nullish(),
  "certificateSelfSigned": z.string().nullish(),
  "auditComment": z.string().nullish(),
  "description": z.string().nullish(),
  "etag": z.string().nullish(),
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

const CertificateObject = z.looseObject({
  "certificateSignerResourceId": z.string().describe(
    "Resource Id of certificate signer, to be populated only when certificateSelfSigned is false",
  ).nullish(),
  "certificateSelfSigned": z.string().describe("use certificate self signed")
    .nullish(),
  "auditComment": z.string().describe("comment for this object").nullish(),
  "description": z.string().describe("user description for this object")
    .nullish(),
  "etag": z.string().describe(
    "read only string representing last create or update",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const CertificateObjectLocalRulestackResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("certificate name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CertificateObject.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CertificateObjectCreate.nullish(),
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
  "localRulestackName": z.string().describe(
    "Path parameter localRulestackName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the local-rulestack-certificate (path parameter name).",
  ).optional(),
  "properties": CertificateObjectInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks/certificates. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-certificate`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-certificate",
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
        "PaloAltoNetworks.Cloudngfw/localRulestacks/certificates as last read from Azure",
      schema: CertificateObjectLocalRulestackResource,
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
        "A local-rulestack-certificate found by list, named from its ARM ID",
      schema: CertificateObjectLocalRulestackResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the local-rulestack-certificate, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CertificateObjectLocalRulestackResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the local-rulestack-certificate is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a CertificateObjectLocalRulestackResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List local-rulestack-certificate resources; each is stored as an item named from its ARM ID. Operations: listByLocalRulestacks.",
      arguments: z.object({
        listOperation: z.enum(["listByLocalRulestacks"]).default(
          "listByLocalRulestacks",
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
