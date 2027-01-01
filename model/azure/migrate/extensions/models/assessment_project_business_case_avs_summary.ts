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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-business-case-avs-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/avsSummaries.
 *
 * Avs summary REST resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/avsSummaries/{avsSummaryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/avsSummaries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/businessCases/avsSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/avsSummaries/{avsSummaryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "businessCaseName": "businessCaseName",
      "avsSummaryName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const YearOnYearCost = z.looseObject({
  "year": z.string().describe("Year value.").nullish(),
  "cost": z.number().describe("Cost for the specified year.").nullish(),
});

const YearOnYearEmissions = z.looseObject({
  "year": z.string().describe("Year value.").nullish(),
  "emissions": z.number().describe("Emissions for the specified year.")
    .nullish(),
});

const YearOnYearEstimates = z.looseObject({
  "onPremisesCost": z.array(YearOnYearCost).describe(
    "Year-on-Year on-premises cost.",
  ).nullish(),
  "azureCost": z.array(YearOnYearCost).describe("Year-on-Year Azure cost.")
    .nullish(),
  "savings": z.array(YearOnYearCost).describe("Year-on-Year savings.")
    .nullish(),
  "onPremisesCapexCost": z.array(YearOnYearCost).describe(
    "Year-on-Year on-premises capex cost.",
  ).nullish(),
  "onPremisesOpexCost": z.array(YearOnYearCost).describe(
    "Year-on-Year on-premises opex cost.",
  ).nullish(),
  "azureCapexCost": z.array(YearOnYearCost).describe(
    "Year-on-Year azure capex cost.",
  ).nullish(),
  "azureOpexCost": z.array(YearOnYearCost).describe(
    "Year-on-Year azure opex cost.",
  ).nullish(),
  "paybackPeriod": z.number().int().describe("Payback period.").nullish(),
  "azureArcEnabledOnPremisesCost": z.array(YearOnYearCost).describe(
    "Year-on-Year azure arc enabled on-premises cost.",
  ).nullish(),
  "futureCost": z.array(YearOnYearCost).describe(
    "Year-on-Year azure with arc enabled on-premises cost.",
  ).nullish(),
  "futureAzureArcEnabledOnPremisesEsuCost": z.array(YearOnYearCost).describe(
    "Year-on-Year azure arc enabled on-premises esu cost of the remaining infra on-premises.",
  ).nullish(),
  "futureOnPremisesEsuCost": z.array(YearOnYearCost).describe(
    "Year-on-Year on-premises esu cost of the remaining infra on-premises.",
  ).nullish(),
  "onPremisesEmissionsEstimates": z.array(YearOnYearEmissions).describe(
    "Year-on-Year on-premises emissions estimates.",
  ).nullish(),
  "azureEmissionsEstimates": z.array(YearOnYearEmissions).describe(
    "Year-on-Year Azure emissions estimates.",
  ).nullish(),
});

const ManagementCostComponent = z.looseObject({
  "name": z.string().describe("Name of Management Cost Component.").nullish(),
  "value": z.number().describe("Cost of Management Component.").nullish(),
});

const ManagementCostDetails = z.looseObject({
  "managementCost": z.number().describe("Management Cost.").nullish(),
  "managementCostComponents": z.array(ManagementCostComponent).describe(
    "Management Cost Components.",
  ).nullish(),
});

const CostDetails = z.looseObject({
  "storageCost": z.number().describe("The storage cost.").nullish(),
  "computeCost": z.number().describe("The compute cost.").nullish(),
  "itLaborCost": z.number().describe("The IT labor cost.").nullish(),
  "networkCost": z.number().describe("The network cost.").nullish(),
  "ahubSavings": z.number().describe("The windows AhubSavings.").nullish(),
  "linuxAhubSavings": z.number().describe("The linux AhubSavings.").nullish(),
  "securityCost": z.number().describe("Security Cost.").nullish(),
  "managementCostDetails": ManagementCostDetails.describe(
    "Management Cost Details.",
  ).nullish(),
  "esuSavings": z.number().describe("esu savings.").nullish(),
  "facilitiesCost": z.number().describe("The facilities cost.").nullish(),
});

const EstimatedCostByOffer = z.looseObject({
  "offerName": z.string().describe("The offer name.").nullish(),
  "cost": z.number().describe("Cost for the offer.").nullish(),
});

const RecommendedAvsNodeTypeSummary = z.looseObject({
  "avsNodeType": z.string().describe("AVS node type.").nullish(),
  "numberOfNodes": z.number().int().describe("Number of nodes.").nullish(),
  "failuresToTolerateAndRaidLevel": z.string().describe(
    "Failures to tolerate and RAID level for the Node.",
  ).nullish(),
});

