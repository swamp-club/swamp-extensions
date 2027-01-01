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

// Auto-generated extension model for @swamp/azure/newrelic-observability/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for NewRelic.Observability/monitors.
 *
 * A Monitor Resource by NewRelic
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}",
    "lro": true,
    "query": [
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/NewRelic.Observability/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "getMetricRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/getMetricRules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "getMetricStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/getMetricStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureResourceIds",
        "wire": "azureResourceIds",
      },
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "listAppServices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/listAppServices",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureResourceIds",
        "wire": "azureResourceIds",
      },
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "switchBilling": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/switchBilling",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureResourceId",
        "wire": "azureResourceId",
      },
      {
        "arg": "organizationId",
        "wire": "organizationId",
      },
      {
        "arg": "planData",
        "wire": "planData",
      },
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "listHosts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/listHosts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "vmIds",
        "wire": "vmIds",
      },
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "refreshIngestionKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/refreshIngestionKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
    ],
  },
  "listMonitoredResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "listLinkedResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/listLinkedResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
  "vmHostPayload": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/vmHostPayloads",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/linkSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceId",
        "wire": "saaSResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
    ],
  },
  "resubscribe": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/resubscribe",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "planId",
        "wire": "planId",
      },
      {
        "arg": "termId",
        "wire": "termId",
      },
      {
        "arg": "subscriptionIdArg",
        "wire": "subscriptionId",
      },
      {
        "arg": "resourceGroup",
        "wire": "resourceGroup",
      },
      {
        "arg": "organizationId",
        "wire": "organizationId",
      },
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
      {
        "arg": "offerId",
        "wire": "offerId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
    ],
  },
  "billingInfoGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/getBillingInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
    ],
  },
  "newRelicMonitorResourcesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/listConnectedPartnerResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "NewRelic.Observability",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-06-01",
        null,
      ],
      [
        "properties.saaSData",
        "2026-06-01",
        null,
      ],
      [
        "properties.saaSData.saaSResourceId",
        "2026-06-01",
        null,
      ],
      [
        "properties.subscriptionState",
        "2024-01-01",
        null,
      ],
      [
        "properties.saaSAzureSubscriptionStatus",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccountInfoInput = z.object({
  "accountId": z.string().describe("Account id").nullish(),
  "ingestionKey": z.string().meta({ sensitive: true }).describe(
    "Credential string.",
  ).nullish(),
  "region": z.string().describe("Region where New Relic account is present")
    .nullish(),
});

const OrganizationInfoInput = z.object({
  "organizationId": z.string().describe("Organization id").nullish(),
});

const NewRelicSingleSignOnPropertiesInput = z.object({
  "singleSignOnState": z.string().describe(
    "Single sign-on state Known values: Initial, Enable, Disable, Existing.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "The Id of the Enterprise App used for Single sign-on.",
  ).nullish(),
  "singleSignOnUrl": z.string().describe(
    "The login URL specific to this NewRelic Organization",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state Known values: Accepted, Creating, Updating, Deleting, Succeeded, Failed, Canceled, Deleted, NotSpecified.",
  ).nullish(),
});

const NewRelicAccountPropertiesInput = z.object({
  "userId": z.string().describe("User id").nullish(),
  "accountInfo": AccountInfoInput.describe("NewRelic Account Information")
    .nullish(),
  "organizationInfo": OrganizationInfoInput.describe(
    "NewRelic Organization Information",
  ).nullish(),
  "singleSignOnProperties": NewRelicSingleSignOnPropertiesInput.describe(
    "date when plan was applied",
  ).nullish(),
});

const UserInfoInput = z.object({
  "firstName": z.string().describe("First name").nullish(),
  "lastName": z.string().describe("Last name").nullish(),
  "emailAddress": z.string().describe(
    "Reusable representation of an email address",
  ).nullish(),
  "phoneNumber": z.string().describe("Contact phone number").nullish(),
  "country": z.string().describe("country if user").nullish(),
});

const PlanDataInput = z.object({
  "usageType": z.string().describe(
    "Different usage type like PAYG/COMMITTED. this could be enum Known values: PAYG, COMMITTED.",
  ).nullish(),
  "billingCycle": z.string().describe(
    "Different billing cycles like Monthly/Weekly.",
  ).nullish(),
  "planDetails": z.string().describe("plan id as published by NewRelic")
    .nullish(),
  "effectiveDate": z.string().describe("date when plan was applied").nullish(),
});

const SaaSDataInput = z.object({
  "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AccountInfoCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "ingestionKey": z.string().nullish(),
  "region": z.string().nullish(),
});

const OrganizationInfoCreate: z.ZodType = z.object({
  "organizationId": z.string().nullish(),
});

const NewRelicSingleSignOnPropertiesCreate: z.ZodType = z.object({
  "singleSignOnState": z.string().nullish(),
  "enterpriseAppId": z.string().nullish(),
  "singleSignOnUrl": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const NewRelicAccountPropertiesCreate: z.ZodType = z.object({
  "userId": z.string().nullish(),
  "accountInfo": AccountInfoCreate.nullish(),
  "organizationInfo": OrganizationInfoCreate.nullish(),
  "singleSignOnProperties": NewRelicSingleSignOnPropertiesCreate.nullish(),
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

const SaaSDataCreate: z.ZodType = z.object({
  "saaSResourceId": z.string().nullish(),
});

const MonitorPropertiesCreate: z.ZodType = z.object({
  "newRelicAccountProperties": NewRelicAccountPropertiesCreate.nullish(),
  "userInfo": UserInfoCreate.nullish(),
  "planData": PlanDataCreate.nullish(),
  "saaSData": SaaSDataCreate.nullish(),
  "orgCreationSource": z.string().nullish(),
  "accountCreationSource": z.string().nullish(),
  "subscriptionState": z.string().nullish(),
  "saaSAzureSubscriptionStatus": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const AccountInfoUpdate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "ingestionKey": z.string().nullish(),
  "region": z.string().nullish(),
});

const OrganizationInfoUpdate: z.ZodType = z.object({
  "organizationId": z.string().nullish(),
});

const NewRelicSingleSignOnPropertiesUpdate: z.ZodType = z.object({
  "singleSignOnState": z.string().nullish(),
  "enterpriseAppId": z.string().nullish(),
  "singleSignOnUrl": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const NewRelicAccountPropertiesUpdate: z.ZodType = z.object({
  "userId": z.string().nullish(),
  "accountInfo": AccountInfoUpdate.nullish(),
  "organizationInfo": OrganizationInfoUpdate.nullish(),
  "singleSignOnProperties": NewRelicSingleSignOnPropertiesUpdate.nullish(),
});

const UserInfoUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "country": z.string().nullish(),
});

const PlanDataUpdate: z.ZodType = z.object({
  "usageType": z.string().nullish(),
  "billingCycle": z.string().nullish(),
  "planDetails": z.string().nullish(),
  "effectiveDate": z.string().nullish(),
});

const SaaSDataUpdate: z.ZodType = z.object({
  "saaSResourceId": z.string().nullish(),
});

const NewRelicMonitorResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "newRelicAccountProperties": NewRelicAccountPropertiesUpdate.nullish(),
  "userInfo": UserInfoUpdate.nullish(),
  "planData": PlanDataUpdate.nullish(),
  "saaSData": SaaSDataUpdate.nullish(),
  "orgCreationSource": z.string().nullish(),
  "accountCreationSource": z.string().nullish(),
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
  "accountId": z.string().describe("Account id").nullish(),
  "ingestionKey": z.string().meta({ sensitive: true }).describe(
    "Credential string.",
  ).nullish(),
  "region": z.string().describe("Region where New Relic account is present")
    .nullish(),
});

const OrganizationInfo = z.looseObject({
  "organizationId": z.string().describe("Organization id").nullish(),
});

const NewRelicSingleSignOnProperties = z.looseObject({
  "singleSignOnState": z.string().describe("Single sign-on state").nullish(),
  "enterpriseAppId": z.string().describe(
    "The Id of the Enterprise App used for Single sign-on.",
  ).nullish(),
  "singleSignOnUrl": z.string().describe(
    "The login URL specific to this NewRelic Organization",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
});

const NewRelicAccountProperties = z.looseObject({
  "userId": z.string().describe("User id").nullish(),
  "accountInfo": AccountInfo.describe("NewRelic Account Information").nullish(),
  "organizationInfo": OrganizationInfo.describe(
    "NewRelic Organization Information",
  ).nullish(),
  "singleSignOnProperties": NewRelicSingleSignOnProperties.describe(
    "date when plan was applied",
  ).nullish(),
});

const UserInfo = z.looseObject({
  "firstName": z.string().describe("First name").nullish(),
  "lastName": z.string().describe("Last name").nullish(),
  "emailAddress": z.string().describe(
    "Reusable representation of an email address",
  ).nullish(),
  "phoneNumber": z.string().describe("Contact phone number").nullish(),
  "country": z.string().describe("country if user").nullish(),
});

const PlanData = z.looseObject({
  "usageType": z.string().describe(
    "Different usage type like PAYG/COMMITTED. this could be enum",
  ).nullish(),
  "billingCycle": z.string().describe(
    "Different billing cycles like Monthly/Weekly.",
  ).nullish(),
  "planDetails": z.string().describe("plan id as published by NewRelic")
    .nullish(),
  "effectiveDate": z.string().describe("date when plan was applied").nullish(),
});

const SaaSData = z.looseObject({
  "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
});

const MonitorProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State of the resource")
    .nullish(),
  "monitoringStatus": z.string().describe("MonitoringStatus of the resource")
    .nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "NewRelic Organization properties of the resource",
  ).nullish(),
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "newRelicAccountProperties": NewRelicAccountProperties.describe(
    "MarketplaceSubscriptionStatus of the resource",
  ).nullish(),
  "userInfo": UserInfo.describe("User Info").nullish(),
  "planData": PlanData.describe("Plan details").nullish(),
  "saaSData": SaaSData.describe("SaaS details").nullish(),
  "liftrResourceCategory": z.string().describe("Liftr resource category")
    .nullish(),
  "liftrResourcePreference": z.number().int().describe(
    "Liftr resource preference. The priority of the resource.",
  ).nullish(),
  "orgCreationSource": z.string().describe("Source of org creation").nullish(),
  "accountCreationSource": z.string().describe("Source of account creation")
    .nullish(),
  "subscriptionState": z.string().describe(
    "State of the Azure Subscription containing the monitor resource",
  ).nullish(),
  "saaSAzureSubscriptionStatus": z.string().describe(
    "Status of Azure Subscription where Marketplace SaaS is located.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NewRelicMonitorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Monitors resource").nullish(),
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
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitorPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NewRelicMonitorResourceUpdatePropertiesUpdate.nullish(),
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
    "newRelicAccountProperties": NewRelicAccountPropertiesInput.describe(
      "MarketplaceSubscriptionStatus of the resource",
    ).nullish(),
    "userInfo": UserInfoInput.describe("User Info").nullish(),
    "planData": PlanDataInput.describe("Plan details").nullish(),
    "saaSData": SaaSDataInput.describe("SaaS details").nullish(),
    "orgCreationSource": z.string().describe(
      "Source of org creation Known values: LIFTR, NEWRELIC.",
    ).nullish(),
    "accountCreationSource": z.string().describe(
      "Source of account creation Known values: LIFTR, NEWRELIC.",
    ).nullish(),
    "subscriptionState": z.string().describe(
      "State of the Azure Subscription containing the monitor resource",
    ).nullish(),
    "saaSAzureSubscriptionStatus": z.string().describe(
      "Status of Azure Subscription where Marketplace SaaS is located.",
    ).nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for NewRelic.Observability/monitors. Registered at `@swamp/azure/newrelic-observability/monitor`. */
export const model = {
  type: "@swamp/azure/newrelic-observability/monitor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
      description: "NewRelic.Observability/monitors as last read from Azure",
      schema: NewRelicMonitorResource,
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
      schema: NewRelicMonitorResource,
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
      description:
        "Retrieves the properties and configuration details of a specific New Relic monitor resource, providing insight into its setup and status",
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
      description:
        "Updates an existing New Relic monitor resource from your Azure subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing New Relic monitor resource from your Azure subscription, removing the integration and stopping the observability of your Azure resources through New Relic",
      arguments: z.object({
        "userEmail": z.string().describe("User Email."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getMetricRules": {
      description:
        "Retrieves the metric rules that are configured in the New Relic monitor resource",
      arguments: z.object({
        "userEmail": z.string().describe(
          "Reusable representation of an email address",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMetricRules"],
          "getMetricRules",
          args,
          false,
        ),
    },
    "getMetricStatus": {
      description:
        "Retrieves the metric status that are configured in the New Relic monitor resource",
      arguments: z.object({
        "azureResourceIds": z.array(z.string()).describe("Azure resource IDs")
          .nullish(),
        "userEmail": z.string().describe(
          "Reusable representation of an email address",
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
        "Lists the app service resources currently being monitored by the New Relic resource, helping you understand which app services are under monitoring",
      arguments: z.object({
        "azureResourceIds": z.array(z.string()).describe("Azure resource IDs")
          .nullish(),
        "userEmail": z.string().describe(
          "Reusable representation of an email address",
        ).nullish(),
      }),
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
    "switchBilling": {
      description:
        "Switches the billing for the New Relic Monitor resource to be billed by Azure Marketplace",
      arguments: z.object({
        "azureResourceId": z.string().describe("Azure resource Id").nullish(),
        "organizationId": z.string().describe("Organization id").nullish(),
        "planData": PlanDataInput.describe("Plan details").nullish(),
        "userEmail": z.string().describe(
          "Reusable representation of an email address",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["switchBilling"],
          "switchBilling",
          args,
          true,
          "secretResult",
        ),
    },
    "listHosts": {
      description:
        "Lists all VM resources currently being monitored by the New Relic monitor resource, helping you manage observability",
      arguments: z.object({
        "vmIds": z.array(z.string()).describe("VM resource IDs").nullish(),
        "userEmail": z.string().describe(
          "Reusable representation of an email address",
        ).nullish(),
      }),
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
    "refreshIngestionKey": {
      description:
        "Refreshes the ingestion key for all monitors linked to the same account associated to the underlying monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshIngestionKey"],
          "refreshIngestionKey",
          args,
          true,
        ),
    },
    "listMonitoredResources": {
      description:
        "Lists all Azure resources that are currently being monitored by the specified New Relic monitor resource, providing insight into the coverage of your observability setup",
      arguments: z.object({}),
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
    "listLinkedResources": {
      description:
        "Lists all Azure resources that are linked to the same New Relic organization as the specified monitor resource, helping you understand the scope of integration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLinkedResources"],
          "listLinkedResources",
          args,
          false,
        ),
    },
    "vmHostPayload": {
      description:
        "Returns the payload that needs to be passed in the request body for installing the New Relic agent on a VM, providing the necessary configuration details",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vmHostPayload"],
          "vmHostPayload",
          args,
          true,
        ),
    },
    "latestLinkedSaaS": {
      description:
        "Returns the latest SaaS linked to the newrelic organization of the underlying monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["latestLinkedSaaS"],
          "latestLinkedSaaS",
          args,
          true,
        ),
    },
    "linkSaaS": {
      description:
        "Links a new SaaS to the newrelic organization of the underlying monitor.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkSaaS"],
          "linkSaaS",
          args,
          true,
          "secretResult",
        ),
    },
    "resubscribe": {
      description:
        "Resubscribes the New Relic organization associated with the monitor resource so that billing resumes through Azure Marketplace.",
      arguments: z.object({
        "planId": z.string().describe(
          "Newly selected plan Id to create the new Marketplace subscription for Resubscribe",
        ).nullish(),
        "termId": z.string().describe(
          "Newly selected term Id to create the new Marketplace subscription for Resubscribe",
        ).nullish(),
        "subscriptionIdArg": z.string().describe(
          "Newly selected Azure Subscription Id in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
        "resourceGroup": z.string().describe(
          "Newly selected Azure resource group in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
        "organizationId": z.string().describe(
          "Organization Id of the NewRelic Organization that needs to be resubscribed",
        ).nullish(),
        "publisherId": z.string().describe(
          "Publisher Id of the NewRelic offer that needs to be resubscribed",
        ).nullish(),
        "offerId": z.string().describe(
          "Offer Id of the NewRelic offer that needs to be resubscribed",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resubscribe"],
          "resubscribe",
          args,
          true,
          "secretResult",
        ),
    },
    "billingInfoGet": {
      description: "A synchronous resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingInfoGet"],
          "billingInfoGet",
          args,
          true,
        ),
    },
    "newRelicMonitorResourcesList": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["newRelicMonitorResourcesList"],
          "newRelicMonitorResourcesList",
          args,
          false,
        ),
    },
  },
};
