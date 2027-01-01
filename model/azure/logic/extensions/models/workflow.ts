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

// Auto-generated extension model for @swamp/azure/logic/workflow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows.
 *
 * Gets a workflow.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Logic/workflows",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "generateUpgradedDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/generateUpgradedDefinition",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSchemaVersion",
        "wire": "targetSchemaVersion",
      },
    ],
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/listCallbackUrl",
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
  },
  "listSwagger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/listSwagger",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "move": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/move",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "regenerateAccessKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/regenerateAccessKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "run": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/run",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "outputs",
        "wire": "outputs",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-02-01-preview",
    ],
  },
  "validateByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "identityArg",
        "wire": "identity",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "workflows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-06-01",
        null,
      ],
      [
        "tags",
        "2016-06-01",
        null,
      ],
      [
        "properties",
        "2016-06-01",
        null,
      ],
      [
        "properties.state",
        "2016-06-01",
        null,
      ],
      [
        "properties.endpointsConfiguration",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.workflow",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.workflow.outgoingIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.workflow.outgoingIpAddresses[].address",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.workflow.accessEndpointIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.workflow.accessEndpointIpAddresses[].address",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.connector",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.connector.outgoingIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.connector.outgoingIpAddresses[].address",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.connector.accessEndpointIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.endpointsConfiguration.connector.accessEndpointIpAddresses[].address",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.triggers",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.triggers.allowedCallerIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.triggers.allowedCallerIpAddresses[].addressRange",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.triggers.openAuthenticationPolicies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.triggers.openAuthenticationPolicies.policies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.contents",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.contents.allowedCallerIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.contents.allowedCallerIpAddresses[].addressRange",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.contents.openAuthenticationPolicies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.contents.openAuthenticationPolicies.policies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.actions",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.actions.allowedCallerIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.actions.allowedCallerIpAddresses[].addressRange",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.actions.openAuthenticationPolicies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.actions.openAuthenticationPolicies.policies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.workflowManagement",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.workflowManagement.allowedCallerIpAddresses",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.workflowManagement.allowedCallerIpAddresses[].addressRange",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.workflowManagement.openAuthenticationPolicies",
        "2019-05-01",
        null,
      ],
      [
        "properties.accessControl.workflowManagement.openAuthenticationPolicies.policies",
        "2019-05-01",
        null,
      ],
      [
        "properties.integrationAccount",
        "2016-06-01",
        null,
      ],
      [
        "properties.integrationAccount.id",
        "2019-05-01",
        null,
      ],
      [
        "properties.integrationServiceEnvironment",
        "2019-05-01",
        null,
      ],
      [
        "properties.integrationServiceEnvironment.id",
        "2019-05-01",
        null,
      ],
      [
        "properties.definition",
        "2016-06-01",
        null,
      ],
      [
        "properties.parameters",
        "2016-06-01",
        null,
      ],
      [
        "identity",
        "2019-05-01",
        null,
      ],
      [
        "identity.type",
        "2019-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2019-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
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

const IpAddressCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const FlowEndpointsCreate: z.ZodType = z.object({
  "outgoingIpAddresses": z.array(IpAddressCreate).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressCreate).nullish(),
});

const FlowEndpointsConfigurationCreate: z.ZodType = z.object({
  "workflow": FlowEndpointsCreate.nullish(),
  "connector": FlowEndpointsCreate.nullish(),
});

const IpAddressRangeCreate: z.ZodType = z.object({
  "addressRange": z.string().nullish(),
});

const OpenAuthenticationPolicyClaimCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const OpenAuthenticationAccessPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "claims": z.array(OpenAuthenticationPolicyClaimCreate).nullish(),
});

const OpenAuthenticationAccessPoliciesCreate: z.ZodType = z.object({
  "policies": z.record(
    z.string(),
    OpenAuthenticationAccessPolicyCreate.nullable(),
  ).nullish(),
});

const FlowAccessControlConfigurationPolicyCreate: z.ZodType = z.object({
  "allowedCallerIpAddresses": z.array(IpAddressRangeCreate).nullish(),
  "openAuthenticationPolicies": OpenAuthenticationAccessPoliciesCreate
    .nullish(),
});

