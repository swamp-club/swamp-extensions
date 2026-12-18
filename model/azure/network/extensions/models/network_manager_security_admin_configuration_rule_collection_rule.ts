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

// Auto-generated extension model for @swamp/azure/network/network-manager-security-admin-configuration-rule-collection-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections/rules.
 *
 * Network base admin rule.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/securityAdminConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/securityAdminConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/securityAdminConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/securityAdminConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules",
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType":
      "networkManagers/securityAdminConfigurations/ruleCollections/rules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/securityAdminConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkManagerName": "networkManagerName",
      "configurationName": "configurationName",
      "ruleCollectionName": "ruleCollectionName",
      "ruleName": "name",
    },
    "knownApiVersions": [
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "kind",
        "2022-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AddressPrefixItemInput = z.object({
  "addressPrefix": z.string().describe("Address prefix.").nullish(),
  "addressPrefixType": z.string().describe(
    "Address prefix type. Known values: IPPrefix, ServiceTag, NetworkGroup.",
  ).nullish(),
});

const AdminPropertiesFormatInput = z.object({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe(
    "Network protocol this rule applies to. Known values: Tcp, Udp, Icmp, Esp, Any, Ah.",
  ),
  "sources": z.array(AddressPrefixItemInput).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "destinations": z.array(AddressPrefixItemInput).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe(
    "Indicates the access allowed for this particular rule Known values: Allow, Deny, AlwaysAllow.",
  ),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 1 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ),
  "direction": z.string().describe(
    "Indicates if the traffic matched against the rule in inbound or outbound. Known values: Inbound, Outbound.",
  ),
});

const AddressPrefixItemCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "addressPrefixType": z.string().nullish(),
});

const AdminPropertiesFormatCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "protocol": z.string().nullish(),
  "sources": z.array(AddressPrefixItemCreate).nullish(),
  "destinations": z.array(AddressPrefixItemCreate).nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
  "destinationPortRanges": z.array(z.string()).nullish(),
  "access": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "direction": z.string().nullish(),
});

const DefaultAdminPropertiesFormatCreate: z.ZodType = z.object({
  "flag": z.string().nullish(),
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

const BaseAdminRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the rule.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata related to this resource.",
  ).nullish(),
  "kind": z.string().describe("Whether the rule is custom or default.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("Custom"),
    "properties": AdminPropertiesFormatCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Default"),
    "properties": DefaultAdminPropertiesFormatCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "networkManagerName": z.string().describe(
    "Path parameter networkManagerName.",
  ).optional(),
  "configurationName": z.string().describe("Path parameter configurationName.")
    .optional(),
  "ruleCollectionName": z.string().describe(
    "Path parameter ruleCollectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-manager-security-admin-configuration-rule-collection-rule (path parameter ruleName).",
  ).optional(),
  "kind": z.union([z.string(), z.literal("Custom"), z.literal("Default")])
    .describe(
      "Whether the rule is custom or default. Known values: Custom, Default.",
    ).nullish(),
  "properties": z.object({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "protocol": z.string().describe(
      "Network protocol this rule applies to. Known values: Tcp, Udp, Icmp, Esp, Any, Ah.",
    ).nullish(),
    "sources": z.array(AddressPrefixItemInput).describe(
      "The CIDR or source IP ranges.",
    ).nullish(),
    "destinations": z.array(AddressPrefixItemInput).describe(
      "The destination address prefixes. CIDR or destination IP ranges.",
    ).nullish(),
    "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
      .nullish(),
    "destinationPortRanges": z.array(z.string()).describe(
      "The destination port ranges.",
    ).nullish(),
    "access": z.string().describe(
      "Indicates the access allowed for this particular rule Known values: Allow, Deny, AlwaysAllow.",
    ).nullish(),
    "priority": z.number().int().describe(
      "The priority of the rule. The value can be between 1 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
    ).nullish(),
    "direction": z.string().describe(
      "Indicates if the traffic matched against the rule in inbound or outbound. Known values: Inbound, Outbound.",
    ).nullish(),
    "flag": z.string().describe("Default rule flag.").nullish(),
  }).describe("Indicates the properties of the security admin rule").nullish(),
});

/** Swamp extension model for Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections/rules. Registered at `@swamp/azure/network/network-manager-security-admin-configuration-rule-collection-rule`. */
export const model = {
  type:
    "@swamp/azure/network/network-manager-security-admin-configuration-rule-collection-rule",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Network/networkManagers/securityAdminConfigurations/ruleCollections/rules as last read from Azure",
      schema: BaseAdminRule,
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
        "A network-manager-security-admin-configuration-rule-collection-rule found by list, named from its ARM ID",
      schema: BaseAdminRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-manager-security-admin-configuration-rule-collection-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a network manager security configuration admin rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-manager-security-admin-configuration-rule-collection-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an admin rule.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Deletes the resource even if it is part of a deployed configuration. If the configuration has been deployed, the service will do a cleanup deployment in the background, prior to the delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-manager-security-admin-configuration-rule-collection-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
