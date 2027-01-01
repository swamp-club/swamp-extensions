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

// Auto-generated extension model for @swamp/azure/awsconnector/network-firewall-firewall-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/networkFirewallFirewallPolicies.
 *
 * Get a NetworkFirewallFirewallPolicy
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "networkFirewallFirewallPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallFirewallPolicies/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IPSetInput = z.object({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const RuleVariablesModelInput = z.object({
  "ruleVariables": z.record(z.string(), IPSetInput.nullable()).describe(
    "Property ruleVariables",
  ).nullish(),
});

const StatefulEngineOptionsInput = z.object({
  "ruleOrder": z.string().describe(
    "Property ruleOrder Known values: DEFAULT_ACTION_ORDER, STRICT_ORDER.",
  ).nullish(),
  "streamExceptionPolicy": z.string().describe(
    "Property streamExceptionPolicy Known values: CONTINUE, DROP, REJECT.",
  ).nullish(),
});

const StatefulRuleGroupOverrideInput = z.object({
  "action": z.string().describe("Property action Known values: DROP_TO_ALERT.")
    .nullish(),
});

const StatefulRuleGroupReferenceInput = z.object({
  "override": StatefulRuleGroupOverrideInput.describe("Property override")
    .nullish(),
  "priority": z.number().int().describe("Property priority").nullish(),
  "resourceArn": z.string().describe("A resource ARN.").nullish(),
});

const DimensionInput = z.object({
  "value": z.string().describe("Property value").nullish(),
});

const PublishMetricActionInput = z.object({
  "dimensions": z.array(DimensionInput).describe("Property dimensions")
    .nullish(),
});

const ActionDefinitionInput = z.object({
  "publishMetricAction": PublishMetricActionInput.describe(
    "Property publishMetricAction",
  ).nullish(),
});

const CustomActionInput = z.object({
  "actionDefinition": ActionDefinitionInput.describe(
    "Property actionDefinition",
  ).nullish(),
  "actionName": z.string().describe("Property actionName").nullish(),
});

const StatelessRuleGroupReferenceInput = z.object({
  "priority": z.number().int().describe("Property priority").nullish(),
  "resourceArn": z.string().describe("A resource ARN.").nullish(),
});

const FirewallPolicyInput = z.object({
  "policyVariables": RuleVariablesModelInput.describe(
    "Property policyVariables",
  ).nullish(),
  "statefulDefaultActions": z.array(z.string()).describe(
    "Property statefulDefaultActions",
  ).nullish(),
  "statefulEngineOptions": StatefulEngineOptionsInput.describe(
    "Property statefulEngineOptions",
  ).nullish(),
  "statefulRuleGroupReferences": z.array(StatefulRuleGroupReferenceInput)
    .describe("Property statefulRuleGroupReferences").nullish(),
  "statelessCustomActions": z.array(CustomActionInput).describe(
    "Property statelessCustomActions",
  ).nullish(),
  "statelessDefaultActions": z.array(z.string()).describe(
    "Property statelessDefaultActions",
  ).nullish(),
  "statelessFragmentDefaultActions": z.array(z.string()).describe(
    "Property statelessFragmentDefaultActions",
  ).nullish(),
  "statelessRuleGroupReferences": z.array(StatelessRuleGroupReferenceInput)
    .describe("Property statelessRuleGroupReferences").nullish(),
  "tlsInspectionConfigurationArn": z.string().describe("A resource ARN.")
    .nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsNetworkFirewallFirewallPolicyPropertiesInput = z.object({
  "description": z.string().describe("Property description").nullish(),
  "firewallPolicy": FirewallPolicyInput.describe("Property firewallPolicy")
    .nullish(),
  "firewallPolicyArn": z.string().describe("A resource ARN.").nullish(),
  "firewallPolicyId": z.string().describe("Property firewallPolicyId")
    .nullish(),
  "firewallPolicyName": z.string().describe("Property firewallPolicyName")
    .nullish(),
  "tags": z.array(TagInput).describe("Property tags").nullish(),
});

const NetworkFirewallFirewallPolicyPropertiesInput = z.object({
  "awsProperties": AwsNetworkFirewallFirewallPolicyPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const IPSetCreate: z.ZodType = z.object({
  "definition": z.array(z.string()).nullish(),
});

const RuleVariablesModelCreate: z.ZodType = z.object({
  "ruleVariables": z.record(z.string(), IPSetCreate.nullable()).nullish(),
});

const StatefulEngineOptionsCreate: z.ZodType = z.object({
  "ruleOrder": z.string().nullish(),
  "streamExceptionPolicy": z.string().nullish(),
});

const StatefulRuleGroupOverrideCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
});

const StatefulRuleGroupReferenceCreate: z.ZodType = z.object({
  "override": StatefulRuleGroupOverrideCreate.nullish(),
  "priority": z.number().int().nullish(),
  "resourceArn": z.string().nullish(),
});

const DimensionCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PublishMetricActionCreate: z.ZodType = z.object({
  "dimensions": z.array(DimensionCreate).nullish(),
});

const ActionDefinitionCreate: z.ZodType = z.object({
  "publishMetricAction": PublishMetricActionCreate.nullish(),
});

const CustomActionCreate: z.ZodType = z.object({
  "actionDefinition": ActionDefinitionCreate.nullish(),
  "actionName": z.string().nullish(),
});

const StatelessRuleGroupReferenceCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "resourceArn": z.string().nullish(),
});

