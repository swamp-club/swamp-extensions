// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/devcenter/project-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/projects/pools.
 *
 * A pool of Virtual Machines.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listByProject": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "runHealthChecks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}/runHealthChecks",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "projects/pools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/pools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01-preview",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.devBoxDefinitionType",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinitionName",
        "2023-04-01",
        null,
      ],
      [
        "properties.devBoxDefinition",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.imageReference",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.imageReference.id",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku.name",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku.tier",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku.size",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku.family",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxDefinition.sku.capacity",
        "2025-02-01",
        null,
      ],
      [
        "properties.networkConnectionName",
        "2023-04-01",
        null,
      ],
      [
        "properties.licenseType",
        "2023-04-01",
        null,
      ],
      [
        "properties.localAdministrator",
        "2023-04-01",
        null,
      ],
      [
        "properties.stopOnDisconnect",
        "2023-04-01",
        null,
      ],
      [
        "properties.stopOnDisconnect.status",
        "2023-04-01",
        null,
      ],
      [
        "properties.stopOnDisconnect.gracePeriodMinutes",
        "2023-04-01",
        null,
      ],
      [
        "properties.stopOnNoConnect",
        "2025-02-01",
        null,
      ],
      [
        "properties.stopOnNoConnect.status",
        "2025-02-01",
        null,
      ],
      [
        "properties.stopOnNoConnect.gracePeriodMinutes",
        "2025-02-01",
        null,
      ],
      [
        "properties.singleSignOnStatus",
        "2024-02-01",
        null,
      ],
      [
        "properties.displayName",
        "2024-02-01",
        null,
      ],
      [
        "properties.virtualNetworkType",
        "2024-02-01",
        null,
      ],
      [
        "properties.managedVirtualNetworkRegions",
        "2024-02-01",
        null,
      ],
      [
        "properties.activeHoursConfiguration",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.keepAwakeEnableStatus",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.autoStartEnableStatus",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.defaultTimeZone",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.defaultStartTimeHour",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.defaultEndTimeHour",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.defaultDaysOfWeek",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.activeHoursConfiguration.daysOfWeekLimit",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.devBoxTunnelEnableStatus",
        "2025-04-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImageReferenceInput = z.object({
  "id": z.string().describe(
    "Image ID, or Image version ID. When Image ID is provided, its latest version will be used.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const PoolDevBoxDefinitionInput = z.object({
  "imageReference": ImageReferenceInput.describe("Image reference information.")
    .nullish(),
  "sku": SkuInput.describe("The SKU for Dev Boxes created from the Pool.")
    .nullish(),
});

const StopOnDisconnectConfigurationInput = z.object({
  "status": z.string().describe(
    "Whether the feature to stop the Dev Box on disconnect once the grace period has lapsed is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "gracePeriodMinutes": z.number().int().describe(
    "The specified time in minutes to wait before stopping a Dev Box once disconnect is detected.",
  ).nullish(),
});

const StopOnNoConnectConfigurationInput = z.object({
  "status": z.string().describe(
    "Enables the feature to stop a started Dev Box when it has not been connected to, once the grace period has lapsed. Known values: Enabled, Disabled.",
  ).nullish(),
  "gracePeriodMinutes": z.number().int().describe(
    "The specified time in minutes to wait before stopping a Dev Box if no connection is made.",
  ).nullish(),
});

const ActiveHoursConfigurationInput = z.object({
  "keepAwakeEnableStatus": z.string().describe(
    "Enables or disables whether the Dev Box should be kept awake during active hours. Known values: Enabled, Disabled.",
  ).nullish(),
  "autoStartEnableStatus": z.string().describe(
    "Enables or disables whether the Dev Box should be automatically started at commencement of active hours. Known values: Enabled, Disabled.",
  ).nullish(),
  "defaultTimeZone": z.string().describe(
    "The default IANA timezone id of the active hours.",
  ).nullish(),
  "defaultStartTimeHour": z.number().int().describe(
    "The default start time of the active hours.",
  ).nullish(),
  "defaultEndTimeHour": z.number().int().describe(
    "The default end time of the active hours.",
  ).nullish(),
  "defaultDaysOfWeek": z.array(
    z.enum([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]),
  ).describe(
    "The days of the week that active hours features will be enabled. This serves as a default that can be updated by each individual user.",
  ).nullish(),
  "daysOfWeekLimit": z.number().int().describe(
    "The maximum amount of days per week that a user can enable active hours related features.",
  ).nullish(),
});

