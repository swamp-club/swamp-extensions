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

// Auto-generated extension model for @swamp/azure/servicenetworking/traffic-controller-security-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceNetworking/trafficControllers/securityPolicies.
 *
 * SecurityPolicy Subresource of Traffic Controller.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies/{securityPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies/{securityPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies/{securityPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies/{securityPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
  },
  "list:listByTrafficController": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceNetworking",
    "resourceType": "trafficControllers/securityPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/securityPolicies/{securityPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "trafficControllerName": "trafficControllerName",
      "securityPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.ipAccessRulesPolicy",
        "2026-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WafPolicyInput = z.object({
  "id": z.string().describe("Resource ID of the WAF"),
});

const IpAccessRuleInput = z.object({
  "name": z.string().describe("Name of the Ip Access Rule"),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 1 and 500. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "Source Address Prefixed Applied by the Rule. Asterisk '*' can also be used to match all source IPs.",
  ),
  "action": z.string().describe(
    "Action of the Rule Known values: allow, deny.",
  ),
});

const IpAccessRulesPolicyInput = z.object({
  "rules": z.array(IpAccessRuleInput).describe("Ip Access Policy Rules List")
    .nullish(),
});

const WafPolicyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpAccessRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "sourceAddressPrefixes": z.array(z.string()).nullish(),
  "action": z.string().nullish(),
});

const IpAccessRulesPolicyCreate: z.ZodType = z.object({
  "rules": z.array(IpAccessRuleCreate).nullish(),
});

const SecurityPolicyPropertiesCreate: z.ZodType = z.object({
  "wafPolicy": WafPolicyCreate.nullish(),
  "ipAccessRulesPolicy": IpAccessRulesPolicyCreate.nullish(),
});

const WafPolicyUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpAccessRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "sourceAddressPrefixes": z.array(z.string()).nullish(),
  "action": z.string().nullish(),
});

const IpAccessRulesPolicyUpdate: z.ZodType = z.object({
  "rules": z.array(IpAccessRuleUpdate).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "wafPolicy": WafPolicyUpdate.nullish(),
  "ipAccessRulesPolicy": IpAccessRulesPolicyUpdate.nullish(),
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

const WafPolicy = z.looseObject({
  "id": z.string().describe("Resource ID of the WAF").nullish(),
});

const IpAccessRule = z.looseObject({
  "name": z.string().describe("Name of the Ip Access Rule").nullish(),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 1 and 500. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "Source Address Prefixed Applied by the Rule. Asterisk '*' can also be used to match all source IPs.",
  ).nullish(),
  "action": z.string().describe("Action of the Rule").nullish(),
});

const IpAccessRulesPolicy = z.looseObject({
  "rules": z.array(IpAccessRule).describe("Ip Access Policy Rules List")
    .nullish(),
});

const SecurityPolicyProperties = z.looseObject({
  "policyType": z.string().describe(
    "Type of the Traffic Controller Security Policy",
  ).nullish(),
  "wafPolicy": WafPolicy.describe(
    "Web Application Firewall Policy of the Traffic Controller Security Policy. Single Security Policy can have only one policy type set.",
  ).nullish(),
  "ipAccessRulesPolicy": IpAccessRulesPolicy.describe(
    "Ip Access Policy of the Traffic Controller Security Policy. Single Security Policy can have only one policy type set.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State of Traffic Controller SecurityPolicy Resource",
  ).nullish(),
});

const SecurityPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("SecurityPolicy").nullish(),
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
  "properties": SecurityPolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SecurityPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "trafficControllerName": z.string().describe(
    "Path parameter trafficControllerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the traffic-controller-security-policy (path parameter securityPolicyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "wafPolicy": WafPolicyInput.describe(
      "Web Application Firewall Policy of the Traffic Controller Security Policy. Single Security Policy can have only one policy type set.",
    ).nullish(),
    "ipAccessRulesPolicy": IpAccessRulesPolicyInput.describe(
      "Ip Access Policy of the Traffic Controller Security Policy. Single Security Policy can have only one policy type set.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ServiceNetworking/trafficControllers/securityPolicies. Registered at `@swamp/azure/servicenetworking/traffic-controller-security-policy`. */
export const model = {
  type: "@swamp/azure/servicenetworking/traffic-controller-security-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, trafficControllerName, name, tags, location, properties",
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
        "Microsoft.ServiceNetworking/trafficControllers/securityPolicies as last read from Azure",
      schema: SecurityPolicy,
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
        "A traffic-controller-security-policy found by list, named from its ARM ID",
      schema: SecurityPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the traffic-controller-security-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SecurityPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the traffic-controller-security-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SecurityPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SecurityPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List traffic-controller-security-policy resources; each is stored as an item named from its ARM ID. Operations: listByTrafficController.",
      arguments: z.object({
        listOperation: z.enum(["listByTrafficController"]).default(
          "listByTrafficController",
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
