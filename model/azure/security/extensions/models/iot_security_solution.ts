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

// Auto-generated extension model for @swamp/azure/security/iot-security-solution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/iotSecuritySolutions.
 *
 * IoT Security solution configuration and resource information.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/iotSecuritySolutions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "iotAlertTypesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/iotAlertTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
    ],
  },
  "iotRecommendationTypesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/iotRecommendationTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "iotSecuritySolutions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "solutionName": "name",
    },
    "knownApiVersions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2019-08-01",
        null,
      ],
      [
        "properties.workspace",
        "2019-08-01",
        null,
      ],
      [
        "properties.displayName",
        "2019-08-01",
        null,
      ],
      [
        "properties.status",
        "2019-08-01",
        null,
      ],
      [
        "properties.export",
        "2019-08-01",
        null,
      ],
      [
        "properties.disabledDataSources",
        "2019-08-01",
        null,
      ],
      [
        "properties.iotHubs",
        "2019-08-01",
        null,
      ],
      [
        "properties.userDefinedResources",
        "2019-08-01",
        null,
      ],
      [
        "properties.userDefinedResources.query",
        "2019-08-01",
        null,
      ],
      [
        "properties.userDefinedResources.querySubscriptions",
        "2019-08-01",
        null,
      ],
      [
        "properties.recommendationsConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.recommendationsConfiguration[].recommendationType",
        "2019-08-01",
        null,
      ],
      [
        "properties.recommendationsConfiguration[].status",
        "2019-08-01",
        null,
      ],
      [
        "properties.unmaskedIpLoggingStatus",
        "2019-08-01",
        null,
      ],
      [
        "properties.additionalWorkspaces",
        "2019-08-01",
        null,
      ],
      [
        "properties.additionalWorkspaces[].workspace",
        "2019-08-01",
        null,
      ],
      [
        "properties.additionalWorkspaces[].type",
        "2019-08-01",
        null,
      ],
      [
        "properties.additionalWorkspaces[].dataTypes",
        "2019-08-01",
        null,
      ],
      [
        "tags",
        "2019-08-01",
        null,
      ],
      [
        "location",
        "2019-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserDefinedResourcesPropertiesInput = z.object({
  "query": z.string().nullable().describe(
    'Azure Resource Graph query which represents the security solution\'s user defined resources. Required to start with "where type != "Microsoft.Devices/IotHubs""',
  ),
  "querySubscriptions": z.array(z.string()).nullable().describe(
    "List of Azure subscription ids on which the user defined resources query should be executed.",
  ),
});

const RecommendationConfigurationPropertiesInput = z.object({
  "recommendationType": z.string().describe(
    "The type of IoT Security recommendation. Known values: IoT_ACRAuthentication, IoT_AgentSendsUnutilizedMessages, IoT_Baseline, IoT_EdgeHubMemOptimize, IoT_EdgeLoggingOptions, IoT_InconsistentModuleSettings, IoT_InstallAgent, IoT_IPFilter_DenyAll, IoT_IPFilter_PermissiveRule, IoT_OpenPorts, IoT_PermissiveFirewallPolicy, IoT_PermissiveInputFirewallRules, IoT_PermissiveOutputFirewallRules, IoT_PrivilegedDockerOptions, IoT_SharedCredentials, IoT_VulnerableTLSCipherSuite.",
  ),
  "status": z.string().describe(
    "Recommendation status. When the recommendation status is disabled recommendations are not generated. Known values: Disabled, Enabled.",
  ),
});

const AdditionalWorkspacesPropertiesInput = z.object({
  "workspace": z.string().describe("Workspace resource id").nullish(),
  "type": z.string().describe("Workspace type. Known values: Sentinel.")
    .nullish(),
  "dataTypes": z.array(z.string()).describe(
    "List of data types sent to workspace",
  ).nullish(),
});

const UserDefinedResourcesPropertiesCreate: z.ZodType = z.object({
  "query": z.string().nullable().nullish(),
  "querySubscriptions": z.array(z.string()).nullable().nullish(),
});

const RecommendationConfigurationPropertiesCreate: z.ZodType = z.object({
  "recommendationType": z.string().nullish(),
  "status": z.string().nullish(),
});

const AdditionalWorkspacesPropertiesCreate: z.ZodType = z.object({
  "workspace": z.string().nullish(),
  "type": z.string().nullish(),
  "dataTypes": z.array(z.string()).nullish(),
});

const IoTSecuritySolutionPropertiesCreate: z.ZodType = z.object({
  "workspace": z.string().nullish(),
  "displayName": z.string().nullish(),
  "status": z.string().nullish(),
  "export": z.array(z.string()).nullish(),
  "disabledDataSources": z.array(z.string()).nullish(),
  "iotHubs": z.array(z.string()).nullish(),
  "userDefinedResources": UserDefinedResourcesPropertiesCreate.nullish(),
  "recommendationsConfiguration": z.array(
    RecommendationConfigurationPropertiesCreate,
  ).nullish(),
  "unmaskedIpLoggingStatus": z.string().nullish(),
  "additionalWorkspaces": z.array(AdditionalWorkspacesPropertiesCreate)
    .nullish(),
});

const UserDefinedResourcesPropertiesUpdate: z.ZodType = z.object({
  "query": z.string().nullable().nullish(),
  "querySubscriptions": z.array(z.string()).nullable().nullish(),
});

const RecommendationConfigurationPropertiesUpdate: z.ZodType = z.object({
  "recommendationType": z.string().nullish(),
  "status": z.string().nullish(),
});

