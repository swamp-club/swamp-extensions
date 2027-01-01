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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-business-case
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases.
 *
 * Business case resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}",
    "lro": true,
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases",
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
  "compareSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/compareSummary",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "getReportDownloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}/getReportDownloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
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
    "resourceType": "assessmentProjects/businessCases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/businessCases/{businessCaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "businessCaseName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.azureSettings.perYearMigrationCompletionPercentage[].name",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.azureSettings.perYearMigrationCompletionPercentage[].value",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.computeSettings.computeHardwareMaintenanceCost",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.computeSettings.vmOversubscriptionRatio",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.computeSettings.cpuOversubscriptionRatio",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.computeSettings.virtualizationSoftwareSettings.vMwareCloudFoundationLicenseCost",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.storageSettings.costPerGbPerYear",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.networkSettings.physicalServersPerCabinet",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.networkSettings.averageCostPerCabinet",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.facilitySettings.facilitiesCostPerKwh",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.onPremiseSettings.facilitySettings.powerUtilizationEfficiency",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.azureArcState",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.laborCostPercentage",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.managementSettings",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.managementSettings.monitoringSettings",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.managementSettings.monitoringSettings.logsVolumeInGB",
        "2023-09-09-preview",
        null,
      ],
      [
        "properties.settings.azureArcSettings.managementSettings.monitoringSettings.alertRulesCount",
        "2023-09-09-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NameValuePairInput = z.object({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const AzureSettingsInput = z.object({
  "targetLocation": z.string().describe("Gets or sets azure location."),
  "discountPercentage": z.number().describe("Gets azure Discount percentage.")
    .nullish(),
  "currency": z.string().describe(
    "Business case Currency. Known values: Unknown, USD, DKK, CAD, IDR, JPY, KRW, NZD, NOK, RUB, SAR, ZAR, SEK, TRY, GBP, MXN, MYR, INR, HKD, BRL, TWD, EUR, CHF, ARS, AUD, CNY.",
  ),
  "businessCaseType": z.string().describe(
    "Migration Strategy. Known values: Unknown, OptimizeForCost, IaaSOnly, OptimizeForPaas, AVSOnly.",
  ).nullish(),
  "workloadDiscoverySource": z.string().describe(
    "Workload discovery source. Known values: Unknown, Appliance, Import.",
  ).nullish(),
  "performanceDataStartTime": z.string().describe(
    "Gets start time to use for performance.",
  ).nullish(),
  "performanceDataEndTime": z.string().describe(
    "Gets end time to use for performance.",
  ).nullish(),
  "comfortFactor": z.number().describe("Gets comfort factor.").nullish(),
  "performanceUtilizationPercentile": z.number().describe(
    "Gets utilization percentile for performance.",
  ).nullish(),
  "perYearMigrationCompletionPercentage": z.array(NameValuePairInput).describe(
    "Gets migration completion percentage per year.",
  ).nullish(),
  "infrastructureGrowthRate": z.number().describe(
    "Gets infrastructure growth rate.",
  ).nullish(),
  "wacc": z.number().describe("Gets wACC percentage.").nullish(),
  "networkCostPercentage": z.number().describe("Gets network cost percentage.")
    .nullish(),
  "iaasLaborCostPercentage": z.number().describe(
    "Gets IaaS labour cost percentage.",
  ).nullish(),
  "paasLaborCostPercentage": z.number().describe(
    "Gets PaaS labour cost percentage.",
  ).nullish(),
  "avsLaborCostPercentage": z.number().describe(
    "Gets Avs labour cost percentage.",
  ).nullish(),
  "savingsOption": z.string().describe(
    "Gets the business case savings option type. Known values: Unknown, RI3Year, SavingsPlan3Year.",
  ).nullish(),
});

const SqlServerLicensingSettingsInput = z.object({
  "version": z.string().describe(
    "SQL Server version. Known values: Unknown, Enterprise, Standard.",
  ),
  "licenseCost": z.number().describe("Licence cost."),
  "softwareAssuranceCost": z.number().describe("Software assurance (SA) cost."),
});

