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

// Auto-generated extension model for @swamp/azure/compute/availability-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/availabilitySets.
 *
 * Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates). Currently, a VM can only be added to an availability set at creation time. An existing VM cannot be added to an availability set.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/availabilitySets",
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
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
    ],
  },
  "listAvailableSizes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}/vmSizes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "startMigrationToVirtualMachineScaleSet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}/startMigrationToVirtualMachineScaleSet",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualMachineScaleSetFlexible",
        "wire": "virtualMachineScaleSetFlexible",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
  },
  "cancelMigrationToVirtualMachineScaleSet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}/cancelMigrationToVirtualMachineScaleSet",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
  },
  "validateMigrationToVirtualMachineScaleSet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}/validateMigrationToVirtualMachineScaleSet",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualMachineScaleSetFlexible",
        "wire": "virtualMachineScaleSetFlexible",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
  },
  "convertToVirtualMachineScaleSet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}/convertToVirtualMachineScaleSet",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualMachineScaleSetName",
        "wire": "virtualMachineScaleSetName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "availabilitySets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "availabilitySetName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup",
        "2018-04-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup.id",
        "2018-04-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedRedeploy",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedRedeploy.automaticallyApprove",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedReboot",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedReboot.automaticallyApprove",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph.enable",
        "2024-07-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph.scheduledEventsApiVersion",
        "2025-04-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.allInstancesDown",
        "2025-04-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.allInstancesDown.automaticallyApprove",
        "2025-04-01",
        null,
      ],
      [
        "sku",
        "2017-03-30",
        null,
      ],
      [
        "sku.name",
        "2017-03-30",
        null,
      ],
      [
        "sku.tier",
        "2017-03-30",
        null,
      ],
      [
        "sku.capacity",
        "2017-03-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const UserInitiatedRedeployInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedRebootInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraphInput = z.object({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsInput = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphInput.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDownInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down.\nits default value is true",
  ).nullish(),
});

const ScheduledEventsPolicyInput = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployInput.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedRebootInput.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsInput.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDownInput.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const AvailabilitySetPropertiesInput = z.object({
  "platformUpdateDomainCount": z.number().int().describe("Update Domain count.")
    .nullish(),
  "platformFaultDomainCount": z.number().int().describe("Fault Domain count.")
    .nullish(),
  "virtualMachines": z.array(SubResourceInput).describe(
    "A list of references to all virtual machines in the availability set.",
  ).nullish(),
  "proximityPlacementGroup": SubResourceInput.describe(
    "Specifies information about the proximity placement group that the availability set should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the availability set.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe(
    "Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of virtual machines in the scale set.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const UserInitiatedRedeployCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const UserInitiatedRebootCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const EventGridAndResourceGraphCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "scheduledEventsApiVersion": z.string().nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsCreate: z.ZodType = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphCreate.nullish(),
});

const AllInstancesDownCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const ScheduledEventsPolicyCreate: z.ZodType = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployCreate.nullish(),
  "userInitiatedReboot": UserInitiatedRebootCreate.nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsCreate.nullish(),
  "allInstancesDown": AllInstancesDownCreate.nullish(),
});

const AvailabilitySetPropertiesCreate: z.ZodType = z.object({
  "platformUpdateDomainCount": z.number().int().nullish(),
  "platformFaultDomainCount": z.number().int().nullish(),
  "virtualMachines": z.array(SubResourceCreate).nullish(),
  "proximityPlacementGroup": SubResourceCreate.nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const UserInitiatedRedeployUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const UserInitiatedRebootUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const EventGridAndResourceGraphUpdate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "scheduledEventsApiVersion": z.string().nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsUpdate: z.ZodType = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphUpdate.nullish(),
});

const AllInstancesDownUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const ScheduledEventsPolicyUpdate: z.ZodType = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployUpdate.nullish(),
  "userInitiatedReboot": UserInitiatedRebootUpdate.nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsUpdate.nullish(),
  "allInstancesDown": AllInstancesDownUpdate.nullish(),
});

