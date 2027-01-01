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

// Auto-generated extension model for @swamp/azure/appplatform/spring-app
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/apps.
 *
 * Get an App and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}",
    "lro": false,
    "query": [
      {
        "arg": "syncStatus",
        "wire": "syncStatus",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "getResourceUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/getResourceUploadUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "setActiveDeployments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/setActiveDeployments",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "activeDeploymentNames",
        "wire": "activeDeploymentNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "validateDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/validateDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/apps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "appName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "properties.addonConfigs",
        "2022-04-01",
        null,
      ],
      [
        "properties.customPersistentDisks",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties.type",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties.mountPath",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties.readOnly",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties.enableSubPath",
        "2023-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].customPersistentDiskProperties.mountOptions",
        "2022-12-01",
        null,
      ],
      [
        "properties.customPersistentDisks[].storageId",
        "2022-12-01",
        null,
      ],
      [
        "properties.enableEndToEndTLS",
        "2022-04-01",
        null,
      ],
      [
        "properties.loadedCertificates",
        "2022-04-01",
        null,
      ],
      [
        "properties.loadedCertificates[].resourceId",
        "2022-04-01",
        null,
      ],
      [
        "properties.loadedCertificates[].loadTrustStore",
        "2022-04-01",
        null,
      ],
      [
        "properties.vnetAddons",
        "2022-12-01",
        null,
      ],
      [
        "properties.vnetAddons.publicEndpoint",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.readTimeoutInSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.sendTimeoutInSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.sessionAffinity",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.sessionCookieMaxAge",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.backendProtocol",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.clientAuth",
        "2022-12-01",
        null,
      ],
      [
        "properties.ingressSettings.clientAuth.certificates",
        "2022-12-01",
        null,
      ],
      [
        "properties.secrets",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.secrets[].name",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.secrets[].value",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.workloadProfileName",
        "2023-05-01-preview",
        null,
      ],
      [
        "properties.testEndpointAuthState",
        "2024-01-01-preview",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TemporaryDiskInput = z.object({
  "sizeInGB": z.number().int().describe("Size of the temporary disk in GB")
    .nullish(),
  "mountPath": z.string().describe("Mount path of the temporary disk")
    .nullish(),
});

const PersistentDiskInput = z.object({
  "sizeInGB": z.number().int().describe("Size of the persistent disk in GB")
    .nullish(),
  "mountPath": z.string().describe("Mount path of the persistent disk")
    .nullish(),
});

const CustomPersistentDiskPropertiesInput = z.looseObject({
  "type": z.string().describe(
    "The type of the underlying resource to mount as a persistent disk. Known values: AzureFileVolume.",
  ),
  "mountPath": z.string().describe("The mount path of the persistent disk."),
  "readOnly": z.boolean().describe(
    "Indicates whether the persistent disk is a readOnly one.",
  ).nullish(),
  "enableSubPath": z.boolean().describe(
    "If set to true, it will create and mount a dedicated directory for every individual app instance.",
  ).nullish(),
  "mountOptions": z.array(z.string()).describe(
    "These are the mount options for a persistent disk.",
  ).nullish(),
});

const CustomPersistentDiskResourceInput = z.object({
  "customPersistentDiskProperties": CustomPersistentDiskPropertiesInput
    .describe("Properties of the custom persistent disk resource payload.")
    .nullish(),
  "storageId": z.string().describe(
    "The resource id of Azure Spring Apps Storage resource.",
  ),
});

const LoadedCertificateInput = z.object({
  "resourceId": z.string().describe("Resource Id of loaded certificate"),
  "loadTrustStore": z.boolean().describe(
    "Indicate whether the certificate will be loaded into default trust store, only work for Java runtime.",
  ).nullish(),
});

const AppVNetAddonsInput = z.object({
  "publicEndpoint": z.boolean().describe(
    "Indicates whether the App in vnet injection instance exposes endpoint which could be accessed from internet.",
  ).nullish(),
});

const IngressSettingsInput = z.object({
  "readTimeoutInSeconds": z.number().int().describe(
    "Ingress read time out in seconds.",
  ).nullish(),
  "sendTimeoutInSeconds": z.number().int().describe(
    "Ingress send time out in seconds.",
  ).nullish(),
  "sessionAffinity": z.string().describe(
    "Type of the affinity, set this to Cookie to enable session affinity. Known values: Cookie, None.",
  ).nullish(),
  "sessionCookieMaxAge": z.number().int().describe(
    "Time in seconds until the cookie expires.",
  ).nullish(),
  "backendProtocol": z.string().describe(
    "How ingress should communicate with this app backend service. Known values: GRPC, Default.",
  ).nullish(),
  "clientAuth": z.object({
    "certificates": z.array(z.string()).describe(
      "Collection of certificate resource id.",
    ).nullish(),
  }).describe("Client-Certification Authentication.").nullish(),
});

const SecretInput = z.object({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const AppResourcePropertiesInput = z.object({
  "public": z.boolean().describe(
    "Indicates whether the App exposes public endpoint",
  ).nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons",
  ).nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "temporaryDisk": TemporaryDiskInput.describe("Temporary disk settings")
    .nullish(),
  "persistentDisk": PersistentDiskInput.describe("Persistent disk settings")
    .nullish(),
  "customPersistentDisks": z.array(CustomPersistentDiskResourceInput).describe(
    "List of custom persistent disks",
  ).nullish(),
  "enableEndToEndTLS": z.boolean().describe(
    "Indicate if end to end TLS is enabled.",
  ).nullish(),
  "loadedCertificates": z.array(LoadedCertificateInput).describe(
    "Collection of loaded certificates",
  ).nullish(),
  "vnetAddons": AppVNetAddonsInput.describe(
    "Additional App settings in vnet injection instance",
  ).nullish(),
  "ingressSettings": IngressSettingsInput.describe(
    "App ingress settings payload.",
  ).nullish(),
  "secrets": z.array(SecretInput).describe("Collection of auth secrets")
    .nullish(),
  "workloadProfileName": z.string().describe(
    "The workload profile used for this app. Supported for Consumption + Dedicated plan.",
  ).nullish(),
  "testEndpointAuthState": z.string().describe(
    "State of test endpoint auth. Known values: Enabled, Disabled.",
  ).nullish(),
});

const UserAssignedManagedIdentityInput = z.object({});

const ManagedIdentityPropertiesInput = z.object({
  "type": z.string().describe(
    "Type of the managed identity Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
  "principalId": z.string().describe(
    "Principal Id of system-assigned managed identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Tenant Id of system-assigned managed identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityInput.nullable(),
  ).describe("Properties of user-assigned managed identities").nullish(),
});

const TemporaryDiskCreate: z.ZodType = z.object({
  "sizeInGB": z.number().int().nullish(),
  "mountPath": z.string().nullish(),
});

const PersistentDiskCreate: z.ZodType = z.object({
  "sizeInGB": z.number().int().nullish(),
  "mountPath": z.string().nullish(),
});

const AzureFileVolumeCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileVolume"),
  "mountPath": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "enableSubPath": z.boolean().nullish(),
  "mountOptions": z.array(z.string()).nullish(),
  "shareName": z.string().nullish(),
});

const CustomPersistentDiskPropertiesCreate: z.ZodType = z.union([
  AzureFileVolumeCreate,
  z.object({
    "type": z.string().nullish(),
    "mountPath": z.string().nullish(),
    "readOnly": z.boolean().nullish(),
    "enableSubPath": z.boolean().nullish(),
    "mountOptions": z.array(z.string()).nullish(),
  }),
]);

const CustomPersistentDiskResourceCreate: z.ZodType = z.object({
  "customPersistentDiskProperties": CustomPersistentDiskPropertiesCreate
    .nullish(),
  "storageId": z.string().nullish(),
});

const LoadedCertificateCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "loadTrustStore": z.boolean().nullish(),
});

