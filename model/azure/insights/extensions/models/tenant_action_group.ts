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

// Auto-generated extension model for @swamp/azure/insights/tenant-action-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/tenantActionGroups.
 *
 * A tenant action group resource.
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
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "list:listByManagementGroupId": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "createNotificationsAtTenantActionGroupResourceLevel": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}/createNotifications",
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
        "arg": "azureAppPushReceivers",
        "wire": "azureAppPushReceivers",
      },
      {
        "arg": "voiceReceivers",
        "wire": "voiceReceivers",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "tenantActionGroups",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Insights/tenantActionGroups/{tenantActionGroupName}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "tenantActionGroupName": "name",
    },
    "knownApiVersions": [
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "tags",
        "2024-03-11",
        null,
      ],
      [
        "location",
        "2024-03-11",
        null,
      ],
      [
        "properties",
        "2024-03-11",
        null,
      ],
      [
        "properties.groupShortName",
        "2024-03-11",
        null,
      ],
      [
        "properties.enabled",
        "2024-03-11",
        null,
      ],
      [
        "properties.emailReceivers",
        "2024-03-11",
        null,
      ],
      [
        "properties.emailReceivers[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.emailReceivers[].emailAddress",
        "2024-03-11",
        null,
      ],
      [
        "properties.emailReceivers[].useCommonAlertSchema",
        "2024-03-11",
        null,
      ],
      [
        "properties.smsReceivers",
        "2024-03-11",
        null,
      ],
      [
        "properties.smsReceivers[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.smsReceivers[].countryCode",
        "2024-03-11",
        null,
      ],
      [
        "properties.smsReceivers[].phoneNumber",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].serviceUri",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].useCommonAlertSchema",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].useAadAuth",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].objectId",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].identifierUri",
        "2024-03-11",
        null,
      ],
      [
        "properties.webhookReceivers[].tenantId",
        "2024-03-11",
        null,
      ],
      [
        "properties.azureAppPushReceivers",
        "2024-03-11",
        null,
      ],
      [
        "properties.azureAppPushReceivers[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.azureAppPushReceivers[].emailAddress",
        "2024-03-11",
        null,
      ],
      [
        "properties.voiceReceivers",
        "2024-03-11",
        null,
      ],
      [
        "properties.voiceReceivers[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.voiceReceivers[].countryCode",
        "2024-03-11",
        null,
      ],
      [
        "properties.voiceReceivers[].phoneNumber",
        "2024-03-11",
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
    "The name of the webhook receiver. Names must be unique across all receivers within a tenant action group.",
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
});

const AzureAppPushReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
  ),
});

const VoiceReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the voice receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the voice receiver."),
  "phoneNumber": z.string().describe("The phone number of the voice receiver."),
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
});

const AzureAppPushReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "emailAddress": z.string().nullish(),
});

const VoiceReceiverCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "countryCode": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const TenantActionGroupCreate: z.ZodType = z.object({
  "groupShortName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "emailReceivers": z.array(EmailReceiverCreate).nullish(),
  "smsReceivers": z.array(SmsReceiverCreate).nullish(),
  "webhookReceivers": z.array(WebhookReceiverCreate).nullish(),
  "azureAppPushReceivers": z.array(AzureAppPushReceiverCreate).nullish(),
  "voiceReceivers": z.array(VoiceReceiverCreate).nullish(),
});

const ActionGroupPatchUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const MicrosoftCommonEmailReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the email receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe("The email address of this receiver."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const MicrosoftCommonSmsReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the SMS receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the SMS receiver."),
  "phoneNumber": z.string().describe("The phone number of the SMS receiver."),
});

const WebhookReceiverInput2 = z.object({
  "name": z.string().describe(
    "The name of the webhook receiver. Names must be unique across all receivers within a tenant action group.",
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
});

const MicrosoftCommonAzureAppPushReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
  ),
});

const MicrosoftCommonVoiceReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the voice receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the voice receiver."),
  "phoneNumber": z.string().describe("The phone number of the voice receiver."),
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
    "The name of the webhook receiver. Names must be unique across all receivers within a tenant action group.",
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
});

