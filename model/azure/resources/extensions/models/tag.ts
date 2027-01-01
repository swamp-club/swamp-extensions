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

// Auto-generated extension model for @swamp/azure/resources/tag
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/tags.
 *
 * Wrapper resource for tags API requests and responses.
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
    "path": "/{scope}/providers/Microsoft.Resources/tags/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Resources/tags/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/{scope}/providers/Microsoft.Resources/tags/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.Resources/tags/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "tags",
    "instancePath": "/{scope}/providers/Microsoft.Resources/tags/default",
    "pathParams": {
      "scope": "scope",
    },
    "knownApiVersions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TagsInput = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of <string>",
  ).nullish(),
});

const TagsCreate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const TagsUpdate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const Tags = z.looseObject({
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of <string>",
  ).nullish(),
});

const TagsResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Tags.describe("The set of tags.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TagsCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "operation": z.string().nullish(),
  "properties": TagsUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "scope": z.string().describe(
    "Resource ID this tag applies to (path parameter scope).",
  ).optional(),
  "properties": TagsInput.describe("The set of tags.").nullish(),
  "operation": z.string().describe(
    "The operation type for the patch API. Known values: Replace, Merge, Delete.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Resources/tags. Registered at `@swamp/azure/resources/tag`. */
export const model = {
  type: "@swamp/azure/resources/tag",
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
      description: "Microsoft.Resources/tags as last read from Azure",
      schema: TagsResource,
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
        "Create the tag, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the entire set of tags on a resource or subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the tag is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This operation allows replacing, merging or selectively deleting tags on the specified resource or subscription. The specified entity can have a maximum of 50 tags at the end of the operation. The 'replace' option replaces the entire set of existing tags with a new set. The 'merge' option allows adding tags with new names and updating the values of tags with existing names. The 'delete' option allows selectively deleting tags based on given names or name/value pairs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the entire set of tags on a resource or subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
