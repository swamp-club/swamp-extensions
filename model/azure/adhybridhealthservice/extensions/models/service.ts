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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService/services.
 *
 * Gets the details of a service for a tenant having Azure AD Premium license and is onboarded to Azure Active Directory Connect Health.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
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
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.ADHybridHealthService/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.ADHybridHealthService/services/{serviceName}",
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
    "path": "/providers/Microsoft.ADHybridHealthService/services/{serviceName}",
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
    "path": "/providers/Microsoft.ADHybridHealthService/services",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "serviceType",
        "wire": "serviceType",
      },
      {
        "arg": "skipCount",
        "wire": "skipCount",
      },
      {
        "arg": "takeCount",
        "wire": "takeCount",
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
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/alerts",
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
  "listExportStatus": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/exportstatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "iPAddressAggregatesByService": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/ipAddressAggregates",
    "lro": false,
    "query": [
      {
        "arg": "skiptoken",
        "wire": "skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "iPAddressAggregateSettings": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/ipAddressAggregateSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listMonitoringConfigurations": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/monitoringconfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "add": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/servicemembers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "serviceMemberId",
        "wire": "serviceMemberId",
      },
      {
        "arg": "serviceIdArg",
        "wire": "serviceId",
      },
      {
        "arg": "tenantIdArg",
        "wire": "tenantId",
      },
      {
        "arg": "activeAlertsArg",
        "wire": "activeAlerts",
      },
      {
        "arg": "additionalInformationArg",
        "wire": "additionalInformation",
      },
      {
        "arg": "createdDateArg",
        "wire": "createdDate",
      },
      {
        "arg": "dimensions",
        "wire": "dimensions",
      },
      {
        "arg": "disabledArg",
        "wire": "disabled",
      },
      {
        "arg": "disabledReason",
        "wire": "disabledReason",
      },
      {
        "arg": "installedQfes",
        "wire": "installedQfes",
      },
      {
        "arg": "lastDisabledArg",
        "wire": "lastDisabled",
      },
      {
        "arg": "lastReboot",
        "wire": "lastReboot",
      },
      {
        "arg": "lastServerReportedMonitoringLevelChange",
        "wire": "lastServerReportedMonitoringLevelChange",
      },
      {
        "arg": "lastUpdatedArg",
        "wire": "lastUpdated",
      },
      {
        "arg": "machineId",
        "wire": "machineId",
      },
      {
        "arg": "machineName",
        "wire": "machineName",
      },
      {
        "arg": "monitoringConfigurationsComputedArg",
        "wire": "monitoringConfigurationsComputed",
      },
      {
        "arg": "monitoringConfigurationsCustomizedArg",
        "wire": "monitoringConfigurationsCustomized",
      },
      {
        "arg": "osName",
        "wire": "osName",
      },
      {
        "arg": "osVersion",
        "wire": "osVersion",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "recommendedQfes",
        "wire": "recommendedQfes",
      },
      {
        "arg": "resolvedAlertsArg",
        "wire": "resolvedAlerts",
      },
      {
        "arg": "role",
        "wire": "role",
      },
      {
        "arg": "serverReportedMonitoringLevel",
        "wire": "serverReportedMonitoringLevel",
      },
      {
        "arg": "status",
        "wire": "status",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listExportErrors": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/exporterrors/counts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listExportErrorsV2": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/exporterrors/listV2",
    "lro": false,
    "query": [
      {
        "arg": "errorBucket",
        "wire": "errorBucket",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "addAlertFeedback": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/feedbacktype/alerts/feedback",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "level",
        "wire": "level",
      },
      {
        "arg": "state",
        "wire": "state",
      },
      {
        "arg": "shortName",
        "wire": "shortName",
      },
      {
        "arg": "feedback",
        "wire": "feedback",
      },
      {
        "arg": "comment",
        "wire": "comment",
      },
      {
        "arg": "consentedToShare",
        "wire": "consentedToShare",
      },
      {
        "arg": "serviceMemberId",
        "wire": "serviceMemberId",
      },
      {
        "arg": "createdDateArg",
        "wire": "createdDate",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listAlertFeedback": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/feedbacktype/alerts/{shortName}/alertfeedback",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
    "pathArgs": {
      "shortName": "shortName",
    },
  },
  "updateIPAddressAggregateSettings": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/ipAddressAggregateSettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "badPasswordAndExtranetLockoutCombinedDailyThreshold",
        "wire": "badPasswordAndExtranetLockoutCombinedDailyThreshold",
      },
      {
        "arg": "badPasswordAndExtranetLockoutCombinedHourlyThreshold",
        "wire": "badPasswordAndExtranetLockoutCombinedHourlyThreshold",
      },
      {
        "arg": "extranetLockoutDailyThreshold",
        "wire": "extranetLockoutDailyThreshold",
      },
      {
        "arg": "extranetLockoutHourlyThreshold",
        "wire": "extranetLockoutHourlyThreshold",
      },
      {
        "arg": "emailNotificationEnabled",
        "wire": "emailNotificationEnabled",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "updateMonitoringConfiguration": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/monitoringconfiguration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "key",
        "wire": "key",
      },
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2014-01-01",
    ],
  },
  "listUserBadPasswordReport": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/reports/badpassword/details/user",
    "lro": false,
    "query": [
      {
        "arg": "dataSource",
        "wire": "dataSource",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listAllRiskyIpDownloadReport": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/reports/riskyIp/blobUris",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listCurrentRiskyIpDownloadReport": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}/reports/riskyIp/generateBlobUri",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "services",
    "instancePath":
      "/providers/Microsoft.ADHybridHealthService/services/{serviceName}",
    "pathParams": {
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ServiceProperties = z.looseObject({
  "id": z.string().describe("The id of the service.").nullish(),
  "activeAlerts": z.number().int().describe(
    "The count of alerts that are currently active for the service.",
  ).nullish(),
  "additionalInformation": z.string().describe(
    "The additional information related to the service.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The date and time, in UTC, when the service was onboarded to Azure Active Directory Connect Health.",
  ).nullish(),
  "customNotificationEmails": z.array(z.string()).describe(
    "The list of additional emails that are configured to receive notifications about the service.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Indicates if the service is disabled or not.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the service.")
    .nullish(),
  "health": z.string().describe("The health of the service.").nullish(),
  "lastDisabled": z.string().describe(
    "The date and time, in UTC, when the service was last disabled.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The date or time , in UTC, when the service properties were last updated.",
  ).nullish(),
  "monitoringConfigurationsComputed": z.unknown().describe(
    "The monitoring configuration of the service which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "monitoringConfigurationsCustomized": z.unknown().describe(
    "The customized monitoring configuration of the service which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "notificationEmailEnabled": z.boolean().describe(
    "Indicates if email notification is enabled or not.",
  ).nullish(),
  "notificationEmailEnabledForGlobalAdmins": z.boolean().describe(
    "Indicates if email notification is enabled for global administrators of the tenant.",
  ).nullish(),
  "notificationEmailsEnabledForGlobalAdmins": z.boolean().describe(
    "Indicates if email notification is enabled for global administrators of the tenant.",
  ).nullish(),
  "notificationEmails": z.array(z.string()).describe(
    "The list of emails to whom service notifications will be sent.",
  ).nullish(),
  "originalDisabledState": z.boolean().describe(
    "Gets the original disable state.",
  ).nullish(),
  "resolvedAlerts": z.number().int().describe(
    "The total count of alerts that has been resolved for the service.",
  ).nullish(),
  "serviceId": z.string().describe("The id of the service.").nullish(),
  "serviceName": z.string().describe("The name of the service.").nullish(),
  "signature": z.string().describe("The signature of the service.").nullish(),
  "simpleProperties": z.unknown().describe(
    "List of service specific configuration properties.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The id of the tenant to which the service is registered to.",
  ).nullish(),
  "type": z.string().describe(
    "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "activeAlerts": z.number().int().nullish(),
  "additionalInformation": z.string().nullish(),
  "createdDate": z.string().nullish(),
  "customNotificationEmails": z.array(z.string()).nullish(),
  "disabled": z.boolean().nullish(),
  "displayName": z.string().nullish(),
  "health": z.string().nullish(),
  "lastDisabled": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
  "monitoringConfigurationsComputed": z.unknown().nullish(),
  "monitoringConfigurationsCustomized": z.unknown().nullish(),
  "notificationEmailEnabled": z.boolean().nullish(),
  "notificationEmailEnabledForGlobalAdmins": z.boolean().nullish(),
  "notificationEmailsEnabledForGlobalAdmins": z.boolean().nullish(),
  "notificationEmails": z.array(z.string()).nullish(),
  "originalDisabledState": z.boolean().nullish(),
  "resolvedAlerts": z.number().int().nullish(),
  "serviceId": z.string().nullish(),
  "serviceName": z.string().nullish(),
  "signature": z.string().nullish(),
  "simpleProperties": z.unknown().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the service (path parameter serviceName).",
  ).optional(),
  "id": z.string().describe("The id of the service.").nullish(),
  "activeAlerts": z.number().int().describe(
    "The count of alerts that are currently active for the service.",
  ).nullish(),
  "additionalInformation": z.string().describe(
    "The additional information related to the service.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The date and time, in UTC, when the service was onboarded to Azure Active Directory Connect Health.",
  ).nullish(),
  "customNotificationEmails": z.array(z.string()).describe(
    "The list of additional emails that are configured to receive notifications about the service.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Indicates if the service is disabled or not.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the service.")
    .nullish(),
  "health": z.string().describe("The health of the service.").nullish(),
  "lastDisabled": z.string().describe(
    "The date and time, in UTC, when the service was last disabled.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The date or time , in UTC, when the service properties were last updated.",
  ).nullish(),
  "monitoringConfigurationsComputed": z.unknown().describe(
    "The monitoring configuration of the service which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "monitoringConfigurationsCustomized": z.unknown().describe(
    "The customized monitoring configuration of the service which determines what activities are monitored by Azure Active Directory Connect Health.",
  ).nullish(),
  "notificationEmailEnabled": z.boolean().describe(
    "Indicates if email notification is enabled or not.",
  ).nullish(),
  "notificationEmailEnabledForGlobalAdmins": z.boolean().describe(
    "Indicates if email notification is enabled for global administrators of the tenant.",
  ).nullish(),
  "notificationEmailsEnabledForGlobalAdmins": z.boolean().describe(
    "Indicates if email notification is enabled for global administrators of the tenant.",
  ).nullish(),
  "notificationEmails": z.array(z.string()).describe(
    "The list of emails to whom service notifications will be sent.",
  ).nullish(),
  "originalDisabledState": z.boolean().describe(
    "Gets the original disable state.",
  ).nullish(),
  "resolvedAlerts": z.number().int().describe(
    "The total count of alerts that has been resolved for the service.",
  ).nullish(),
  "serviceId": z.string().describe("The id of the service.").nullish(),
  "serviceName": z.string().describe("The name of the service.").nullish(),
  "signature": z.string().describe("The signature of the service.").nullish(),
  "simpleProperties": z.unknown().describe(
    "List of service specific configuration properties.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The id of the tenant to which the service is registered to.",
  ).nullish(),
  "type": z.string().describe(
    "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService/services. Registered at `@swamp/azure/adhybridhealthservice/service`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/service",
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
      description:
        "Methods added: listExportErrors, listExportErrorsV2, addAlertFeedback, listAlertFeedback, updateIPAddressAggregateSettings, updateMonitoringConfiguration, listUserBadPasswordReport, listAllRiskyIpDownloadReport, listCurrentRiskyIpDownloadReport",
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
        "Microsoft.ADHybridHealthService/services as last read from Azure",
      schema: ServiceProperties,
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
      description: "A service found by list, named from its ARM ID",
      schema: ServiceProperties,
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
        "Gets the details of a service for a tenant having Azure AD Premium license and is onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the service properties of an onboarded service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a service which is onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({
        "confirm": z.boolean().describe(
          "Indicates if the service will be permanently deleted or disabled. True indicates that the service will be permanently deleted and False indicates that the service will be marked disabled and then deleted after 30 days, if it is not re-registered.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The service property filter to apply.")
          .optional(),
        "serviceType": z.string().describe(
          "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
        ).optional(),
        "skipCount": z.number().int().describe(
          "The skip count, which specifies the number of elements that can be bypassed from a sequence and then return the remaining elements.",
        ).optional(),
        "takeCount": z.number().int().describe(
          "The take count , which specifies the number of elements that can be returned from a sequence.",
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
    "listAlerts": {
      description: "Gets the alerts for a given service.",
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
    "iPAddressAggregatesByService": {
      description: "Gets the IP address aggregates for a given service.",
      arguments: z.object({
        "skiptoken": z.string().describe(
          "A continuationtoken value returned in paginated result to load different pages.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["iPAddressAggregatesByService"],
          "iPAddressAggregatesByService",
          args,
          false,
        ),
    },
    "iPAddressAggregateSettings": {
      description: "Gets the IP address aggregate settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["iPAddressAggregateSettings"],
          "iPAddressAggregateSettings",
          args,
          false,
        ),
    },
    "listMonitoringConfigurations": {
      description: "Gets the service level monitoring configurations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMonitoringConfigurations"],
          "listMonitoringConfigurations",
          args,
          false,
        ),
    },
    "add": {
      description:
        "Onboards  a server, for a given service, to Azure Active Directory Connect Health Service.",
      arguments: z.object({
        "serviceMemberId": z.string().describe("The id of the server.")
          .nullish(),
        "serviceIdArg": z.string().describe(
          "The service id to whom this server belongs.",
        ).nullish(),
        "tenantIdArg": z.string().describe(
          "The tenant id to whom this server belongs.",
        ).nullish(),
        "activeAlertsArg": z.number().int().describe(
          "The total number of alerts that are currently active for the server.",
        ).nullish(),
        "additionalInformationArg": z.string().describe(
          "The additional information, if any, for the server.",
        ).nullish(),
        "createdDateArg": z.string().describe(
          "The date time , in UTC, when the server was onboarded to Azure Active Directory Connect Health.",
        ).nullish(),
        "dimensions": z.unknown().describe(
          "The server specific configuration related dimensions.",
        ).nullish(),
        "disabledArg": z.boolean().describe(
          "Indicates if the server is disabled or not. ",
        ).nullish(),
        "disabledReason": z.number().int().describe(
          "The reason for disabling the server.",
        ).nullish(),
        "installedQfes": z.unknown().describe(
          "The list of installed QFEs for the server.",
        ).nullish(),
        "lastDisabledArg": z.string().describe(
          "The date and time , in UTC, when the server was last disabled.",
        ).nullish(),
        "lastReboot": z.string().describe(
          "The date and time, in UTC, when the server was last rebooted.",
        ).nullish(),
        "lastServerReportedMonitoringLevelChange": z.string().describe(
          "The date and time, in UTC, when the server's data monitoring configuration was last changed.",
        ).nullish(),
        "lastUpdatedArg": z.string().describe(
          "The date and time, in UTC, when the server properties were last updated.",
        ).nullish(),
        "machineId": z.string().describe("The id of the machine.").nullish(),
        "machineName": z.string().describe("The name of the server.").nullish(),
        "monitoringConfigurationsComputedArg": z.unknown().describe(
          "The monitoring configuration of the server which determines what activities are monitored by Azure Active Directory Connect Health.",
        ).nullish(),
        "monitoringConfigurationsCustomizedArg": z.unknown().describe(
          "The customized monitoring configuration of the server which determines what activities are monitored by Azure Active Directory Connect Health.",
        ).nullish(),
        "osName": z.string().describe(
          "The name of the operating system installed in the machine.",
        ).nullish(),
        "osVersion": z.string().describe(
          "The version of the operating system installed in the machine.",
        ).nullish(),
        "properties": z.unknown().describe("Server specific properties.")
          .nullish(),
        "recommendedQfes": z.unknown().describe(
          "The list of recommended hotfixes for the server.",
        ).nullish(),
        "resolvedAlertsArg": z.number().int().describe(
          "The total count of alerts that are resolved for this server.",
        ).nullish(),
        "role": z.string().describe(
          "The service role that is being monitored in the server.",
        ).nullish(),
        "serverReportedMonitoringLevel": z.enum(["Partial", "Full", "Off"])
          .describe("The monitoring level reported by the server.").nullish(),
        "status": z.string().describe("The health status of the server.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["add"], "add", args, true),
    },
    "listExportErrors": {
      description: "Gets the count of latest AAD export errors.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listExportErrors"],
          "listExportErrors",
          args,
          false,
        ),
    },
    "listExportErrorsV2": {
      description: "Gets the categorized export errors.",
      arguments: z.object({
        "errorBucket": z.string().describe("The error category to query for."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listExportErrorsV2"],
          "listExportErrorsV2",
          args,
          false,
        ),
    },
    "addAlertFeedback": {
      description: "Adds an alert feedback submitted by customer.",
      arguments: z.object({
        "level": z.string().describe(
          "The alert level which indicates the severity of the alert.",
        ).nullish(),
        "state": z.string().describe(
          "The alert state which can be either active or resolved with multiple resolution types.",
        ).nullish(),
        "shortName": z.string().describe("The alert short name.").nullish(),
        "feedback": z.string().describe(
          "The feedback for the alert which indicates if the customer likes or dislikes the alert.",
        ).nullish(),
        "comment": z.string().describe(
          "Additional comments related to the alert.",
        ).nullish(),
        "consentedToShare": z.boolean().describe(
          "Indicates if the alert feedback can be shared from product team.",
        ).nullish(),
        "serviceMemberId": z.string().describe("The server Id of the alert.")
          .nullish(),
        "createdDateArg": z.string().describe(
          "The date and time,in UTC,when the alert was created.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addAlertFeedback"],
          "addAlertFeedback",
          args,
          true,
        ),
    },
    "listAlertFeedback": {
      description:
        "Gets a list of all alert feedback for a given tenant and alert type.",
      arguments: z.object({
        "shortName": z.string().describe("Path parameter shortName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAlertFeedback"],
          "listAlertFeedback",
          args,
          false,
        ),
    },
    "updateIPAddressAggregateSettings": {
      description:
        "Updates the IP address aggregate settings alert thresholds.",
      arguments: z.object({
        "idArg": z.string().describe("Unique ID for the entree").nullish(),
        "badPasswordAndExtranetLockoutCombinedDailyThreshold": z.number().int()
          .describe(
            "This threshold setting defines the per day trigger for a new event to be generated in the report.",
          ).nullish(),
        "badPasswordAndExtranetLockoutCombinedHourlyThreshold": z.number().int()
          .describe(
            "This threshold setting defines the per hour trigger for a new event to be generated in the report.",
          ).nullish(),
        "extranetLockoutDailyThreshold": z.number().int().describe(
          "This threshold setting defines the per hour trigger for a new event to be generated in the report.",
        ).nullish(),
        "extranetLockoutHourlyThreshold": z.number().int().describe(
          "This threshold setting defines the per hour trigger for a new event to be generated in the report.",
        ).nullish(),
        "emailNotificationEnabled": z.boolean().describe(
          "A value indicating whether email notification has been enabled.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateIPAddressAggregateSettings"],
          "updateIPAddressAggregateSettings",
          args,
          true,
        ),
    },
    "updateMonitoringConfiguration": {
      description: "Updates the service level monitoring configuration.",
      arguments: z.object({
        "key": z.string().describe("The key for the property.").nullish(),
        "value": z.string().describe("The value for the key.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateMonitoringConfiguration"],
          "updateMonitoringConfiguration",
          args,
          true,
        ),
    },
    "listUserBadPasswordReport": {
      description: "Gets the bad password login attempt report for an user",
      arguments: z.object({
        "dataSource": z.string().describe(
          "The source of data, if its test data or customer data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUserBadPasswordReport"],
          "listUserBadPasswordReport",
          args,
          false,
        ),
    },
    "listAllRiskyIpDownloadReport": {
      description: "Gets all Risky IP report URIs for the last 7 days.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAllRiskyIpDownloadReport"],
          "listAllRiskyIpDownloadReport",
          args,
          false,
          "secretResult",
        ),
    },
    "listCurrentRiskyIpDownloadReport": {
      description:
        "Initiate the generation of a new Risky IP report. Returns the URI for the new one.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCurrentRiskyIpDownloadReport"],
          "listCurrentRiskyIpDownloadReport",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
