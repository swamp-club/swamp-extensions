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

// Auto-generated extension model for @swamp/azure/security/security-contact
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityContacts.
 *
 * Contact details and configurations for notifications coming from Microsoft Defender for Cloud.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2020-01-01-preview",
      "2017-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2020-01-01-preview",
      "2017-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2020-01-01-preview",
      "2017-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2020-01-01-preview",
      "2017-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityContacts",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "securityContactName": "name",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2020-01-01-preview",
      "2017-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.emails",
        "2020-01-01-preview",
        null,
      ],
      [
        "properties.isEnabled",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.notificationsSources",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.notificationsSources[].sourceType",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.notificationsByRole",
        "2020-01-01-preview",
        null,
      ],
      [
        "properties.notificationsByRole.state",
        "2020-01-01-preview",
        null,
      ],
      [
        "properties.notificationsByRole.roles",
        "2020-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NotificationsSourceInput = z.looseObject({
  "sourceType": z.string().describe(
    "The source type that will trigger the notification Known values: Alert, AttackPath.",
  ),
});

const SecurityContactPropertiesNotificationsByRoleInput = z.object({
  "state": z.string().describe(
    "Defines whether to send email notifications from AMicrosoft Defender for Cloud to persons with specific RBAC roles on the subscription. Known values: Passed, Failed, Skipped, Unsupported, On, Off.",
  ).nullish(),
  "roles": z.array(z.string()).describe(
    "Defines which RBAC roles will get email notifications from Microsoft Defender for Cloud. List of allowed RBAC roles:",
  ).nullish(),
});

const NotificationsSourceAlertCreate: z.ZodType = z.object({
  "sourceType": z.literal("Alert"),
  "minimalSeverity": z.string().nullish(),
});

const NotificationsSourceAttackPathCreate: z.ZodType = z.object({
  "sourceType": z.literal("AttackPath"),
  "minimalRiskLevel": z.string().nullish(),
});

const NotificationsSourceCreate: z.ZodType = z.union([
  NotificationsSourceAlertCreate,
  NotificationsSourceAttackPathCreate,
  z.object({
    "sourceType": z.string().nullish(),
  }),
]);

const SecurityContactPropertiesNotificationsByRoleCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const SecurityContactPropertiesCreate: z.ZodType = z.object({
  "emails": z.string().nullish(),
  "phone": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "notificationsSources": z.array(NotificationsSourceCreate).nullish(),
  "notificationsByRole": SecurityContactPropertiesNotificationsByRoleCreate
    .nullish(),
});

const SecurityContactPropertiesUpdate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "phone": z.string().nullish(),
  "alertNotifications": z.string().nullish(),
  "alertsToAdmins": z.string().nullish(),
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

const NotificationsSource = z.looseObject({
  "sourceType": z.string().describe(
    "The source type that will trigger the notification",
  ).nullish(),
});

const SecurityContactPropertiesNotificationsByRole = z.looseObject({
  "state": z.string().describe(
    "Defines whether to send email notifications from AMicrosoft Defender for Cloud to persons with specific RBAC roles on the subscription.",
  ).nullish(),
  "roles": z.array(z.string()).describe(
    "Defines which RBAC roles will get email notifications from Microsoft Defender for Cloud. List of allowed RBAC roles:",
  ).nullish(),
});

const SecurityContactProperties = z.looseObject({
  "emails": z.string().describe(
    "List of email addresses which will get notifications from Microsoft Defender for Cloud by the configurations defined in this security contact.",
  ).nullish(),
  "phone": z.string().describe("The security contact's phone number").nullish(),
  "isEnabled": z.boolean().describe(
    "Indicates whether the security contact is enabled.",
  ).nullish(),
  "notificationsSources": z.array(NotificationsSource).describe(
    "A collection of sources types which evaluate the email notification.",
  ).nullish(),
  "notificationsByRole": SecurityContactPropertiesNotificationsByRole.describe(
    "Defines whether to send email notifications from Microsoft Defender for Cloud to persons with specific RBAC roles on the subscription.",
  ).nullish(),
});

const SecurityContact = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the security contact object").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityContactProperties.describe("Security contact data")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityContactPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SecurityContactPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "name": z.string().describe(
    "Name of the security-contact (path parameter securityContactName).",
  ).optional(),
  "properties": z.object({
    "emails": z.string().describe(
      "List of email addresses which will get notifications from Microsoft Defender for Cloud by the configurations defined in this security contact.",
    ).nullish(),
    "phone": z.string().describe("The security contact's phone number")
      .nullish(),
    "isEnabled": z.boolean().describe(
      "Indicates whether the security contact is enabled.",
    ).nullish(),
    "notificationsSources": z.array(NotificationsSourceInput).describe(
      "A collection of sources types which evaluate the email notification.",
    ).nullish(),
    "notificationsByRole": SecurityContactPropertiesNotificationsByRoleInput
      .describe(
        "Defines whether to send email notifications from Microsoft Defender for Cloud to persons with specific RBAC roles on the subscription.",
      ).nullish(),
    "email": z.string().describe("The email of this security contact")
      .nullish(),
    "alertNotifications": z.string().describe(
      "Whether to send security alerts notifications to the security contact Known values: On, Off.",
    ).nullish(),
    "alertsToAdmins": z.string().describe(
      "Whether to send security alerts notifications to subscription admins Known values: On, Off.",
    ).nullish(),
  }).describe("Security contact data").nullish(),
});

/** Swamp extension model for Microsoft.Security/securityContacts. Registered at `@swamp/azure/security/security-contact`. */
export const model = {
  type: "@swamp/azure/security/security-contact",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: update",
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
        "Microsoft.Security/securityContacts as last read from Azure",
      schema: SecurityContact,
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
      description: "A security-contact found by list, named from its ARM ID",
      schema: SecurityContact,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the security-contact, or converge it to the definition (PUT is idempotent).",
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
        "Get Default Security contact configurations for the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-contact is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Security contact configurations for the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete security contact configurations for the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List security-contact resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
