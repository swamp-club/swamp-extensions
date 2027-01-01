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

// Auto-generated extension model for @swamp/azure/awsconnector/guard-duty-detector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/guardDutyDetectors.
 *
 * Get a GuardDutyDetector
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/guardDutyDetectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "guardDutyDetectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/guardDutyDetectors/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CFNKubernetesAuditLogsConfigurationInput = z.object({
  "enable": z.boolean().describe("Property enable").nullish(),
});

const CFNKubernetesConfigurationInput = z.object({
  "auditLogs": CFNKubernetesAuditLogsConfigurationInput.describe(
    "Property auditLogs",
  ).nullish(),
});

const CFNScanEc2InstanceWithFindingsConfigurationInput = z.object({
  "ebsVolumes": z.boolean().describe("Property ebsVolumes").nullish(),
});

const CFNMalwareProtectionConfigurationInput = z.object({
  "scanEc2InstanceWithFindings":
    CFNScanEc2InstanceWithFindingsConfigurationInput.describe(
      "Property scanEc2InstanceWithFindings",
    ).nullish(),
});

const CFNS3LogsConfigurationInput = z.object({
  "enable": z.boolean().describe("Property enable").nullish(),
});

const CFNDataSourceConfigurationsInput = z.object({
  "kubernetes": CFNKubernetesConfigurationInput.describe("Property kubernetes")
    .nullish(),
  "malwareProtection": CFNMalwareProtectionConfigurationInput.describe(
    "Property malwareProtection",
  ).nullish(),
  "s3Logs": CFNS3LogsConfigurationInput.describe("Property s3Logs").nullish(),
});

const CFNFeatureAdditionalConfigurationInput = z.object({
  "name": z.string().describe("Property name").nullish(),
  "status": z.string().describe("Property status").nullish(),
});

const CFNFeatureConfigurationInput = z.object({
  "additionalConfiguration": z.array(CFNFeatureAdditionalConfigurationInput)
    .describe("Property additionalConfiguration").nullish(),
  "name": z.string().describe("Property name").nullish(),
  "status": z.string().describe(
    "Property status Known values: DISABLED, ENABLED.",
  ).nullish(),
});

const TagItemInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsGuardDutyDetectorPropertiesInput = z.object({
  "dataSources": CFNDataSourceConfigurationsInput.describe(
    "Property dataSources",
  ).nullish(),
  "enable": z.boolean().describe("Property enable").nullish(),
  "features": z.array(CFNFeatureConfigurationInput).describe(
    "Property features",
  ).nullish(),
  "findingPublishingFrequency": z.string().describe(
    "Property findingPublishingFrequency",
  ).nullish(),
  "id": z.string().describe("Property id").nullish(),
  "tags": z.array(TagItemInput).describe("Property tags").nullish(),
});

const GuardDutyDetectorPropertiesInput = z.object({
  "awsProperties": AwsGuardDutyDetectorPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const CFNKubernetesAuditLogsConfigurationCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
});

const CFNKubernetesConfigurationCreate: z.ZodType = z.object({
  "auditLogs": CFNKubernetesAuditLogsConfigurationCreate.nullish(),
});

const CFNScanEc2InstanceWithFindingsConfigurationCreate: z.ZodType = z.object({
  "ebsVolumes": z.boolean().nullish(),
});

const CFNMalwareProtectionConfigurationCreate: z.ZodType = z.object({
  "scanEc2InstanceWithFindings":
    CFNScanEc2InstanceWithFindingsConfigurationCreate.nullish(),
});

const CFNS3LogsConfigurationCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
});

const CFNDataSourceConfigurationsCreate: z.ZodType = z.object({
  "kubernetes": CFNKubernetesConfigurationCreate.nullish(),
  "malwareProtection": CFNMalwareProtectionConfigurationCreate.nullish(),
  "s3Logs": CFNS3LogsConfigurationCreate.nullish(),
});

const CFNFeatureAdditionalConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "status": z.string().nullish(),
});

