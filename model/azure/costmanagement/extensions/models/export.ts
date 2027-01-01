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

// Auto-generated extension model for @swamp/azure/costmanagement/export
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/exports.
 *
 * An export resource.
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
    "path": "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/exports",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}/run",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "timePeriod",
        "wire": "timePeriod",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
  "getExecutionHistory": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}/runHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "exports",
    "instancePath":
      "/{scope}/providers/Microsoft.CostManagement/exports/{exportName}",
    "pathParams": {
      "scope": "scope",
      "exportName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties.deliveryInfo.destination.type",
        "2025-03-01",
        null,
      ],
      [
        "properties.deliveryInfo.destination.sasToken",
        "2021-01-01",
        null,
      ],
      [
        "properties.deliveryInfo.destination.storageAccount",
        "2021-01-01",
        null,
      ],
      [
        "properties.definition.dataSet",
        "2019-11-01",
        null,
      ],
      [
        "properties.definition.dataSet.granularity",
        "2019-11-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration",
        "2019-11-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration.columns",
        "2019-11-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration.dataVersion",
        "2025-03-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration.filters",
        "2025-03-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration.filters[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.definition.dataSet.configuration.filters[].value",
        "2025-03-01",
        null,
      ],
      [
        "properties.runHistory",
        "2020-06-01",
        null,
      ],
      [
        "properties.partitionData",
        "2021-01-01",
        null,
      ],
      [
        "properties.dataOverwriteBehavior",
        "2025-03-01",
        null,
      ],
      [
        "properties.compressionMode",
        "2025-03-01",
        null,
      ],
      [
        "properties.exportDescription",
        "2025-03-01",
        null,
      ],
      [
        "identity",
        "2023-08-01",
        null,
      ],
      [
        "identity.type",
        "2023-08-01",
        null,
      ],
      [
        "location",
        "2023-08-01",
        null,
      ],
      [
        "eTag",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExportDeliveryDestinationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The export delivery destination type. Currently only 'AzureBlob' is supported. Known values: AzureBlob.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource id of the storage account where exports will be delivered. This is not required if a sasToken and storageAccount are specified.",
  ).nullish(),
  "container": z.string().describe(
    "The name of the container where exports will be uploaded. If the container does not exist it will be created.",
  ),
  "rootFolderPath": z.string().describe(
    "The name of the directory where exports will be uploaded.",
  ).nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "A SAS token for the storage account. For a restricted set of Azure customers this together with storageAccount can be specified instead of resourceId. Note: the value returned by the API for this property will always be obfuscated. Returning this same obfuscated value will not result in the SAS token being updated. To update this value a new SAS token must be specified.",
  ).nullish(),
  "storageAccount": z.string().describe(
    "The storage account where exports will be uploaded. For a restricted set of Azure customers this together with sasToken can be specified instead of resourceId.",
  ).nullish(),
});

const ExportDeliveryInfoInput: z.ZodType = z.object({
  "destination": ExportDeliveryDestinationInput.describe(
    "Has destination for the export being delivered.",
  ),
});

const ExportTimePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date for export data."),
  "to": z.string().describe("The end date for export data."),
});

const FilterItemsInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the filter. This is currently only supported for Export Definition type of ReservationRecommendations. Supported names are ['ReservationScope', 'LookBackPeriod', 'ResourceType'] Known values: ReservationScope, ResourceType, LookBackPeriod.",
  ).nullish(),
  "value": z.string().describe(
    "Value to filter by. Currently values supported per name are, for 'ReservationScope' supported values are ['Single', 'Shared'], for 'LookBackPeriod' supported values are ['Last7Days', 'Last30Days', 'Last60Days'] and for 'ResourceType' supported values are ['VirtualMachines', 'SQLDatabases', 'PostgreSQL', 'ManagedDisk', 'MySQL', 'RedHat', 'MariaDB', 'RedisCache', 'CosmosDB', 'SqlDataWarehouse', 'SUSELinux', 'AppService', 'BlockBlob', 'AzureDataExplorer', 'VMwareCloudSimple'].",
  ).nullish(),
});

