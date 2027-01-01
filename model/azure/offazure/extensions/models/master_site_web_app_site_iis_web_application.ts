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

// Auto-generated extension model for @swamp/azure/offazure/master-site-web-app-site-iis-web-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites/webAppSites/iisWebApplications.
 *
 * Web application REST Resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/iisWebApplications/{webApplicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/iisWebApplications/{webApplicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "list:listByWebAppSite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/iisWebApplications",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "totalRecordCount",
        "wire": "totalRecordCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "masterSites/webAppSites/iisWebApplications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/iisWebApplications/{webApplicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "webAppSiteName": "webAppSiteName",
      "webApplicationName": "name",
    },
    "knownApiVersions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IisWebApplicationsUpdatePropertiesInput = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets tags on the resource.",
  ).nullish(),
});

const IisWebApplicationsUpdatePropertiesUpdate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const DirectoryPath = z.looseObject({
  "virtual": z.string().describe(
    "Gets or sets the virtual path for the directory.",
  ).nullish(),
  "physical": z.string().describe(
    "Gets or sets the physical path of the directory on the web server.",
  ).nullish(),
});

const IisApplicationUnit = z.looseObject({
  "applicationPoolName": z.string().describe(
    "Gets or sets the path of the directory.",
  ).nullish(),
  "managedPipelineMode": z.string().describe(
    "Gets or sets the managed pipeline mode.",
  ).nullish(),
  "runtimeVersion": z.string().describe("Gets or sets the runtime version.")
    .nullish(),
  "enable32BitApiOnWin64": z.boolean().describe(
    "Gets or sets a value indicating whether 32 bit applications are allowed to run\non 64 bit.",
  ).nullish(),
  "path": DirectoryPath.describe("Gets or sets the path of the directory.")
    .nullish(),
  "directories": z.array(DirectoryPath).describe(
    "Gets or sets the list of directories.",
  ).nullish(),
});

const IisVirtualApplicationUnit = z.looseObject({
  "isVirtualDirectory": z.boolean().describe(
    "Gets a value indicating whether the application corresponds to a directory.",
  ).nullish(),
  "path": DirectoryPath.describe("Gets or sets the path of the directory.")
    .nullish(),
  "directories": z.array(DirectoryPath).describe(
    "Gets or sets the list of directories.",
  ).nullish(),
});

const FrontEndBinding = z.looseObject({
  "protocol": z.string().describe("Gets or sets the Binding protocol.")
    .nullish(),
  "hostName": z.string().describe("Gets or sets the Host name.").nullish(),
  "port": z.string().describe("Gets or sets the Port number.").nullish(),
  "ipAddress": z.string().describe("Gets or sets the IP Address.").nullish(),
});

const WebApplicationFramework = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the framework.").nullish(),
  "version": z.string().describe("Gets or sets Version of the framework.")
    .nullish(),
});

const WebApplicationConfigurationUnit = z.looseObject({
  "name": z.string().describe("Gets or sets the configuration name.").nullish(),
  "filePath": z.string().describe("Gets or sets the configuration file path.")
    .nullish(),
  "localFilePath": z.string().describe(
    "Gets or sets the configuration local file path.",
  ).nullish(),
  "targetFilePath": z.string().describe(
    "Gets or sets the configuration target file path.",
  ).nullish(),
  "section": z.string().describe(
    "Gets or sets the configuration section in the file.",
  ).nullish(),
  "type": z.string().describe("Gets or sets the configuration type.").nullish(),
  "isDeploymentTimeEditable": z.boolean().describe(
    "Gets or sets a value indicating whether the configuration is edited or not by\nthe user.",
  ).nullish(),
  "identifier": z.string().describe(
    "Gets or sets the identifier for the configuration.",
  ).nullish(),
});

const WebApplicationDirectoryUnit = z.looseObject({
  "id": z.string().describe(
    "Gets or sets the unique id corresponding to the application directory.",
  ).nullish(),
  "isEditable": z.boolean().describe(
    "Gets or sets a value indicating whether the directory object is editable.\n\nTrue when the directory is added as an optional directory, false when\ndiscovery is done\nmanually.",
  ).nullish(),
  "sourcePaths": z.array(z.string()).describe(
    "Gets or sets the paths of the directory on the source machine.",
  ).nullish(),
  "localScratchPath": z.string().describe(
    "Gets or sets the local scratch path at which the directories has been copied.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Gets or sets the mount path of the application directory.",
  ).nullish(),
  "sourceSize": z.string().describe(
    "Gets or sets the size of the directory on the source machine.",
  ).nullish(),
});