const CFNFeatureConfigurationCreate: z.ZodType = z.object({
  "additionalConfiguration": z.array(CFNFeatureAdditionalConfigurationCreate)
    .nullish(),
  "name": z.string().nullish(),
  "status": z.string().nullish(),
});

const TagItemCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsGuardDutyDetectorPropertiesCreate: z.ZodType = z.object({
  "dataSources": CFNDataSourceConfigurationsCreate.nullish(),
  "enable": z.boolean().nullish(),
  "features": z.array(CFNFeatureConfigurationCreate).nullish(),
  "findingPublishingFrequency": z.string().nullish(),
  "id": z.string().nullish(),
  "tags": z.array(TagItemCreate).nullish(),
});

const GuardDutyDetectorPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsGuardDutyDetectorPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const CFNKubernetesAuditLogsConfiguration = z.looseObject({
  "enable": z.boolean().describe("Property enable").nullish(),
});

const CFNKubernetesConfiguration = z.looseObject({
  "auditLogs": CFNKubernetesAuditLogsConfiguration.describe(
    "Property auditLogs",
  ).nullish(),
});

const CFNScanEc2InstanceWithFindingsConfiguration = z.looseObject({
  "ebsVolumes": z.boolean().describe("Property ebsVolumes").nullish(),
});

const CFNMalwareProtectionConfiguration = z.looseObject({
  "scanEc2InstanceWithFindings": CFNScanEc2InstanceWithFindingsConfiguration
    .describe("Property scanEc2InstanceWithFindings").nullish(),
});

const CFNS3LogsConfiguration = z.looseObject({
  "enable": z.boolean().describe("Property enable").nullish(),
});

const CFNDataSourceConfigurations = z.looseObject({
  "kubernetes": CFNKubernetesConfiguration.describe("Property kubernetes")
    .nullish(),
  "malwareProtection": CFNMalwareProtectionConfiguration.describe(
    "Property malwareProtection",
  ).nullish(),
  "s3Logs": CFNS3LogsConfiguration.describe("Property s3Logs").nullish(),
});

const CFNFeatureAdditionalConfiguration = z.looseObject({
  "name": z.string().describe("Property name").nullish(),
  "status": z.string().describe("Property status").nullish(),
});

const CFNFeatureConfiguration = z.looseObject({
  "additionalConfiguration": z.array(CFNFeatureAdditionalConfiguration)
    .describe("Property additionalConfiguration").nullish(),
  "name": z.string().describe("Property name").nullish(),
  "status": z.string().describe("Property status").nullish(),
});

const TagItem = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsGuardDutyDetectorProperties = z.looseObject({
  "dataSources": CFNDataSourceConfigurations.describe("Property dataSources")
    .nullish(),
  "enable": z.boolean().describe("Property enable").nullish(),
  "features": z.array(CFNFeatureConfiguration).describe("Property features")
    .nullish(),
  "findingPublishingFrequency": z.string().describe(
    "Property findingPublishingFrequency",
  ).nullish(),
  "id": z.string().describe("Property id").nullish(),
  "tags": z.array(TagItem).describe("Property tags").nullish(),
});

const GuardDutyDetectorProperties = z.looseObject({
  "awsProperties": AwsGuardDutyDetectorProperties.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const GuardDutyDetector = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": GuardDutyDetectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GuardDutyDetectorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the guard-duty-detector (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GuardDutyDetectorPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/guardDutyDetectors. Registered at `@swamp/azure/awsconnector/guard-duty-detector`. */
export const model = {
  type: "@swamp/azure/awsconnector/guard-duty-detector",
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
        "Microsoft.AwsConnector/guardDutyDetectors as last read from Azure",
      schema: GuardDutyDetector,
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
      description: "A guard-duty-detector found by list, named from its ARM ID",
      schema: GuardDutyDetector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the guard-duty-detector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a GuardDutyDetector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the guard-duty-detector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a GuardDutyDetector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a GuardDutyDetector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List guard-duty-detector resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