const ExportDatasetConfigurationInput: z.ZodType = z.object({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the export. If not provided then the export will include all available columns. The available columns can vary by customer channel (see examples).",
  ).nullish(),
  "dataVersion": z.string().describe(
    "The data version for the selected for the export. If not provided then the export will default to latest data version.",
  ).nullish(),
  "filters": z.array(FilterItemsInput).describe(
    "Filters associated with the data sets.",
  ).nullish(),
});

const ExportDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the export. Currently 'Daily' is supported for most cases. Known values: Daily, Monthly.",
  ).nullish(),
  "configuration": ExportDatasetConfigurationInput.describe(
    "The export dataset configuration.",
  ).nullish(),
});

const ExportDefinitionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of the export. Note that 'Usage' is equivalent to 'ActualCost' and is applicable to exports that do not yet provide data for charges or amortization for service reservations. Known values: Usage, ActualCost, AmortizedCost, FocusCost, PriceSheet, ReservationTransactions, ReservationRecommendations, ReservationDetails.",
  ),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the export. If custom, then a specific time period must be provided. Known values: MonthToDate, BillingMonthToDate, TheLastMonth, TheLastBillingMonth, WeekToDate, Custom, TheCurrentMonth.",
  ),
  "timePeriod": ExportTimePeriodInput.describe(
    "Has time period for pulling data for the export.",
  ).nullish(),
  "dataSet": ExportDatasetInput.describe(
    "The definition for data in the export.",
  ).nullish(),
});

const ExportExecutionListResultInput: z.ZodType = z.object({});

const ExportRecurrencePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date of recurrence."),
  "to": z.string().describe("The end date of recurrence.").nullish(),
});

const ExportScheduleInput: z.ZodType = z.object({
  "status": z.string().describe(
    "The status of the export's schedule. If 'Inactive', the export's schedule is paused. To enable export set the status to be Active and then make a PUT request. Known values: Active, Inactive.",
  ).nullish(),
  "recurrence": z.string().describe(
    "The schedule recurrence. Known values: Daily, Weekly, Monthly, Annually.",
  ).nullish(),
  "recurrencePeriod": ExportRecurrencePeriodInput.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ).nullish(),
});

const ExportPropertiesInput: z.ZodType = z.object({
  "format": z.string().describe(
    "The format of the export being delivered. Known values: Csv, Parquet.",
  ).nullish(),
  "deliveryInfo": ExportDeliveryInfoInput.describe(
    "Has delivery information for the export.",
  ),
  "definition": ExportDefinitionInput.describe(
    "Has the definition for the export.",
  ),
  "runHistory": ExportExecutionListResultInput.describe(
    "If requested, has the most recent run history for the export.",
  ).nullish(),
  "partitionData": z.boolean().describe(
    "If set to true, exported data will be partitioned by size and placed in a blob directory together with a manifest file.",
  ).nullish(),
  "dataOverwriteBehavior": z.string().describe(
    "Allow customers to select overwrite data(OverwritePreviousReport) for exports. This setting will enable overwrite data for the same month in customer storage account. By default set to CreateNewReport. Known values: OverwritePreviousReport, CreateNewReport.",
  ).nullish(),
  "compressionMode": z.string().describe(
    "Allow customers to select compress data for exports. This setting will enable destination file compression scheme at runtime. By default set to None. Gzip is for csv and snappy for parquet. Known values: gzip, snappy, none.",
  ).nullish(),
  "exportDescription": z.string().describe(
    "The export description set by customer at time of export creation/update.",
  ).nullish(),
  "schedule": ExportScheduleInput.describe(
    "Has schedule information for the export.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned.",
  ),
});

const ExportDeliveryDestinationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "container": z.string().nullish(),
  "rootFolderPath": z.string().nullish(),
  "sasToken": z.string().nullish(),
  "storageAccount": z.string().nullish(),
});

const ExportDeliveryInfoCreate: z.ZodType = z.object({
  "destination": ExportDeliveryDestinationCreate.nullish(),
});

const ExportTimePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const FilterItemsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ExportDatasetConfigurationCreate: z.ZodType = z.object({
  "columns": z.array(z.string()).nullish(),
  "dataVersion": z.string().nullish(),
  "filters": z.array(FilterItemsCreate).nullish(),
});

const ExportDatasetCreate: z.ZodType = z.object({
  "granularity": z.string().nullish(),
  "configuration": ExportDatasetConfigurationCreate.nullish(),
});

const ExportDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "timeframe": z.string().nullish(),
  "timePeriod": ExportTimePeriodCreate.nullish(),
  "dataSet": ExportDatasetCreate.nullish(),
});

const ExportExecutionListResultCreate: z.ZodType = z.object({});

const ExportRecurrencePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ExportScheduleCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "recurrence": z.string().nullish(),
  "recurrencePeriod": ExportRecurrencePeriodCreate.nullish(),
});

const ExportPropertiesCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "deliveryInfo": ExportDeliveryInfoCreate.nullish(),
  "definition": ExportDefinitionCreate.nullish(),
  "runHistory": ExportExecutionListResultCreate.nullish(),
  "partitionData": z.boolean().nullish(),
  "dataOverwriteBehavior": z.string().nullish(),
  "compressionMode": z.string().nullish(),
  "exportDescription": z.string().nullish(),
  "schedule": ExportScheduleCreate.nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const ExportDeliveryDestination: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The export delivery destination type. Currently only 'AzureBlob' is supported.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource id of the storage account where exports will be delivered. This is not required if a sasToken and storageAccount are specified.",
  ).nullish(),
  "container": z.string().describe(
    "The name of the container where exports will be uploaded. If the container does not exist it will be created.",
  ).nullish(),
  "rootFolderPath": z.string().describe(
    "The name of the directory where exports will be uploaded.",
  ).nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "A SAS token for the storage account. For a restricted set of Azure customers this together with storageAccount can be specified instead of resourceId. Note: the value returned by the API for this property will always be obfuscated. Returning this same obfuscated value will not result in the SAS token being updated. To update this value a new SAS token must be specified.",
  ).nullish(),
  "storageAccount": z.string().describe(
    "The storage account where exports will be uploaded. For a restricted set of Azure customers this together with sasToken can be specified instead of resourceId.",
  ).nullish(),
});

const ExportDeliveryInfo: z.ZodType = z.looseObject({
  "destination": ExportDeliveryDestination.describe(
    "Has destination for the export being delivered.",
  ).nullish(),
});

const ExportTimePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date for export data.").nullish(),
  "to": z.string().describe("The end date for export data.").nullish(),
});

const FilterItems: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the filter. This is currently only supported for Export Definition type of ReservationRecommendations. Supported names are ['ReservationScope', 'LookBackPeriod', 'ResourceType']",
  ).nullish(),
  "value": z.string().describe(
    "Value to filter by. Currently values supported per name are, for 'ReservationScope' supported values are ['Single', 'Shared'], for 'LookBackPeriod' supported values are ['Last7Days', 'Last30Days', 'Last60Days'] and for 'ResourceType' supported values are ['VirtualMachines', 'SQLDatabases', 'PostgreSQL', 'ManagedDisk', 'MySQL', 'RedHat', 'MariaDB', 'RedisCache', 'CosmosDB', 'SqlDataWarehouse', 'SUSELinux', 'AppService', 'BlockBlob', 'AzureDataExplorer', 'VMwareCloudSimple'].",
  ).nullish(),
});

const ExportDatasetConfiguration: z.ZodType = z.looseObject({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the export. If not provided then the export will include all available columns. The available columns can vary by customer channel (see examples).",
  ).nullish(),
  "dataVersion": z.string().describe(
    "The data version for the selected for the export. If not provided then the export will default to latest data version.",
  ).nullish(),
  "filters": z.array(FilterItems).describe(
    "Filters associated with the data sets.",
  ).nullish(),
});

