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

// Auto-generated extension model for @swamp/azure/network/network-security-perimeter-profile-access-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkSecurityPerimeters/profiles/accessRules.
 *
 * The NSP access rule resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules/{accessRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules/{accessRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules/{accessRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "reconcile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules/{accessRuleName}/reconcile",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkSecurityPerimeters/profiles/accessRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/profiles/{profileName}/accessRules/{accessRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkSecurityPerimeterName": "networkSecurityPerimeterName",
      "profileName": "profileName",
      "accessRuleName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2024-07-01",
        null,
      ],
      [
        "properties.direction",
        "2024-07-01",
        null,
      ],
      [
        "properties.addressPrefixes",
        "2024-07-01",
        null,
      ],
      [
        "properties.fullyQualifiedDomainNames",
        "2024-07-01",
        null,
      ],
      [
        "properties.subscriptions",
        "2024-07-01",
        null,
      ],
      [
        "properties.subscriptions[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.emailAddresses",
        "2024-07-01",
        null,
      ],
      [
        "properties.phoneNumbers",
        "2024-07-01",
        null,
      ],
      [
        "properties.serviceTags",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubscriptionIdInput = z.object({
  "id": z.string().describe("Subscription id in the ARM id format.").nullish(),
});

const NspAccessRulePropertiesInput = z.object({
  "direction": z.string().describe(
    "Direction that specifies whether the access rules is inbound/outbound. Known values: Inbound, Outbound.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Inbound address prefixes (IPv4/IPv6)",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Outbound rules in fully qualified domain name format.",
  ).nullish(),
  "subscriptions": z.array(SubscriptionIdInput).describe(
    "List of subscription ids",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Outbound rules in email address format. This access rule type is currently unavailable for use.",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Outbound rules in phone number format. This access rule type is currently unavailable for use.",
  ).nullish(),
  "serviceTags": z.array(z.string()).describe(
    "Inbound rules of type service tag. This access rule type is currently unavailable for use.",
  ).nullish(),
});

const SubscriptionIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NspAccessRulePropertiesCreate: z.ZodType = z.object({
  "direction": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).nullish(),
  "subscriptions": z.array(SubscriptionIdCreate).nullish(),
  "emailAddresses": z.array(z.string()).nullish(),
  "phoneNumbers": z.array(z.string()).nullish(),
  "serviceTags": z.array(z.string()).nullish(),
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

const SubscriptionId = z.looseObject({
  "id": z.string().describe("Subscription id in the ARM id format.").nullish(),
});

const PerimeterBasedAccessRule = z.looseObject({
  "id": z.string().describe("NSP id in the ARM id format.").nullish(),
  "perimeterGuid": z.string().describe("Resource guid of the NSP supplied.")
    .nullish(),
  "location": z.string().describe("Location of the NSP supplied.").nullish(),
});

const NspAccessRuleProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the scope assignment resource.",
  ).nullish(),
  "direction": z.string().describe(
    "Direction that specifies whether the access rules is inbound/outbound.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Inbound address prefixes (IPv4/IPv6)",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Outbound rules in fully qualified domain name format.",
  ).nullish(),
  "subscriptions": z.array(SubscriptionId).describe("List of subscription ids")
    .nullish(),
  "networkSecurityPerimeters": z.array(PerimeterBasedAccessRule).describe(
    "Rule specified by the perimeter id.",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Outbound rules in email address format. This access rule type is currently unavailable for use.",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Outbound rules in phone number format. This access rule type is currently unavailable for use.",
  ).nullish(),
  "serviceTags": z.array(z.string()).describe(
    "Inbound rules of type service tag. This access rule type is currently unavailable for use.",
  ).nullish(),
});

const NspAccessRule = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the NSP access rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NspAccessRuleProperties.describe(
    "Properties of the NSP access rule.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NspAccessRulePropertiesCreate.nullish(),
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
  "networkSecurityPerimeterName": z.string().describe(
    "Path parameter networkSecurityPerimeterName.",
  ).optional(),
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the network-security-perimeter-profile-access-rule (path parameter accessRuleName).",
  ).optional(),
  "properties": NspAccessRulePropertiesInput.describe(
    "Properties of the NSP access rule.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkSecurityPerimeters/profiles/accessRules. Registered at `@swamp/azure/network/network-security-perimeter-profile-access-rule`. */
export const model = {
  type: "@swamp/azure/network/network-security-perimeter-profile-access-rule",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/networkSecurityPerimeters/profiles/accessRules as last read from Azure",
      schema: NspAccessRule,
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
        "A network-security-perimeter-profile-access-rule found by list, named from its ARM ID",
      schema: NspAccessRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-security-perimeter-profile-access-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified NSP access rule by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-security-perimeter-profile-access-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an NSP access rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-security-perimeter-profile-access-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "$skipToken": z.string().describe(
          "SkipToken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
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
    "reconcile": {
      description: "Reconcile NSP access rules",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconcile"], "reconcile", args, true),
    },
  },
};
