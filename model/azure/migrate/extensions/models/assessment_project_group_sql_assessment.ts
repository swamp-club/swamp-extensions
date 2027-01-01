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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-group-sql-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments.
 *
 * Get a SqlAssessmentV2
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
  },
  "list:listByGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
  },
  "downloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/downloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/groups/sqlAssessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EntityUptimeInput = z.object({
  "daysPerMonth": z.number().int().describe("Gets the days per month.")
    .nullish(),
  "hoursPerDay": z.number().int().describe("Gets the hours per day.").nullish(),
});

const SqlMiSettingsInput = z.object({
  "azureSqlServiceTier": z.string().describe(
    "Gets or sets the azure SQL service tier. Known values: Unknown, Automatic, GeneralPurpose, BusinessCritical, HyperScale.",
  ).nullish(),
  "azureSqlInstanceType": z.string().describe(
    "Gets or sets the azure PAAS SQL instance type. Known values: Unknown, Automatic, SingleInstance, InstancePools.",
  ).nullish(),
});

const SqlDbSettingsInput = z.object({
  "azureSqlServiceTier": z.string().describe(
    "Gets or sets the azure SQL service tier. Known values: Unknown, Automatic, GeneralPurpose, BusinessCritical, HyperScale.",
  ).nullish(),
  "azureSqlDataBaseType": z.string().describe(
    "Gets or sets the azure PAAS SQL instance type. Known values: Unknown, Automatic, SingleDatabase, ElasticPool.",
  ).nullish(),
  "azureSqlComputeTier": z.string().describe(
    "Gets or sets the azure SQL compute tier. Known values: Unknown, Automatic, Provisioned, Serverless.",
  ).nullish(),
  "azureSqlPurchaseModel": z.string().describe(
    "Gets or sets the azure SQL purchase model. Known values: Unknown, VCore, DTU.",
  ).nullish(),
});

const SqlVmSettingsInput = z.object({
  "instanceSeries": z.array(z.string()).describe(
    "Gets or sets the Azure VM families (calling instance series to keep it\nconsistent with other targets).",
  ).nullish(),
});