const AvailabilitySetPropertiesUpdate: z.ZodType = z.object({
  "platformUpdateDomainCount": z.number().int().nullish(),
  "platformFaultDomainCount": z.number().int().nullish(),
  "virtualMachines": z.array(SubResourceUpdate).nullish(),
  "proximityPlacementGroup": SubResourceUpdate.nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyUpdate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const InstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const UserInitiatedRedeploy = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedReboot = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraph = z.looseObject({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargets = z.looseObject({
  "eventGridAndResourceGraph": EventGridAndResourceGraph.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDown = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down.\nits default value is true",
  ).nullish(),
});

const ScheduledEventsPolicy = z.looseObject({
  "userInitiatedRedeploy": UserInitiatedRedeploy.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedReboot.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargets.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDown.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const DefaultVirtualMachineScaleSetInfo = z.looseObject({
  "constrainedMaximumCapacity": z.boolean().describe(
    "Indicates if the the maximum capacity of the default migrated Virtual Machine Scale Set after its migration will be constrained to a limited number of VMs.",
  ).nullish(),
  "defaultVirtualMachineScaleSet": SubResource.describe(
    "The default Virtual Machine ScaleSet Uri that the Availability Set will be moved to upon triggering a seamless migration via the ConvertToVirtualMachineScaleSet API.",
  ).nullish(),
});

const VirtualMachineScaleSetMigrationInfo = z.looseObject({
  "defaultVirtualMachineScaleSetInfo": DefaultVirtualMachineScaleSetInfo
    .describe(
      "Indicates the target Virtual Machine ScaleSet properties upon triggering a seamless migration without downtime of the VMs via the ConvertToVirtualMachineScaleSet API.",
    ).nullish(),
  "migrateToVirtualMachineScaleSet": SubResource.describe(
    "Specifies the Virtual Machine Scale Set that the Availability Set is migrated to.",
  ).nullish(),
});

const AvailabilitySetProperties = z.looseObject({
  "platformUpdateDomainCount": z.number().int().describe("Update Domain count.")
    .nullish(),
  "platformFaultDomainCount": z.number().int().describe("Fault Domain count.")
    .nullish(),
  "virtualMachines": z.array(SubResource).describe(
    "A list of references to all virtual machines in the availability set.",
  ).nullish(),
  "proximityPlacementGroup": SubResource.describe(
    "Specifies information about the proximity placement group that the availability set should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicy.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the availability set.",
  ).nullish(),
  "virtualMachineScaleSetMigrationInfo": VirtualMachineScaleSetMigrationInfo
    .describe("Describes the migration properties on the Availability Set.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe(
    "Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of virtual machines in the scale set.",
  ).nullish(),
});

const AvailabilitySet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the availability set.").nullish(),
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
  "properties": AvailabilitySetProperties.describe(
    "The instance view of a resource.",
  ).nullish(),
  "sku": Sku.describe(
    "Sku of the availability set, only name is required to be set. See AvailabilitySetSkuTypes for possible set of values. Use 'Aligned' for virtual machines with managed disks and 'Classic' for virtual machines with unmanaged disks. Default value is 'Classic'.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AvailabilitySetPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AvailabilitySetPropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the availability-set (path parameter availabilitySetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AvailabilitySetPropertiesInput.describe(
    "The instance view of a resource.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Sku of the availability set, only name is required to be set. See AvailabilitySetSkuTypes for possible set of values. Use 'Aligned' for virtual machines with managed disks and 'Classic' for virtual machines with unmanaged disks. Default value is 'Classic'.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/availabilitySets. Registered at `@swamp/azure/compute/availability-set`. */
export const model = {
  type: "@swamp/azure/compute/availability-set",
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
      description: "Microsoft.Compute/availabilitySets as last read from Azure",
      schema: AvailabilitySet,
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
      description: "A availability-set found by list, named from its ARM ID",
      schema: AvailabilitySet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the availability-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about an availability set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the availability-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an availability set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an availability set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List availability-set resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The expand expression to apply to the operation. Allowed values are 'instanceView'.",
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
    "listAvailableSizes": {
      description:
        "Lists all available virtual machine sizes that can be used to create a new virtual machine in an existing availability set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableSizes"],
          "listAvailableSizes",
          args,
          false,
        ),
    },
    "startMigrationToVirtualMachineScaleSet": {
      description:
        "Start migration operation on an Availability Set to move its Virtual Machines to a Virtual Machine Scale Set. This should be followed by a migrate operation on each Virtual Machine that triggers a downtime on the Virtual Machine.",
      arguments: z.object({
        "virtualMachineScaleSetFlexible": SubResourceInput.describe(
          "Specifies information about the Virtual Machine Scale Set that the Availability Set should be migrated to. Minimum api‐version: 2024‐11‐01.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startMigrationToVirtualMachineScaleSet"],
          "startMigrationToVirtualMachineScaleSet",
          args,
          true,
        ),
    },
    "cancelMigrationToVirtualMachineScaleSet": {
      description: "Cancel the migration operation on an Availability Set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelMigrationToVirtualMachineScaleSet"],
          "cancelMigrationToVirtualMachineScaleSet",
          args,
          true,
        ),
    },
    "validateMigrationToVirtualMachineScaleSet": {
      description:
        "Validates that the Virtual Machines in the Availability Set can be migrated to the provided Virtual Machine Scale Set.",
      arguments: z.object({
        "virtualMachineScaleSetFlexible": SubResourceInput.describe(
          "Specifies information about the Virtual Machine Scale Set that the Availability Set should be migrated to. Minimum api‐version: 2024‐11‐01.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateMigrationToVirtualMachineScaleSet"],
          "validateMigrationToVirtualMachineScaleSet",
          args,
          true,
        ),
    },
    "convertToVirtualMachineScaleSet": {
      description:
        "Create a new Flexible Virtual Machine Scale Set and migrate all the Virtual Machines in the Availability Set. This does not trigger a downtime on the Virtual Machines.",
      arguments: z.object({
        "virtualMachineScaleSetName": z.string().describe(
          "Specifies information about the Virtual Machine Scale Set that the Availability Set should be converted to.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["convertToVirtualMachineScaleSet"],
          "convertToVirtualMachineScaleSet",
          args,
          true,
        ),
    },
  },
};
