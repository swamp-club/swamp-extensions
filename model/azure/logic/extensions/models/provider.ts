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

// Auto-generated extension model for @swamp/azure/logic/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "validateByLocation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/locations/{location}/workflows/{workflowName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "identity",
        "wire": "identity",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "workflowName": "workflowName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "validateByLocation": {
    "provider": "Microsoft.Logic",
    "resourceType": "locations/workflows/validate",
    "instancePath": "/providers/Microsoft.Logic/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
};

const IpAddressInput = z.object({
  "address": z.string().describe("The address.").nullish(),
});

const FlowEndpointsInput = z.object({
  "outgoingIpAddresses": z.array(IpAddressInput).describe(
    "The outgoing ip address.",
  ).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressInput).describe(
    "The access endpoint ip address.",
  ).nullish(),
});

const FlowEndpointsConfigurationInput = z.object({
  "workflow": FlowEndpointsInput.describe("The workflow endpoints.").nullish(),
  "connector": FlowEndpointsInput.describe("The connector endpoints.")
    .nullish(),
});

const IpAddressRangeInput = z.object({
  "addressRange": z.string().describe("The IP address range.").nullish(),
});

const OpenAuthenticationPolicyClaimInput = z.object({
  "name": z.string().describe("The name of the claim.").nullish(),
  "value": z.string().describe("The value of the claim.").nullish(),
});

const OpenAuthenticationAccessPolicyInput = z.object({
  "type": z.string().describe("Type of provider for OAuth. Known values: AAD.")
    .nullish(),
  "claims": z.array(OpenAuthenticationPolicyClaimInput).describe(
    "The access policy claims.",
  ).nullish(),
});

const OpenAuthenticationAccessPoliciesInput = z.object({
  "policies": z.record(
    z.string(),
    OpenAuthenticationAccessPolicyInput.nullable(),
  ).describe("Open authentication policies.").nullish(),
});

const FlowAccessControlConfigurationPolicyInput = z.object({
  "allowedCallerIpAddresses": z.array(IpAddressRangeInput).describe(
    "The allowed caller IP address ranges.",
  ).nullish(),
  "openAuthenticationPolicies": OpenAuthenticationAccessPoliciesInput.describe(
    "The authentication policies for workflow.",
  ).nullish(),
});

const FlowAccessControlConfigurationInput = z.object({
  "triggers": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for invoking workflow triggers.",
  ).nullish(),
  "contents": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for accessing workflow run contents.",
  ).nullish(),
  "actions": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for workflow actions.",
  ).nullish(),
  "workflowManagement": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for workflow management.",
  ).nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("The resource id.").nullish(),
});

const WorkflowParameterInput = z.object({
  "type": z.string().describe(
    "The type. Known values: NotSpecified, String, SecureString, Int, Float, Bool, Array, Object, SecureObject.",
  ).nullish(),
  "value": z.unknown().describe("The value.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const WorkflowPropertiesInput = z.object({
  "state": z.string().describe(
    "The state. Known values: NotSpecified, Completed, Enabled, Disabled, Deleted, Suspended.",
  ).nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationInput.describe(
    "The endpoints configuration.",
  ).nullish(),
  "accessControl": FlowAccessControlConfigurationInput.describe(
    "The access control configuration.",
  ).nullish(),
  "integrationAccount": ResourceReferenceInput.describe(
    "The integration account.",
  ).nullish(),
  "integrationServiceEnvironment": ResourceReferenceInput.describe(
    "The integration service environment.",
  ).nullish(),
  "definition": z.unknown().describe("The definition.").nullish(),
  "parameters": z.record(z.string(), WorkflowParameterInput.nullable())
    .describe("The parameters.").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity. The type 'SystemAssigned' includes an implicitly created identity. The type 'None' will remove any identities from the resource. Known values: SystemAssigned, UserAssigned, None.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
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
});

/** Swamp extension model for Microsoft.Logic operations. Registered at `@swamp/azure/logic/provider`. */
export const model = {
  type: "@swamp/azure/logic/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "validateByLocation": {
      description: "Validates the workflow definition.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "workflowName": z.string().describe("Path parameter workflowName."),
        "locationArg": z.string().describe("The resource location.").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "The resource tags.",
        ).nullish(),
        "properties": WorkflowPropertiesInput.describe(
          "The workflow properties.",
        ).nullish(),
        "identity": ManagedServiceIdentityInput.describe(
          "Managed service identity properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateByLocation"],
          OPS["validateByLocation"],
          "validateByLocation",
          args,
          false,
        ),
    },
  },
};
