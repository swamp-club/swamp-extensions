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

// Auto-generated extension model for @swamp/azure/advisor/recommendation-suppression
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Advisor/recommendations/suppressions.
 *
 * The details of the snoozed or dismissed rule; for example, the duration, name, and GUID associated with the rule.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}/suppressions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}/suppressions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}/suppressions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Advisor",
    "resourceType": "recommendations/suppressions",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}/suppressions/{name}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "recommendationId": "recommendationId",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-10-01",
        null,
      ],
      [
        "properties",
        "2017-03-31",
        null,
      ],
      [
        "properties.suppressionId",
        "2017-03-31",
        null,
      ],
      [
        "properties.ttl",
        "2017-03-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SuppressionPropertiesInput = z.object({
  "suppressionId": z.string().describe("The GUID of the suppression.")
    .nullish(),
  "ttl": z.string().describe("The duration for which the suppression is valid.")
    .nullish(),
});

const SuppressionPropertiesCreate: z.ZodType = z.object({
  "suppressionId": z.string().nullish(),
  "ttl": z.string().nullish(),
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

const SuppressionProperties = z.looseObject({
  "suppressionId": z.string().describe("The GUID of the suppression.")
    .nullish(),
  "ttl": z.string().describe("The duration for which the suppression is valid.")
    .nullish(),
  "expirationTimeStamp": z.string().describe(
    "Gets or sets the expiration time stamp.",
  ).nullish(),
});

const SuppressionContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the suppression.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SuppressionProperties.describe(
    "The properties of the suppression.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SuppressionPropertiesCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this recommendation-suppression applies to (path parameter resourceUri).",
  ).optional(),
  "recommendationId": z.string().describe("Path parameter recommendationId.")
    .optional(),
  "name": z.string().describe(
    "Name of the recommendation-suppression (path parameter name).",
  ).optional(),
  "properties": SuppressionPropertiesInput.describe(
    "The properties of the suppression.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Advisor/recommendations/suppressions. Registered at `@swamp/azure/advisor/recommendation-suppression`. */
export const model = {
  type: "@swamp/azure/advisor/recommendation-suppression",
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
        "Microsoft.Advisor/recommendations/suppressions as last read from Azure",
      schema: SuppressionContract,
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
        "Create the recommendation-suppression, or converge it to the definition (PUT is idempotent).",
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
      description: "Obtains the details of a suppression.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recommendation-suppression is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Enables the activation of a snoozed or dismissed recommendation. The snoozed or dismissed attribute of a recommendation is referred to as a suppression.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
