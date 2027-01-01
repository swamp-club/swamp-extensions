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

// Auto-generated extension model for @swamp/azure/compute/virtual-machine-scale-set-lifecycle-hook-event
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/lifecycleHookEvents.
 *
 * Defines a virtual machine scale set lifecycle hook event.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/lifecycleHookEvents/{lifecycleHookEventName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/lifecycleHookEvents/{lifecycleHookEventName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/lifecycleHookEvents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "virtualMachineScaleSets/lifecycleHookEvents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/lifecycleHookEvents/{lifecycleHookEventName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmScaleSetName": "vmScaleSetName",
      "lifecycleHookEventName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VMScaleSetLifecycleHookEventTargetResourceInput = z.object({
  "resource": ApiEntityReferenceInput.describe(
    "Specifies the target ARM resource. Currently, this can be a virtual machine scale set resource or an individual virtual machine resource within a VMScaleSet.",
  ).nullish(),
  "actionState": z.string().describe(
    "State of the lifecycle hook for the target resource. The customer can patch this property to move the lifecycle hook to a terminal state. Known values: Waiting, Approved, Rejected.",
  ).nullish(),
});

const VMScaleSetLifecycleHookEventAdditionalContextInput = z.object({
  "priority": z.string().describe(
    'Can only be present for a lifecycle hook event of type "UpgradeAutoOSScheduling".\nDenotes the priority of the virtual machine scale set lifecycle hook event for the Auto OS Upgrade scheduled on the virtual machine scale set.',
  ).nullish(),
});

const VMScaleSetLifecycleHookEventPropertiesInput = z.object({
  "type": z.string().describe(
    "Defines the type or scenario for sending a virtual machine scale set lifecycle hook event to the customer. Known values: UpgradeAutoOSScheduling, UpgradeAutoOSRollingBatchStarting.",
  ).nullish(),
  "waitUntil": z.string().describe(
    "Specifies the exact UTC timestamp in ISO 8601 format till which the event would remain in the current lifecycle state waiting for an action from the customer. Beyond this timestamp, the platform will apply the defaultAction for the event.",
  ).nullish(),
  "targetResources": z.array(VMScaleSetLifecycleHookEventTargetResourceInput)
    .describe(
      "List of target resources which are getting processed in the virtual machine scale set lifecycle hook event.",
    ).nullish(),
  "additionalContext": VMScaleSetLifecycleHookEventAdditionalContextInput
    .describe(
      'Additional key-value pairs set on the lifecycle hook event that gives customer some useful context/data.\nThe keys in this dictionary are specific to the lifecycle hook type. Different lifecycle hook events can have different sets of keys in the additional context depending on the lifecycle hook type.\nFor example, for a lifecycle hook event with UpgradeAutoOSScheduling type,\nthe additional context can contain the key "priority" that helps customer identify the priority of the Auto OS Upgrade operation triggered on the virtual machine scale set.',
    ).nullish(),
});

const ApiEntityReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMScaleSetLifecycleHookEventTargetResourceUpdate: z.ZodType = z.object({
  "resource": ApiEntityReferenceUpdate.nullish(),
  "actionState": z.string().nullish(),
});

const VMScaleSetLifecycleHookEventAdditionalContextUpdate: z.ZodType = z.object(
  {
    "priority": z.string().nullish(),
  },
);

const VMScaleSetLifecycleHookEventPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "waitUntil": z.string().nullish(),
  "targetResources": z.array(VMScaleSetLifecycleHookEventTargetResourceUpdate)
    .nullish(),
  "additionalContext": VMScaleSetLifecycleHookEventAdditionalContextUpdate
    .nullish(),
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

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VMScaleSetLifecycleHookEventTargetResource = z.looseObject({
  "resource": ApiEntityReference.describe(
    "Specifies the target ARM resource. Currently, this can be a virtual machine scale set resource or an individual virtual machine resource within a VMScaleSet.",
  ).nullish(),
  "actionState": z.string().describe(
    "State of the lifecycle hook for the target resource. The customer can patch this property to move the lifecycle hook to a terminal state.",
  ).nullish(),
});

