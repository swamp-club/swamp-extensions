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

// Auto-generated extension model for @swamp/azure/awsconnector/network-firewall-rule-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/networkFirewallRuleGroups.
 *
 * Get a NetworkFirewallRuleGroup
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups",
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
    "resourceType": "networkFirewallRuleGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/networkFirewallRuleGroups/{name}",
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

const IPSetReferenceInput = z.object({
  "referenceArn": z.string().describe("A resource ARN.").nullish(),
});

const ReferenceSetsInput = z.object({
  "ipSetReferences": z.record(z.string(), IPSetReferenceInput.nullable())
    .describe("Property ipSetReferences").nullish(),
});

const IPSetInput = z.object({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const PortSetInput = z.object({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const RuleVariablesInput = z.object({
  "ipSets": z.record(z.string(), IPSetInput.nullable()).describe(
    "Property ipSets",
  ).nullish(),
  "portSets": z.record(z.string(), PortSetInput.nullable()).describe(
    "Property portSets",
  ).nullish(),
});

const RulesSourceListInput = z.object({
  "generatedRulesType": z.string().describe(
    "Property generatedRulesType Known values: ALLOWLIST, DENYLIST.",
  ).nullish(),
  "targetTypes": z.array(z.string()).describe("Property targetTypes").nullish(),
  "targets": z.array(z.string()).describe("Property targets").nullish(),
});

const HeaderInput = z.object({
  "destination": z.string().describe("Property destination").nullish(),
  "destinationPort": z.string().describe("Property destinationPort").nullish(),
  "direction": z.string().describe(
    "Property direction Known values: ANY, FORWARD.",
  ).nullish(),
  "protocol": z.string().describe(
    "Property protocol Known values: DCERPC, DHCP, DNS, FTP, HTTP, ICMP, IKEV2, IMAP, IP, KRB5, MSN, NTP, SMB, SMTP, SSH, TCP, TFTP, TLS, UDP.",
  ).nullish(),
  "source": z.string().describe("Property source").nullish(),
  "sourcePort": z.string().describe("Property sourcePort").nullish(),
});

const RuleOptionInput = z.object({
  "keyword": z.string().describe("Property keyword").nullish(),
  "settings": z.array(z.string()).describe("Property settings").nullish(),
});

const StatefulRuleInput = z.object({
  "action": z.string().describe(
    "Property action Known values: ALERT, DROP, PASS, REJECT.",
  ).nullish(),
  "header": HeaderInput.describe("Property header").nullish(),
  "ruleOptions": z.array(RuleOptionInput).describe("Property ruleOptions")
    .nullish(),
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

const PortRangeInput = z.object({
  "fromPort": z.number().int().describe("Property fromPort").nullish(),
  "toPort": z.number().int().describe("Property toPort").nullish(),
});

const AddressInput = z.object({
  "addressDefinition": z.string().describe("Property addressDefinition")
    .nullish(),
});

const TCPFlagFieldInput = z.object({
  "flags": z.array(z.string()).describe("Property flags").nullish(),
  "masks": z.array(z.string()).describe("Property masks").nullish(),
});

const MatchAttributesInput = z.object({
  "destinationPorts": z.array(PortRangeInput).describe(
    "Property destinationPorts",
  ).nullish(),
  "destinations": z.array(AddressInput).describe("Property destinations")
    .nullish(),
  "protocols": z.array(z.number().int()).describe("Property protocols")
    .nullish(),
  "sourcePorts": z.array(PortRangeInput).describe("Property sourcePorts")
    .nullish(),
  "sources": z.array(AddressInput).describe("Property sources").nullish(),
  "tcpFlags": z.array(TCPFlagFieldInput).describe("Property tcpFlags")
    .nullish(),
});

const RuleDefinitionInput = z.object({
  "actions": z.array(z.string()).describe("Property actions").nullish(),
  "matchAttributes": MatchAttributesInput.describe("Property matchAttributes")
    .nullish(),
});

const StatelessRuleInput = z.object({
  "priority": z.number().int().describe("Property priority").nullish(),
  "ruleDefinition": RuleDefinitionInput.describe("Property ruleDefinition")
    .nullish(),
});

const StatelessRulesAndCustomActionsInput = z.object({
  "customActions": z.array(CustomActionInput).describe("Property customActions")
    .nullish(),
  "statelessRules": z.array(StatelessRuleInput).describe(
    "Property statelessRules",
  ).nullish(),
});

const RulesSourceInput = z.object({
  "rulesSourceList": RulesSourceListInput.describe("Property rulesSourceList")
    .nullish(),
  "rulesString": z.string().describe("Property rulesString").nullish(),
  "statefulRules": z.array(StatefulRuleInput).describe("Property statefulRules")
    .nullish(),
  "statelessRulesAndCustomActions": StatelessRulesAndCustomActionsInput
    .describe("Property statelessRulesAndCustomActions").nullish(),
});

const StatefulRuleOptionsInput = z.object({
  "ruleOrder": z.string().describe(
    "Property ruleOrder Known values: DEFAULT_ACTION_ORDER, STRICT_ORDER.",
  ).nullish(),
});

const RuleGroupInput = z.object({
  "referenceSets": ReferenceSetsInput.describe("Property referenceSets")
    .nullish(),
  "ruleVariables": RuleVariablesInput.describe("Property ruleVariables")
    .nullish(),
  "rulesSource": RulesSourceInput.describe("Property rulesSource").nullish(),
  "statefulRuleOptions": StatefulRuleOptionsInput.describe(
    "Property statefulRuleOptions",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsNetworkFirewallRuleGroupPropertiesInput = z.object({
  "capacity": z.number().int().describe("Property capacity").nullish(),
  "description": z.string().describe("Property description").nullish(),
  "ruleGroup": RuleGroupInput.describe("Property ruleGroup").nullish(),
  "ruleGroupArn": z.string().describe("A resource ARN.").nullish(),
  "ruleGroupId": z.string().describe("Property ruleGroupId").nullish(),
  "ruleGroupName": z.string().describe("Property ruleGroupName").nullish(),
  "tags": z.array(TagInput).describe("Property tags").nullish(),
  "type": z.string().describe(
    "Property type Known values: STATEFUL, STATELESS.",
  ).nullish(),
});

const NetworkFirewallRuleGroupPropertiesInput = z.object({
  "awsProperties": AwsNetworkFirewallRuleGroupPropertiesInput.describe(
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

const IPSetReferenceCreate: z.ZodType = z.object({
  "referenceArn": z.string().nullish(),
});

const ReferenceSetsCreate: z.ZodType = z.object({
  "ipSetReferences": z.record(z.string(), IPSetReferenceCreate.nullable())
    .nullish(),
});

const IPSetCreate: z.ZodType = z.object({
  "definition": z.array(z.string()).nullish(),
});

const PortSetCreate: z.ZodType = z.object({
  "definition": z.array(z.string()).nullish(),
});

const RuleVariablesCreate: z.ZodType = z.object({
  "ipSets": z.record(z.string(), IPSetCreate.nullable()).nullish(),
  "portSets": z.record(z.string(), PortSetCreate.nullable()).nullish(),
});

const RulesSourceListCreate: z.ZodType = z.object({
  "generatedRulesType": z.string().nullish(),
  "targetTypes": z.array(z.string()).nullish(),
  "targets": z.array(z.string()).nullish(),
});

const HeaderCreate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "destinationPort": z.string().nullish(),
  "direction": z.string().nullish(),
  "protocol": z.string().nullish(),
  "source": z.string().nullish(),
  "sourcePort": z.string().nullish(),
});

const RuleOptionCreate: z.ZodType = z.object({
  "keyword": z.string().nullish(),
  "settings": z.array(z.string()).nullish(),
});

const StatefulRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "header": HeaderCreate.nullish(),
  "ruleOptions": z.array(RuleOptionCreate).nullish(),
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

const PortRangeCreate: z.ZodType = z.object({
  "fromPort": z.number().int().nullish(),
  "toPort": z.number().int().nullish(),
});

const AddressCreate: z.ZodType = z.object({
  "addressDefinition": z.string().nullish(),
});

const TCPFlagFieldCreate: z.ZodType = z.object({
  "flags": z.array(z.string()).nullish(),
  "masks": z.array(z.string()).nullish(),
});

const MatchAttributesCreate: z.ZodType = z.object({
  "destinationPorts": z.array(PortRangeCreate).nullish(),
  "destinations": z.array(AddressCreate).nullish(),
  "protocols": z.array(z.number().int()).nullish(),
  "sourcePorts": z.array(PortRangeCreate).nullish(),
  "sources": z.array(AddressCreate).nullish(),
  "tcpFlags": z.array(TCPFlagFieldCreate).nullish(),
});

const RuleDefinitionCreate: z.ZodType = z.object({
  "actions": z.array(z.string()).nullish(),
  "matchAttributes": MatchAttributesCreate.nullish(),
});

const StatelessRuleCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "ruleDefinition": RuleDefinitionCreate.nullish(),
});

const StatelessRulesAndCustomActionsCreate: z.ZodType = z.object({
  "customActions": z.array(CustomActionCreate).nullish(),
  "statelessRules": z.array(StatelessRuleCreate).nullish(),
});

const RulesSourceCreate: z.ZodType = z.object({
  "rulesSourceList": RulesSourceListCreate.nullish(),
  "rulesString": z.string().nullish(),
  "statefulRules": z.array(StatefulRuleCreate).nullish(),
  "statelessRulesAndCustomActions": StatelessRulesAndCustomActionsCreate
    .nullish(),
});

const StatefulRuleOptionsCreate: z.ZodType = z.object({
  "ruleOrder": z.string().nullish(),
});

const RuleGroupCreate: z.ZodType = z.object({
  "referenceSets": ReferenceSetsCreate.nullish(),
  "ruleVariables": RuleVariablesCreate.nullish(),
  "rulesSource": RulesSourceCreate.nullish(),
  "statefulRuleOptions": StatefulRuleOptionsCreate.nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsNetworkFirewallRuleGroupPropertiesCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "description": z.string().nullish(),
  "ruleGroup": RuleGroupCreate.nullish(),
  "ruleGroupArn": z.string().nullish(),
  "ruleGroupId": z.string().nullish(),
  "ruleGroupName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "type": z.string().nullish(),
});

const NetworkFirewallRuleGroupPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsNetworkFirewallRuleGroupPropertiesCreate.nullish(),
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

const IPSetReference = z.looseObject({
  "referenceArn": z.string().describe("A resource ARN.").nullish(),
});

const ReferenceSets = z.looseObject({
  "ipSetReferences": z.record(z.string(), IPSetReference.nullable()).describe(
    "Property ipSetReferences",
  ).nullish(),
});

const IPSet = z.looseObject({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const PortSet = z.looseObject({
  "definition": z.array(z.string()).describe("Property definition").nullish(),
});

const RuleVariables = z.looseObject({
  "ipSets": z.record(z.string(), IPSet.nullable()).describe("Property ipSets")
    .nullish(),
  "portSets": z.record(z.string(), PortSet.nullable()).describe(
    "Property portSets",
  ).nullish(),
});

const RulesSourceList = z.looseObject({
  "generatedRulesType": z.string().describe("Property generatedRulesType")
    .nullish(),
  "targetTypes": z.array(z.string()).describe("Property targetTypes").nullish(),
  "targets": z.array(z.string()).describe("Property targets").nullish(),
});

const Header = z.looseObject({
  "destination": z.string().describe("Property destination").nullish(),
  "destinationPort": z.string().describe("Property destinationPort").nullish(),
  "direction": z.string().describe("Property direction").nullish(),
  "protocol": z.string().describe("Property protocol").nullish(),
  "source": z.string().describe("Property source").nullish(),
  "sourcePort": z.string().describe("Property sourcePort").nullish(),
});

const RuleOption = z.looseObject({
  "keyword": z.string().describe("Property keyword").nullish(),
  "settings": z.array(z.string()).describe("Property settings").nullish(),
});

const StatefulRule = z.looseObject({
  "action": z.string().describe("Property action").nullish(),
  "header": Header.describe("Property header").nullish(),
  "ruleOptions": z.array(RuleOption).describe("Property ruleOptions").nullish(),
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

const PortRange = z.looseObject({
  "fromPort": z.number().int().describe("Property fromPort").nullish(),
  "toPort": z.number().int().describe("Property toPort").nullish(),
});

const Address = z.looseObject({
  "addressDefinition": z.string().describe("Property addressDefinition")
    .nullish(),
});

const TCPFlagField = z.looseObject({
  "flags": z.array(z.string()).describe("Property flags").nullish(),
  "masks": z.array(z.string()).describe("Property masks").nullish(),
});

const MatchAttributes = z.looseObject({
  "destinationPorts": z.array(PortRange).describe("Property destinationPorts")
    .nullish(),
  "destinations": z.array(Address).describe("Property destinations").nullish(),
  "protocols": z.array(z.number().int()).describe("Property protocols")
    .nullish(),
  "sourcePorts": z.array(PortRange).describe("Property sourcePorts").nullish(),
  "sources": z.array(Address).describe("Property sources").nullish(),
  "tcpFlags": z.array(TCPFlagField).describe("Property tcpFlags").nullish(),
});

const RuleDefinition = z.looseObject({
  "actions": z.array(z.string()).describe("Property actions").nullish(),
  "matchAttributes": MatchAttributes.describe("Property matchAttributes")
    .nullish(),
});

const StatelessRule = z.looseObject({
  "priority": z.number().int().describe("Property priority").nullish(),
  "ruleDefinition": RuleDefinition.describe("Property ruleDefinition")
    .nullish(),
});

const StatelessRulesAndCustomActions = z.looseObject({
  "customActions": z.array(CustomAction).describe("Property customActions")
    .nullish(),
  "statelessRules": z.array(StatelessRule).describe("Property statelessRules")
    .nullish(),
});

const RulesSource = z.looseObject({
  "rulesSourceList": RulesSourceList.describe("Property rulesSourceList")
    .nullish(),
  "rulesString": z.string().describe("Property rulesString").nullish(),
  "statefulRules": z.array(StatefulRule).describe("Property statefulRules")
    .nullish(),
  "statelessRulesAndCustomActions": StatelessRulesAndCustomActions.describe(
    "Property statelessRulesAndCustomActions",
  ).nullish(),
});

const StatefulRuleOptions = z.looseObject({
  "ruleOrder": z.string().describe("Property ruleOrder").nullish(),
});

const RuleGroup = z.looseObject({
  "referenceSets": ReferenceSets.describe("Property referenceSets").nullish(),
  "ruleVariables": RuleVariables.describe("Property ruleVariables").nullish(),
  "rulesSource": RulesSource.describe("Property rulesSource").nullish(),
  "statefulRuleOptions": StatefulRuleOptions.describe(
    "Property statefulRuleOptions",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsNetworkFirewallRuleGroupProperties = z.looseObject({
  "capacity": z.number().int().describe("Property capacity").nullish(),
  "description": z.string().describe("Property description").nullish(),
  "ruleGroup": RuleGroup.describe("Property ruleGroup").nullish(),
  "ruleGroupArn": z.string().describe("A resource ARN.").nullish(),
  "ruleGroupId": z.string().describe("Property ruleGroupId").nullish(),
  "ruleGroupName": z.string().describe("Property ruleGroupName").nullish(),
  "tags": z.array(Tag).describe("Property tags").nullish(),
  "type": z.string().describe("Property type").nullish(),
});

const NetworkFirewallRuleGroupProperties = z.looseObject({
  "awsProperties": AwsNetworkFirewallRuleGroupProperties.describe(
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

const NetworkFirewallRuleGroup = z.looseObject({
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
  "properties": NetworkFirewallRuleGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFirewallRuleGroupPropertiesCreate.nullish(),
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
    "Name of the network-firewall-rule-group (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkFirewallRuleGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/networkFirewallRuleGroups. Registered at `@swamp/azure/awsconnector/network-firewall-rule-group`. */
export const model = {
  type: "@swamp/azure/awsconnector/network-firewall-rule-group",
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
        "Microsoft.AwsConnector/networkFirewallRuleGroups as last read from Azure",
      schema: NetworkFirewallRuleGroup,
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
        "A network-firewall-rule-group found by list, named from its ARM ID",
      schema: NetworkFirewallRuleGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-firewall-rule-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NetworkFirewallRuleGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-firewall-rule-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NetworkFirewallRuleGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NetworkFirewallRuleGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-firewall-rule-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
