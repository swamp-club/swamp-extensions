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

// Auto-generated extension model for @swamp/azure/help/diagnostic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Help/diagnostics.
 *
 * Diagnostic resource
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Help/diagnostics/{diagnosticsResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Help/diagnostics/{diagnosticsResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Help",
    "resourceType": "diagnostics",
    "instancePath":
      "/{scope}/providers/Microsoft.Help/diagnostics/{diagnosticsResourceName}",
    "pathParams": {
      "scope": "scope",
      "diagnosticsResourceName": "name",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
      "2023-06-01",
      "2023-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-01-preview",
        null,
      ],
      [
        "properties",
        "2023-06-01",
        null,
      ],
      [
        "properties.globalParameters",
        "2023-06-01",
        null,
      ],
      [
        "properties.insights",
        "2023-06-01",
        null,
      ],
      [
        "properties.insights[].solutionId",
        "2023-06-01",
        null,
      ],
      [
        "properties.insights[].additionalParameters",
        "2023-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiagnosticInvocationInput: z.ZodType = z.object({
  "solutionId": z.string().describe("Solution Id to invoke.").nullish(),
  "additionalParameters": z.record(z.string(), z.string().nullable()).describe(
    "Additional parameters required to invoke the solutionId.",
  ).nullish(),
});

const DiagnosticResourcePropertiesInput: z.ZodType = z.object({
  "globalParameters": z.record(z.string(), z.string().nullable()).describe(
    "Global parameters is an optional map which can be used to add key and  value to request body to improve the diagnostics results",
  ).nullish(),
  "insights": z.array(DiagnosticInvocationInput).describe(
    "SolutionIds that are needed to be invoked.",
  ).nullish(),
});

const DiagnosticInvocationCreate: z.ZodType = z.object({
  "solutionId": z.string().nullish(),
  "additionalParameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const DiagnosticResourcePropertiesCreate: z.ZodType = z.object({
  "globalParameters": z.record(z.string(), z.string().nullable()).nullish(),
  "insights": z.array(DiagnosticInvocationCreate).nullish(),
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

const DiagnosticInvocation: z.ZodType = z.looseObject({
  "solutionId": z.string().describe("Solution Id to invoke.").nullish(),
  "additionalParameters": z.record(z.string(), z.string().nullable()).describe(
    "Additional parameters required to invoke the solutionId.",
  ).nullish(),
});

const Insight: z.ZodType = z.looseObject({
  "id": z.string().describe("Article id.").nullish(),
  "title": z.string().describe("This insight's title.").nullish(),
  "results": z.string().describe("Detailed result content.").nullish(),
  "importanceLevel": z.string().describe("Importance level of the insight.")
    .nullish(),
});

const ErrorSchema: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "type": z.string().describe(
    "Service specific error type which serves as additional context for the error herein.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorSchema)).describe(
    "An array of additional nested error response info objects, as described by this contract.",
  ).nullish(),
});

const Diagnostic: z.ZodType = z.looseObject({
  "solutionId": z.string().describe("Solution Id").nullish(),
  "status": z.string().describe(
    "Denotes the status of the diagnostic resource.",
  ).nullish(),
  "insights": z.array(Insight).describe(
    "The problems (if any) detected by this insight.",
  ).nullish(),
  "error": ErrorSchema.describe("Error definition.").nullish(),
});

const DiagnosticResourceProperties: z.ZodType = z.looseObject({
  "globalParameters": z.record(z.string(), z.string().nullable()).describe(
    "Global parameters is an optional map which can be used to add key and  value to request body to improve the diagnostics results",
  ).nullish(),
  "insights": z.array(DiagnosticInvocation).describe(
    "SolutionIds that are needed to be invoked.",
  ).nullish(),
  "acceptedAt": z.string().describe("Diagnostic Request Accepted time.")
    .nullish(),
  "provisioningState": z.string().describe("Status of diagnostic provisioning.")
    .nullish(),
  "diagnostics": z.array(Diagnostic).describe("Array of Diagnostics.")
    .nullish(),
});

const DiagnosticResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Unique resource name for insight resources")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiagnosticResourceProperties.describe(
    "Diagnostic Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DiagnosticResourcePropertiesCreate.nullish(),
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
    "Resource ID this diagnostic applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the diagnostic (path parameter diagnosticsResourceName).",
  ).optional(),
  "properties": DiagnosticResourcePropertiesInput.describe(
    "Diagnostic Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Help/diagnostics. Registered at `@swamp/azure/help/diagnostic`. */
export const model = {
  type: "@swamp/azure/help/diagnostic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description: "Added: scope, name, properties",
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
      description: "Microsoft.Help/diagnostics as last read from Azure",
      schema: DiagnosticResource,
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
        "Create the diagnostic, or converge it to the definition (PUT is idempotent).",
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
        "Get the diagnostics using the 'diagnosticsResourceName' you chose while creating the diagnostic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the diagnostic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
