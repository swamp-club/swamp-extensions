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

// Auto-generated extension model for @swamp/azure/apimanagement/aigateway-workspace-telemetry-exporter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/telemetryExporters.
 *
 * A telemetry export destination in the default AI Gateway workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters/{telemetryExporterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters/{telemetryExporterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters/{telemetryExporterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters/{telemetryExporterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "aigateways/workspaces/telemetryExporters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/telemetryExporters/{telemetryExporterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiGatewayName": "aiGatewayName",
      "workspaceName": "workspaceName",
      "telemetryExporterName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AiGatewayApplicationInsightsConfigurationInput = z.object({
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string. Required when creating this exporter kind.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Azure resource identifier of the Application Insights component.",
  ).nullish(),
});

const AiGatewayDestinationEndpointInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL."),
});

const AiGatewayOpenTelemetryConfigurationInput = z.object({
  "metricsEndpoint": AiGatewayDestinationEndpointInput.describe(
    "Full OTLP metrics endpoint URL, used without appending a signal path.",
  ).nullish(),
  "logsEndpoint": AiGatewayDestinationEndpointInput.describe(
    "Full OTLP logs endpoint URL, used without appending a signal path.",
  ).nullish(),
  "tracesEndpoint": AiGatewayDestinationEndpointInput.describe(
    "Full OTLP traces endpoint URL, used without appending a signal path.",
  ).nullish(),
});