const EstimatedExternalStorage = z.looseObject({
  "storageType": z.string().describe("External storage type").nullish(),
  "totalStorageInGB": z.number().describe("Total storage allocation in GB")
    .nullish(),
  "storageUtilization": z.number().describe("Percent storage utilization")
    .nullish(),
  "totalStorageCost": z.number().describe("Total storage cost").nullish(),
});

const EstimatedNetwork = z.looseObject({
  "skuType": z.string().describe("Network SKU type.").nullish(),
  "cost": z.number().describe("Network Sku type cost.").nullish(),
});

const ErrorDetail = z.looseObject({
  "code": z.string().describe("Error Code").nullish(),
  "message": z.string().describe("Description of the error occurred").nullish(),
});

const AvsNodeSummary = z.looseObject({
  "serversSuitableForMigration": z.number().int().describe(
    "Servers suitable for migration.",
  ).nullish(),
  "totalNumberOfServers": z.number().int().describe(
    "The total number of servers.",
  ).nullish(),
  "cores": z.number().int().describe("The total number of Avs VM cores.")
    .nullish(),
  "memoryGb": z.number().describe("The total memory in GB.").nullish(),
  "avsNodeCostDetails": CostDetails.describe("The on premises PaaS cost.")
    .nullish(),
  "estimatedCost": z.number().describe("Estimated cost.").nullish(),
  "osLicensingCost": z.number().describe("OS licensing cost.").nullish(),
  "estimatedCostByRecommendedOffer": z.array(EstimatedCostByOffer).describe(
    "Estimated cost by offer.",
  ).nullish(),
  "recommendedAvsNodeTypeSummary": z.array(RecommendedAvsNodeTypeSummary)
    .describe("The recommended VM family summary.").nullish(),
  "estimatedExternalStorage": z.array(EstimatedExternalStorage).describe(
    "Estimated External Storage",
  ).nullish(),
  "estimatedNetwork": z.array(EstimatedNetwork).describe("Estimated Network")
    .nullish(),
  "estimatedCostWithVcfByol": z.number().describe(
    "Estimated Cost With VCF BYOL",
  ).nullish(),
  "errors": z.array(ErrorDetail).describe(
    "Represents errors which might have occurred while calculating AVS Node Summary",
  ).nullish(),
});

const CarbonEmissionsScopeDetails = z.looseObject({
  "compute": z.number().describe(
    "The compute emissions in metric tons of CO2 equivalent (MTCO2e).",
  ).nullish(),
  "storage": z.number().describe(
    "The storage emissions in metric tons of CO2 equivalent (MTCO2e).",
  ).nullish(),
});

const CarbonEmissionsDetails = z.looseObject({
  "scope1": CarbonEmissionsScopeDetails.describe(
    "Scope 1 emissions in metric tons of CO2 equivalent (MTCO2e).",
  ).nullish(),
  "scope2": CarbonEmissionsScopeDetails.describe(
    "Scope 2 emissions in metric tons of CO2 equivalent (MTCO2e).",
  ).nullish(),
  "scope3": CarbonEmissionsScopeDetails.describe(
    "Scope 3 emissions in metric tons of CO2 equivalent (MTCO2e).",
  ).nullish(),
});

const AzureAvsSummary = z.looseObject({
  "yearOnYearEstimates": YearOnYearEstimates.describe(
    "Shows the year-on-year cost overall.",
  ).nullish(),
  "avsNodeSummary": AvsNodeSummary.describe("Avs virtual machine summary.")
    .nullish(),
  "avsCostDetails": CostDetails.describe("The on premises PaaS cost.")
    .nullish(),
  "azureAvsSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The AVS Azure Sustainability Details.",
  ).nullish(),
});

const IaasOsLicensingDetails = z.looseObject({
  "osType": z.string().describe("The OS type.").nullish(),
  "totalCost": z.number().describe("The total cost.").nullish(),
  "decomissionCost": z.number().describe("The decommission cost.").nullish(),
});

const DistributionByOperatingSystem = z.looseObject({
  "osClassificationType": z.string().describe("The Os classification type.")
    .nullish(),
  "count": z.number().int().describe(
    "The number of machines with the OS type classification.",
  ).nullish(),
});

const UtilizationData = z.looseObject({
  "numberOfActiveEntities": z.number().int().describe(
    "The number of active entities.",
  ).nullish(),
  "numberOfInactiveEntities": z.number().int().describe(
    "The number of inactive entities.",
  ).nullish(),
  "numberOfDecommisionEntities": z.number().int().describe(
    "The number of decommission entities.",
  ).nullish(),
  "numberOfUnknownEntities": z.number().int().describe(
    "The number of unknown entities.",
  ).nullish(),
});

