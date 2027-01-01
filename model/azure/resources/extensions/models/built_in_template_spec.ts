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

// Auto-generated extension model for @swamp/azure/resources/built-in-template-spec
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/builtInTemplateSpecs.
 *
 * Gets a built-in Template Spec with a given name.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Resources/builtInTemplateSpecs/{templateSpecName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "builtInTemplateSpecs",
    "instancePath":
      "/providers/Microsoft.Resources/builtInTemplateSpecs/{templateSpecName}",
    "pathParams": {
      "templateSpecName": "name",
    },
    "knownApiVersions": [
      "2022-02-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const TemplateSpecVersionInfo = z.looseObject({
  "description": z.string().describe("Template Spec version description.")
    .nullish(),
  "timeCreated": z.string().describe(
    "The timestamp of when the version was created.",
  ).nullish(),
  "timeModified": z.string().describe(
    "The timestamp of when the version was last modified.",
  ).nullish(),
});

const TemplateSpecProperties = z.looseObject({
  "description": z.string().describe("Template Spec description.").nullish(),
  "displayName": z.string().describe("Template Spec display name.").nullish(),
  "metadata": z.unknown().describe(
    "The Template Spec metadata. Metadata is an open-ended object and is typically a collection of key-value pairs.",
  ).nullish(),
  "versions": z.record(z.string(), TemplateSpecVersionInfo.nullable()).describe(
    "High-level information about the versions within this Template Spec. The keys are the version names. Only populated if the $expand query parameter is set to 'versions'.",
  ).nullish(),
});

const TemplateSpec = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the Template Spec. It cannot be changed after Template Spec creation. It must be one of the supported Azure locations.",
  ).nullish(),
  "properties": TemplateSpecProperties.describe("Template Spec properties.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the built-in-template-spec (path parameter templateSpecName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Resources/builtInTemplateSpecs. Registered at `@swamp/azure/resources/built-in-template-spec`. */
export const model = {
  type: "@swamp/azure/resources/built-in-template-spec",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.Resources/builtInTemplateSpecs as last read from Azure",
      schema: TemplateSpec,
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
    get: {
      description: "Gets a built-in Template Spec with a given name.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Allows for expansion of additional Template Spec details in the response. Optional. Known values: versions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the built-in-template-spec is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Allows for expansion of additional Template Spec details in the response. Optional. Known values: versions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
