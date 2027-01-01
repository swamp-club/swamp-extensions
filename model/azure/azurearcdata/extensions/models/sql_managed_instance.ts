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

// Auto-generated extension model for @swamp/azure/azurearcdata/sql-managed-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/sqlManagedInstances.
 *
 * A SqlManagedInstance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureArcData/sqlManagedInstances",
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
    "resourceType": "sqlManagedInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlManagedInstances/{sqlManagedInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlManagedInstanceName": "name",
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
        "properties.dataControllerId",
        "2021-08-01",
        null,
      ],
      [
        "properties.admin",
        "2021-08-01",
        null,
      ],
      [
        "properties.startTime",
        "2021-08-01",
        null,
      ],
      [
        "properties.endTime",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.scheduling",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.scheduling.default",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.scheduling.default.resources",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.scheduling.default.resources.requests",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.scheduling.default.resources.limits",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.replicas",
        "2021-08-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.adminLoginSecret",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.serviceCertificateSecret",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.connector",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.connector.name",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.connector.namespace",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.accountName",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.keytabSecret",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.activeDirectory.encryptionTypes",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.transparentDataEncryption",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.transparentDataEncryption.mode",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.security.transparentDataEncryption.protectorSecret",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.settings",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.settings.network",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.settings.network.forceencryption",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.settings.network.tlsciphers",
        "2024-01-01",
        null,
      ],
      [
        "properties.k8sRaw.spec.settings.network.tlsprotocols",
        "2024-01-01",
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
        "properties.lastUploadedDate",
        "2021-08-01",
        null,
      ],
      [
        "properties.activeDirectoryInformation",
        "2024-01-01",
        null,
      ],
      [
        "properties.activeDirectoryInformation.keytabInformation",
        "2024-01-01",
        null,
      ],
      [
        "properties.activeDirectoryInformation.keytabInformation.keytab",
        "2024-01-01",
        null,
      ],
      [
        "properties.licenseType",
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
      [
        "sku",
        "2021-08-01",
        null,
      ],
      [
        "sku.name",
        "2021-08-01",
        null,
      ],
      [
        "sku.tier",
        "2021-08-01",
        null,
      ],
      [
        "sku.dev",
        "2021-08-01",
        null,
      ],
      [
        "sku.size",
        "2021-08-01",
        null,
      ],
      [
        "sku.family",
        "2021-08-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const K8sResourceRequirementsInput = z.looseObject({
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests for a kubernetes resource type (e.g 'cpu', 'memory'). The 'cpu' request must be less than or equal to 'cpu' limit. Default 'cpu' is 2, minimum is 1. Default 'memory' is '4Gi', minimum is '2Gi. If sku.tier is GeneralPurpose, maximum 'cpu' is 24 and maximum 'memory' is '128Gi'.",
  ).nullish(),
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits for a kubernetes resource type (e.g 'cpu', 'memory'). The 'cpu' request must be less than or equal to 'cpu' limit. Default 'cpu' is 2, minimum is 1. Default 'memory' is '4Gi', minimum is '2Gi. If sku.tier is GeneralPurpose, maximum 'cpu' is 24 and maximum 'memory' is '128Gi'.",
  ).nullish(),
});

const K8sSchedulingOptionsInput = z.looseObject({
  "resources": K8sResourceRequirementsInput.describe(
    "The kubernetes resource limits and requests used to restrict or reserve resource usage.",
  ).nullish(),
});

const K8sSchedulingInput = z.looseObject({
  "default": K8sSchedulingOptionsInput.describe(
    "The kubernetes scheduling options. It describes restrictions used to help Kubernetes select appropriate nodes to host the database service",
  ).nullish(),
});

const K8sActiveDirectoryConnectorInput = z.object({
  "name": z.string().describe("Name of the connector").nullish(),
  "namespace": z.string().describe("Name space of the connector").nullish(),
});

const K8sActiveDirectoryInput = z.object({
  "connector": K8sActiveDirectoryConnectorInput.nullish(),
  "accountName": z.string().describe("Account name for AAD").nullish(),
  "keytabSecret": z.string().meta({ sensitive: true }).describe(
    "Keytab secret used to authenticate with Active Directory.",
  ).nullish(),
  "encryptionTypes": z.array(z.string()).describe(
    "An array of encryption types",
  ).nullish(),
});

const K8stransparentDataEncryptionInput = z.object({
  "mode": z.string().describe(
    "Transparent data encryption mode. Can be Service Managed, Customer managed or disabled",
  ).nullish(),
  "protectorSecret": z.string().meta({ sensitive: true }).describe(
    "Protector secret for customer managed Transparent data encryption mode",
  ).nullish(),
});