const SqlAssessmentV2PropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The status of the last operation. Known values: Succeeded, Failed, Canceled, Provisioning, Updating, Deleting, Accepted.",
  ).nullish(),
  "osLicense": z.string().describe(
    "Gets or sets user configurable setting to display the azure hybrid use benefit. Known values: Unknown, Yes, No.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Gets or sets user configurable setting to display the environment type. Known values: Production, Test.",
  ).nullish(),
  "entityUptime": EntityUptimeInput.describe(
    "Gets or sets the duration for which the entity (SQL, VMs) are up in the\non-premises environment.",
  ).nullish(),
  "optimizationLogic": z.string().describe(
    "Gets or sets SQL optimization logic. Known values: MinimizeCost, ModernizeToPaaS, ModernizeToAzureSqlMi, ModernizeToAzureSqlDb.",
  ).nullish(),
  "reservedInstanceForVm": z.string().describe(
    "Gets or sets azure reserved instance for VM. Known values: None, RI1Year, RI3Year.",
  ).nullish(),
  "azureOfferCodeForVm": z.string().describe(
    "Gets or sets Azure Offer Code for VM. Known values: Unknown, MSAZR0003P, MSAZR0044P, MSAZR0059P, MSAZR0060P, MSAZR0062P, MSAZR0063P, MSAZR0064P, MSAZR0029P, MSAZR0022P, MSAZR0023P, MSAZR0148P, MSAZR0025P, MSAZR0036P, MSAZR0120P, MSAZR0121P, MSAZR0122P, MSAZR0123P, MSAZR0124P, MSAZR0125P, MSAZR0126P, MSAZR0127P, MSAZR0128P, MSAZR0129P, MSAZR0130P, MSAZR0111P, MSAZR0144P, MSAZR0149P, MSMCAZR0044P, MSMCAZR0059P, MSMCAZR0060P, MSMCAZR0063P, MSMCAZR0120P, MSMCAZR0121P, MSMCAZR0125P, MSMCAZR0128P, MSAZRDE0003P, MSAZRDE0044P, MSAZRUSGOV0003P, EA, MSAZR0243P, SavingsPlan1Year, SavingsPlan3Year.",
  ).nullish(),
  "eaSubscriptionId": z.string().describe(
    "Gets or sets the Enterprise agreement subscription id.",
  ).nullish(),
  "azureSqlManagedInstanceSettings": SqlMiSettingsInput.describe(
    "Gets or sets user configurable SQL managed instance settings.",
  ).nullish(),
  "azureSqlDatabaseSettings": SqlDbSettingsInput.describe(
    "Gets or sets user configurable SQL database settings.",
  ).nullish(),
  "azureSqlVmSettings": SqlVmSettingsInput.describe(
    "Gets or sets user configurable SQL VM settings.",
  ).nullish(),
  "multiSubnetIntent": z.string().describe(
    "Gets or sets user preference indicating intent of multi-subnet configuration. Known values: None, HighAvailability, DisasterRecovery.",
  ).nullish(),
  "asyncCommitModeIntent": z.string().describe(
    "Gets or sets user preference indicating intent of async commit mode. Known values: None, HighAvailability, DisasterRecovery.",
  ).nullish(),
  "isInternetAccessAvailable": z.boolean().describe(
    "Gets or sets a value indicating whether internet access is available.",
  ).nullish(),
  "disasterRecoveryLocation": z.string().describe(
    "Gets or sets the Azure Location or Azure region where to which the machines\nwill be migrated. Known values: Unknown, EastAsia, SoutheastAsia, AustraliaEast, AustraliaSoutheast, BrazilSouth, CanadaCentral, CanadaEast, WestEurope, NorthEurope, CentralIndia, SouthIndia, WestIndia, JapanEast, JapanWest, KoreaCentral, KoreaSouth, UkWest, UkSouth, NorthCentralUs, EastUs, WestUs2, SouthCentralUs, CentralUs, EastUs2, WestUs, WestCentralUs, GermanyCentral, GermanyNortheast, ChinaNorth, ChinaEast, USGovArizona, USGovTexas, USGovIowa, USGovVirginia, USDoDCentral, USDoDEast, FranceCentral, AustraliaCentral, SouthAfricaNorth, FranceSouth, AustraliaCentral2, SouthAfricaWest, GermanyNorth, GermanyWestCentral, NorwayEast, NorwayWest, ChinaEast2, ChinaNorth2, SwitzerlandNorth, SwitzerlandWest, UAENorth, UAECentral, UsNatEast, UsNatWest, UsSecEast, UsSecCentral, UsSecWest, SwedenCentral, QatarCentral.",
  ).nullish(),
  "enableHadrAssessment": z.boolean().describe(
    "Gets or sets a value indicating whether HADR assessments needs to be created.",
  ).nullish(),
  "azureSecurityOfferingType": z.string().describe(
    "Gets or sets a value indicating azure security offering type. Known values: NO, MDC.",
  ).nullish(),
  "reservedInstance": z.string().describe(
    "Reserved instance. Known values: None, RI1Year, RI3Year.",
  ).nullish(),
  "sqlServerLicense": z.string().describe(
    "SQL server license. Known values: Unknown, Yes, No.",
  ).nullish(),
  "groupType": z.string().describe(
    "Gets the group type for the assessment. Known values: Default, Import.",
  ).nullish(),
  "assessmentType": z.string().describe(
    "Assessment type of the assessment. Known values: Unknown, MachineAssessment, AvsAssessment, SqlAssessment, WebAppAssessment.",
  ).nullish(),
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated.",
  ).nullish(),
  "azureOfferCode": z.string().describe(
    "Azure Offer Code. Known values: Unknown, MSAZR0003P, MSAZR0044P, MSAZR0059P, MSAZR0060P, MSAZR0062P, MSAZR0063P, MSAZR0064P, MSAZR0029P, MSAZR0022P, MSAZR0023P, MSAZR0148P, MSAZR0025P, MSAZR0036P, MSAZR0120P, MSAZR0121P, MSAZR0122P, MSAZR0123P, MSAZR0124P, MSAZR0125P, MSAZR0126P, MSAZR0127P, MSAZR0128P, MSAZR0129P, MSAZR0130P, MSAZR0111P, MSAZR0144P, MSAZR0149P, MSMCAZR0044P, MSMCAZR0059P, MSMCAZR0060P, MSMCAZR0063P, MSMCAZR0120P, MSMCAZR0121P, MSMCAZR0125P, MSMCAZR0128P, MSAZRDE0003P, MSAZRDE0044P, MSAZRUSGOV0003P, EA, MSAZR0243P, SavingsPlan1Year, SavingsPlan3Year.",
  ).nullish(),
  "currency": z.string().describe(
    "Currency in which prices should be reported. Known values: Unknown, USD, DKK, CAD, IDR, JPY, KRW, NZD, NOK, RUB, SAR, ZAR, SEK, TRY, GBP, MXN, MYR, INR, HKD, BRL, TWD, EUR, CHF, ARS, AUD, CNY.",
  ).nullish(),
  "scalingFactor": z.number().describe(
    "Percentage of buffer that user wants on performance metrics when recommending\nAzure sizes.",
  ).nullish(),
  "percentile": z.string().describe(
    "Percentile of the utilization data values to be considered while assessing\nmachines. Known values: Percentile50, Percentile90, Percentile95, Percentile99.",
  ).nullish(),
  "timeRange": z.string().describe(
    "Time Range for which the historic utilization data should be considered for\nassessment. Known values: Day, Week, Month, Custom.",
  ).nullish(),
  "perfDataStartTime": z.string().describe(
    "Gets or sets the start time to consider performance data for assessment.",
  ).nullish(),
  "perfDataEndTime": z.string().describe(
    "Gets or sets the end time to consider performance data for assessment.",
  ).nullish(),
  "discountPercentage": z.number().describe("Custom discount percentage.")
    .nullish(),
  "sizingCriterion": z.string().describe(
    "Assessment sizing criterion. Known values: PerformanceBased, AsOnPremises.",
  ).nullish(),
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence Rating in Percentage.",
  ).nullish(),
});