const ExportDataset: z.ZodType = z.looseObject({
  "granularity": z.string().describe(
    "The granularity of rows in the export. Currently 'Daily' is supported for most cases.",
  ).nullish(),
  "configuration": ExportDatasetConfiguration.describe(
    "The export dataset configuration.",
  ).nullish(),
});

const ExportDefinition: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of the export. Note that 'Usage' is equivalent to 'ActualCost' and is applicable to exports that do not yet provide data for charges or amortization for service reservations.",
  ).nullish(),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the export. If custom, then a specific time period must be provided.",
  ).nullish(),
  "timePeriod": ExportTimePeriod.describe(
    "Has time period for pulling data for the export.",
  ).nullish(),
  "dataSet": ExportDataset.describe("The definition for data in the export.")
    .nullish(),
});

const ExportSuspensionContext: z.ZodType = z.looseObject({
  "suspensionCode": z.string().describe("The code for export suspension.")
    .nullish(),
  "suspensionReason": z.string().describe(
    "The detailed reason for export suspension.",
  ).nullish(),
  "suspensionTime": z.string().describe(
    "The time when the export was suspended.",
  ).nullish(),
});

const CommonExportProperties: z.ZodType = z.looseObject({
  "format": z.string().describe("The format of the export being delivered.")
    .nullish(),
  "deliveryInfo": ExportDeliveryInfo.describe(
    "Has delivery information for the export.",
  ).nullish(),
  "definition": ExportDefinition.describe("Has the definition for the export.")
    .nullish(),
  "runHistory": z.lazy(() => ExportExecutionListResult).describe(
    "If requested, has the most recent run history for the export.",
  ).nullish(),
  "partitionData": z.boolean().describe(
    "If set to true, exported data will be partitioned by size and placed in a blob directory together with a manifest file.",
  ).nullish(),
  "dataOverwriteBehavior": z.string().describe(
    "Allow customers to select overwrite data(OverwritePreviousReport) for exports. This setting will enable overwrite data for the same month in customer storage account. By default set to CreateNewReport.",
  ).nullish(),
  "compressionMode": z.string().describe(
    "Allow customers to select compress data for exports. This setting will enable destination file compression scheme at runtime. By default set to None. Gzip is for csv and snappy for parquet.",
  ).nullish(),
  "exportDescription": z.string().describe(
    "The export description set by customer at time of export creation/update.",
  ).nullish(),
  "nextRunTimeEstimate": z.string().describe(
    "If the export has an active schedule, provides an estimate of the next run time.",
  ).nullish(),
  "systemSuspensionContext": ExportSuspensionContext.describe(
    "The export suspension reason if export is in SystemSuspended state. This is not populated currently.",
  ).nullish(),
});

const ErrorDetails: z.ZodType = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const ExportRunProperties: z.ZodType = z.looseObject({
  "executionType": z.string().describe("The type of the export run.").nullish(),
  "status": z.string().describe("The last known status of the export run.")
    .nullish(),
  "submittedBy": z.string().describe(
    "The identifier for the entity that triggered the export. For on-demand runs it is the user email. For scheduled runs it is 'System'.",
  ).nullish(),
  "submittedTime": z.string().describe(
    "The time when export was queued to be run.",
  ).nullish(),
  "processingStartTime": z.string().describe(
    "The time when export was picked up to be run.",
  ).nullish(),
  "processingEndTime": z.string().describe(
    "The time when the export run finished.",
  ).nullish(),
  "startDate": z.string().describe("The start datetime for the export.")
    .nullish(),
  "endDate": z.string().describe("The end datetime for the export.").nullish(),
  "fileName": z.string().describe("The name of the exported file.").nullish(),
  "manifestFile": z.string().describe(
    "The manifest file location(URI location) for the exported files.",
  ).nullish(),
  "runSettings": CommonExportProperties.describe(
    "The export settings that were in effect for this run.",
  ).nullish(),
  "error": ErrorDetails.describe("The details of any error.").nullish(),
});

const ExportRun: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
  "properties": ExportRunProperties.describe(
    "The properties of the export run.",
  ).nullish(),
});