const WindowsServerLicensingSettingsInput = z.object({
  "licenseCost": z.number().describe("Licence Cost."),
  "softwareAssuranceCost": z.number().describe("Software assurance (SA) cost."),
  "licensesPerCore": z.number().int().describe("Licenses per core."),
});

const LinuxServerLicensingSettingsInput = z.object({
  "licenseCost": z.number().describe("Licence Cost."),
});

const VirtualizationSoftwareSettingsInput = z.object({
  "vMwareCloudFoundationLicenseCost": z.number().describe(
    "VMware cloud foundation license cost.",
  ),
});

const ComputeSettingsInput = z.object({
  "hyperthreadCoreToMemoryRatio": z.number().describe(
    "Hyperthread core to memory ratio.",
  ),
  "price": z.number().describe("Compute Price."),
  "computeHardwareMaintenanceCost": z.number().describe(
    "Compute Hardware Maintenance Cost.",
  ),
  "vmOversubscriptionRatio": z.number().describe("VM Oversubscription Ratio."),
  "cpuOversubscriptionRatio": z.number().describe(
    "CPU Oversubscription Ratio.",
  ),
  "sqlServerLicensing": z.array(SqlServerLicensingSettingsInput).describe(
    "SQL Server licensing settings.",
  ),
  "windowsServerLicensing": WindowsServerLicensingSettingsInput.describe(
    "Windows Server licensing settings.",
  ),
  "rhelLinuxServerLicensing": LinuxServerLicensingSettingsInput.describe(
    "Linux Rhel Server licensing settings.",
  ),
  "suseLinuxServerLicensing": LinuxServerLicensingSettingsInput.describe(
    "Linux Suse Server licensing settings.",
  ),
  "virtualizationSoftwareSettings": VirtualizationSoftwareSettingsInput
    .describe("Virtualization software settings."),
});

const StorageSettingsInput = z.object({
  "costPerGbPerYear": z.number().describe("Cost per gigabyte per year."),
  "maintainanceCostPercentageToAcquisitionCost": z.number().describe(
    "Maintenance cost percentage.",
  ),
});

const NetworkSettingsInput = z.object({
  "maintenanceCostPercentage": z.number().describe(
    "Network maintenance cost percentage.",
  ),
  "physicalServersPerCabinet": z.number().int().describe(
    "Number of physical servers per cabinet",
  ),
  "averageCostPerCabinet": z.number().describe("Average cost per cabinet"),
});

const FacilitySettingsInput = z.object({
  "facilitiesCostPerKwh": z.number().describe("The facilities cost.").nullish(),
  "powerUtilizationEfficiency": z.number().describe(
    "Power utilization Efficiency.",
  ),
});

const LaborSettingsInput = z.object({
  "physicalServersPerAdmin": z.number().int().describe(
    "Physical servers per administrator.",
  ),
  "virtualMachinesPerAdmin": z.number().int().describe(
    "Virtual machines per administrator.",
  ),
  "hourlyAdminCost": z.number().describe("Hourly administrator cost."),
});

const SecuritySettingsInput = z.object({
  "serverSecurityCostPerServerPerYear": z.number().describe(
    "Physical servers per administrator.",
  ),
  "sqlServerSecurityCostPerServerPerYear": z.number().describe(
    "Virtual machines per administrator.",
  ),
});

const HypervLicenseInput = z.object({
  "licenseCost": z.number().describe("Cost of a licence."),
  "licenseType": z.string().describe(
    "HyperV licence type. Known values: Unknown, Datacentre, Standard.",
  ),
});

const HypervVirtualizationManagementSettingsInput = z.object({
  "numberOfPhysicalCoresPerLicense": z.number().int().describe(
    "Number of physical cores per licence.",
  ),
  "softwareAssuranceCost": z.number().describe("Software Assurance Cost."),
  "licenseAndSupportList": z.array(HypervLicenseInput).describe(
    "Licence and support list.",
  ),
});

const ThirdPartyManagementSettingsInput = z.object({
  "licenseCost": z.number().describe("License Cost."),
  "supportCost": z.number().describe("Support Cost."),
});