const VMScaleSetLifecycleHookEventAdditionalContext = z.looseObject({
  "priority": z.string().describe(
    'Can only be present for a lifecycle hook event of type "UpgradeAutoOSScheduling".\nDenotes the priority of the virtual machine scale set lifecycle hook event for the Auto OS Upgrade scheduled on the virtual machine scale set.',
  ).nullish(),
});

const VMScaleSetLifecycleHookEventProperties = z.looseObject({
  "type": z.string().describe(
    "Defines the type or scenario for sending a virtual machine scale set lifecycle hook event to the customer.",
  ).nullish(),
  "waitUntil": z.string().describe(
    "Specifies the exact UTC timestamp in ISO 8601 format till which the event would remain in the current lifecycle state waiting for an action from the customer. Beyond this timestamp, the platform will apply the defaultAction for the event.",
  ).nullish(),
  "maxWaitUntil": z.string().describe(
    "Specifies the exact UTC timestamp in ISO 8601 format till when the customer can delay the lifecycle hook event. The customer will not be allowed to delay the event to a timestamp beyond this.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The UTC timestamp in ISO 8601 format at which the platform creates the virtual machine scale set lifecycle hook event entity.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "Specify the action that will be applied on the a target resource in the virtual machine scale set lifecycle hook event if the platform does not get a response from the customer for the target resource before waitUntil.",
  ).nullish(),
  "targetResources": z.array(VMScaleSetLifecycleHookEventTargetResource)
    .describe(
      "List of target resources which are getting processed in the virtual machine scale set lifecycle hook event.",
    ).nullish(),
  "additionalContext": VMScaleSetLifecycleHookEventAdditionalContext.describe(
    'Additional key-value pairs set on the lifecycle hook event that gives customer some useful context/data.\nThe keys in this dictionary are specific to the lifecycle hook type. Different lifecycle hook events can have different sets of keys in the additional context depending on the lifecycle hook type.\nFor example, for a lifecycle hook event with UpgradeAutoOSScheduling type,\nthe additional context can contain the key "priority" that helps customer identify the priority of the Auto OS Upgrade operation triggered on the virtual machine scale set.',
  ).nullish(),
  "state": z.string().describe(
    "Specifies the state of the virtual machine scale set lifecycle hook event.",
  ).nullish(),
});

const VMScaleSetLifecycleHookEvent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the VMScaleSetLifecycleHookEvent")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VMScaleSetLifecycleHookEventProperties.describe(
    "Defines the virtual machine scale set lifecycle hook event properties.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VMScaleSetLifecycleHookEventPropertiesUpdate.nullish(),
});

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
  "vmScaleSetName": z.string().describe("Path parameter vmScaleSetName.")
    .optional(),
  "name": z.string().describe(
    "Name of the virtual-machine-scale-set-lifecycle-hook-event (path parameter lifecycleHookEventName).",
  ).optional(),
  "properties": VMScaleSetLifecycleHookEventPropertiesInput.describe(
    "virtual machine scale set lifecycle hook event properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/lifecycleHookEvents. Registered at `@swamp/azure/compute/virtual-machine-scale-set-lifecycle-hook-event`. */
export const model = {
  type: "@swamp/azure/compute/virtual-machine-scale-set-lifecycle-hook-event",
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
        "Microsoft.Compute/virtualMachineScaleSets/lifecycleHookEvents as last read from Azure",
      schema: VMScaleSetLifecycleHookEvent,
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
        "A virtual-machine-scale-set-lifecycle-hook-event found by list, named from its ARM ID",
      schema: VMScaleSetLifecycleHookEvent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a virtual machine scale set lifecycle hook event.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-scale-set-lifecycle-hook-event is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The operation to update a virtual machine scale set lifecycle hook event.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List virtual-machine-scale-set-lifecycle-hook-event resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
