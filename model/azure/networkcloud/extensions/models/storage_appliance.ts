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

// Auto-generated extension model for @swamp/azure/networkcloud/storage-appliance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/storageAppliances.
 *
 * StorageAppliance represents on-premises Network Cloud storage appliance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/storageAppliances",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "disableRemoteVendorManagement": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}/disableRemoteVendorManagement",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "enableRemoteVendorManagement": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}/enableRemoteVendorManagement",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "supportEndpoints",
        "wire": "supportEndpoints",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "runReadCommands": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}/runReadCommands",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commands",
        "wire": "commands",
      },
      {
        "arg": "limitTimeSeconds",
        "wire": "limitTimeSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "storageAppliances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageApplianceName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdministrativeCredentialsInput = z.object({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const AdministrativeCredentialsCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "username": z.string().nullish(),
});

const StorageAppliancePropertiesCreate: z.ZodType = z.object({
  "administratorCredentials": AdministrativeCredentialsCreate.nullish(),
  "rackId": z.string().nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
  "storageApplianceSkuId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const StorageAppliancePatchPropertiesUpdate: z.ZodType = z.object({
  "serialNumber": z.string().nullish(),
});

const StorageApplianceCommandSpecificationInput = z.object({
  "arguments": z.array(z.string()).describe(
    "The list of strings that will be passed to the script in order as separate arguments.",
  ).nullish(),
  "command": z.string().describe("The command to execute."),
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

const AdministrativeCredentials = z.looseObject({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ).nullish(),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ).nullish(),
});

const CertificateInfo = z.looseObject({
  "hash": z.string().describe("The hash value of the X.509 Certificate.")
    .nullish(),
  "value": z.string().describe("The textual value of the X.509 Certificate.")
    .nullish(),
});

const StorageApplianceExpansionShelf = z.looseObject({
  "model": z.string().describe("The model of the expansion shelf.").nullish(),
  "version": z.string().describe("The version of the expansion shelf.")
    .nullish(),
});

const StorageApplianceMonitoringConfigurationStatus = z.looseObject({
  "logLevel": z.string().describe(
    "The log level for the monitoring configuration status of the storage appliance.",
  ).nullish(),
  "metricsLevel": z.string().describe(
    "The metrics level for the monitoring configuration status of the storage appliance.",
  ).nullish(),
});

const SecretArchiveReference = z.looseObject({
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault containing the secret.",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "The URI of the key containing the secret.",
  ).nullish(),
  "secretName": z.string().describe("The name of the secret in the key vault.")
    .nullish(),
  "secretVersion": z.string().describe(
    "The version of the secret in the key vault.",
  ).nullish(),
  "encryptionPublicKey": z.string().describe(
    "The public key used by the platform to encrypt the archived credential before it was written to the secret archive.",
  ).nullish(),
});

const SecretRotationStatus = z.looseObject({
  "expirePeriodDays": z.number().int().describe(
    "The maximum number of days the secret may be used before it must be changed.",
  ).nullish(),
  "lastRotationTime": z.string().describe(
    "The date and time when the secret was last changed.",
  ).nullish(),
  "rotationPeriodDays": z.number().int().describe(
    "The number of days a secret exists before rotations will be attempted.",
  ).nullish(),
  "secretArchiveReference": SecretArchiveReference.describe(
    "The reference to the secret in a key vault.",
  ).nullish(),
  "secretType": z.string().describe(
    "The type name used to identify the purpose of the secret.",
  ).nullish(),
});

