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

// Auto-generated extension model for @swamp/azure/managementpartner/partner
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagementPartner/partners.
 *
 * Get the management partner using the partnerId, objectId and tenantId.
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
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/providers/Microsoft.ManagementPartner/partners/{partnerId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.ManagementPartner/partners/{partnerId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.ManagementPartner/partners/{partnerId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.ManagementPartner/partners/{partnerId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-02-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagementPartner",
    "resourceType": "partners",
    "instancePath":
      "/providers/Microsoft.ManagementPartner/partners/{partnerId}",
    "pathParams": {
      "partnerId": "name",
    },
    "knownApiVersions": [
      "2018-02-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PartnerProperties = z.looseObject({
  "partnerId": z.string().describe("This is the partner id").nullish(),
  "partnerName": z.string().describe("This is the partner name").nullish(),
  "tenantId": z.string().describe("This is the tenant id.").nullish(),
  "objectId": z.string().describe("This is the object id.").nullish(),
  "version": z.number().int().describe("This is the version.").nullish(),
  "updatedTime": z.string().describe(
    "This is the DateTime when the partner was updated.",
  ).nullish(),
  "createdTime": z.string().describe(
    "This is the DateTime when the partner was created.",
  ).nullish(),
  "state": z.string().describe("This is the partner state").nullish(),
});

const PartnerResponse = z.looseObject({
  "etag": z.number().int().describe("Type of the partner").nullish(),
  "id": z.string().describe("Identifier of the partner").nullish(),
  "name": z.string().describe("Name of the partner").nullish(),
  "properties": PartnerProperties.describe("Properties of the partner")
    .nullish(),
  "type": z.string().describe(
    'Type of resource. "Microsoft.ManagementPartner/partners"',
  ).nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = {};

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = {};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe("Name of the partner (path parameter partnerId).")
    .optional(),
});

/** Swamp extension model for Microsoft.ManagementPartner/partners. Registered at `@swamp/azure/managementpartner/partner`. */
export const model = {
  type: "@swamp/azure/managementpartner/partner",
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
        "Microsoft.ManagementPartner/partners as last read from Azure",
      schema: PartnerResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner, or converge it to the definition (PUT is idempotent).",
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
        "Get the management partner using the partnerId, objectId and tenantId.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the management partner for the objectId and tenantId.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the management partner for the objectId and tenantId.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
