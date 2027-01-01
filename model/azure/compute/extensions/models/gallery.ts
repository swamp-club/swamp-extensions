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

// Auto-generated extension model for @swamp/azure/compute/gallery
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries.
 *
 * Specifies information about the Shared Image Gallery that you want to create or update.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/galleries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "listByArtifactName": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/softdeletedartifacttypes/{artifactType}/artifacts/{artifactName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
    ],
    "pathArgs": {
      "artifactType": "artifactType",
      "artifactName": "artifactName",
    },
  },
  "gallerySharingProfileUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/share",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationType",
        "wire": "operationType",
      },
      {
        "arg": "groups",
        "wire": "groups",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.sharingProfile",
        "2020-09-30",
        null,
      ],
      [
        "properties.sharingProfile.permissions",
        "2020-09-30",
        null,
      ],
      [
        "properties.sharingProfile.communityGalleryInfo",
        "2021-10-01",
        null,
      ],
      [
        "properties.sharingProfile.communityGalleryInfo.publisherUri",
        "2021-10-01",
        null,
      ],
      [
        "properties.sharingProfile.communityGalleryInfo.publisherContact",
        "2021-10-01",
        null,
      ],
      [
        "properties.sharingProfile.communityGalleryInfo.eula",
        "2021-10-01",
        null,
      ],
      [
        "properties.sharingProfile.communityGalleryInfo.publicNamePrefix",
        "2021-10-01",
        null,
      ],
      [
        "properties.softDeletePolicy",
        "2021-07-01",
        null,
      ],
      [
        "properties.softDeletePolicy.isSoftDeleteEnabled",
        "2021-07-01",
        null,
      ],
      [
        "properties.softDeletePolicy.retentionPeriodInDays",
        "2026-03-03",
        null,
      ],
      [
        "properties.softDeletePolicy.gracePeriodInDays",
        "2026-03-03",
        null,
      ],
      [
        "identity",
        "2024-03-03",
        null,
      ],
      [
        "identity.type",
        "2024-03-03",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-03-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GalleryIdentifierInput = z.object({});

const CommunityGalleryInfoInput = z.object({
  "publisherUri": z.string().describe(
    "The link to the publisher website. Visible to all users.",
  ).nullish(),
  "publisherContact": z.string().describe(
    "Community gallery publisher support email. The email address of the publisher. Visible to all users.",
  ).nullish(),
  "eula": z.string().describe(
    "End-user license agreement for community gallery image.",
  ).nullish(),
  "publicNamePrefix": z.string().describe(
    "The prefix of the gallery name that will be displayed publicly. Visible to all users.",
  ).nullish(),
});

const SharingProfileInput = z.object({
  "permissions": z.string().describe(
    "This property allows you to specify the permission of sharing gallery. Possible values are: **Private,** **Groups,** **Community.** Known values: Private, Groups, Community.",
  ).nullish(),
  "communityGalleryInfo": CommunityGalleryInfoInput.describe(
    "Information of community gallery if current gallery is shared to community.",
  ).nullish(),
});

const SoftDeletePolicyInput = z.object({
  "isSoftDeleteEnabled": z.boolean().describe(
    "Enables soft-deletion for resources in this gallery, allowing them to be recovered within retention time.",
  ).nullish(),
  "retentionPeriodInDays": z.number().int().describe(
    "The retention period in days for a soft-deleted resource. After this period elapses, the soft-deleted gallery image version transitions to a simulated hard-deleted state.",
  ).nullish(),
  "gracePeriodInDays": z.number().int().describe(
    "The grace period in days for a simulated hard-deleted resource. During this period the gallery image version is unusable but can still be recovered if required. After this period elapses, the gallery image version is permanently (hard) deleted.",
  ).nullish(),
});

const GalleryPropertiesInput = z.object({
  "description": z.string().describe(
    "The description of this Shared Image Gallery resource. This property is updatable.",
  ).nullish(),
  "identifier": GalleryIdentifierInput.describe(
    "Describes the gallery unique name.",
  ).nullish(),
  "sharingProfile": SharingProfileInput.describe(
    "Profile for gallery sharing to subscription or tenant",
  ).nullish(),
  "softDeletePolicy": SoftDeletePolicyInput.describe(
    "Contains information about the soft deletion policy of the gallery.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const GalleryIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the gallery. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove all identities from the gallery.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the gallery. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const GalleryIdentifierCreate: z.ZodType = z.object({});

const CommunityGalleryInfoCreate: z.ZodType = z.object({
  "publisherUri": z.string().nullish(),
  "publisherContact": z.string().nullish(),
  "eula": z.string().nullish(),
  "publicNamePrefix": z.string().nullish(),
});

const SharingProfileCreate: z.ZodType = z.object({
  "permissions": z.string().nullish(),
  "communityGalleryInfo": CommunityGalleryInfoCreate.nullish(),
});

const SoftDeletePolicyCreate: z.ZodType = z.object({
  "isSoftDeleteEnabled": z.boolean().nullish(),
  "retentionPeriodInDays": z.number().int().nullish(),
  "gracePeriodInDays": z.number().int().nullish(),
});

const GalleryPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "identifier": GalleryIdentifierCreate.nullish(),
  "sharingProfile": SharingProfileCreate.nullish(),
  "softDeletePolicy": SoftDeletePolicyCreate.nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const GalleryIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const GalleryIdentifierUpdate: z.ZodType = z.object({});

const CommunityGalleryInfoUpdate: z.ZodType = z.object({
  "publisherUri": z.string().nullish(),
  "publisherContact": z.string().nullish(),
  "eula": z.string().nullish(),
  "publicNamePrefix": z.string().nullish(),
});

const SharingProfileUpdate: z.ZodType = z.object({
  "permissions": z.string().nullish(),
  "communityGalleryInfo": CommunityGalleryInfoUpdate.nullish(),
});

const SoftDeletePolicyUpdate: z.ZodType = z.object({
  "isSoftDeleteEnabled": z.boolean().nullish(),
  "retentionPeriodInDays": z.number().int().nullish(),
  "gracePeriodInDays": z.number().int().nullish(),
});

const GalleryPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "identifier": GalleryIdentifierUpdate.nullish(),
  "sharingProfile": SharingProfileUpdate.nullish(),
  "softDeletePolicy": SoftDeletePolicyUpdate.nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const GalleryIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
  ).nullish(),
});

const SharingProfileGroupInput = z.object({
  "type": z.string().describe(
    "This property allows you to specify the type of sharing group. Possible values are: **Subscriptions,** **AADTenants.** Known values: Subscriptions, AADTenants.",
  ).nullish(),
  "ids": z.array(z.string()).describe(
    "A list of subscription/tenant ids the gallery is aimed to be shared to.",
  ).nullish(),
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

const GalleryIdentifier = z.looseObject({
  "uniqueName": z.string().describe(
    "The unique name of the Shared Image Gallery. This name is generated automatically by Azure.",
  ).nullish(),
});

const SharingProfileGroup = z.looseObject({
  "type": z.string().describe(
    "This property allows you to specify the type of sharing group. Possible values are: **Subscriptions,** **AADTenants.**",
  ).nullish(),
  "ids": z.array(z.string()).describe(
    "A list of subscription/tenant ids the gallery is aimed to be shared to.",
  ).nullish(),
});

const CommunityGalleryInfo = z.looseObject({
  "publisherUri": z.string().describe(
    "The link to the publisher website. Visible to all users.",
  ).nullish(),
  "publisherContact": z.string().describe(
    "Community gallery publisher support email. The email address of the publisher. Visible to all users.",
  ).nullish(),
  "eula": z.string().describe(
    "End-user license agreement for community gallery image.",
  ).nullish(),
  "publicNamePrefix": z.string().describe(
    "The prefix of the gallery name that will be displayed publicly. Visible to all users.",
  ).nullish(),
  "communityGalleryEnabled": z.boolean().describe(
    "Contains info about whether community gallery sharing is enabled.",
  ).nullish(),
  "publicNames": z.array(z.string()).describe(
    "Community gallery public name list.",
  ).nullish(),
});

const SharingProfile = z.looseObject({
  "permissions": z.string().describe(
    "This property allows you to specify the permission of sharing gallery. Possible values are: **Private,** **Groups,** **Community.**",
  ).nullish(),
  "groups": z.array(SharingProfileGroup).describe(
    "A list of sharing profile groups.",
  ).nullish(),
  "communityGalleryInfo": CommunityGalleryInfo.describe(
    "Information of community gallery if current gallery is shared to community.",
  ).nullish(),
});

const SoftDeletePolicy = z.looseObject({
  "isSoftDeleteEnabled": z.boolean().describe(
    "Enables soft-deletion for resources in this gallery, allowing them to be recovered within retention time.",
  ).nullish(),
  "retentionPeriodInDays": z.number().int().describe(
    "The retention period in days for a soft-deleted resource. After this period elapses, the soft-deleted gallery image version transitions to a simulated hard-deleted state.",
  ).nullish(),
  "gracePeriodInDays": z.number().int().describe(
    "The grace period in days for a simulated hard-deleted resource. During this period the gallery image version is unusable but can still be recovered if required. After this period elapses, the gallery image version is permanently (hard) deleted.",
  ).nullish(),
});

const RegionalSharingStatus = z.looseObject({
  "region": z.string().describe("Region name").nullish(),
  "state": z.string().describe("Gallery sharing state in current region")
    .nullish(),
  "details": z.string().describe("Details of gallery regional sharing failure.")
    .nullish(),
});

const SharingStatus = z.looseObject({
  "aggregatedState": z.string().describe(
    "Aggregated sharing state of current gallery.",
  ).nullish(),
  "summary": z.array(RegionalSharingStatus).describe(
    "Summary of all regional sharing status.",
  ).nullish(),
});

const GalleryProperties = z.looseObject({
  "description": z.string().describe(
    "The description of this Shared Image Gallery resource. This property is updatable.",
  ).nullish(),
  "identifier": GalleryIdentifier.describe("Describes the gallery unique name.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "sharingProfile": SharingProfile.describe(
    "Profile for gallery sharing to subscription or tenant",
  ).nullish(),
  "softDeletePolicy": SoftDeletePolicy.describe(
    "Contains information about the soft deletion policy of the gallery.",
  ).nullish(),
  "sharingStatus": SharingStatus.describe("Sharing status of current gallery.")
    .nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const GalleryIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the gallery identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The AAD tenant id of the gallery identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the gallery. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove all identities from the gallery.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The list of user identities associated with the gallery. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Gallery = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Shared Image Gallery.")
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
  "properties": GalleryProperties.describe(
    "Describes the properties of a Shared Image Gallery.",
  ).nullish(),
  "identity": GalleryIdentity.describe(
    "The identity of the gallery, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryPropertiesCreate.nullish(),
  "identity": GalleryIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryPropertiesUpdate.nullish(),
  "identity": GalleryIdentityUpdate.nullish(),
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
    "Name of the gallery (path parameter galleryName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryPropertiesInput.describe(
    "Describes the properties of a Shared Image Gallery.",
  ).nullish(),
  "identity": GalleryIdentityInput.describe(
    "The identity of the gallery, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries. Registered at `@swamp/azure/compute/gallery`. */
export const model = {
  type: "@swamp/azure/compute/gallery",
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
      description: "Microsoft.Compute/galleries as last read from Azure",
      schema: Gallery,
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
      description: "A gallery found by list, named from its ARM ID",
      schema: Gallery,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about a Shared Image Gallery.",
      arguments: z.object({
        "$select": z.string().describe(
          "The select expression to apply on the operation. Known values: Permissions.",
        ).optional(),
        "$expand": z.string().describe(
          "The expand query option to apply on the operation. Known values: SharingProfile/Groups.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery is gone.",
      arguments: z.object({
        "$select": z.string().describe(
          "The select expression to apply on the operation. Known values: Permissions.",
        ).optional(),
        "$expand": z.string().describe(
          "The expand query option to apply on the operation. Known values: SharingProfile/Groups.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Shared Image Gallery.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Shared Image Gallery.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "listByArtifactName": {
      description:
        "List soft-deleted resources of an artifact in the gallery, such as soft-deleted gallery image version of an image.",
      arguments: z.object({
        "artifactType": z.string().describe("Path parameter artifactType."),
        "artifactName": z.string().describe("Path parameter artifactName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByArtifactName"],
          "listByArtifactName",
          args,
          false,
        ),
    },
    "gallerySharingProfileUpdate": {
      description: "Update sharing profile of a gallery.",
      arguments: z.object({
        "operationType": z.string().describe(
          "This property allows you to specify the operation type of gallery sharing update. Possible values are: **Add,** **Remove,** **Reset.** Known values: Add, Remove, Reset, EnableCommunity.",
        ).nullish(),
        "groups": z.array(SharingProfileGroupInput).describe(
          "A list of sharing profile groups.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gallerySharingProfileUpdate"],
          "gallerySharingProfileUpdate",
          args,
          true,
        ),
    },
  },
};