const PoolPropertiesInput = z.object({
  "devBoxDefinitionType": z.string().describe(
    "Indicates if the pool is created from an existing Dev Box Definition or if one is provided directly. Known values: Reference, Value.",
  ).nullish(),
  "devBoxDefinitionName": z.string().describe(
    "Name of a Dev Box definition in parent Project of this Pool. Will be ignored if devBoxDefinitionType is Value.",
  ).nullish(),
  "devBoxDefinition": PoolDevBoxDefinitionInput.describe(
    "A definition of the machines that are created from this Pool. Will be ignored if devBoxDefinitionType is Reference or not provided.",
  ).nullish(),
  "networkConnectionName": z.string().describe(
    "Name of a Network Connection in parent Project of this Pool.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies the license type indicating the caller has already acquired licenses for the Dev Boxes that will be created. Known values: Windows_Client.",
  ).nullish(),
  "localAdministrator": z.string().describe(
    "Indicates whether owners of Dev Boxes in this pool are added as local administrators on the Dev Box. Known values: Disabled, Enabled.",
  ).nullish(),
  "stopOnDisconnect": StopOnDisconnectConfigurationInput.describe(
    "Stop on disconnect configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "stopOnNoConnect": StopOnNoConnectConfigurationInput.describe(
    "Stop on no connect configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "singleSignOnStatus": z.string().describe(
    "Indicates whether Dev Boxes in this pool are created with single sign on enabled. The also requires that single sign on be enabled on the tenant. Known values: Disabled, Enabled.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the pool.").nullish(),
  "virtualNetworkType": z.string().describe(
    "Indicates whether the pool uses a Virtual Network managed by Microsoft or a customer provided network. Known values: Managed, Unmanaged.",
  ).nullish(),
  "managedVirtualNetworkRegions": z.array(z.string()).describe(
    "The regions of the managed virtual network (required when managedNetworkType is Managed).",
  ).nullish(),
  "activeHoursConfiguration": ActiveHoursConfigurationInput.describe(
    "Active hours configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "devBoxTunnelEnableStatus": z.string().describe(
    "Indicates whether Dev Box Tunnel is enabled for a the pool. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PoolDevBoxDefinitionCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const StopOnDisconnectConfigurationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "gracePeriodMinutes": z.number().int().nullish(),
});

const StopOnNoConnectConfigurationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "gracePeriodMinutes": z.number().int().nullish(),
});

const ActiveHoursConfigurationCreate: z.ZodType = z.object({
  "keepAwakeEnableStatus": z.string().nullish(),
  "autoStartEnableStatus": z.string().nullish(),
  "defaultTimeZone": z.string().nullish(),
  "defaultStartTimeHour": z.number().int().nullish(),
  "defaultEndTimeHour": z.number().int().nullish(),
  "defaultDaysOfWeek": z.array(z.string()).nullish(),
  "daysOfWeekLimit": z.number().int().nullish(),
});

const PoolPropertiesCreate: z.ZodType = z.object({
  "devBoxDefinitionType": z.string().nullish(),
  "devBoxDefinitionName": z.string().nullish(),
  "devBoxDefinition": PoolDevBoxDefinitionCreate.nullish(),
  "networkConnectionName": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "localAdministrator": z.string().nullish(),
  "stopOnDisconnect": StopOnDisconnectConfigurationCreate.nullish(),
  "stopOnNoConnect": StopOnNoConnectConfigurationCreate.nullish(),
  "singleSignOnStatus": z.string().nullish(),
  "displayName": z.string().nullish(),
  "virtualNetworkType": z.string().nullish(),
  "managedVirtualNetworkRegions": z.array(z.string()).nullish(),
  "activeHoursConfiguration": ActiveHoursConfigurationCreate.nullish(),
  "devBoxTunnelEnableStatus": z.string().nullish(),
});

const ImageReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PoolDevBoxDefinitionUpdate: z.ZodType = z.object({
  "imageReference": ImageReferenceUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
});

const StopOnDisconnectConfigurationUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "gracePeriodMinutes": z.number().int().nullish(),
});

const StopOnNoConnectConfigurationUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "gracePeriodMinutes": z.number().int().nullish(),
});

const ActiveHoursConfigurationUpdate: z.ZodType = z.object({
  "keepAwakeEnableStatus": z.string().nullish(),
  "autoStartEnableStatus": z.string().nullish(),
  "defaultTimeZone": z.string().nullish(),
  "defaultStartTimeHour": z.number().int().nullish(),
  "defaultEndTimeHour": z.number().int().nullish(),
  "defaultDaysOfWeek": z.array(z.string()).nullish(),
  "daysOfWeekLimit": z.number().int().nullish(),
});

