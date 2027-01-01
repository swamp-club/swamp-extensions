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

// Auto-generated extension model for @swamp/azure/resources/built-in-template-spec-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/builtInTemplateSpecs/versions.
 *
 * Gets a Template Spec version from a specific built-in Template Spec.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Resources/builtInTemplateSpecs/{templateSpecName}/versions/{templateSpecVersion}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
    ],
  },
  "list:listBuiltIns": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Resources/builtInTemplateSpecs/{templateSpecName}/versions",
    "lro": false,
    "query": [],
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
    "resourceType": "builtInTemplateSpecs/versions",
    "instancePath":
      "/providers/Microsoft.Resources/builtInTemplateSpecs/{templateSpecName}/versions/{templateSpecVersion}",
    "pathParams": {
      "templateSpecName": "templateSpecName",
      "templateSpecVersion": "name",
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

const LinkedTemplateArtifact = z.looseObject({
  "path": z.string().describe(
    "A filesystem safe relative path of the artifact.",
  ).nullish(),
  "template": z.unknown().describe("The Azure Resource Manager template.")
    .nullish(),
});

const TemplateSpecVersionProperties = z.looseObject({
  "description": z.string().describe("Template Spec version description.")
    .nullish(),
  "linkedTemplates": z.array(LinkedTemplateArtifact).describe(
    "An array of linked template artifacts.",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The version metadata. Metadata is an open-ended object and is typically a collection of key-value pairs.",
  ).nullish(),
  "mainTemplate": z.unknown().describe(
    "The main Azure Resource Manager template content.",
  ).nullish(),
  "uiFormDefinition": z.unknown().describe(
    "The Azure Resource Manager template UI definition content.",
  ).nullish(),
});

const TemplateSpecVersion = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the Template Spec Version. It must match the location of the parent Template Spec.",
  ).nullish(),
  "properties": TemplateSpecVersionProperties.describe(
    "Template Spec Version properties.",
  ).nullish(),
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
  "templateSpecName": z.string().describe("Path parameter templateSpecName.")
    .optional(),
  "name": z.string().describe(
    "Name of the built-in-template-spec-version (path parameter templateSpecVersion).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Resources/builtInTemplateSpecs/versions. Registered at `@swamp/azure/resources/built-in-template-spec-version`. */
export const model = {
  type: "@swamp/azure/resources/built-in-template-spec-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: templateSpecName, name",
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
        "Microsoft.Resources/builtInTemplateSpecs/versions as last read from Azure",
      schema: TemplateSpecVersion,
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
        "A built-in-template-spec-version found by list, named from its ARM ID",
      schema: TemplateSpecVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a Template Spec version from a specific built-in Template Spec.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the built-in-template-spec-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List built-in-template-spec-version resources; each is stored as an item named from its ARM ID. Operations: listBuiltIns.",
      arguments: z.object({
        listOperation: z.enum(["listBuiltIns"]).default("listBuiltIns")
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