const K8sSecurityInput = z.looseObject({
  "adminLoginSecret": z.string().meta({ sensitive: true }).describe(
    "Admin login secret key",
  ).nullish(),
  "serviceCertificateSecret": z.string().meta({ sensitive: true }).describe(
    "Service certificate secret used",
  ).nullish(),
  "activeDirectory": K8sActiveDirectoryInput.describe(
    "The kubernetes active directory information.",
  ).nullish(),
  "transparentDataEncryption": K8stransparentDataEncryptionInput.describe(
    "Transparent data encryption information.",
  ).nullish(),
});

const K8sNetworkSettingsInput = z.object({
  "forceencryption": z.number().int().describe(
    "If 1, then SQL Server forces all connections to be encrypted. By default, this option is 0",
  ).nullish(),
  "tlsciphers": z.string().describe(
    "Specifies which ciphers are allowed by SQL Server for TLS",
  ).nullish(),
  "tlsprotocols": z.string().describe(
    "A comma-separated list of which TLS protocols are allowed by SQL Server",
  ).nullish(),
});

const K8sSettingsInput = z.looseObject({
  "network": K8sNetworkSettingsInput.describe(
    "The kubernetes network settings information.",
  ).nullish(),
});

const SqlManagedInstanceK8sSpecInput = z.looseObject({
  "scheduling": K8sSchedulingInput.describe(
    "The kubernetes scheduling information.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "This option specifies the number of SQL Managed Instance replicas that will be deployed in your Kubernetes cluster for high availability purposes. If sku.tier is BusinessCritical, allowed values are '2' or '3' with default of '3'. If sku.tier is GeneralPurpose, replicas must be '1'.",
  ).nullish(),
  "security": K8sSecurityInput.describe("The kubernetes security information.")
    .nullish(),
  "settings": K8sSettingsInput.describe("The kubernetes settings information.")
    .nullish(),
});

const SqlManagedInstanceK8sRawInput = z.looseObject({
  "spec": SqlManagedInstanceK8sSpecInput.describe(
    "The kubernetes spec information.",
  ).nullish(),
});

