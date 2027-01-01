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

// Auto-generated extension model for @swamp/azure/dynatrace-observability/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Dynatrace.Observability/monitors.
 *
 * Dynatrace Monitor Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "list:listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Dynatrace.Observability/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "listMonitoredResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/listMonitoredResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "monitoredResourceIds",
        "wire": "monitoredResourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "getVMHostPayload": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/getVMHostPayload",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "manageAgentInstallation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/manageAgentInstallation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "manageAgentInstallationList",
        "wire": "manageAgentInstallationList",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-24",
    ],
  },
  "listHosts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/listHosts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "getMetricStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/getMetricStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "monitoredResourceIds",
        "wire": "monitoredResourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
    ],
  },
  "listAppServices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/listAppServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "upgradePlan": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/upgradePlan",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "planData",
        "wire": "planData",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-24",
    ],
  },
  "getSSODetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/getSSODetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "userPrincipal",
        "wire": "userPrincipal",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "listLinkableEnvironments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/listLinkableEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "userPrincipal",
        "wire": "userPrincipal",
      },
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
  "getAccountCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/getAccountCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01-preview",
      "2021-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Dynatrace.Observability",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "name",
    },
    "knownApiVersions": [
      "2024-04-24",
      "2023-04-27",
      "2021-09-01-preview",
      "2021-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-24",
        null,
      ],
      [
        "properties.marketplaceSaasAutoRenew",
        "2024-04-24",
        null,
      ],
      [
        "properties.dynatraceEnvironmentProperties.accountInfo.companyName",
        "2024-04-24",
        null,
      ],
      [
        "properties.dynatraceEnvironmentProperties.environmentInfo.ingestionKey",
        "2024-04-24",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccountInfoInput = z.object({
  "accountId": z.string().describe(
    "Account Id of the account this environment is linked to",
  ).nullish(),
  "regionId": z.string().describe("Region in which the account is created")
    .nullish(),
  "companyName": z.string().describe("Name of the customer account / company")
    .nullish(),
});

const EnvironmentInfoInput = z.object({
  "environmentId": z.string().describe("Id of the environment created")
    .nullish(),
  "ingestionKey": z.string().meta({ sensitive: true }).describe(
    "Ingestion key of the environment",
  ).nullish(),
  "logsIngestionEndpoint": z.string().describe(
    "Ingestion endpoint used for sending logs",
  ).nullish(),
  "landingURL": z.string().describe("Landing URL for Dynatrace environment")
    .nullish(),
});

const DynatraceSingleSignOnPropertiesInput = z.object({
  "singleSignOnState": z.string().describe(
    "State of Single Sign On Known values: Initial, Enable, Disable, Existing.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "Version of the Dynatrace agent installed on the VM.",
  ).nullish(),
  "singleSignOnUrl": z.string().describe(
    "The login URL specific to this Dynatrace Environment",
  ).nullish(),
  "aadDomains": z.array(z.string()).describe(
    "array of Aad(azure active directory) domains",
  ).nullish(),
});

const DynatraceEnvironmentPropertiesInput = z.object({
  "userId": z.string().describe("User id").nullish(),
  "accountInfo": AccountInfoInput.describe("Dynatrace Account Information")
    .nullish(),
  "environmentInfo": EnvironmentInfoInput.describe(
    "Dynatrace Environment Information",
  ).nullish(),
  "singleSignOnProperties": DynatraceSingleSignOnPropertiesInput.describe(
    "The details of a Dynatrace single sign-on.",
  ).nullish(),
});

const UserInfoInput = z.object({
  "firstName": z.string().describe("First Name of the user").nullish(),
  "lastName": z.string().describe("Last Name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Dynatrace for contacting them if needed",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by Dynatrace for contacting them if needed",
  ).nullish(),
  "country": z.string().describe("Country of the user").nullish(),
});

const PlanDataInput = z.object({
  "usageType": z.string().describe(
    "different usage type like PAYG/COMMITTED. this could be enum",
  ).nullish(),
  "billingCycle": z.string().describe(
    "different billing cycles like MONTHLY/WEEKLY. this could be enum",
  ).nullish(),
  "planDetails": z.string().describe("plan id as published by Dynatrace")
    .nullish(),
  "effectiveDate": z.string().describe("date when plan was applied").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const AccountInfoCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "regionId": z.string().nullish(),
  "companyName": z.string().nullish(),
});

const EnvironmentInfoCreate: z.ZodType = z.object({
  "environmentId": z.string().nullish(),
  "ingestionKey": z.string().nullish(),
  "logsIngestionEndpoint": z.string().nullish(),
  "landingURL": z.string().nullish(),
});

const DynatraceSingleSignOnPropertiesCreate: z.ZodType = z.object({
  "singleSignOnState": z.string().nullish(),
  "enterpriseAppId": z.string().nullish(),
  "singleSignOnUrl": z.string().nullish(),
  "aadDomains": z.array(z.string()).nullish(),
});

const DynatraceEnvironmentPropertiesCreate: z.ZodType = z.object({
  "userId": z.string().nullish(),
  "accountInfo": AccountInfoCreate.nullish(),
  "environmentInfo": EnvironmentInfoCreate.nullish(),
  "singleSignOnProperties": DynatraceSingleSignOnPropertiesCreate.nullish(),
});

const UserInfoCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "country": z.string().nullish(),
});

