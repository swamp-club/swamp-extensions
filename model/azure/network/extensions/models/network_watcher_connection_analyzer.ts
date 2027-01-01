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

// Auto-generated extension model for @swamp/azure/network/network-watcher-connection-analyzer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkWatchers/connectionAnalyzers.
 *
 * Gets the specified connection analyzer by name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}",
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
    ],
  },
  "list:connectionAnalyzersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers",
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
    ],
  },
  "connectionAnalyzersQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}/query",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkWatchers/connectionAnalyzers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkWatcherName": "networkWatcherName",
      "connectionAnalyzerName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionAnalyzerEndpointInput = z.object({
  "type": z.string().describe(
    "The type of the endpoint. Determines which of `resourceId` and `address`\nare required; see the model-level documentation for the per-type contract. Known values: VM, VMSS, ExternalAddress, BastionHost, ApplicationGateway.",
  ),
  "resourceId": z.string().describe(
    "ARM resource ID of the endpoint resource. Required when `type` is `VM`,\n`VMSS`, `BastionHost`, or `ApplicationGateway`. Not used when `type` is\n`ExternalAddress`.",
  ).nullish(),
  "address": z.string().describe(
    "IP address or FQDN of the endpoint. Required when `type` is\n`ExternalAddress`. Not used for the resource-typed endpoint kinds (`VM`,\n`VMSS`, `BastionHost`, `ApplicationGateway`).",
  ).nullish(),
  "port": z.number().int().describe("Port to use for the endpoint (0-65535).")
    .nullish(),
});

const HTTPHeaderInput = z.object({
  "name": z.string().describe("The name in HTTP header.").nullish(),
  "value": z.string().describe("The value in HTTP header.").nullish(),
});

const HTTPConfigurationInput = z.object({
  "method": z.string().describe("HTTP method. Known values: Get.").nullish(),
  "headers": z.array(HTTPHeaderInput).describe("List of HTTP headers.")
    .nullish(),
  "validStatusCodes": z.array(z.number().int()).describe("Valid status codes.")
    .nullish(),
});

const ProtocolSettingsInput = z.object({
  "protocol": z.string().describe(
    "Network protocol. Known values: Tcp, Http, Https, Icmp.",
  ).nullish(),
  "httpConfiguration": HTTPConfigurationInput.describe(
    "HTTP configuration (used when protocol is Http or Https).",
  ).nullish(),
});

const ConnectivityCheckSettingsInput = z.object({
  "generatePath": z.boolean().describe(
    "Whether to generate a hop-by-hop path during the connectivity check. Default value is true.",
  ).nullish(),
  "preferredIPVersion": z.string().describe(
    "Preferred IP version for the connectivity check. Known values: IPv4, IPv6.",
  ).nullish(),
});

const ExpressRouteDiagnosticsSettingsInput = z.object({
  "erCircuitResourceId": z.string().describe(
    "Resource ID of the Express Route circuit.",
  ).nullish(),
  "bandwidth": z.number().describe(
    "Bandwidth (in Mbps) to use for the Express Route diagnostic.",
  ).nullish(),
});

const DiagnosticOperationsSettingsInput = z.object({
  "connectivityCheckSettings": ConnectivityCheckSettingsInput.describe(
    "Settings for the ConnectivityCheck diagnostic operation.",
  ).nullish(),
  "expressRouteDiagnosticsSettings": ExpressRouteDiagnosticsSettingsInput
    .describe("Settings for the ExpressRouteDiagnostic diagnostic operation.")
    .nullish(),
});

const StorageAccountSettingsInput = z.object({
  "storageAccountId": z.string().describe(
    "Resource ID of the storage account.",
  ),
  "path": z.string().describe(
    "Sub-path within the storage account where results are written.",
  ).nullish(),
});

const OutputSettingsInput = z.object({
  "storageAccountSettings": StorageAccountSettingsInput.describe(
    "Storage account where output is written.",
  ).nullish(),
});

