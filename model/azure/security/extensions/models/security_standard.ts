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

// Auto-generated extension model for @swamp/azure/security/security-standard
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityStandards.
 *
 * Security Standard on a resource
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
      "/{scope}/providers/Microsoft.Security/securityStandards/{standardId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Security/securityStandards/{standardId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Security/securityStandards/{standardId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/securityStandards",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityStandards",
    "instancePath":
      "/{scope}/providers/Microsoft.Security/securityStandards/{standardId}",
    "pathParams": {
      "scope": "scope",
      "standardId": "name",
    },
    "knownApiVersions": [
      "2024-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PartialAssessmentPropertiesInput = z.object({
  "assessmentKey": z.string().describe("The assessment key").nullish(),
});

const StandardMetadataInput = z.object({});

const SecurityStandardPropertiesInput = z.object({
  "displayName": z.string().describe(
    "Display name of the standard, equivalent to the standardId",
  ).nullish(),
  "description": z.string().describe("Description of the standard").nullish(),
  "assessments": z.array(PartialAssessmentPropertiesInput).describe(
    "List of assessment keys to apply to standard scope.",
  ).nullish(),
  "cloudProviders": z.array(z.string()).describe(
    "List of all standard supported clouds.",
  ).nullish(),
  "policySetDefinitionId": z.string().describe(
    "The policy set definition id associated with the standard.",
  ).nullish(),
  "metadata": StandardMetadataInput.describe("The security standard metadata.")
    .nullish(),
});

const PartialAssessmentPropertiesCreate: z.ZodType = z.object({
  "assessmentKey": z.string().nullish(),
});

const StandardMetadataCreate: z.ZodType = z.object({});

const SecurityStandardPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "assessments": z.array(PartialAssessmentPropertiesCreate).nullish(),
  "cloudProviders": z.array(z.string()).nullish(),
  "policySetDefinitionId": z.string().nullish(),
  "metadata": StandardMetadataCreate.nullish(),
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

const PartialAssessmentProperties = z.looseObject({
  "assessmentKey": z.string().describe("The assessment key").nullish(),
});

const StandardMetadata = z.looseObject({
  "createdBy": z.string().describe("Standard Created by object id (GUID)")
    .nullish(),
  "createdOn": z.string().describe("Standard creation date").nullish(),
  "lastUpdatedBy": z.string().describe(
    "Standard last updated by object id (GUID)",
  ).nullish(),
  "lastUpdatedOn": z.string().describe("Standard last update date").nullish(),
});

const SecurityStandardProperties = z.looseObject({
  "displayName": z.string().describe(
    "Display name of the standard, equivalent to the standardId",
  ).nullish(),
  "standardType": z.string().describe(
    "Standard type (Custom or Default or Compliance only currently)",
  ).nullish(),
  "description": z.string().describe("Description of the standard").nullish(),
  "assessments": z.array(PartialAssessmentProperties).describe(
    "List of assessment keys to apply to standard scope.",
  ).nullish(),
  "cloudProviders": z.array(z.string()).describe(
    "List of all standard supported clouds.",
  ).nullish(),
  "policySetDefinitionId": z.string().describe(
    "The policy set definition id associated with the standard.",
  ).nullish(),
  "metadata": StandardMetadata.describe("The security standard metadata.")
    .nullish(),
});

const SecurityStandard = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The Security Standard key - unique key for the standard type",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityStandardProperties.describe(
    "Properties of a security standard",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityStandardPropertiesCreate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this security-standard applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the security-standard (path parameter standardId).",
  ).optional(),
  "properties": SecurityStandardPropertiesInput.describe(
    "Properties of a security standard",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/securityStandards. Registered at `@swamp/azure/security/security-standard`. */
export const model = {
  type: "@swamp/azure/security/security-standard",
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
        "Microsoft.Security/securityStandards as last read from Azure",
      schema: SecurityStandard,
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
      description: "A security-standard found by list, named from its ARM ID",
      schema: SecurityStandard,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the security-standard, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific security standard for the requested scope by standardId",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-standard is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a security standard over a given scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List security-standard resources; each is stored as an item named from its ARM ID. Operations: list.",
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
