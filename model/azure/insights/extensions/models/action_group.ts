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

// Auto-generated extension model for @swamp/azure/insights/action-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/actionGroups.
 *
 * An action group resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "list:listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/actionGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
  "createNotificationsAtActionGroupResourceLevel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/createNotifications",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "alertType",
        "wire": "alertType",
      },
      {
        "arg": "emailReceivers",
        "wire": "emailReceivers",
      },
      {
        "arg": "smsReceivers",
        "wire": "smsReceivers",
      },
      {
        "arg": "webhookReceivers",
        "wire": "webhookReceivers",
      },
      {
        "arg": "itsmReceivers",
        "wire": "itsmReceivers",
      },
      {
        "arg": "azureAppPushReceivers",
        "wire": "azureAppPushReceivers",
      },
      {
        "arg": "automationRunbookReceivers",
        "wire": "automationRunbookReceivers",
      },
      {
        "arg": "voiceReceivers",
        "wire": "voiceReceivers",
      },
      {
        "arg": "logicAppReceivers",
        "wire": "logicAppReceivers",
      },
      {
        "arg": "azureFunctionReceivers",
        "wire": "azureFunctionReceivers",
      },
      {
        "arg": "armRoleReceivers",
        "wire": "armRoleReceivers",
      },
      {
        "arg": "eventHubReceivers",
        "wire": "eventHubReceivers",
      },
      {
        "arg": "incidentReceivers",
        "wire": "incidentReceivers",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2021-09-01",
    ],
  },
  "getTestNotificationsAtActionGroupResourceLevel": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/notificationStatus/{notificationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2021-09-01",
    ],
    "pathArgs": {
      "notificationId": "notificationId",
    },
  },
  "enableReceiver": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/subscribe",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "receiverName",
        "wire": "receiverName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "actionGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "actionGroupName": "name",
    },
    "knownApiVersions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
      "2019-06-01",
      "2019-03-01",
      "2018-09-01",
      "2018-03-01",
      "2017-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.emailReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.webhookReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.webhookReceivers[].useAadAuth",
        "2019-06-01",
        null,
      ],
      [
        "properties.webhookReceivers[].objectId",
        "2019-06-01",
        null,
      ],
      [
        "properties.webhookReceivers[].identifierUri",
        "2019-06-01",
        null,
      ],
      [
        "properties.webhookReceivers[].tenantId",
        "2019-06-01",
        null,
      ],
      [
        "properties.webhookReceivers[].managedIdentity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.automationRunbookReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.automationRunbookReceivers[].managedIdentity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.voiceReceivers",
        "2018-03-01",
        null,
      ],
      [
        "properties.voiceReceivers[].name",
        "2018-03-01",
        null,
      ],
      [
        "properties.voiceReceivers[].countryCode",
        "2018-03-01",
        null,
      ],
      [
        "properties.voiceReceivers[].phoneNumber",
        "2018-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers",
        "2018-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers[].name",
        "2018-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers[].resourceId",
        "2018-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers[].callbackUrl",
        "2018-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.logicAppReceivers[].managedIdentity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.azureFunctionReceivers",
        "2018-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].name",
        "2018-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].functionAppResourceId",
        "2018-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].functionName",
        "2018-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].httpTriggerUrl",
        "2018-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.azureFunctionReceivers[].managedIdentity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.armRoleReceivers",
        "2018-09-01",
        null,
      ],
      [
        "properties.armRoleReceivers[].name",
        "2018-09-01",
        null,
      ],
      [
        "properties.armRoleReceivers[].roleId",
        "2018-09-01",
        null,
      ],
      [
        "properties.armRoleReceivers[].useCommonAlertSchema",
        "2019-03-01",
        null,
      ],
      [
        "properties.eventHubReceivers",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].name",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].eventHubNameSpace",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].eventHubName",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].useCommonAlertSchema",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].tenantId",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].subscriptionId",
        "2021-09-01",
        null,
      ],
      [
        "properties.eventHubReceivers[].managedIdentity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].name",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].connection",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].connection.name",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].connection.id",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].incidentManagementService",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.incidentReceivers[].mappings",
        "2023-09-01-preview",
        null,
      ],
      [
        "identity",
        "2024-10-01-preview",
        null,
      ],
      [
        "identity.type",
        "2024-10-01-preview",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EmailReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the email receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe("The email address of this receiver."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const SmsReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the SMS receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the SMS receiver."),
  "phoneNumber": z.string().describe("The phone number of the SMS receiver."),
});

const WebhookReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the webhook receiver. Names must be unique across all receivers within an action group.",
  ),
  "serviceUri": z.string().describe("The URI where webhooks should be sent."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "useAadAuth": z.boolean().describe(
    "Indicates whether or not use AAD authentication.",
  ).nullish(),
  "objectId": z.string().describe(
    "Indicates the webhook app object Id for aad auth.",
  ).nullish(),
  "identifierUri": z.string().describe(
    "Indicates the identifier uri for aad auth.",
  ).nullish(),
  "tenantId": z.string().describe("Indicates the tenant id for aad auth.")
    .nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const ItsmReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Itsm receiver. Names must be unique across all receivers within an action group.",
  ),
  "workspaceId": z.string().describe("OMS LA instance identifier."),
  "connectionId": z.string().describe(
    "Unique identification of ITSM connection among multiple defined in above workspace.",
  ),
  "ticketConfiguration": z.string().describe(
    "JSON blob for the configurations of the ITSM action. CreateMultipleWorkItems option will be part of this blob as well.",
  ),
  "region": z.string().describe(
    "Region in which workspace resides. Supported values:'centralindia','japaneast','southeastasia','australiasoutheast','uksouth','westcentralus','canadacentral','eastus','westeurope'",
  ),
});

const AzureAppPushReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
  ),
});

const AutomationRunbookReceiverInput = z.object({
  "automationAccountId": z.string().describe(
    "The Azure automation account Id which holds this runbook and authenticate to Azure resource.",
  ),
  "runbookName": z.string().describe("The name for this runbook."),
  "webhookResourceId": z.string().describe(
    "The resource id for webhook linked to this runbook.",
  ),
  "isGlobalRunbook": z.boolean().describe(
    "Indicates whether this instance is global runbook.",
  ),
  "name": z.string().describe("Indicates name of the webhook.").nullish(),
  "serviceUri": z.string().describe("The URI where webhooks should be sent.")
    .nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const VoiceReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the voice receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the voice receiver."),
  "phoneNumber": z.string().describe("The phone number of the voice receiver."),
});

const LogicAppReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the logic app receiver. Names must be unique across all receivers within an action group.",
  ),
  "resourceId": z.string().describe(
    "The azure resource id of the logic app receiver.",
  ),
  "callbackUrl": z.string().describe(
    "The callback url where http request sent to.",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const AzureFunctionReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the azure function receiver. Names must be unique across all receivers within an action group.",
  ),
  "functionAppResourceId": z.string().describe(
    "The azure resource id of the function app.",
  ),
  "functionName": z.string().describe("The function name in the function app."),
  "httpTriggerUrl": z.string().describe(
    "The http trigger url where http request sent to.",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const ArmRoleReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the arm role receiver. Names must be unique across all receivers within an action group.",
  ),
  "roleId": z.string().describe("The arm role id."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const EventHubReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Event hub receiver. Names must be unique across all receivers within an action group.",
  ),
  "eventHubNameSpace": z.string().describe("The Event Hub namespace"),
  "eventHubName": z.string().describe(
    "The name of the specific Event Hub queue",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant Id for the subscription containing this event hub",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The Id for the subscription containing this event hub",
  ),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const IncidentServiceConnectionInput = z.object({
  "name": z.string().describe("The name of the connection."),
  "id": z.string().describe(
    "GUID value representing the connection ID for the incident management service.",
  ),
});

const IncidentReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Incident receiver. Names must be unique across all receivers within an action group.",
  ),
  "connection": IncidentServiceConnectionInput.describe(
    "The incident service connection",
  ),
  "incidentManagementService": z.string().describe(
    "The incident management service type Known values: Icm.",
  ),
  "mappings": z.record(z.string(), z.string().nullable()).describe(
    "Field mappings for the incident service",
  ),
});

