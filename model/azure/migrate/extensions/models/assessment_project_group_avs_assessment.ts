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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-group-avs-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/avsAssessments.
 *
 * Get a AvsAssessment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments/{assessmentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments/{assessmentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments/{assessmentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments/{assessmentName}/downloadUrl",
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
    "resourceType": "assessmentProjects/groups/avsAssessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/avsAssessments/{assessmentName}",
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
    "fieldVersions": [
      [
        "properties.failuresToTolerateAndRaidLevelList",
        "2024-01-15",
        null,
      ],
      [
        "properties.nodeTypes",
        "2024-01-15",
        null,
      ],
      [
        "properties.externalStorageTypes",
        "2024-01-15",
        null,
      ],
      [
        "properties.avsAssessmentScenario",
        "2024-01-15",
        null,
      ],
      [
        "properties.isVcfByolEnabled",
        "2024-01-15",
        null,
      ],
      [
        "properties.cpuHeadroom",
        "2024-01-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AvsAssessmentPropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The status of the last operation. Known values: Succeeded, Failed, Canceled, Provisioning, Updating, Deleting, Accepted.",
  ).nullish(),
  "failuresToTolerateAndRaidLevel": z.string().describe(
    "Failures to tolerate and RAID level in a common property. Known values: Unknown, Ftt1Raid1, Ftt1Raid5, Ftt2Raid1, Ftt2Raid6, Ftt3Raid1.",
  ).nullish(),
  "failuresToTolerateAndRaidLevelList": z.array(z.string()).describe(
    "List of Failures to tolerate and RAID levels in a common property.",
  ).nullish(),
  "vcpuOversubscription": z.number().describe("VCPU over subscription.")
    .nullish(),
  "nodeType": z.string().describe(
    "AVS node type. Known values: Unknown, AV36, AV36P, AV52, AV64.",
  ).nullish(),
  "nodeTypes": z.array(z.string()).describe("AVS node types.").nullish(),
  "externalStorageTypes": z.array(z.string()).describe(
    "List of AVS external storage types.",
  ).nullish(),
  "avsAssessmentScenario": z.string().describe(
    "AVS Assessment Scenario. Known values: Unknown, NewAvsSddc, AvsSddcExpansion.",
  ).nullish(),
  "isVcfByolEnabled": z.boolean().describe("Is VCF license applied").nullish(),
  "reservedInstance": z.string().describe(
    "Reserved instance. Known values: None, RI1Year, RI3Year.",
  ).nullish(),
  "cpuHeadroom": z.number().describe(
    "Percentage of CPU capacity reserved for processing additional workloads.",
  ).nullish(),
  "memOvercommit": z.number().describe("Memory overcommit.").nullish(),
  "dedupeCompression": z.number().describe("De-duplication compression.")
    .nullish(),
  "isStretchClusterEnabled": z.boolean().describe("Is Stretch Cluster Enabled.")
    .nullish(),
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated. Known values: Unknown, EastAsia, SoutheastAsia, AustraliaEast, AustraliaSoutheast, BrazilSouth, CanadaCentral, CanadaEast, WestEurope, NorthEurope, CentralIndia, SouthIndia, WestIndia, JapanEast, JapanWest, KoreaCentral, KoreaSouth, UkWest, UkSouth, NorthCentralUs, EastUs, WestUs2, SouthCentralUs, CentralUs, EastUs2, WestUs, WestCentralUs, GermanyCentral, GermanyNortheast, ChinaNorth, ChinaEast, USGovArizona, USGovTexas, USGovIowa, USGovVirginia, USDoDCentral, USDoDEast, FranceCentral, AustraliaCentral, SouthAfricaNorth, FranceSouth, AustraliaCentral2, SouthAfricaWest, GermanyNorth, GermanyWestCentral, NorwayEast, NorwayWest, ChinaEast2, ChinaNorth2, SwitzerlandNorth, SwitzerlandWest, UAENorth, UAECentral, UsNatEast, UsNatWest, UsSecEast, UsSecCentral, UsSecWest, SwedenCentral, QatarCentral.",
  ).nullish(),
  "azureOfferCode": z.string().describe(
    "Azure Offer code according to which cost estimation is done. Known values: Unknown, MSAZR0003P, MSAZR0044P, MSAZR0059P, MSAZR0060P, MSAZR0062P, MSAZR0063P, MSAZR0064P, MSAZR0029P, MSAZR0022P, MSAZR0023P, MSAZR0148P, MSAZR0025P, MSAZR0036P, MSAZR0120P, MSAZR0121P, MSAZR0122P, MSAZR0123P, MSAZR0124P, MSAZR0125P, MSAZR0126P, MSAZR0127P, MSAZR0128P, MSAZR0129P, MSAZR0130P, MSAZR0111P, MSAZR0144P, MSAZR0149P, MSMCAZR0044P, MSMCAZR0059P, MSMCAZR0060P, MSMCAZR0063P, MSMCAZR0120P, MSMCAZR0121P, MSMCAZR0125P, MSMCAZR0128P, MSAZRDE0003P, MSAZRDE0044P, MSAZRUSGOV0003P, EA, MSAZR0243P, SavingsPlan1Year, SavingsPlan3Year.",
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
});

const AvsAssessmentPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "failuresToTolerateAndRaidLevel": z.string().nullish(),
  "failuresToTolerateAndRaidLevelList": z.array(z.string()).nullish(),
  "vcpuOversubscription": z.number().nullish(),
  "nodeType": z.string().nullish(),
  "nodeTypes": z.array(z.string()).nullish(),
  "externalStorageTypes": z.array(z.string()).nullish(),
  "avsAssessmentScenario": z.string().nullish(),
  "isVcfByolEnabled": z.boolean().nullish(),
  "reservedInstance": z.string().nullish(),
  "cpuHeadroom": z.number().nullish(),
  "memOvercommit": z.number().nullish(),
  "dedupeCompression": z.number().nullish(),
  "isStretchClusterEnabled": z.boolean().nullish(),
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

const CostComponent = z.looseObject({
  "name": z.string().describe("Gets the name of the component.").nullish(),
  "value": z.number().describe("The value of the component.").nullish(),
  "description": z.string().describe(
    "The textual description of the component.",
  ).nullish(),
});

const AvsEstimatedNode = z.looseObject({
  "monthlyPrice": z.number().describe(
    "Total monthly cost for type and number of nodes.",
  ).nullish(),
  "nodeType": z.string().describe("Recommended SKU.").nullish(),
  "nodeNumber": z.number().int().describe(
    "Number of nodes that will be needed.",
  ).nullish(),
  "cpuUtilization": z.number().describe("Predicted CPU utilization.").nullish(),
  "ramUtilization": z.number().describe("Predicted RAM utilization.").nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
  "totalCpu": z.number().describe(
    "Predicted total CPU cores across the set of nodes.",
  ).nullish(),
  "totalRam": z.number().describe("Predicted total RAM used in GB.").nullish(),
  "totalStorage": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "pricingModel": z.string().describe(
    "Pricing model indicates what hour multiplier to use while estimating the Nodes cost.",
  ).nullish(),
  "fttRaidLevel": z.string().describe("FttRaidLevel recommended for Node.")
    .nullish(),
});

const AvsEstimatedExternalStorage = z.looseObject({
  "monthlyPrice": z.number().describe("Total monthly cost for type of storage.")
    .nullish(),
  "storageType": z.string().describe("Recommended External Storage.").nullish(),
  "totalStorageInGB": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
});

const AvsEstimatedNetwork = z.looseObject({
  "monthlyPrice": z.number().describe("Monthly cost for network type.")
    .nullish(),
  "networkType": z.string().describe("Recommended Network Sku.").nullish(),
});

const AvsAssessmentProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "assessmentErrorSummary": z.record(z.string(), z.number().int().nullable())
    .describe(
      "Gets the assessment error summary.\n            This is the number of machines\naffected by each type of error in this assessment.",
    ).nullish(),
  "failuresToTolerateAndRaidLevel": z.string().describe(
    "Failures to tolerate and RAID level in a common property.",
  ).nullish(),
  "failuresToTolerateAndRaidLevelList": z.array(z.string()).describe(
    "List of Failures to tolerate and RAID levels in a common property.",
  ).nullish(),
  "vcpuOversubscription": z.number().describe("VCPU over subscription.")
    .nullish(),
  "nodeType": z.string().describe("AVS node type.").nullish(),
  "nodeTypes": z.array(z.string()).describe("AVS node types.").nullish(),
  "externalStorageTypes": z.array(z.string()).describe(
    "List of AVS external storage types.",
  ).nullish(),
  "avsAssessmentScenario": z.string().describe("AVS Assessment Scenario.")
    .nullish(),
  "isVcfByolEnabled": z.boolean().describe("Is VCF license applied").nullish(),
  "costComponents": z.array(CostComponent).describe(
    "collection of cost components.",
  ).nullish(),
  "reservedInstance": z.string().describe("Reserved instance.").nullish(),
  "totalMonthlyCost": z.number().describe("Total monthly cost.").nullish(),
  "suitability": z.string().describe(
    "Gets or sets the Assessment cloud suitability.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets or sets the Assessment suitability explanation.",
  ).nullish(),
  "numberOfNodes": z.number().int().describe("Recommended number of nodes.")
    .nullish(),
  "cpuUtilization": z.number().describe("Predicted CPU utilization.").nullish(),
  "ramUtilization": z.number().describe("Predicted RAM utilization.").nullish(),
  "storageUtilization": z.number().describe("Predicted storage utilization.")
    .nullish(),
  "totalCpuCores": z.number().describe("Predicted total CPU cores used.")
    .nullish(),
  "totalRamInGB": z.number().describe("Predicted total RAM used in GB.")
    .nullish(),
  "totalStorageInGB": z.number().describe("Predicted total Storage used in GB.")
    .nullish(),
  "avsEstimatedNodes": z.array(AvsEstimatedNode).describe(
    "Estimated AVS SKU for Assessment.",
  ).nullish(),
  "avsEstimatedExternalStorages": z.array(AvsEstimatedExternalStorage).describe(
    "Estimated External Storage for Assessment.",
  ).nullish(),
  "avsEstimatedNetworks": z.array(AvsEstimatedNetwork).describe(
    "Estimated External Storage for Assessment.",
  ).nullish(),
  "cpuHeadroom": z.number().describe(
    "Percentage of CPU capacity reserved for processing additional workloads.",
  ).nullish(),
  "numberOfMachines": z.number().int().describe(
    "Number of machines part of the assessment.",
  ).nullish(),
  "suitabilitySummary": z.record(z.string(), z.number().int().nullable())
    .describe(
      "Cloud suitability summary for all the machines in the assessment.",
    ).nullish(),
  "memOvercommit": z.number().describe("Memory overcommit.").nullish(),
  "dedupeCompression": z.number().describe("De-duplication compression.")
    .nullish(),
  "limitingFactor": z.string().describe("Limiting factor.").nullish(),
  "isStretchClusterEnabled": z.boolean().describe("Is Stretch Cluster Enabled.")
    .nullish(),
  "groupType": z.string().describe("Gets the group type for the assessment.")
    .nullish(),
  "assessmentType": z.string().describe("Assessment type of the assessment.")
    .nullish(),
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated.",
  ).nullish(),
  "azureOfferCode": z.string().describe(
    "Azure Offer code according to which cost estimation is done.",
  ).nullish(),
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
  "pricesTimestamp": z.string().describe(
    "Time when the Azure Prices were queried. Date-Time represented in ISO-8601\nformat.",
  ).nullish(),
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

const AvsAssessment = z.looseObject({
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
  "properties": AvsAssessmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AvsAssessmentPropertiesCreate.nullish(),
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
    "Name of the assessment-project-group-avs-assessment (path parameter assessmentName).",
  ).optional(),
  "properties": AvsAssessmentPropertiesInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/avsAssessments. Registered at `@swamp/azure/migrate/assessment-project-group-avs-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-group-avs-assessment",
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
        "Microsoft.Migrate/assessmentProjects/groups/avsAssessments as last read from Azure",
      schema: AvsAssessment,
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
        "A assessment-project-group-avs-assessment found by list, named from its ARM ID",
      schema: AvsAssessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-group-avs-assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AvsAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-group-avs-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AvsAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-group-avs-assessment resources; each is stored as an item named from its ARM ID. Operations: listByGroup.",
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
