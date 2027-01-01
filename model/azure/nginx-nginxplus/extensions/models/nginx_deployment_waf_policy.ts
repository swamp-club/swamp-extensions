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

// Auto-generated extension model for @swamp/azure/nginx-nginxplus/nginx-deployment-waf-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Nginx.NginxPlus/nginxDeployments/wafPolicies.
 *
 * Nginx Deployment Waf Policy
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies/{wafPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies/{wafPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies/{wafPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
  },
  "analysis": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies/{wafPolicyName}/analyzeWafPolicy",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "filepath",
        "wire": "filepath",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Nginx.NginxPlus",
    "resourceType": "nginxDeployments/wafPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies/{wafPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deploymentName": "deploymentName",
      "wafPolicyName": "name",
    },
    "knownApiVersions": [
      "2025-11-01",
      "2025-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NginxDeploymentWafPolicyPropertiesInput = z.object({
  "content": z.string().describe("The byte content of the Policy").nullish(),
  "filepath": z.string().describe(
    "The file path where the Policy is to be saved",
  ).nullish(),
});

const NginxDeploymentWafPolicyPropertiesCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "filepath": z.string().nullish(),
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

const NginxDeploymentWafPolicyCompilingStatus = z.looseObject({
  "code": z.string().describe(
    "Machine readable code indicating the compilation status of a WAF Policy.",
  ).nullish(),
  "displayStatus": z.string().describe(
    "A readable string of the current status, and sometimes have the reason for the current state. If the CompilingStatus is Failed the Display Status will be The waf Policy failed to compile.",
  ).nullish(),
  "time": z.string().describe(
    "The date and time the policy was compiled in UTC.",
  ).nullish(),
});

const NginxDeploymentWafPolicyApplyingStatus = z.looseObject({
  "code": z.string().describe(
    "Machine readable code indicating the applying status code of a WAF Policy.",
  ).nullish(),
  "displayStatus": z.string().describe(
    "A readable string of the current status, and sometimes have the reason for the current state.",
  ).nullish(),
  "time": z.string().describe(
    "The date and time in UTC the current applying status was set.",
  ).nullish(),
});

const NginxDeploymentWafPolicyProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State").nullish(),
  "content": z.string().describe("The byte content of the Policy").nullish(),
  "filepath": z.string().describe(
    "The file path where the Policy is to be saved",
  ).nullish(),
  "compilingState": NginxDeploymentWafPolicyCompilingStatus.describe(
    "Nginx Deployment Waf Policy Compiling Status",
  ).nullish(),
  "applyingState": NginxDeploymentWafPolicyApplyingStatus.describe(
    "Nginx Deployment Waf Policy Applying Status",
  ).nullish(),
});

const NginxDeploymentWafPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of Waf Policy").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NginxDeploymentWafPolicyProperties.describe(
    "Nginx Deployment Waf Policy Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NginxDeploymentWafPolicyPropertiesCreate.nullish(),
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
  "deploymentName": z.string().describe("Path parameter deploymentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the nginx-deployment-waf-policy (path parameter wafPolicyName).",
  ).optional(),
  "properties": NginxDeploymentWafPolicyPropertiesInput.describe(
    "Nginx Deployment Waf Policy Properties",
  ).nullish(),
});

/** Swamp extension model for Nginx.NginxPlus/nginxDeployments/wafPolicies. Registered at `@swamp/azure/nginx-nginxplus/nginx-deployment-waf-policy`. */
export const model = {
  type: "@swamp/azure/nginx-nginxplus/nginx-deployment-waf-policy",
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
        "Nginx.NginxPlus/nginxDeployments/wafPolicies as last read from Azure",
      schema: NginxDeploymentWafPolicy,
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
        "Create the nginx-deployment-waf-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Nginx Waf Policy of given Nginx deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the nginx-deployment-waf-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Reset the Nginx Waf Policy of given Nginx deployment to default",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "analysis": {
      description: "Analyze an Nginx Waf Policy",
      arguments: z.object({
        "content": z.string().describe("The byte content of the policy")
          .nullish(),
        "filepath": z.string().describe(
          "The absolute file path of the policy as in the virtual machine",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["analysis"], "analysis", args, true),
    },
  },
};
