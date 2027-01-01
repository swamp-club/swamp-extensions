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

// Auto-generated extension model for @swamp/azure/web-site/site-hostruntime-webhook-api-workflow-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/hostruntime/webhooks/api/workflows/versions.
 *
 * The workflow version.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/versions/{versionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/hostruntime/webhooks/api/workflows/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/versions/{versionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "workflowName": "workflowName",
      "versionId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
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

const IpAddress = z.looseObject({
  "address": z.string().describe("The address.").nullish(),
});

const FlowEndpoints = z.looseObject({
  "outgoingIpAddresses": z.array(IpAddress).describe("The outgoing ip address.")
    .nullish(),
  "accessEndpointIpAddresses": z.array(IpAddress).describe(
    "The access endpoint ip address.",
  ).nullish(),
});

const FlowEndpointsConfiguration = z.looseObject({
  "workflow": FlowEndpoints.describe("The workflow endpoints.").nullish(),
  "connector": FlowEndpoints.describe("The connector endpoints.").nullish(),
});

const IpAddressRange = z.looseObject({
  "addressRange": z.string().describe("The IP address range.").nullish(),
});

const OpenAuthenticationPolicyClaim = z.looseObject({
  "name": z.string().describe("The name of the claim.").nullish(),
  "value": z.string().describe("The value of the claim.").nullish(),
});

const OpenAuthenticationAccessPolicy = z.looseObject({
  "type": z.string().describe("Type of provider for OAuth.").nullish(),
  "claims": z.array(OpenAuthenticationPolicyClaim).describe(
    "The access policy claims.",
  ).nullish(),
});

const OpenAuthenticationAccessPolicies = z.looseObject({
  "policies": z.record(z.string(), OpenAuthenticationAccessPolicy.nullable())
    .describe("Open authentication policies.").nullish(),
});

const FlowAccessControlConfigurationPolicy = z.looseObject({
  "allowedCallerIpAddresses": z.array(IpAddressRange).describe(
    "The allowed caller IP address ranges.",
  ).nullish(),
  "openAuthenticationPolicies": OpenAuthenticationAccessPolicies.describe(
    "The authentication policies for workflow.",
  ).nullish(),
});

const FlowAccessControlConfiguration = z.looseObject({
  "triggers": FlowAccessControlConfigurationPolicy.describe(
    "The access control configuration for invoking workflow triggers.",
  ).nullish(),
  "contents": FlowAccessControlConfigurationPolicy.describe(
    "The access control configuration for accessing workflow run contents.",
  ).nullish(),
  "actions": FlowAccessControlConfigurationPolicy.describe(
    "The access control configuration for workflow actions.",
  ).nullish(),
  "workflowManagement": FlowAccessControlConfigurationPolicy.describe(
    "The access control configuration for workflow management.",
  ).nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const WorkflowSku = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "plan": ResourceReference.describe("The reference to plan.").nullish(),
});

const WorkflowParameter = z.looseObject({
  "type": z.string().describe("The type.").nullish(),
  "value": z.unknown().describe("The value.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const WorkflowVersionProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "createdTime": z.string().describe("Gets the created time.").nullish(),
  "changedTime": z.string().describe("Gets the changed time.").nullish(),
  "state": z.string().describe("The state.").nullish(),
  "version": z.string().describe("Gets the version.").nullish(),
  "accessEndpoint": z.string().describe("Gets the access endpoint.").nullish(),
  "endpointsConfiguration": FlowEndpointsConfiguration.describe(
    "The endpoints configuration.",
  ).nullish(),
  "accessControl": FlowAccessControlConfiguration.describe(
    "The access control configuration.",
  ).nullish(),
  "sku": WorkflowSku.describe("The sku.").nullish(),
  "integrationAccount": ResourceReference.describe("The integration account.")
    .nullish(),
  "definition": z.unknown().describe("The definition.").nullish(),
  "parameters": z.record(z.string(), WorkflowParameter.nullable()).describe(
    "The parameters.",
  ).nullish(),
});

const WorkflowVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The workflow versionId.").nullish(),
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
  "properties": WorkflowVersionProperties.describe(
    "The workflow version properties.",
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "workflowName": z.string().describe("Path parameter workflowName.")
    .optional(),
  "name": z.string().describe(
    "Name of the site-hostruntime-webhook-api-workflow-version (path parameter versionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/sites/hostruntime/webhooks/api/workflows/versions. Registered at `@swamp/azure/web-site/site-hostruntime-webhook-api-workflow-version`. */
export const model = {
  type: "@swamp/azure/web-site/site-hostruntime-webhook-api-workflow-version",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/hostruntime/webhooks/api/workflows/versions as last read from Azure",
      schema: WorkflowVersion,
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
        "A site-hostruntime-webhook-api-workflow-version found by list, named from its ARM ID",
      schema: WorkflowVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a workflow version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-hostruntime-webhook-api-workflow-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List site-hostruntime-webhook-api-workflow-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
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