const AiGatewayTelemetryManagedIdentityInput = z.object({
  "resource": z.string().describe(
    "Token audience requested for the managed identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "User-assigned managed identity client ID; omit for the system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeaderInput = z.object({
  "name": z.string().describe("HTTP header name."),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayTelemetryAuthenticationInput = z.object({
  "managedIdentity": AiGatewayTelemetryManagedIdentityInput.describe(
    "Managed identity authentication for export requests.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeaderInput).describe(
    "Secret HTTP headers sent with export requests.",
  ).nullish(),
});

const AiGatewayTelemetryAttributeSourceInput = z.object({
  "kind": z.literal("claims").describe(
    "Source kind. Only claims is currently supported.",
  ),
  "value": z.string().describe("Nonempty, case-sensitive claim name."),
});

const AiGatewayTelemetryAttributeMappingInput = z.object({
  "source": AiGatewayTelemetryAttributeSourceInput.describe(
    "Claim source. Source claim names must be unique across mappings.",
  ),
  "signals": z.array(z.string()).describe(
    "Distinct signals to enrich. Omit to select all configured signals.",
  ).nullish(),
});

const AiGatewayTelemetryConfigurationInput = z.object({
  "attributes": z.array(AiGatewayTelemetryAttributeMappingInput).describe(
    "Observed-claim mappings; an empty array removes existing mappings.",
  ).nullish(),
});

const AiGatewayTelemetryExporterPropertiesInput = z.object({
  "telemetryExporterType": z.string().describe(
    "Exporter type, which cannot change after creation. Known values: ApplicationInsights, OpenTelemetry. Set at create; cannot change.",
  ),
  "payloadCapture": z.boolean().describe(
    "Capture prompts, completions, and tool input/output; no built-in PII redaction is applied.",
  ).nullish(),
  "applicationInsights": AiGatewayApplicationInsightsConfigurationInput
    .describe(
      "Configuration required for the ApplicationInsights exporter type.",
    ).nullish(),
  "openTelemetry": AiGatewayOpenTelemetryConfigurationInput.describe(
    "Configuration required for the OpenTelemetry exporter type. At least one signal endpoint is required.",
  ).nullish(),
  "authentication": AiGatewayTelemetryAuthenticationInput.describe(
    "Outbound authentication for OpenTelemetry export requests.",
  ).nullish(),
  "telemetry": AiGatewayTelemetryConfigurationInput.describe(
    "Optional observed-claim mappings, supported on native AI Gateway OpenTelemetry exporters.",
  ).nullish(),
});

const AiGatewaySecretHeaderUpdateInput = z.object({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value.",
  ).nullish(),
});

const AiGatewayTelemetryAttributeSourceUpdateInput = z.object({
  "kind": z.literal("claims").describe(
    "Source kind. Only claims is currently supported.",
  ).nullish(),
  "value": z.string().describe("Nonempty, case-sensitive claim name.")
    .nullish(),
});

const AiGatewayTelemetryAttributeMappingUpdateInput = z.object({
  "source": AiGatewayTelemetryAttributeSourceUpdateInput.describe(
    "Claim source.",
  ).nullish(),
  "signals": z.array(z.string()).describe("Distinct signals to enrich.")
    .nullish(),
});

const AiGatewayApplicationInsightsConfigurationCreate: z.ZodType = z.object({
  "connectionString": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const AiGatewayDestinationEndpointCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayOpenTelemetryConfigurationCreate: z.ZodType = z.object({
  "metricsEndpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "logsEndpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "tracesEndpoint": AiGatewayDestinationEndpointCreate.nullish(),
});

const AiGatewayTelemetryManagedIdentityCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayTelemetryAuthenticationCreate: z.ZodType = z.object({
  "managedIdentity": AiGatewayTelemetryManagedIdentityCreate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderCreate).nullish(),
});

const AiGatewayTelemetryAttributeSourceCreate: z.ZodType = z.object({
  "kind": z.literal("claims").nullish(),
  "value": z.string().nullish(),
});

const AiGatewayTelemetryAttributeMappingCreate: z.ZodType = z.object({
  "source": AiGatewayTelemetryAttributeSourceCreate.nullish(),
  "signals": z.array(z.string()).nullish(),
});

const AiGatewayTelemetryConfigurationCreate: z.ZodType = z.object({
  "attributes": z.array(AiGatewayTelemetryAttributeMappingCreate).nullish(),
});

const AiGatewayTelemetryExporterPropertiesCreate: z.ZodType = z.object({
  "telemetryExporterType": z.string().nullish(),
  "payloadCapture": z.boolean().nullish(),
  "applicationInsights": AiGatewayApplicationInsightsConfigurationCreate
    .nullish(),
  "openTelemetry": AiGatewayOpenTelemetryConfigurationCreate.nullish(),
  "authentication": AiGatewayTelemetryAuthenticationCreate.nullish(),
  "telemetry": AiGatewayTelemetryConfigurationCreate.nullish(),
});

const AiGatewayApplicationInsightsConfigurationUpdate: z.ZodType = z.object({
  "connectionString": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const AiGatewayDestinationEndpointUpdateUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayOpenTelemetryConfigurationUpdateUpdate: z.ZodType = z.object({
  "metricsEndpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "logsEndpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "tracesEndpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
});

const AiGatewayTelemetryManagedIdentityUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayTelemetryAuthenticationUpdateUpdate: z.ZodType = z.object({
  "managedIdentity": AiGatewayTelemetryManagedIdentityUpdate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderUpdateUpdate).nullish(),
});

const AiGatewayTelemetryAttributeSourceUpdateUpdate: z.ZodType = z.object({
  "kind": z.literal("claims").nullish(),
  "value": z.string().nullish(),
});

const AiGatewayTelemetryAttributeMappingUpdateUpdate: z.ZodType = z.object({
  "source": AiGatewayTelemetryAttributeSourceUpdateUpdate.nullish(),
  "signals": z.array(z.string()).nullish(),
});

const AiGatewayTelemetryConfigurationUpdateUpdate: z.ZodType = z.object({
  "attributes": z.array(AiGatewayTelemetryAttributeMappingUpdateUpdate)
    .nullish(),
});

const AiGatewayTelemetryExporterUpdatePropertiesUpdate: z.ZodType = z.object({
  "payloadCapture": z.boolean().nullish(),
  "applicationInsights": AiGatewayApplicationInsightsConfigurationUpdate
    .nullish(),
  "openTelemetry": AiGatewayOpenTelemetryConfigurationUpdateUpdate.nullish(),
  "authentication": AiGatewayTelemetryAuthenticationUpdateUpdate.nullish(),
  "telemetry": AiGatewayTelemetryConfigurationUpdateUpdate.nullish(),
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

const AiGatewayApplicationInsightsConfiguration = z.looseObject({
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string. Required when creating this exporter kind.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Azure resource identifier of the Application Insights component.",
  ).nullish(),
});

const AiGatewayDestinationEndpoint = z.looseObject({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewayOpenTelemetryConfiguration = z.looseObject({
  "metricsEndpoint": AiGatewayDestinationEndpoint.describe(
    "Full OTLP metrics endpoint URL, used without appending a signal path.",
  ).nullish(),
  "logsEndpoint": AiGatewayDestinationEndpoint.describe(
    "Full OTLP logs endpoint URL, used without appending a signal path.",
  ).nullish(),
  "tracesEndpoint": AiGatewayDestinationEndpoint.describe(
    "Full OTLP traces endpoint URL, used without appending a signal path.",
  ).nullish(),
});

const AiGatewayTelemetryManagedIdentity = z.looseObject({
  "resource": z.string().describe(
    "Token audience requested for the managed identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "User-assigned managed identity client ID; omit for the system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeader = z.looseObject({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayTelemetryAuthentication = z.looseObject({
  "managedIdentity": AiGatewayTelemetryManagedIdentity.describe(
    "Managed identity authentication for export requests.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeader).describe(
    "Secret HTTP headers sent with export requests.",
  ).nullish(),
});

const AiGatewayTelemetryAttributeSource = z.looseObject({
  "kind": z.literal("claims").describe(
    "Source kind. Only claims is currently supported.",
  ).nullish(),
  "value": z.string().describe("Nonempty, case-sensitive claim name.")
    .nullish(),
});

const AiGatewayTelemetryAttributeMapping = z.looseObject({
  "source": AiGatewayTelemetryAttributeSource.describe(
    "Claim source. Source claim names must be unique across mappings.",
  ).nullish(),
  "signals": z.array(z.string()).describe(
    "Distinct signals to enrich. Omit to select all configured signals.",
  ).nullish(),
});

const AiGatewayTelemetryConfiguration = z.looseObject({
  "attributes": z.array(AiGatewayTelemetryAttributeMapping).describe(
    "Observed-claim mappings; an empty array removes existing mappings.",
  ).nullish(),
});

const AiGatewayTelemetryExporterProperties = z.looseObject({
  "telemetryExporterType": z.string().describe(
    "Exporter type, which cannot change after creation.",
  ).nullish(),
  "payloadCapture": z.boolean().describe(
    "Capture prompts, completions, and tool input/output; no built-in PII redaction is applied.",
  ).nullish(),
  "applicationInsights": AiGatewayApplicationInsightsConfiguration.describe(
    "Configuration required for the ApplicationInsights exporter type.",
  ).nullish(),
  "openTelemetry": AiGatewayOpenTelemetryConfiguration.describe(
    "Configuration required for the OpenTelemetry exporter type. At least one signal endpoint is required.",
  ).nullish(),
  "authentication": AiGatewayTelemetryAuthentication.describe(
    "Outbound authentication for OpenTelemetry export requests.",
  ).nullish(),
  "telemetry": AiGatewayTelemetryConfiguration.describe(
    "Optional observed-claim mappings, supported on native AI Gateway OpenTelemetry exporters.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const AiGatewayTelemetryExporterResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the AiGatewayTelemetryExporterResource",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AiGatewayTelemetryExporterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayTelemetryExporterPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayTelemetryExporterUpdatePropertiesUpdate.nullish(),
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
  "aiGatewayName": z.string().describe("Path parameter aiGatewayName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the aigateway-workspace-telemetry-exporter (path parameter telemetryExporterName).",
  ).optional(),
  "properties": z.object({
    "telemetryExporterType": z.string().describe(
      "Exporter type, which cannot change after creation. Known values: ApplicationInsights, OpenTelemetry. Set at create; cannot change.",
    ).nullish(),
    "payloadCapture": z.boolean().describe(
      "Capture prompts, completions, and tool input/output; no built-in PII redaction is applied.",
    ).nullish(),
    "applicationInsights": AiGatewayApplicationInsightsConfigurationInput
      .describe(
        "Configuration required for the ApplicationInsights exporter type.",
      ).nullish(),
    "openTelemetry": z.object({
      "metricsEndpoint": z.object({
        "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
      }).describe(
        "Full OTLP metrics endpoint URL, used without appending a signal path.",
      ).nullish(),
      "logsEndpoint": z.object({
        "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
      }).describe(
        "Full OTLP logs endpoint URL, used without appending a signal path.",
      ).nullish(),
      "tracesEndpoint": z.object({
        "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
      }).describe(
        "Full OTLP traces endpoint URL, used without appending a signal path.",
      ).nullish(),
    }).describe(
      "Configuration required for the OpenTelemetry exporter type. At least one signal endpoint is required.",
    ).nullish(),
    "authentication": z.object({
      "managedIdentity": AiGatewayTelemetryManagedIdentityInput.describe(
        "Managed identity authentication for export requests.",
      ).nullish(),
      "headers": z.union([
        z.array(AiGatewaySecretHeaderInput),
        z.array(AiGatewaySecretHeaderUpdateInput),
      ]).describe("Secret HTTP headers sent with export requests.").nullish(),
    }).describe("Outbound authentication for OpenTelemetry export requests.")
      .nullish(),
    "telemetry": z.object({
      "attributes": z.union([
        z.array(AiGatewayTelemetryAttributeMappingInput),
        z.array(AiGatewayTelemetryAttributeMappingUpdateInput),
      ]).describe(
        "Observed-claim mappings; an empty array removes existing mappings.",
      ).nullish(),
    }).describe(
      "Optional observed-claim mappings, supported on native AI Gateway OpenTelemetry exporters.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/telemetryExporters. Registered at `@swamp/azure/apimanagement/aigateway-workspace-telemetry-exporter`. */
export const model = {
  type: "@swamp/azure/apimanagement/aigateway-workspace-telemetry-exporter",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/aigateways/workspaces/telemetryExporters as last read from Azure",
      schema: AiGatewayTelemetryExporterResource,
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
        "A aigateway-workspace-telemetry-exporter found by list, named from its ARM ID",
      schema: AiGatewayTelemetryExporterResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the aigateway-workspace-telemetry-exporter, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the resource. Required for an update.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow creating a new resource, but prevent updating an existing resource.",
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
      description: "Get a AiGatewayTelemetryExporterResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aigateway-workspace-telemetry-exporter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AiGatewayTelemetryExporterResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AiGatewayTelemetryExporterResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aigateway-workspace-telemetry-exporter resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
