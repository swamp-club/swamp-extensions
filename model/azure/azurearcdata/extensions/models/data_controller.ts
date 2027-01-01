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

// Auto-generated extension model for @swamp/azure/azurearcdata/data-controller
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/dataControllers.
 *
 * Data controller resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "list:listInGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "list:listInSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureArcData/dataControllers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "dataControllers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataControllerName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "tags",
        "2021-08-01",
        null,
      ],
      [
        "location",
        "2021-08-01",
        null,
      ],
      [
        "properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.infrastructure",
        "2021-08-01",
        null,
      ],
      [
        "properties.onPremiseProperty",
        "2021-08-01",
        null,
      ],
      [
        "properties.onPremiseProperty.id",
        "2021-08-01",
        null,
      ],
      [
        "properties.onPremiseProperty.publicSigningKey",
        "2021-08-01",
        null,
      ],
      [
        "properties.onPremiseProperty.signingCertificateThumbprint",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadWatermark",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadWatermark.metrics",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadWatermark.logs",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadWatermark.usages",
        "2021-08-01",
        null,
      ],
      [
        "properties.lastUploadedDate",
        "2021-08-01",
        null,
      ],
      [
        "properties.basicLoginInformation",
        "2021-08-01",
        null,
      ],
      [
        "properties.basicLoginInformation.username",
        "2021-08-01",
        null,
      ],
      [
        "properties.basicLoginInformation.password",
        "2021-08-01",
        null,
      ],
      [
        "properties.metricsDashboardCredential",
        "2021-11-01",
        null,
      ],
      [
        "properties.metricsDashboardCredential.username",
        "2021-11-01",
        null,
      ],
      [
        "properties.metricsDashboardCredential.password",
        "2021-11-01",
        null,
      ],
      [
        "properties.logsDashboardCredential",
        "2021-11-01",
        null,
      ],
      [
        "properties.logsDashboardCredential.username",
        "2021-11-01",
        null,
      ],
      [
        "properties.logsDashboardCredential.password",
        "2021-11-01",
        null,
      ],
      [
        "properties.logAnalyticsWorkspaceConfig",
        "2021-08-01",
        null,
      ],
      [
        "properties.logAnalyticsWorkspaceConfig.workspaceId",
        "2021-08-01",
        null,
      ],
      [
        "properties.logAnalyticsWorkspaceConfig.primaryKey",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadServicePrincipal",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadServicePrincipal.clientId",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadServicePrincipal.tenantId",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadServicePrincipal.authority",
        "2021-08-01",
        null,
      ],
      [
        "properties.uploadServicePrincipal.clientSecret",
        "2021-08-01",
        null,
      ],
      [
        "properties.clusterId",
        "2021-08-01",
        null,
      ],
      [
        "properties.extensionId",
        "2021-08-01",
        null,
      ],
      [
        "extendedLocation",
        "2021-08-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2021-08-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OnPremisePropertyInput = z.object({
  "id": z.string().describe(
    "A globally unique ID identifying the associated Kubernetes cluster",
  ),
  "publicSigningKey": z.string().describe(
    "Certificate that contains the Kubernetes cluster public key used to verify signing",
  ),
  "signingCertificateThumbprint": z.string().describe(
    "Unique thumbprint returned to customer to verify the certificate being uploaded",
  ).nullish(),
});

const UploadWatermarkInput = z.object({
  "metrics": z.string().describe(
    "Last uploaded date for metrics from kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "logs": z.string().describe(
    "Last uploaded date for logs from kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "usages": z.string().describe(
    "Last uploaded date for usages from kubernetes cluster. Defaults to current date time",
  ).nullish(),
});