const OtherManagementCostsSettingsInput = z.object({
  "monitoringCostPerServerPerYear": z.number().describe(
    "Monitoring Cost Per Server Per Year.",
  ),
  "patchingCostPerServerPerYear": z.number().describe(
    "Patching Cost Per Server Per Year.",
  ),
  "dataProtectionCostPerServerPerYear": z.number().describe(
    "Data Protection Cost Per Server Per Year.",
  ),
});

const ManagementSettingsInput = z.object({
  "hypervVirtualizationManagementSettings":
    HypervVirtualizationManagementSettingsInput.describe(
      "HyperV Virtualization Management Settings.",
    ),
  "thirdPartyManagementSettings": ThirdPartyManagementSettingsInput.describe(
    "Third Party Management Settings.",
  ),
  "otherManagementCostsSettings": OtherManagementCostsSettingsInput.describe(
    "Other Management Costs Settings.",
  ),
});

const OnPremiseSettingsInput = z.object({
  "computeSettings": ComputeSettingsInput.describe("Compute settings."),
  "storageSettings": StorageSettingsInput.describe("Storage settings."),
  "networkSettings": NetworkSettingsInput.describe("Network settings."),
  "facilitySettings": FacilitySettingsInput.describe("Facility settings."),
  "laborSettings": LaborSettingsInput.describe("Labour settings."),
  "securitySettings": SecuritySettingsInput.describe("Security settings."),
  "managementSettings": ManagementSettingsInput.describe("Management settings.")
    .nullish(),
});

const AzureArcMonitoringSettingsInput = z.object({
  "logsVolumeInGB": z.number().describe("Logs volume settings."),
  "alertRulesCount": z.number().int().describe(
    "Number of alert rules settings.",
  ),
});

const AzureArcManagementSettingsInput = z.object({
  "monitoringSettings": AzureArcMonitoringSettingsInput.describe(
    "Gets the azure arc monitoring settings.",
  ),
});

const AzureArcSettingsInput = z.object({
  "azureArcState": z.string().describe(
    "AzureArc state indicates whether to include azure arc related costs in on-premises or not. Known values: Disabled, Enabled, Unknown.",
  ),
  "laborCostPercentage": z.number().describe(
    "Gets Azure arc labour cost percentage.",
  ).nullish(),
  "managementSettings": AzureArcManagementSettingsInput.describe(
    "Management settings.",
  ).nullish(),
});

const SettingsInput = z.object({
  "azureSettings": AzureSettingsInput.describe(
    "Azure settings for a business case.",
  ),
  "onPremiseSettings": OnPremiseSettingsInput.describe("On-premise settings.")
    .nullish(),
  "azureArcSettings": AzureArcSettingsInput.describe("Azure arc settings.")
    .nullish(),
});

const BusinessCasePropertiesInput = z.object({
  "settings": SettingsInput.describe("Business case settings.").nullish(),
});

const NameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.number().nullish(),
});

const AzureSettingsCreate: z.ZodType = z.object({
  "targetLocation": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "currency": z.string().nullish(),
  "businessCaseType": z.string().nullish(),
  "workloadDiscoverySource": z.string().nullish(),
  "performanceDataStartTime": z.string().nullish(),
  "performanceDataEndTime": z.string().nullish(),
  "comfortFactor": z.number().nullish(),
  "performanceUtilizationPercentile": z.number().nullish(),
  "perYearMigrationCompletionPercentage": z.array(NameValuePairCreate)
    .nullish(),
  "infrastructureGrowthRate": z.number().nullish(),
  "wacc": z.number().nullish(),
  "networkCostPercentage": z.number().nullish(),
  "iaasLaborCostPercentage": z.number().nullish(),
  "paasLaborCostPercentage": z.number().nullish(),
  "avsLaborCostPercentage": z.number().nullish(),
  "savingsOption": z.string().nullish(),
});

const SqlServerLicensingSettingsCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "licenseCost": z.number().nullish(),
  "softwareAssuranceCost": z.number().nullish(),
});

