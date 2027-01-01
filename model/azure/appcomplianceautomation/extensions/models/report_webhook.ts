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

// Auto-generated extension model for @swamp/azure/appcomplianceautomation/report-webhook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppComplianceAutomation/reports/webhooks.
 *
 * A class represent an AppComplianceAutomation webhook resource.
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
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks/{webhookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks/{webhookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks/{webhookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks/{webhookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-27",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "offerGuid",
        "wire": "offerGuid",
      },
      {
        "arg": "reportCreatorTenantId",
        "wire": "reportCreatorTenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "reports/webhooks",
    "instancePath":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/webhooks/{webhookName}",
    "pathParams": {
      "reportName": "reportName",
      "webhookName": "name",
    },
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const WebhookPropertiesInput = z.object({
  "status": z.string().describe(
    "Webhook status. Known values: Enabled, Disabled.",
  ).nullish(),
  "sendAllEvents": z.string().describe(
    "whether to send notification under any event. Known values: true, false.",
  ).nullish(),
  "events": z.array(z.string()).describe(
    "under which event notification should be sent.",
  ).nullish(),
  "payloadUrl": z.string().describe("webhook payload url").nullish(),
  "contentType": z.string().describe(
    "content type Known values: application/json.",
  ).nullish(),
  "webhookKey": z.string().describe(
    "webhook secret token. If not set, this field value is null; otherwise, please set a string value.",
  ).nullish(),
  "updateWebhookKey": z.string().describe(
    "whether to update webhookKey. Known values: true, false.",
  ).nullish(),
  "enableSslVerification": z.string().describe(
    "whether to enable ssl verification Known values: true, false.",
  ).nullish(),
});

const WebhookPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "sendAllEvents": z.string().nullish(),
  "events": z.array(z.string()).nullish(),
  "payloadUrl": z.string().nullish(),
  "contentType": z.string().nullish(),
  "webhookKey": z.string().nullish(),
  "updateWebhookKey": z.string().nullish(),
  "enableSslVerification": z.string().nullish(),
});

const WebhookPropertiesUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "sendAllEvents": z.string().nullish(),
  "events": z.array(z.string()).nullish(),
  "payloadUrl": z.string().nullish(),
  "contentType": z.string().nullish(),
  "webhookKey": z.string().nullish(),
  "updateWebhookKey": z.string().nullish(),
  "enableSslVerification": z.string().nullish(),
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

const WebhookProperties = z.looseObject({
  "webhookId": z.string().describe("Webhook id in database.").nullish(),
  "status": z.string().describe("Webhook status.").nullish(),
  "tenantId": z.string().describe("Tenant id.").nullish(),
  "sendAllEvents": z.string().describe(
    "whether to send notification under any event.",
  ).nullish(),
  "events": z.array(z.string()).describe(
    "under which event notification should be sent.",
  ).nullish(),
  "payloadUrl": z.string().describe("webhook payload url").nullish(),
  "contentType": z.string().describe("content type").nullish(),
  "webhookKey": z.string().describe(
    "webhook secret token. If not set, this field value is null; otherwise, please set a string value.",
  ).nullish(),
  "updateWebhookKey": z.string().describe("whether to update webhookKey.")
    .nullish(),
  "webhookKeyEnabled": z.string().describe("whether webhookKey is enabled.")
    .nullish(),
  "enableSslVerification": z.string().describe(
    "whether to enable ssl verification",
  ).nullish(),
  "deliveryStatus": z.string().describe("webhook deliveryStatus").nullish(),
  "provisioningState": z.string().describe("Azure Resource Provisioning State")
    .nullish(),
});

const WebhookResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Webhook Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WebhookProperties.describe("Webhook property.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WebhookPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WebhookPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "reportName": z.string().describe("Path parameter reportName.").optional(),
  "name": z.string().describe(
    "Name of the report-webhook (path parameter webhookName).",
  ).optional(),
  "properties": WebhookPropertiesInput.describe("Webhook property.").nullish(),
});

/** Swamp extension model for Microsoft.AppComplianceAutomation/reports/webhooks. Registered at `@swamp/azure/appcomplianceautomation/report-webhook`. */
export const model = {
  type: "@swamp/azure/appcomplianceautomation/report-webhook",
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
        "Microsoft.AppComplianceAutomation/reports/webhooks as last read from Azure",
      schema: WebhookResource,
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
      description: "A report-webhook found by list, named from its ARM ID",
      schema: WebhookResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the report-webhook, or converge it to the definition (PUT is idempotent).",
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
        "Get the AppComplianceAutomation webhook and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the report-webhook is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an exiting AppComplianceAutomation webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an AppComplianceAutomation webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List report-webhook resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
          .optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results.",
        ).optional(),
        "$select": z.string().describe(
          "OData Select statement. Limits the properties on each entry to just those requested, e.g. ?$select=reportName,id.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
        "offerGuid": z.string().describe(
          "The offerGuid which mapping to the reports.",
        ).optional(),
        "reportCreatorTenantId": z.string().describe(
          "The tenant id of the report creator.",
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
  },
};
