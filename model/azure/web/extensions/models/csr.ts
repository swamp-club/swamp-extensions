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

// Auto-generated extension model for @swamp/azure/web/csr
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/csrs.
 *
 * Gets a certificate signing request by certificate name for a subscription in the specified resource group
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
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "csrs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Csr = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "name": z.string().describe("Name used to locate CSR object").nullish(),
    "distinguishedName": z.string().describe(
      "Distinguished name of certificate to be created",
    ).nullish(),
    "csrString": z.string().describe("Actual CSR string created").nullish(),
    "pfxBlob": z.string().describe("PFX certificate of created certificate")
      .nullish(),
    "password": z.string().meta({ sensitive: true }).describe("PFX password")
      .nullish(),
    "publicKeyHash": z.string().describe("Hash of the certificates public key")
      .nullish(),
    "hostingEnvironment": z.string().describe("Hosting environment").nullish(),
  }).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "name": z.string().nullish(),
    "distinguishedName": z.string().nullish(),
    "csrString": z.string().nullish(),
    "pfxBlob": z.string().nullish(),
    "password": z.string().nullish(),
    "publicKeyHash": z.string().nullish(),
    "hostingEnvironment": z.string().nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "name": z.string().nullish(),
    "distinguishedName": z.string().nullish(),
    "csrString": z.string().nullish(),
    "pfxBlob": z.string().nullish(),
    "password": z.string().nullish(),
    "publicKeyHash": z.string().nullish(),
    "hostingEnvironment": z.string().nullish(),
  }).nullish(),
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
  "name": z.string().describe("Name of the csr (path parameter name).")
    .optional(),
  "id": z.string().describe("Resource Id").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "name": z.string().describe("Name used to locate CSR object").nullish(),
    "distinguishedName": z.string().describe(
      "Distinguished name of certificate to be created",
    ).nullish(),
    "csrString": z.string().describe("Actual CSR string created").nullish(),
    "pfxBlob": z.string().describe("PFX certificate of created certificate")
      .nullish(),
    "password": z.string().meta({ sensitive: true }).describe("PFX password")
      .nullish(),
    "publicKeyHash": z.string().describe("Hash of the certificates public key")
      .nullish(),
    "hostingEnvironment": z.string().describe("Hosting environment").nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.Web/csrs. Registered at `@swamp/azure/web/csr`. */
export const model = {
  type: "@swamp/azure/web/csr",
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
      description: "Microsoft.Web/csrs as last read from Azure",
      schema: Csr,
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
        "Create the csr, or converge it to the definition (PUT is idempotent).",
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
        "Gets a certificate signing request by certificate name for a subscription in the specified resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the csr is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Creates or modifies an existing certificate signing request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the certificate signing request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