const ActionGroupInput = z.object({
  "groupShortName": z.string().describe(
    "The short name of the action group. This will be used in SMS messages.",
  ),
  "enabled": z.boolean().describe(
    "Indicates whether this action group is enabled. If an action group is not enabled, then none of its receivers will receive communications.",
  ),
  "emailReceivers": z.array(EmailReceiverInput).describe(
    "The list of email receivers that are part of this action group.",
  ).nullish(),
  "smsReceivers": z.array(SmsReceiverInput).describe(
    "The list of SMS receivers that are part of this action group.",
  ).nullish(),
  "webhookReceivers": z.array(WebhookReceiverInput).describe(
    "The list of webhook receivers that are part of this action group.",
  ).nullish(),
  "itsmReceivers": z.array(ItsmReceiverInput).describe(
    "The list of ITSM receivers that are part of this action group.",
  ).nullish(),
  "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
    "The list of AzureAppPush receivers that are part of this action group.",
  ).nullish(),
  "automationRunbookReceivers": z.array(AutomationRunbookReceiverInput)
    .describe(
      "The list of AutomationRunbook receivers that are part of this action group.",
    ).nullish(),
  "voiceReceivers": z.array(VoiceReceiverInput).describe(
    "The list of voice receivers that are part of this action group.",
  ).nullish(),
  "logicAppReceivers": z.array(LogicAppReceiverInput).describe(
    "The list of logic app receivers that are part of this action group.",
  ).nullish(),
  "azureFunctionReceivers": z.array(AzureFunctionReceiverInput).describe(
    "The list of azure function receivers that are part of this action group.",
  ).nullish(),
  "armRoleReceivers": z.array(ArmRoleReceiverInput).describe(
    "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
  ).nullish(),
  "eventHubReceivers": z.array(EventHubReceiverInput).describe(
    "The list of event hub receivers that are part of this action group.",
  ).nullish(),
  "incidentReceivers": z.array(IncidentReceiverInput).describe(
    "The list of incident receivers that are part of this action group.",
  ).nullish(),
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

const EmailReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
});

const SmsReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "countryCode": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const WebhookReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceUri": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
  "useAadAuth": z.boolean().nullish(),
  "objectId": z.string().nullish(),
  "identifierUri": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "managedIdentity": z.string().nullish(),
});

const ItsmReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "workspaceId": z.string().nullish(),
  "connectionId": z.string().nullish(),
  "ticketConfiguration": z.string().nullish(),
  "region": z.string().nullish(),
});

const AzureAppPushReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "emailAddress": z.string().nullish(),
});

const AutomationRunbookReceiverCreate: z.ZodType = z.object({
  "automationAccountId": z.string().nullish(),
  "runbookName": z.string().nullish(),
  "webhookResourceId": z.string().nullish(),
  "isGlobalRunbook": z.boolean().nullish(),
  "name": z.string().nullish(),
  "serviceUri": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
  "managedIdentity": z.string().nullish(),
});

const VoiceReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "countryCode": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const LogicAppReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "callbackUrl": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
  "managedIdentity": z.string().nullish(),
});

const AzureFunctionReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "functionAppResourceId": z.string().nullish(),
  "functionName": z.string().nullish(),
  "httpTriggerUrl": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
  "managedIdentity": z.string().nullish(),
});

const ArmRoleReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "roleId": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
});

const EventHubReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "eventHubNameSpace": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "useCommonAlertSchema": z.boolean().nullish(),
  "tenantId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "managedIdentity": z.string().nullish(),
});

const IncidentServiceConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
});

const IncidentReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "connection": IncidentServiceConnectionCreate.nullish(),
  "incidentManagementService": z.string().nullish(),
  "mappings": z.record(z.string(), z.string().nullable()).nullish(),
});

