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

// Auto-generated extension model for @swamp/azure/costmanagement/showback-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/showbackRules.
 *
 * Gets the showback rule by rule name.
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
  dropKeys,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/showbackRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/showbackRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "showbackRules",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/showbackRules/{ruleName}",
    "pathParams": {
      "billingAccountId": "billingAccountId",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ScopeInput: z.ZodType = z.object({
  "id": z.string().describe("Scope id").nullish(),
  "name": z.string().describe("Scope name").nullish(),
  "type": z.string().describe("Scope type").nullish(),
  "childScope": z.lazy(() => ScopeInput).describe("The Scope model definition")
    .nullish(),
});

const ShowbackRulePropertiesInput: z.ZodType = z.looseObject({
  "description": z.string().describe("Description of a showback rule.")
    .nullish(),
  "status": z.string().describe(
    "The current status of the showback rule. Known values: NotActive, Active.",
  ).nullish(),
  "scopes": z.array(ScopeInput).describe("List of authorized assigned scopes.")
    .nullish(),
  "ruleType": z.string().describe(
    "The rule type of the showback rule solution. Known values: CustomPrice, CostAllocation.",
  ),
});

const ScopeCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "childScope": z.lazy(() => ScopeCreate).nullish(),
});

const MarkupCreate: z.ZodType = z.object({
  "percentage": z.string().nullish(),
});

const CustomPriceDetailsCreate: z.ZodType = z.object({
  "pricesheet": z.string().nullish(),
  "benefits": z.array(z.string()).nullish(),
  "markups": z.array(MarkupCreate).nullish(),
});

const CustomPriceDetailsKindCreate: z.ZodType = z.preprocess(
  dropKeys(["version", "creationTime", "deprecationTime", "modificationTime"]),
  z.looseObject({
    "description": z.string().nullish(),
    "status": z.string().nullish(),
    "scopes": z.array(ScopeCreate).nullish(),
    "ruleType": z.literal("CustomPrice"),
    "details": CustomPriceDetailsCreate.nullish(),
  }),
);

const CostAllocationDetailsCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const CostAllocationDetailsKindCreate: z.ZodType = z.preprocess(
  dropKeys(["version", "creationTime", "deprecationTime", "modificationTime"]),
  z.looseObject({
    "description": z.string().nullish(),
    "status": z.string().nullish(),
    "scopes": z.array(ScopeCreate).nullish(),
    "ruleType": z.literal("CostAllocation"),
    "details": CostAllocationDetailsCreate.nullish(),
  }),
);

const ShowbackRulePropertiesCreate: z.ZodType = z.union([
  CustomPriceDetailsKindCreate,
  CostAllocationDetailsKindCreate,
  z.object({
    "description": z.string().nullish(),
    "status": z.string().nullish(),
    "scopes": z.array(ScopeCreate).nullish(),
    "ruleType": z.string().nullish(),
  }),
]);

const Scope: z.ZodType = z.looseObject({
  "id": z.string().describe("Scope id").nullish(),
  "name": z.string().describe("Scope name").nullish(),
  "type": z.string().describe("Scope type").nullish(),
  "childScope": z.lazy(() => Scope).describe("The Scope model definition")
    .nullish(),
});

const ShowbackRuleProperties: z.ZodType = z.looseObject({
  "description": z.string().describe("Description of a showback rule.")
    .nullish(),
  "status": z.string().describe("The current status of the showback rule.")
    .nullish(),
  "version": z.number().int().describe("The current version of showback rule.")
    .nullish(),
  "scopes": z.array(Scope).describe("List of authorized assigned scopes.")
    .nullish(),
  "creationTime": z.string().describe(
    "The time when the showback rule was created.",
  ).nullish(),
  "deprecationTime": z.string().describe(
    "The current time when showback rule was deprecate.",
  ).nullish(),
  "modificationTime": z.string().describe(
    "The current status when showback rule was modified.",
  ).nullish(),
  "ruleType": z.string().describe(
    "The rule type of the showback rule solution.",
  ).nullish(),
});

const ShowbackRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Rule id").nullish(),
  "name": z.string().describe("Rule name").nullish(),
  "type": z.string().describe("Rule type").nullish(),
  "properties": ShowbackRuleProperties.describe("Showback rule properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ShowbackRulePropertiesCreate.nullish(),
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
  "billingAccountId": z.string().describe("Path parameter billingAccountId.")
    .optional(),
  "name": z.string().describe(
    "Name of the showback-rule (path parameter ruleName).",
  ).optional(),
  "properties": ShowbackRulePropertiesInput.describe("Showback rule properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/showbackRules. Registered at `@swamp/azure/costmanagement/showback-rule`. */
export const model = {
  type: "@swamp/azure/costmanagement/showback-rule",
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
        "Microsoft.CostManagement/showbackRules as last read from Azure",
      schema: ShowbackRule,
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
        "Create the showback-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the showback rule by rule name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the showback-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
