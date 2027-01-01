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

// Auto-generated extension model for @swamp/azure/security/sensitivity-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/sensitivitySettings.
 *
 * Data sensitivity settings for sensitive data discovery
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/providers/Microsoft.Security/sensitivitySettings/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Security/sensitivitySettings/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Security/sensitivitySettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "sensitivitySettings",
    "instancePath": "/providers/Microsoft.Security/sensitivitySettings/current",
    "pathParams": {},
    "knownApiVersions": [
      "2023-02-15-preview",
    ],
    "fieldVersions": [
      [
        "sensitiveInfoTypesIds",
        "2026-01-01",
        null,
      ],
      [
        "sensitivityThresholdLabelOrder",
        "2026-01-01",
        null,
      ],
      [
        "sensitivityThresholdLabelId",
        "2026-01-01",
        null,
      ],
    ],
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

const Label = z.looseObject({
  "name": z.string().describe("The display name of the label").nullish(),
  "id": z.string().describe("The ID of the label").nullish(),
  "order": z.number().describe(
    "Labels are ordered by sensitivity level. The higher the order of the label, the more sensitive it is.",
  ).nullish(),
});

const InfoType = z.looseObject({
  "name": z.string().describe("Display name of the info type").nullish(),
  "id": z.string().describe("Id of the info type").nullish(),
  "description": z.string().describe("Description of the info type").nullish(),
});

const BuiltInInfoType = z.looseObject({
  "name": z.string().describe("Display name of the info type").nullish(),
  "id": z.string().describe("Id of the info type").nullish(),
  "type": z.string().describe("Category of the built-in info type").nullish(),
});

const GetSensitivitySettingsResponsePropertiesMipInformation = z.looseObject({
  "mipIntegrationStatus": z.string().describe(
    "Microsoft information protection integration status",
  ).nullish(),
  "labels": z.array(Label).describe(
    "List of Microsoft information protection sensitivity labels",
  ).nullish(),
  "customInfoTypes": z.array(InfoType).describe(
    "List of custom user-defined information types",
  ).nullish(),
  "builtInInfoTypes": z.array(BuiltInInfoType).describe(
    "List of pre-configured sensitive information types",
  ).nullish(),
});

const GetSensitivitySettingsResponseProperties = z.looseObject({
  "sensitiveInfoTypesIds": z.array(z.string()).describe(
    "List of selected sensitive info types' IDs.",
  ).nullish(),
  "sensitivityThresholdLabelOrder": z.number().describe(
    "The order of the sensitivity threshold label. Any label at or above this order will be considered sensitive. If set to -1, sensitivity by labels is turned off",
  ).nullish(),
  "sensitivityThresholdLabelId": z.string().describe(
    "The id of the sensitivity threshold label. Any label at or above this rank will be considered sensitive.",
  ).nullish(),
  "mipInformation": GetSensitivitySettingsResponsePropertiesMipInformation
    .describe(
      "Microsoft information protection built-in and custom information types, labels, and integration status.",
    ).nullish(),
});

const GetSensitivitySettingsResponse = z.looseObject({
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
  "properties": GetSensitivitySettingsResponseProperties.describe(
    "The sensitivity settings properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sensitiveInfoTypesIds": z.array(z.string()).nullish(),
  "sensitivityThresholdLabelOrder": z.number().nullish(),
  "sensitivityThresholdLabelId": z.string().nullish(),
});

const REQUIRED: string[] = ["sensitiveInfoTypesIds"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),

  "sensitiveInfoTypesIds": z.array(z.string()).describe(
    "List of selected sensitive info types' IDs.",
  ).nullish(),
  "sensitivityThresholdLabelOrder": z.number().describe(
    "The order of the sensitivity threshold label. Any label at or above this order will be considered sensitive. If set to -1, sensitivity by labels is turned off",
  ).nullish(),
  "sensitivityThresholdLabelId": z.string().describe(
    "The id of the sensitivity threshold label. Any label at or above this rank will be considered sensitive.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/sensitivitySettings. Registered at `@swamp/azure/security/sensitivity-setting`. */
export const model = {
  type: "@swamp/azure/security/sensitivity-setting",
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
        "Microsoft.Security/sensitivitySettings as last read from Azure",
      schema: GetSensitivitySettingsResponse,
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
      description: "A sensitivity-setting found by list, named from its ARM ID",
      schema: GetSensitivitySettingsResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sensitivity-setting, or converge it to the definition (PUT is idempotent).",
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
        "Gets data sensitivity settings for sensitive data discovery",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sensitivity-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List sensitivity-setting resources; each is stored as an item named from its ARM ID. Operations: list.",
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