const ConnectionAnalyzerPropertiesInput = z.object({
  "source": ConnectionAnalyzerEndpointInput.describe(
    "Source endpoint of the connection analyzer.",
  ),
  "destination": ConnectionAnalyzerEndpointInput.describe(
    "Destination endpoint of the connection analyzer.",
  ),
  "diagnosticOperations": z.array(z.string()).describe(
    "List of diagnostic operations to run.",
  ),
  "protocolSettings": ProtocolSettingsInput.describe("Protocol-level settings.")
    .nullish(),
  "diagnosticOperationsSettings": DiagnosticOperationsSettingsInput.describe(
    "Per-operation diagnostic settings.",
  ).nullish(),
  "expiryInDays": z.number().int().describe(
    "Time-to-live (days) before the analyzer expires.",
  ).nullish(),
  "outputSettings": OutputSettingsInput.describe(
    "Output settings (e.g. storage account).",
  ).nullish(),
});

const ConnectionAnalyzerEndpointCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "address": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const HTTPHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const HTTPConfigurationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "headers": z.array(HTTPHeaderCreate).nullish(),
  "validStatusCodes": z.array(z.number().int()).nullish(),
});

const ProtocolSettingsCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "httpConfiguration": HTTPConfigurationCreate.nullish(),
});

const ConnectivityCheckSettingsCreate: z.ZodType = z.object({
  "generatePath": z.boolean().nullish(),
  "preferredIPVersion": z.string().nullish(),
});

const ExpressRouteDiagnosticsSettingsCreate: z.ZodType = z.object({
  "erCircuitResourceId": z.string().nullish(),
  "bandwidth": z.number().nullish(),
});

const DiagnosticOperationsSettingsCreate: z.ZodType = z.object({
  "connectivityCheckSettings": ConnectivityCheckSettingsCreate.nullish(),
  "expressRouteDiagnosticsSettings": ExpressRouteDiagnosticsSettingsCreate
    .nullish(),
});

const StorageAccountSettingsCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "path": z.string().nullish(),
});

const OutputSettingsCreate: z.ZodType = z.object({
  "storageAccountSettings": StorageAccountSettingsCreate.nullish(),
});

