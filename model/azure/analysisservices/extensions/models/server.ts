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

// Auto-generated extension model for @swamp/azure/analysisservices/server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AnalysisServices/servers.
 *
 * Gets details about the specified Analysis Services server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AnalysisServices/servers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "dissociateGateway": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}/dissociateGateway",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
    ],
  },
  "listGatewayStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}/listGatewayStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "listSkusForExisting": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}/suspend",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AnalysisServices",
    "resourceType": "servers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AnalysisServices/servers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2017-08-01-beta",
      "2017-08-01",
      "2017-07-14",
      "2016-05-16",
    ],
    "fieldVersions": [
      [
        "properties.gatewayDetails",
        "2017-07-14",
        null,
      ],
      [
        "properties.gatewayDetails.gatewayResourceId",
        "2017-07-14",
        null,
      ],
      [
        "properties.ipV4FirewallSettings",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipV4FirewallSettings.firewallRules",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipV4FirewallSettings.firewallRules[].firewallRuleName",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipV4FirewallSettings.firewallRules[].rangeStart",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipV4FirewallSettings.firewallRules[].rangeEnd",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipV4FirewallSettings.enablePowerBIService",
        "2017-08-01",
        null,
      ],
      [
        "properties.querypoolConnectionMode",
        "2017-08-01",
        null,
      ],
      [
        "properties.sku",
        "2017-08-01",
        null,
      ],
      [
        "properties.sku.name",
        "2017-08-01",
        null,
      ],
      [
        "properties.sku.tier",
        "2017-08-01",
        null,
      ],
      [
        "properties.sku.capacity",
        "2017-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceSkuInput = z.object({
  "name": z.string().describe("Name of the SKU level."),
  "tier": z.string().describe(
    "The name of the Azure pricing tier to which the SKU applies. Known values: Development, Basic, Standard.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The number of instances in the read only query pool.",
  ).nullish(),
});

const ServerAdministratorsInput = z.object({
  "members": z.array(z.string()).describe(
    "An array of administrator user identities.",
  ).nullish(),
});

const GatewayDetailsInput = z.object({
  "gatewayResourceId": z.string().describe(
    "Gateway resource to be associated with the server.",
  ).nullish(),
});

const IPv4FirewallRuleInput = z.object({
  "firewallRuleName": z.string().describe("The rule name.").nullish(),
  "rangeStart": z.string().describe("The start range of IPv4.").nullish(),
  "rangeEnd": z.string().describe("The end range of IPv4.").nullish(),
});

const IPv4FirewallSettingsInput = z.object({
  "firewallRules": z.array(IPv4FirewallRuleInput).describe(
    "An array of firewall rules.",
  ).nullish(),
  "enablePowerBIService": z.boolean().describe(
    "The indicator of enabling PBI service.",
  ).nullish(),
});

