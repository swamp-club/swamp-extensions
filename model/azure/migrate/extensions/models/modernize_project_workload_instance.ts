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

// Auto-generated extension model for @swamp/azure/migrate/modernize-project-workload-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/modernizeProjects/workloadInstances.
 *
 * Gets the details of the workload instance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "migrateComplete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}/completeMigration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "stopReplicate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}/disableReplication",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "modernizeProjects/workloadInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/workloadInstances/{workloadInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "modernizeProjectName": "modernizeProjectName",
      "workloadInstanceName": "name",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const WorkloadInstanceModelCustomPropertiesInput = z.looseObject({
  "instanceType": z.string().describe(
    "Gets or sets the instance type. Known values: IISWorkload, ApacheTomcatWorkload.",
  ),
  "webAppArmId": z.string().describe("Gets or sets the Web application ARM id.")
    .nullish(),
  "webAppSiteName": z.string().describe(
    "Gets or sets the Web application site name.",
  ).nullish(),
});

const WorkloadInstanceModelPropertiesInput = z.object({
  "name": z.string().describe("Gets or sets the workload instance name.")
    .nullish(),
  "migrateAgentId": z.string().describe(
    "Gets or sets the migrate agent id associated with the workload instance.",
  ).nullish(),
  "displayName": z.string().describe("Gets or sets the display name.")
    .nullish(),
  "sourcePlatform": z.string().describe("Gets or sets the source platform.")
    .nullish(),
  "sourceName": z.string().describe("Gets or sets the source name.").nullish(),
  "masterSiteName": z.string().describe("Gets or Sets the master site name.")
    .nullish(),
  "customProperties": WorkloadInstanceModelCustomPropertiesInput.describe(
    "Workload instance model custom properties.",
  ).nullish(),
});

const AzureFileShareHydrationProfileCreate: z.ZodType = z.object({
  "azureFileShareName": z.string().nullish(),
  "azureFileShareSubscriptionId": z.string().nullish(),
  "azureFileShareResourceGroup": z.string().nullish(),
  "azureFileShareStorageAccount": z.string().nullish(),
  "azureFileShareDirPath": z.string().nullish(),
});

const TargetStorageProfileCreate: z.ZodType = z.object({
  "storageAccessType": z.string().nullish(),
  "storageProjectionType": z.string().nullish(),
  "hydrationStorageProviderType": z.string().nullish(),
  "persistentVolumeId": z.string().nullish(),
  "targetName": z.string().nullish(),
  "targetSize": z.string().nullish(),
  "azureFileShareProfile": AzureFileShareHydrationProfileCreate.nullish(),
});

const WebApplicationDirectoryCreate: z.ZodType = z.object({
  "isEditable": z.boolean().nullish(),
  "sourcePaths": z.array(z.string()).nullish(),
  "sourceSize": z.string().nullish(),
  "storageProfile": TargetStorageProfileCreate.nullish(),
});

const SecretStorePropertiesCreate: z.ZodType = z.object({
  "secretStoreId": z.string().nullish(),
});

const SecretStoreDetailsCreate: z.ZodType = z.object({
  "secretStore": z.string().nullish(),
  "secretStoreProperties": SecretStorePropertiesCreate.nullish(),
});

const WebApplicationConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "filePath": z.string().nullish(),
  "localFilePath": z.string().nullish(),
  "targetFilePath": z.string().nullish(),
  "section": z.string().nullish(),
  "type": z.string().nullish(),
  "isDeploymentTimeEditable": z.boolean().nullish(),
  "value": z.string().nullish(),
  "identifier": z.string().nullish(),
  "secretStoreDetails": SecretStoreDetailsCreate.nullish(),
});

const DirectoryPathCreate: z.ZodType = z.object({
  "virtual": z.string().nullish(),
  "physical": z.string().nullish(),
});

const PortMappingCreate: z.ZodType = z.object({
  "internalPort": z.number().int().nullish(),
  "externalPort": z.number().int().nullish(),
});

const CertCreate: z.ZodType = z.object({
  "certNeeded": z.boolean().nullish(),
  "certProvided": z.boolean().nullish(),
  "certData": z.string().nullish(),
  "secretStore": z.string().nullish(),
});

const BindingCreate: z.ZodType = z.object({
  "port": z.string().nullish(),
  "portMapping": PortMappingCreate.nullish(),
  "cert": CertCreate.nullish(),
  "hostName": z.string().nullish(),
  "protocol": z.string().nullish(),
  "ipAddress": z.string().nullish(),
});

const WebApplicationFrameworkCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const ResourceRequirementsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ApacheTomcatWebApplicationCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "applicationName": z.string().nullish(),
  "applicationScratchPath": z.string().nullish(),
  "webServerId": z.string().nullish(),
  "webServerName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "directories": z.array(WebApplicationDirectoryCreate).nullish(),
  "configurations": z.array(WebApplicationConfigurationCreate).nullish(),
  "path": DirectoryPathCreate.nullish(),
  "bindings": z.array(BindingCreate).nullish(),
  "primaryFramework": WebApplicationFrameworkCreate.nullish(),
  "discoveredFrameworks": z.array(WebApplicationFrameworkCreate).nullish(),
  "requests": ResourceRequirementsCreate.nullish(),
  "limits": ResourceRequirementsCreate.nullish(),
});

const ApacheTomcatWorkloadInstanceModelCustomPropertiesCreate: z.ZodType = z
  .looseObject({
    "instanceType": z.literal(
      "ApacheTomcatWorkloadInstanceModelCustomProperties",
    ),
    "webAppArmId": z.string().nullish(),
    "webAppSiteName": z.string().nullish(),
    "apacheTomcatWebApplication": ApacheTomcatWebApplicationCreate.nullish(),
  });

const IISApplicationDetailsCreate: z.ZodType = z.object({
  "applicationPoolName": z.string().nullish(),
  "managedPipelineMode": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "enable32BitApiOnWin64": z.boolean().nullish(),
  "path": DirectoryPathCreate.nullish(),
  "directories": z.array(DirectoryPathCreate).nullish(),
});

const IISVirtualApplicationDetailsCreate: z.ZodType = z.object({
  "path": DirectoryPathCreate.nullish(),
  "directories": z.array(DirectoryPathCreate).nullish(),
});

const OperatingSystemDetailsCreate: z.ZodType = z.object({
  "os": z.string().nullish(),
  "osName": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osArchitecture": z.string().nullish(),
});

const IISWebServerCreate: z.ZodType = z.object({
  "serverId": z.string().nullish(),
  "serverName": z.string().nullish(),
  "rootConfigurationLocation": z.string().nullish(),
  "version": z.string().nullish(),
  "machines": z.array(z.string()).nullish(),
  "webApplications": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "serverFqdn": z.string().nullish(),
  "ipAddresses": z.array(z.string()).nullish(),
  "runAsAccountId": z.string().nullish(),
  "operatingSystemDetails": OperatingSystemDetailsCreate.nullish(),
});

const IISWebApplicationCreate: z.ZodType = z.object({
  "applications": z.array(IISApplicationDetailsCreate).nullish(),
  "virtualApplications": z.array(IISVirtualApplicationDetailsCreate).nullish(),
  "iisWebServer": IISWebServerCreate.nullish(),
  "applicationId": z.string().nullish(),
  "applicationName": z.string().nullish(),
  "applicationScratchPath": z.string().nullish(),
  "webServerId": z.string().nullish(),
  "webServerName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "directories": z.array(WebApplicationDirectoryCreate).nullish(),
  "configurations": z.array(WebApplicationConfigurationCreate).nullish(),
  "path": DirectoryPathCreate.nullish(),
  "bindings": z.array(BindingCreate).nullish(),
  "primaryFramework": WebApplicationFrameworkCreate.nullish(),
  "discoveredFrameworks": z.array(WebApplicationFrameworkCreate).nullish(),
  "requests": ResourceRequirementsCreate.nullish(),
  "limits": ResourceRequirementsCreate.nullish(),
});

const IISWorkloadInstanceModelCustomPropertiesCreate: z.ZodType = z.looseObject(
  {
    "instanceType": z.literal("IISWorkloadInstanceModelCustomProperties"),
    "webAppArmId": z.string().nullish(),
    "webAppSiteName": z.string().nullish(),
    "iisWebApplication": IISWebApplicationCreate.nullish(),
    "containerName": z.string().nullish(),
    "fileshareName": z.string().nullish(),
  },
);

const WorkloadInstanceModelCustomPropertiesCreate: z.ZodType = z.union([
  ApacheTomcatWorkloadInstanceModelCustomPropertiesCreate,
  IISWorkloadInstanceModelCustomPropertiesCreate,
  z.object({
    "instanceType": z.string().nullish(),
    "webAppArmId": z.string().nullish(),
    "webAppSiteName": z.string().nullish(),
  }),
]);

const WorkloadInstanceModelPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "migrateAgentId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "sourcePlatform": z.string().nullish(),
  "sourceName": z.string().nullish(),
  "masterSiteName": z.string().nullish(),
  "customProperties": WorkloadInstanceModelCustomPropertiesCreate.nullish(),
});

