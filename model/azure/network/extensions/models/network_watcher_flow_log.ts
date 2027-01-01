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

// Auto-generated extension model for @swamp/azure/network/network-watcher-flow-log
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkWatchers/flowLogs.
 *
 * A flow log resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs/{flowLogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs/{flowLogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs/{flowLogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs/{flowLogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkWatchers/flowLogs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/flowLogs/{flowLogName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkWatcherName": "networkWatcherName",
      "flowLogName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.enabledFilteringCriteria",
        "2024-03-01",
        null,
      ],
      [
        "properties.recordTypes",
        "2025-03-01",
        null,
      ],
      [
        "identity",
        "2024-01-01",
        null,
      ],
      [
        "identity.type",
        "2024-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RetentionPolicyParametersInput = z.object({
  "days": z.number().int().describe(
    "Number of days to retain flow log records.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable retention.")
    .nullish(),
});

const FlowLogFormatParametersInput = z.object({
  "type": z.string().describe("The file type of flow log. Known values: JSON.")
    .nullish(),
  "version": z.number().int().describe(
    "The version (revision) of the flow log.",
  ).nullish(),
});

const TrafficAnalyticsConfigurationPropertiesInput = z.object({
  "enabled": z.boolean().describe("Flag to enable/disable traffic analytics.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The resource guid of the attached workspace.",
  ).nullish(),
  "workspaceRegion": z.string().describe(
    "The location of the attached workspace.",
  ).nullish(),
  "workspaceResourceId": z.string().describe(
    "Resource Id of the attached workspace.",
  ).nullish(),
  "trafficAnalyticsInterval": z.number().int().describe(
    "The interval in minutes which would decide how frequently TA service should do flow analytics.",
  ).nullish(),
});

const TrafficAnalyticsPropertiesInput = z.object({
  "networkWatcherFlowAnalyticsConfiguration":
    TrafficAnalyticsConfigurationPropertiesInput.describe(
      "Parameters that define the configuration of traffic analytics.",
    ).nullish(),
});

const FlowLogPropertiesFormatInput = z.object({
  "targetResourceId": z.string().describe(
    "ID of network security group to which flow log will be applied.",
  ),
  "storageId": z.string().describe(
    "ID of the storage account which is used to store the flow log.",
  ),
  "enabledFilteringCriteria": z.string().describe(
    "Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.",
  ).nullish(),
  "recordTypes": z.string().describe(
    "Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable flow logging.")
    .nullish(),
  "retentionPolicy": RetentionPolicyParametersInput.describe(
    "Parameters that define the retention policy for flow log.",
  ).nullish(),
  "format": FlowLogFormatParametersInput.describe(
    "Parameters that define the flow log format.",
  ).nullish(),
  "flowAnalyticsConfiguration": TrafficAnalyticsPropertiesInput.describe(
    "Parameters that define the configuration of traffic analytics.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const RetentionPolicyParametersCreate: z.ZodType = z.object({
  "days": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const FlowLogFormatParametersCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "version": z.number().int().nullish(),
});

const TrafficAnalyticsConfigurationPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "workspaceId": z.string().nullish(),
  "workspaceRegion": z.string().nullish(),
  "workspaceResourceId": z.string().nullish(),
  "trafficAnalyticsInterval": z.number().int().nullish(),
});

const TrafficAnalyticsPropertiesCreate: z.ZodType = z.object({
  "networkWatcherFlowAnalyticsConfiguration":
    TrafficAnalyticsConfigurationPropertiesCreate.nullish(),
});

const FlowLogPropertiesFormatCreate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "storageId": z.string().nullish(),
  "enabledFilteringCriteria": z.string().nullish(),
  "recordTypes": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyParametersCreate.nullish(),
  "format": FlowLogFormatParametersCreate.nullish(),
  "flowAnalyticsConfiguration": TrafficAnalyticsPropertiesCreate.nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const RetentionPolicyParameters = z.looseObject({
  "days": z.number().int().describe(
    "Number of days to retain flow log records.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable retention.")
    .nullish(),
});

const FlowLogFormatParameters = z.looseObject({
  "type": z.string().describe("The file type of flow log.").nullish(),
  "version": z.number().int().describe(
    "The version (revision) of the flow log.",
  ).nullish(),
});

const TrafficAnalyticsConfigurationProperties = z.looseObject({
  "enabled": z.boolean().describe("Flag to enable/disable traffic analytics.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The resource guid of the attached workspace.",
  ).nullish(),
  "workspaceRegion": z.string().describe(
    "The location of the attached workspace.",
  ).nullish(),
  "workspaceResourceId": z.string().describe(
    "Resource Id of the attached workspace.",
  ).nullish(),
  "trafficAnalyticsInterval": z.number().int().describe(
    "The interval in minutes which would decide how frequently TA service should do flow analytics.",
  ).nullish(),
});

const TrafficAnalyticsProperties = z.looseObject({
  "networkWatcherFlowAnalyticsConfiguration":
    TrafficAnalyticsConfigurationProperties.describe(
      "Parameters that define the configuration of traffic analytics.",
    ).nullish(),
});

const FlowLogPropertiesFormat = z.looseObject({
  "targetResourceId": z.string().describe(
    "ID of network security group to which flow log will be applied.",
  ).nullish(),
  "targetResourceGuid": z.string().describe(
    "Guid of network security group to which flow log will be applied.",
  ).nullish(),
  "storageId": z.string().describe(
    "ID of the storage account which is used to store the flow log.",
  ).nullish(),
  "enabledFilteringCriteria": z.string().describe(
    "Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.",
  ).nullish(),
  "recordTypes": z.string().describe(
    "Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable flow logging.")
    .nullish(),
  "retentionPolicy": RetentionPolicyParameters.describe(
    "Parameters that define the retention policy for flow log.",
  ).nullish(),
  "format": FlowLogFormatParameters.describe(
    "Parameters that define the flow log format.",
  ).nullish(),
  "flowAnalyticsConfiguration": TrafficAnalyticsProperties.describe(
    "Parameters that define the configuration of traffic analytics.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the flow log.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const FlowLog = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the flow log resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FlowLogPropertiesFormat.describe("Properties of the flow log.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "FlowLog resource Managed Identity",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FlowLogPropertiesFormatCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "networkWatcherName": z.string().describe(
    "Path parameter networkWatcherName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-watcher-flow-log (path parameter flowLogName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FlowLogPropertiesFormatInput.describe(
    "Properties of the flow log.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "FlowLog resource Managed Identity",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkWatchers/flowLogs. Registered at `@swamp/azure/network/network-watcher-flow-log`. */
export const model = {
  type: "@swamp/azure/network/network-watcher-flow-log",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/networkWatchers/flowLogs as last read from Azure",
      schema: FlowLog,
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
        "A network-watcher-flow-log found by list, named from its ARM ID",
      schema: FlowLog,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-watcher-flow-log, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a flow log resource by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-watcher-flow-log is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update tags of the specified flow log.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified flow log resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-watcher-flow-log resources; each is stored as an item named from its ARM ID. Operations: list.",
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
