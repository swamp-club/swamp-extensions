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

// Auto-generated extension model for @swamp/azure/chaos/workspace-discovery
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/workspaces/discoveries.
 *
 * A retained workspace discovery result and its accepted coverage facts.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/discoveries/{discoveryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/discoveries",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "workspaces/discoveries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/discoveries/{discoveryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "discoveryName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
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

const OperationError = z.looseObject({
  "errorCode": z.string().describe(
    "The error code identifying the type of system error.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "A human-readable description of the system error.",
  ).nullish(),
});

const WorkspaceDiscoveryScopeCoverageSummary = z.looseObject({
  "totalCount": z.number().int().describe(
    "The number of expanded Azure Resource Manager scope occurrences represented by the result.",
  ).nullish(),
  "knownExpectedSetCount": z.number().int().describe(
    "The number of scopes with an authoritative complete expected resource-occurrence set, including authoritatively empty sets.",
  ).nullish(),
  "unknownExpectedSetCount": z.number().int().describe(
    "The number of scopes whose complete expected inventory set is unavailable. A service group's known subscription or resource-group membership does not establish its descendant-resource denominator.",
  ).nullish(),
  "establishedCount": z.number().int().describe(
    "The number of scopes with Established coverage.",
  ).nullish(),
  "baselineUnknownCount": z.number().int().describe(
    "The number of scopes with a structurally unavailable denominator and no observed shortfall, including successful observed-empty container scans.",
  ).nullish(),
  "verificationIncompleteCount": z.number().int().describe(
    "The number of scopes with required verification failure, unavailable required child enumeration, or a proven accessible required resource absent from the snapshot.",
  ).nullish(),
  "knownPartialCount": z.number().int().describe(
    "The number of scopes with confirmed undelivered obligations and no remaining system-verification gap.",
  ).nullish(),
});

const WorkspaceDiscoveryResourceCoverageSummary = z.looseObject({
  "expectedCount": z.number().int().describe(
    "The number of unique required resource occurrences across known-set scopes, not the number of service-group container members or listed inventory rows.",
  ).nullish(),
  "classifiedCount": z.number().int().describe(
    "The number of expected occurrences with a terminal access or presence classification.",
  ).nullish(),
  "unclassifiedCount": z.number().int().describe(
    "The number of expected occurrences that required system verification could not classify.",
  ).nullish(),
  "coveredCount": z.number().int().describe(
    "The number of classified expected occurrences actually represented in the produced snapshot. Access to a container or its descendants does not invent a resource occurrence.",
  ).nullish(),
});

const WorkspaceDiscoveryCoverageSummary = z.looseObject({
  "scopes": WorkspaceDiscoveryScopeCoverageSummary.describe(
    "The scope-occurrence coverage partitions for this discovery result.",
  ).nullish(),
  "resources": WorkspaceDiscoveryResourceCoverageSummary.describe(
    "Required resource occurrences only from scopes with a known complete expected inventory set. Absent exactly when knownExpectedSetCount is zero. Unknown is not a known empty set.",
  ).nullish(),
});

const WorkspaceDiscoveryWarning = z.looseObject({
  "scopeId": z.string().describe(
    "The normalized expanded source scope where the affected obligation was encountered.",
  ).nullish(),
  "scopeKind": z.string().describe(
    "The source scope kind, such as Subscription, ResourceGroup, ServiceGroup, or Resource.",
  ).nullish(),
  "reason": z.string().describe(
    "The confirmed guidance reason, not a system-verification failure.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable guidance with attribution appropriate to the reason.",
  ).nullish(),
});

const WorkspaceDiscoveryProperties = z.looseObject({
  "status": z.string().describe("The discovery status.").nullish(),
  "startTime": z.string().describe("The discovery UTC start time.").nullish(),
  "endTime": z.string().describe("The discovery UTC end time.").nullish(),
  "errors": z.array(OperationError).describe(
    "System or infrastructure errors encountered during discovery.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID this discovery belongs to.",
  ).nullish(),
  "resourceSnapshotId": z.string().describe(
    "The resource snapshot ID produced by this discovery.",
  ).nullish(),
  "completeness": z.string().describe(
    "The coverage established by the accepted discovery result for Azure Resource Manager scopes. Present with coverageSummary on newly produced snapshot results; absence is not Established or a known zero.",
  ).nullish(),
  "coverageSummary": WorkspaceDiscoveryCoverageSummary.describe(
    "Coverage facts for the accepted result. Scope counts, resource-occurrence counts, warning counts, and returned inventory-row counts are different units and must not be combined.",
  ).nullish(),
  "warnings": z.array(WorkspaceDiscoveryWarning).describe(
    "Confirmed access, missing-resource, or access-indeterminate guidance. System verification failures are reported in errors, not as permission warnings. The returned array may be a subset; use warningsTotalCount and warningsTruncated.",
  ).nullish(),
  "warningsTotalCount": z.number().int().describe(
    "The deduplicated number of warning identities before sampling. Identity consists of the expanded scope, affected resource, and reason. Absent means no accepted warning population was recorded, not zero warnings.",
  ).nullish(),
  "warningsTruncated": z.boolean().describe(
    "Whether warnings contains fewer entries than warningsTotalCount. False requires equality; true requires a smaller returned array. An accepted empty warning population is an empty array, zero total, and false.",
  ).nullish(),
});

const WorkspaceDiscovery = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The service-generated discovery result ID. Use latest in the request path for the most recently durably admitted discovery; responses contain the canonical result ID.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceDiscoveryProperties.describe(
    "The resource-specific properties for this resource.",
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-discovery (path parameter discoveryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/workspaces/discoveries. Registered at `@swamp/azure/chaos/workspace-discovery`. */
export const model = {
  type: "@swamp/azure/chaos/workspace-discovery",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name",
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
        "Microsoft.Chaos/workspaces/discoveries as last read from Azure",
      schema: WorkspaceDiscovery,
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
      description: "A workspace-discovery found by list, named from its ARM ID",
      schema: WorkspaceDiscovery,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a retained discovery result by its ID, or uses latest to select the most recently durably admitted discovery. Returns 200 with the current representation while processing or terminal. A Failed result can contain errors without a snapshot. Returns 404 if no qualifying retained result exists. This is not an LRO polling endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-discovery is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-discovery resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe(
          "Opaque continuation token supplied by the returned nextLink.",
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
