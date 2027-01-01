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

// Auto-generated extension model for @swamp/azure/cdn/profile-endpoint-origin-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/endpoints/originGroups.
 *
 * Origin group comprising of origins is used for load balancing to origins when the content cannot be served from CDN.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups/{originGroupName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups/{originGroupName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups/{originGroupName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups/{originGroupName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
  },
  "list:listByEndpoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/endpoints/originGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/originGroups/{originGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "endpointName",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const HttpErrorRangeParametersInput = z.object({
  "begin": z.number().int().describe(
    "The inclusive start of the http status code range.",
  ).nullish(),
  "end": z.number().int().describe(
    "The inclusive end of the http status code range.",
  ).nullish(),
});

const ResponseBasedOriginErrorDetectionParametersInput = z.object({
  "responseBasedDetectedErrorTypes": z.enum([
    "None",
    "TcpErrorsOnly",
    "TcpAndHttpErrors",
  ]).describe(
    "Type of response errors for real user requests for which origin will be deemed unhealthy",
  ).nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().describe(
    "The percentage of failed requests in the sample where failover should trigger.",
  ).nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParametersInput).describe(
    "The list of Http status code ranges that are considered as server errors for origin and it is marked as unhealthy.",
  ).nullish(),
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

const HttpErrorRangeParametersCreate: z.ZodType = z.object({
  "begin": z.number().int().nullish(),
  "end": z.number().int().nullish(),
});

const ResponseBasedOriginErrorDetectionParametersCreate: z.ZodType = z.object({
  "responseBasedDetectedErrorTypes": z.string().nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParametersCreate).nullish(),
});

const OriginGroupPropertiesCreate: z.ZodType = z.object({
  "healthProbeSettings": HealthProbeParametersCreate.nullish(),
  "origins": z.array(ResourceReferenceCreate).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParametersCreate.nullish(),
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

const HttpErrorRangeParametersUpdate: z.ZodType = z.object({
  "begin": z.number().int().nullish(),
  "end": z.number().int().nullish(),
});

const ResponseBasedOriginErrorDetectionParametersUpdate: z.ZodType = z.object({
  "responseBasedDetectedErrorTypes": z.string().nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParametersUpdate).nullish(),
});

const OriginGroupUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "healthProbeSettings": HealthProbeParametersUpdate.nullish(),
  "origins": z.array(ResourceReferenceUpdate).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParametersUpdate.nullish(),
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

const HttpErrorRangeParameters = z.looseObject({
  "begin": z.number().int().describe(
    "The inclusive start of the http status code range.",
  ).nullish(),
  "end": z.number().int().describe(
    "The inclusive end of the http status code range.",
  ).nullish(),
});

const ResponseBasedOriginErrorDetectionParameters = z.looseObject({
  "responseBasedDetectedErrorTypes": z.string().describe(
    "Type of response errors for real user requests for which origin will be deemed unhealthy",
  ).nullish(),
  "responseBasedFailoverThresholdPercentage": z.number().int().describe(
    "The percentage of failed requests in the sample where failover should trigger.",
  ).nullish(),
  "httpErrorRanges": z.array(HttpErrorRangeParameters).describe(
    "The list of Http status code ranges that are considered as server errors for origin and it is marked as unhealthy.",
  ).nullish(),
});

const OriginGroupProperties = z.looseObject({
  "healthProbeSettings": HealthProbeParameters.describe(
    "Health probe settings to the origin that is used to determine the health of the origin.",
  ).nullish(),
  "origins": z.array(ResourceReference).describe(
    "The source of the content being delivered via CDN within given origin group.",
  ).nullish(),
  "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
    .describe(
      "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
    ).nullish(),
  "responseBasedOriginErrorDetectionSettings":
    ResponseBasedOriginErrorDetectionParameters.describe(
      "The JSON object that contains the properties to determine origin health using real requests/responses. This property is currently not supported.",
    ).nullish(),
  "resourceState": z.string().describe("Resource status of the origin group.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of the origin group.",
  ).nullish(),
});

const OriginGroup = z.looseObject({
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
  "properties": OriginGroupProperties.describe(
    "The JSON object that contains the properties of the origin group.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OriginGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": OriginGroupUpdatePropertiesParametersUpdate.nullish(),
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
  "endpointName": z.string().describe("Path parameter endpointName.")
    .optional(),
  "name": z.string().describe(
    "Name of the profile-endpoint-origin-group (path parameter originGroupName).",
  ).optional(),
  "properties": z.object({
    "healthProbeSettings": HealthProbeParametersInput.describe(
      "Health probe settings to the origin that is used to determine the health of the origin.",
    ).nullish(),
    "origins": z.array(ResourceReferenceInput).describe(
      "The source of the content being delivered via CDN within given origin group.",
    ).nullish(),
    "trafficRestorationTimeToHealedOrNewEndpointsInMinutes": z.number().int()
      .describe(
        "Time in minutes to shift the traffic to the endpoint gradually when an unhealthy endpoint comes healthy or a new endpoint is added. Default is 10 mins. This property is currently not supported.",
      ).nullish(),
    "responseBasedOriginErrorDetectionSettings":
      ResponseBasedOriginErrorDetectionParametersInput.describe(
        "The JSON object that contains the properties to determine origin health using real requests/responses. This property is currently not supported.",
      ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the origin group.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/endpoints/originGroups. Registered at `@swamp/azure/cdn/profile-endpoint-origin-group`. */
export const model = {
  type: "@swamp/azure/cdn/profile-endpoint-origin-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, endpointName, name, properties",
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
        "Microsoft.Cdn/profiles/endpoints/originGroups as last read from Azure",
      schema: OriginGroup,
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
        "A profile-endpoint-origin-group found by list, named from its ARM ID",
      schema: OriginGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-endpoint-origin-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing origin group within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-endpoint-origin-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing origin group within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing origin group within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-endpoint-origin-group resources; each is stored as an item named from its ARM ID. Operations: listByEndpoint.",
      arguments: z.object({
        listOperation: z.enum(["listByEndpoint"]).default("listByEndpoint")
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