const PlanDataCreate: z.ZodType = z.object({
  "usageType": z.string().nullish(),
  "billingCycle": z.string().nullish(),
  "planDetails": z.string().nullish(),
  "effectiveDate": z.string().nullish(),
});

const MonitorPropertiesCreate: z.ZodType = z.object({
  "monitoringStatus": z.string().nullish(),
  "marketplaceSubscriptionStatus": z.string().nullish(),
  "marketplaceSaasAutoRenew": z.string().nullish(),
  "dynatraceEnvironmentProperties": DynatraceEnvironmentPropertiesCreate
    .nullish(),
  "userInfo": UserInfoCreate.nullish(),
  "planData": PlanDataCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const PlanDataUpdate: z.ZodType = z.object({
  "usageType": z.string().nullish(),
  "billingCycle": z.string().nullish(),
  "planDetails": z.string().nullish(),
  "effectiveDate": z.string().nullish(),
});

const MonitorUpdatePropertiesUpdate: z.ZodType = z.object({
  "planData": PlanDataUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ManageAgentListInput = z.object({
  "id": z.string().describe(
    "The ARM id of the resource to install/uninstall agent.",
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

const AccountInfo = z.looseObject({
  "accountId": z.string().describe(
    "Account Id of the account this environment is linked to",
  ).nullish(),
  "regionId": z.string().describe("Region in which the account is created")
    .nullish(),
  "companyName": z.string().describe("Name of the customer account / company")
    .nullish(),
});

const EnvironmentInfo = z.looseObject({
  "environmentId": z.string().describe("Id of the environment created")
    .nullish(),
  "ingestionKey": z.string().meta({ sensitive: true }).describe(
    "Ingestion key of the environment",
  ).nullish(),
  "logsIngestionEndpoint": z.string().describe(
    "Ingestion endpoint used for sending logs",
  ).nullish(),
  "landingURL": z.string().describe("Landing URL for Dynatrace environment")
    .nullish(),
});

const DynatraceSingleSignOnProperties = z.looseObject({
  "singleSignOnState": z.string().describe("State of Single Sign On").nullish(),
  "enterpriseAppId": z.string().describe(
    "Version of the Dynatrace agent installed on the VM.",
  ).nullish(),
  "singleSignOnUrl": z.string().describe(
    "The login URL specific to this Dynatrace Environment",
  ).nullish(),
  "aadDomains": z.array(z.string()).describe(
    "array of Aad(azure active directory) domains",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const DynatraceEnvironmentProperties = z.looseObject({
  "userId": z.string().describe("User id").nullish(),
  "accountInfo": AccountInfo.describe("Dynatrace Account Information")
    .nullish(),
  "environmentInfo": EnvironmentInfo.describe(
    "Dynatrace Environment Information",
  ).nullish(),
  "singleSignOnProperties": DynatraceSingleSignOnProperties.describe(
    "The details of a Dynatrace single sign-on.",
  ).nullish(),
});

const UserInfo = z.looseObject({
  "firstName": z.string().describe("First Name of the user").nullish(),
  "lastName": z.string().describe("Last Name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Dynatrace for contacting them if needed",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by Dynatrace for contacting them if needed",
  ).nullish(),
  "country": z.string().describe("Country of the user").nullish(),
});

const PlanData = z.looseObject({
  "usageType": z.string().describe(
    "different usage type like PAYG/COMMITTED. this could be enum",
  ).nullish(),
  "billingCycle": z.string().describe(
    "different billing cycles like MONTHLY/WEEKLY. this could be enum",
  ).nullish(),
  "planDetails": z.string().describe("plan id as published by Dynatrace")
    .nullish(),
  "effectiveDate": z.string().describe("date when plan was applied").nullish(),
});

const MonitorProperties = z.looseObject({
  "monitoringStatus": z.string().describe("Status of the monitor.").nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace subscription status.",
  ).nullish(),
  "marketplaceSaasAutoRenew": z.string().describe(
    "Marketplace resource autorenew flag",
  ).nullish(),
  "dynatraceEnvironmentProperties": DynatraceEnvironmentProperties.describe(
    "Properties of the Dynatrace environment.",
  ).nullish(),
  "userInfo": UserInfo.describe("User info.").nullish(),
  "planData": PlanData.describe("Billing plan information.").nullish(),
  "liftrResourceCategory": z.string().describe("Liftr Resource category.")
    .nullish(),
  "liftrResourcePreference": z.number().int().describe(
    "The priority of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "tenantId": z.string().describe(
    "The Active Directory tenant id of the principal.",
  ).nullish(),
  "principalId": z.string().describe(
    "The active directory identifier of this principal.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const MonitorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Monitor resource name").nullish(),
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
  "properties": MonitorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": IdentityProperties.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitorPropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MonitorUpdatePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the monitor (path parameter monitorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "monitoringStatus": z.string().describe(
      "Status of the monitor. Known values: Enabled, Disabled.",
    ).nullish(),
    "marketplaceSubscriptionStatus": z.string().describe(
      "Marketplace subscription status. Known values: Active, Suspended, Unsubscribed.",
    ).nullish(),
    "marketplaceSaasAutoRenew": z.string().describe(
      "Marketplace resource autorenew flag Known values: On, Off.",
    ).nullish(),
    "dynatraceEnvironmentProperties": DynatraceEnvironmentPropertiesInput
      .describe("Properties of the Dynatrace environment.").nullish(),
    "userInfo": UserInfoInput.describe("User info.").nullish(),
    "planData": PlanDataInput.describe("Billing plan information.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: SystemAssigned, UserAssigned, SystemAndUserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.union([
      z.record(z.string(), UserAssignedIdentityInput.nullable()),
      z.record(z.string(), UserAssignedIdentityInput.nullable().nullable()),
    ]).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Dynatrace.Observability/monitors. Registered at `@swamp/azure/dynatrace-observability/monitor`. */
export const model = {
  type: "@swamp/azure/dynatrace-observability/monitor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: getAccountCredentials",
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
      description: "Dynatrace.Observability/monitors as last read from Azure",
      schema: MonitorResource,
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
      description: "A monitor found by list, named from its ARM ID",
      schema: MonitorResource,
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
    create: {
      description:
        "Create the monitor, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MonitorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MonitorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MonitorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscriptionId.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscriptionId"])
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
    "listMonitoredResources": {
      description:
        "List the resources currently being monitored by the Dynatrace monitor resource.",
      arguments: z.object({
        "monitoredResourceIds": z.array(z.string()).describe(
          "List of azure resource Id of monitored resources for which we get the log status",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMonitoredResources"],
          "listMonitoredResources",
          args,
          false,
        ),
    },
    "getVMHostPayload": {
      description:
        "Returns the payload that needs to be passed in the request body for installing Dynatrace agent on a VM.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVMHostPayload"],
          "getVMHostPayload",
          args,
          false,
          "secretResult",
        ),
    },
    "manageAgentInstallation": {
      description:
        "Performs Dynatrace agent install/uninstall action through the Azure Dynatrace resource on the provided list of resources.",
      arguments: z.object({
        "manageAgentInstallationList": z.array(ManageAgentListInput).describe(
          "The list of resources.",
        ).nullish(),
        "action": z.string().describe(
          "Install/Uninstall action. Known values: Install, Uninstall.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["manageAgentInstallation"],
          "manageAgentInstallation",
          args,
          true,
        ),
    },
    "listHosts": {
      description:
        "List the VM/VMSS resources currently being monitored by the Dynatrace resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHosts"],
          "listHosts",
          args,
          false,
        ),
    },
    "getMetricStatus": {
      description: "Get metric status",
      arguments: z.object({
        "monitoredResourceIds": z.array(z.string()).describe(
          "List of azure resource Id of monitored resources for which we get the metric status",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMetricStatus"],
          "getMetricStatus",
          args,
          false,
        ),
    },
    "listAppServices": {
      description:
        "Gets list of App Services with Dynatrace PaaS OneAgent enabled",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAppServices"],
          "listAppServices",
          args,
          false,
        ),
    },
    "upgradePlan": {
      description: "Upgrades the billing Plan for Dynatrace monitor resource.",
      arguments: z.object({
        "planData": PlanDataInput.describe("The new Billing plan information.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradePlan"],
          "upgradePlan",
          args,
          true,
        ),
    },
    "getSSODetails": {
      description: "Gets the SSO configuration details from the partner.",
      arguments: z.object({
        "userPrincipal": z.string().describe("user principal id of the user")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSSODetails"],
          "getSSODetails",
          args,
          false,
        ),
    },
    "listLinkableEnvironments": {
      description:
        "Gets all the Dynatrace environments that a user can link a azure resource to",
      arguments: z.object({
        "tenantId": z.string().describe(
          "Tenant Id of the user in which they want to link the environment",
        ).nullish(),
        "userPrincipal": z.string().describe("user principal id of the user")
          .nullish(),
        "region": z.string().describe(
          "Azure region in which we want to link the environment",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLinkableEnvironments"],
          "listLinkableEnvironments",
          args,
          false,
        ),
    },
    "getAccountCredentials": {
      description: "Gets the user account credentials for a Monitor",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAccountCredentials"],
          "getAccountCredentials",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
