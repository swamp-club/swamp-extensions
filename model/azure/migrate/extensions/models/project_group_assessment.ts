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

// Auto-generated extension model for @swamp/azure/migrate/project-group-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/projects/groups/assessments.
 *
 * Get an existing assessment with the specified name. Returns a json object of type 'assessment' as specified in Models section.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listByGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "getReportDownloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}/downloadUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "projects/groups/assessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "fieldVersions": [
      [
        "eTag",
        "2018-02-02",
        null,
      ],
      [
        "properties",
        "2018-02-02",
        null,
      ],
      [
        "properties.azureLocation",
        "2018-02-02",
        null,
      ],
      [
        "properties.azureOfferCode",
        "2018-02-02",
        null,
      ],
      [
        "properties.azurePricingTier",
        "2018-02-02",
        null,
      ],
      [
        "properties.azureStorageRedundancy",
        "2018-02-02",
        null,
      ],
      [
        "properties.scalingFactor",
        "2018-02-02",
        null,
      ],
      [
        "properties.percentile",
        "2018-02-02",
        null,
      ],
      [
        "properties.timeRange",
        "2018-02-02",
        null,
      ],
      [
        "properties.stage",
        "2018-02-02",
        null,
      ],
      [
        "properties.currency",
        "2018-02-02",
        null,
      ],
      [
        "properties.azureHybridUseBenefit",
        "2018-02-02",
        null,
      ],
      [
        "properties.discountPercentage",
        "2018-02-02",
        null,
      ],
      [
        "properties.sizingCriterion",
        "2018-02-02",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssessmentPropertiesInput = z.object({
  "azureLocation": z.string().describe(
    "Target Azure location for which the machines should be assessed. These enums are the same as used by Compute API. Known values: Unknown, EastAsia, SoutheastAsia, AustraliaEast, AustraliaSoutheast, BrazilSouth, CanadaCentral, CanadaEast, WestEurope, NorthEurope, CentralIndia, SouthIndia, WestIndia, JapanEast, JapanWest, KoreaCentral, KoreaSouth, UkWest, UkSouth, NorthCentralUs, EastUs, WestUs2, SouthCentralUs, CentralUs, EastUs2, WestUs, WestCentralUs, GermanyCentral, GermanyNortheast, ChinaNorth, ChinaEast.",
  ),
  "azureOfferCode": z.string().describe(
    "Offer code according to which cost estimation is done. Known values: Unknown, MSAZR0003P, MSAZR0044P, MSAZR0059P, MSAZR0060P, MSAZR0062P, MSAZR0063P, MSAZR0064P, MSAZR0029P, MSAZR0022P, MSAZR0023P, MSAZR0148P, MSAZR0025P, MSAZR0036P, MSAZR0120P, MSAZR0121P, MSAZR0122P, MSAZR0123P, MSAZR0124P, MSAZR0125P, MSAZR0126P, MSAZR0127P, MSAZR0128P, MSAZR0129P, MSAZR0130P, MSAZR0111P, MSAZR0144P, MSAZR0149P, MSMCAZR0044P, MSMCAZR0059P, MSMCAZR0060P, MSMCAZR0063P, MSMCAZR0120P, MSMCAZR0121P, MSMCAZR0125P, MSMCAZR0128P, MSAZRDE0003P, MSAZRDE0044P.",
  ),
  "azurePricingTier": z.string().describe(
    "Pricing tier for Size evaluation. Known values: Standard, Basic.",
  ),
  "azureStorageRedundancy": z.string().describe(
    "Storage Redundancy type offered by Azure. Known values: Unknown, LocallyRedundant, ZoneRedundant, GeoRedundant, ReadAccessGeoRedundant.",
  ),
  "scalingFactor": z.number().describe(
    "Scaling factor used over utilization data to add a performance buffer for new machines to be created in Azure. Min Value = 1.0, Max value = 1.9, Default = 1.3.",
  ),
  "percentile": z.string().describe(
    "Percentile of performance data used to recommend Azure size. Known values: Percentile50, Percentile90, Percentile95, Percentile99.",
  ),
  "timeRange": z.string().describe(
    "Time range of performance data used to recommend a size. Known values: Day, Week, Month.",
  ),
  "stage": z.string().describe(
    "User configurable setting that describes the status of the assessment. Known values: InProgress, UnderReview, Approved.",
  ),
  "currency": z.string().describe(
    "Currency to report prices in. Known values: Unknown, USD, DKK, CAD, IDR, JPY, KRW, NZD, NOK, RUB, SAR, ZAR, SEK, TRY, GBP, MXN, MYR, INR, HKD, BRL, TWD, EUR, CHF, ARS, AUD, CNY.",
  ),
  "azureHybridUseBenefit": z.string().describe(
    "AHUB discount on windows virtual machines. Known values: Unknown, Yes, No.",
  ),
  "discountPercentage": z.number().describe(
    "Custom discount percentage to be applied on final costs. Can be in the range [0, 100].",
  ),
  "sizingCriterion": z.string().describe(
    "Assessment sizing criterion. Known values: PerformanceBased, AsOnPremises.",
  ),
});

const AssessmentPropertiesCreate: z.ZodType = z.object({
  "azureLocation": z.string().nullish(),
  "azureOfferCode": z.string().nullish(),
  "azurePricingTier": z.string().nullish(),
  "azureStorageRedundancy": z.string().nullish(),
  "scalingFactor": z.number().nullish(),
  "percentile": z.string().nullish(),
  "timeRange": z.string().nullish(),
  "stage": z.string().nullish(),
  "currency": z.string().nullish(),
  "azureHybridUseBenefit": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "sizingCriterion": z.string().nullish(),
});

const AssessmentProperties = z.looseObject({
  "azureLocation": z.string().describe(
    "Target Azure location for which the machines should be assessed. These enums are the same as used by Compute API.",
  ).nullish(),
  "azureOfferCode": z.string().describe(
    "Offer code according to which cost estimation is done.",
  ).nullish(),
  "azurePricingTier": z.string().describe("Pricing tier for Size evaluation.")
    .nullish(),
  "azureStorageRedundancy": z.string().describe(
    "Storage Redundancy type offered by Azure.",
  ).nullish(),
  "scalingFactor": z.number().describe(
    "Scaling factor used over utilization data to add a performance buffer for new machines to be created in Azure. Min Value = 1.0, Max value = 1.9, Default = 1.3.",
  ).nullish(),
  "percentile": z.string().describe(
    "Percentile of performance data used to recommend Azure size.",
  ).nullish(),
  "timeRange": z.string().describe(
    "Time range of performance data used to recommend a size.",
  ).nullish(),
  "stage": z.string().describe(
    "User configurable setting that describes the status of the assessment.",
  ).nullish(),
  "currency": z.string().describe("Currency to report prices in.").nullish(),
  "azureHybridUseBenefit": z.string().describe(
    "AHUB discount on windows virtual machines.",
  ).nullish(),
  "discountPercentage": z.number().describe(
    "Custom discount percentage to be applied on final costs. Can be in the range [0, 100].",
  ).nullish(),
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence rating percentage for assessment. Can be in the range [0, 100].",
  ).nullish(),
  "sizingCriterion": z.string().describe("Assessment sizing criterion.")
    .nullish(),
  "pricesTimestamp": z.string().describe(
    "Time when the Azure Prices were queried. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Time when this project was created. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Time when this project was last updated. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "monthlyComputeCost": z.number().describe(
    "Monthly compute cost estimate for the machines that are part of this assessment as a group, for a 31-day month.",
  ).nullish(),
  "monthlyBandwidthCost": z.number().describe(
    "Monthly network cost estimate for the machines that are part of this assessment as a group, for a 31-day month.",
  ).nullish(),
  "monthlyStorageCost": z.number().describe(
    "Monthly storage cost estimate for the machines that are part of this assessment as a group, for a 31-day month.",
  ).nullish(),
  "status": z.string().describe(
    "Whether the assessment has been created and is valid.",
  ).nullish(),
  "numberOfMachines": z.number().int().describe(
    "Number of assessed machines part of this assessment.",
  ).nullish(),
});

const Assessment = z.looseObject({
  "id": z.string().describe(
    "Path reference to this assessment. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessment/{assessmentName}",
  ).nullish(),
  "name": z.string().describe("Unique name of an assessment.").nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/projects/groups/assessments].",
  ).nullish(),
  "properties": AssessmentProperties.describe("Properties of the assessment.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "properties": AssessmentPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "name": z.string().describe(
    "Name of the project-group-assessment (path parameter assessmentName).",
  ).optional(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "properties": AssessmentPropertiesInput.describe(
    "Properties of the assessment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/projects/groups/assessments. Registered at `@swamp/azure/migrate/project-group-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/project-group-assessment",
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
        "Microsoft.Migrate/projects/groups/assessments as last read from Azure",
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
      description:
        "A project-group-assessment found by list, named from its ARM ID",
      schema: Assessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the project-group-assessment, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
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
        "Get an existing assessment with the specified name. Returns a json object of type 'assessment' as specified in Models section.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project-group-assessment is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete an assessment from the project. The machines remain in the assessment. Deleting a non-existent assessment results in a no-operation.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List project-group-assessment resources; each is stored as an item named from its ARM ID. Operations: listByGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByGroup"]).default("listByGroup")
          .describe("Which list operation to call"),
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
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
    "getReportDownloadUrl": {
      description:
        "Get the URL for downloading the assessment in a report format.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getReportDownloadUrl"],
          "getReportDownloadUrl",
          args,
          false,
        ),
    },
  },
};
