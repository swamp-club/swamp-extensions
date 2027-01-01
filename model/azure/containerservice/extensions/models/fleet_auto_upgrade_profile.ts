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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-auto-upgrade-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/autoUpgradeProfiles.
 *
 * The AutoUpgradeProfile resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles/{autoUpgradeProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles/{autoUpgradeProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles/{autoUpgradeProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
    ],
  },
  "generateUpdateRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles/{autoUpgradeProfileName}/generateUpdateRun",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/autoUpgradeProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/autoUpgradeProfiles/{autoUpgradeProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "autoUpgradeProfileName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
    ],
    "fieldVersions": [
      [
        "properties.autoUpgradeProfileStatus",
        "2025-03-01",
        null,
      ],
      [
        "properties.targetKubernetesVersion",
        "2026-06-01",
        null,
      ],
      [
        "properties.longTermSupport",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutoUpgradeNodeImageSelectionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The node image upgrade type. Known values: Latest, Consistent. Set at create; cannot change.",
  ),
});

const AutoUpgradeProfileStatusInput: z.ZodType = z.object({});

const AutoUpgradeProfilePropertiesInput: z.ZodType = z.object({
  "updateStrategyId": z.string().describe(
    "The resource id of the UpdateStrategy resource to reference. If not specified, the auto upgrade will run on all clusters which are members of the fleet. Set at create; cannot change.",
  ).nullish(),
  "channel": z.string().describe(
    "Configures how auto-upgrade will be run. Known values: Stable, Rapid, NodeImage, TargetKubernetesVersion, SecurityPatch.",
  ),
  "nodeImageSelection": AutoUpgradeNodeImageSelectionInput.describe(
    "The node image upgrade to be applied to the target clusters in auto upgrade.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "If set to False: the auto upgrade has effect - target managed clusters will be upgraded on schedule.\nIf set to True: the auto upgrade has no effect - no upgrade will be run on the target managed clusters.\nThis is a boolean and not an enum because enabled/disabled are all available states of the auto upgrade profile.\nBy default, this is set to False.",
  ).nullish(),
  "autoUpgradeProfileStatus": AutoUpgradeProfileStatusInput.describe(
    "The status of the auto upgrade profile.",
  ).nullish(),
  "targetKubernetesVersion": z.string().describe(
    '  This is the target Kubernetes version for auto-upgrade. The format must be `{major version}.{minor version}`. For example, "1.30".\n  By default, this is empty.\n  If upgrade channel is set to TargetKubernetesVersion, this field must not be empty.\n  If upgrade channel is not TargetKubernetesVersion, this field must be empty.',
  ).nullish(),
  "longTermSupport": z.boolean().describe(
    "  If upgrade channel is not TargetKubernetesVersion, this field must be False.\n  If set to True: Fleet auto upgrade will continue generate update runs for patches of minor versions earlier than N-2 \n  (where N is the latest supported minor version) if those minor versions support Long-Term Support (LTS).\n  By default, this is set to False.\n  For more information on AKS LTS, please see https://learn.microsoft.com/en-us/azure/aks/long-term-support",
  ).nullish(),
});

const AutoUpgradeNodeImageSelectionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AutoUpgradeProfileStatusCreate: z.ZodType = z.object({});

const AutoUpgradeProfilePropertiesCreate: z.ZodType = z.object({
  "updateStrategyId": z.string().nullish(),
  "channel": z.string().nullish(),
  "nodeImageSelection": AutoUpgradeNodeImageSelectionCreate.nullish(),
  "disabled": z.boolean().nullish(),
  "autoUpgradeProfileStatus": AutoUpgradeProfileStatusCreate.nullish(),
  "targetKubernetesVersion": z.string().nullish(),
  "longTermSupport": z.boolean().nullish(),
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

const AutoUpgradeNodeImageSelection: z.ZodType = z.looseObject({
  "type": z.string().describe("The node image upgrade type.").nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const AutoUpgradeProfileStatus: z.ZodType = z.looseObject({
  "lastTriggeredAt": z.string().describe(
    "The UTC time of the last attempt to automatically create and start an UpdateRun as triggered by the release of new versions.",
  ).nullish(),
  "lastTriggerStatus": z.string().describe(
    "The status of the last AutoUpgrade trigger.",
  ).nullish(),
  "lastTriggerError": ErrorDetail.describe(
    "The error details of the last trigger.",
  ).nullish(),
  "lastTriggerUpgradeVersions": z.array(z.string()).describe(
    "The target Kubernetes version or node image versions of the last trigger.",
  ).nullish(),
  "lastTriggerMessage": z.string().describe(
    "Additional information about the last trigger attempt.",
  ).nullish(),
});

const AutoUpgradeProfileProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the AutoUpgradeProfile resource.",
  ).nullish(),
  "updateStrategyId": z.string().describe(
    "The resource id of the UpdateStrategy resource to reference. If not specified, the auto upgrade will run on all clusters which are members of the fleet.",
  ).nullish(),
  "channel": z.string().describe("Configures how auto-upgrade will be run.")
    .nullish(),
  "nodeImageSelection": AutoUpgradeNodeImageSelection.describe(
    "The node image upgrade to be applied to the target clusters in auto upgrade.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "If set to False: the auto upgrade has effect - target managed clusters will be upgraded on schedule.\nIf set to True: the auto upgrade has no effect - no upgrade will be run on the target managed clusters.\nThis is a boolean and not an enum because enabled/disabled are all available states of the auto upgrade profile.\nBy default, this is set to False.",
  ).nullish(),
  "autoUpgradeProfileStatus": AutoUpgradeProfileStatus.describe(
    "The status of the auto upgrade profile.",
  ).nullish(),
  "targetKubernetesVersion": z.string().describe(
    '  This is the target Kubernetes version for auto-upgrade. The format must be `{major version}.{minor version}`. For example, "1.30".\n  By default, this is empty.\n  If upgrade channel is set to TargetKubernetesVersion, this field must not be empty.\n  If upgrade channel is not TargetKubernetesVersion, this field must be empty.',
  ).nullish(),
  "longTermSupport": z.boolean().describe(
    "  If upgrade channel is not TargetKubernetesVersion, this field must be False.\n  If set to True: Fleet auto upgrade will continue generate update runs for patches of minor versions earlier than N-2 \n  (where N is the latest supported minor version) if those minor versions support Long-Term Support (LTS).\n  By default, this is set to False.\n  For more information on AKS LTS, please see https://learn.microsoft.com/en-us/azure/aks/long-term-support",
  ).nullish(),
});

const AutoUpgradeProfile: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the AutoUpgradeProfile resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AutoUpgradeProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AutoUpgradeProfilePropertiesCreate.nullish(),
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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-auto-upgrade-profile (path parameter autoUpgradeProfileName).",
  ).optional(),
  "properties": AutoUpgradeProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/autoUpgradeProfiles. Registered at `@swamp/azure/containerservice/fleet-auto-upgrade-profile`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-auto-upgrade-profile",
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
        "Microsoft.ContainerService/fleets/autoUpgradeProfiles as last read from Azure",
      schema: AutoUpgradeProfile,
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
        "A fleet-auto-upgrade-profile found by list, named from its ARM ID",
      schema: AutoUpgradeProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-auto-upgrade-profile, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a AutoUpgradeProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-auto-upgrade-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AutoUpgradeProfile",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-auto-upgrade-profile resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
    "generateUpdateRun": {
      description: "Generates an update run for a given auto upgrade profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUpdateRun"],
          "generateUpdateRun",
          args,
          true,
        ),
    },
  },
};