const ActionGroupCreate: z.ZodType = z.object({
  "groupShortName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "emailReceivers": z.array(EmailReceiverCreate).nullish(),
  "smsReceivers": z.array(SmsReceiverCreate).nullish(),
  "webhookReceivers": z.array(WebhookReceiverCreate).nullish(),
  "itsmReceivers": z.array(ItsmReceiverCreate).nullish(),
  "azureAppPushReceivers": z.array(AzureAppPushReceiverCreate).nullish(),
  "automationRunbookReceivers": z.array(AutomationRunbookReceiverCreate)
    .nullish(),
  "voiceReceivers": z.array(VoiceReceiverCreate).nullish(),
  "logicAppReceivers": z.array(LogicAppReceiverCreate).nullish(),
  "azureFunctionReceivers": z.array(AzureFunctionReceiverCreate).nullish(),
  "armRoleReceivers": z.array(ArmRoleReceiverCreate).nullish(),
  "eventHubReceivers": z.array(EventHubReceiverCreate).nullish(),
  "incidentReceivers": z.array(IncidentReceiverCreate).nullish(),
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

const ActionGroupPatchUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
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

const EmailReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the email receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "emailAddress": z.string().describe("The email address of this receiver.")
    .nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "status": z.string().describe("The receiver status of the e-mail.").nullish(),
});

const SmsReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the SMS receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "countryCode": z.string().describe("The country code of the SMS receiver.")
    .nullish(),
  "phoneNumber": z.string().describe("The phone number of the SMS receiver.")
    .nullish(),
  "status": z.string().describe("The status of the receiver.").nullish(),
});

const WebhookReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the webhook receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "serviceUri": z.string().describe("The URI where webhooks should be sent.")
    .nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "useAadAuth": z.boolean().describe(
    "Indicates whether or not use AAD authentication.",
  ).nullish(),
  "objectId": z.string().describe(
    "Indicates the webhook app object Id for aad auth.",
  ).nullish(),
  "identifierUri": z.string().describe(
    "Indicates the identifier uri for aad auth.",
  ).nullish(),
  "tenantId": z.string().describe("Indicates the tenant id for aad auth.")
    .nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const ItsmReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the Itsm receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "workspaceId": z.string().describe("OMS LA instance identifier.").nullish(),
  "connectionId": z.string().describe(
    "Unique identification of ITSM connection among multiple defined in above workspace.",
  ).nullish(),
  "ticketConfiguration": z.string().describe(
    "JSON blob for the configurations of the ITSM action. CreateMultipleWorkItems option will be part of this blob as well.",
  ).nullish(),
  "region": z.string().describe(
    "Region in which workspace resides. Supported values:'centralindia','japaneast','southeastasia','australiasoutheast','uksouth','westcentralus','canadacentral','eastus','westeurope'",
  ).nullish(),
});

const AzureAppPushReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
  ).nullish(),
});

const AutomationRunbookReceiver = z.looseObject({
  "automationAccountId": z.string().describe(
    "The Azure automation account Id which holds this runbook and authenticate to Azure resource.",
  ).nullish(),
  "runbookName": z.string().describe("The name for this runbook.").nullish(),
  "webhookResourceId": z.string().describe(
    "The resource id for webhook linked to this runbook.",
  ).nullish(),
  "isGlobalRunbook": z.boolean().describe(
    "Indicates whether this instance is global runbook.",
  ).nullish(),
  "name": z.string().describe("Indicates name of the webhook.").nullish(),
  "serviceUri": z.string().describe("The URI where webhooks should be sent.")
    .nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const VoiceReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the voice receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "countryCode": z.string().describe("The country code of the voice receiver.")
    .nullish(),
  "phoneNumber": z.string().describe("The phone number of the voice receiver.")
    .nullish(),
});

const LogicAppReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the logic app receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The azure resource id of the logic app receiver.",
  ).nullish(),
  "callbackUrl": z.string().describe(
    "The callback url where http request sent to.",
  ).nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const AzureFunctionReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the azure function receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "functionAppResourceId": z.string().describe(
    "The azure resource id of the function app.",
  ).nullish(),
  "functionName": z.string().describe("The function name in the function app.")
    .nullish(),
  "httpTriggerUrl": z.string().describe(
    "The http trigger url where http request sent to.",
  ).nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const ArmRoleReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the arm role receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "roleId": z.string().describe("The arm role id.").nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const EventHubReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the Event hub receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "eventHubNameSpace": z.string().describe("The Event Hub namespace").nullish(),
  "eventHubName": z.string().describe(
    "The name of the specific Event Hub queue",
  ).nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant Id for the subscription containing this event hub",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The Id for the subscription containing this event hub",
  ).nullish(),
  "managedIdentity": z.string().describe(
    'The principal id of the managed identity. The value can be "None", "SystemAssigned"',
  ).nullish(),
});