const AnalysisServicesServerPropertiesInput = z.object({
  "asAdministrators": ServerAdministratorsInput.describe(
    "A collection of AS server administrators",
  ).nullish(),
  "backupBlobContainerUri": z.string().describe(
    "The SAS container URI to the backup container.",
  ).nullish(),
  "gatewayDetails": GatewayDetailsInput.describe(
    "The gateway details configured for the AS server.",
  ).nullish(),
  "ipV4FirewallSettings": IPv4FirewallSettingsInput.describe(
    "The firewall settings for the AS server.",
  ).nullish(),
  "querypoolConnectionMode": z.enum(["All", "ReadOnly"]).describe(
    "How the read-write server's participation in the query pool is controlled.<br/>It can have the following values: <ul><li>readOnly - indicates that the read-write server is intended not to participate in query operations</li><li>all - indicates that the read-write server can participate in query operations</li></ul>Specifying readOnly when capacity is 1 results in error.",
  ).nullish(),
  "managedMode": z.number().int().describe(
    "The managed mode of the server (0 = not managed, 1 = managed).",
  ).nullish(),
  "serverMonitorMode": z.number().int().describe(
    "The server monitor mode for AS server",
  ).nullish(),
  "sku": ResourceSkuInput.describe("The SKU of the Analysis Services resource.")
    .nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ServerAdministratorsCreate: z.ZodType = z.object({
  "members": z.array(z.string()).nullish(),
});

const GatewayDetailsCreate: z.ZodType = z.object({
  "gatewayResourceId": z.string().nullish(),
});

const IPv4FirewallRuleCreate: z.ZodType = z.object({
  "firewallRuleName": z.string().nullish(),
  "rangeStart": z.string().nullish(),
  "rangeEnd": z.string().nullish(),
});

const IPv4FirewallSettingsCreate: z.ZodType = z.object({
  "firewallRules": z.array(IPv4FirewallRuleCreate).nullish(),
  "enablePowerBIService": z.boolean().nullish(),
});

const AnalysisServicesServerPropertiesCreate: z.ZodType = z.object({
  "asAdministrators": ServerAdministratorsCreate.nullish(),
  "backupBlobContainerUri": z.string().nullish(),
  "gatewayDetails": GatewayDetailsCreate.nullish(),
  "ipV4FirewallSettings": IPv4FirewallSettingsCreate.nullish(),
  "querypoolConnectionMode": z.string().nullish(),
  "managedMode": z.number().int().nullish(),
  "serverMonitorMode": z.number().int().nullish(),
  "sku": ResourceSkuCreate.nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ServerAdministratorsUpdate: z.ZodType = z.object({
  "members": z.array(z.string()).nullish(),
});

const GatewayDetailsUpdate: z.ZodType = z.object({
  "gatewayResourceId": z.string().nullish(),
});

const IPv4FirewallRuleUpdate: z.ZodType = z.object({
  "firewallRuleName": z.string().nullish(),
  "rangeStart": z.string().nullish(),
  "rangeEnd": z.string().nullish(),
});

const IPv4FirewallSettingsUpdate: z.ZodType = z.object({
  "firewallRules": z.array(IPv4FirewallRuleUpdate).nullish(),
  "enablePowerBIService": z.boolean().nullish(),
});

const AnalysisServicesServerMutablePropertiesUpdate: z.ZodType = z.object({
  "asAdministrators": ServerAdministratorsUpdate.nullish(),
  "backupBlobContainerUri": z.string().nullish(),
  "gatewayDetails": GatewayDetailsUpdate.nullish(),
  "ipV4FirewallSettings": IPv4FirewallSettingsUpdate.nullish(),
  "querypoolConnectionMode": z.string().nullish(),
  "managedMode": z.number().int().nullish(),
  "serverMonitorMode": z.number().int().nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe("Name of the SKU level.").nullish(),
  "tier": z.string().describe(
    "The name of the Azure pricing tier to which the SKU applies.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The number of instances in the read only query pool.",
  ).nullish(),
});

const ServerAdministrators = z.looseObject({
  "members": z.array(z.string()).describe(
    "An array of administrator user identities.",
  ).nullish(),
});

const GatewayDetails = z.looseObject({
  "gatewayResourceId": z.string().describe(
    "Gateway resource to be associated with the server.",
  ).nullish(),
  "gatewayObjectId": z.string().describe(
    "Gateway object id from in the DMTS cluster for the gateway resource.",
  ).nullish(),
  "dmtsClusterUri": z.string().describe("Uri of the DMTS cluster.").nullish(),
});

const IPv4FirewallRule = z.looseObject({
  "firewallRuleName": z.string().describe("The rule name.").nullish(),
  "rangeStart": z.string().describe("The start range of IPv4.").nullish(),
  "rangeEnd": z.string().describe("The end range of IPv4.").nullish(),
});

const IPv4FirewallSettings = z.looseObject({
  "firewallRules": z.array(IPv4FirewallRule).describe(
    "An array of firewall rules.",
  ).nullish(),
  "enablePowerBIService": z.boolean().describe(
    "The indicator of enabling PBI service.",
  ).nullish(),
});

const AnalysisServicesServerProperties = z.looseObject({
  "asAdministrators": ServerAdministrators.describe(
    "A collection of AS server administrators",
  ).nullish(),
  "backupBlobContainerUri": z.string().describe(
    "The SAS container URI to the backup container.",
  ).nullish(),
  "gatewayDetails": GatewayDetails.describe(
    "The gateway details configured for the AS server.",
  ).nullish(),
  "ipV4FirewallSettings": IPv4FirewallSettings.describe(
    "The firewall settings for the AS server.",
  ).nullish(),
  "querypoolConnectionMode": z.string().describe(
    "How the read-write server's participation in the query pool is controlled.<br/>It can have the following values: <ul><li>readOnly - indicates that the read-write server is intended not to participate in query operations</li><li>all - indicates that the read-write server can participate in query operations</li></ul>Specifying readOnly when capacity is 1 results in error.",
  ).nullish(),
  "managedMode": z.number().int().describe(
    "The managed mode of the server (0 = not managed, 1 = managed).",
  ).nullish(),
  "serverMonitorMode": z.number().int().describe(
    "The server monitor mode for AS server",
  ).nullish(),
  "state": z.string().describe(
    "The current state of Analysis Services resource. The state is to indicate more states outside of resource provisioning.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment state of Analysis Services resource. The provisioningState is to indicate states for resource provisioning.",
  ).nullish(),
  "serverFullName": z.string().describe(
    "The full name of the Analysis Services resource.",
  ).nullish(),
  "sku": ResourceSku.describe("The SKU of the Analysis Services resource.")
    .nullish(),
});

const AnalysisServicesServer = z.looseObject({
  "id": z.string().describe(
    "An identifier that represents the Analysis Services resource.",
  ).nullish(),
  "name": z.string().describe("The name of the Analysis Services resource.")
    .nullish(),
  "type": z.string().describe("The type of the Analysis Services resource.")
    .nullish(),
  "location": z.string().describe("Location of the Analysis Services resource.")
    .nullish(),
  "sku": ResourceSku.describe("The SKU of the Analysis Services resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs of additional resource provisioning properties.",
  ).nullish(),
  "properties": AnalysisServicesServerProperties.describe(
    "Properties of the provision operation request.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AnalysisServicesServerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": ResourceSkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AnalysisServicesServerMutablePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
  "name": z.string().describe("Name of the server (path parameter serverName).")
    .optional(),
  "location": z.string().describe(
    "Location of the Analysis Services resource. Set at create; cannot change.",
  ).nullish(),
  "sku": ResourceSkuInput.describe("The SKU of the Analysis Services resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs of additional resource provisioning properties.",
  ).nullish(),
  "properties": z.object({
    "asAdministrators": ServerAdministratorsInput.describe(
      "A collection of AS server administrators",
    ).nullish(),
    "backupBlobContainerUri": z.string().describe(
      "The SAS container URI to the backup container.",
    ).nullish(),
    "gatewayDetails": GatewayDetailsInput.describe(
      "The gateway details configured for the AS server.",
    ).nullish(),
    "ipV4FirewallSettings": IPv4FirewallSettingsInput.describe(
      "The firewall settings for the AS server.",
    ).nullish(),
    "querypoolConnectionMode": z.enum(["All", "ReadOnly"]).describe(
      "How the read-write server's participation in the query pool is controlled.<br/>It can have the following values: <ul><li>readOnly - indicates that the read-write server is intended not to participate in query operations</li><li>all - indicates that the read-write server can participate in query operations</li></ul>Specifying readOnly when capacity is 1 results in error.",
    ).nullish(),
    "managedMode": z.number().int().describe(
      "The managed mode of the server (0 = not managed, 1 = managed).",
    ).nullish(),
    "serverMonitorMode": z.number().int().describe(
      "The server monitor mode for AS server",
    ).nullish(),
    "sku": ResourceSkuInput.describe(
      "The SKU of the Analysis Services resource.",
    ).nullish(),
  }).describe("Properties of the provision operation request.").nullish(),
});

/** Swamp extension model for Microsoft.AnalysisServices/servers. Registered at `@swamp/azure/analysisservices/server`. */
export const model = {
  type: "@swamp/azure/analysisservices/server",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.AnalysisServices/servers as last read from Azure",
      schema: AnalysisServicesServer,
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
      description: "A server found by list, named from its ARM ID",
      schema: AnalysisServicesServer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets details about the specified Analysis Services server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the current state of the specified Analysis Services server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Analysis Services server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "dissociateGateway": {
      description: "Dissociates a Unified Gateway associated with the server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["dissociateGateway"],
          "dissociateGateway",
          args,
          true,
        ),
    },
    "listGatewayStatus": {
      description:
        "Return the gateway status of the specified Analysis Services server instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listGatewayStatus"],
          "listGatewayStatus",
          args,
          false,
        ),
    },
    "resume": {
      description:
        "Resumes operation of the specified Analysis Services server instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "listSkusForExisting": {
      description: "Lists eligible SKUs for an Analysis Services resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSkusForExisting"],
          "listSkusForExisting",
          args,
          false,
        ),
    },
    "suspend": {
      description:
        "Suspends operation of the specified Analysis Services server instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["suspend"], "suspend", args, true),
    },
  },
};
