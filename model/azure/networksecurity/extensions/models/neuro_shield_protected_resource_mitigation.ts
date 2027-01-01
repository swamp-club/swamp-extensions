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

// Auto-generated extension model for @swamp/azure/networksecurity/neuro-shield-protected-resource-mitigation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/neuroShields/protectedResources/mitigations.
 *
 * Azure Resource Manager proxy child resource representing a mitigation.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/mitigations/{mitigationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/mitigations",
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
      "2026-10-01-preview",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/mitigations/{mitigationId}/execute",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "rollback": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/mitigations/{mitigationId}/rollback",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "neuroShields/protectedResources/mitigations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/mitigations/{mitigationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "neuroShieldName": "neuroShieldName",
      "protectedResourceName": "protectedResourceName",
      "mitigationId": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const NeuroShieldMitigationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the service-generated mitigation. A successfully materialized\nmitigation reports Succeeded, independently of its runtime execution or rollback status.",
  ).nullish(),
  "findingId": z.string().describe(
    "Resource identifier of the associated finding.",
  ).nullish(),
  "cveId": z.string().describe(
    "Common Vulnerabilities and Exposures (CVE) identifier addressed by this mitigation.",
  ).nullish(),
  "virtualMachineArmId": z.string().describe(
    "Fully qualified Azure Resource Manager resource ID of the virtual machine targeted by this mitigation.",
  ).nullish(),
  "rank": z.number().int().describe(
    "Relative recommendation priority among mitigations for the same finding.\nRank 1 has the highest priority, followed by consecutive ranks 2, 3, and so on.\nRanks are assigned across all sibling mitigations before pagination or filtering,\nwith ties broken by ordinal mitigation resource name. A mitigation has the same\nrank in GET, list, and action responses for an unchanged set of sibling priorities.\nRanks can change when sibling priorities or membership change. Rank is not a\nconfidence measure or a guarantee of mitigation safety or success.",
  ).nullish(),
  "commandsSummary": z.string().describe(
    "User-friendly description of the commands executed by this mitigation.",
  ).nullish(),
  "isRollbackable": z.boolean().describe(
    "Indicates whether rollback is available for this mitigation.",
  ).nullish(),
  "status": z.string().describe("Runtime operational status of the mitigation.")
    .nullish(),
  "statusDetails": z.string().describe(
    "Human-readable details for the current mitigation status.",
  ).nullish(),
  "appliedTime": z.string().describe(
    "Timestamp when the mitigation was applied.",
  ).nullish(),
});

const NeuroShieldMitigation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The system-generated identifier of the mitigation.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NeuroShieldMitigationProperties.describe(
    "Properties of the mitigation resource.",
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
  "neuroShieldName": z.string().describe("Path parameter neuroShieldName.")
    .optional(),
  "protectedResourceName": z.string().describe(
    "Path parameter protectedResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the neuro-shield-protected-resource-mitigation (path parameter mitigationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/neuroShields/protectedResources/mitigations. Registered at `@swamp/azure/networksecurity/neuro-shield-protected-resource-mitigation`. */
export const model = {
  type:
    "@swamp/azure/networksecurity/neuro-shield-protected-resource-mitigation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, neuroShieldName, protectedResourceName, name",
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
        "Microsoft.NetworkSecurity/neuroShields/protectedResources/mitigations as last read from Azure",
      schema: NeuroShieldMitigation,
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
        "A neuro-shield-protected-resource-mitigation found by list, named from its ARM ID",
      schema: NeuroShieldMitigation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a mitigation under a protected resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the neuro-shield-protected-resource-mitigation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List neuro-shield-protected-resource-mitigation resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The continuation token used to retrieve the next page.",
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
    "execute": {
      description: "Approves and queues a mitigation for execution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "rollback": {
      description: "Rolls back a mitigation when rollback is available.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rollback"], "rollback", args, true),
    },
  },
};