const EntityUptimeCreate: z.ZodType = z.object({
  "daysPerMonth": z.number().int().nullish(),
  "hoursPerDay": z.number().int().nullish(),
});

const SqlMiSettingsCreate: z.ZodType = z.object({
  "azureSqlServiceTier": z.string().nullish(),
  "azureSqlInstanceType": z.string().nullish(),
});

const SqlDbSettingsCreate: z.ZodType = z.object({
  "azureSqlServiceTier": z.string().nullish(),
  "azureSqlDataBaseType": z.string().nullish(),
  "azureSqlComputeTier": z.string().nullish(),
  "azureSqlPurchaseModel": z.string().nullish(),
});

const SqlVmSettingsCreate: z.ZodType = z.object({
  "instanceSeries": z.array(z.string()).nullish(),
});

const SqlAssessmentV2PropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "osLicense": z.string().nullish(),
  "environmentType": z.string().nullish(),
  "entityUptime": EntityUptimeCreate.nullish(),
  "optimizationLogic": z.string().nullish(),
  "reservedInstanceForVm": z.string().nullish(),
  "azureOfferCodeForVm": z.string().nullish(),
  "eaSubscriptionId": z.string().nullish(),
  "azureSqlManagedInstanceSettings": SqlMiSettingsCreate.nullish(),
  "azureSqlDatabaseSettings": SqlDbSettingsCreate.nullish(),
  "azureSqlVmSettings": SqlVmSettingsCreate.nullish(),
  "multiSubnetIntent": z.string().nullish(),
  "asyncCommitModeIntent": z.string().nullish(),
  "isInternetAccessAvailable": z.boolean().nullish(),
  "disasterRecoveryLocation": z.string().nullish(),
  "enableHadrAssessment": z.boolean().nullish(),
  "azureSecurityOfferingType": z.string().nullish(),
  "reservedInstance": z.string().nullish(),
  "sqlServerLicense": z.string().nullish(),
  "groupType": z.string().nullish(),
  "assessmentType": z.string().nullish(),
  "azureLocation": z.string().nullish(),
  "azureOfferCode": z.string().nullish(),
  "currency": z.string().nullish(),
  "scalingFactor": z.number().nullish(),
  "percentile": z.string().nullish(),
  "timeRange": z.string().nullish(),
  "perfDataStartTime": z.string().nullish(),
  "perfDataEndTime": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "sizingCriterion": z.string().nullish(),
  "confidenceRatingInPercentage": z.number().nullish(),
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

