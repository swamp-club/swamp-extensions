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

// Auto-generated extension model for @swamp/azure/communication/email-service-domain-suppression-list-address
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Communication/emailServices/domains/suppressionLists/suppressionListAddresses.
 *
 * A object that represents a SuppressionList record.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/suppressionLists/{suppressionListName}/suppressionListAddresses/{addressId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2024-09-01-preview",
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/suppressionLists/{suppressionListName}/suppressionListAddresses/{addressId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2024-09-01-preview",
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/suppressionLists/{suppressionListName}/suppressionListAddresses/{addressId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2024-09-01-preview",
      "2023-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/suppressionLists/{suppressionListName}/suppressionListAddresses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2024-09-01-preview",
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Communication",
    "resourceType":
      "emailServices/domains/suppressionLists/suppressionListAddresses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/suppressionLists/{suppressionListName}/suppressionListAddresses/{addressId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "emailServiceName": "emailServiceName",
      "domainName": "domainName",
      "suppressionListName": "suppressionListName",
      "addressId": "name",
    },
    "knownApiVersions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2024-09-01-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.email",
        "2025-09-01",
        null,
      ],
      [
        "properties.firstName",
        "2025-09-01",
        null,
      ],
      [
        "properties.lastName",
        "2025-09-01",
        null,
      ],
      [
        "properties.notes",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SuppressionListAddressPropertiesInput = z.object({
  "email": z.string().describe("Email address of the recipient."),
  "firstName": z.string().describe("The first name of the email recipient.")
    .nullish(),
  "lastName": z.string().describe("The last name of the email recipient.")
    .nullish(),
  "notes": z.string().describe(
    "An optional property to provide contextual notes or a description for an address.",
  ).nullish(),
});

const SuppressionListAddressPropertiesCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "notes": z.string().nullish(),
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

const SuppressionListAddressProperties = z.looseObject({
  "email": z.string().describe("Email address of the recipient.").nullish(),
  "firstName": z.string().describe("The first name of the email recipient.")
    .nullish(),
  "lastName": z.string().describe("The last name of the email recipient.")
    .nullish(),
  "notes": z.string().describe(
    "An optional property to provide contextual notes or a description for an address.",
  ).nullish(),
  "lastModified": z.string().describe(
    "The date the address was last updated in a suppression list.",
  ).nullish(),
  "dataLocation": z.string().describe(
    "The location where the SuppressionListAddress data is stored at rest. This value is inherited from the parent Domains resource.",
  ).nullish(),
});

const SuppressionListAddressResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The id of the address in a suppression list.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SuppressionListAddressProperties.describe(
    "The properties of a SuppressionListAddress resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SuppressionListAddressPropertiesCreate.nullish(),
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
  "emailServiceName": z.string().describe("Path parameter emailServiceName.")
    .optional(),
  "domainName": z.string().describe("Path parameter domainName.").optional(),
  "suppressionListName": z.string().describe(
    "Path parameter suppressionListName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the email-service-domain-suppression-list-address (path parameter addressId).",
  ).optional(),
  "properties": SuppressionListAddressPropertiesInput.describe(
    "The properties of a SuppressionListAddress resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Communication/emailServices/domains/suppressionLists/suppressionListAddresses. Registered at `@swamp/azure/communication/email-service-domain-suppression-list-address`. */
export const model = {
  type:
    "@swamp/azure/communication/email-service-domain-suppression-list-address",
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
        "Microsoft.Communication/emailServices/domains/suppressionLists/suppressionListAddresses as last read from Azure",
      schema: SuppressionListAddressResource,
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
        "A email-service-domain-suppression-list-address found by list, named from its ARM ID",
      schema: SuppressionListAddressResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the email-service-domain-suppression-list-address, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SuppressionListAddress.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the email-service-domain-suppression-list-address is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Operation to delete a single address from a suppression list.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List email-service-domain-suppression-list-address resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
