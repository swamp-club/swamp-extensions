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

// Auto-generated extension model for @swamp/azure/help/troubleshooter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Help/troubleshooters.
 *
 * Troubleshooter response.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "continue": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}/continue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "stepId",
        "wire": "stepId",
      },
      {
        "arg": "responses",
        "wire": "responses",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "end": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}/end",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}/restart",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Help",
    "resourceType": "troubleshooters",
    "instancePath":
      "/{scope}/providers/Microsoft.Help/troubleshooters/{troubleshooterName}",
    "pathParams": {
      "scope": "scope",
      "troubleshooterName": "name",
    },
    "knownApiVersions": [
      "2024-03-01-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TroubleshooterInstancePropertiesInput: z.ZodType = z.object({
  "solutionId": z.string().describe(
    "Solution Id to identify single troubleshooter.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Client input parameters to run Troubleshooter Resource",
  ).nullish(),
});

const TroubleshooterInstancePropertiesCreate: z.ZodType = z.object({
  "solutionId": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const TroubleshooterResponseInput: z.ZodType = z.object({
  "questionId": z.string().describe("id of the question.").nullish(),
  "questionType": z.string().describe(
    "Type of Question Known values: RadioButton, Dropdown, TextInput, MultiLineInfoBox, DateTimePicker, MultiSelect.",
  ).nullish(),
  "response": z.string().describe(
    "Response key for SingleInput. For Multi-line test/open ended question it is free form text",
  ).nullish(),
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

const ResponseValidationProperties: z.ZodType = z.looseObject({
  "regex": z.string().describe("Regex used for the input validation.")
    .nullish(),
  "validationScope": z.string().describe("Validation scope").nullish(),
  "isRequired": z.boolean().describe("Default True").nullish(),
  "validationErrorMessage": z.string().describe("Validation Error Message.")
    .nullish(),
  "maxLength": z.number().int().describe("Max text input (open Ended Text).")
    .nullish(),
});

const ResponseOption: z.ZodType = z.looseObject({
  "key": z.string().describe("Unique string.").nullish(),
  "value": z.string().describe("Option description").nullish(),
});

const StepInput: z.ZodType = z.looseObject({
  "questionId": z.string().describe("Use Index as QuestionId.").nullish(),
  "questionType": z.string().describe("Type of Question").nullish(),
  "questionTitle": z.string().describe("Question title").nullish(),
  "questionContent": z.string().describe("User question content.").nullish(),
  "questionContentType": z.string().describe("Default is Text.").nullish(),
  "responseHint": z.string().describe("Place holder text for response hints.")
    .nullish(),
  "recommendedOption": z.string().describe("Result of Automate step.")
    .nullish(),
  "selectedOptionValue": z.string().describe(
    "Text of response that was selected.",
  ).nullish(),
  "responseValidationProperties": ResponseValidationProperties.describe(
    "Troubleshooter step input response validation properties",
  ).nullish(),
  "responseOptions": z.array(ResponseOption).nullish(),
});

const AutomatedCheckResult: z.ZodType = z.looseObject({
  "version": z.string().describe("Version for automated check result")
    .nullish(),
  "status": z.string().describe("Status for automated check result").nullish(),
  "result": z.string().describe("Insight Article Content").nullish(),
  "type": z.string().describe("Type of Result.").nullish(),
});

const Insight: z.ZodType = z.looseObject({
  "id": z.string().describe("Article id.").nullish(),
  "title": z.string().describe("This insight's title.").nullish(),
  "results": z.string().describe("Detailed result content.").nullish(),
  "importanceLevel": z.string().describe("Importance level of the insight.")
    .nullish(),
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

const Step: z.ZodType = z.looseObject({
  "id": z.string().describe("Unique step id.").nullish(),
  "title": z.string().describe("Step title.").nullish(),
  "description": z.string().describe("Step description.").nullish(),
  "guidance": z.string().describe("Get or sets the Step guidance.").nullish(),
  "executionStatus": z.string().describe(
    "Status of Troubleshooter Step execution.",
  ).nullish(),
  "executionStatusDescription": z.string().describe(
    "This field has more detailed status description of the execution status.",
  ).nullish(),
  "type": z.string().describe("Type of Troubleshooting step.").nullish(),
  "isLastStep": z.boolean().describe("is this last step of the workflow.")
    .nullish(),
  "inputs": z.array(StepInput).nullish(),
  "automatedCheckResults": AutomatedCheckResult.describe(
    "Only for AutomatedStep type",
  ).nullish(),
  "insights": z.array(Insight).nullish(),
  "error": ErrorDetail.describe("The error detail.").nullish(),
});

const TroubleshooterInstanceProperties: z.ZodType = z.looseObject({
  "solutionId": z.string().describe(
    "Solution Id to identify single troubleshooter.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Client input parameters to run Troubleshooter Resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Status of troubleshooter provisioning.",
  ).nullish(),
  "steps": z.array(Step).describe("List of step object.").nullish(),
});

const TroubleshooterResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Troubleshooter resource Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TroubleshooterInstanceProperties.describe(
    "Troubleshooter Instance properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TroubleshooterInstancePropertiesCreate.nullish(),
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
    "Resource ID this troubleshooter applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the troubleshooter (path parameter troubleshooterName).",
  ).optional(),
  "properties": TroubleshooterInstancePropertiesInput.describe(
    "Troubleshooter Instance properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Help/troubleshooters. Registered at `@swamp/azure/help/troubleshooter`. */
export const model = {
  type: "@swamp/azure/help/troubleshooter",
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
      description: "Microsoft.Help/troubleshooters as last read from Azure",
      schema: TroubleshooterResource,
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
        "Create the troubleshooter, or converge it to the definition (PUT is idempotent).",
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
        "Gets troubleshooter instance result which includes the step status/result of the troubleshooter resource name that is being executed.<br/> Get API is used to retrieve the result of a Troubleshooter instance, which includes the status and result of each step in the Troubleshooter workflow. This API requires the Troubleshooter resource name that was created using the Create API.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the troubleshooter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "continue": {
      description:
        "Uses ‘stepId’ and ‘responses’ as the trigger to continue the troubleshooting steps for the respective troubleshooter resource name. <br/>Continue API is used to provide inputs that are required for the specific troubleshooter to progress into the next step in the process. This API is used after the Troubleshooter has been created using the Create API.",
      arguments: z.object({
        "stepId": z.string().describe("Unique id of the result.").nullish(),
        "responses": z.array(TroubleshooterResponseInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["continue"], "continue", args, true),
    },
    "end": {
      description: "Ends the troubleshooter action",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["end"], "end", args, true),
    },
    "restart": {
      description:
        "Restarts the troubleshooter API using applicable troubleshooter resource name as the input.<br/> It returns new resource name which should be used in subsequent request. The old resource name is obsolete after this API is invoked.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
  },
};
