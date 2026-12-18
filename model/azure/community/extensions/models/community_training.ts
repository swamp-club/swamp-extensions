// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/community/community-training
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Community/communityTrainings.
 *
 * A CommunityProviderHub resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings/{communityTrainingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings/{communityTrainingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings/{communityTrainingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings/{communityTrainingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Community/communityTrainings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Community",
    "resourceType": "communityTrainings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Community/communityTrainings/{communityTrainingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "communityTrainingName": "name",
    },
    "knownApiVersions": [
      "2023-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IdentityConfigurationPropertiesInput = z.object({
  "identityType": z.string().describe(
    "The identity type of the Community Training Resource",
  ),
  "teamsEnabled": z.boolean().describe(
    "To indicate whether the Community Training Resource has Teams enabled",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenantId of the selected identity provider for the Community Training Resource",
  ),
  "domainName": z.string().describe(
    "The domain name of the selected identity provider for the Community Training Resource",
  ),
  "clientId": z.string().describe(
    "The clientId of the application registered in the selected identity provider for the Community Training Resource",
  ),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The client secret of the application registered in the selected identity provider for the Community Training Resource",
  ),
  "b2cAuthenticationPolicy": z.string().describe(
    "The name of the authentication policy registered in ADB2C for the Community Training Resource",
  ).nullish(),
  "b2cPasswordResetPolicy": z.string().describe(
    "The name of the password reset policy registered in ADB2C for the Community Training Resource",
  ).nullish(),
  "customLoginParameters": z.string().describe(
    "The custom login parameters for the Community Training Resource",
  ).nullish(),
});

const CommunityTrainingPropertiesInput = z.object({
  "portalName": z.string().describe(
    "The portal name (website name) of the Community Training instance Set at create; cannot change.",
  ),
  "portalAdminEmailAddress": z.string().describe(
    "The email address of the portal admin Set at create; cannot change.",
  ),
  "portalOwnerOrganizationName": z.string().describe(
    "The organization name of the portal owner Set at create; cannot change.",
  ),
  "portalOwnerEmailAddress": z.string().describe(
    "The email address of the portal owner. Will be used as the primary contact Set at create; cannot change.",
  ),
  "identityConfiguration": IdentityConfigurationPropertiesInput.describe(
    "The identity configuration of the Community Training resource",
  ),
  "zoneRedundancyEnabled": z.boolean().describe(
    "To indicate whether the Community Training instance has Zone Redundancy enabled Set at create; cannot change.",
  ),
  "disasterRecoveryEnabled": z.boolean().describe(
    "To indicate whether the Community Training instance has Disaster Recovery enabled Set at create; cannot change.",
  ),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const IdentityConfigurationPropertiesCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "teamsEnabled": z.boolean().nullish(),
  "tenantId": z.string().nullish(),
  "domainName": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "b2cAuthenticationPolicy": z.string().nullish(),
  "b2cPasswordResetPolicy": z.string().nullish(),
  "customLoginParameters": z.string().nullish(),
});

const CommunityTrainingPropertiesCreate: z.ZodType = z.object({
  "portalName": z.string().nullish(),
  "portalAdminEmailAddress": z.string().nullish(),
  "portalOwnerOrganizationName": z.string().nullish(),
  "portalOwnerEmailAddress": z.string().nullish(),
  "identityConfiguration": IdentityConfigurationPropertiesCreate.nullish(),
  "zoneRedundancyEnabled": z.boolean().nullish(),
  "disasterRecoveryEnabled": z.boolean().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const IdentityConfigurationPropertiesUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "teamsEnabled": z.boolean().nullish(),
  "tenantId": z.string().nullish(),
  "domainName": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "b2cAuthenticationPolicy": z.string().nullish(),
  "b2cPasswordResetPolicy": z.string().nullish(),
  "customLoginParameters": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "identityConfiguration": IdentityConfigurationPropertiesUpdate.nullish(),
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

const IdentityConfigurationProperties = z.looseObject({
  "identityType": z.string().describe(
    "The identity type of the Community Training Resource",
  ).nullish(),
  "teamsEnabled": z.boolean().describe(
    "To indicate whether the Community Training Resource has Teams enabled",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenantId of the selected identity provider for the Community Training Resource",
  ).nullish(),
  "domainName": z.string().describe(
    "The domain name of the selected identity provider for the Community Training Resource",
  ).nullish(),
  "clientId": z.string().describe(
    "The clientId of the application registered in the selected identity provider for the Community Training Resource",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The client secret of the application registered in the selected identity provider for the Community Training Resource",
  ).nullish(),
  "b2cAuthenticationPolicy": z.string().describe(
    "The name of the authentication policy registered in ADB2C for the Community Training Resource",
  ).nullish(),
  "b2cPasswordResetPolicy": z.string().describe(
    "The name of the password reset policy registered in ADB2C for the Community Training Resource",
  ).nullish(),
  "customLoginParameters": z.string().describe(
    "The custom login parameters for the Community Training Resource",
  ).nullish(),
});

const CommunityTrainingProperties = z.looseObject({
  "portalName": z.string().describe(
    "The portal name (website name) of the Community Training instance",
  ).nullish(),
  "portalAdminEmailAddress": z.string().describe(
    "The email address of the portal admin",
  ).nullish(),
  "portalOwnerOrganizationName": z.string().describe(
    "The organization name of the portal owner",
  ).nullish(),
  "portalOwnerEmailAddress": z.string().describe(
    "The email address of the portal owner. Will be used as the primary contact",
  ).nullish(),
  "identityConfiguration": IdentityConfigurationProperties.describe(
    "The identity configuration of the Community Training resource",
  ).nullish(),
  "zoneRedundancyEnabled": z.boolean().describe(
    "To indicate whether the Community Training instance has Zone Redundancy enabled",
  ).nullish(),
  "disasterRecoveryEnabled": z.boolean().describe(
    "To indicate whether the Community Training instance has Disaster Recovery enabled",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const CommunityTraining = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Community Training Resource")
    .nullish(),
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
  "properties": CommunityTrainingProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CommunityTrainingPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the community-training (path parameter communityTrainingName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "portalName": z.string().describe(
      "The portal name (website name) of the Community Training instance Set at create; cannot change.",
    ).nullish(),
    "portalAdminEmailAddress": z.string().describe(
      "The email address of the portal admin Set at create; cannot change.",
    ).nullish(),
    "portalOwnerOrganizationName": z.string().describe(
      "The organization name of the portal owner Set at create; cannot change.",
    ).nullish(),
    "portalOwnerEmailAddress": z.string().describe(
      "The email address of the portal owner. Will be used as the primary contact Set at create; cannot change.",
    ).nullish(),
    "identityConfiguration": IdentityConfigurationPropertiesInput.describe(
      "The identity configuration of the Community Training resource",
    ).nullish(),
    "zoneRedundancyEnabled": z.boolean().describe(
      "To indicate whether the Community Training instance has Zone Redundancy enabled Set at create; cannot change.",
    ).nullish(),
    "disasterRecoveryEnabled": z.boolean().describe(
      "To indicate whether the Community Training instance has Disaster Recovery enabled Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "sku": SkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Community/communityTrainings. Registered at `@swamp/azure/community/community-training`. */
export const model = {
  type: "@swamp/azure/community/community-training",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Community/communityTrainings as last read from Azure",
      schema: CommunityTraining,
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
      description: "A community-training found by list, named from its ARM ID",
      schema: CommunityTraining,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the community-training, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CommunityTraining",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the community-training is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CommunityTraining",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CommunityTraining",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List community-training resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
