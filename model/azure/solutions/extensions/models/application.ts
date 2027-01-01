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

// Auto-generated extension model for @swamp/azure/solutions/application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions/applications.
 *
 * Gets the managed application.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "listAllowedUpgradePlans": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listAllowedUpgradePlans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
    ],
  },
  "listTokens": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listTokens",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "authorizationAudience",
        "wire": "authorizationAudience",
      },
      {
        "arg": "userAssignedIdentities",
        "wire": "userAssignedIdentities",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
  "refreshPermissions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/refreshPermissions",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
    ],
  },
  "updateAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/updateAccess",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "Approver",
        "wire": "Approver",
      },
      {
        "arg": "Metadata",
        "wire": "Metadata",
      },
      {
        "arg": "Status",
        "wire": "Status",
      },
      {
        "arg": "SubStatus",
        "wire": "SubStatus",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Solutions",
    "resourceType": "applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applicationName": "name",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [
      [
        "properties.jitAccessPolicy",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitAccessEnabled",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitApprovalMode",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitApprovers",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitApprovers[].id",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitApprovers[].type",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.jitApprovers[].displayName",
        "2018-03-01",
        null,
      ],
      [
        "properties.jitAccessPolicy.maximumJitAccessDuration",
        "2018-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2018-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("The SKU name."),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const JitApproverDefinitionInput = z.object({
  "id": z.string().describe("The approver service principal Id."),
  "type": z.string().describe("The approver type. Known values: user, group.")
    .nullish(),
  "displayName": z.string().describe("The approver display name.").nullish(),
});

const ApplicationJitAccessPolicyInput = z.object({
  "jitAccessEnabled": z.boolean().describe(
    "Whether the JIT access is enabled.",
  ),
  "jitApprovalMode": z.string().describe(
    "JIT approval mode. Known values: NotSpecified, AutoApprove, ManualApprove.",
  ).nullish(),
  "jitApprovers": z.array(JitApproverDefinitionInput).describe(
    "The JIT approvers",
  ).nullish(),
  "maximumJitAccessDuration": z.string().describe(
    "The maximum duration JIT access is granted. This is an ISO8601 time period value.",
  ).nullish(),
});

const ApplicationPropertiesInput = z.object({
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id.",
  ).nullish(),
  "applicationDefinitionId": z.string().describe(
    "The fully qualified path of managed application definition Id.",
  ).nullish(),
  "parameters": z.unknown().describe(
    "Name and value pairs that define the managed application parameters. It can be a JObject or a well formed JSON string.",
  ).nullish(),
  "jitAccessPolicy": ApplicationJitAccessPolicyInput.describe(
    "The managed application Jit access policy.",
  ).nullish(),
});

const UserAssignedResourceIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedResourceIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const JitApproverDefinitionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const ApplicationJitAccessPolicyCreate: z.ZodType = z.object({
  "jitAccessEnabled": z.boolean().nullish(),
  "jitApprovalMode": z.string().nullish(),
  "jitApprovers": z.array(JitApproverDefinitionCreate).nullish(),
  "maximumJitAccessDuration": z.string().nullish(),
});

const ApplicationPropertiesCreate: z.ZodType = z.object({
  "managedResourceGroupId": z.string().nullish(),
  "applicationDefinitionId": z.string().nullish(),
  "parameters": z.unknown().nullish(),
  "jitAccessPolicy": ApplicationJitAccessPolicyCreate.nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const UserAssignedResourceIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedResourceIdentityCreate.nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const JitApproverDefinitionUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const ApplicationJitAccessPolicyUpdate: z.ZodType = z.object({
  "jitAccessEnabled": z.boolean().nullish(),
  "jitApprovalMode": z.string().nullish(),
  "jitApprovers": z.array(JitApproverDefinitionUpdate).nullish(),
  "maximumJitAccessDuration": z.string().nullish(),
});

const ApplicationPropertiesUpdate: z.ZodType = z.object({
  "managedResourceGroupId": z.string().nullish(),
  "applicationDefinitionId": z.string().nullish(),
  "parameters": z.unknown().nullish(),
  "jitAccessPolicy": ApplicationJitAccessPolicyUpdate.nullish(),
});

const PlanPatchableUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const UserAssignedResourceIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedResourceIdentityUpdate.nullable(),
  ).nullish(),
});

