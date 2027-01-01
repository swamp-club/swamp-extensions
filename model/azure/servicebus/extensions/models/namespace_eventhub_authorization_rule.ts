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

// Auto-generated extension model for @swamp/azure/servicebus/namespace-eventhub-authorization-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceBus/namespaces/eventhubs/authorizationRules.
 *
 * Returns the specified authorization rule.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/eventhubs/{eventhubName}/authorizationRules/{authorizationRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-09-01",
    ],
  },
  "list:listAuthorizationRules": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/eventhubs/{eventhubName}/authorizationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceBus",
    "resourceType": "namespaces/eventhubs/authorizationRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/eventhubs/{eventhubName}/authorizationRules/{authorizationRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "eventhubName": "eventhubName",
      "authorizationRuleName": "name",
    },
    "knownApiVersions": [
      "2014-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SharedAccessAuthorizationRuleProperties = z.looseObject({
  "rights": z.array(z.string()).describe("The rights associated with the rule.")
    .nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded 256-bit primary key for signing and validating the SAS token.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded 256-bit primary key for signing and validating the SAS token.",
  ).nullish(),
  "keyName": z.string().describe(
    "A string that describes the Key Name of authorization rule.",
  ).nullish(),
  "claimType": z.string().describe(
    "A string that describes Claim Type for authorization rule.",
  ).nullish(),
  "claimValue": z.string().describe(
    "A string that describes Claim Value of authorization rule.",
  ).nullish(),
  "createdTime": z.string().describe("The time the namespace was created.")
    .nullish(),
  "modifiedTime": z.string().describe("The time the namespace was updated.")
    .nullish(),
});

const SharedAccessAuthorizationRuleResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": SharedAccessAuthorizationRuleProperties.describe(
    "AuthorizationRule properties.",
  ).nullish(),
});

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
  "eventhubName": z.string().describe("Path parameter eventhubName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-eventhub-authorization-rule (path parameter authorizationRuleName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ServiceBus/namespaces/eventhubs/authorizationRules. Registered at `@swamp/azure/servicebus/namespace-eventhub-authorization-rule`. */
export const model = {
  type: "@swamp/azure/servicebus/namespace-eventhub-authorization-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, namespaceName, eventhubName, name",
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
        "Microsoft.ServiceBus/namespaces/eventhubs/authorizationRules as last read from Azure",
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
        "A namespace-eventhub-authorization-rule found by list, named from its ARM ID",
      schema: SharedAccessAuthorizationRuleResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the specified authorization rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-eventhub-authorization-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List namespace-eventhub-authorization-rule resources; each is stored as an item named from its ARM ID. Operations: listAuthorizationRules.",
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
  },
};
