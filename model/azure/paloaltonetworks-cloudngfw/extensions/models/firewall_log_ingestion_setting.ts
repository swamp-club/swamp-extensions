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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/firewall-log-ingestion-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/logIngestionSettings.
 *
 * Log Ingestion Settings on a firewall (singleton — the name is always 'default'). This is the modern Azure Monitor Log Ingestion (Data Collection Rule based) surface that supersedes the legacy getLogProfile/saveLogProfile actions. Sync child resource — PUT/GET/DELETE forward to the partner synchronously; the caller does not poll a long-running operation.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/logIngestionSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/logIngestionSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/logIngestionSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
    ],
  },
  "list:listByFirewall": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/logIngestionSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "firewalls/logIngestionSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/logIngestionSettings/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallName": "firewallName",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApplicationInsightsInput = z.object({
  "id": z.string().describe("Resource id for Application Insights").nullish(),
  "key": z.string().describe("Application Insights key").nullish(),
});

const StorageAccountInput = z.object({
  "id": z.string().describe("Resource ID of storage account").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "accountName": z.string().describe("Storage account name").nullish(),
});

const EventHubInput = z.object({
  "id": z.string().describe("Resource ID of EventHub").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "name": z.string().describe("EventHub name").nullish(),
  "nameSpace": z.string().describe("EventHub namespace").nullish(),
  "policyName": z.string().describe("EventHub policy name").nullish(),
});

const MonitorLogV2Input = z.object({
  "dcrId": z.string().describe(
    "ARM resource ID of the Data Collection Rule (DCR) that governs how these logs are transformed and routed.",
  ),
  "logIngestionEndpoint": z.string().describe(
    "HTTPS logs ingestion endpoint that receives the data (the DCR's logs ingestion endpoint or its Data Collection Endpoint).",
  ),
  "dcrImmutableId": z.string().describe(
    "Immutable ID of the Data Collection Rule (the value that begins with `dcr-`).",
  ),
  "streamName": z.string().describe(
    "DCR input stream that receives the data. For a custom table this is typically `Custom-<TableName>`.",
  ),
});

const LogDestinationV2Input = z.object({
  "storageConfigurations": StorageAccountInput.describe(
    "Storage account configurations",
  ).nullish(),
  "eventHubConfigurations": EventHubInput.describe("Event Hub configurations")
    .nullish(),
  "monitorConfigurationsV2": MonitorLogV2Input.describe(
    "Azure Monitor Log Ingestion (Data Collection Rule) configuration for this destination.",
  ).nullish(),
});

const LogIngestionSettingsPropertiesInput = z.object({
  "logType": z.string().describe(
    "One of possible log type Known values: TRAFFIC, THREAT, DECRYPTION, WILDFIRE, DLP, AUDIT.",
  ).nullish(),
  "logOption": z.string().describe(
    "Log option SAME/INDIVIDUAL Known values: SAME_DESTINATION, INDIVIDUAL_DESTINATION.",
  ).nullish(),
  "applicationInsights": ApplicationInsightsInput.describe(
    "Application Insight details",
  ).nullish(),
  "commonDestination": LogDestinationV2Input.describe(
    "Common destination configurations",
  ).nullish(),
  "trafficLogDestination": LogDestinationV2Input.describe(
    "Traffic destination configurations",
  ).nullish(),
  "threatLogDestination": LogDestinationV2Input.describe(
    "Threat destination configurations",
  ).nullish(),
  "decryptLogDestination": LogDestinationV2Input.describe(
    "Decrypt destination configurations",
  ).nullish(),
});

const ApplicationInsightsCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "key": z.string().nullish(),
});

const StorageAccountCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "accountName": z.string().nullish(),
});

const EventHubCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "name": z.string().nullish(),
  "nameSpace": z.string().nullish(),
  "policyName": z.string().nullish(),
});

const MonitorLogV2Create: z.ZodType = z.object({
  "dcrId": z.string().nullish(),
  "logIngestionEndpoint": z.string().nullish(),
  "dcrImmutableId": z.string().nullish(),
  "streamName": z.string().nullish(),
});

const LogDestinationV2Create: z.ZodType = z.object({
  "storageConfigurations": StorageAccountCreate.nullish(),
  "eventHubConfigurations": EventHubCreate.nullish(),
  "monitorConfigurationsV2": MonitorLogV2Create.nullish(),
});