const UpdateIoTSecuritySolutionPropertiesUpdate: z.ZodType = z.object({
  "userDefinedResources": UserDefinedResourcesPropertiesUpdate.nullish(),
  "recommendationsConfiguration": z.array(
    RecommendationConfigurationPropertiesUpdate,
  ).nullish(),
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

const UserDefinedResourcesProperties = z.looseObject({
  "query": z.string().nullable().describe(
    'Azure Resource Graph query which represents the security solution\'s user defined resources. Required to start with "where type != "Microsoft.Devices/IotHubs""',
  ).nullish(),
  "querySubscriptions": z.array(z.string()).nullable().describe(
    "List of Azure subscription ids on which the user defined resources query should be executed.",
  ).nullish(),
});

const RecommendationConfigurationProperties = z.looseObject({
  "recommendationType": z.string().describe(
    "The type of IoT Security recommendation.",
  ).nullish(),
  "name": z.string().nullish(),
  "status": z.string().describe(
    "Recommendation status. When the recommendation status is disabled recommendations are not generated.",
  ).nullish(),
});

const AdditionalWorkspacesProperties = z.looseObject({
  "workspace": z.string().describe("Workspace resource id").nullish(),
  "type": z.string().describe("Workspace type.").nullish(),
  "dataTypes": z.array(z.string()).describe(
    "List of data types sent to workspace",
  ).nullish(),
});

const IoTSecuritySolutionProperties = z.looseObject({
  "workspace": z.string().describe("Workspace resource ID").nullish(),
  "displayName": z.string().describe("Resource display name.").nullish(),
  "status": z.string().describe("Status of the IoT Security solution.")
    .nullish(),
  "export": z.array(z.string()).describe(
    "List of additional options for exporting to workspace data.",
  ).nullish(),
  "disabledDataSources": z.array(z.string()).describe(
    "Disabled data sources. Disabling these data sources compromises the system.",
  ).nullish(),
  "iotHubs": z.array(z.string()).describe("IoT Hub resource IDs").nullish(),
  "userDefinedResources": UserDefinedResourcesProperties.describe(
    "Properties of the IoT Security solution's user defined resources.",
  ).nullish(),
  "autoDiscoveredResources": z.array(z.string()).describe(
    "List of resources that were automatically discovered as relevant to the security solution.",
  ).nullish(),
  "recommendationsConfiguration": z.array(RecommendationConfigurationProperties)
    .describe("List of the configuration status for each recommendation type.")
    .nullish(),
  "unmaskedIpLoggingStatus": z.string().describe(
    "Unmasked IP address logging status",
  ).nullish(),
  "additionalWorkspaces": z.array(AdditionalWorkspacesProperties).describe(
    "List of additional workspaces",
  ).nullish(),
});

const IoTSecuritySolutionModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the IoT Security solution.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IoTSecuritySolutionProperties.describe("Security Solution data")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IoTSecuritySolutionPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": UpdateIoTSecuritySolutionPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the iot-security-solution (path parameter solutionName).",
  ).optional(),
  "properties": z.object({
    "workspace": z.string().describe("Workspace resource ID").nullish(),
    "displayName": z.string().describe("Resource display name.").nullish(),
    "status": z.string().describe(
      "Status of the IoT Security solution. Known values: Enabled, Disabled.",
    ).nullish(),
    "export": z.array(z.string()).describe(
      "List of additional options for exporting to workspace data.",
    ).nullish(),
    "disabledDataSources": z.array(z.string()).describe(
      "Disabled data sources. Disabling these data sources compromises the system.",
    ).nullish(),
    "iotHubs": z.array(z.string()).describe("IoT Hub resource IDs").nullish(),
    "userDefinedResources": UserDefinedResourcesPropertiesInput.describe(
      "Properties of the IoT Security solution's user defined resources.",
    ).nullish(),
    "recommendationsConfiguration": z.array(
      RecommendationConfigurationPropertiesInput,
    ).describe("List of the configuration status for each recommendation type.")
      .nullish(),
    "unmaskedIpLoggingStatus": z.string().describe(
      "Unmasked IP address logging status Known values: Disabled, Enabled.",
    ).nullish(),
    "additionalWorkspaces": z.array(AdditionalWorkspacesPropertiesInput)
      .describe("List of additional workspaces").nullish(),
  }).describe("Security Solution data").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/iotSecuritySolutions. Registered at `@swamp/azure/security/iot-security-solution`. */
export const model = {
  type: "@swamp/azure/security/iot-security-solution",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, properties, tags, location",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: iotAlertTypesList, iotRecommendationTypesList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Security/iotSecuritySolutions as last read from Azure",
      schema: IoTSecuritySolutionModel,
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
        "A iot-security-solution found by list, named from its ARM ID",
      schema: IoTSecuritySolutionModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the iot-security-solution, or converge it to the definition (PUT is idempotent).",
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
        "User this method to get details of a specific IoT Security solution based on solution name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-security-solution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Use this method to update existing IoT Security solution tags or user defined resources. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Use this method to delete yours IoT Security solution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List iot-security-solution resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filter the IoT Security solution with OData syntax. Supports filtering by iotHubs.",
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
    "iotAlertTypesList": {
      description: "List IoT alert types",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["iotAlertTypesList"],
          "iotAlertTypesList",
          args,
          false,
        ),
    },
    "iotRecommendationTypesList": {
      description: "List IoT recommendation types",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["iotRecommendationTypesList"],
          "iotRecommendationTypesList",
          args,
          false,
        ),
    },
  },
};
