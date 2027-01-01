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

// Auto-generated extension model for @swamp/azure/notificationhubs/namespace-notification-hub-authorization-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NotificationHubs/namespaces/notificationHubs/authorizationRules.
 *
 * Response for POST requests that return single SharedAccessAuthorizationRule.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "list:listAuthorizationRules": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}/regenerateKeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "policyKey",
        "wire": "policyKey",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NotificationHubs",
    "resourceType": "namespaces/notificationHubs/authorizationRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/notificationHubs/{notificationHubName}/authorizationRules/{authorizationRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "notificationHubName": "notificationHubName",
      "authorizationRuleName": "name",
    },
    "knownApiVersions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.primaryKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.secondaryKey",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SharedAccessAuthorizationRulePropertiesInput = z.object({
  "rights": z.array(z.string()).describe(
    "Gets or sets the rights associated with the rule.",
  ),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "Gets a base64-encoded 256-bit primary key for signing and\nvalidating the SAS token.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "Gets a base64-encoded 256-bit primary key for signing and\nvalidating the SAS token.",
  ).nullish(),
});

const SharedAccessAuthorizationRulePropertiesCreate: z.ZodType = z.object({
  "rights": z.array(z.string()).nullish(),
  "primaryKey": z.string().nullish(),
  "secondaryKey": z.string().nullish(),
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

const SharedAccessAuthorizationRuleProperties = z.looseObject({
  "rights": z.array(z.string()).describe(
    "Gets or sets the rights associated with the rule.",
  ).nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "Gets a base64-encoded 256-bit primary key for signing and\nvalidating the SAS token.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "Gets a base64-encoded 256-bit primary key for signing and\nvalidating the SAS token.",
  ).nullish(),
  "keyName": z.string().describe(
    "Gets a string that describes the authorization rule.",
  ).nullish(),
  "modifiedTime": z.string().describe(
    "Gets the last modified time for this rule",
  ).nullish(),
  "createdTime": z.string().describe("Gets the created time for this rule")
    .nullish(),
  "claimType": z.string().describe(
    "Gets a string that describes the claim type",
  ).nullish(),
  "claimValue": z.string().describe(
    "Gets a string that describes the claim value",
  ).nullish(),
  "revision": z.number().int().describe("Gets the revision number for the rule")
    .nullish(),
});

const SharedAccessAuthorizationRuleResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Authorization Rule Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedAccessAuthorizationRuleProperties.describe(
    "SharedAccessAuthorizationRule properties.",
  ).nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SharedAccessAuthorizationRulePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "notificationHubName": z.string().describe(
    "Path parameter notificationHubName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the namespace-notification-hub-authorization-rule (path parameter authorizationRuleName).",
  ).optional(),
  "properties": SharedAccessAuthorizationRulePropertiesInput.describe(
    "SharedAccessAuthorizationRule properties.",
  ).nullish(),
  "location": z.string().describe("Set at create; cannot change.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

/** Swamp extension model for Microsoft.NotificationHubs/namespaces/notificationHubs/authorizationRules. Registered at `@swamp/azure/notificationhubs/namespace-notification-hub-authorization-rule`. */
export const model = {
  type:
    "@swamp/azure/notificationhubs/namespace-notification-hub-authorization-rule",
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
        "Microsoft.NotificationHubs/namespaces/notificationHubs/authorizationRules as last read from Azure",
      schema: SharedAccessAuthorizationRuleResource,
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
        "A namespace-notification-hub-authorization-rule found by list, named from its ARM ID",
      schema: SharedAccessAuthorizationRuleResource,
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
        "Create the namespace-notification-hub-authorization-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an authorization rule for a NotificationHub by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-notification-hub-authorization-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a notificationHub authorization rule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-notification-hub-authorization-rule resources; each is stored as an item named from its ARM ID. Operations: listAuthorizationRules.",
      arguments: z.object({
        listOperation: z.enum(["listAuthorizationRules"]).default(
          "listAuthorizationRules",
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
    "listKeys": {
      description:
        "Gets the Primary and Secondary ConnectionStrings to the NotificationHub",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKeys": {
      description:
        "Regenerates the Primary/Secondary Keys to the NotificationHub Authorization Rule",
      arguments: z.object({
        "policyKey": z.string().describe(
          "Type of Shared Access Policy Key (primary or secondary). Known values: PrimaryKey, SecondaryKey.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