const IncidentServiceConnection = z.looseObject({
  "name": z.string().describe("The name of the connection.").nullish(),
  "id": z.string().describe(
    "GUID value representing the connection ID for the incident management service.",
  ).nullish(),
});

const IncidentReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the Incident receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "connection": IncidentServiceConnection.describe(
    "The incident service connection",
  ).nullish(),
  "incidentManagementService": z.string().describe(
    "The incident management service type",
  ).nullish(),
  "mappings": z.record(z.string(), z.string().nullable()).describe(
    "Field mappings for the incident service",
  ).nullish(),
});

const ActionGroup = z.looseObject({
  "groupShortName": z.string().describe(
    "The short name of the action group. This will be used in SMS messages.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether this action group is enabled. If an action group is not enabled, then none of its receivers will receive communications.",
  ).nullish(),
  "emailReceivers": z.array(EmailReceiver).describe(
    "The list of email receivers that are part of this action group.",
  ).nullish(),
  "smsReceivers": z.array(SmsReceiver).describe(
    "The list of SMS receivers that are part of this action group.",
  ).nullish(),
  "webhookReceivers": z.array(WebhookReceiver).describe(
    "The list of webhook receivers that are part of this action group.",
  ).nullish(),
  "itsmReceivers": z.array(ItsmReceiver).describe(
    "The list of ITSM receivers that are part of this action group.",
  ).nullish(),
  "azureAppPushReceivers": z.array(AzureAppPushReceiver).describe(
    "The list of AzureAppPush receivers that are part of this action group.",
  ).nullish(),
  "automationRunbookReceivers": z.array(AutomationRunbookReceiver).describe(
    "The list of AutomationRunbook receivers that are part of this action group.",
  ).nullish(),
  "voiceReceivers": z.array(VoiceReceiver).describe(
    "The list of voice receivers that are part of this action group.",
  ).nullish(),
  "logicAppReceivers": z.array(LogicAppReceiver).describe(
    "The list of logic app receivers that are part of this action group.",
  ).nullish(),
  "azureFunctionReceivers": z.array(AzureFunctionReceiver).describe(
    "The list of azure function receivers that are part of this action group.",
  ).nullish(),
  "armRoleReceivers": z.array(ArmRoleReceiver).describe(
    "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
  ).nullish(),
  "eventHubReceivers": z.array(EventHubReceiver).describe(
    "The list of event hub receivers that are part of this action group.",
  ).nullish(),
  "incidentReceivers": z.array(IncidentReceiver).describe(
    "The list of incident receivers that are part of this action group.",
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

const ActionGroupResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the action group.").nullish(),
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
  "properties": ActionGroup.describe(
    "The action groups properties of the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ActionGroupCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ActionGroupPatchUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the action-group (path parameter actionGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "groupShortName": z.string().describe(
      "The short name of the action group. This will be used in SMS messages.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Indicates whether this action group is enabled. If an action group is not enabled, then none of its receivers will receive communications.",
    ).nullish(),
    "emailReceivers": z.array(EmailReceiverInput).describe(
      "The list of email receivers that are part of this action group.",
    ).nullish(),
    "smsReceivers": z.array(SmsReceiverInput).describe(
      "The list of SMS receivers that are part of this action group.",
    ).nullish(),
    "webhookReceivers": z.array(WebhookReceiverInput).describe(
      "The list of webhook receivers that are part of this action group.",
    ).nullish(),
    "itsmReceivers": z.array(ItsmReceiverInput).describe(
      "The list of ITSM receivers that are part of this action group.",
    ).nullish(),
    "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
      "The list of AzureAppPush receivers that are part of this action group.",
    ).nullish(),
    "automationRunbookReceivers": z.array(AutomationRunbookReceiverInput)
      .describe(
        "The list of AutomationRunbook receivers that are part of this action group.",
      ).nullish(),
    "voiceReceivers": z.array(VoiceReceiverInput).describe(
      "The list of voice receivers that are part of this action group.",
    ).nullish(),
    "logicAppReceivers": z.array(LogicAppReceiverInput).describe(
      "The list of logic app receivers that are part of this action group.",
    ).nullish(),
    "azureFunctionReceivers": z.array(AzureFunctionReceiverInput).describe(
      "The list of azure function receivers that are part of this action group.",
    ).nullish(),
    "armRoleReceivers": z.array(ArmRoleReceiverInput).describe(
      "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
    ).nullish(),
    "eventHubReceivers": z.array(EventHubReceiverInput).describe(
      "The list of event hub receivers that are part of this action group.",
    ).nullish(),
    "incidentReceivers": z.array(IncidentReceiverInput).describe(
      "The list of incident receivers that are part of this action group.",
    ).nullish(),
  }).describe("The action groups properties of the resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/actionGroups. Registered at `@swamp/azure/insights/action-group`. */
export const model = {
  type: "@swamp/azure/insights/action-group",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Insights/actionGroups as last read from Azure",
      schema: ActionGroupResource,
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
      description: "A action-group found by list, named from its ARM ID",
      schema: ActionGroupResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the action-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an action group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the action-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing action group's tags. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an action group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List action-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscriptionId.",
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
    "createNotificationsAtActionGroupResourceLevel": {
      description: "Send test notifications to a set of provided receivers",
      arguments: z.object({
        "alertType": z.string().describe(
          "The value of the supported alert type. Supported alert type values are: servicehealth, metricstaticthreshold, metricsdynamicthreshold, logalertv2, smartalert, webtestalert, logalertv1numresult, logalertv1metricmeasurement, resourcehealth, activitylog, actualcostbudget, forecastedbudget",
        ).nullish(),
        "emailReceivers": z.array(EmailReceiverInput).describe(
          "The list of email receivers that are part of this action group.",
        ).nullish(),
        "smsReceivers": z.array(SmsReceiverInput).describe(
          "The list of SMS receivers that are part of this action group.",
        ).nullish(),
        "webhookReceivers": z.array(WebhookReceiverInput).describe(
          "The list of webhook receivers that are part of this action group.",
        ).nullish(),
        "itsmReceivers": z.array(ItsmReceiverInput).describe(
          "The list of ITSM receivers that are part of this action group.",
        ).nullish(),
        "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
          "The list of AzureAppPush receivers that are part of this action group.",
        ).nullish(),
        "automationRunbookReceivers": z.array(AutomationRunbookReceiverInput)
          .describe(
            "The list of AutomationRunbook receivers that are part of this action group.",
          ).nullish(),
        "voiceReceivers": z.array(VoiceReceiverInput).describe(
          "The list of voice receivers that are part of this action group.",
        ).nullish(),
        "logicAppReceivers": z.array(LogicAppReceiverInput).describe(
          "The list of logic app receivers that are part of this action group.",
        ).nullish(),
        "azureFunctionReceivers": z.array(AzureFunctionReceiverInput).describe(
          "The list of azure function receivers that are part of this action group.",
        ).nullish(),
        "armRoleReceivers": z.array(ArmRoleReceiverInput).describe(
          "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
        ).nullish(),
        "eventHubReceivers": z.array(EventHubReceiverInput).describe(
          "The list of event hub receivers that are part of this action group.",
        ).nullish(),
        "incidentReceivers": z.array(IncidentReceiverInput).describe(
          "The list of incident receivers that are part of this action group.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createNotificationsAtActionGroupResourceLevel"],
          "createNotificationsAtActionGroupResourceLevel",
          args,
          true,
        ),
    },
    "getTestNotificationsAtActionGroupResourceLevel": {
      description: "Get the test notifications by the notification id",
      arguments: z.object({
        "notificationId": z.string().describe("Path parameter notificationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTestNotificationsAtActionGroupResourceLevel"],
          "getTestNotificationsAtActionGroupResourceLevel",
          args,
          false,
        ),
    },
    "enableReceiver": {
      description:
        "Enable a receiver in an action group. This changes the receiver's status from Disabled to Enabled. This operation is only supported for Email or SMS receivers.",
      arguments: z.object({
        "receiverName": z.string().describe(
          "The name of the receiver to resubscribe.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableReceiver"],
          "enableReceiver",
          args,
          true,
        ),
    },
  },
};