const HealthErrorDetails = z.looseObject({
  "message": z.string().describe("Gets the error message.").nullish(),
  "messageParameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets the message parameters.",
  ).nullish(),
  "applianceName": z.string().describe("Gets the appliance name.").nullish(),
  "id": z.number().int().describe("Gets the error ID.").nullish(),
  "code": z.string().describe("Gets the error name.").nullish(),
  "possibleCauses": z.string().describe("Gets the possible causes of error.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Gets the recommended action to resolve error.",
  ).nullish(),
  "severity": z.string().describe("Gets the error severity.").nullish(),
  "summaryMessage": z.string().describe("Gets the error summary message.")
    .nullish(),
  "source": z.string().describe("Gets the error source.").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "runAsAccountId": z.string().describe(
    "Gets run as account id used while performing discovery             of entity.",
  ).nullish(),
  "discoveryScope": z.string().describe(
    "Gets discovery scope for which             error is encountered.",
  ).nullish(),
});

const IisWebApplicationProperties = z.looseObject({
  "applications": z.array(IisApplicationUnit).describe(
    "Gets the list of application units for the web site.",
  ).nullish(),
  "virtualApplications": z.array(IisVirtualApplicationUnit).describe(
    "Gets the list of application units for the web site.",
  ).nullish(),
  "webServerId": z.string().describe("Gets the web server id.").nullish(),
  "webServerName": z.string().describe("Gets the web server name.").nullish(),
  "machineArmIds": z.array(z.string()).describe(
    "Gets the list of machine ARM Ids on which the SQL server is deployed.",
  ).nullish(),
  "virtualPath": z.string().describe(
    "Gets the virtual path of the application.",
  ).nullish(),
  "physicalPath": z.string().describe(
    "Gets the physical path of the application.",
  ).nullish(),
  "bindings": z.array(FrontEndBinding).describe(
    "Gets the front end bindings for the application.",
  ).nullish(),
  "frameworks": z.array(WebApplicationFramework).describe(
    "Gets the Error details.",
  ).nullish(),
  "configurations": z.array(WebApplicationConfigurationUnit).describe(
    "Gets the configuration.",
  ).nullish(),
  "directories": z.array(WebApplicationDirectoryUnit).describe(
    "Gets the directories.",
  ).nullish(),
  "displayName": z.string().describe("Gets the display name.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets tags on the resource.",
  ).nullish(),
  "staticFolders": z.array(z.string()).describe("Static folders.").nullish(),
  "machineDisplayName": z.string().describe("Machine display name").nullish(),
  "isDeleted": z.boolean().describe(
    "Gets a value indicating whether application is deleted.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Gets the timestamp marking creation of the entity.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets the timestamp marking last update operation.",
  ).nullish(),
  "serverType": z.string().describe("Gets the server type.").nullish(),
  "errors": z.array(HealthErrorDetails).describe("Gets the Error details.")
    .nullish(),
  "applianceNames": z.array(z.string()).describe("Gets the appliance names.")
    .nullish(),
  "hasErrors": z.boolean().describe(
    "Gets a value indicating whether the WebApp has errors or not.",
  ).nullish(),
  "provisioningState": z.string().describe("provisioning state enum").nullish(),
});

const IisWebApplications = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Web application name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IisWebApplicationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": IisWebApplicationsUpdatePropertiesUpdate.nullish(),
});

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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "webAppSiteName": z.string().describe("Path parameter webAppSiteName.")
    .optional(),
  "name": z.string().describe(
    "Name of the master-site-web-app-site-iis-web-application (path parameter webApplicationName).",
  ).optional(),
  "properties": IisWebApplicationsUpdatePropertiesInput.describe(
    "The updatable properties of the IisWebApplications.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites/webAppSites/iisWebApplications. Registered at `@swamp/azure/offazure/master-site-web-app-site-iis-web-application`. */
export const model = {
  type: "@swamp/azure/offazure/master-site-web-app-site-iis-web-application",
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
        "Microsoft.OffAzure/masterSites/webAppSites/iisWebApplications as last read from Azure",
      schema: IisWebApplications,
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
        "A master-site-web-app-site-iis-web-application found by list, named from its ARM ID",
      schema: IisWebApplications,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Method to get an IIS web application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site-web-app-site-iis-web-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Method to update tags on IIS web application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List master-site-web-app-site-iis-web-application resources; each is stored as an item named from its ARM ID. Operations: listByWebAppSite.",
      arguments: z.object({
        listOperation: z.enum(["listByWebAppSite"]).default("listByWebAppSite")
          .describe("Which list operation to call"),
        "filter": z.string().describe("filter query").optional(),
        "top": z.string().describe("page size  query").optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe(
          "Total count of machines in the given site.",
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
  },
};
