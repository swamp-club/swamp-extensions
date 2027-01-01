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

// Auto-generated extension model for @swamp/azure/platformvalidation/cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PlatformValidation/cloudValidations/validationExecutionPlans/executionPlanRuns/validationTestRuns.
 *
 * Validation Test Run represents execution instance(s) of a Validation Test instance under execution plan.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PlatformValidation/cloudValidations/{cloudValidationName}/validationExecutionPlans/{validationExecutionPlanName}/executionPlanRuns/{executionPlanRunName}/validationTestRuns/{validationTestRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "list:listByExecutionPlanRun": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PlatformValidation/cloudValidations/{cloudValidationName}/validationExecutionPlans/{validationExecutionPlanName}/executionPlanRuns/{executionPlanRunName}/validationTestRuns",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PlatformValidation",
    "resourceType":
      "cloudValidations/validationExecutionPlans/executionPlanRuns/validationTestRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PlatformValidation/cloudValidations/{cloudValidationName}/validationExecutionPlans/{validationExecutionPlanName}/executionPlanRuns/{executionPlanRunName}/validationTestRuns/{validationTestRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudValidationName": "cloudValidationName",
      "validationExecutionPlanName": "validationExecutionPlanName",
      "executionPlanRunName": "executionPlanRunName",
      "validationTestRunName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ValidationTestPassDetails: z.ZodType = z.looseObject({
  "resultCode": z.string().describe(
    "Result code categorizing the type of pass.",
  ).nullish(),
  "testName": z.string().describe("test name which passed.").nullish(),
  "resultDetails": z.string().describe(
    "Detailed information about the passed test.",
  ).nullish(),
});

const ValidationTestFailureDetails: z.ZodType = z.looseObject({
  "errorCode": z.string().describe(
    "Error code categorizing the type of failure.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "Human-readable error message describing the failure.",
  ).nullish(),
  "details": z.string().describe("Detailed information about the failure.")
    .nullish(),
  "diagnosticInfo": z.string().describe("Additional diagnostic information.")
    .nullish(),
  "recommendedActions": z.array(z.string()).describe(
    "Suggested remediation steps for the customer.",
  ).nullish(),
});

const ValidationTestRunProperties: z.ZodType = z.looseObject({
  "status": z.string().describe("The overall status of the test run.")
    .nullish(),
  "error": ErrorDetail.describe(
    "Error details. Populated when status is Error.",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.literal("Running"), z.string()])
    .describe("The state of the test run.").nullish(),
  "startedAt": z.string().describe("The start time of the test run.").nullish(),
  "completedAt": z.string().describe("The completion time of the test run.")
    .nullish(),
  "reportedAt": z.string().describe(
    "The time at which the test run result was reported.",
  ).nullish(),
  "testId": z.string().describe(
    "The resource ID of the validation test in the validation test catalog.",
  ).nullish(),
  "inputsJson": z.string().describe(
    "Validation test run inputs json, conforming to the input contract declared by `ValidationTestInput` on the corresponding validation test.\nThis value is returned as-is in get responses, so it must not contain credentials or other secrets.",
  ).nullish(),
  "passDetails": z.array(ValidationTestPassDetails).describe(
    "Detailed pass information when the test passes.",
  ).nullish(),
  "failureDetails": z.array(ValidationTestFailureDetails).describe(
    "Detailed failure information when the test fails.",
  ).nullish(),
});

const ValidationTestRun: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ValidationTestRun").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ValidationTestRunProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "cloudValidationName": z.string().describe(
    "Path parameter cloudValidationName.",
  ).optional(),
  "validationExecutionPlanName": z.string().describe(
    "Path parameter validationExecutionPlanName.",
  ).optional(),
  "executionPlanRunName": z.string().describe(
    "Path parameter executionPlanRunName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run (path parameter validationTestRunName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.PlatformValidation/cloudValidations/validationExecutionPlans/executionPlanRuns/validationTestRuns. Registered at `@swamp/azure/platformvalidation/cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run`. */
export const model = {
  type:
    "@swamp/azure/platformvalidation/cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.PlatformValidation/cloudValidations/validationExecutionPlans/executionPlanRuns/validationTestRuns as last read from Azure",
      schema: ValidationTestRun,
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
        "A cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run found by list, named from its ARM ID",
      schema: ValidationTestRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a validation test run details",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List cloud-validation-validation-execution-plan-execution-plan-run-validation-test-run resources; each is stored as an item named from its ARM ID. Operations: listByExecutionPlanRun.",
      arguments: z.object({
        listOperation: z.enum(["listByExecutionPlanRun"]).default(
          "listByExecutionPlanRun",
        )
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