const LogIngestionSettingsPropertiesCreate: z.ZodType = z.object({
  "logType": z.string().nullish(),
  "logOption": z.string().nullish(),
  "applicationInsights": ApplicationInsightsCreate.nullish(),
  "commonDestination": LogDestinationV2Create.nullish(),
  "trafficLogDestination": LogDestinationV2Create.nullish(),
  "threatLogDestination": LogDestinationV2Create.nullish(),
  "decryptLogDestination": LogDestinationV2Create.nullish(),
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

const ApplicationInsights = z.looseObject({
  "id": z.string().describe("Resource id for Application Insights").nullish(),
  "key": z.string().describe("Application Insights key").nullish(),
});

const StorageAccount = z.looseObject({
  "id": z.string().describe("Resource ID of storage account").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "accountName": z.string().describe("Storage account name").nullish(),
});

const EventHub = z.looseObject({
  "id": z.string().describe("Resource ID of EventHub").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "name": z.string().describe("EventHub name").nullish(),
  "nameSpace": z.string().describe("EventHub namespace").nullish(),
  "policyName": z.string().describe("EventHub policy name").nullish(),
});

const MonitorLogV2 = z.looseObject({
  "dcrId": z.string().describe(
    "ARM resource ID of the Data Collection Rule (DCR) that governs how these logs are transformed and routed.",
  ).nullish(),
  "logIngestionEndpoint": z.string().describe(
    "HTTPS logs ingestion endpoint that receives the data (the DCR's logs ingestion endpoint or its Data Collection Endpoint).",
  ).nullish(),
  "dcrImmutableId": z.string().describe(
    "Immutable ID of the Data Collection Rule (the value that begins with `dcr-`).",
  ).nullish(),
  "streamName": z.string().describe(
    "DCR input stream that receives the data. For a custom table this is typically `Custom-<TableName>`.",
  ).nullish(),
});

const LogDestinationV2 = z.looseObject({
  "storageConfigurations": StorageAccount.describe(
    "Storage account configurations",
  ).nullish(),
  "eventHubConfigurations": EventHub.describe("Event Hub configurations")
    .nullish(),
  "monitorConfigurationsV2": MonitorLogV2.describe(
    "Azure Monitor Log Ingestion (Data Collection Rule) configuration for this destination.",
  ).nullish(),
});

const LogIngestionSettingsProperties = z.looseObject({
  "logType": z.string().describe("One of possible log type").nullish(),
  "logOption": z.string().describe("Log option SAME/INDIVIDUAL").nullish(),
  "applicationInsights": ApplicationInsights.describe(
    "Application Insight details",
  ).nullish(),
  "commonDestination": LogDestinationV2.describe(
    "Common destination configurations",
  ).nullish(),
  "trafficLogDestination": LogDestinationV2.describe(
    "Traffic destination configurations",
  ).nullish(),
  "threatLogDestination": LogDestinationV2.describe(
    "Threat destination configurations",
  ).nullish(),
  "decryptLogDestination": LogDestinationV2.describe(
    "Decrypt destination configurations",
  ).nullish(),
});

const LogIngestionSettingsResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the LogIngestionSettingsResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LogIngestionSettingsProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LogIngestionSettingsPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "firewallName": z.string().describe("Path parameter firewallName.")
    .optional(),
  "properties": LogIngestionSettingsPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/logIngestionSettings. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/firewall-log-ingestion-setting`. */
export const model = {
  type:
    "@swamp/azure/paloaltonetworks-cloudngfw/firewall-log-ingestion-setting",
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
        "PaloAltoNetworks.Cloudngfw/firewalls/logIngestionSettings as last read from Azure",
      schema: LogIngestionSettingsResource,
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
        "A firewall-log-ingestion-setting found by list, named from its ARM ID",
      schema: LogIngestionSettingsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-log-ingestion-setting, or converge it to the definition (PUT is idempotent).",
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
        "Get the Log Ingestion Settings for a firewall. Live read from the partner. Returns 200 OK with the current settings, or 404 when log ingestion has not been configured.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-log-ingestion-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete (clear) the Log Ingestion Settings for a firewall. SYNC — soft-clears the DCR destination on the partner (logs have no partner delete API). Returns 200 on success or 204 when nothing is configured.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-log-ingestion-setting resources; each is stored as an item named from its ARM ID. Operations: listByFirewall.",
      arguments: z.object({
        listOperation: z.enum(["listByFirewall"]).default("listByFirewall")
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
