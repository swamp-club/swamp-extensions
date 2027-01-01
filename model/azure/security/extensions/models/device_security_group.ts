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

// Auto-generated extension model for @swamp/azure/security/device-security-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/deviceSecurityGroups.
 *
 * The device security group resource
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
      "/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "deviceSecurityGroups",
    "instancePath":
      "/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}",
    "pathParams": {
      "resourceId": "resourceId",
      "deviceSecurityGroupName": "name",
    },
    "knownApiVersions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2019-08-01",
        null,
      ],
      [
        "properties.thresholdRules",
        "2019-08-01",
        null,
      ],
      [
        "properties.thresholdRules[].isEnabled",
        "2019-08-01",
        null,
      ],
      [
        "properties.thresholdRules[].ruleType",
        "2019-08-01",
        null,
      ],
      [
        "properties.thresholdRules[].minThreshold",
        "2019-08-01",
        null,
      ],
      [
        "properties.thresholdRules[].maxThreshold",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules[].isEnabled",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules[].ruleType",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules[].minThreshold",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules[].maxThreshold",
        "2019-08-01",
        null,
      ],
      [
        "properties.timeWindowRules[].timeWindowSize",
        "2019-08-01",
        null,
      ],
      [
        "properties.allowlistRules",
        "2019-08-01",
        null,
      ],
      [
        "properties.allowlistRules[].isEnabled",
        "2019-08-01",
        null,
      ],
      [
        "properties.allowlistRules[].ruleType",
        "2019-08-01",
        null,
      ],
      [
        "properties.allowlistRules[].allowlistValues",
        "2019-08-01",
        null,
      ],
      [
        "properties.denylistRules",
        "2019-08-01",
        null,
      ],
      [
        "properties.denylistRules[].isEnabled",
        "2019-08-01",
        null,
      ],
      [
        "properties.denylistRules[].ruleType",
        "2019-08-01",
        null,
      ],
      [
        "properties.denylistRules[].denylistValues",
        "2019-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ThresholdCustomAlertRuleInput = z.object({
  "isEnabled": z.boolean().describe("Status of the custom alert."),
  "ruleType": z.literal("ThresholdCustomAlertRule"),
  "minThreshold": z.number().int().describe("The minimum threshold."),
  "maxThreshold": z.number().int().describe("The maximum threshold."),
});

const TimeWindowCustomAlertRuleInput = z.object({
  "isEnabled": z.boolean().describe("Status of the custom alert."),
  "ruleType": z.literal("TimeWindowCustomAlertRule"),
  "minThreshold": z.number().int().describe("The minimum threshold."),
  "maxThreshold": z.number().int().describe("The maximum threshold."),
  "timeWindowSize": z.string().describe(
    "The time window size in iso8601 format.",
  ),
});

const AllowlistCustomAlertRuleInput = z.object({
  "isEnabled": z.boolean().describe("Status of the custom alert."),
  "ruleType": z.literal("AllowlistCustomAlertRule"),
  "allowlistValues": z.array(z.string()).describe(
    "The values to allow. The format of the values depends on the rule type.",
  ),
});

const DenylistCustomAlertRuleInput = z.object({
  "isEnabled": z.boolean().describe("Status of the custom alert."),
  "ruleType": z.literal("DenylistCustomAlertRule"),
  "denylistValues": z.array(z.string()).describe(
    "The values to deny. The format of the values depends on the rule type.",
  ),
});

const DeviceSecurityGroupPropertiesInput = z.object({
  "thresholdRules": z.array(ThresholdCustomAlertRuleInput).describe(
    "The list of custom alert threshold rules.",
  ).nullish(),
  "timeWindowRules": z.array(TimeWindowCustomAlertRuleInput).describe(
    "The list of custom alert time-window rules.",
  ).nullish(),
  "allowlistRules": z.array(AllowlistCustomAlertRuleInput).describe(
    "The allow-list custom alert rules.",
  ).nullish(),
  "denylistRules": z.array(DenylistCustomAlertRuleInput).describe(
    "The deny-list custom alert rules.",
  ).nullish(),
});

const ThresholdCustomAlertRuleCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "ruleType": z.literal("ThresholdCustomAlertRule").nullish(),
  "minThreshold": z.number().int().nullish(),
  "maxThreshold": z.number().int().nullish(),
});

const TimeWindowCustomAlertRuleCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "ruleType": z.literal("TimeWindowCustomAlertRule").nullish(),
  "minThreshold": z.number().int().nullish(),
  "maxThreshold": z.number().int().nullish(),
  "timeWindowSize": z.string().nullish(),
});

const AllowlistCustomAlertRuleCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "ruleType": z.literal("AllowlistCustomAlertRule").nullish(),
  "allowlistValues": z.array(z.string()).nullish(),
});

const DenylistCustomAlertRuleCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "ruleType": z.literal("DenylistCustomAlertRule").nullish(),
  "denylistValues": z.array(z.string()).nullish(),
});

const DeviceSecurityGroupPropertiesCreate: z.ZodType = z.object({
  "thresholdRules": z.array(ThresholdCustomAlertRuleCreate).nullish(),
  "timeWindowRules": z.array(TimeWindowCustomAlertRuleCreate).nullish(),
  "allowlistRules": z.array(AllowlistCustomAlertRuleCreate).nullish(),
  "denylistRules": z.array(DenylistCustomAlertRuleCreate).nullish(),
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

const ThresholdCustomAlertRule = z.looseObject({
  "displayName": z.string().describe("The display name of the custom alert.")
    .nullish(),
  "description": z.string().describe("The description of the custom alert.")
    .nullish(),
  "isEnabled": z.boolean().describe("Status of the custom alert.").nullish(),
  "ruleType": z.literal("ThresholdCustomAlertRule").nullish(),
  "minThreshold": z.number().int().describe("The minimum threshold.").nullish(),
  "maxThreshold": z.number().int().describe("The maximum threshold.").nullish(),
});

const TimeWindowCustomAlertRule = z.looseObject({
  "displayName": z.string().describe("The display name of the custom alert.")
    .nullish(),
  "description": z.string().describe("The description of the custom alert.")
    .nullish(),
  "isEnabled": z.boolean().describe("Status of the custom alert.").nullish(),
  "ruleType": z.literal("TimeWindowCustomAlertRule").nullish(),
  "minThreshold": z.number().int().describe("The minimum threshold.").nullish(),
  "maxThreshold": z.number().int().describe("The maximum threshold.").nullish(),
  "timeWindowSize": z.string().describe(
    "The time window size in iso8601 format.",
  ).nullish(),
});

const AllowlistCustomAlertRule = z.looseObject({
  "displayName": z.string().describe("The display name of the custom alert.")
    .nullish(),
  "description": z.string().describe("The description of the custom alert.")
    .nullish(),
  "isEnabled": z.boolean().describe("Status of the custom alert.").nullish(),
  "ruleType": z.literal("AllowlistCustomAlertRule").nullish(),
  "valueType": z.string().describe("The value type of the items in the list.")
    .nullish(),
  "allowlistValues": z.array(z.string()).describe(
    "The values to allow. The format of the values depends on the rule type.",
  ).nullish(),
});

const DenylistCustomAlertRule = z.looseObject({
  "displayName": z.string().describe("The display name of the custom alert.")
    .nullish(),
  "description": z.string().describe("The description of the custom alert.")
    .nullish(),
  "isEnabled": z.boolean().describe("Status of the custom alert.").nullish(),
  "ruleType": z.literal("DenylistCustomAlertRule").nullish(),
  "denylistValues": z.array(z.string()).describe(
    "The values to deny. The format of the values depends on the rule type.",
  ).nullish(),
  "valueType": z.string().describe("The value type of the items in the list.")
    .nullish(),
});

const DeviceSecurityGroupProperties = z.looseObject({
  "thresholdRules": z.array(ThresholdCustomAlertRule).describe(
    "The list of custom alert threshold rules.",
  ).nullish(),
  "timeWindowRules": z.array(TimeWindowCustomAlertRule).describe(
    "The list of custom alert time-window rules.",
  ).nullish(),
  "allowlistRules": z.array(AllowlistCustomAlertRule).describe(
    "The allow-list custom alert rules.",
  ).nullish(),
  "denylistRules": z.array(DenylistCustomAlertRule).describe(
    "The deny-list custom alert rules.",
  ).nullish(),
});

const DeviceSecurityGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the device security group. Note that the name of the device security group is case insensitive.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeviceSecurityGroupProperties.describe(
    "Device Security group data",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeviceSecurityGroupPropertiesCreate.nullish(),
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
  "resourceId": z.string().describe(
    "Resource ID this device-security-group applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the device-security-group (path parameter deviceSecurityGroupName).",
  ).optional(),
  "properties": DeviceSecurityGroupPropertiesInput.describe(
    "Device Security group data",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/deviceSecurityGroups. Registered at `@swamp/azure/security/device-security-group`. */
export const model = {
  type: "@swamp/azure/security/device-security-group",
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
        "Microsoft.Security/deviceSecurityGroups as last read from Azure",
      schema: DeviceSecurityGroup,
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
        "A device-security-group found by list, named from its ARM ID",
      schema: DeviceSecurityGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the device-security-group, or converge it to the definition (PUT is idempotent).",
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
        "Use this method to get the device security group for the specified IoT Hub resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the device-security-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "User this method to deletes the device security group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List device-security-group resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
