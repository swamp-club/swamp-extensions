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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-business-case-paas-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/paasSummaries.
 *
 * Paas summary REST resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/paasSummaries/{paasSummaryName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/paasSummaries",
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
    "resourceType": "assessmentProjects/businessCases/paasSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/paasSummaries/{paasSummaryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "businessCaseName": "businessCaseName",
      "paasSummaryName": "name",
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

const EstimatedCostByTarget = z.looseObject({
  "azureSqlMiCost": z.number().describe("Azure SQL MI cost.").nullish(),
  "azureSqlDbCost": z.number().describe("Azure SQL DB cost.").nullish(),
  "appServiceCost": z.number().describe("Azure App Service cost.").nullish(),
  "appServiceContainerCost": z.number().describe(
    "Azure App Service Containers cost.",
  ).nullish(),
  "azureKubernetesServiceCost": z.number().describe(
    "Azure Kubernetes Service cost.",
  ).nullish(),
});

const EstimatedCostByOffer = z.looseObject({
  "offerName": z.string().describe("The offer name.").nullish(),
  "cost": z.number().describe("Cost for the offer.").nullish(),
});

const SqlServiceTier = z.looseObject({
  "serviceTierName": z.string().describe("The service tier name.").nullish(),
  "serviceTierNumber": z.number().describe(
    "The number of sql entities with this tier.",
  ).nullish(),
});

const AzureSqlSummary = z.looseObject({
  "estimatedCostByOffer": z.array(EstimatedCostByOffer).describe(
    "Estimated cost by recommended offer.",
  ).nullish(),
  "distributionByServiceTier": z.array(SqlServiceTier).describe(
    "Distribution by service tiers, retaining just to support older Business cases.",
  ).nullish(),
  "distributionByServiceTierForSqlMi": z.array(SqlServiceTier).describe(
    "Distribution by service tiers for SQL MI.",
  ).nullish(),
  "distributionByServiceTierForSqlDb": z.array(SqlServiceTier).describe(
    "Distribution by service tiers for SQL DB.",
  ).nullish(),
});

const AppServiceSku = z.looseObject({
  "skuName": z.string().describe("The SKU name.").nullish(),
  "cost": z.number().describe("The cost details.").nullish(),
  "count": z.number().int().describe("The number of service plans recommended.")
    .nullish(),
});

const WebAppDistribution = z.looseObject({
  "webAppType": z.string().describe("WebApp type.").nullish(),
  "numberOfWebApps": z.number().describe("The cost details.").nullish(),
});

const AzureAppServiceSummary = z.looseObject({
  "estimatedCostByOffer": z.array(EstimatedCostByOffer).describe(
    "Estimated cost by recommendation offer.",
  ).nullish(),
  "distributionBySku": z.array(AppServiceSku).describe("Distribution by SKU.")
    .nullish(),
  "distributionByApp": z.array(WebAppDistribution).describe(
    "Distribution by application type.",
  ).nullish(),
});

const WebAppTargetSku = z.looseObject({
  "skuName": z.string().describe("The SKU name.").nullish(),
  "cost": z.number().describe("The cost details.").nullish(),
  "count": z.number().int().describe(
    "The number of service plans or node pools recommended.",
  ).nullish(),
});

const AzureAppServiceContainerSummary = z.looseObject({
  "estimatedCostByOffer": z.array(EstimatedCostByOffer).describe(
    "Estimated cost by recommendation offer.",
  ).nullish(),
  "distributionBySku": z.array(WebAppTargetSku).describe("Distribution by SKU.")
    .nullish(),
  "distributionByApp": z.array(WebAppDistribution).describe(
    "Distribution by application type.",
  ).nullish(),
});

const AzureKubernetesServiceSummary = z.looseObject({
  "estimatedCostByOffer": z.array(EstimatedCostByOffer).describe(
    "Estimated cost by recommendation offer.",
  ).nullish(),
  "distributionBySku": z.array(WebAppTargetSku).describe("Distribution by SKU.")
    .nullish(),
  "distributionByApp": z.array(WebAppDistribution).describe(
    "Distribution by application type.",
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

const AzurePaasSummary = z.looseObject({
  "totalSqlEntities": z.number().int().describe("Number of Sql instances.")
    .nullish(),
  "suitableSqlEntities": z.number().int().describe("Suitable Sql instances.")
    .nullish(),
  "totalWebApps": z.number().int().describe("Number of web applications.")
    .nullish(),
  "suitableWebApps": z.number().int().describe("Suitable web applications.")
    .nullish(),
  "cores": z.number().int().describe("Number of cores.").nullish(),
  "memory": z.number().describe("Memory Utilization.").nullish(),
  "storage": z.number().describe("Storage Utilization.").nullish(),
  "estimatedCostByTarget": EstimatedCostByTarget.describe(
    "Shows the estimated cost by target.",
  ).nullish(),
  "estimatedSqlServerLicensingCost": z.number().describe(
    "estimated SQL Server licensing cost.",
  ).nullish(),
  "azureSqlSummary": AzureSqlSummary.describe("Shows the Azure SQL details.")
    .nullish(),
  "azureAppServiceSummary": AzureAppServiceSummary.describe(
    "Shows Azure App Service summary.",
  ).nullish(),
  "azureAppServiceContainerSummary": AzureAppServiceContainerSummary.describe(
    "Shows Azure App Service Container summary.",
  ).nullish(),
  "azureKubernetesServiceSummary": AzureKubernetesServiceSummary.describe(
    "Shows Azure Kubernetes Service summary.",
  ).nullish(),
  "totalAzurePaasCost": CostDetails.describe("The on premises PaaS cost.")
    .nullish(),
  "azurePaasSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The Azure PaaS Sustainability Emissions Details.",
  ).nullish(),
});

const OnPremisesPaasLicensingCost = z.looseObject({
  "version": z.string().describe("The version.").nullish(),
  "totalCost": z.number().describe("The total cost.").nullish(),
  "decomissionServerCost": z.number().describe(
    "The decommissioned server cost.",
  ).nullish(),
});

const SqlVersionDetails = z.looseObject({
  "sqlVersion": z.string().describe("The SQL version.").nullish(),
  "numberOfInstances": z.number().int().describe(
    "Number of instances with the above SQL version.",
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

const DistributionByType = z.looseObject({
  "type": z.string().describe("Distribution Type.").nullish(),
  "count": z.number().int().describe("Distribution Count.").nullish(),
});

const OnPremisesSqlSummary = z.looseObject({
  "sqlInstances": z.number().int().describe("The number of SQL instances.")
    .nullish(),
  "sqlDatabases": z.number().int().describe("The number of SQL databases.")
    .nullish(),
  "distributionBySqlVersion": z.array(SqlVersionDetails).describe(
    "Distribution by SQL version.",
  ).nullish(),
  "sqlOnPremisesUtilizationData": UtilizationData.describe(
    "The SQL on premises utilization insights.",
  ).nullish(),
  "distributionBySqlEdition": z.array(DistributionByType).describe(
    "Distribution by Sql Edition.",
  ).nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().int().describe("The value.").nullish(),
});

const OnPremisesWebAppSummary = z.looseObject({
  "numberOfWebServers": z.number().int().describe("The number of web servers.")
    .nullish(),
  "numberOfWebApplications": z.number().int().describe(
    "The number of web applications.",
  ).nullish(),
  "numberOfWebAppsPerType": z.array(NameValuePair).describe(
    "The number of web applications per web application type.",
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

const OnPremisesPaasSummary = z.looseObject({
  "totalServers": z.number().int().describe("Total servers.").nullish(),
  "cpuUtilization": z.number().describe("CPU utilization percentage.")
    .nullish(),
  "memoryUtilization": z.number().describe("Memory utilization percentage.")
    .nullish(),
  "totalOnPremisesPaasCost": CostDetails.describe("The on premises PaaS cost.")
    .nullish(),
  "onPremisesPaasCostForDecommisioned": CostDetails.describe(
    "The on premises PaaS cost.",
  ).nullish(),
  "onPremisesPaasLicensingCost": OnPremisesPaasLicensingCost.describe(
    "The on premises paas licensing cost.",
  ).nullish(),
  "onPremisesSqlSummary": OnPremisesSqlSummary.describe(
    "The on premises SQL summary.",
  ).nullish(),
  "onPremisesWebAppSummary": OnPremisesWebAppSummary.describe(
    "The on premises web application summary.",
  ).nullish(),
  "osSupportStatusDistribution": SupportStatusDistribution.describe(
    "OS Support Status Distribution.",
  ).nullish(),
  "sqlSupportStatusDistribution": SupportStatusDistribution.describe(
    "Sql Support Status Distribution.",
  ).nullish(),
  "osServicePackInsight": ServicePackInsight.describe(
    "OS Service Pack Insight.",
  ).nullish(),
  "sqlServicePackInsight": ServicePackInsight.describe(
    "Sql Service Pack Insight.",
  ).nullish(),
  "onPremisesPaasSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The on premises PaaS sustainability details.",
  ).nullish(),
  "onPremisesPaasDecommissionedSustainabilityDetails": CarbonEmissionsDetails
    .describe("The on premises Paas Sustainability details for Decommissioned.")
    .nullish(),
});

const PaasSummaryProperties = z.looseObject({
  "azure": AzurePaasSummary.describe("Shows the PaaS Azure summary.").nullish(),
  "onPremises": OnPremisesPaasSummary.describe(
    "Shows platform as a service (PaaS) summary.",
  ).nullish(),
});

const PaasSummary = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Gets the Name of the Paas Summary.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PaasSummaryProperties.describe(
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
    "Name of the assessment-project-business-case-paas-summary (path parameter paasSummaryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/paasSummaries. Registered at `@swamp/azure/migrate/assessment-project-business-case-paas-summary`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-business-case-paas-summary",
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
        "Microsoft.Migrate/assessmentProjects/businessCases/paasSummaries as last read from Azure",
      schema: PaasSummary,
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
        "A assessment-project-business-case-paas-summary found by list, named from its ARM ID",
      schema: PaasSummary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a PaasSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-business-case-paas-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-business-case-paas-summary resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
