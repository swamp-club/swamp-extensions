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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/service-servicemember
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService/services/servicemembers.
 *
 * Gets the details of a server, for a given service, that are onboarded to Azure Active Directory Connect Health Service.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}",
    "lro": false,
    "query": [
      {
        "arg": "confirm",
        "wire": "confirm",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2014-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "dimensionType",
        "wire": "dimensionType",
      },
      {
        "arg": "dimensionSignature",
        "wire": "dimensionSignature",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listAlerts": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/alerts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "state",
        "wire": "state",
      },
      {
        "arg": "from",
        "wire": "from",
      },
      {
        "arg": "to",
        "wire": "to",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listCredentials": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/credentials",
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
      "2014-01-01",
    ],
  },
  "listDataFreshness": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/datafreshness",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listExportStatus": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/exportstatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listGlobalConfiguration": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/globalconfiguration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "getServiceConfiguration": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/serviceconfiguration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "deleteData": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}/data",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2014-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "services/servicemembers",
    "instancePath":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers/{serviceMemberId}",
    "pathParams": {
      "serviceName": "serviceName",
      "serviceMemberId": "name",
    },
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ServiceMember = z.looseObject({
  "serviceMemberId": z.string().describe("The id of the server.").nullish(),
  "serviceId": z.string().describe(
    "The service id to whom this server belongs.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant id to whom this server belongs.")
    .nullish(),
  "activeAlerts": z.number().int().describe(
    "The total number of alerts that are currently active for the server.",
  ).nullish(),
  "additionalInformation": z.string().describe(
    "The additional information, if any, for the server.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The date time , in UTC, when the server was onboarded to Azure Active Directory Connect Health.",
  ).nullish(),
  "dimensions": z.unknown().describe(
    "The server specific configuration related dimensions.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Indicates if the server is disabled or not. ",
  ).nullish(),
  "disabledReason": z.number().int().describe(
    "The reason for disabling the server.",
  ).nullish(),
  "installedQfes": z.unknown().describe(
    "The list of installed QFEs for the server.",
  ).nullish(),
  "lastDisabled": z.string().describe(
    "The date and time , in UTC, when the server was last disabled.",
  ).nullish(),
  "lastReboot": z.string().describe(
    "The date and time, in UTC, when the server was last rebooted.",
  ).nullish(),
  "lastServerReportedMonitoringLevelChange": z.string().describe(
    "The date and time, in UTC, when the server's data monitoring configuration was last changed.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The date and time, in UTC, when the server properties were last updated.",
  ).nullish(),
  "machineId": z.string().describe("The id of the machine.").nullish(),
  "machineName": z.string().describe("The name of the server.").nullish(),
  "monitoringConfigurationsComputed": z.unknown().describe(
    "The monitoring configuration of the server which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "monitoringConfigurationsCustomized": z.unknown().describe(
    "The customized monitoring configuration of the server which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "osName": z.string().describe(
    "The name of the operating system installed in the machine.",
  ).nullish(),
  "osVersion": z.string().describe(
    "The version of the operating system installed in the machine.",
  ).nullish(),
  "properties": z.unknown().describe("Server specific properties.").nullish(),
  "recommendedQfes": z.unknown().describe(
    "The list of recommended hotfixes for the server.",
  ).nullish(),
  "resolvedAlerts": z.number().int().describe(
    "The total count of alerts that are resolved for this server.",
  ).nullish(),
  "role": z.string().describe(
    "The service role that is being monitored in the server.",
  ).nullish(),
  "serverReportedMonitoringLevel": z.string().describe(
    "The monitoring level reported by the server.",
  ).nullish(),
  "status": z.string().describe("The health status of the server.").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-servicemember (path parameter serviceMemberId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService/services/servicemembers. Registered at `@swamp/azure/adhybridhealthservice/service-servicemember`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/service-servicemember",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: deleteData",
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
        "Microsoft.ADHybridHealthService/services/servicemembers as last read from Azure",
      schema: ServiceMember,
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
        "A service-servicemember found by list, named from its ARM ID",
      schema: ServiceMember,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the details of a server, for a given service, that are onboarded to Azure Active Directory Connect Health Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-servicemember is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a server that has been onboarded to Azure Active Directory Connect Health Service.",
      arguments: z.object({
        "confirm": z.boolean().describe(
          "Indicates if the server will be permanently deleted or disabled. True indicates that the server will be permanently deleted and False indicates that the server will be marked disabled and then deleted after 30 days, if it is not re-registered.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-servicemember resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The server property filter to apply.")
          .optional(),
        "dimensionType": z.string().describe("The server specific dimension.")
          .optional(),
        "dimensionSignature": z.string().describe("The value of the dimension.")
          .optional(),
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
    "listAlerts": {
      description:
        "Gets the details of an alert for a given service and server combination.",
      arguments: z.object({
        "$filter": z.string().describe("The alert property filter to apply.")
          .optional(),
        "state": z.string().describe("The alert state to query for.")
          .optional(),
        "from": z.string().describe("The start date to query for.").optional(),
        "to": z.string().describe("The end date till when to query for.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAlerts"],
          "listAlerts",
          args,
          false,
        ),
    },
    "listCredentials": {
      description:
        "Gets the credentials of the server which is needed by the agent to connect to Azure Active Directory Connect Health Service.",
      arguments: z.object({
        "$filter": z.string().describe("The property filter to apply.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listDataFreshness": {
      description:
        "Gets the last time when the server uploaded data to Azure Active Directory Connect Health Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDataFreshness"],
          "listDataFreshness",
          args,
          false,
        ),
    },
    "listExportStatus": {
      description: "Gets the export status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listExportStatus"],
          "listExportStatus",
          args,
          false,
        ),
    },
    "listGlobalConfiguration": {
      description: "Gets the global configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listGlobalConfiguration"],
          "listGlobalConfiguration",
          args,
          false,
        ),
    },
    "getServiceConfiguration": {
      description: "Gets the service configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getServiceConfiguration"],
          "getServiceConfiguration",
          args,
          false,
        ),
    },
    "deleteData": {
      description:
        "Deletes the data uploaded by the server to Azure Active Directory Connect Health Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteData"],
          "deleteData",
          args,
          true,
        ),
    },
  },
};
