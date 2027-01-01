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

// Auto-generated extension model for @swamp/azure/security/information-protection-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/informationProtectionPolicies.
 *
 * Information protection policy.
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
    "path":
      "/{scope}/providers/Microsoft.Security/informationProtectionPolicies/{informationProtectionPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Security/informationProtectionPolicies/{informationProtectionPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Security/informationProtectionPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "informationProtectionPolicies",
    "instancePath":
      "/{scope}/providers/Microsoft.Security/informationProtectionPolicies/{informationProtectionPolicyName}",
    "pathParams": {
      "scope": "scope",
      "informationProtectionPolicyName": "name",
    },
    "knownApiVersions": [
      "2017-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.labels",
        "2026-01-01",
        null,
      ],
      [
        "properties.informationTypes",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SensitivityLabelInput = z.object({
  "displayName": z.string().describe("The name of the sensitivity label.")
    .nullish(),
  "description": z.string().describe(
    "The description of the sensitivity label.",
  ).nullish(),
  "rank": z.enum(["None", "Low", "Medium", "High", "Critical"]).describe(
    "The rank of the sensitivity label.",
  ).nullish(),
  "order": z.number().int().describe("The order of the sensitivity label.")
    .nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether the label is enabled or not.",
  ).nullish(),
});

const InformationProtectionKeywordInput = z.object({
  "pattern": z.string().describe("The keyword pattern.").nullish(),
  "custom": z.boolean().describe(
    "Indicates whether the keyword is custom or not.",
  ).nullish(),
  "canBeNumeric": z.boolean().describe(
    "Indicates whether the keyword can be applied on numeric types or not.",
  ).nullish(),
  "excluded": z.boolean().describe(
    "Indicates whether the keyword is excluded or not.",
  ).nullish(),
});

const InformationTypeInput = z.object({
  "displayName": z.string().describe("The name of the information type.")
    .nullish(),
  "description": z.string().describe("The description of the information type.")
    .nullish(),
  "order": z.number().int().describe("The order of the information type.")
    .nullish(),
  "recommendedLabelId": z.string().describe(
    "The recommended label id to be associated with this information type.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether the information type is enabled or not.",
  ).nullish(),
  "custom": z.boolean().describe(
    "Indicates whether the information type is custom or not.",
  ).nullish(),
  "keywords": z.array(InformationProtectionKeywordInput).describe(
    "The information type keywords.",
  ).nullish(),
});

const InformationProtectionPolicyPropertiesInput = z.object({
  "labels": z.record(z.string(), SensitivityLabelInput.nullable()).describe(
    "Dictionary of sensitivity labels.",
  ).nullish(),
  "informationTypes": z.record(z.string(), InformationTypeInput.nullable())
    .describe("The sensitivity information types.").nullish(),
});

const SensitivityLabelCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "rank": z.string().nullish(),
  "order": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const InformationProtectionKeywordCreate: z.ZodType = z.object({
  "pattern": z.string().nullish(),
  "custom": z.boolean().nullish(),
  "canBeNumeric": z.boolean().nullish(),
  "excluded": z.boolean().nullish(),
});

const InformationTypeCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "order": z.number().int().nullish(),
  "recommendedLabelId": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "custom": z.boolean().nullish(),
  "keywords": z.array(InformationProtectionKeywordCreate).nullish(),
});

const InformationProtectionPolicyPropertiesCreate: z.ZodType = z.object({
  "labels": z.record(z.string(), SensitivityLabelCreate.nullable()).nullish(),
  "informationTypes": z.record(z.string(), InformationTypeCreate.nullable())
    .nullish(),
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

const SensitivityLabel = z.looseObject({
  "displayName": z.string().describe("The name of the sensitivity label.")
    .nullish(),
  "description": z.string().describe(
    "The description of the sensitivity label.",
  ).nullish(),
  "rank": z.string().describe("The rank of the sensitivity label.").nullish(),
  "order": z.number().int().describe("The order of the sensitivity label.")
    .nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether the label is enabled or not.",
  ).nullish(),
});

const InformationProtectionKeyword = z.looseObject({
  "pattern": z.string().describe("The keyword pattern.").nullish(),
  "custom": z.boolean().describe(
    "Indicates whether the keyword is custom or not.",
  ).nullish(),
  "canBeNumeric": z.boolean().describe(
    "Indicates whether the keyword can be applied on numeric types or not.",
  ).nullish(),
  "excluded": z.boolean().describe(
    "Indicates whether the keyword is excluded or not.",
  ).nullish(),
});

const InformationType = z.looseObject({
  "displayName": z.string().describe("The name of the information type.")
    .nullish(),
  "description": z.string().describe("The description of the information type.")
    .nullish(),
  "order": z.number().int().describe("The order of the information type.")
    .nullish(),
  "recommendedLabelId": z.string().describe(
    "The recommended label id to be associated with this information type.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether the information type is enabled or not.",
  ).nullish(),
  "custom": z.boolean().describe(
    "Indicates whether the information type is custom or not.",
  ).nullish(),
  "keywords": z.array(InformationProtectionKeyword).describe(
    "The information type keywords.",
  ).nullish(),
});

const InformationProtectionPolicyProperties = z.looseObject({
  "lastModifiedUtc": z.string().describe(
    "Describes the last UTC time the policy was modified.",
  ).nullish(),
  "version": z.string().describe("Describes the version of the policy.")
    .nullish(),
  "labels": z.record(z.string(), SensitivityLabel.nullable()).describe(
    "Dictionary of sensitivity labels.",
  ).nullish(),
  "informationTypes": z.record(z.string(), InformationType.nullable()).describe(
    "The sensitivity information types.",
  ).nullish(),
});

const InformationProtectionPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the information protection policy.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InformationProtectionPolicyProperties.describe(
    "Information protection policy data",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InformationProtectionPolicyPropertiesCreate.nullish(),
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
    "Resource ID this information-protection-policy applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the information-protection-policy (path parameter informationProtectionPolicyName).",
  ).optional(),
  "properties": InformationProtectionPolicyPropertiesInput.describe(
    "Information protection policy data",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/informationProtectionPolicies. Registered at `@swamp/azure/security/information-protection-policy`. */
export const model = {
  type: "@swamp/azure/security/information-protection-policy",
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
        "Microsoft.Security/informationProtectionPolicies as last read from Azure",
      schema: InformationProtectionPolicy,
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
        "A information-protection-policy found by list, named from its ARM ID",
      schema: InformationProtectionPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the information-protection-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Details of the information protection policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the information-protection-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List information-protection-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