const FlowAccessControlConfigurationCreate: z.ZodType = z.object({
  "triggers": FlowAccessControlConfigurationPolicyCreate.nullish(),
  "contents": FlowAccessControlConfigurationPolicyCreate.nullish(),
  "actions": FlowAccessControlConfigurationPolicyCreate.nullish(),
  "workflowManagement": FlowAccessControlConfigurationPolicyCreate.nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const WorkflowParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.unknown().nullish(),
  "metadata": z.unknown().nullish(),
  "description": z.string().nullish(),
});

const WorkflowPropertiesCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationCreate.nullish(),
  "accessControl": FlowAccessControlConfigurationCreate.nullish(),
  "integrationAccount": ResourceReferenceCreate.nullish(),
  "integrationServiceEnvironment": ResourceReferenceCreate.nullish(),
  "definition": z.unknown().nullish(),
  "parameters": z.record(z.string(), WorkflowParameterCreate.nullable())
    .nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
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

const WorkflowProperties = z.looseObject({
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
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
  "integrationServiceEnvironment": ResourceReference.describe(
    "The integration service environment.",
  ).nullish(),
  "definition": z.unknown().describe("The definition.").nullish(),
  "parameters": z.record(z.string(), WorkflowParameter.nullable()).describe(
    "The parameters.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "type": z.string().describe(
    "Type of managed service identity. The type 'SystemAssigned' includes an implicitly created identity. The type 'None' will remove any identities from the resource.",
  ).nullish(),
  "tenantId": z.string().describe("Tenant of managed service identity.")
    .nullish(),
  "principalId": z.string().describe(
    "Principal Id of managed service identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const Workflow = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": WorkflowProperties.describe("The workflow properties.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WorkflowPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = {};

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
  "name": z.string().describe(
    "Name of the workflow (path parameter workflowName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": WorkflowPropertiesInput.describe("The workflow properties.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/workflows. Registered at `@swamp/azure/logic/workflow`. */
export const model = {
  type: "@swamp/azure/logic/workflow",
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
      description: "Microsoft.Logic/workflows as last read from Azure",
      schema: Workflow,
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
      description: "A workflow found by list, named from its ARM ID",
      schema: Workflow,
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
    create: {
      description:
        "Create the workflow, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workflow resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Options for filters include: State, Trigger, and ReferencedResourceId.",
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
    "disable": {
      description: "Disables a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
    "enable": {
      description: "Enables a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
    "generateUpgradedDefinition": {
      description: "Generates the upgraded definition for a workflow.",
      arguments: z.object({
        "targetSchemaVersion": z.string().describe("The target schema version.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUpgradedDefinition"],
          "generateUpgradedDefinition",
          args,
          true,
        ),
    },
    "listCallbackUrl": {
      description: "Get the workflow callback Url.",
      arguments: z.object({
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
    "listSwagger": {
      description: "Gets an OpenAPI definition for the workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSwagger"],
          "listSwagger",
          args,
          false,
        ),
    },
    "move": {
      description: "Moves an existing workflow.",
      arguments: z.object({
        "id": z.string().describe("The resource id.").nullish(),
        "nameArg": z.string().describe("The workflow name.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["move"], "move", args, true),
    },
    "regenerateAccessKey": {
      description:
        "Regenerates the callback URL access key for request triggers.",
      arguments: z.object({
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateAccessKey"],
          "regenerateAccessKey",
          args,
          true,
        ),
    },
    "run": {
      description: "Runs a workflow.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Gets or sets the name of workflow run trigger.",
        ).nullish(),
        "outputs": z.unknown().describe(
          "Gets or sets the outputs of workflow run trigger.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["run"], "run", args, true),
    },
    "validateByResourceGroup": {
      description: "Validates the workflow.",
      arguments: z.object({
        "locationArg": z.string().describe("The resource location.").nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "The resource tags.",
        ).nullish(),
        "propertiesArg": WorkflowPropertiesInput.describe(
          "The workflow properties.",
        ).nullish(),
        "identityArg": ManagedServiceIdentityInput.describe(
          "Managed service identity properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateByResourceGroup"],
          "validateByResourceGroup",
          args,
          true,
        ),
    },
  },
};