const AppVNetAddonsCreate: z.ZodType = z.object({
  "publicEndpoint": z.boolean().nullish(),
});

const IngressSettingsCreate: z.ZodType = z.object({
  "readTimeoutInSeconds": z.number().int().nullish(),
  "sendTimeoutInSeconds": z.number().int().nullish(),
  "sessionAffinity": z.string().nullish(),
  "sessionCookieMaxAge": z.number().int().nullish(),
  "backendProtocol": z.string().nullish(),
  "clientAuth": z.object({
    "certificates": z.array(z.string()).nullish(),
  }).nullish(),
});

const SecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AppResourcePropertiesCreate: z.ZodType = z.object({
  "public": z.boolean().nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).nullish(),
  "httpsOnly": z.boolean().nullish(),
  "temporaryDisk": TemporaryDiskCreate.nullish(),
  "persistentDisk": PersistentDiskCreate.nullish(),
  "customPersistentDisks": z.array(CustomPersistentDiskResourceCreate)
    .nullish(),
  "enableEndToEndTLS": z.boolean().nullish(),
  "loadedCertificates": z.array(LoadedCertificateCreate).nullish(),
  "vnetAddons": AppVNetAddonsCreate.nullish(),
  "ingressSettings": IngressSettingsCreate.nullish(),
  "secrets": z.array(SecretCreate).nullish(),
  "workloadProfileName": z.string().nullish(),
  "testEndpointAuthState": z.string().nullish(),
});