const InnerHealthErrorModel = z.looseObject({
  "id": z.string().describe("Gets the ID.").nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to\r\nuniquely identify the count of items affected by a specific category and severity\r\nas well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "id": z.string().describe("Gets the ID.").nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const WorkloadInstanceModelCustomProperties = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type.")
    .nullish(),
  "webAppArmId": z.string().describe("Gets or sets the Web application ARM id.")
    .nullish(),
  "webAppSiteName": z.string().describe(
    "Gets or sets the Web application site name.",
  ).nullish(),
});

const WorkloadInstanceModelProperties = z.looseObject({
  "name": z.string().describe("Gets or sets the workload instance name.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the workload instance.",
  ).nullish(),
  "migrateAgentId": z.string().describe(
    "Gets or sets the migrate agent id associated with the workload instance.",
  ).nullish(),
  "displayName": z.string().describe("Gets or sets the display name.")
    .nullish(),
  "sourcePlatform": z.string().describe("Gets or sets the source platform.")
    .nullish(),
  "sourceName": z.string().describe("Gets or sets the source name.").nullish(),
  "replicationHealth": z.string().describe(
    "Gets or sets the replication health of the workload instance.",
  ).nullish(),
  "replicationStatus": z.string().describe(
    "Gets or sets the replication state of the workload instance.",
  ).nullish(),
  "replicationStatusDescription": z.string().describe(
    "Gets or sets the workload replication state description.",
  ).nullish(),
  "lastSuccessfulReplicationCycleTime": z.string().describe(
    "Gets or sets the Last successful replication cycle time.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the list of health errors.",
  ).nullish(),
  "currentJob": z.looseObject({
    "scenarioName": z.string().describe("Gets or sets workload scenario name.")
      .nullish(),
    "id": z.string().describe("Gets or sets workflow Id.").nullish(),
    "name": z.string().describe("Gets or sets workflow name.").nullish(),
    "displayName": z.string().describe(
      "Gets or sets the workflow friendly display name.",
    ).nullish(),
    "state": z.string().describe("Gets or sets workflow state.").nullish(),
    "startTime": z.string().describe("Gets or sets start time of the workflow.")
      .nullish(),
    "endTime": z.string().describe("Gets or sets end time of the workflow.")
      .nullish(),
  }).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "Gets or sets the allowed scenarios on the workload instance.",
  ).nullish(),
  "masterSiteName": z.string().describe("Gets or Sets the master site name.")
    .nullish(),
  "customProperties": WorkloadInstanceModelCustomProperties.describe(
    "Workload instance model custom properties.",
  ).nullish(),
});

const WorkloadInstanceModel = z.looseObject({
  "properties": WorkloadInstanceModelProperties.describe(
    "Workload instance model properties.",
  ).nullish(),
  "id": z.string().describe("Gets or sets the Id of the resource.").nullish(),
  "name": z.string().describe("Gets or sets the name of the resource.")
    .nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "systemData": z.looseObject({
    "createdBy": z.string().describe(
      "Gets or sets identity that created the resource.",
    ).nullish(),
    "createdByType": z.string().describe(
      "Gets or sets the type of identity that created the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "createdAt": z.string().describe(
      "Gets or sets the timestamp of resource creation (UTC).",
    ).nullish(),
    "lastModifiedBy": z.string().describe(
      "Gets or sets the identity that last modified the resource.",
    ).nullish(),
    "lastModifiedByType": z.string().describe(
      "Gets or sets the type of identity that last modified the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "lastModifiedAt": z.string().describe(
      "Gets or sets the timestamp of resource last modification (UTC).",
    ).nullish(),
  }).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkloadInstanceModelPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "modernizeProjectName": z.string().describe(
    "Path parameter modernizeProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the modernize-project-workload-instance (path parameter workloadInstanceName).",
  ).optional(),
  "properties": WorkloadInstanceModelPropertiesInput.describe(
    "Workload instance model properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/modernizeProjects/workloadInstances. Registered at `@swamp/azure/migrate/modernize-project-workload-instance`. */
export const model = {
  type: "@swamp/azure/migrate/modernize-project-workload-instance",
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
        "Microsoft.Migrate/modernizeProjects/workloadInstances as last read from Azure",
      schema: WorkloadInstanceModel,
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
        "A modernize-project-workload-instance found by list, named from its ARM ID",
      schema: WorkloadInstanceModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the modernize-project-workload-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the workload instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the modernize-project-workload-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the workload instance in the given modernizeProject.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List modernize-project-workload-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "migrateComplete": {
      description: "Performs the complete migrate on the workload instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateComplete"],
          "migrateComplete",
          args,
          true,
        ),
    },
    "stopReplicate": {
      description: "Performs the disable replicate on the workload instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopReplicate"],
          "stopReplicate",
          args,
          true,
        ),
    },
  },
};