const FirewallPolicyCreate: z.ZodType = z.object({
  "policyVariables": RuleVariablesModelCreate.nullish(),
  "statefulDefaultActions": z.array(z.string()).nullish(),
  "statefulEngineOptions": StatefulEngineOptionsCreate.nullish(),
  "statefulRuleGroupReferences": z.array(StatefulRuleGroupReferenceCreate)
    .nullish(),
  "statelessCustomActions": z.array(CustomActionCreate).nullish(),
  "statelessDefaultActions": z.array(z.string()).nullish(),
  "statelessFragmentDefaultActions": z.array(z.string()).nullish(),
  "statelessRuleGroupReferences": z.array(StatelessRuleGroupReferenceCreate)
    .nullish(),
  "tlsInspectionConfigurationArn": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsNetworkFirewallFirewallPolicyPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "firewallPolicy": FirewallPolicyCreate.nullish(),
  "firewallPolicyArn": z.string().nullish(),
  "firewallPolicyId": z.string().nullish(),
  "firewallPolicyName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
});

const NetworkFirewallFirewallPolicyPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsNetworkFirewallFirewallPolicyPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const IPSet = z.looseObject({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const RuleVariablesModel = z.looseObject({
  "ruleVariables": z.record(z.string(), IPSet.nullable()).describe(
    "Property ruleVariables",
  ).nullish(),
});

const StatefulEngineOptions = z.looseObject({
  "ruleOrder": z.string().describe("Property ruleOrder").nullish(),
  "streamExceptionPolicy": z.string().describe("Property streamExceptionPolicy")
    .nullish(),
});

const StatefulRuleGroupOverride = z.looseObject({
  "action": z.string().describe("Property action").nullish(),
});

const StatefulRuleGroupReference = z.looseObject({
  "override": StatefulRuleGroupOverride.describe("Property override").nullish(),
  "priority": z.number().int().describe("Property priority").nullish(),
  "resourceArn": z.string().describe("A resource ARN.").nullish(),
});

const Dimension = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PublishMetricAction = z.looseObject({
  "dimensions": z.array(Dimension).describe("Property dimensions").nullish(),
});

const ActionDefinition = z.looseObject({
  "publishMetricAction": PublishMetricAction.describe(
    "Property publishMetricAction",
  ).nullish(),
});

const CustomAction = z.looseObject({
  "actionDefinition": ActionDefinition.describe("Property actionDefinition")
    .nullish(),
  "actionName": z.string().describe("Property actionName").nullish(),
});

const StatelessRuleGroupReference = z.looseObject({
  "priority": z.number().int().describe("Property priority").nullish(),
  "resourceArn": z.string().describe("A resource ARN.").nullish(),
});

const FirewallPolicy = z.looseObject({
  "policyVariables": RuleVariablesModel.describe("Property policyVariables")
    .nullish(),
  "statefulDefaultActions": z.array(z.string()).describe(
    "Property statefulDefaultActions",
  ).nullish(),
  "statefulEngineOptions": StatefulEngineOptions.describe(
    "Property statefulEngineOptions",
  ).nullish(),
  "statefulRuleGroupReferences": z.array(StatefulRuleGroupReference).describe(
    "Property statefulRuleGroupReferences",
  ).nullish(),
  "statelessCustomActions": z.array(CustomAction).describe(
    "Property statelessCustomActions",
  ).nullish(),
  "statelessDefaultActions": z.array(z.string()).describe(
    "Property statelessDefaultActions",
  ).nullish(),
  "statelessFragmentDefaultActions": z.array(z.string()).describe(
    "Property statelessFragmentDefaultActions",
  ).nullish(),
  "statelessRuleGroupReferences": z.array(StatelessRuleGroupReference).describe(
    "Property statelessRuleGroupReferences",
  ).nullish(),
  "tlsInspectionConfigurationArn": z.string().describe("A resource ARN.")
    .nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsNetworkFirewallFirewallPolicyProperties = z.looseObject({
  "description": z.string().describe("Property description").nullish(),
  "firewallPolicy": FirewallPolicy.describe("Property firewallPolicy")
    .nullish(),
  "firewallPolicyArn": z.string().describe("A resource ARN.").nullish(),
  "firewallPolicyId": z.string().describe("Property firewallPolicyId")
    .nullish(),
  "firewallPolicyName": z.string().describe("Property firewallPolicyName")
    .nullish(),
  "tags": z.array(Tag).describe("Property tags").nullish(),
});

const NetworkFirewallFirewallPolicyProperties = z.looseObject({
  "awsProperties": AwsNetworkFirewallFirewallPolicyProperties.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const NetworkFirewallFirewallPolicy = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": NetworkFirewallFirewallPolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFirewallFirewallPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the network-firewall-firewall-policy (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkFirewallFirewallPolicyPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/networkFirewallFirewallPolicies. Registered at `@swamp/azure/awsconnector/network-firewall-firewall-policy`. */
export const model = {
  type: "@swamp/azure/awsconnector/network-firewall-firewall-policy",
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
        "Microsoft.AwsConnector/networkFirewallFirewallPolicies as last read from Azure",
      schema: NetworkFirewallFirewallPolicy,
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
        "A network-firewall-firewall-policy found by list, named from its ARM ID",
      schema: NetworkFirewallFirewallPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-firewall-firewall-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NetworkFirewallFirewallPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-firewall-firewall-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NetworkFirewallFirewallPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NetworkFirewallFirewallPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-firewall-firewall-policy resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