const ExportExecutionListResult: z.ZodType = z.looseObject({
  "value": z.array(ExportRun).describe("A list of export runs.").nullish(),
});

const ExportRecurrencePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date of recurrence.").nullish(),
  "to": z.string().describe("The end date of recurrence.").nullish(),
});

const ExportSchedule: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "The status of the export's schedule. If 'Inactive', the export's schedule is paused. To enable export set the status to be Active and then make a PUT request.",
  ).nullish(),
  "recurrence": z.string().describe("The schedule recurrence.").nullish(),
  "recurrencePeriod": ExportRecurrencePeriod.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ).nullish(),
});

const ExportProperties: z.ZodType = z.looseObject({
  "format": z.string().describe("The format of the export being delivered.")
    .nullish(),
  "deliveryInfo": ExportDeliveryInfo.describe(
    "Has delivery information for the export.",
  ).nullish(),
  "definition": ExportDefinition.describe("Has the definition for the export.")
    .nullish(),
  "runHistory": ExportExecutionListResult.describe(
    "If requested, has the most recent run history for the export.",
  ).nullish(),
  "partitionData": z.boolean().describe(
    "If set to true, exported data will be partitioned by size and placed in a blob directory together with a manifest file.",
  ).nullish(),
  "dataOverwriteBehavior": z.string().describe(
    "Allow customers to select overwrite data(OverwritePreviousReport) for exports. This setting will enable overwrite data for the same month in customer storage account. By default set to CreateNewReport.",
  ).nullish(),
  "compressionMode": z.string().describe(
    "Allow customers to select compress data for exports. This setting will enable destination file compression scheme at runtime. By default set to None. Gzip is for csv and snappy for parquet.",
  ).nullish(),
  "exportDescription": z.string().describe(
    "The export description set by customer at time of export creation/update.",
  ).nullish(),
  "nextRunTimeEstimate": z.string().describe(
    "If the export has an active schedule, provides an estimate of the next run time.",
  ).nullish(),
  "systemSuspensionContext": ExportSuspensionContext.describe(
    "The export suspension reason if export is in SystemSuspended state. This is not populated currently.",
  ).nullish(),
  "schedule": ExportSchedule.describe(
    "Has schedule information for the export.",
  ).nullish(),
});

const SystemAssignedServiceIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
});

const Export: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Export Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExportProperties.describe("The properties of the export.")
    .nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed identity associated with Export",
  ).nullish(),
  "location": z.string().describe(
    "The location of the Export's managed identity. Only required when utilizing managed identity.",
  ).nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ExportPropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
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
    "Resource ID this export applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the export (path parameter exportName).")
    .optional(),
  "properties": ExportPropertiesInput.describe("The properties of the export.")
    .nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The managed identity associated with Export",
  ).nullish(),
  "location": z.string().describe(
    "The location of the Export's managed identity. Only required when utilizing managed identity. Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/exports. Registered at `@swamp/azure/costmanagement/export`. */
export const model = {
  type: "@swamp/azure/costmanagement/export",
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
      description: "Microsoft.CostManagement/exports as last read from Azure",
      schema: Export,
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
      description: "A export found by list, named from its ARM ID",
      schema: Export,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the export, or converge it to the definition (PUT is idempotent).",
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
        "The operation to get the export for the defined scope by export name.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties within an export. Currently only 'runHistory' is supported and will return information for the last 10 runs of the export.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the export is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties within an export. Currently only 'runHistory' is supported and will return information for the last 10 runs of the export.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete a export.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List export resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "May be used to expand the properties within an export. Currently only 'runHistory' is supported and will return information for the last run of each export.",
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
    "execute": {
      description: "The operation to run an export.",
      arguments: z.object({
        "timePeriod": ExportTimePeriodInput.describe(
          "Has time period for pulling data for the export.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "getExecutionHistory": {
      description:
        "The operation to get the run history of an export for the defined scope and export name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getExecutionHistory"],
          "getExecutionHistory",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
