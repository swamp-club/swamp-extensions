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

// Auto-generated extension model for @swamp/azure/chaos/workspace-scenario-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/workspaces/scenarios/runs.
 *
 * Model that represents the scenario run.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/runs/{runId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/runs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/runs/{runId}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "workspaces/scenarios/runs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/workspaces/{workspaceName}/scenarios/{scenarioName}/runs/{runId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "scenarioName": "scenarioName",
      "runId": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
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

const ScenarioRunResource = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
});

const OperationError = z.looseObject({
  "errorCode": z.string().describe(
    "The error code identifying the type of system error.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "A human-readable description of the system error.",
  ).nullish(),
});

const ScenarioRunWarningDetail = z.looseObject({
  "code": z.string().describe(
    "The stable code that identifies the warning detail.",
  ).nullish(),
  "message": z.string().describe(
    "The customer-safe description of the warning detail.",
  ).nullish(),
  "target": z.string().describe(
    "The target associated with the warning detail.",
  ).nullish(),
});

const ScenarioRunWarning = z.looseObject({
  "code": z.string().describe("The stable code that identifies the warning.")
    .nullish(),
  "message": z.string().describe(
    "The customer-safe description of the warning.",
  ).nullish(),
  "details": z.array(ScenarioRunWarningDetail).describe(
    "Additional customer-safe details about the warning.",
  ).nullish(),
});

const EntraIdentity = z.looseObject({
  "objectId": z.string().describe("The identity object id.").nullish(),
  "tenantId": z.string().describe("The identity tenant id.").nullish(),
});

const PermissionError = z.looseObject({
  "resourceId": z.string().describe(
    "The resource id for the affected resource.",
  ).nullish(),
  "missingPermissions": z.array(z.string()).describe("The missing permissions.")
    .nullish(),
  "requiredPermissions": z.array(z.string()).describe(
    "The required permissions.",
  ).nullish(),
  "recommendedRoles": z.array(z.string()).describe("The recommended roles.")
    .nullish(),
  "identity": EntraIdentity.describe("The identity.").nullish(),
  "errorMessage": z.string().describe(
    "The error message describing the permission validation failure, when the\nfailure carries a distinct message (for example, when the target could not\nbe read to evaluate access).",
  ).nullish(),
});

const ResourceStateError = z.looseObject({
  "resourceId": z.string().describe(
    "The resource id for the affected resource.",
  ).nullish(),
  "errorCode": z.string().describe("The error code.").nullish(),
  "errorMessage": z.string().describe("The error message.").nullish(),
  "remediationUri": z.string().describe("The remediation uri.").nullish(),
});

const ScenarioErrors = z.looseObject({
  "errorCode": z.string().describe("Error code for internal server errors.")
    .nullish(),
  "errorMessage": z.string().describe(
    "Error message for internal server errors.",
  ).nullish(),
  "permission": z.array(PermissionError).describe(
    "Any permission errors associated with the scenario run.",
  ).nullish(),
  "resource": z.array(ResourceStateError).describe(
    "Any resource state errors associated with the scenario run.",
  ).nullish(),
});

const ScenarioRunEffectiveTarget = z.looseObject({
  "id": z.string().describe("The target resource ID.").nullish(),
  "state": z.string().describe("The target execution state.").nullish(),
  "startedAt": z.string().describe("When target processing started.").nullish(),
  "completedAt": z.string().describe("When target processing completed.")
    .nullish(),
});

const ScenarioRunSummaryResource = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "affectedResources": z.array(ScenarioRunEffectiveTarget).describe(
    "The resources affected during action execution.",
  ).nullish(),
});

const ActionErrorDetail = z.looseObject({
  "code": z.string().describe(
    "The stable code that identifies the failure detail.",
  ).nullish(),
  "message": z.string().describe(
    "The customer-safe description of the failure detail.",
  ).nullish(),
  "target": z.string().describe(
    "The target associated with the failure detail.",
  ).nullish(),
});

const ActionError = z.looseObject({
  "code": z.string().describe(
    "The stable code that identifies the action failure.",
  ).nullish(),
  "message": z.string().describe(
    "The customer-safe description of the action failure.",
  ).nullish(),
  "details": z.array(ActionErrorDetail).describe(
    "Additional customer-safe details about the action failure.",
  ).nullish(),
});

const ScenarioRunSummaryAction = z.looseObject({
  "resources": z.array(ScenarioRunSummaryResource).describe(
    "The resources associated with the specified action, including the concrete targets\nevaluated during execution.",
  ).nullish(),
  "actionUrn": z.string().describe("The urn for the given chaos action.")
    .nullish(),
  "state": z.string().describe("The state of the action.").nullish(),
  "startedAt": z.string().describe("When the action was started.").nullish(),
  "completedAt": z.string().describe("When the action was completed.")
    .nullish(),
  "error": ActionError.describe(
    "Structured information about the action failure.",
  ).nullish(),
  "failureSuppressed": z.boolean().describe(
    "Whether this action's failure was suppressed by the effective `failureBehavior`\nand therefore did not fail the scenario run. Present only for actions in the\n`Failed` state; absent otherwise.",
  ).nullish(),
});

