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

// Auto-generated extension model for @swamp/azure/compute/capacity-reservation-group-capacity-reservation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/capacityReservationGroups/capacityReservations.
 *
 * Specifies information about the capacity reservation.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations/{capacityReservationName}",
    "lro": true,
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations/{capacityReservationName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations/{capacityReservationName}",
    "lro": true,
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations/{capacityReservationName}",
    "lro": true,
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
    ],
  },
  "list:listByCapacityReservationGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "capacityReservationGroups/capacityReservations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}/capacityReservations/{capacityReservationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "capacityReservationGroupName": "capacityReservationGroupName",
      "capacityReservationName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.scheduleProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.scheduleProfile.start",
        "2024-11-01",
        null,
      ],
      [
        "properties.scheduleProfile.end",
        "2024-11-01",
        null,
      ],
      [
        "properties.scheduleProfile.minimumCommitmentDays",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScheduleProfileInput = z.object({
  "start": z.string().describe(
    "The required start date for Block or Future capacity reservations. Block capacity reservations: Must be today or within 56 days in the future. For same-day scheduling, requests must be submitted before 11:30 AM UTC. Future capacity reservations: Must be at least 7 days in the future, and maximum 6 months in the future. Minimum API version for Future capacity reservations: 2026-04-01. Example: 2025-06-27, applicable for both Block and Future capacity reservations.",
  ).nullish(),
  "end": z.string().describe(
    "The required end date for Block capacity reservations. Must be after the start date, with a duration of either 1–14 whole days or 3–26 whole weeks. Example: 2025-06-28.",
  ).nullish(),
  "minimumCommitmentDays": z.number().int().describe(
    "The minimum number of days that must pass after the start date before a Future capacity reservation can be updated or deleted once it has been committed. Will be populated with a default value if not provided.",
  ).nullish(),
});

const CapacityReservationPropertiesInput = z.object({
  "scheduleProfile": ScheduleProfileInput.describe(
    "Defines the schedule for Block and Future capacity reservations. Specifies the schedule during which capacity reservation is active and VM or VMSS resource can be allocated using reservation. For Block capacity reservations, the scheduleProfile, start, and end fields are immutable after creation. Please refer to https://aka.ms/blockcapacityreservation for more details. Minimum API version for Block capacity reservations: 2025-04-01. Future capacity reservations must use this property with only a start time, which can be changed until the ‘modifiableUntil’ time. Please refer to https://aka.ms/futurecapacityreservation for more details. Minimum API version for Future capacity reservations: 2026-04-01.",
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

const ScheduleProfileCreate: z.ZodType = z.object({
  "start": z.string().nullish(),
  "end": z.string().nullish(),
  "minimumCommitmentDays": z.number().int().nullish(),
});

const CapacityReservationPropertiesCreate: z.ZodType = z.object({
  "scheduleProfile": ScheduleProfileCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ScheduleProfileUpdate: z.ZodType = z.object({
  "start": z.string().nullish(),
  "end": z.string().nullish(),
  "minimumCommitmentDays": z.number().int().nullish(),
});

const CapacityReservationPropertiesUpdate: z.ZodType = z.object({
  "scheduleProfile": ScheduleProfileUpdate.nullish(),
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

const SubResourceReadOnly = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const CapacityReservationUtilization = z.looseObject({
  "currentCapacity": z.number().int().describe(
    "The value provides the current capacity of the VM size which was reserved successfully and for which the customer is getting billed. Minimum api-version: 2022-08-01.",
  ).nullish(),
  "virtualMachinesAllocated": z.array(SubResourceReadOnly).describe(
    "A list of all virtual machines resource ids allocated against the capacity reservation.",
  ).nullish(),
  "usedReservedCountBySubscription": z.record(
    z.string(),
    z.number().int().nullable(),
  ).describe(
    "For open capacity reservations, this provides a map of the used reserved capacity count keyed by the subscription id (a GUID) that is consuming the capacity, i.e. each entry maps a consuming subscription id to the count of reserved capacity it is currently using. This is populated only for open capacity reservations and is not reported for targeted and block capacity reservations, which instead report allocation through virtualMachinesAllocated. Minimum api-version: 2026-04-01.",
  ).nullish(),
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

const CapacityReservationStateInfo = z.looseObject({
  "reservationState": z.string().describe(
    "The current state of the capacity reservation.",
  ).nullish(),
});

const CapacityReservationInstanceView = z.looseObject({
  "utilizationInfo": CapacityReservationUtilization.describe(
    "Unutilized capacity of the capacity reservation.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
  "reservationStateInfo": CapacityReservationStateInfo.describe(
    "The reservation state information for a capacity reservation, this detail is primarily provided for Future capacity reservations. Minimum API version: 2026-04-01.",
  ).nullish(),
});

const ScheduleProfile = z.looseObject({
  "start": z.string().describe(
    "The required start date for Block or Future capacity reservations. Block capacity reservations: Must be today or within 56 days in the future. For same-day scheduling, requests must be submitted before 11:30 AM UTC. Future capacity reservations: Must be at least 7 days in the future, and maximum 6 months in the future. Minimum API version for Future capacity reservations: 2026-04-01. Example: 2025-06-27, applicable for both Block and Future capacity reservations.",
  ).nullish(),
  "end": z.string().describe(
    "The required end date for Block capacity reservations. Must be after the start date, with a duration of either 1–14 whole days or 3–26 whole weeks. Example: 2025-06-28.",
  ).nullish(),
  "minimumCommitmentDays": z.number().int().describe(
    "The minimum number of days that must pass after the start date before a Future capacity reservation can be updated or deleted once it has been committed. Will be populated with a default value if not provided.",
  ).nullish(),
  "modifiableUntil": z.string().describe(
    "The date/time until which a Future capacity reservation can be updated or deleted. Read-only.",
  ).nullish(),
});

const CapacityReservationProperties = z.looseObject({
  "reservationId": z.string().describe(
    "A unique id generated and assigned to the capacity reservation by the platform which does not change throughout the lifetime of the resource.",
  ).nullish(),
  "platformFaultDomainCount": z.number().int().describe(
    "Specifies the value of fault domain count that Capacity Reservation supports for requested VM size. **Note:** The fault domain count specified for a resource (like virtual machines scale set) must be less than or equal to this value if it deploys using capacity reservation. Minimum api-version: 2022-08-01.",
  ).nullish(),
  "virtualMachinesAssociated": z.array(SubResourceReadOnly).describe(
    "A list of all virtual machine resource ids that are associated with the capacity reservation.",
  ).nullish(),
  "provisioningTime": z.string().describe(
    "The date time when the capacity reservation was last updated.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": CapacityReservationInstanceView.describe(
    "The Capacity reservation instance view.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Specifies the time at which the Capacity Reservation resource was created. Minimum api-version: 2021-11-01.",
  ).nullish(),
  "scheduleProfile": ScheduleProfile.describe(
    "Defines the schedule for Block and Future capacity reservations. Specifies the schedule during which capacity reservation is active and VM or VMSS resource can be allocated using reservation. For Block capacity reservations, the scheduleProfile, start, and end fields are immutable after creation. Please refer to https://aka.ms/blockcapacityreservation for more details. Minimum API version for Block capacity reservations: 2025-04-01. Future capacity reservations must use this property with only a start time, which can be changed until the ‘modifiableUntil’ time. Please refer to https://aka.ms/futurecapacityreservation for more details. Minimum API version for Future capacity reservations: 2026-04-01.",
  ).nullish(),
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

const CapacityReservation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the capacity reservation.")
    .nullish(),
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
  "properties": CapacityReservationProperties.describe(
    "Properties of the Capacity reservation.",
  ).nullish(),
  "sku": Sku.describe(
    "SKU of the resource for which capacity needs be reserved. The SKU name and capacity is required to be set.  For Block capacity reservations, sku.capacity can only accept values 1, 2, 4, 8, 16, 32, 64. Currently VM Skus with the capability called 'CapacityReservationSupported' set to true are supported. When 'CapacityReservationSupported' is true, the SKU capability also specifies the 'SupportedCapacityReservationTypes', which lists the types of capacity reservations (such as Targeted or Block) that the SKU supports. Refer to List Microsoft.Compute SKUs in a region (https://docs.microsoft.com/rest/api/compute/resourceskus/list) for supported values.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CapacityReservationPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CapacityReservationPropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
  "capacityReservationGroupName": z.string().describe(
    "Path parameter capacityReservationGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the capacity-reservation-group-capacity-reservation (path parameter capacityReservationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CapacityReservationPropertiesInput.describe(
    "Properties of the Capacity reservation.",
  ).nullish(),
  "sku": SkuInput.describe(
    "SKU of the resource for which capacity needs be reserved. The SKU name and capacity is required to be set.  For Block capacity reservations, sku.capacity can only accept values 1, 2, 4, 8, 16, 32, 64. Currently VM Skus with the capability called 'CapacityReservationSupported' set to true are supported. When 'CapacityReservationSupported' is true, the SKU capability also specifies the 'SupportedCapacityReservationTypes', which lists the types of capacity reservations (such as Targeted or Block) that the SKU supports. Refer to List Microsoft.Compute SKUs in a region (https://docs.microsoft.com/rest/api/compute/resourceskus/list) for supported values.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Microsoft.Compute/capacityReservationGroups/capacityReservations. Registered at `@swamp/azure/compute/capacity-reservation-group-capacity-reservation`. */
export const model = {
  type: "@swamp/azure/compute/capacity-reservation-group-capacity-reservation",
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
        "Microsoft.Compute/capacityReservationGroups/capacityReservations as last read from Azure",
      schema: CapacityReservation,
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
        "A capacity-reservation-group-capacity-reservation found by list, named from its ARM ID",
      schema: CapacityReservation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the capacity-reservation-group-capacity-reservation, or converge it to the definition (PUT is idempotent).",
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
        "The operation that retrieves information about the capacity reservation.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'InstanceView' retrieves a snapshot of the runtime properties of the capacity reservation that is managed by the platform and can change outside of control plane operations. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the capacity-reservation-group-capacity-reservation is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'InstanceView' retrieves a snapshot of the runtime properties of the capacity reservation that is managed by the platform and can change outside of control plane operations. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a capacity reservation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The operation to delete a capacity reservation. This operation is allowed only when all the associated resources are disassociated from the capacity reservation. Please refer to https://aka.ms/CapacityReservation for more details. Note: Block capacity reservations cannot be deleted after they have been successfully allocated until the schedule end time. Future capacity reservations (Minimum API version: 2026-04-01) can be deleted if their reservation state is one of: Pending, Declined, FulfillmentFailed, or Approved. Otherwise, Future capacity reservations in the Committed, Live, or PartiallyFulfilled state cannot be deleted until minimumCommitmentDays have elapsed since their scheduled start date.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List capacity-reservation-group-capacity-reservation resources; each is stored as an item named from its ARM ID. Operations: listByCapacityReservationGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByCapacityReservationGroup"]).default(
          "listByCapacityReservationGroup",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Based on the expand param(s) specified we return Virtual Machine or ScaleSet VM Instance or both resource Ids which are associated to capacity reservation group in the response. Known values: virtualMachineScaleSetVMs/$ref, virtualMachines/$ref.",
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
  },
};
