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

// Auto-generated extension model for @swamp/azure/billingtrust/assessment-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingTrust/assessments/rules.
 *
 * A rule within an assessment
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/rules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingTrust",
    "resourceType": "assessments/rules",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/rules/{ruleName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-03-17-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RulePropertiesInput: z.ZodType = z.looseObject({});

const ExternalIdInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Identifier type. Currently `DUNS` is supported.",
  ),
  "value": z.string().describe(
    "Identifier value (e.g. the DUNS number string).",
  ),
});

const DomainEntryCreate: z.ZodType = z.object({
  "domainNames": z.array(z.string()).nullish(),
  "tenantId": z.string().nullish(),
});

const EduQualificationRulePropertiesCreate: z.ZodType = z.object({
  "kind": z.literal("eduQualification"),
  "domains": z.array(DomainEntryCreate).nullish(),
  "supplementalDocuments": z.array(z.string()).nullish(),
});

const ExternalIdCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const BusinessVerificationRulePropertiesCreate: z.ZodType = z.object({
  "kind": z.literal("businessVerification"),
  "externalId": ExternalIdCreate.nullish(),
  "supplementalDocuments": z.array(z.string()).nullish(),
});

const RulePropertiesCreate: z.ZodType = z.union([
  EduQualificationRulePropertiesCreate,
  BusinessVerificationRulePropertiesCreate,
  z.object({}),
]);

const ExternalIdUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const RuleProperties: z.ZodType = z.looseObject({
  "kind": z.string().describe(
    "The kind of rule. Acts as a discriminator for kind-specific properties.",
  ).nullish(),
  "evaluationState": z.string().describe(
    "The evaluation state of the rule. Server-managed.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "Error information when evaluationState is `failed` or `actionRequired`. Server-managed.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the resource").nullish(),
});

const Rule: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the rule. Rules are created by the service when the parent assessment is created — the available rule names are determined by the assessment template. Names start with an alphanumeric character and may contain letters, digits, underscores, and hyphens.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RuleProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("eduQualification"),
    "supplementalDocuments": z.array(z.string()).nullish(),
  }),
  z.object({
    "kind": z.literal("businessVerification"),
    "externalId": ExternalIdUpdate.nullish(),
    "supplementalDocuments": z.array(z.string()).nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = [];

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
  "resourceUri": z.string().describe(
    "Resource ID this assessment-rule applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the assessment-rule (path parameter ruleName).",
  ).optional(),
  "properties": RulePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.union([
    z.string(),
    z.literal("eduQualification"),
    z.literal("businessVerification"),
  ]).describe(
    "The kind of rule. Acts as a discriminator for per-kind patchable fields. Must match the existing rule's kind; PATCH cannot mutate kind. Known values: eduQualification, businessVerification.",
  ).nullish(),
  "supplementalDocuments": z.array(z.string()).describe(
    "References to supplemental documents (eduQualification rules only; only settable when evaluationState == actionRequired).",
  ).nullish(),
  "externalId": ExternalIdInput.describe(
    "Optional external-registry identifier (e.g. DUNS) used to disambiguate ambiguous verification matches.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BillingTrust/assessments/rules. Registered at `@swamp/azure/billingtrust/assessment-rule`. */
export const model = {
  type: "@swamp/azure/billingtrust/assessment-rule",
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
        "Microsoft.BillingTrust/assessments/rules as last read from Azure",
      schema: Rule,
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
      description: "A assessment-rule found by list, named from its ARM ID",
      schema: Rule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Rule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a Rule. The PATCH body is discriminated by `kind` and must match the existing rule's kind. For `eduQualification` rules, only `supplementalDocuments` is patchable, and only when `evaluationState == actionRequired`. For `businessVerification` rules, the patchable fields are `supplementalDocuments` and `externalId`, and only when `evaluationState` is `pending` or `actionRequired`. All other field/state combinations are rejected with 400 InvalidParameterValue or 409 RuleNotActionable.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List assessment-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