const AzureAppPushReceiver = z.looseObject({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ).nullish(),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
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

const TenantActionGroup = z.looseObject({
  "groupShortName": z.string().describe(
    "The short name of the action group. This will be used in SMS messages.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether this tenant action group is enabled. If a tenant action group is not enabled, then none of its receivers will receive communications.",
  ).nullish(),
  "emailReceivers": z.array(EmailReceiver).describe(
    "The list of email receivers that are part of this tenant action group.",
  ).nullish(),
  "smsReceivers": z.array(SmsReceiver).describe(
    "The list of SMS receivers that are part of this tenant action group.",
  ).nullish(),
  "webhookReceivers": z.array(WebhookReceiver).describe(
    "The list of webhook receivers that are part of this tenant action group.",
  ).nullish(),
  "azureAppPushReceivers": z.array(AzureAppPushReceiver).describe(
    "The list of AzureAppPush receivers that are part of this tenant action group.",
  ).nullish(),
  "voiceReceivers": z.array(VoiceReceiver).describe(
    "The list of voice receivers that are part of this tenant action group.",
  ).nullish(),
});

const TenantActionGroupResource = z.looseObject({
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
  "properties": TenantActionGroup.describe(
    "The tenant action groups properties of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": TenantActionGroupCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "name": z.string().describe(
    "Name of the tenant-action-group (path parameter tenantActionGroupName).",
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
      "Indicates whether this tenant action group is enabled. If a tenant action group is not enabled, then none of its receivers will receive communications.",
    ).nullish(),
    "emailReceivers": z.array(EmailReceiverInput).describe(
      "The list of email receivers that are part of this tenant action group.",
    ).nullish(),
    "smsReceivers": z.array(SmsReceiverInput).describe(
      "The list of SMS receivers that are part of this tenant action group.",
    ).nullish(),
    "webhookReceivers": z.array(WebhookReceiverInput).describe(
      "The list of webhook receivers that are part of this tenant action group.",
    ).nullish(),
    "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
      "The list of AzureAppPush receivers that are part of this tenant action group.",
    ).nullish(),
    "voiceReceivers": z.array(VoiceReceiverInput).describe(
      "The list of voice receivers that are part of this tenant action group.",
    ).nullish(),
  }).describe("The tenant action groups properties of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Insights/tenantActionGroups. Registered at `@swamp/azure/insights/tenant-action-group`. */
export const model = {
  type: "@swamp/azure/insights/tenant-action-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: managementGroupId, name, tags, location, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: createNotificationsAtTenantActionGroupResourceLevel",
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
        "Microsoft.Insights/tenantActionGroups as last read from Azure",
      schema: TenantActionGroupResource,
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
      description: "A tenant-action-group found by list, named from its ARM ID",
      schema: TenantActionGroupResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the tenant-action-group, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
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
      description: "Get a tenant action group.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the tenant-action-group is gone.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing tenant action group's tags. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a tenant action group.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List tenant-action-group resources; each is stored as an item named from its ARM ID. Operations: listByManagementGroupId.",
      arguments: z.object({
        listOperation: z.enum(["listByManagementGroupId"]).default(
          "listByManagementGroupId",
        )
          .describe("Which list operation to call"),
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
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
    "createNotificationsAtTenantActionGroupResourceLevel": {
      description: "Send test notifications to a set of provided receivers",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
        "alertType": z.string().describe(
          "The value of the supported alert type. Supported alert type value is: servicehealth",
        ).nullish(),
        "emailReceivers": z.array(MicrosoftCommonEmailReceiverInput).describe(
          "The list of email receivers that are part of this action group.",
        ).nullish(),
        "smsReceivers": z.array(MicrosoftCommonSmsReceiverInput).describe(
          "The list of SMS receivers that are part of this action group.",
        ).nullish(),
        "webhookReceivers": z.array(WebhookReceiverInput2).describe(
          "The list of webhook receivers that are part of this action group.",
        ).nullish(),
        "azureAppPushReceivers": z.array(
          MicrosoftCommonAzureAppPushReceiverInput,
        ).describe(
          "The list of AzureAppPush receivers that are part of this action group.",
        ).nullish(),
        "voiceReceivers": z.array(MicrosoftCommonVoiceReceiverInput).describe(
          "The list of voice receivers that are part of this action group.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createNotificationsAtTenantActionGroupResourceLevel"],
          "createNotificationsAtTenantActionGroupResourceLevel",
          args,
          true,
        ),
    },
  },
};
