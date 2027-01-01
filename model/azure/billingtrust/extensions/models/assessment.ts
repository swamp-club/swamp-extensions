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

// Auto-generated extension model for @swamp/azure/billingtrust/assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingTrust/assessments.
 *
 * A billing trust assessment. An assessment runs a set of rules to evaluate trust attributes of a billing account. The assessment is a singleton per parent resource and is always named 'default'. Re-issuing PUT with the same `assessmentType` is idempotent; changing `assessmentType` after the assessment exists is not supported.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default",
    "lro": true,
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
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.BillingTrust/assessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-17-preview",
    ],
  },
  "listUploadToken": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default/listUploadToken",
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
    "resourceType": "assessments",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.BillingTrust/assessments/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2026-03-17-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const InitialRuleValueBaseInput: z.ZodType = z.looseObject({
  "kind": z.string().describe(
    "The kind of rule to initialize Known values: eduQualification, businessVerification.",
  ),
});

const AssessmentPropertiesInput: z.ZodType = z.object({
  "assessmentType": z.string().describe(
    "The name of the assessment template whose rules will be evaluated (e.g. 'Edu'). Immutable after creation. Known values: Edu, BusinessVerification, PayeeEnrollment, PayeeProfile. Set at create; cannot change.",
  ),
  "initialValues": z.array(InitialRuleValueBaseInput).describe(
    "Optional initial values applied to the rules created with this assessment. Write-only — these values are routed to the per-kind rules and are not returned on read. Set at create; cannot change.",
  ).nullish(),
});

const DomainEntryCreate: z.ZodType = z.object({
  "domainNames": z.array(z.string()).nullish(),
  "tenantId": z.string().nullish(),
});

const EduInitialValueCreate: z.ZodType = z.object({
  "kind": z.literal("eduQualification"),
  "domains": z.array(DomainEntryCreate).nullish(),
});

const InitialRuleValueBaseCreate: z.ZodType = z.union([
  EduInitialValueCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const AssessmentPropertiesCreate: z.ZodType = z.object({
  "assessmentType": z.string().nullish(),
  "initialValues": z.array(InitialRuleValueBaseCreate).nullish(),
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

const InitialRuleValueBase: z.ZodType = z.looseObject({
  "kind": z.string().describe("The kind of rule to initialize").nullish(),
});

const AssessmentProperties: z.ZodType = z.looseObject({
  "assessmentType": z.string().describe(
    "The name of the assessment template whose rules will be evaluated (e.g. 'Edu'). Immutable after creation.",
  ).nullish(),
  "evaluationState": z.string().describe(
    "The aggregated evaluation state of all active rules within this assessment",
  ).nullish(),
  "nextEvaluation": z.string().describe(
    "The next scheduled re-evaluation of this assessment. Only present when one or more rules in this assessment have a configured recurrence.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "Error information when evaluationState is failed",
  ).nullish(),
  "initialValues": z.array(InitialRuleValueBase).describe(
    "Optional initial values applied to the rules created with this assessment. Write-only — these values are routed to the per-kind rules and are not returned on read.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the resource").nullish(),
});

const Assessment: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the assessment. Must be 'default'.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AssessmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AssessmentPropertiesCreate.nullish(),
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
    "Resource ID this assessment applies to (path parameter resourceUri).",
  ).optional(),
  "properties": AssessmentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BillingTrust/assessments. Registered at `@swamp/azure/billingtrust/assessment`. */
export const model = {
  type: "@swamp/azure/billingtrust/assessment",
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
      description: "Microsoft.BillingTrust/assessments as last read from Azure",
      schema: Assessment,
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
      description: "A assessment found by list, named from its ARM ID",
      schema: Assessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Assessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete an assessment. Long-running operation — returns 202 + 204 + default with `Azure-AsyncOperation` (preferred) and `Location` polling headers.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listUploadToken": {
      description:
        "Request a time-bound, principal-bound upload token for supplemental document uploads.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUploadToken"],
          "listUploadToken",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