const EntityUptime = z.looseObject({
  "daysPerMonth": z.number().int().describe("Gets the days per month.")
    .nullish(),
  "hoursPerDay": z.number().int().describe("Gets the hours per day.").nullish(),
});

const SqlMiSettings = z.looseObject({
  "azureSqlServiceTier": z.string().describe(
    "Gets or sets the azure SQL service tier.",
  ).nullish(),
  "azureSqlInstanceType": z.string().describe(
    "Gets or sets the azure PAAS SQL instance type.",
  ).nullish(),
});

const SqlDbSettings = z.looseObject({
  "azureSqlServiceTier": z.string().describe(
    "Gets or sets the azure SQL service tier.",
  ).nullish(),
  "azureSqlDataBaseType": z.string().describe(
    "Gets or sets the azure PAAS SQL instance type.",
  ).nullish(),
  "azureSqlComputeTier": z.string().describe(
    "Gets or sets the azure SQL compute tier.",
  ).nullish(),
  "azureSqlPurchaseModel": z.string().describe(
    "Gets or sets the azure SQL purchase model.",
  ).nullish(),
});

const SqlVmSettings = z.looseObject({
  "instanceSeries": z.array(z.string()).describe(
    "Gets or sets the Azure VM families (calling instance series to keep it\nconsistent with other targets).",
  ).nullish(),
});

