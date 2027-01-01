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

// Auto-generated extension model for @swamp/azure/network/network-virtual-appliance-inbound-security-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkVirtualAppliances/inboundSecurityRules.
 *
 * NVA Inbound Security Rule resource.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/inboundSecurityRules/{ruleCollectionName}",
    "lro": true,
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
      "2024-05-01",
      "2024-03-01",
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/inboundSecurityRules/{ruleCollectionName}",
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkVirtualAppliances/inboundSecurityRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/inboundSecurityRules/{ruleCollectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkVirtualApplianceName": "networkVirtualApplianceName",
      "ruleCollectionName": "name",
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
    ],
    "fieldVersions": [
      [
        "properties.rules[].loadBalancerConfiguration",
        "2026-05-01",
        null,
      ],
      [
        "properties.rules[].loadBalancerConfiguration.loadDistribution",
        "2025-05-01",
        null,
      ],
      [
        "properties.rules[].loadBalancerConfiguration.idleTimeoutInMinutes",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkVirtualApplianceLoadBalancerConfigurationInput = z.object({
  "loadDistribution": z.string().describe(
    "The load distribution policy. Default uses a five-tuple hash of source IP, destination IP, source port, destination port, and protocol. SourceIP uses a two-tuple hash of source IP and destination IP. SourceIPProtocol uses a three-tuple hash of source IP, destination IP, and protocol. When omitted, Default is used. Known values: Default, SourceIP, SourceIPProtocol.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the load-balancing rule, in minutes. When omitted, the managed NVA platform default of 5 minutes is used. Values outside 4 through 100 are rejected with HTTP 400 InvalidParameter.",
  ).nullish(),
});

const InboundSecurityRulesInput = z.object({
  "name": z.string().describe("Name of the rule.").nullish(),
  "protocol": z.string().describe(
    "Protocol. This should be either TCP or UDP. Known values: TCP, UDP.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe("The CIDR or source IP range.")
    .nullish(),
  "destinationPortRange": z.number().int().describe(
    "NVA port ranges to be opened up. One needs to provide specific ports.",
  ).nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "NVA port ranges to be opened up. One can provide a range of ports. Allowed port value between 0 and 65535.",
  ).nullish(),
  "appliesOn": z.array(z.string()).describe(
    "Public IP name in case of Permanent Rule type & Interface Name in case of Auto Expire Rule type",
  ).nullish(),
  "loadBalancerConfiguration":
    NetworkVirtualApplianceLoadBalancerConfigurationInput.describe(
      "Configuration of the Internet Ingress load-balancing rule for a managed Network Virtual Appliance. Supported only when the enclosing ruleType is Permanent; supplying this configuration for AutoExpire rules is rejected with HTTP 400 Bad Request. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.",
    ).nullish(),
});

const InboundSecurityRulePropertiesInput = z.object({
  "ruleType": z.string().describe(
    "Rule Type. This should be either AutoExpire or Permanent. Auto Expire Rule only creates NSG rules. Permanent Rule creates NSG rule and SLB LB Rule. Known values: AutoExpire, Permanent.",
  ).nullish(),
  "rules": z.array(InboundSecurityRulesInput).describe("List of allowed rules.")
    .nullish(),
});

const NetworkVirtualApplianceLoadBalancerConfigurationCreate: z.ZodType = z
  .object({
    "loadDistribution": z.string().nullish(),
    "idleTimeoutInMinutes": z.number().int().nullish(),
  });

const InboundSecurityRulesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "protocol": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "destinationPortRange": z.number().int().nullish(),
  "destinationPortRanges": z.array(z.string()).nullish(),
  "appliesOn": z.array(z.string()).nullish(),
  "loadBalancerConfiguration":
    NetworkVirtualApplianceLoadBalancerConfigurationCreate.nullish(),
});

const InboundSecurityRulePropertiesCreate: z.ZodType = z.object({
  "ruleType": z.string().nullish(),
  "rules": z.array(InboundSecurityRulesCreate).nullish(),
});

const NetworkVirtualApplianceLoadBalancerConfiguration = z.looseObject({
  "loadDistribution": z.string().describe(
    "The load distribution policy. Default uses a five-tuple hash of source IP, destination IP, source port, destination port, and protocol. SourceIP uses a two-tuple hash of source IP and destination IP. SourceIPProtocol uses a three-tuple hash of source IP, destination IP, and protocol. When omitted, Default is used.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the load-balancing rule, in minutes. When omitted, the managed NVA platform default of 5 minutes is used. Values outside 4 through 100 are rejected with HTTP 400 InvalidParameter.",
  ).nullish(),
});

const InboundSecurityRules = z.looseObject({
  "name": z.string().describe("Name of the rule.").nullish(),
  "protocol": z.string().describe("Protocol. This should be either TCP or UDP.")
    .nullish(),
  "sourceAddressPrefix": z.string().describe("The CIDR or source IP range.")
    .nullish(),
  "destinationPortRange": z.number().int().describe(
    "NVA port ranges to be opened up. One needs to provide specific ports.",
  ).nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "NVA port ranges to be opened up. One can provide a range of ports. Allowed port value between 0 and 65535.",
  ).nullish(),
  "appliesOn": z.array(z.string()).describe(
    "Public IP name in case of Permanent Rule type & Interface Name in case of Auto Expire Rule type",
  ).nullish(),
  "loadBalancerConfiguration": NetworkVirtualApplianceLoadBalancerConfiguration
    .describe(
      "Configuration of the Internet Ingress load-balancing rule for a managed Network Virtual Appliance. Supported only when the enclosing ruleType is Permanent; supplying this configuration for AutoExpire rules is rejected with HTTP 400 Bad Request. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.",
    ).nullish(),
});

const InboundSecurityRuleProperties = z.looseObject({
  "ruleType": z.string().describe(
    "Rule Type. This should be either AutoExpire or Permanent. Auto Expire Rule only creates NSG rules. Permanent Rule creates NSG rule and SLB LB Rule.",
  ).nullish(),
  "rules": z.array(InboundSecurityRules).describe("List of allowed rules.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const InboundSecurityRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InboundSecurityRuleProperties.describe(
    "The properties of the Inbound Security Rules.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": InboundSecurityRulePropertiesCreate.nullish(),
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
  "networkVirtualApplianceName": z.string().describe(
    "Path parameter networkVirtualApplianceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-virtual-appliance-inbound-security-rule (path parameter ruleCollectionName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": InboundSecurityRulePropertiesInput.describe(
    "The properties of the Inbound Security Rules.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkVirtualAppliances/inboundSecurityRules. Registered at `@swamp/azure/network/network-virtual-appliance-inbound-security-rule`. */
export const model = {
  type: "@swamp/azure/network/network-virtual-appliance-inbound-security-rule",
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
        "Microsoft.Network/networkVirtualAppliances/inboundSecurityRules as last read from Azure",
      schema: InboundSecurityRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-virtual-appliance-inbound-security-rule, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves the available specified Network Virtual Appliance Inbound Security Rules Collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-virtual-appliance-inbound-security-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
