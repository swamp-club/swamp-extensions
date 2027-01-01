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

// Auto-generated extension model for @swamp/azure/offazure/master-site-web-app-site-tomcat-web-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites/webAppSites/tomcatWebServers.
 *
 * Web server REST Resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/tomcatWebServers/{webServerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/tomcatWebServers",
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
    "resourceType": "masterSites/webAppSites/tomcatWebServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/tomcatWebServers/{webServerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "webAppSiteName": "webAppSiteName",
      "webServerName": "name",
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

const FrontEndBinding = z.looseObject({
  "protocol": z.string().describe("Gets or sets the Binding protocol.")
    .nullish(),
  "hostName": z.string().describe("Gets or sets the Host name.").nullish(),
  "port": z.string().describe("Gets or sets the Port number.").nullish(),
  "ipAddress": z.string().describe("Gets or sets the IP Address.").nullish(),
});

const ConnectorUnit = z.looseObject({
  "bindings": z.array(FrontEndBinding).describe(
    "Gets or sets the bindings for the connector.",
  ).nullish(),
});

const TomcatHostUnit = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the host.").nullish(),
  "appBasePath": z.string().describe(
    "Gets or sets the app base path for the host.",
  ).nullish(),
  "appBase": z.string().describe(
    "Gets or sets the app base value configured for the host.",
  ).nullish(),
});

const TomcatEngineUnit = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the engine.").nullish(),
  "hosts": z.array(TomcatHostUnit).describe(
    "Gets or sets the hosts defined for the engine.",
  ).nullish(),
});

const TomcatServiceUnit = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the service.")
    .nullish(),
  "connectors": z.array(ConnectorUnit).describe(
    "Gets or sets the connectors defined for the service component.",
  ).nullish(),
  "engine": TomcatEngineUnit.describe(
    "Gets or sets the engine defined for the service component.",
  ).nullish(),
});

const OperatingSystem = z.looseObject({
  "osType": z.string().describe(
    "Gets or sets the type of the operating system.",
  ).nullish(),
  "osName": z.string().describe(
    "Gets or sets the Name of the operating system.",
  ).nullish(),
  "osVersion": z.string().describe(
    "Gets or sets the Version of the operating system.",
  ).nullish(),
  "osArchitecture": z.string().describe(
    "Gets or sets the Architecture of the operating system.",
  ).nullish(),
  "osDistro": z.string().describe(
    "Gets or sets the Distro of the operating system.",
  ).nullish(),
  "osMajorVersion": z.string().describe(
    "Gets or sets the Major Version of the operating system.",
  ).nullish(),
  "osVariant": z.string().describe(
    "Gets or sets the Variant of the operating system.",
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

const TomcatWebServerProperties = z.looseObject({
  "services": z.array(TomcatServiceUnit).describe(
    "Gets or sets the services defined in the server.",
  ).nullish(),
  "catalinaHome": z.string().describe("Catalina Home").nullish(),
  "jvmVersion": z.string().describe("Version  of the JVM").nullish(),
  "sessionPersistenceMechanism": z.string().describe(
    "session persistence mechanism",
  ).nullish(),
  "isClusteringPresent": z.boolean().describe(
    "Gets a value indicating whether application is deleted.",
  ).nullish(),
  "isMemoryRealmPresent": z.boolean().describe(
    "Gets a value indicating whether application is deleted.",
  ).nullish(),
  "isSessionTrackingPresent": z.boolean().describe(
    "is session tracking present",
  ).nullish(),
  "isAccessLogValvePresent": z.boolean().describe("is access log valve present")
    .nullish(),
  "maxMemoryUsageInMb": z.string().describe("max memory usage in mb").nullish(),
  "configurationLocation": z.string().describe(
    "Gets the configuration location.",
  ).nullish(),
  "version": z.string().describe("Gets the configuration location.").nullish(),
  "machineIds": z.array(z.string()).describe("Gets the list of machines.")
    .nullish(),
  "webApplications": z.array(z.string()).describe(
    "Gets the list of web applications.",
  ).nullish(),
  "displayName": z.string().describe("Gets the display name.").nullish(),
  "serverFqdn": z.string().describe("Gets the server FQDN.").nullish(),
  "runAsAccountId": z.string().describe("Gets the run as account id.")
    .nullish(),
  "operatingSystemDetails": OperatingSystem.describe(
    "Gets or sets the Operating System Details installed on the machine.",
  ).nullish(),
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

const TomcatWebServers = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Web server name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TomcatWebServerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
    "Name of the master-site-web-app-site-tomcat-web-server (path parameter webServerName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites/webAppSites/tomcatWebServers. Registered at `@swamp/azure/offazure/master-site-web-app-site-tomcat-web-server`. */
export const model = {
  type: "@swamp/azure/offazure/master-site-web-app-site-tomcat-web-server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, webAppSiteName, name",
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
        "Microsoft.OffAzure/masterSites/webAppSites/tomcatWebServers as last read from Azure",
      schema: TomcatWebServers,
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
        "A master-site-web-app-site-tomcat-web-server found by list, named from its ARM ID",
      schema: TomcatWebServers,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Method to get an Tomcat web server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site-web-app-site-tomcat-web-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List master-site-web-app-site-tomcat-web-server resources; each is stored as an item named from its ARM ID. Operations: listByWebAppSite.",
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