const UserAssignedManagedIdentityCreate: z.ZodType = z.object({});

const ManagedIdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityCreate.nullable(),
  ).nullish(),
});

const TemporaryDiskUpdate: z.ZodType = z.object({
  "sizeInGB": z.number().int().nullish(),
  "mountPath": z.string().nullish(),
});

const PersistentDiskUpdate: z.ZodType = z.object({
  "sizeInGB": z.number().int().nullish(),
  "mountPath": z.string().nullish(),
});

const AzureFileVolumeUpdate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileVolume"),
  "mountPath": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "enableSubPath": z.boolean().nullish(),
  "mountOptions": z.array(z.string()).nullish(),
  "shareName": z.string().nullish(),
});

const CustomPersistentDiskPropertiesUpdate: z.ZodType = z.union([
  AzureFileVolumeUpdate,
  z.object({
    "type": z.string().nullish(),
    "mountPath": z.string().nullish(),
    "readOnly": z.boolean().nullish(),
    "enableSubPath": z.boolean().nullish(),
    "mountOptions": z.array(z.string()).nullish(),
  }),
]);

const CustomPersistentDiskResourceUpdate: z.ZodType = z.object({
  "customPersistentDiskProperties": CustomPersistentDiskPropertiesUpdate
    .nullish(),
  "storageId": z.string().nullish(),
});

const LoadedCertificateUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "loadTrustStore": z.boolean().nullish(),
});

const AppVNetAddonsUpdate: z.ZodType = z.object({
  "publicEndpoint": z.boolean().nullish(),
});

const IngressSettingsUpdate: z.ZodType = z.object({
  "readTimeoutInSeconds": z.number().int().nullish(),
  "sendTimeoutInSeconds": z.number().int().nullish(),
  "sessionAffinity": z.string().nullish(),
  "sessionCookieMaxAge": z.number().int().nullish(),
  "backendProtocol": z.string().nullish(),
  "clientAuth": z.object({
    "certificates": z.array(z.string()).nullish(),
  }).nullish(),
});

const SecretUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AppResourcePropertiesUpdate: z.ZodType = z.object({
  "public": z.boolean().nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).nullish(),
  "httpsOnly": z.boolean().nullish(),
  "temporaryDisk": TemporaryDiskUpdate.nullish(),
  "persistentDisk": PersistentDiskUpdate.nullish(),
  "customPersistentDisks": z.array(CustomPersistentDiskResourceUpdate)
    .nullish(),
  "enableEndToEndTLS": z.boolean().nullish(),
  "loadedCertificates": z.array(LoadedCertificateUpdate).nullish(),
  "vnetAddons": AppVNetAddonsUpdate.nullish(),
  "ingressSettings": IngressSettingsUpdate.nullish(),
  "secrets": z.array(SecretUpdate).nullish(),
  "workloadProfileName": z.string().nullish(),
  "testEndpointAuthState": z.string().nullish(),
});

const UserAssignedManagedIdentityUpdate: z.ZodType = z.object({});

const ManagedIdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityUpdate.nullable(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const TemporaryDisk = z.looseObject({
  "sizeInGB": z.number().int().describe("Size of the temporary disk in GB")
    .nullish(),
  "mountPath": z.string().describe("Mount path of the temporary disk")
    .nullish(),
});

const PersistentDisk = z.looseObject({
  "sizeInGB": z.number().int().describe("Size of the persistent disk in GB")
    .nullish(),
  "usedInGB": z.number().int().describe(
    "Size of the used persistent disk in GB",
  ).nullish(),
  "mountPath": z.string().describe("Mount path of the persistent disk")
    .nullish(),
});

const CustomPersistentDiskProperties = z.looseObject({
  "type": z.string().describe(
    "The type of the underlying resource to mount as a persistent disk.",
  ).nullish(),
  "mountPath": z.string().describe("The mount path of the persistent disk.")
    .nullish(),
  "readOnly": z.boolean().describe(
    "Indicates whether the persistent disk is a readOnly one.",
  ).nullish(),
  "enableSubPath": z.boolean().describe(
    "If set to true, it will create and mount a dedicated directory for every individual app instance.",
  ).nullish(),
  "mountOptions": z.array(z.string()).describe(
    "These are the mount options for a persistent disk.",
  ).nullish(),
});

const CustomPersistentDiskResource = z.looseObject({
  "customPersistentDiskProperties": CustomPersistentDiskProperties.describe(
    "Properties of the custom persistent disk resource payload.",
  ).nullish(),
  "storageId": z.string().describe(
    "The resource id of Azure Spring Apps Storage resource.",
  ).nullish(),
});

const LoadedCertificate = z.looseObject({
  "resourceId": z.string().describe("Resource Id of loaded certificate")
    .nullish(),
  "loadTrustStore": z.boolean().describe(
    "Indicate whether the certificate will be loaded into default trust store, only work for Java runtime.",
  ).nullish(),
});

const AppVNetAddons = z.looseObject({
  "publicEndpoint": z.boolean().describe(
    "Indicates whether the App in vnet injection instance exposes endpoint which could be accessed from internet.",
  ).nullish(),
  "publicEndpointUrl": z.string().describe(
    "URL of the App in vnet injection instance which could be accessed from internet",
  ).nullish(),
});

const IngressSettings = z.looseObject({
  "readTimeoutInSeconds": z.number().int().describe(
    "Ingress read time out in seconds.",
  ).nullish(),
  "sendTimeoutInSeconds": z.number().int().describe(
    "Ingress send time out in seconds.",
  ).nullish(),
  "sessionAffinity": z.string().describe(
    "Type of the affinity, set this to Cookie to enable session affinity.",
  ).nullish(),
  "sessionCookieMaxAge": z.number().int().describe(
    "Time in seconds until the cookie expires.",
  ).nullish(),
  "backendProtocol": z.string().describe(
    "How ingress should communicate with this app backend service.",
  ).nullish(),
  "clientAuth": z.looseObject({
    "certificates": z.array(z.string()).describe(
      "Collection of certificate resource id.",
    ).nullish(),
  }).describe("Client-Certification Authentication.").nullish(),
});

const Secret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const AppResourceProperties = z.looseObject({
  "public": z.boolean().describe(
    "Indicates whether the App exposes public endpoint",
  ).nullish(),
  "url": z.string().describe("URL of the App").nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the App")
    .nullish(),
  "fqdn": z.string().describe("Fully qualified dns Name.").nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "temporaryDisk": TemporaryDisk.describe("Temporary disk settings").nullish(),
  "persistentDisk": PersistentDisk.describe("Persistent disk settings")
    .nullish(),
  "customPersistentDisks": z.array(CustomPersistentDiskResource).describe(
    "List of custom persistent disks",
  ).nullish(),
  "enableEndToEndTLS": z.boolean().describe(
    "Indicate if end to end TLS is enabled.",
  ).nullish(),
  "loadedCertificates": z.array(LoadedCertificate).describe(
    "Collection of loaded certificates",
  ).nullish(),
  "vnetAddons": AppVNetAddons.describe(
    "Additional App settings in vnet injection instance",
  ).nullish(),
  "ingressSettings": IngressSettings.describe("App ingress settings payload.")
    .nullish(),
  "secrets": z.array(Secret).describe("Collection of auth secrets").nullish(),
  "workloadProfileName": z.string().describe(
    "The workload profile used for this app. Supported for Consumption + Dedicated plan.",
  ).nullish(),
  "testEndpointAuthState": z.string().describe("State of test endpoint auth.")
    .nullish(),
});

const UserAssignedManagedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Principal Id of user-assigned managed identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client Id of user-assigned managed identity.",
  ).nullish(),
});

