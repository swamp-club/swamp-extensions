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

// Auto-generated extension model for @swamp/azure/security/assessment-metadata
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/assessmentMetadata.
 *
 * Security assessment metadata response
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "assessmentMetadata",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "assessmentMetadataName": "name",
    },
    "knownApiVersions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-04",
        null,
      ],
      [
        "properties",
        "2020-01-01",
        null,
      ],
      [
        "properties.displayName",
        "2020-01-01",
        null,
      ],
      [
        "properties.description",
        "2020-01-01",
        null,
      ],
      [
        "properties.remediationDescription",
        "2020-01-01",
        null,
      ],
      [
        "properties.categories",
        "2020-01-01",
        null,
      ],
      [
        "properties.severity",
        "2020-01-01",
        null,
      ],
      [
        "properties.userImpact",
        "2020-01-01",
        null,
      ],
      [
        "properties.implementationEffort",
        "2020-01-01",
        null,
      ],
      [
        "properties.threats",
        "2020-01-01",
        null,
      ],
      [
        "properties.preview",
        "2020-01-01",
        null,
      ],
      [
        "properties.assessmentType",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnerData",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnerData.partnerName",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnerData.productName",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnerData.secret",
        "2020-01-01",
        null,
      ],
      [
        "properties.publishDates",
        "2021-06-01",
        null,
      ],
      [
        "properties.publishDates.GA",
        "2021-06-01",
        null,
      ],
      [
        "properties.publishDates.public",
        "2021-06-01",
        null,
      ],
      [
        "properties.plannedDeprecationDate",
        "2021-06-01",
        null,
      ],
      [
        "properties.tactics",
        "2021-06-01",
        null,
      ],
      [
        "properties.techniques",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecurityAssessmentMetadataPartnerDataInput = z.object({
  "partnerName": z.string().describe("Name of the company of the partner"),
  "productName": z.string().describe(
    "Name of the product of the partner that created the assessment",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Secret to authenticate the partner and verify it created the assessment - write only",
  ),
});

const SecurityAssessmentMetadataPropertiesResponsePublishDatesInput = z.object({
  "GA": z.string().nullish(),
  "public": z.string(),
});

const SecurityAssessmentMetadataPropertiesResponseInput = z.object({
  "displayName": z.string().describe(
    "User friendly display name of the assessment",
  ),
  "description": z.string().describe(
    "Human readable description of the assessment",
  ).nullish(),
  "remediationDescription": z.string().describe(
    "Human readable description of what you should do to mitigate this security issue",
  ).nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().describe(
    "The severity level of the assessment Known values: Low, Medium, High, Critical.",
  ),
  "userImpact": z.string().describe(
    "The user impact of the assessment Known values: Low, Moderate, High.",
  ).nullish(),
  "implementationEffort": z.string().describe(
    "The implementation effort required to remediate this assessment Known values: Low, Moderate, High.",
  ).nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().describe(
    "True if this assessment is in preview release status",
  ).nullish(),
  "assessmentType": z.string().describe(
    "BuiltIn if the assessment based on built-in Azure Policy definition, Custom if the assessment based on custom Azure Policy definition Known values: Unknown, BuiltIn, Custom, CustomPolicy, CustomerManaged, BuiltInPolicy, VerifiedPartner, ManualBuiltInPolicy, ManualBuiltIn, ManualCustomPolicy, DynamicBuiltIn.",
  ),
  "partnerData": SecurityAssessmentMetadataPartnerDataInput.describe(
    "Describes the partner that created the assessment",
  ).nullish(),
  "publishDates": SecurityAssessmentMetadataPropertiesResponsePublishDatesInput
    .nullish(),
  "plannedDeprecationDate": z.string().nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
});

const SecurityAssessmentMetadataPartnerDataCreate: z.ZodType = z.object({
  "partnerName": z.string().nullish(),
  "productName": z.string().nullish(),
  "secret": z.string().nullish(),
});

const SecurityAssessmentMetadataPropertiesResponsePublishDatesCreate:
  z.ZodType = z.object({
    "GA": z.string().nullish(),
    "public": z.string().nullish(),
  });

const SecurityAssessmentMetadataPropertiesResponseCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "remediationDescription": z.string().nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().nullish(),
  "userImpact": z.string().nullish(),
  "implementationEffort": z.string().nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().nullish(),
  "assessmentType": z.string().nullish(),
  "partnerData": SecurityAssessmentMetadataPartnerDataCreate.nullish(),
  "publishDates": SecurityAssessmentMetadataPropertiesResponsePublishDatesCreate
    .nullish(),
  "plannedDeprecationDate": z.string().nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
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

const SecurityAssessmentMetadataPartnerData = z.looseObject({
  "partnerName": z.string().describe("Name of the company of the partner")
    .nullish(),
  "productName": z.string().describe(
    "Name of the product of the partner that created the assessment",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Secret to authenticate the partner and verify it created the assessment - write only",
  ).nullish(),
});

const SecurityAssessmentMetadataPropertiesResponsePublishDates = z.looseObject({
  "GA": z.string().nullish(),
  "public": z.string().nullish(),
});

const SecurityAssessmentMetadataPropertiesResponse = z.looseObject({
  "displayName": z.string().describe(
    "User friendly display name of the assessment",
  ).nullish(),
  "policyDefinitionId": z.string().describe(
    "Azure resource ID of the policy definition that turns this assessment calculation on",
  ).nullish(),
  "description": z.string().describe(
    "Human readable description of the assessment",
  ).nullish(),
  "remediationDescription": z.string().describe(
    "Human readable description of what you should do to mitigate this security issue",
  ).nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().describe("The severity level of the assessment")
    .nullish(),
  "userImpact": z.string().describe("The user impact of the assessment")
    .nullish(),
  "implementationEffort": z.string().describe(
    "The implementation effort required to remediate this assessment",
  ).nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().describe(
    "True if this assessment is in preview release status",
  ).nullish(),
  "assessmentType": z.string().describe(
    "BuiltIn if the assessment based on built-in Azure Policy definition, Custom if the assessment based on custom Azure Policy definition",
  ).nullish(),
  "partnerData": SecurityAssessmentMetadataPartnerData.describe(
    "Describes the partner that created the assessment",
  ).nullish(),
  "publishDates": SecurityAssessmentMetadataPropertiesResponsePublishDates
    .nullish(),
  "plannedDeprecationDate": z.string().nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
});

const SecurityAssessmentMetadataResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The Assessment Key - Unique key for the assessment type",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityAssessmentMetadataPropertiesResponse.describe(
    "Describes properties of an assessment metadata response.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityAssessmentMetadataPropertiesResponseCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "name": z.string().describe(
    "Name of the assessment-metadata (path parameter assessmentMetadataName).",
  ).optional(),
  "properties": SecurityAssessmentMetadataPropertiesResponseInput.describe(
    "Describes properties of an assessment metadata response.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/assessmentMetadata. Registered at `@swamp/azure/security/assessment-metadata`. */
export const model = {
  type: "@swamp/azure/security/assessment-metadata",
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
        "Microsoft.Security/assessmentMetadata as last read from Azure",
      schema: SecurityAssessmentMetadataResponse,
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
      description: "A assessment-metadata found by list, named from its ARM ID",
      schema: SecurityAssessmentMetadataResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-metadata, or converge it to the definition (PUT is idempotent).",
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
        "Get metadata information on an assessment type in a specific subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-metadata is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete metadata information on an assessment type in a specific subscription, will cause the deletion of all the assessments of that type in that subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-metadata resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