const PoolUpdatePropertiesUpdate: z.ZodType = z.object({
  "devBoxDefinitionType": z.string().nullish(),
  "devBoxDefinitionName": z.string().nullish(),
  "devBoxDefinition": PoolDevBoxDefinitionUpdate.nullish(),
  "networkConnectionName": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "localAdministrator": z.string().nullish(),
  "stopOnDisconnect": StopOnDisconnectConfigurationUpdate.nullish(),
  "stopOnNoConnect": StopOnNoConnectConfigurationUpdate.nullish(),
  "singleSignOnStatus": z.string().nullish(),
  "displayName": z.string().nullish(),
  "virtualNetworkType": z.string().nullish(),
  "managedVirtualNetworkRegions": z.array(z.string()).nullish(),
  "activeHoursConfiguration": ActiveHoursConfigurationUpdate.nullish(),
  "devBoxTunnelEnableStatus": z.string().nullish(),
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

const ImageReference = z.looseObject({
  "id": z.string().describe(
    "Image ID, or Image version ID. When Image ID is provided, its latest version will be used.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "The actual version of the image after use. When id references a gallery image latest version, this will indicate the actual version in use.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const PoolDevBoxDefinition = z.looseObject({
  "imageReference": ImageReference.describe("Image reference information.")
    .nullish(),
  "sku": Sku.describe("The SKU for Dev Boxes created from the Pool.").nullish(),
  "activeImageReference": ImageReference.describe(
    "Image reference information for the currently active image (only populated during updates).",
  ).nullish(),
});

const StopOnDisconnectConfiguration = z.looseObject({
  "status": z.string().describe(
    "Whether the feature to stop the Dev Box on disconnect once the grace period has lapsed is enabled.",
  ).nullish(),
  "gracePeriodMinutes": z.number().int().describe(
    "The specified time in minutes to wait before stopping a Dev Box once disconnect is detected.",
  ).nullish(),
});

const StopOnNoConnectConfiguration = z.looseObject({
  "status": z.string().describe(
    "Enables the feature to stop a started Dev Box when it has not been connected to, once the grace period has lapsed.",
  ).nullish(),
  "gracePeriodMinutes": z.number().int().describe(
    "The specified time in minutes to wait before stopping a Dev Box if no connection is made.",
  ).nullish(),
});

const ActiveHoursConfiguration = z.looseObject({
  "keepAwakeEnableStatus": z.string().describe(
    "Enables or disables whether the Dev Box should be kept awake during active hours.",
  ).nullish(),
  "autoStartEnableStatus": z.string().describe(
    "Enables or disables whether the Dev Box should be automatically started at commencement of active hours.",
  ).nullish(),
  "defaultTimeZone": z.string().describe(
    "The default IANA timezone id of the active hours.",
  ).nullish(),
  "defaultStartTimeHour": z.number().int().describe(
    "The default start time of the active hours.",
  ).nullish(),
  "defaultEndTimeHour": z.number().int().describe(
    "The default end time of the active hours.",
  ).nullish(),
  "defaultDaysOfWeek": z.array(z.string()).describe(
    "The days of the week that active hours features will be enabled. This serves as a default that can be updated by each individual user.",
  ).nullish(),
  "daysOfWeekLimit": z.number().int().describe(
    "The maximum amount of days per week that a user can enable active hours related features.",
  ).nullish(),
});

const HealthStatusDetail = z.looseObject({
  "code": z.string().describe("An identifier for the issue.").nullish(),
  "message": z.string().describe(
    "A message describing the issue, intended to be suitable for display in a user interface",
  ).nullish(),
});

const PoolProperties = z.looseObject({
  "devBoxDefinitionType": z.string().describe(
    "Indicates if the pool is created from an existing Dev Box Definition or if one is provided directly.",
  ).nullish(),
  "devBoxDefinitionName": z.string().describe(
    "Name of a Dev Box definition in parent Project of this Pool. Will be ignored if devBoxDefinitionType is Value.",
  ).nullish(),
  "devBoxDefinition": PoolDevBoxDefinition.describe(
    "A definition of the machines that are created from this Pool. Will be ignored if devBoxDefinitionType is Reference or not provided.",
  ).nullish(),
  "networkConnectionName": z.string().describe(
    "Name of a Network Connection in parent Project of this Pool.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies the license type indicating the caller has already acquired licenses for the Dev Boxes that will be created.",
  ).nullish(),
  "localAdministrator": z.string().describe(
    "Indicates whether owners of Dev Boxes in this pool are added as local administrators on the Dev Box.",
  ).nullish(),
  "stopOnDisconnect": StopOnDisconnectConfiguration.describe(
    "Stop on disconnect configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "stopOnNoConnect": StopOnNoConnectConfiguration.describe(
    "Stop on no connect configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "singleSignOnStatus": z.string().describe(
    "Indicates whether Dev Boxes in this pool are created with single sign on enabled. The also requires that single sign on be enabled on the tenant.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the pool.").nullish(),
  "virtualNetworkType": z.string().describe(
    "Indicates whether the pool uses a Virtual Network managed by Microsoft or a customer provided network.",
  ).nullish(),
  "managedVirtualNetworkRegions": z.array(z.string()).describe(
    "The regions of the managed virtual network (required when managedNetworkType is Managed).",
  ).nullish(),
  "activeHoursConfiguration": ActiveHoursConfiguration.describe(
    "Active hours configuration settings for Dev Boxes created in this pool.",
  ).nullish(),
  "devBoxTunnelEnableStatus": z.string().describe(
    "Indicates whether Dev Box Tunnel is enabled for a the pool.",
  ).nullish(),
  "healthStatus": z.string().describe(
    "Overall health status of the Pool. Indicates whether or not the Pool is available to create Dev Boxes.",
  ).nullish(),
  "healthStatusDetails": z.array(HealthStatusDetail).describe(
    "Details on the Pool health status to help diagnose issues. This is only populated when the pool status indicates the pool is in a non-healthy state",
  ).nullish(),
  "devBoxCount": z.number().int().describe(
    "Indicates the number of provisioned Dev Boxes in this pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const Pool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the pool.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": PoolProperties.describe("Pool properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PoolPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PoolUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
    "Name of the project-pool (path parameter poolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "devBoxDefinitionType": z.string().describe(
      "Indicates if the pool is created from an existing Dev Box Definition or if one is provided directly. Known values: Reference, Value.",
    ).nullish(),
    "devBoxDefinitionName": z.string().describe(
      "Name of a Dev Box definition in parent Project of this Pool. Will be ignored if devBoxDefinitionType is Value.",
    ).nullish(),
    "devBoxDefinition": PoolDevBoxDefinitionInput.describe(
      "A definition of the machines that are created from this Pool. Will be ignored if devBoxDefinitionType is Reference or not provided.",
    ).nullish(),
    "networkConnectionName": z.string().describe(
      "Name of a Network Connection in parent Project of this Pool.",
    ).nullish(),
    "licenseType": z.string().describe(
      "Specifies the license type indicating the caller has already acquired licenses for the Dev Boxes that will be created. Known values: Windows_Client.",
    ).nullish(),
    "localAdministrator": z.string().describe(
      "Indicates whether owners of Dev Boxes in this pool are added as local administrators on the Dev Box. Known values: Disabled, Enabled.",
    ).nullish(),
    "stopOnDisconnect": StopOnDisconnectConfigurationInput.describe(
      "Stop on disconnect configuration settings for Dev Boxes created in this pool.",
    ).nullish(),
    "stopOnNoConnect": StopOnNoConnectConfigurationInput.describe(
      "Stop on no connect configuration settings for Dev Boxes created in this pool.",
    ).nullish(),
    "singleSignOnStatus": z.string().describe(
      "Indicates whether Dev Boxes in this pool are created with single sign on enabled. The also requires that single sign on be enabled on the tenant. Known values: Disabled, Enabled.",
    ).nullish(),
    "displayName": z.string().describe("The display name of the pool.")
      .nullish(),
    "virtualNetworkType": z.string().describe(
      "Indicates whether the pool uses a Virtual Network managed by Microsoft or a customer provided network. Known values: Managed, Unmanaged.",
    ).nullish(),
    "managedVirtualNetworkRegions": z.array(z.string()).describe(
      "The regions of the managed virtual network (required when managedNetworkType is Managed).",
    ).nullish(),
    "activeHoursConfiguration": ActiveHoursConfigurationInput.describe(
      "Active hours configuration settings for Dev Boxes created in this pool.",
    ).nullish(),
    "devBoxTunnelEnableStatus": z.string().describe(
      "Indicates whether Dev Box Tunnel is enabled for a the pool. Known values: Disabled, Enabled.",
    ).nullish(),
  }).describe("Pool properties").nullish(),
});

/** Swamp extension model for Microsoft.DevCenter/projects/pools. Registered at `@swamp/azure/devcenter/project-pool`. */
export const model = {
  type: "@swamp/azure/devcenter/project-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.DevCenter/projects/pools as last read from Azure",
      schema: Pool,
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
      description: "A project-pool found by list, named from its ARM ID",
      schema: Pool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the project-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a machine pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Partially updates a machine pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a machine pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List project-pool resources; each is stored as an item named from its ARM ID. Operations: listByProject.",
      arguments: z.object({
        listOperation: z.enum(["listByProject"]).default("listByProject")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
    "runHealthChecks": {
      description: "Triggers a refresh of the pool status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runHealthChecks"],
          "runHealthChecks",
          args,
          true,
        ),
    },
  },
};