const BasicLoginInformationInput = z.object({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const LogAnalyticsWorkspaceConfigInput = z.object({
  "workspaceId": z.string().describe("Azure Log Analytics workspace ID")
    .nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "Primary key of the workspace",
  ).nullish(),
});

const UploadServicePrincipalInput = z.object({
  "clientId": z.string().describe(
    "Client ID of the service principal for uploading data.",
  ).nullish(),
  "tenantId": z.string().describe("Tenant ID of the service principal.")
    .nullish(),
  "authority": z.string().describe(
    "Authority for the service principal. Example: https://login.microsoftonline.com/",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Secret of the service principal",
  ).nullish(),
});

const DataControllerPropertiesInput = z.object({
  "infrastructure": z.enum([
    "azure",
    "gcp",
    "aws",
    "alibaba",
    "onpremises",
    "other",
  ]).describe("The infrastructure the data controller is running on.")
    .nullish(),
  "onPremiseProperty": OnPremisePropertyInput.describe(
    "Properties from the Kubernetes data controller",
  ).nullish(),
  "k8sRaw": z.unknown().describe("The raw kubernetes information").nullish(),
  "uploadWatermark": UploadWatermarkInput.describe(
    "Properties on upload watermark.  Mostly timestamp for each upload data type",
  ).nullish(),
  "lastUploadedDate": z.string().describe(
    "Last uploaded date from Kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "basicLoginInformation": BasicLoginInformationInput.describe(
    "Deprecated. Azure Arc Data Services data controller no longer expose any endpoint. All traffic are exposed through Kubernetes native API.",
  ).nullish(),
  "metricsDashboardCredential": BasicLoginInformationInput.describe(
    "Login credential for metrics dashboard on the Kubernetes cluster.",
  ).nullish(),
  "logsDashboardCredential": BasicLoginInformationInput.describe(
    "Login credential for logs dashboard on the Kubernetes cluster.",
  ).nullish(),
  "logAnalyticsWorkspaceConfig": LogAnalyticsWorkspaceConfigInput.describe(
    "Log analytics workspace id and primary key",
  ).nullish(),
  "uploadServicePrincipal": UploadServicePrincipalInput.describe(
    "Deprecated. Service principal is deprecated in favor of Arc Kubernetes service extension managed identity.",
  ).nullish(),
  "clusterId": z.string().describe(
    "If a CustomLocation is provided, this contains the ARM id of the connected cluster the custom location belongs to.",
  ).nullish(),
  "extensionId": z.string().describe(
    "If a CustomLocation is provided, this contains the ARM id of the extension the custom location belongs to.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const OnPremisePropertyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publicSigningKey": z.string().nullish(),
  "signingCertificateThumbprint": z.string().nullish(),
});

const UploadWatermarkCreate: z.ZodType = z.object({
  "metrics": z.string().nullish(),
  "logs": z.string().nullish(),
  "usages": z.string().nullish(),
});

const BasicLoginInformationCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const LogAnalyticsWorkspaceConfigCreate: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "primaryKey": z.string().nullish(),
});

const UploadServicePrincipalCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "authority": z.string().nullish(),
  "clientSecret": z.string().nullish(),
});

const DataControllerPropertiesCreate: z.ZodType = z.object({
  "infrastructure": z.string().nullish(),
  "onPremiseProperty": OnPremisePropertyCreate.nullish(),
  "k8sRaw": z.unknown().nullish(),
  "uploadWatermark": UploadWatermarkCreate.nullish(),
  "lastUploadedDate": z.string().nullish(),
  "basicLoginInformation": BasicLoginInformationCreate.nullish(),
  "metricsDashboardCredential": BasicLoginInformationCreate.nullish(),
  "logsDashboardCredential": BasicLoginInformationCreate.nullish(),
  "logAnalyticsWorkspaceConfig": LogAnalyticsWorkspaceConfigCreate.nullish(),
  "uploadServicePrincipal": UploadServicePrincipalCreate.nullish(),
  "clusterId": z.string().nullish(),
  "extensionId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const OnPremisePropertyUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publicSigningKey": z.string().nullish(),
  "signingCertificateThumbprint": z.string().nullish(),
});

const UploadWatermarkUpdate: z.ZodType = z.object({
  "metrics": z.string().nullish(),
  "logs": z.string().nullish(),
  "usages": z.string().nullish(),
});

const BasicLoginInformationUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const LogAnalyticsWorkspaceConfigUpdate: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "primaryKey": z.string().nullish(),
});

const UploadServicePrincipalUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "authority": z.string().nullish(),
  "clientSecret": z.string().nullish(),
});

