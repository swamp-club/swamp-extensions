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

// Auto-generated extension model for @swamp/azure/cdn/profile-origin-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/originGroups.
 *
 * AFDOrigin group comprising of origins is used for load balancing to origins when the content cannot be served from Azure Front Door.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "listResourceUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/originGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "originGroupName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication.type",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication.userAssignedIdentity",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication.userAssignedIdentity.id",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication.scope",
        "2025-06-01",
        null,
      ],
      [
        "properties.authentication.tokenDestinationHeader",
        "2026-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LoadBalancingSettingsParametersInput = z.object({
  "sampleSize": z.number().int().describe(
    "The number of samples to consider for load balancing decisions",
  ).nullish(),
  "successfulSamplesRequired": z.number().int().describe(
    "The number of samples within the sample period that must succeed",
  ).nullish(),
  "additionalLatencyInMilliseconds": z.number().int().describe(
    "The additional latency in milliseconds for probes to fall into the lowest latency bucket",
  ).nullish(),
});

const HealthProbeParametersInput = z.object({
  "probePath": z.string().describe(
    "The path relative to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "probeRequestType": z.enum(["NotSet", "GET", "HEAD"]).describe(
    "The type of health probe request that is made.",
  ).nullish(),
  "probeProtocol": z.enum(["NotSet", "Http", "Https", "Grpc"]).describe(
    "Protocol to use for health probe.",
  ).nullish(),
  "probeIntervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.Default is 240sec.",
  ).nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const OriginAuthenticationPropertiesInput = z.object({
  "type": z.string().describe(
    "The type of the authentication for the origin. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ).nullish(),
  "userAssignedIdentity": ResourceReferenceInput.describe(
    "The user assigned managed identity to use for the origin authentication if type is UserAssignedIdentity.",
  ).nullish(),
  "scope": z.string().describe(
    'The scope used when requesting token from Microsoft Entra. For example, for Azure Blob Storage, scope could be "https://storage.azure.com/.default".',
  ).nullish(),
  "tokenDestinationHeader": z.string().describe(
    "The HTTP request header where the origin authentication token will be placed when forwarding the request to the origin. If not specified, the service will use the `Authorization` header for backward compatibility. Known values: Authorization, X-Azure-Authorization.",
  ).nullish(),
});

const LoadBalancingSettingsParametersCreate: z.ZodType = z.object({
  "sampleSize": z.number().int().nullish(),
  "successfulSamplesRequired": z.number().int().nullish(),
  "additionalLatencyInMilliseconds": z.number().int().nullish(),
});

const HealthProbeParametersCreate: z.ZodType = z.object({
  "probePath": z.string().nullish(),
  "probeRequestType": z.string().nullish(),
  "probeProtocol": z.string().nullish(),
  "probeIntervalInSeconds": z.number().int().nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const OriginAuthenticationPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": ResourceReferenceCreate.nullish(),
  "scope": z.string().nullish(),
  "tokenDestinationHeader": z.string().nullish(),
});

const AFDOriginGroupPropertiesCreate: z.ZodType = z.object({
  "loadBalancingSettings": LoadBalancingSettingsParametersCreate.nullish(),
  "healthProbeSettings": HealthProbeParametersCreate.nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .nullish(),
  "sessionAffinityState": z.string().nullish(),
  "authentication": OriginAuthenticationPropertiesCreate.nullish(),
});

const LoadBalancingSettingsParametersUpdate: z.ZodType = z.object({
  "sampleSize": z.number().int().nullish(),
  "successfulSamplesRequired": z.number().int().nullish(),
  "additionalLatencyInMilliseconds": z.number().int().nullish(),
});

const HealthProbeParametersUpdate: z.ZodType = z.object({
  "probePath": z.string().nullish(),
  "probeRequestType": z.string().nullish(),
  "probeProtocol": z.string().nullish(),
  "probeIntervalInSeconds": z.number().int().nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const OriginAuthenticationPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": ResourceReferenceUpdate.nullish(),
  "scope": z.string().nullish(),
  "tokenDestinationHeader": z.string().nullish(),
});

const AFDOriginGroupUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "loadBalancingSettings": LoadBalancingSettingsParametersUpdate.nullish(),
  "healthProbeSettings": HealthProbeParametersUpdate.nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .nullish(),
  "sessionAffinityState": z.string().nullish(),
  "authentication": OriginAuthenticationPropertiesUpdate.nullish(),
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

const LoadBalancingSettingsParameters = z.looseObject({
  "sampleSize": z.number().int().describe(
    "The number of samples to consider for load balancing decisions",
  ).nullish(),
  "successfulSamplesRequired": z.number().int().describe(
    "The number of samples within the sample period that must succeed",
  ).nullish(),
  "additionalLatencyInMilliseconds": z.number().int().describe(
    "The additional latency in milliseconds for probes to fall into the lowest latency bucket",
  ).nullish(),
});

const HealthProbeParameters = z.looseObject({
  "probePath": z.string().describe(
    "The path relative to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "probeRequestType": z.string().describe(
    "The type of health probe request that is made.",
  ).nullish(),
  "probeProtocol": z.string().describe("Protocol to use for health probe.")
    .nullish(),
  "probeIntervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.Default is 240sec.",
  ).nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const OriginAuthenticationProperties = z.looseObject({
  "type": z.string().describe("The type of the authentication for the origin.")
    .nullish(),
  "userAssignedIdentity": ResourceReference.describe(
    "The user assigned managed identity to use for the origin authentication if type is UserAssignedIdentity.",
  ).nullish(),
  "scope": z.string().describe(
    'The scope used when requesting token from Microsoft Entra. For example, for Azure Blob Storage, scope could be "https://storage.azure.com/.default".',
  ).nullish(),
  "tokenDestinationHeader": z.string().describe(
    "The HTTP request header where the origin authentication token will be placed when forwarding the request to the origin. If not specified, the service will use the `Authorization` header for backward compatibility.",
  ).nullish(),
});

const AFDOriginGroupProperties = z.looseObject({
  "profileName": z.string().describe(
    "The name of the profile which holds the origin group.",
  ).nullish(),
  "loadBalancingSettings": LoadBalancingSettingsParameters.describe(
    "Load balancing settings for a backend pool",
  ).nullish(),
  "healthProbeSettings": HealthProbeParameters.describe(
    "Health probe settings to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .describe(
      "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
    ).nullish(),
  "sessionAffinityState": z.string().describe(
    "Whether to allow session affinity on this host. Valid options are 'Enabled' or 'Disabled'",
  ).nullish(),
  "authentication": OriginAuthenticationProperties.describe(
    "Authentication settings for origin in origin group.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
});

const AFDOriginGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the origin group which is unique within the endpoint.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AFDOriginGroupProperties.describe(
    "The JSON object that contains the properties of the origin group.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AFDOriginGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AFDOriginGroupUpdatePropertiesParametersUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-origin-group (path parameter originGroupName).",
  ).optional(),
  "properties": z.object({
    "loadBalancingSettings": LoadBalancingSettingsParametersInput.describe(
      "Load balancing settings for a backend pool",
    ).nullish(),
    "healthProbeSettings": HealthProbeParametersInput.describe(
      "Health probe settings to the origin that is used to determine the health of the origin.",
    ).nullish(),
    "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
      .describe(
        "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
      ).nullish(),
    "sessionAffinityState": z.string().describe(
      "Whether to allow session affinity on this host. Valid options are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
    ).nullish(),
    "authentication": OriginAuthenticationPropertiesInput.describe(
      "Authentication settings for origin in origin group.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the origin group.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/originGroups. Registered at `@swamp/azure/cdn/profile-origin-group`. */
export const model = {
  type: "@swamp/azure/cdn/profile-origin-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, name, properties",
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
        "Microsoft.Cdn/profiles/originGroups as last read from Azure",
      schema: AFDOriginGroup,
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
        "A profile-origin-group found by list, named from its ARM ID",
      schema: AFDOriginGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-origin-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing origin group within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-origin-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing origin group within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing origin group within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-origin-group resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
    "listResourceUsage": {
      description:
        "Checks the quota and actual usage of endpoints under the given Azure Front Door profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listResourceUsage"],
          "listResourceUsage",
          args,
          false,
        ),
    },
  },
};