const SqlAssessmentV2Properties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "osLicense": z.string().describe(
    "Gets or sets user configurable setting to display the azure hybrid use benefit.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Gets or sets user configurable setting to display the environment type.",
  ).nullish(),
  "entityUptime": EntityUptime.describe(
    "Gets or sets the duration for which the entity (SQL, VMs) are up in the\non-premises environment.",
  ).nullish(),
  "optimizationLogic": z.string().describe(
    "Gets or sets SQL optimization logic.",
  ).nullish(),
  "reservedInstanceForVm": z.string().describe(
    "Gets or sets azure reserved instance for VM.",
  ).nullish(),
  "azureOfferCodeForVm": z.string().describe(
    "Gets or sets Azure Offer Code for VM.",
  ).nullish(),
  "eaSubscriptionId": z.string().describe(
    "Gets or sets the Enterprise agreement subscription id.",
  ).nullish(),
  "azureSqlManagedInstanceSettings": SqlMiSettings.describe(
    "Gets or sets user configurable SQL managed instance settings.",
  ).nullish(),
  "azureSqlDatabaseSettings": SqlDbSettings.describe(
    "Gets or sets user configurable SQL database settings.",
  ).nullish(),
  "azureSqlVmSettings": SqlVmSettings.describe(
    "Gets or sets user configurable SQL VM settings.",
  ).nullish(),
  "multiSubnetIntent": z.string().describe(
    "Gets or sets user preference indicating intent of multi-subnet configuration.",
  ).nullish(),
  "asyncCommitModeIntent": z.string().describe(
    "Gets or sets user preference indicating intent of async commit mode.",
  ).nullish(),
  "isInternetAccessAvailable": z.boolean().describe(
    "Gets or sets a value indicating whether internet access is available.",
  ).nullish(),
  "disasterRecoveryLocation": z.string().describe(
    "Gets or sets the Azure Location or Azure region where to which the machines\nwill be migrated.",
  ).nullish(),
  "enableHadrAssessment": z.boolean().describe(
    "Gets or sets a value indicating whether HADR assessments needs to be created.",
  ).nullish(),
  "azureSecurityOfferingType": z.string().describe(
    "Gets or sets a value indicating azure security offering type.",
  ).nullish(),
  "reservedInstance": z.string().describe("Reserved instance.").nullish(),
  "sqlServerLicense": z.string().describe("SQL server license.").nullish(),
  "groupType": z.string().describe("Gets the group type for the assessment.")
    .nullish(),
  "assessmentType": z.string().describe("Assessment type of the assessment.")
    .nullish(),
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated.",
  ).nullish(),
  "azureOfferCode": z.string().describe("Azure Offer Code.").nullish(),
  "currency": z.string().describe(
    "Currency in which prices should be reported.",
  ).nullish(),
  "scalingFactor": z.number().describe(
    "Percentage of buffer that user wants on performance metrics when recommending\nAzure sizes.",
  ).nullish(),
  "percentile": z.string().describe(
    "Percentile of the utilization data values to be considered while assessing\nmachines.",
  ).nullish(),
  "timeRange": z.string().describe(
    "Time Range for which the historic utilization data should be considered for\nassessment.",
  ).nullish(),
  "perfDataStartTime": z.string().describe(
    "Gets or sets the start time to consider performance data for assessment.",
  ).nullish(),
  "perfDataEndTime": z.string().describe(
    "Gets or sets the end time to consider performance data for assessment.",
  ).nullish(),
  "stage": z.string().describe(
    "User configurable setting to display the Stage of Assessment.",
  ).nullish(),
  "discountPercentage": z.number().describe("Custom discount percentage.")
    .nullish(),
  "sizingCriterion": z.string().describe("Assessment sizing criterion.")
    .nullish(),
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence Rating in Percentage.",
  ).nullish(),
  "pricesTimestamp": z.string().describe("Last time when rates were queried.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Date and Time when assessment was created.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Date and Time when assessment was last updated.",
  ).nullish(),
  "status": z.string().describe(
    "Whether assessment is in valid state and all machines have been assessed.",
  ).nullish(),
  "schemaVersion": z.string().describe("Schema version.").nullish(),
});

const SqlAssessmentV2 = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SqlAssessmentV2Properties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SqlAssessmentV2PropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "name": z.string().describe(
    "Name of the assessment-project-group-sql-assessment (path parameter assessmentName).",
  ).optional(),
  "properties": SqlAssessmentV2PropertiesInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments. Registered at `@swamp/azure/migrate/assessment-project-group-sql-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-group-sql-assessment",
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
        "Microsoft.Migrate/assessmentProjects/groups/sqlAssessments as last read from Azure",
      schema: SqlAssessmentV2,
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
        "A assessment-project-group-sql-assessment found by list, named from its ARM ID",
      schema: SqlAssessmentV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-group-sql-assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SqlAssessmentV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-group-sql-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a SqlAssessmentV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-group-sql-assessment resources; each is stored as an item named from its ARM ID. Operations: listByGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByGroup"]).default("listByGroup")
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
    "downloadUrl": {
      description:
        "Get the URL for downloading the assessment in a report format.",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadUrl"],
          "downloadUrl",
          args,
          true,
        ),
    },
  },
};