const PhysicalToLogicalZoneMapping = z.looseObject({
  "physicalZone": z.string().describe(
    'The physical availability zone (e.g., `"westus2-az1"`).',
  ).nullish(),
  "logicalZone": z.string().describe(
    'The logical availability zone resolved for this subscription\n(e.g., `"1"`, `"2"`, `"3"`).',
  ).nullish(),
});

const ZoneResolutionMapping = z.looseObject({
  "subscriptionId": z.string().describe(
    'The subscription ID (e.g., `"6b052e15-03d3-4f17-b2e1-be7f07588291"`).',
  ).nullish(),
  "zoneMappings": z.array(PhysicalToLogicalZoneMapping).describe(
    "The physical-to-logical zone mappings for this subscription.",
  ).nullish(),
});

const ZoneResolutionInfo = z.looseObject({
  "mode": z.string().describe(
    "The zone targeting mode used for this run.\n`logical` — customer specified logical zone identifiers directly.\n`physical` — customer specified physical zone identifiers; the system\nresolved them to per-subscription logical zones at execution time.",
  ).nullish(),
  "requestedPhysicalZones": z.array(z.string()).describe(
    'The physical zone identifiers requested by the customer in the\nscenario configuration (e.g., `["westus2-az1"]`).\nEmpty array when `mode` is `logical`.',
  ).nullish(),
  "subscriptionZoneMappings": z.array(ZoneResolutionMapping).describe(
    "Per-subscription zone resolution results. Each entry maps a subscription\nto the logical zone resolved from the requested physical zone.\nEmpty when `mode` is `logical`.",
  ).nullish(),
});

const ScenarioRunProperties = z.looseObject({
  "workspaceName": z.string().describe("The workspace name.").nullish(),
  "scenarioName": z.string().describe("The scenario name.").nullish(),
  "scenarioConfigurationName": z.string().describe(
    "The scenario configuration name.",
  ).nullish(),
  "managedIdentityPrincipalId": z.string().describe(
    "The principal id for the managed identity used for the run.",
  ).nullish(),
  "resourceSnapshotId": z.string().describe(
    "The resource snapshot ID this run is pinned to. Resolved from the scenario's\npinned evaluation snapshot (template scenarios) or the latest discovery\nsnapshot (custom scenarios) at run creation, ensuring the run executes against\nthe same set of discovered resources that produced the recommendation.",
  ).nullish(),
  "status": z.string().describe("The scenario run status.").nullish(),
  "resources": z.array(ScenarioRunResource).describe(
    "All resources discovered for the scenario run.",
  ).nullish(),
  "excludedResources": z.array(ScenarioRunResource).describe(
    "Resources that matched the scenario's target resource types but were excluded\nfrom fault injection by the configuration's resource-targeting filters\n(for example zone, location, or explicit exclusions). These resources will not be impacted by the run.",
  ).nullish(),
  "errors": z.array(OperationError).describe(
    "System or infrastructure errors encountered during the scenario run.",
  ).nullish(),
  "warnings": z.array(ScenarioRunWarning).describe(
    "Customer-actionable warnings encountered during the scenario run.",
  ).nullish(),
  "executionErrors": ScenarioErrors.describe(
    "Business errors from fault injection — permission and resource state issues.",
  ).nullish(),
  "scenarioRunJson": z.string().describe("The scenario run json.").nullish(),
  "scenarioRunSummary": z.array(ScenarioRunSummaryAction).describe(
    "The scenario run summary.",
  ).nullish(),
  "startTime": z.string().describe("When the scenario run was started.")
    .nullish(),
  "endTime": z.string().describe("When the scenario run was completed.")
    .nullish(),
  "zoneResolution": ZoneResolutionInfo.describe(
    "Zone resolution information. Present when the scenario configuration\nused physical zone targeting (`physicalZones`). Contains the mode,\nrequested physical zones, and per-subscription logical zone mappings.",
  ).nullish(),
});

const ScenarioRun = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ScenarioRun").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScenarioRunProperties.describe(
    "The properties of scenario run.",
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
  "scenarioName": z.string().describe("Path parameter scenarioName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-scenario-run (path parameter runId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/workspaces/scenarios/runs. Registered at `@swamp/azure/chaos/workspace-scenario-run`. */
export const model = {
  type: "@swamp/azure/chaos/workspace-scenario-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, scenarioName, name",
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
        "Microsoft.Chaos/workspaces/scenarios/runs as last read from Azure",
      schema: ScenarioRun,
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
        "A workspace-scenario-run found by list, named from its ARM ID",
      schema: ScenarioRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a scenario run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-scenario-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-scenario-run resources; each is stored as an item named from its ARM ID. Operations: listAll.",
      arguments: z.object({
        listOperation: z.enum(["listAll"]).default("listAll")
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
    "cancel": {
      description: "Cancel the currently running scenario execution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
