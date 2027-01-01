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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-business-case-overview-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/overviewSummaries.
 *
 * Overview summary REST resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/overviewSummaries/{overviewSummaryName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/overviewSummaries",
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
    "resourceType": "assessmentProjects/businessCases/overviewSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/overviewSummaries/{overviewSummaryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "businessCaseName": "businessCaseName",
      "overviewSummaryName": "name",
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

const ServersDiscovered = z.looseObject({
  "vmWare": z.number().int().describe("Number of servers on VMWare.").nullish(),
  "hyperV": z.number().int().describe("Number of servers on HyperV.").nullish(),
  "physical": z.number().int().describe("Number of physical servers.")
    .nullish(),
  "notApplicable": z.number().int().describe(
    "Number of servers whose virtualization is unknown.",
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

const IaasOsDistribution = z.looseObject({
  "windows": z.number().int().describe("Number of Windows servers.").nullish(),
  "linux": z.number().int().describe("Number of Linux servers.").nullish(),
  "other": z.number().int().describe(
    "Number of servers neither Windows or Linux.",
  ).nullish(),
});

const SupportStatusDistribution = z.looseObject({
  "unknownSupport": z.number().int().describe("Unknown support.").nullish(),
  "mainStream": z.number().int().describe("Mainstream support.").nullish(),
  "extended": z.number().int().describe("Extended support.").nullish(),
  "outOfSupport": z.number().int().describe("Out of support.").nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().int().describe("The value.").nullish(),
});

const PaasDistribution = z.looseObject({
  "sqlServers": z.number().int().describe("Number of SQL Server machines.")
    .nullish(),
  "iisWebServers": z.number().int().describe("Number of IIS Web servers.")
    .nullish(),
  "webAppDistribution": z.array(NameValuePair).describe(
    "Distribution of webapps for each target type.",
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

const OverviewSummaryProperties = z.looseObject({
  "totalAzureCost": z.number().describe("The total Azure cost..").nullish(),
  "totalAzureIaasCost": z.number().describe("The total Azure IaaS cost.")
    .nullish(),
  "totalAzurePaasCost": z.number().describe("The total Azure PaaS cost.")
    .nullish(),
  "totalAzureAvsCost": z.number().describe("The total Avs cost.").nullish(),
  "windowsAhubSavings": z.number().describe("The windows ahub saving.")
    .nullish(),
  "linuxAhubSavings": z.number().describe("The linux ahub saving.").nullish(),
  "sqlAhubSavings": z.number().describe("The sql ahub saving.").nullish(),
  "totalOnPremisesCost": z.number().describe("The total on premises cost.")
    .nullish(),
  "esuSavingsFor4years": z.number().describe("ESU Savings 4 Years.").nullish(),
  "managementCostSavings": z.number().describe("The management cost saving.")
    .nullish(),
  "securityCostSavings": z.number().describe("The security cost saving.")
    .nullish(),
  "yearOnYearEstimates": YearOnYearEstimates.describe(
    "Shows the year-on-year cost overall.",
  ).nullish(),
  "serversDiscovered": ServersDiscovered.describe(
    "Shows the discovered servers by virtualization platform.",
  ).nullish(),
  "utilizationData": UtilizationData.describe(
    "The SQL on premises utilization insights.",
  ).nullish(),
  "iaasOsDistribution": IaasOsDistribution.describe(
    "Shows the infrastructure as a service machine OS distribution.",
  ).nullish(),
  "osSupportStatusDistribution": SupportStatusDistribution.describe(
    "OS Support Status Distribution.",
  ).nullish(),
  "sqlSupportStatusDistribution": SupportStatusDistribution.describe(
    "Sql Support Status Distribution.",
  ).nullish(),
  "paasDistribution": PaasDistribution.describe(
    "Shows the distribution of platforms.",
  ).nullish(),
  "azureArcEnabledOnPremisesCost": z.number().describe(
    "The total Azure arc enabled on-premises cost assuming all on-premises infra is arc enabled.",
  ).nullish(),
  "futureCostIncludingAzureArc": z.number().describe(
    "The final cost including azure and azure arc enabled on-premises considering the remaining on-prem infra is arc enabled.",
  ).nullish(),
  "futureEsuSavingsFor4YearsIncludingAzureArc": z.number().describe(
    "ESU Savings in 4 Years considering the remaining on-prem infra each year is arc enabled.",
  ).nullish(),
  "futureManagementCostSavingsIncludingAzureArc": z.number().describe(
    "The management cost saving considering the remaining on-prem infra is arc enabled",
  ).nullish(),
  "futureSecurityCostSavingsIncludingAzureArc": z.number().describe(
    "The security cost saving considering the remaining on-prem infra is arc enabled.",
  ).nullish(),
  "azureArcServicesCost": z.number().describe(
    "The total cost of services offered by azure arc.",
  ).nullish(),
  "futureAzureIaasCost": z.number().describe(
    "The Iaas component of the future azure cost based on the final migration percentage.",
  ).nullish(),
  "futureAzurePaasCost": z.number().describe(
    "The Paas component of the future azure cost based on the final migration percentage.",
  ).nullish(),
  "futureAzureArcEnabledOnPremisesCost": z.number().describe(
    "The future azure arc cost based on the final migration percentage.",
  ).nullish(),
  "futureAzureArcServicesCost": z.number().describe(
    "The total cost of services offered by azure arc based on the final migration percentage.",
  ).nullish(),
  "totalOnPremisesSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The total on-premises sustainability estimates.",
  ).nullish(),
  "totalAzureSustainabilityDetails": CarbonEmissionsDetails.describe(
    "The total azure sustainability estimates.",
  ).nullish(),
});

const OverviewSummary = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Gets the Name of the Overview Summary.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OverviewSummaryProperties.describe(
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
    "Name of the assessment-project-business-case-overview-summary (path parameter overviewSummaryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases/overviewSummaries. Registered at `@swamp/azure/migrate/assessment-project-business-case-overview-summary`. */
export const model = {
  type:
    "@swamp/azure/migrate/assessment-project-business-case-overview-summary",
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
        "Microsoft.Migrate/assessmentProjects/businessCases/overviewSummaries as last read from Azure",
      schema: OverviewSummary,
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
        "A assessment-project-business-case-overview-summary found by list, named from its ARM ID",
      schema: OverviewSummary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a OverviewSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-business-case-overview-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-business-case-overview-summary resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