const WindowsServerLicensingSettingsCreate: z.ZodType = z.object({
  "licenseCost": z.number().nullish(),
  "softwareAssuranceCost": z.number().nullish(),
  "licensesPerCore": z.number().int().nullish(),
});

const LinuxServerLicensingSettingsCreate: z.ZodType = z.object({
  "licenseCost": z.number().nullish(),
});

const VirtualizationSoftwareSettingsCreate: z.ZodType = z.object({
  "vMwareCloudFoundationLicenseCost": z.number().nullish(),
});

const ComputeSettingsCreate: z.ZodType = z.object({
  "hyperthreadCoreToMemoryRatio": z.number().nullish(),
  "price": z.number().nullish(),
  "computeHardwareMaintenanceCost": z.number().nullish(),
  "vmOversubscriptionRatio": z.number().nullish(),
  "cpuOversubscriptionRatio": z.number().nullish(),
  "sqlServerLicensing": z.array(SqlServerLicensingSettingsCreate).nullish(),
  "windowsServerLicensing": WindowsServerLicensingSettingsCreate.nullish(),
  "rhelLinuxServerLicensing": LinuxServerLicensingSettingsCreate.nullish(),
  "suseLinuxServerLicensing": LinuxServerLicensingSettingsCreate.nullish(),
  "virtualizationSoftwareSettings": VirtualizationSoftwareSettingsCreate
    .nullish(),
});

const StorageSettingsCreate: z.ZodType = z.object({
  "costPerGbPerYear": z.number().nullish(),
  "maintainanceCostPercentageToAcquisitionCost": z.number().nullish(),
});

const NetworkSettingsCreate: z.ZodType = z.object({
  "maintenanceCostPercentage": z.number().nullish(),
  "physicalServersPerCabinet": z.number().int().nullish(),
  "averageCostPerCabinet": z.number().nullish(),
});

const FacilitySettingsCreate: z.ZodType = z.object({
  "facilitiesCostPerKwh": z.number().nullish(),
  "powerUtilizationEfficiency": z.number().nullish(),
});

const LaborSettingsCreate: z.ZodType = z.object({
  "physicalServersPerAdmin": z.number().int().nullish(),
  "virtualMachinesPerAdmin": z.number().int().nullish(),
  "hourlyAdminCost": z.number().nullish(),
});

const SecuritySettingsCreate: z.ZodType = z.object({
  "serverSecurityCostPerServerPerYear": z.number().nullish(),
  "sqlServerSecurityCostPerServerPerYear": z.number().nullish(),
});

const HypervLicenseCreate: z.ZodType = z.object({
  "licenseCost": z.number().nullish(),
  "licenseType": z.string().nullish(),
});

const HypervVirtualizationManagementSettingsCreate: z.ZodType = z.object({
  "numberOfPhysicalCoresPerLicense": z.number().int().nullish(),
  "softwareAssuranceCost": z.number().nullish(),
  "licenseAndSupportList": z.array(HypervLicenseCreate).nullish(),
});

const ThirdPartyManagementSettingsCreate: z.ZodType = z.object({
  "licenseCost": z.number().nullish(),
  "supportCost": z.number().nullish(),
});

const OtherManagementCostsSettingsCreate: z.ZodType = z.object({
  "monitoringCostPerServerPerYear": z.number().nullish(),
  "patchingCostPerServerPerYear": z.number().nullish(),
  "dataProtectionCostPerServerPerYear": z.number().nullish(),
});

const ManagementSettingsCreate: z.ZodType = z.object({
  "hypervVirtualizationManagementSettings":
    HypervVirtualizationManagementSettingsCreate.nullish(),
  "thirdPartyManagementSettings": ThirdPartyManagementSettingsCreate.nullish(),
  "otherManagementCostsSettings": OtherManagementCostsSettingsCreate.nullish(),
});

const OnPremiseSettingsCreate: z.ZodType = z.object({
  "computeSettings": ComputeSettingsCreate.nullish(),
  "storageSettings": StorageSettingsCreate.nullish(),
  "networkSettings": NetworkSettingsCreate.nullish(),
  "facilitySettings": FacilitySettingsCreate.nullish(),
  "laborSettings": LaborSettingsCreate.nullish(),
  "securitySettings": SecuritySettingsCreate.nullish(),
  "managementSettings": ManagementSettingsCreate.nullish(),
});