const ConnectionAnalyzerPropertiesCreate: z.ZodType = z.object({
  "source": ConnectionAnalyzerEndpointCreate.nullish(),
  "destination": ConnectionAnalyzerEndpointCreate.nullish(),
  "diagnosticOperations": z.array(z.string()).nullish(),
  "protocolSettings": ProtocolSettingsCreate.nullish(),
  "diagnosticOperationsSettings": DiagnosticOperationsSettingsCreate.nullish(),
  "expiryInDays": z.number().int().nullish(),
  "outputSettings": OutputSettingsCreate.nullish(),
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

const ConnectionAnalyzerEndpoint = z.looseObject({
  "type": z.string().describe(
    "The type of the endpoint. Determines which of `resourceId` and `address`\nare required; see the model-level documentation for the per-type contract.",
  ).nullish(),
  "resourceId": z.string().describe(
    "ARM resource ID of the endpoint resource. Required when `type` is `VM`,\n`VMSS`, `BastionHost`, or `ApplicationGateway`. Not used when `type` is\n`ExternalAddress`.",
  ).nullish(),
  "address": z.string().describe(
    "IP address or FQDN of the endpoint. Required when `type` is\n`ExternalAddress`. Not used for the resource-typed endpoint kinds (`VM`,\n`VMSS`, `BastionHost`, `ApplicationGateway`).",
  ).nullish(),
  "port": z.number().int().describe("Port to use for the endpoint (0-65535).")
    .nullish(),
});

const HTTPHeader = z.looseObject({
  "name": z.string().describe("The name in HTTP header.").nullish(),
  "value": z.string().describe("The value in HTTP header.").nullish(),
});

const HTTPConfiguration = z.looseObject({
  "method": z.string().describe("HTTP method.").nullish(),
  "headers": z.array(HTTPHeader).describe("List of HTTP headers.").nullish(),
  "validStatusCodes": z.array(z.number().int()).describe("Valid status codes.")
    .nullish(),
});

const ProtocolSettings = z.looseObject({
  "protocol": z.string().describe("Network protocol.").nullish(),
  "httpConfiguration": HTTPConfiguration.describe(
    "HTTP configuration (used when protocol is Http or Https).",
  ).nullish(),
});

const ConnectivityCheckSettings = z.looseObject({
  "generatePath": z.boolean().describe(
    "Whether to generate a hop-by-hop path during the connectivity check. Default value is true.",
  ).nullish(),
  "preferredIPVersion": z.string().describe(
    "Preferred IP version for the connectivity check.",
  ).nullish(),
});

const ExpressRouteDiagnosticsSettings = z.looseObject({
  "erCircuitResourceId": z.string().describe(
    "Resource ID of the Express Route circuit.",
  ).nullish(),
  "bandwidth": z.number().describe(
    "Bandwidth (in Mbps) to use for the Express Route diagnostic.",
  ).nullish(),
});

const DiagnosticOperationsSettings = z.looseObject({
  "connectivityCheckSettings": ConnectivityCheckSettings.describe(
    "Settings for the ConnectivityCheck diagnostic operation.",
  ).nullish(),
  "expressRouteDiagnosticsSettings": ExpressRouteDiagnosticsSettings.describe(
    "Settings for the ExpressRouteDiagnostic diagnostic operation.",
  ).nullish(),
});

const StorageAccountSettings = z.looseObject({
  "storageAccountId": z.string().describe("Resource ID of the storage account.")
    .nullish(),
  "path": z.string().describe(
    "Sub-path within the storage account where results are written.",
  ).nullish(),
});

const OutputSettings = z.looseObject({
  "storageAccountSettings": StorageAccountSettings.describe(
    "Storage account where output is written.",
  ).nullish(),
});

const ConnectionAnalyzerProperties = z.looseObject({
  "source": ConnectionAnalyzerEndpoint.describe(
    "Source endpoint of the connection analyzer.",
  ).nullish(),
  "destination": ConnectionAnalyzerEndpoint.describe(
    "Destination endpoint of the connection analyzer.",
  ).nullish(),
  "diagnosticOperations": z.array(z.string()).describe(
    "List of diagnostic operations to run.",
  ).nullish(),
  "protocolSettings": ProtocolSettings.describe("Protocol-level settings.")
    .nullish(),
  "diagnosticOperationsSettings": DiagnosticOperationsSettings.describe(
    "Per-operation diagnostic settings.",
  ).nullish(),
  "expiryInDays": z.number().int().describe(
    "Time-to-live (days) before the analyzer expires.",
  ).nullish(),
  "outputSettings": OutputSettings.describe(
    "Output settings (e.g. storage account).",
  ).nullish(),
  "requestTime": z.string().describe(
    "UTC time when the connection analyzer request was received.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the connection analyzer resource.",
  ).nullish(),
  "status": z.string().describe(
    "Current execution status of the connection analyzer.",
  ).nullish(),
});

const ConnectionAnalyzer = z.looseObject({
  "name": z.string().describe("Name of the connection analyzer.").nullish(),
  "id": z.string().describe("Resource ID of the connection analyzer.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectionAnalyzerProperties.describe(
    "Properties of the connection analyzer.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ConnectionAnalyzerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the network-watcher-connection-analyzer (path parameter connectionAnalyzerName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ConnectionAnalyzerPropertiesInput.describe(
    "Properties of the connection analyzer.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkWatchers/connectionAnalyzers. Registered at `@swamp/azure/network/network-watcher-connection-analyzer`. */
export const model = {
  type: "@swamp/azure/network/network-watcher-connection-analyzer",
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
        "Microsoft.Network/networkWatchers/connectionAnalyzers as last read from Azure",
      schema: ConnectionAnalyzer,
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
        "A network-watcher-connection-analyzer found by list, named from its ARM ID",
      schema: ConnectionAnalyzer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-watcher-connection-analyzer, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified connection analyzer by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-watcher-connection-analyzer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the tags of the specified connection analyzer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified connection analyzer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-watcher-connection-analyzer resources; each is stored as an item named from its ARM ID. Operations: connectionAnalyzersList.",
      arguments: z.object({
        listOperation: z.enum(["connectionAnalyzersList"]).default(
          "connectionAnalyzersList",
        )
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
    "connectionAnalyzersQuery": {
      description:
        "Queries the specified connection analyzer for diagnostic results.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["connectionAnalyzersQuery"],
          "connectionAnalyzersQuery",
          args,
          true,
        ),
    },
  },
};
