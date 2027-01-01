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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "add": {
    "verb": "POST",
    "path": "/providers/Microsoft.ADHybridHealthService/addsservices",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "activeAlerts",
        "wire": "activeAlerts",
      },
      {
        "arg": "additionalInformation",
        "wire": "additionalInformation",
      },
      {
        "arg": "createdDate",
        "wire": "createdDate",
      },
      {
        "arg": "customNotificationEmails",
        "wire": "customNotificationEmails",
      },
      {
        "arg": "disabled",
        "wire": "disabled",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "health",
        "wire": "health",
      },
      {
        "arg": "lastDisabled",
        "wire": "lastDisabled",
      },
      {
        "arg": "lastUpdated",
        "wire": "lastUpdated",
      },
      {
        "arg": "monitoringConfigurationsComputed",
        "wire": "monitoringConfigurationsComputed",
      },
      {
        "arg": "monitoringConfigurationsCustomized",
        "wire": "monitoringConfigurationsCustomized",
      },
      {
        "arg": "notificationEmailEnabled",
        "wire": "notificationEmailEnabled",
      },
      {
        "arg": "notificationEmailEnabledForGlobalAdmins",
        "wire": "notificationEmailEnabledForGlobalAdmins",
      },
      {
        "arg": "notificationEmailsEnabledForGlobalAdmins",
        "wire": "notificationEmailsEnabledForGlobalAdmins",
      },
      {
        "arg": "notificationEmails",
        "wire": "notificationEmails",
      },
      {
        "arg": "originalDisabledState",
        "wire": "originalDisabledState",
      },
      {
        "arg": "resolvedAlerts",
        "wire": "resolvedAlerts",
      },
      {
        "arg": "serviceId",
        "wire": "serviceId",
      },
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
      {
        "arg": "signature",
        "wire": "signature",
      },
      {
        "arg": "simpleProperties",
        "wire": "simpleProperties",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listPremiumServices": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/addsservices/premiumCheck",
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
  "configurationGet": {
    "verb": "GET",
    "path": "/providers/Microsoft.ADHybridHealthService/configuration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "configurationUpdate": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.ADHybridHealthService/configuration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "aadLicense",
        "wire": "aadLicense",
      },
      {
        "arg": "aadPremium",
        "wire": "aadPremium",
      },
      {
        "arg": "agentAutoUpdate",
        "wire": "agentAutoUpdate",
      },
      {
        "arg": "alertSuppressionTimeInMins",
        "wire": "alertSuppressionTimeInMins",
      },
      {
        "arg": "consentedToMicrosoftDevOps",
        "wire": "consentedToMicrosoftDevOps",
      },
      {
        "arg": "countryLetterCode",
        "wire": "countryLetterCode",
      },
      {
        "arg": "createdDate",
        "wire": "createdDate",
      },
      {
        "arg": "devOpsTtl",
        "wire": "devOpsTtl",
      },
      {
        "arg": "disabled",
        "wire": "disabled",
      },
      {
        "arg": "disabledReason",
        "wire": "disabledReason",
      },
      {
        "arg": "globalAdminsEmail",
        "wire": "globalAdminsEmail",
      },
      {
        "arg": "initialDomain",
        "wire": "initialDomain",
      },
      {
        "arg": "lastDisabled",
        "wire": "lastDisabled",
      },
      {
        "arg": "lastVerified",
        "wire": "lastVerified",
      },
      {
        "arg": "onboardingAllowed",
        "wire": "onboardingAllowed",
      },
      {
        "arg": "onboarded",
        "wire": "onboarded",
      },
      {
        "arg": "pksCertificate",
        "wire": "pksCertificate",
      },
      {
        "arg": "privatePreviewTenant",
        "wire": "privatePreviewTenant",
      },
      {
        "arg": "tenantInQuarantine",
        "wire": "tenantInQuarantine",
      },
      {
        "arg": "tenantName",
        "wire": "tenantName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "configurationAdd": {
    "verb": "POST",
    "path": "/providers/Microsoft.ADHybridHealthService/configuration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "getDevOps": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/reports/DevOps/IsDevOps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listConnectors": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/service/{serviceName}/servicemembers/{serviceMemberId}/connectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
    "pathArgs": {
      "serviceName": "serviceName",
      "serviceMemberId": "serviceMemberId",
    },
  },
  "servicesAdd": {
    "verb": "POST",
    "path": "/providers/Microsoft.ADHybridHealthService/services",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "activeAlerts",
        "wire": "activeAlerts",
      },
      {
        "arg": "additionalInformation",
        "wire": "additionalInformation",
      },
      {
        "arg": "createdDate",
        "wire": "createdDate",
      },
      {
        "arg": "customNotificationEmails",
        "wire": "customNotificationEmails",
      },
      {
        "arg": "disabled",
        "wire": "disabled",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "health",
        "wire": "health",
      },
      {
        "arg": "lastDisabled",
        "wire": "lastDisabled",
      },
      {
        "arg": "lastUpdated",
        "wire": "lastUpdated",
      },
      {
        "arg": "monitoringConfigurationsComputed",
        "wire": "monitoringConfigurationsComputed",
      },
      {
        "arg": "monitoringConfigurationsCustomized",
        "wire": "monitoringConfigurationsCustomized",
      },
      {
        "arg": "notificationEmailEnabled",
        "wire": "notificationEmailEnabled",
      },
      {
        "arg": "notificationEmailEnabledForGlobalAdmins",
        "wire": "notificationEmailEnabledForGlobalAdmins",
      },
      {
        "arg": "notificationEmailsEnabledForGlobalAdmins",
        "wire": "notificationEmailsEnabledForGlobalAdmins",
      },
      {
        "arg": "notificationEmails",
        "wire": "notificationEmails",
      },
      {
        "arg": "originalDisabledState",
        "wire": "originalDisabledState",
      },
      {
        "arg": "resolvedAlerts",
        "wire": "resolvedAlerts",
      },
      {
        "arg": "serviceId",
        "wire": "serviceId",
      },
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
      {
        "arg": "signature",
        "wire": "signature",
      },
      {
        "arg": "simpleProperties",
        "wire": "simpleProperties",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listPremium": {
    "verb": "GET",
    "path": "/providers/Microsoft.ADHybridHealthService/services/premiumCheck",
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
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "add": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "addsservices",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "listPremiumServices": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "addsservices/premiumCheck",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "configurationGet": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "configuration",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "configurationUpdate": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "configuration",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "configurationAdd": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "configuration",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "getDevOps": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "reports/DevOps/IsDevOps",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "listConnectors": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "service/servicemembers/connectors",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "servicesAdd": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "services",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  "listPremium": {
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "services/premiumCheck",
    "instancePath": "/providers/Microsoft.ADHybridHealthService/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService operations. Registered at `@swamp/azure/adhybridhealthservice/provider`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listConnectors",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "add": {
      description:
        "Onboards a service for a given tenant in Azure Active Directory Connect Health.",
      arguments: z.object({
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
        "serviceName": z.string().describe("The name of the service.")
          .nullish(),
        "signature": z.string().describe("The signature of the service.")
          .nullish(),
        "simpleProperties": z.unknown().describe(
          "List of service specific configuration properties.",
        ).nullish(),
        "tenantId": z.string().describe(
          "The id of the tenant to which the service is registered to.",
        ).nullish(),
        "type": z.string().describe(
          "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["add"], OPS["add"], "add", args, false),
    },
    "listPremiumServices": {
      description:
        "Gets the details of Active Directory Domain Services for a tenant having Azure AD Premium license and is onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listPremiumServices"],
          OPS["listPremiumServices"],
          "listPremiumServices",
          args,
          false,
        ),
    },
    "configurationGet": {
      description:
        "Gets the details of a tenant onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configurationGet"],
          OPS["configurationGet"],
          "configurationGet",
          args,
          false,
        ),
    },
    "configurationUpdate": {
      description:
        "Updates tenant properties for tenants onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({
        "tenantId": z.string().describe("The Id of the tenant.").nullish(),
        "aadLicense": z.string().describe(
          "The Azure Active Directory license of the tenant.",
        ).nullish(),
        "aadPremium": z.boolean().describe(
          "Indicate if the tenant has Azure Active Directory Premium license or not.",
        ).nullish(),
        "agentAutoUpdate": z.boolean().describe(
          "Indicates if the tenant is configured to automatically receive updates for Azure Active Directory Connect Health client side features.",
        ).nullish(),
        "alertSuppressionTimeInMins": z.number().int().describe(
          "The time in minutes after which an alert will be auto-suppressed.",
        ).nullish(),
        "consentedToMicrosoftDevOps": z.boolean().describe(
          "Indicates if the tenant data can be seen by Microsoft through Azure portal.",
        ).nullish(),
        "countryLetterCode": z.string().describe(
          "The country letter code of the tenant.",
        ).nullish(),
        "createdDate": z.string().describe(
          "The date, in UTC, when the tenant was onboarded to Azure Active Directory Connect Health.",
        ).nullish(),
        "devOpsTtl": z.string().describe(
          "The date and time, in UTC, till when the tenant data can be seen by Microsoft through Azure portal.",
        ).nullish(),
        "disabled": z.boolean().describe(
          "Indicates if the tenant is disabled in Azure Active Directory Connect Health.",
        ).nullish(),
        "disabledReason": z.number().int().describe(
          "The reason due to which the tenant was disabled in Azure Active Directory Connect Health.",
        ).nullish(),
        "globalAdminsEmail": z.array(z.string()).describe(
          "The list of global administrators for the tenant.",
        ).nullish(),
        "initialDomain": z.string().describe(
          "The initial domain of the tenant.",
        ).nullish(),
        "lastDisabled": z.string().describe(
          "The date and time, in UTC, when the tenant was last disabled in Azure Active Directory Connect Health.",
        ).nullish(),
        "lastVerified": z.string().describe(
          "The date and time, in UTC, when the tenant onboarding status in Azure Active Directory Connect Health was last verified.",
        ).nullish(),
        "onboardingAllowed": z.boolean().describe(
          "Indicates if the tenant is allowed to  onboard to Azure Active Directory Connect Health.",
        ).nullish(),
        "onboarded": z.boolean().describe(
          "Indicates if the tenant is already onboarded to Azure Active Directory Connect Health.",
        ).nullish(),
        "pksCertificate": z.unknown().describe(
          "The certificate associated with the tenant to onboard data to Azure Active Directory Connect Health.",
        ).nullish(),
        "privatePreviewTenant": z.boolean().describe(
          "Indicates if the tenant has signed up for private preview of Azure Active Directory Connect Health features.",
        ).nullish(),
        "tenantInQuarantine": z.boolean().describe(
          "Indicates if data collection for this tenant is disabled or not.",
        ).nullish(),
        "tenantName": z.string().describe("The name of the tenant.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configurationUpdate"],
          OPS["configurationUpdate"],
          "configurationUpdate",
          args,
          false,
        ),
    },
    "configurationAdd": {
      description:
        "Onboards a tenant in Azure Active Directory Connect Health.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configurationAdd"],
          OPS["configurationAdd"],
          "configurationAdd",
          args,
          false,
        ),
    },
    "getDevOps": {
      description: "Checks if the user is enabled for Dev Ops access.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getDevOps"],
          OPS["getDevOps"],
          "getDevOps",
          args,
          false,
        ),
    },
    "listConnectors": {
      description: "Gets the connector details for a service.",
      arguments: z.object({
        "serviceName": z.string().describe("Path parameter serviceName."),
        "serviceMemberId": z.string().describe(
          "Path parameter serviceMemberId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listConnectors"],
          OPS["listConnectors"],
          "listConnectors",
          args,
          false,
        ),
    },
    "servicesAdd": {
      description:
        "Onboards a service for a given tenant in Azure Active Directory Connect Health.",
      arguments: z.object({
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
        "serviceName": z.string().describe("The name of the service.")
          .nullish(),
        "signature": z.string().describe("The signature of the service.")
          .nullish(),
        "simpleProperties": z.unknown().describe(
          "List of service specific configuration properties.",
        ).nullish(),
        "tenantId": z.string().describe(
          "The id of the tenant to which the service is registered to.",
        ).nullish(),
        "type": z.string().describe(
          "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["servicesAdd"],
          OPS["servicesAdd"],
          "servicesAdd",
          args,
          false,
        ),
    },
    "listPremium": {
      description:
        "Gets the details of services for a tenant having Azure AD Premium license and is onboarded to Azure Active Directory Connect Health.",
      arguments: z.object({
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listPremium"],
          OPS["listPremium"],
          "listPremium",
          args,
          false,
        ),
    },
  },
};
