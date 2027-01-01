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

// Auto-generated extension model for @swamp/azure/offazure/vmware-site-machine-software-inventory
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/vmwareSites/machines/softwareInventories.
 *
 * An software inventory resource belonging to a machine resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}/softwareInventories/{default}",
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
  "list:listByMachineResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}/softwareinventories",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "vmwareSites/machines/softwareInventories",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}/softwareInventories/{default}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "machineName": "machineName",
      "default": "name",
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

const Application = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the Application.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the Application.")
    .nullish(),
  "provider": z.string().describe("Gets or sets Provider of the Application.")
    .nullish(),
});

const WebApplicationAppsAndRolesModel = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the WebApplication.")
    .nullish(),
  "status": z.string().describe("Gets or sets Status of the WebApplication.")
    .nullish(),
  "platform": z.string().describe(
    "Gets or sets Platform of the WebApplication.",
  ).nullish(),
  "groupName": z.string().describe(
    "Gets or sets GroupName of the WebApplication.",
  ).nullish(),
  "webServer": z.string().describe(
    "Gets or sets WebServer of the WebApplication.",
  ).nullish(),
  "applicationPool": z.string().describe(
    "Gets or sets ApplicationPool of the WebApplication.",
  ).nullish(),
});

const Feature = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the Feature.").nullish(),
  "featureType": z.string().describe("Gets or sets FeatureType of the Feature.")
    .nullish(),
  "parent": z.string().describe("Gets or sets Parent of the Feature.")
    .nullish(),
  "status": z.string().describe("Gets or sets Status of the Feature.")
    .nullish(),
});

const SqlServerApplication = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the SQLServer.").nullish(),
  "edition": z.string().describe("Gets or sets Edition of the SQLServer.")
    .nullish(),
  "servicePack": z.string().describe(
    "Gets or sets ServicePack of the SQLServer.",
  ).nullish(),
  "version": z.string().describe("Gets or sets Version of the SQLServer.")
    .nullish(),
  "clustered": z.string().describe("Gets or sets Clustered of the SQLServer.")
    .nullish(),
  "clusterName": z.string().describe(
    "Gets or sets ClusterName of the SQLServer.",
  ).nullish(),
  "dnsHostName": z.string().describe(
    "Gets or sets the DNS host name of SQLServer.",
  ).nullish(),
  "port": z.string().describe("Gets or sets the port of the SQLServer.")
    .nullish(),
  "commaSeparatedIps": z.string().describe(
    "Gets or sets the comma separated IPs of the SQLServer.",
  ).nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "isNamedPipeEnabled": z.boolean().describe(
    "Gets or sets the value which reflects if Named Pipe is enabled or not.",
  ).nullish(),
  "isTcpIpEnabled": z.boolean().describe(
    "Gets or sets the value which reflects if Named Pipe is enabled or not.",
  ).nullish(),
  "namedPipeName": z.string().describe("Gets the status.").nullish(),
});

const SharePointServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the SharePointServer.",
  ).nullish(),
  "isEnterprise": z.boolean().describe(
    "Gets or sets a value indicating whether the SharePointServer is Enterprise.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the SharePointServer.")
    .nullish(),
  "version": z.string().describe(
    "Gets or sets Version of the SharePointServer.",
  ).nullish(),
});

const SystemCenter = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the SystemCenter.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the SystemCenter.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the SystemCenter.")
    .nullish(),
});

const BizTalkServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the BizTalkServer.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the BizTalkServer.")
    .nullish(),
});

const ExchangeServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the ExchangeServer.",
  ).nullish(),
  "edition": z.string().describe("Gets or sets Edition of the ExchangeServer.")
    .nullish(),
  "roles": z.string().describe("Gets or sets Roles of the ExchangeServer.")
    .nullish(),
  "servicePack": z.string().describe(
    "Gets or sets ServicePack of the ExchangeServer.",
  ).nullish(),
  "version": z.string().describe("Gets or sets Version of the ExchangeServer.")
    .nullish(),
});

const OtherDatabase = z.looseObject({
  "databaseType": z.string().describe(
    "Gets or sets DatabaseType of the OtherDatabase.",
  ).nullish(),
  "instance": z.string().describe("Gets or sets Instance of the OtherDatabase.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the OtherDatabase.")
    .nullish(),
});

const AppsAndRoles = z.looseObject({
  "applications": z.array(Application).describe(
    "Gets or sets Applications of the AppsAndRoles.",
  ).nullish(),
  "webApplications": z.array(WebApplicationAppsAndRolesModel).describe(
    "Gets or sets WebApplications of the AppsAndRoles.",
  ).nullish(),
  "features": z.array(Feature).describe(
    "Gets or sets Features of the AppsAndRoles.",
  ).nullish(),
  "sqlServers": z.array(SqlServerApplication).describe(
    "Gets or sets SQLServers of the AppsAndRoles.",
  ).nullish(),
  "sharePointServers": z.array(SharePointServer).describe(
    "Gets or sets SharePointServers of the AppsAndRoles.",
  ).nullish(),
  "systemCenters": z.array(SystemCenter).describe(
    "Gets or sets SystemCenters of the AppsAndRoles.",
  ).nullish(),
  "bizTalkServers": z.array(BizTalkServer).describe(
    "Gets or sets BizTalkServers of the AppsAndRoles.",
  ).nullish(),
  "exchangeServers": z.array(ExchangeServer).describe(
    "Gets or sets ExchangeServers of the AppsAndRoles.",
  ).nullish(),
  "otherDatabases": z.array(OtherDatabase).describe(
    "Gets or sets OtherDatabaseServers of the AppsAndRoles.",
  ).nullish(),
});

const MachineSoftwareInventoryProperties = z.looseObject({
  "appsAndRoles": AppsAndRoles.describe("Apps And Roles of the machine entity.")
    .nullish(),
  "provisioningState": z.string().describe("provisioning state enum").nullish(),
});

const VmwareMachineSoftwareInventory = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Default value.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MachineSoftwareInventoryProperties.describe(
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
  "machineName": z.string().describe("Path parameter machineName.").optional(),
  "name": z.string().describe(
    "Name of the vmware-site-machine-software-inventory (path parameter default).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OffAzure/vmwareSites/machines/softwareInventories. Registered at `@swamp/azure/offazure/vmware-site-machine-software-inventory`. */
export const model = {
  type: "@swamp/azure/offazure/vmware-site-machine-software-inventory",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, machineName, name",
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
        "Microsoft.OffAzure/vmwareSites/machines/softwareInventories as last read from Azure",
      schema: VmwareMachineSoftwareInventory,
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
        "A vmware-site-machine-software-inventory found by list, named from its ARM ID",
      schema: VmwareMachineSoftwareInventory,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Method to get a machines software inventory like applications and roles.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vmware-site-machine-software-inventory is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List vmware-site-machine-software-inventory resources; each is stored as an item named from its ARM ID. Operations: listByMachineResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMachineResource"]).default(
          "listByMachineResource",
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
  },
};
