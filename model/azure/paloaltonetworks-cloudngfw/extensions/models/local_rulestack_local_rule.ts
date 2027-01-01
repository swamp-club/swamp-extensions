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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-local-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks/localRules.
 *
 * LocalRulestack rule list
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "list:listByLocalRulestacks": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "getCounters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}/getCounters",
    "lro": false,
    "query": [
      {
        "arg": "firewallName",
        "wire": "firewallName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "refreshCounters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}/refreshCounters",
    "lro": false,
    "query": [
      {
        "arg": "firewallName",
        "wire": "firewallName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "resetCounters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}/resetCounters",
    "lro": false,
    "query": [
      {
        "arg": "firewallName",
        "wire": "firewallName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "localRulestacks/localRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "localRulestackName": "localRulestackName",
      "priority": "name",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-08",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceAddrInput = z.object({
  "cidrs": z.array(z.string()).describe("special value 'any'").nullish(),
  "countries": z.array(z.string()).describe("list of countries").nullish(),
  "feeds": z.array(z.string()).describe("list of feeds").nullish(),
  "prefixLists": z.array(z.string()).describe("prefix list").nullish(),
});

const DestinationAddrInput = z.object({
  "cidrs": z.array(z.string()).describe("special value 'any'").nullish(),
  "countries": z.array(z.string()).describe("list of countries").nullish(),
  "feeds": z.array(z.string()).describe("list of feeds").nullish(),
  "prefixLists": z.array(z.string()).describe("prefix list").nullish(),
  "fqdnLists": z.array(z.string()).describe("fqdn list").nullish(),
});

const CategoryInput = z.object({
  "urlCustom": z.array(z.string()).describe("custom URL"),
  "feeds": z.array(z.string()).describe("feed list"),
});

const TagInfoInput = z.object({
  "key": z.string().describe("tag name"),
  "value": z.string().describe("tag value"),
});

const RuleEntryInput = z.object({
  "etag": z.string().describe("etag info").nullish(),
  "ruleName": z.string().describe("rule name"),
  "description": z.string().describe("rule description").nullish(),
  "ruleState": z.string().describe(
    "state of this rule Known values: DISABLED, ENABLED.",
  ).nullish(),
  "source": SourceAddrInput.describe("source address").nullish(),
  "negateSource": z.string().describe(
    "cidr should not be 'any' Known values: TRUE, FALSE.",
  ).nullish(),
  "destination": DestinationAddrInput.describe("destination address").nullish(),
  "negateDestination": z.string().describe(
    "cidr should not be 'any' Known values: TRUE, FALSE.",
  ).nullish(),
  "applications": z.array(z.string()).describe("array of rule applications")
    .nullish(),
  "category": CategoryInput.describe("rule category").nullish(),
  "protocol": z.string().describe(
    "any, application-default, TCP:number, UDP:number",
  ).nullish(),
  "protocolPortList": z.array(z.string()).describe("prot port list").nullish(),
  "inboundInspectionCertificate": z.string().describe(
    "inbound Inspection Certificate",
  ).nullish(),
  "auditComment": z.string().describe("rule comment").nullish(),
  "actionType": z.string().describe(
    "rule action Known values: Allow, DenySilent, DenyResetServer, DenyResetBoth.",
  ).nullish(),
  "enableLogging": z.string().describe(
    "enable or disable logging Known values: DISABLED, ENABLED.",
  ).nullish(),
  "decryptionRuleType": z.string().describe(
    "enable or disable decryption Known values: SSLOutboundInspection, SSLInboundInspection, None.",
  ).nullish(),
  "tags": z.array(TagInfoInput).describe("tag for rule").nullish(),
});

const SourceAddrCreate: z.ZodType = z.object({
  "cidrs": z.array(z.string()).nullish(),
  "countries": z.array(z.string()).nullish(),
  "feeds": z.array(z.string()).nullish(),
  "prefixLists": z.array(z.string()).nullish(),
});

const DestinationAddrCreate: z.ZodType = z.object({
  "cidrs": z.array(z.string()).nullish(),
  "countries": z.array(z.string()).nullish(),
  "feeds": z.array(z.string()).nullish(),
  "prefixLists": z.array(z.string()).nullish(),
  "fqdnLists": z.array(z.string()).nullish(),
});

const CategoryCreate: z.ZodType = z.object({
  "urlCustom": z.array(z.string()).nullish(),
  "feeds": z.array(z.string()).nullish(),
});

const TagInfoCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RuleEntryCreate: z.ZodType = z.object({
  "etag": z.string().nullish(),
  "ruleName": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleState": z.string().nullish(),
  "source": SourceAddrCreate.nullish(),
  "negateSource": z.string().nullish(),
  "destination": DestinationAddrCreate.nullish(),
  "negateDestination": z.string().nullish(),
  "applications": z.array(z.string()).nullish(),
  "category": CategoryCreate.nullish(),
  "protocol": z.string().nullish(),
  "protocolPortList": z.array(z.string()).nullish(),
  "inboundInspectionCertificate": z.string().nullish(),
  "auditComment": z.string().nullish(),
  "actionType": z.string().nullish(),
  "enableLogging": z.string().nullish(),
  "decryptionRuleType": z.string().nullish(),
  "tags": z.array(TagInfoCreate).nullish(),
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

const SourceAddr = z.looseObject({
  "cidrs": z.array(z.string()).describe("special value 'any'").nullish(),
  "countries": z.array(z.string()).describe("list of countries").nullish(),
  "feeds": z.array(z.string()).describe("list of feeds").nullish(),
  "prefixLists": z.array(z.string()).describe("prefix list").nullish(),
});

const DestinationAddr = z.looseObject({
  "cidrs": z.array(z.string()).describe("special value 'any'").nullish(),
  "countries": z.array(z.string()).describe("list of countries").nullish(),
  "feeds": z.array(z.string()).describe("list of feeds").nullish(),
  "prefixLists": z.array(z.string()).describe("prefix list").nullish(),
  "fqdnLists": z.array(z.string()).describe("fqdn list").nullish(),
});

const Category = z.looseObject({
  "urlCustom": z.array(z.string()).describe("custom URL").nullish(),
  "feeds": z.array(z.string()).describe("feed list").nullish(),
});

const TagInfo = z.looseObject({
  "key": z.string().describe("tag name").nullish(),
  "value": z.string().describe("tag value").nullish(),
});

const RuleEntry = z.looseObject({
  "etag": z.string().describe("etag info").nullish(),
  "ruleName": z.string().describe("rule name").nullish(),
  "priority": z.number().int().nullish(),
  "description": z.string().describe("rule description").nullish(),
  "ruleState": z.string().describe("state of this rule").nullish(),
  "source": SourceAddr.describe("source address").nullish(),
  "negateSource": z.string().describe("cidr should not be 'any'").nullish(),
  "destination": DestinationAddr.describe("destination address").nullish(),
  "negateDestination": z.string().describe("cidr should not be 'any'")
    .nullish(),
  "applications": z.array(z.string()).describe("array of rule applications")
    .nullish(),
  "category": Category.describe("rule category").nullish(),
  "protocol": z.string().describe(
    "any, application-default, TCP:number, UDP:number",
  ).nullish(),
  "protocolPortList": z.array(z.string()).describe("prot port list").nullish(),
  "inboundInspectionCertificate": z.string().describe(
    "inbound Inspection Certificate",
  ).nullish(),
  "auditComment": z.string().describe("rule comment").nullish(),
  "actionType": z.string().describe("rule action").nullish(),
  "enableLogging": z.string().describe("enable or disable logging").nullish(),
  "decryptionRuleType": z.string().describe("enable or disable decryption")
    .nullish(),
  "tags": z.array(TagInfo).describe("tag for rule").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const LocalRulesResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Local Rule priority").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RuleEntry.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RuleEntryCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "localRulestackName": z.string().describe(
    "Path parameter localRulestackName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the local-rulestack-local-rule (path parameter priority).",
  ).optional(),
  "properties": RuleEntryInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks/localRules. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-local-rule`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack-local-rule",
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
        "PaloAltoNetworks.Cloudngfw/localRulestacks/localRules as last read from Azure",
      schema: LocalRulesResource,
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
        "A local-rulestack-local-rule found by list, named from its ARM ID",
      schema: LocalRulesResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the local-rulestack-local-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a LocalRulesResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the local-rulestack-local-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a LocalRulesResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List local-rulestack-local-rule resources; each is stored as an item named from its ARM ID. Operations: listByLocalRulestacks.",
      arguments: z.object({
        listOperation: z.enum(["listByLocalRulestacks"]).default(
          "listByLocalRulestacks",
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
    "getCounters": {
      description: "Get counters",
      arguments: z.object({
        "firewallName": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCounters"],
          "getCounters",
          args,
          false,
        ),
    },
    "refreshCounters": {
      description: "Refresh counters",
      arguments: z.object({
        "firewallName": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshCounters"],
          "refreshCounters",
          args,
          true,
        ),
    },
    "resetCounters": {
      description: "Reset counters",
      arguments: z.object({
        "firewallName": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetCounters"],
          "resetCounters",
          args,
          true,
        ),
    },
  },
};