const DistributionByVirtualization = z.looseObject({
  "virtualizationType": z.string().describe("The Virtualization type.")
    .nullish(),
  "count": z.number().int().describe(
    "The number of machines with the Virtualization type classification.",
  ).nullish(),
});

const SupportStatusDistribution = z.looseObject({
  "unknownSupport": z.number().int().describe("Unknown support.").nullish(),
  "mainStream": z.number().int().describe("Mainstream support.").nullish(),
  "extended": z.number().int().describe("Extended support.").nullish(),
  "outOfSupport": z.number().int().describe("Out of support.").nullish(),
});

const ServicePackInsight = z.looseObject({
  "unknownServicePack": z.number().int().describe("Unknown support.").nullish(),
  "patched": z.number().int().describe("Patched Service Pack Insight.")
    .nullish(),
  "unpatched": z.number().int().describe("Unpatched Service Pack Insight.")
    .nullish(),
});

const DistributionByType = z.looseObject({
  "type": z.string().describe("Distribution Type.").nullish(),
  "count": z.number().int().describe("Distribution Count.").nullish(),
});

const OnPremisesIaasSummary = z.looseObject({
  "servers": z.number().int().describe("The number of servers.").nullish(),
  "cores": z.number().int().describe("The number of cores.").nullish(),
  "memoryGB": z.number().describe("Total memory in GB.").nullish(),
  "cpuUtilization": z.number().describe("The CPU utilization.").nullish(),
  "memoryUtilization": z.number().describe("The memory utilization.").nullish(),
  "storageUtilization": z.number().describe("The storage utilization.")
    .nullish(),
  "onPremisesIaasCostDetails": CostDetails.describe(
    "The on premises PaaS cost.",
  ).nullish(),
  "onPremisesIaasCostForDecommissioned": CostDetails.describe(
    "The on premises PaaS cost.",
  ).nullish(),
  "osLicensingDetails": z.array(IaasOsLicensingDetails).describe(
    "The OS licensing details.",
  ).nullish(),
  "distributionByOperatingSystem": z.array(DistributionByOperatingSystem)
    .describe("The distribution by operating system.").nullish(),
  "onPremisesUtilizationData": UtilizationData.describe(
    "The SQL on premises utilization insights.",
  ).nullish(),
  "distributionByVirtualization": z.array(DistributionByVirtualization)
    .describe("The distribution by virtualization.").nullish(),
  "iaasOsSupportStatusDistribution": SupportStatusDistribution.describe(
    "Iaas OS Support Status Distribution.",
  ).nullish(),
  "iaasSqlSupportStatusDistribution": SupportStatusDistribution.describe(
    "Iaas Sql Support Status Distribution.",
  ).nullish(),
  "osServicePackInsight": ServicePackInsight.describe(
    "OS Service Pack Insight.",
  ).nullish(),
  "sqlServicePackInsight": ServicePackInsight.describe(
    "Sql Service Pack Insight.",
  ).nullish(),
  "distributionByOperatingSystemVersion": z.array(DistributionByType).describe(
    "Distribution by Operating System Version.",
  ).nullish(),
  "distributionBySqlVersion": z.array(DistributionByType).describe(
    "Distribution by Sql Version.",
  ).nullish(),
  "distributionBySqlEdition": z.array(DistributionByType).describe(
    "Distribution by Sql Edition.",
  ).nullish(),
  "onPremisesIaasSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The on premises Iaas Sustainability details.",
  ).nullish(),
  "onPremisesIaasDecommissionedSustainabilityDetails": CarbonEmissionsDetails
    .describe("The on premises Iaas Sustainability details for Decommissioned.")
    .nullish(),
});

const AvsSummaryProperties = z.looseObject({
  "azureAvsSummary": AzureAvsSummary.describe("The Azure Avs summary.")
    .nullish(),
  "onPremisesAvsSummary": OnPremisesIaasSummary.describe(
    "The on premises IaaS summary.",
  ).nullish(),
});

const AvsSummary = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Gets the Name of the Avs Summary.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AvsSummaryProperties.describe(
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "businessCaseName": z.string().describe("Path parameter businessCaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the assessment-project-business-case-avs-summary (path parameter avsSummaryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/avsSummaries. Registered at `@swamp/azure/migrate/assessment-project-business-case-avs-summary`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-business-case-avs-summary",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, businessCaseName, name",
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
        "Microsoft.Migrate/assessmentProjects/businessCases/avsSummaries as last read from Azure",
      schema: AvsSummary,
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
        "A assessment-project-business-case-avs-summary found by list, named from its ARM ID",
      schema: AvsSummary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AvsSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-business-case-avs-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-business-case-avs-summary resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