const StorageApplianceProperties = z.looseObject({
  "administratorCredentials": AdministrativeCredentials.describe(
    "The credentials of the administrative interface on this storage appliance.",
  ).nullish(),
  "rackId": z.string().describe(
    "The resource ID of the rack where this storage appliance resides.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The slot the storage appliance is in the rack based on the BOM configuration.",
  ).nullish(),
  "serialNumber": z.string().describe(
    "The serial number for the storage appliance.",
  ).nullish(),
  "storageApplianceSkuId": z.string().describe(
    "The SKU for the storage appliance.",
  ).nullish(),
  "caCertificate": CertificateInfo.describe(
    "The CA certificate information issued by the platform for connecting to TLS interfaces for the storage appliance. Callers add this certificate to their trusted CA store to allow secure communication with the storage appliance.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The total capacity of the storage appliance. Measured in GiB.",
  ).nullish(),
  "capacityUsed": z.number().int().describe(
    "The amount of storage consumed. Measured in GiB.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The resource ID of the cluster this storage appliance is associated with.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The detailed status of the storage appliance.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "expansionShelves": z.array(StorageApplianceExpansionShelf).describe(
    "The list of expansion shelves connected to the storage appliance.",
  ).nullish(),
  "managementIpv4Address": z.string().describe(
    "The endpoint for the management interface of the storage appliance.",
  ).nullish(),
  "manufacturer": z.string().describe(
    "The manufacturer of the storage appliance.",
  ).nullish(),
  "model": z.string().describe("The model of the storage appliance.").nullish(),
  "monitoringConfigurationStatus": StorageApplianceMonitoringConfigurationStatus
    .describe("The monitoring configuration status of the storage appliance.")
    .nullish(),
  "remoteVendorManagementFeature": z.string().describe(
    "The indicator of whether the storage appliance supports remote vendor management.",
  ).nullish(),
  "remoteVendorManagementStatus": z.string().describe(
    "The indicator of whether the remote vendor management feature is enabled or disabled, or unsupported if it is an unsupported feature.",
  ).nullish(),
  "secretRotationStatus": z.array(SecretRotationStatus).describe(
    "The list of statuses that represent secret rotation activity.",
  ).nullish(),
  "version": z.string().describe("The version of the storage appliance.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the storage appliance.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const StorageAppliance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the storage appliance.").nullish(),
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
  "properties": StorageApplianceProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StorageAppliancePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": StorageAppliancePatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
    "Name of the storage-appliance (path parameter storageApplianceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "administratorCredentials": AdministrativeCredentialsInput.describe(
      "The credentials of the administrative interface on this storage appliance. Set at create; cannot change.",
    ).nullish(),
    "rackId": z.string().describe(
      "The resource ID of the rack where this storage appliance resides. Set at create; cannot change.",
    ).nullish(),
    "rackSlot": z.number().int().describe(
      "The slot the storage appliance is in the rack based on the BOM configuration. Set at create; cannot change.",
    ).nullish(),
    "serialNumber": z.string().describe(
      "The serial number for the storage appliance.",
    ).nullish(),
    "storageApplianceSkuId": z.string().describe(
      "The SKU for the storage appliance. Set at create; cannot change.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/storageAppliances. Registered at `@swamp/azure/networkcloud/storage-appliance`. */
export const model = {
  type: "@swamp/azure/networkcloud/storage-appliance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.NetworkCloud/storageAppliances as last read from Azure",
      schema: StorageAppliance,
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
      description: "A storage-appliance found by list, named from its ARM ID",
      schema: StorageAppliance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-appliance, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
      description: "Get properties of the provided storage appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-appliance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update properties of the provided storage appliance, or update tags associated with the storage appliance Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the provided storage appliance. All customer initiated requests will be rejected as the life cycle of this resource is managed by the system.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-appliance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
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
    "disableRemoteVendorManagement": {
      description:
        "Disable remote vendor management of the provided storage appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableRemoteVendorManagement"],
          "disableRemoteVendorManagement",
          args,
          true,
        ),
    },
    "enableRemoteVendorManagement": {
      description:
        "Enable remote vendor management of the provided storage appliance.",
      arguments: z.object({
        "supportEndpoints": z.array(z.string()).describe(
          "Field Deprecated. This field is not used and will be rejected if provided. The list of IPv4 subnets (in CIDR format), IPv6 subnets (in CIDR format), or hostnames that the storage appliance needs accessible in order to turn on the remote vendor management.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableRemoteVendorManagement"],
          "enableRemoteVendorManagement",
          args,
          true,
        ),
    },
    "runReadCommands": {
      description:
        "Run one or more read-only commands on the provided storage appliance.",
      arguments: z.object({
        "commands": z.array(StorageApplianceCommandSpecificationInput).describe(
          "The list of read-only commands to be executed directly against the target storage appliance.",
        ).nullish(),
        "limitTimeSeconds": z.number().int().describe(
          "The maximum time the commands are allowed to run.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runReadCommands"],
          "runReadCommands",
          args,
          true,
        ),
    },
  },
};