const DataControllerPropertiesUpdate: z.ZodType = z.object({
  "infrastructure": z.string().nullish(),
  "onPremiseProperty": OnPremisePropertyUpdate.nullish(),
  "k8sRaw": z.unknown().nullish(),
  "uploadWatermark": UploadWatermarkUpdate.nullish(),
  "lastUploadedDate": z.string().nullish(),
  "basicLoginInformation": BasicLoginInformationUpdate.nullish(),
  "metricsDashboardCredential": BasicLoginInformationUpdate.nullish(),
  "logsDashboardCredential": BasicLoginInformationUpdate.nullish(),
  "logAnalyticsWorkspaceConfig": LogAnalyticsWorkspaceConfigUpdate.nullish(),
  "uploadServicePrincipal": UploadServicePrincipalUpdate.nullish(),
  "clusterId": z.string().nullish(),
  "extensionId": z.string().nullish(),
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

const OnPremiseProperty = z.looseObject({
  "id": z.string().describe(
    "A globally unique ID identifying the associated Kubernetes cluster",
  ).nullish(),
  "publicSigningKey": z.string().describe(
    "Certificate that contains the Kubernetes cluster public key used to verify signing",
  ).nullish(),
  "signingCertificateThumbprint": z.string().describe(
    "Unique thumbprint returned to customer to verify the certificate being uploaded",
  ).nullish(),
});

const UploadWatermark = z.looseObject({
  "metrics": z.string().describe(
    "Last uploaded date for metrics from kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "logs": z.string().describe(
    "Last uploaded date for logs from kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "usages": z.string().describe(
    "Last uploaded date for usages from kubernetes cluster. Defaults to current date time",
  ).nullish(),
});

const BasicLoginInformation = z.looseObject({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const LogAnalyticsWorkspaceConfig = z.looseObject({
  "workspaceId": z.string().describe("Azure Log Analytics workspace ID")
    .nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "Primary key of the workspace",
  ).nullish(),
});

const UploadServicePrincipal = z.looseObject({
  "clientId": z.string().describe(
    "Client ID of the service principal for uploading data.",
  ).nullish(),
  "tenantId": z.string().describe("Tenant ID of the service principal.")
    .nullish(),
  "authority": z.string().describe(
    "Authority for the service principal. Example: https://login.microsoftonline.com/",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Secret of the service principal",
  ).nullish(),
});

const DataControllerProperties = z.looseObject({
  "infrastructure": z.string().describe(
    "The infrastructure the data controller is running on.",
  ).nullish(),
  "onPremiseProperty": OnPremiseProperty.describe(
    "Properties from the Kubernetes data controller",
  ).nullish(),
  "k8sRaw": z.unknown().describe("The raw kubernetes information").nullish(),
  "uploadWatermark": UploadWatermark.describe(
    "Properties on upload watermark.  Mostly timestamp for each upload data type",
  ).nullish(),
  "lastUploadedDate": z.string().describe(
    "Last uploaded date from Kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "basicLoginInformation": BasicLoginInformation.describe(
    "Deprecated. Azure Arc Data Services data controller no longer expose any endpoint. All traffic are exposed through Kubernetes native API.",
  ).nullish(),
  "metricsDashboardCredential": BasicLoginInformation.describe(
    "Login credential for metrics dashboard on the Kubernetes cluster.",
  ).nullish(),
  "logsDashboardCredential": BasicLoginInformation.describe(
    "Login credential for logs dashboard on the Kubernetes cluster.",
  ).nullish(),
  "logAnalyticsWorkspaceConfig": LogAnalyticsWorkspaceConfig.describe(
    "Log analytics workspace id and primary key",
  ).nullish(),
  "uploadServicePrincipal": UploadServicePrincipal.describe(
    "Deprecated. Service principal is deprecated in favor of Arc Kubernetes service extension managed identity.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Arc Data Controller resource.",
  ).nullish(),
  "clusterId": z.string().describe(
    "If a CustomLocation is provided, this contains the ARM id of the connected cluster the custom location belongs to.",
  ).nullish(),
  "extensionId": z.string().describe(
    "If a CustomLocation is provided, this contains the ARM id of the extension the custom location belongs to.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const DataControllerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the data controller").nullish(),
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
  "properties": DataControllerProperties.describe(
    "The data controller's properties",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataControllerPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": DataControllerPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the data-controller (path parameter dataControllerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DataControllerPropertiesInput.describe(
    "The data controller's properties",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/dataControllers. Registered at `@swamp/azure/azurearcdata/data-controller`. */
export const model = {
  type: "@swamp/azure/azurearcdata/data-controller",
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
        "Microsoft.AzureArcData/dataControllers as last read from Azure",
      schema: DataControllerResource,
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
      description: "A data-controller found by list, named from its ARM ID",
      schema: DataControllerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-controller, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves a dataController resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-controller is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a dataController resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a dataController resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-controller resources; each is stored as an item named from its ARM ID. Operations: listInGroup, listInSubscription.",
      arguments: z.object({
        listOperation: z.enum(["listInGroup", "listInSubscription"]).default(
          "listInGroup",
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
  },
};