const ManagedIdentityProperties = z.looseObject({
  "type": z.string().describe("Type of the managed identity").nullish(),
  "principalId": z.string().describe(
    "Principal Id of system-assigned managed identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Tenant Id of system-assigned managed identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentity.nullable(),
  ).describe("Properties of user-assigned managed identities").nullish(),
});

const AppResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": AppResourceProperties.describe("Properties of the App resource")
    .nullish(),
  "identity": ManagedIdentityProperties.describe(
    "The Managed Identity type of the app resource",
  ).nullish(),
  "location": z.string().describe(
    "The GEO location of the application, always the same with its parent resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AppResourcePropertiesCreate.nullish(),
  "identity": ManagedIdentityPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AppResourcePropertiesUpdate.nullish(),
  "identity": ManagedIdentityPropertiesUpdate.nullish(),
  "location": z.string().nullish(),
});

const REQUIRED: string[] = [];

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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the spring-app (path parameter appName).",
  ).optional(),
  "properties": AppResourcePropertiesInput.describe(
    "Properties of the App resource",
  ).nullish(),
  "identity": ManagedIdentityPropertiesInput.describe(
    "The Managed Identity type of the app resource",
  ).nullish(),
  "location": z.string().describe(
    "The GEO location of the application, always the same with its parent resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/apps. Registered at `@swamp/azure/appplatform/spring-app`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-app",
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
      description: "Microsoft.AppPlatform/Spring/apps as last read from Azure",
      schema: AppResource,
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
      description: "A spring-app found by list, named from its ARM ID",
      schema: AppResource,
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
        "Create the spring-app, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an App and its properties.",
      arguments: z.object({
        "syncStatus": z.string().describe("Indicates whether sync status")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-app is gone.",
      arguments: z.object({
        "syncStatus": z.string().describe("Indicates whether sync status")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an exiting App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete an App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-app resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "getResourceUploadUrl": {
      description:
        "Get an resource upload URL for an App, which may be artifacts or source archive.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getResourceUploadUrl"],
          "getResourceUploadUrl",
          args,
          false,
        ),
    },
    "setActiveDeployments": {
      description: "Set existing Deployment under the app as active",
      arguments: z.object({
        "activeDeploymentNames": z.array(z.string()).describe(
          "Collection of Deployment name.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setActiveDeployments"],
          "setActiveDeployments",
          args,
          true,
          "secretResult",
        ),
    },
    "validateDomain": {
      description: "Check the resource name is valid as well as not in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Name to be validated").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateDomain"],
          "validateDomain",
          args,
          true,
        ),
    },
  },
};
