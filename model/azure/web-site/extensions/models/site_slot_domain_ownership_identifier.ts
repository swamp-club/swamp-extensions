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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-domain-ownership-identifier
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/domainOwnershipIdentifiers.
 *
 * A domain specific resource identifier.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers/{domainOwnershipIdentifierName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers/{domainOwnershipIdentifierName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers/{domainOwnershipIdentifierName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers/{domainOwnershipIdentifierName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "list:listDomainOwnershipIdentifiersSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/domainOwnershipIdentifiers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/domainOwnershipIdentifiers/{domainOwnershipIdentifierName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "domainOwnershipIdentifierName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentifierPropertiesInput = z.object({
  "id": z.string().describe("String representation of the identity.").nullish(),
});

const IdentifierPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IdentifierPropertiesUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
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

const IdentifierProperties = z.looseObject({
  "id": z.string().describe("String representation of the identity.").nullish(),
});

const Identifier = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of domain ownership identifier.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IdentifierProperties.describe(
    "Identifier resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IdentifierPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": IdentifierPropertiesUpdate.nullish(),
  "kind": z.string().nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "name": z.string().describe(
    "Name of the site-slot-domain-ownership-identifier (path parameter domainOwnershipIdentifierName).",
  ).optional(),
  "properties": IdentifierPropertiesInput.describe(
    "Identifier resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/domainOwnershipIdentifiers. Registered at `@swamp/azure/web-site/site-slot-domain-ownership-identifier`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-domain-ownership-identifier",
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
      description:
        "Microsoft.Web/sites/slots/domainOwnershipIdentifiers as last read from Azure",
      schema: Identifier,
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
        "A site-slot-domain-ownership-identifier found by list, named from its ARM ID",
      schema: Identifier,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-slot-domain-ownership-identifier, or converge it to the definition (PUT is idempotent).",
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
        "Description for Get domain ownership identifier for web app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-domain-ownership-identifier is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Creates a domain ownership identifier for web app, or updates an existing ownership identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Description for Deletes a domain ownership identifier for a web app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-slot-domain-ownership-identifier resources; each is stored as an item named from its ARM ID. Operations: listDomainOwnershipIdentifiersSlot.",
      arguments: z.object({
        listOperation: z.enum(["listDomainOwnershipIdentifiersSlot"]).default(
          "listDomainOwnershipIdentifiersSlot",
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
