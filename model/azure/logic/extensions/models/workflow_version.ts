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

// Auto-generated extension model for @swamp/azure/logic/workflow-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows/versions.
 *
 * Gets a workflow version.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/versions/{versionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/versions",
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
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "listCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/versions/{versionId}/triggers/{triggerName}/listCallbackUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "notAfter",
        "wire": "notAfter",
      },
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
    "pathArgs": {
      "triggerName": "triggerName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "workflows/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/versions/{versionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "workflowName",
      "versionId": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const Sku = z.looseObject({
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
  "sku": Sku.describe("The sku.").nullish(),
  "integrationAccount": ResourceReference.describe("The integration account.")
    .nullish(),
  "definition": z.unknown().describe("The definition.").nullish(),
  "parameters": z.record(z.string(), WorkflowParameter.nullable()).describe(
    "The parameters.",
  ).nullish(),
});

const WorkflowVersion = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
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
  "workflowName": z.string().describe("Path parameter workflowName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workflow-version (path parameter versionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Logic/workflows/versions. Registered at `@swamp/azure/logic/workflow-version`. */
export const model = {
  type: "@swamp/azure/logic/workflow-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workflowName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listCallbackUrl",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Logic/workflows/versions as last read from Azure",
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
      description: "A workflow-version found by list, named from its ARM ID",
      schema: WorkflowVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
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
        "Refresh stored state from Azure; records notFound when the workflow-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workflow-version resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listCallbackUrl": {
      description: "Get the callback url for a trigger of a workflow version.",
      arguments: z.object({
        "triggerName": z.string().describe("Path parameter triggerName."),
        "notAfter": z.string().describe("The expiry time.").nullish(),
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCallbackUrl"],
          "listCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