const JitRequestMetadataInput = z.object({
  "originRequestId": z.string().describe("The origin request id.").nullish(),
  "requestorId": z.string().describe("The requestor id.").nullish(),
  "tenantDisplayName": z.string().describe("The publisher's tenant name.")
    .nullish(),
  "subjectDisplayName": z.string().describe("The subject display name.")
    .nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("The SKU name.").nullish(),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const ApplicationBillingDetailsDefinition = z.looseObject({
  "resourceUsageId": z.string().describe(
    "The managed application resource usage Id.",
  ).nullish(),
});

const JitApproverDefinition = z.looseObject({
  "id": z.string().describe("The approver service principal Id.").nullish(),
  "type": z.string().describe("The approver type.").nullish(),
  "displayName": z.string().describe("The approver display name.").nullish(),
});

const ApplicationJitAccessPolicy = z.looseObject({
  "jitAccessEnabled": z.boolean().describe("Whether the JIT access is enabled.")
    .nullish(),
  "jitApprovalMode": z.string().describe("JIT approval mode.").nullish(),
  "jitApprovers": z.array(JitApproverDefinition).describe("The JIT approvers")
    .nullish(),
  "maximumJitAccessDuration": z.string().describe(
    "The maximum duration JIT access is granted. This is an ISO8601 time period value.",
  ).nullish(),
});

const ApplicationAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the managed application resources.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the managed application's container resource group. This role definition cannot have permission to delete the resource group.",
  ).nullish(),
});

const ApplicationPackageContact = z.looseObject({
  "contactName": z.string().describe("The contact name.").nullish(),
  "email": z.string().describe("The contact email.").nullish(),
  "phone": z.string().describe("The contact phone number.").nullish(),
});

const ApplicationPackageSupportUrls = z.looseObject({
  "publicAzure": z.string().describe("The public azure support URL.").nullish(),
  "governmentCloud": z.string().describe("The government cloud support URL.")
    .nullish(),
});

const ApplicationArtifact = z.looseObject({
  "name": z.string().describe("The managed application artifact name.")
    .nullish(),
  "uri": z.string().describe("The managed application artifact blob uri.")
    .nullish(),
  "type": z.string().describe("The managed application artifact type.")
    .nullish(),
});

const ApplicationClientDetails = z.looseObject({
  "oid": z.string().describe("The client Oid.").nullish(),
  "puid": z.string().describe("The client Puid").nullish(),
  "applicationId": z.string().describe("The client application Id.").nullish(),
});

const ApplicationProperties = z.looseObject({
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id.",
  ).nullish(),
  "applicationDefinitionId": z.string().describe(
    "The fully qualified path of managed application definition Id.",
  ).nullish(),
  "parameters": z.unknown().describe(
    "Name and value pairs that define the managed application parameters. It can be a JObject or a well formed JSON string.",
  ).nullish(),
  "outputs": z.unknown().describe(
    "Name and value pairs that define the managed application outputs.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The managed application provisioning state.",
  ).nullish(),
  "billingDetails": ApplicationBillingDetailsDefinition.describe(
    "The managed application billing details.",
  ).nullish(),
  "jitAccessPolicy": ApplicationJitAccessPolicy.describe(
    "The managed application Jit access policy.",
  ).nullish(),
  "publisherTenantId": z.string().describe("The publisher tenant Id.")
    .nullish(),
  "authorizations": z.array(ApplicationAuthorization).describe(
    "The  read-only authorizations property that is retrieved from the application package.",
  ).nullish(),
  "managementMode": z.string().describe(
    "The managed application management mode.",
  ).nullish(),
  "customerSupport": ApplicationPackageContact.describe(
    "The read-only customer support property that is retrieved from the application package.",
  ).nullish(),
  "supportUrls": ApplicationPackageSupportUrls.describe(
    "The read-only support URLs property that is retrieved from the application package.",
  ).nullish(),
  "artifacts": z.array(ApplicationArtifact).describe(
    "The collection of managed application artifacts.",
  ).nullish(),
  "createdBy": ApplicationClientDetails.describe(
    "The client entity that created the JIT request.",
  ).nullish(),
  "updatedBy": ApplicationClientDetails.describe(
    "The client entity that last updated the JIT request.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe("The plan name.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe("The product code.").nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "version": z.string().describe("The plan's version.").nullish(),
});

const UserAssignedResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant id of user assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedResourceIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Application = z.looseObject({
  "id": z.string().describe("Resource ID").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU of the resource.").nullish(),
  "properties": ApplicationProperties.describe(
    "The managed application properties.",
  ).nullish(),
  "plan": Plan.describe("The plan information.").nullish(),
  "kind": z.string().describe(
    "The kind of the managed application. Allowed values are MarketPlace and ServiceCatalog.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "properties": ApplicationPropertiesCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "properties": ApplicationPropertiesUpdate.nullish(),
  "plan": PlanPatchableUpdate.nullish(),
  "kind": z.string().nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "kind"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
    "Name of the application (path parameter applicationName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of the resource.").nullish(),
  "properties": ApplicationPropertiesInput.describe(
    "The managed application properties.",
  ).nullish(),
  "plan": z.object({
    "name": z.string().describe("The plan name.").nullish(),
    "publisher": z.string().describe("The publisher ID.").nullish(),
    "product": z.string().describe("The product code.").nullish(),
    "promotionCode": z.string().describe("The promotion code.").nullish(),
    "version": z.string().describe("The plan's version.").nullish(),
  }).describe("The plan information.").nullish(),
  "kind": z.string().describe(
    "The kind of the managed application. Allowed values are MarketPlace and ServiceCatalog.",
  ).nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Solutions/applications. Registered at `@swamp/azure/solutions/application`. */
export const model = {
  type: "@swamp/azure/solutions/application",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, managedBy, sku, properties, plan, kind, identity",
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
      description: "Microsoft.Solutions/applications as last read from Azure",
      schema: Application,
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
      description: "A application found by list, named from its ARM ID",
      schema: Application,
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
        "Create the application, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the managed application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing managed application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the managed application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List application resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listAllowedUpgradePlans": {
      description: "List allowed upgrade plans for application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAllowedUpgradePlans"],
          "listAllowedUpgradePlans",
          args,
          false,
        ),
    },
    "listTokens": {
      description: "List tokens for application.",
      arguments: z.object({
        "authorizationAudience": z.string().describe(
          "The authorization audience.",
        ).nullish(),
        "userAssignedIdentities": z.array(z.string()).describe(
          "The user assigned identities.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listTokens"],
          "listTokens",
          args,
          false,
          "secretResult",
        ),
    },
    "refreshPermissions": {
      description: "Refresh Permissions for application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshPermissions"],
          "refreshPermissions",
          args,
          true,
        ),
    },
    "updateAccess": {
      description: "Update access for application.",
      arguments: z.object({
        "Approver": z.string().describe("The approver name.").nullish(),
        "Metadata": JitRequestMetadataInput.describe(
          "The JIT request metadata.",
        ).nullish(),
        "Status": z.string().describe(
          "The JIT status. Known values: NotSpecified, Elevate, Remove.",
        ).nullish(),
        "SubStatus": z.string().describe(
          "The JIT status. Known values: NotSpecified, Approved, Denied, Failed, Expired, Timeout.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAccess"],
          "updateAccess",
          args,
          true,
        ),
    },
  },
};