const BasicLoginInformationInput = z.object({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const KeytabInformationInput = z.object({
  "keytab": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded keytab.",
  ).nullish(),
});

const ActiveDirectoryInformationInput = z.object({
  "keytabInformation": KeytabInformationInput.describe(
    "Keytab information that is used for the Sql Managed Instance when Active Directory authentication is used.",
  ).nullish(),
});

const SqlManagedInstancePropertiesInput = z.object({
  "dataControllerId": z.string().describe("null").nullish(),
  "admin": z.string().describe("The instance admin user").nullish(),
  "startTime": z.string().describe("The instance start time").nullish(),
  "endTime": z.string().describe("The instance end time").nullish(),
  "k8sRaw": SqlManagedInstanceK8sRawInput.describe(
    "The raw kubernetes information",
  ).nullish(),
  "basicLoginInformation": BasicLoginInformationInput.describe(
    "Username and password for basic authentication.",
  ).nullish(),
  "lastUploadedDate": z.string().describe(
    "Last uploaded date from Kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "activeDirectoryInformation": ActiveDirectoryInformationInput.describe(
    "Active Directory information related to this SQL Managed Instance.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to apply for this managed instance. Known values: BasePrice, LicenseIncluded, DisasterRecovery.",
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

const SqlManagedInstanceSkuInput = z.object({
  "name": z.literal("vCore").describe("The name of the SKU."),
  "tier": z.enum(["GeneralPurpose", "BusinessCritical"]).describe(
    "The pricing tier for the instance.",
  ).nullish(),
  "dev": z.boolean().describe(
    "Whether dev/test is enabled. When the dev field is set to true, the resource is used for dev/test purpose.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe("The SKU family").nullish(),
  "capacity": z.number().int().describe("The SKU capacity").nullish(),
});

const K8sResourceRequirementsCreate: z.ZodType = z.looseObject({
  "requests": z.record(z.string(), z.string().nullable()).nullish(),
  "limits": z.record(z.string(), z.string().nullable()).nullish(),
});

const K8sSchedulingOptionsCreate: z.ZodType = z.looseObject({
  "resources": K8sResourceRequirementsCreate.nullish(),
});

const K8sSchedulingCreate: z.ZodType = z.looseObject({
  "default": K8sSchedulingOptionsCreate.nullish(),
});

const K8sActiveDirectoryConnectorCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
});

const K8sActiveDirectoryCreate: z.ZodType = z.object({
  "connector": K8sActiveDirectoryConnectorCreate.nullish(),
  "accountName": z.string().nullish(),
  "keytabSecret": z.string().nullish(),
  "encryptionTypes": z.array(z.string()).nullish(),
});

const K8stransparentDataEncryptionCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "protectorSecret": z.string().nullish(),
});

const K8sSecurityCreate: z.ZodType = z.looseObject({
  "adminLoginSecret": z.string().nullish(),
  "serviceCertificateSecret": z.string().nullish(),
  "activeDirectory": K8sActiveDirectoryCreate.nullish(),
  "transparentDataEncryption": K8stransparentDataEncryptionCreate.nullish(),
});

const K8sNetworkSettingsCreate: z.ZodType = z.object({
  "forceencryption": z.number().int().nullish(),
  "tlsciphers": z.string().nullish(),
  "tlsprotocols": z.string().nullish(),
});

const K8sSettingsCreate: z.ZodType = z.looseObject({
  "network": K8sNetworkSettingsCreate.nullish(),
});

const SqlManagedInstanceK8sSpecCreate: z.ZodType = z.looseObject({
  "scheduling": K8sSchedulingCreate.nullish(),
  "replicas": z.number().int().nullish(),
  "security": K8sSecurityCreate.nullish(),
  "settings": K8sSettingsCreate.nullish(),
});

const SqlManagedInstanceK8sRawCreate: z.ZodType = z.looseObject({
  "spec": SqlManagedInstanceK8sSpecCreate.nullish(),
});

const BasicLoginInformationCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const KeytabInformationCreate: z.ZodType = z.object({
  "keytab": z.string().nullish(),
});

const ActiveDirectoryInformationCreate: z.ZodType = z.object({
  "keytabInformation": KeytabInformationCreate.nullish(),
});

const SqlManagedInstancePropertiesCreate: z.ZodType = z.object({
  "dataControllerId": z.string().nullish(),
  "admin": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "k8sRaw": SqlManagedInstanceK8sRawCreate.nullish(),
  "basicLoginInformation": BasicLoginInformationCreate.nullish(),
  "lastUploadedDate": z.string().nullish(),
  "activeDirectoryInformation": ActiveDirectoryInformationCreate.nullish(),
  "licenseType": z.string().nullish(),
  "clusterId": z.string().nullish(),
  "extensionId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SqlManagedInstanceSkuCreate: z.ZodType = z.object({
  "name": z.literal("vCore").nullish(),
  "tier": z.string().nullish(),
  "dev": z.boolean().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const K8sResourceRequirements = z.looseObject({
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests for a kubernetes resource type (e.g 'cpu', 'memory'). The 'cpu' request must be less than or equal to 'cpu' limit. Default 'cpu' is 2, minimum is 1. Default 'memory' is '4Gi', minimum is '2Gi. If sku.tier is GeneralPurpose, maximum 'cpu' is 24 and maximum 'memory' is '128Gi'.",
  ).nullish(),
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits for a kubernetes resource type (e.g 'cpu', 'memory'). The 'cpu' request must be less than or equal to 'cpu' limit. Default 'cpu' is 2, minimum is 1. Default 'memory' is '4Gi', minimum is '2Gi. If sku.tier is GeneralPurpose, maximum 'cpu' is 24 and maximum 'memory' is '128Gi'.",
  ).nullish(),
});

const K8sSchedulingOptions = z.looseObject({
  "resources": K8sResourceRequirements.describe(
    "The kubernetes resource limits and requests used to restrict or reserve resource usage.",
  ).nullish(),
});

const K8sScheduling = z.looseObject({
  "default": K8sSchedulingOptions.describe(
    "The kubernetes scheduling options. It describes restrictions used to help Kubernetes select appropriate nodes to host the database service",
  ).nullish(),
});

const K8sActiveDirectoryConnector = z.looseObject({
  "name": z.string().describe("Name of the connector").nullish(),
  "namespace": z.string().describe("Name space of the connector").nullish(),
});

const K8sActiveDirectory = z.looseObject({
  "connector": K8sActiveDirectoryConnector.nullish(),
  "accountName": z.string().describe("Account name for AAD").nullish(),
  "keytabSecret": z.string().meta({ sensitive: true }).describe(
    "Keytab secret used to authenticate with Active Directory.",
  ).nullish(),
  "encryptionTypes": z.array(z.string()).describe(
    "An array of encryption types",
  ).nullish(),
});

const K8stransparentDataEncryption = z.looseObject({
  "mode": z.string().describe(
    "Transparent data encryption mode. Can be Service Managed, Customer managed or disabled",
  ).nullish(),
  "protectorSecret": z.string().meta({ sensitive: true }).describe(
    "Protector secret for customer managed Transparent data encryption mode",
  ).nullish(),
});

const K8sSecurity = z.looseObject({
  "adminLoginSecret": z.string().meta({ sensitive: true }).describe(
    "Admin login secret key",
  ).nullish(),
  "serviceCertificateSecret": z.string().meta({ sensitive: true }).describe(
    "Service certificate secret used",
  ).nullish(),
  "activeDirectory": K8sActiveDirectory.describe(
    "The kubernetes active directory information.",
  ).nullish(),
  "transparentDataEncryption": K8stransparentDataEncryption.describe(
    "Transparent data encryption information.",
  ).nullish(),
});

const K8sNetworkSettings = z.looseObject({
  "forceencryption": z.number().int().describe(
    "If 1, then SQL Server forces all connections to be encrypted. By default, this option is 0",
  ).nullish(),
  "tlsciphers": z.string().describe(
    "Specifies which ciphers are allowed by SQL Server for TLS",
  ).nullish(),
  "tlsprotocols": z.string().describe(
    "A comma-separated list of which TLS protocols are allowed by SQL Server",
  ).nullish(),
});

const K8sSettings = z.looseObject({
  "network": K8sNetworkSettings.describe(
    "The kubernetes network settings information.",
  ).nullish(),
});

const SqlManagedInstanceK8sSpec = z.looseObject({
  "scheduling": K8sScheduling.describe("The kubernetes scheduling information.")
    .nullish(),
  "replicas": z.number().int().describe(
    "This option specifies the number of SQL Managed Instance replicas that will be deployed in your Kubernetes cluster for high availability purposes. If sku.tier is BusinessCritical, allowed values are '2' or '3' with default of '3'. If sku.tier is GeneralPurpose, replicas must be '1'.",
  ).nullish(),
  "security": K8sSecurity.describe("The kubernetes security information.")
    .nullish(),
  "settings": K8sSettings.describe("The kubernetes settings information.")
    .nullish(),
});

const SqlManagedInstanceK8sRaw = z.looseObject({
  "spec": SqlManagedInstanceK8sSpec.describe("The kubernetes spec information.")
    .nullish(),
});

const BasicLoginInformation = z.looseObject({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const KeytabInformation = z.looseObject({
  "keytab": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded keytab.",
  ).nullish(),
});

const ActiveDirectoryInformation = z.looseObject({
  "keytabInformation": KeytabInformation.describe(
    "Keytab information that is used for the Sql Managed Instance when Active Directory authentication is used.",
  ).nullish(),
});

const SqlManagedInstanceProperties = z.looseObject({
  "dataControllerId": z.string().describe("null").nullish(),
  "admin": z.string().describe("The instance admin user").nullish(),
  "startTime": z.string().describe("The instance start time").nullish(),
  "endTime": z.string().describe("The instance end time").nullish(),
  "k8sRaw": SqlManagedInstanceK8sRaw.describe("The raw kubernetes information")
    .nullish(),
  "basicLoginInformation": BasicLoginInformation.describe(
    "Username and password for basic authentication.",
  ).nullish(),
  "lastUploadedDate": z.string().describe(
    "Last uploaded date from Kubernetes cluster. Defaults to current date time",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Arc-enabled SQL Managed Instance resource.",
  ).nullish(),
  "activeDirectoryInformation": ActiveDirectoryInformation.describe(
    "Active Directory information related to this SQL Managed Instance.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to apply for this managed instance.",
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

const SqlManagedInstanceSku = z.looseObject({
  "name": z.literal("vCore").describe("The name of the SKU.").nullish(),
  "tier": z.string().describe("The pricing tier for the instance.").nullish(),
  "dev": z.boolean().describe(
    "Whether dev/test is enabled. When the dev field is set to true, the resource is used for dev/test purpose.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe("The SKU family").nullish(),
  "capacity": z.number().int().describe("The SKU capacity").nullish(),
});

const SqlManagedInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of SQL Managed Instance").nullish(),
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
  "properties": SqlManagedInstanceProperties.describe("null").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "sku": SqlManagedInstanceSku.describe("Resource sku.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlManagedInstancePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "sku": SqlManagedInstanceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the sql-managed-instance (path parameter sqlManagedInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlManagedInstancePropertiesInput.describe("null").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "sku": SqlManagedInstanceSkuInput.describe("Resource sku.").nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/sqlManagedInstances. Registered at `@swamp/azure/azurearcdata/sql-managed-instance`. */
export const model = {
  type: "@swamp/azure/azurearcdata/sql-managed-instance",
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
        "Microsoft.AzureArcData/sqlManagedInstances as last read from Azure",
      schema: SqlManagedInstance,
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
      description:
        "A sql-managed-instance found by list, named from its ARM ID",
      schema: SqlManagedInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-managed-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves a SQL Managed Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-managed-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a SQL Managed Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a SQL Managed Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-managed-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