const AzureArcMonitoringSettingsCreate: z.ZodType = z.object({
  "logsVolumeInGB": z.number().nullish(),
  "alertRulesCount": z.number().int().nullish(),
});

const AzureArcManagementSettingsCreate: z.ZodType = z.object({
  "monitoringSettings": AzureArcMonitoringSettingsCreate.nullish(),
});

const AzureArcSettingsCreate: z.ZodType = z.object({
  "azureArcState": z.string().nullish(),
  "laborCostPercentage": z.number().nullish(),
  "managementSettings": AzureArcManagementSettingsCreate.nullish(),
});

const SettingsCreate: z.ZodType = z.object({
  "azureSettings": AzureSettingsCreate.nullish(),
  "onPremiseSettings": OnPremiseSettingsCreate.nullish(),
  "azureArcSettings": AzureArcSettingsCreate.nullish(),
});

const BusinessCasePropertiesCreate: z.ZodType = z.object({
  "settings": SettingsCreate.nullish(),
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

const NameValuePair = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const AzureSettings = z.looseObject({
  "targetLocation": z.string().describe("Gets or sets azure location.")
    .nullish(),
  "discountPercentage": z.number().describe("Gets azure Discount percentage.")
    .nullish(),
  "currency": z.string().describe("Business case Currency.").nullish(),
  "businessCaseType": z.string().describe("Migration Strategy.").nullish(),
  "workloadDiscoverySource": z.string().describe("Workload discovery source.")
    .nullish(),
  "performanceDataStartTime": z.string().describe(
    "Gets start time to use for performance.",
  ).nullish(),
  "performanceDataEndTime": z.string().describe(
    "Gets end time to use for performance.",
  ).nullish(),
  "comfortFactor": z.number().describe("Gets comfort factor.").nullish(),
  "performanceUtilizationPercentile": z.number().describe(
    "Gets utilization percentile for performance.",
  ).nullish(),
  "perYearMigrationCompletionPercentage": z.array(NameValuePair).describe(
    "Gets migration completion percentage per year.",
  ).nullish(),
  "infrastructureGrowthRate": z.number().describe(
    "Gets infrastructure growth rate.",
  ).nullish(),
  "wacc": z.number().describe("Gets wACC percentage.").nullish(),
  "networkCostPercentage": z.number().describe("Gets network cost percentage.")
    .nullish(),
  "iaasLaborCostPercentage": z.number().describe(
    "Gets IaaS labour cost percentage.",
  ).nullish(),
  "paasLaborCostPercentage": z.number().describe(
    "Gets PaaS labour cost percentage.",
  ).nullish(),
  "avsLaborCostPercentage": z.number().describe(
    "Gets Avs labour cost percentage.",
  ).nullish(),
  "savingsOption": z.string().describe(
    "Gets the business case savings option type.",
  ).nullish(),
});

const SqlServerLicensingSettings = z.looseObject({
  "version": z.string().describe("SQL Server version.").nullish(),
  "licenseCost": z.number().describe("Licence cost.").nullish(),
  "softwareAssuranceCost": z.number().describe("Software assurance (SA) cost.")
    .nullish(),
});

const WindowsServerLicensingSettings = z.looseObject({
  "licenseCost": z.number().describe("Licence Cost.").nullish(),
  "softwareAssuranceCost": z.number().describe("Software assurance (SA) cost.")
    .nullish(),
  "licensesPerCore": z.number().int().describe("Licenses per core.").nullish(),
});

const LinuxServerLicensingSettings = z.looseObject({
  "licenseCost": z.number().describe("Licence Cost.").nullish(),
});

const VirtualizationSoftwareSettings = z.looseObject({
  "vMwareCloudFoundationLicenseCost": z.number().describe(
    "VMware cloud foundation license cost.",
  ).nullish(),
});

const ComputeSettings = z.looseObject({
  "hyperthreadCoreToMemoryRatio": z.number().describe(
    "Hyperthread core to memory ratio.",
  ).nullish(),
  "price": z.number().describe("Compute Price.").nullish(),
  "computeHardwareMaintenanceCost": z.number().describe(
    "Compute Hardware Maintenance Cost.",
  ).nullish(),
  "vmOversubscriptionRatio": z.number().describe("VM Oversubscription Ratio.")
    .nullish(),
  "cpuOversubscriptionRatio": z.number().describe("CPU Oversubscription Ratio.")
    .nullish(),
  "sqlServerLicensing": z.array(SqlServerLicensingSettings).describe(
    "SQL Server licensing settings.",
  ).nullish(),
  "windowsServerLicensing": WindowsServerLicensingSettings.describe(
    "Windows Server licensing settings.",
  ).nullish(),
  "rhelLinuxServerLicensing": LinuxServerLicensingSettings.describe(
    "Linux Rhel Server licensing settings.",
  ).nullish(),
  "suseLinuxServerLicensing": LinuxServerLicensingSettings.describe(
    "Linux Suse Server licensing settings.",
  ).nullish(),
  "virtualizationSoftwareSettings": VirtualizationSoftwareSettings.describe(
    "Virtualization software settings.",
  ).nullish(),
});

const StorageSettings = z.looseObject({
  "costPerGbPerYear": z.number().describe("Cost per gigabyte per year.")
    .nullish(),
  "maintainanceCostPercentageToAcquisitionCost": z.number().describe(
    "Maintenance cost percentage.",
  ).nullish(),
});

const NetworkSettings = z.looseObject({
  "maintenanceCostPercentage": z.number().describe(
    "Network maintenance cost percentage.",
  ).nullish(),
  "physicalServersPerCabinet": z.number().int().describe(
    "Number of physical servers per cabinet",
  ).nullish(),
  "averageCostPerCabinet": z.number().describe("Average cost per cabinet")
    .nullish(),
});

const FacilitySettings = z.looseObject({
  "facilitiesCostPerKwh": z.number().describe("The facilities cost.").nullish(),
  "powerUtilizationEfficiency": z.number().describe(
    "Power utilization Efficiency.",
  ).nullish(),
});

const LaborSettings = z.looseObject({
  "physicalServersPerAdmin": z.number().int().describe(
    "Physical servers per administrator.",
  ).nullish(),
  "virtualMachinesPerAdmin": z.number().int().describe(
    "Virtual machines per administrator.",
  ).nullish(),
  "hourlyAdminCost": z.number().describe("Hourly administrator cost.")
    .nullish(),
});

const SecuritySettings = z.looseObject({
  "serverSecurityCostPerServerPerYear": z.number().describe(
    "Physical servers per administrator.",
  ).nullish(),
  "sqlServerSecurityCostPerServerPerYear": z.number().describe(
    "Virtual machines per administrator.",
  ).nullish(),
});

const HypervLicense = z.looseObject({
  "licenseCost": z.number().describe("Cost of a licence.").nullish(),
  "licenseType": z.string().describe("HyperV licence type.").nullish(),
});

const HypervVirtualizationManagementSettings = z.looseObject({
  "numberOfPhysicalCoresPerLicense": z.number().int().describe(
    "Number of physical cores per licence.",
  ).nullish(),
  "softwareAssuranceCost": z.number().describe("Software Assurance Cost.")
    .nullish(),
  "licenseAndSupportList": z.array(HypervLicense).describe(
    "Licence and support list.",
  ).nullish(),
});

const ThirdPartyManagementSettings = z.looseObject({
  "licenseCost": z.number().describe("License Cost.").nullish(),
  "supportCost": z.number().describe("Support Cost.").nullish(),
});

const OtherManagementCostsSettings = z.looseObject({
  "monitoringCostPerServerPerYear": z.number().describe(
    "Monitoring Cost Per Server Per Year.",
  ).nullish(),
  "patchingCostPerServerPerYear": z.number().describe(
    "Patching Cost Per Server Per Year.",
  ).nullish(),
  "dataProtectionCostPerServerPerYear": z.number().describe(
    "Data Protection Cost Per Server Per Year.",
  ).nullish(),
});

const ManagementSettings = z.looseObject({
  "hypervVirtualizationManagementSettings":
    HypervVirtualizationManagementSettings.describe(
      "HyperV Virtualization Management Settings.",
    ).nullish(),
  "thirdPartyManagementSettings": ThirdPartyManagementSettings.describe(
    "Third Party Management Settings.",
  ).nullish(),
  "otherManagementCostsSettings": OtherManagementCostsSettings.describe(
    "Other Management Costs Settings.",
  ).nullish(),
});

const OnPremiseSettings = z.looseObject({
  "computeSettings": ComputeSettings.describe("Compute settings.").nullish(),
  "storageSettings": StorageSettings.describe("Storage settings.").nullish(),
  "networkSettings": NetworkSettings.describe("Network settings.").nullish(),
  "facilitySettings": FacilitySettings.describe("Facility settings.").nullish(),
  "laborSettings": LaborSettings.describe("Labour settings.").nullish(),
  "securitySettings": SecuritySettings.describe("Security settings.").nullish(),
  "managementSettings": ManagementSettings.describe("Management settings.")
    .nullish(),
});

const AzureArcMonitoringSettings = z.looseObject({
  "logsVolumeInGB": z.number().describe("Logs volume settings.").nullish(),
  "alertRulesCount": z.number().int().describe(
    "Number of alert rules settings.",
  ).nullish(),
});

const AzureArcManagementSettings = z.looseObject({
  "monitoringSettings": AzureArcMonitoringSettings.describe(
    "Gets the azure arc monitoring settings.",
  ).nullish(),
});

const AzureArcSettings = z.looseObject({
  "azureArcState": z.string().describe(
    "AzureArc state indicates whether to include azure arc related costs in on-premises or not.",
  ).nullish(),
  "laborCostPercentage": z.number().describe(
    "Gets Azure arc labour cost percentage.",
  ).nullish(),
  "managementSettings": AzureArcManagementSettings.describe(
    "Management settings.",
  ).nullish(),
});

const Settings = z.looseObject({
  "azureSettings": AzureSettings.describe("Azure settings for a business case.")
    .nullish(),
  "onPremiseSettings": OnPremiseSettings.describe("On-premise settings.")
    .nullish(),
  "azureArcSettings": AzureArcSettings.describe("Azure arc settings.")
    .nullish(),
});

const ReportDetails = z.looseObject({
  "reportType": z.string().describe("Report type.").nullish(),
  "reportStatus": z.string().describe("Report status.").nullish(),
});

const BusinessCaseScope = z.looseObject({
  "scopeType": z.string().describe("Scope type.").nullish(),
  "azureResourceGraphQuery": z.string().describe("ARG query.").nullish(),
});

const BusinessCaseProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "settings": Settings.describe("Business case settings.").nullish(),
  "state": z.string().describe("Business case state.").nullish(),
  "reportStatusDetails": z.array(ReportDetails).describe(
    "Gets the state of business case reports.",
  ).nullish(),
  "businessCaseScope": BusinessCaseScope.describe(
    "Gets the business case scope.",
  ).nullish(),
});

const BusinessCase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Business case ARM name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BusinessCaseProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BusinessCasePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the assessment-project-business-case (path parameter businessCaseName).",
  ).optional(),
  "properties": BusinessCasePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/businessCases. Registered at `@swamp/azure/migrate/assessment-project-business-case`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-business-case",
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
        "Microsoft.Migrate/assessmentProjects/businessCases as last read from Azure",
      schema: BusinessCase,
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
        "A assessment-project-business-case found by list, named from its ARM ID",
      schema: BusinessCase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-business-case, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BusinessCase",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-business-case is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BusinessCase",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-business-case resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
    "compareSummary": {
      description: "A long-running resource action.",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["compareSummary"],
          "compareSummary",
          args,
          true,
        ),
    },
    "getReportDownloadUrl": {
      description:
        "Get the URL for downloading the business case in a report format.",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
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
