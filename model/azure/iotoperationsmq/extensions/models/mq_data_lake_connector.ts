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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-data-lake-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/dataLakeConnector.
 *
 * MQ dataLakeConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByMqResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/dataLakeConnector",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "dataLakeConnectorName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContainerImageInput = z.object({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name."),
  "tag": z.string().describe("The Docker  image tag."),
});

const LocalBrokerKubernetesAuthenticationInput = z.object({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethodsInput = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationInput.describe(
    "Kubernetes local broker authentication method.",
  ),
});

const LocalBrokerConnectionTlsInput = z.object({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpecInput = z.object({
  "authentication": LocalBrokerAuthenticationMethodsInput.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTlsInput.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerationsInput = z.object({
  "effect": z.string().describe("Toleration effect."),
  "key": z.string().describe("Toleration key."),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ),
  "value": z.string().describe("Toleration Value."),
});

const ManagedIdentityAuthenticationInput = z.object({
  "audience": z.string().describe("Token audience."),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const DataLakeServiceStorageAuthenticationInput = z.object({
  "accessTokenSecretName": z.string().describe("Access token secret name.")
    .nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationInput.describe(
    "Configuration for managed identity authentication.",
  ).nullish(),
});

const DataLakeServiceStorageInput = z.object({
  "endpoint": z.string().describe("DataLake service storage endpoint to use."),
  "authentication": DataLakeServiceStorageAuthenticationInput.describe(
    "DataLake service storage authentication details. NOTE - Enum only one method is supported.",
  ),
});

const DataLakeLocalStorageInput = z.object({
  "volumeName": z.string().describe("Volume name to write to."),
});

const DataLakeFabricStorageAuthenticationInput = z.object({
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationInput.describe(
    "Configuration for managed identity authentication.",
  ),
});

const FabricGuidsInput = z.object({
  "lakehouseGuid": z.string().describe("Fabric one lake house guid."),
  "workspaceGuid": z.string().describe("Fabric one lake workspace guid."),
});

const FabricNamesInput = z.object({
  "lakehouseName": z.string().describe("Fabric one lake house name."),
  "workspaceName": z.string().describe("Fabric one lake workspace name."),
});

const DataLakeFabricStorageInput = z.object({
  "authentication": DataLakeFabricStorageAuthenticationInput.describe(
    "DataLake fabric storage authentication details.",
  ),
  "endpoint": z.string().describe("DataLake fabric storage endpoint to use."),
  "fabricPath": z.string().describe(
    "Fabric path type to use. Known values: files, tables.",
  ),
  "guids": FabricGuidsInput.describe("Fabric one lake Guids.").nullish(),
  "names": FabricNamesInput.describe("Fabric one lake Names.").nullish(),
});

const DataLakeTargetStorageInput = z.object({
  "datalakeStorage": DataLakeServiceStorageInput.describe(
    "DataLake service storage details.",
  ).nullish(),
  "localStorage": DataLakeLocalStorageInput.describe("Local storage details.")
    .nullish(),
  "fabricOneLake": DataLakeFabricStorageInput.describe(
    "Fabric one lake storage details.",
  ).nullish(),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ContainerImageCreate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const LocalBrokerKubernetesAuthenticationCreate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsCreate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationCreate.nullish(),
});

const LocalBrokerConnectionTlsCreate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecCreate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsCreate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsCreate.nullish(),
});

const NodeTolerationsCreate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const ManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const DataLakeServiceStorageAuthenticationCreate: z.ZodType = z.object({
  "accessTokenSecretName": z.string().nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationCreate
    .nullish(),
});

const DataLakeServiceStorageCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "authentication": DataLakeServiceStorageAuthenticationCreate.nullish(),
});

const DataLakeLocalStorageCreate: z.ZodType = z.object({
  "volumeName": z.string().nullish(),
});

const DataLakeFabricStorageAuthenticationCreate: z.ZodType = z.object({
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationCreate
    .nullish(),
});

const FabricGuidsCreate: z.ZodType = z.object({
  "lakehouseGuid": z.string().nullish(),
  "workspaceGuid": z.string().nullish(),
});

const FabricNamesCreate: z.ZodType = z.object({
  "lakehouseName": z.string().nullish(),
  "workspaceName": z.string().nullish(),
});

const DataLakeFabricStorageCreate: z.ZodType = z.object({
  "authentication": DataLakeFabricStorageAuthenticationCreate.nullish(),
  "endpoint": z.string().nullish(),
  "fabricPath": z.string().nullish(),
  "guids": FabricGuidsCreate.nullish(),
  "names": FabricNamesCreate.nullish(),
});

const DataLakeTargetStorageCreate: z.ZodType = z.object({
  "datalakeStorage": DataLakeServiceStorageCreate.nullish(),
  "localStorage": DataLakeLocalStorageCreate.nullish(),
  "fabricOneLake": DataLakeFabricStorageCreate.nullish(),
});

const DataLakeConnectorPropertiesCreate: z.ZodType = z.object({
  "databaseFormat": z.string().nullish(),
  "image": ContainerImageCreate.nullish(),
  "instances": z.number().int().nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecCreate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsCreate.nullish(),
  "protocol": z.string().nullish(),
  "target": DataLakeTargetStorageCreate.nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ContainerImageUpdate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const LocalBrokerKubernetesAuthenticationUpdate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsUpdate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationUpdate.nullish(),
});

const LocalBrokerConnectionTlsUpdate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecUpdate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsUpdate.nullish(),
});

const NodeTolerationsUpdate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const ManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const DataLakeServiceStorageAuthenticationUpdate: z.ZodType = z.object({
  "accessTokenSecretName": z.string().nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationUpdate
    .nullish(),
});

const DataLakeServiceStorageUpdate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "authentication": DataLakeServiceStorageAuthenticationUpdate.nullish(),
});

const DataLakeLocalStorageUpdate: z.ZodType = z.object({
  "volumeName": z.string().nullish(),
});

const DataLakeFabricStorageAuthenticationUpdate: z.ZodType = z.object({
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationUpdate
    .nullish(),
});

const FabricGuidsUpdate: z.ZodType = z.object({
  "lakehouseGuid": z.string().nullish(),
  "workspaceGuid": z.string().nullish(),
});

const FabricNamesUpdate: z.ZodType = z.object({
  "lakehouseName": z.string().nullish(),
  "workspaceName": z.string().nullish(),
});

const DataLakeFabricStorageUpdate: z.ZodType = z.object({
  "authentication": DataLakeFabricStorageAuthenticationUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "fabricPath": z.string().nullish(),
  "guids": FabricGuidsUpdate.nullish(),
  "names": FabricNamesUpdate.nullish(),
});

const DataLakeTargetStorageUpdate: z.ZodType = z.object({
  "datalakeStorage": DataLakeServiceStorageUpdate.nullish(),
  "localStorage": DataLakeLocalStorageUpdate.nullish(),
  "fabricOneLake": DataLakeFabricStorageUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "databaseFormat": z.string().nullish(),
  "image": ContainerImageUpdate.nullish(),
  "instances": z.number().int().nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecUpdate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsUpdate.nullish(),
  "protocol": z.string().nullish(),
  "target": DataLakeTargetStorageUpdate.nullish(),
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

const ContainerImage = z.looseObject({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name.").nullish(),
  "tag": z.string().describe("The Docker  image tag.").nullish(),
});

const LocalBrokerKubernetesAuthentication = z.looseObject({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethods = z.looseObject({
  "kubernetes": LocalBrokerKubernetesAuthentication.describe(
    "Kubernetes local broker authentication method.",
  ).nullish(),
});

const LocalBrokerConnectionTls = z.looseObject({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpec = z.looseObject({
  "authentication": LocalBrokerAuthenticationMethods.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTls.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerations = z.looseObject({
  "effect": z.string().describe("Toleration effect.").nullish(),
  "key": z.string().describe("Toleration key.").nullish(),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ).nullish(),
  "value": z.string().describe("Toleration Value.").nullish(),
});

const ManagedIdentityAuthentication = z.looseObject({
  "audience": z.string().describe("Token audience.").nullish(),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const DataLakeServiceStorageAuthentication = z.looseObject({
  "accessTokenSecretName": z.string().describe("Access token secret name.")
    .nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthentication.describe(
    "Configuration for managed identity authentication.",
  ).nullish(),
});

const DataLakeServiceStorage = z.looseObject({
  "endpoint": z.string().describe("DataLake service storage endpoint to use.")
    .nullish(),
  "authentication": DataLakeServiceStorageAuthentication.describe(
    "DataLake service storage authentication details. NOTE - Enum only one method is supported.",
  ).nullish(),
});

const DataLakeLocalStorage = z.looseObject({
  "volumeName": z.string().describe("Volume name to write to.").nullish(),
});

const DataLakeFabricStorageAuthentication = z.looseObject({
  "systemAssignedManagedIdentity": ManagedIdentityAuthentication.describe(
    "Configuration for managed identity authentication.",
  ).nullish(),
});

const FabricGuids = z.looseObject({
  "lakehouseGuid": z.string().describe("Fabric one lake house guid.").nullish(),
  "workspaceGuid": z.string().describe("Fabric one lake workspace guid.")
    .nullish(),
});

const FabricNames = z.looseObject({
  "lakehouseName": z.string().describe("Fabric one lake house name.").nullish(),
  "workspaceName": z.string().describe("Fabric one lake workspace name.")
    .nullish(),
});

const DataLakeFabricStorage = z.looseObject({
  "authentication": DataLakeFabricStorageAuthentication.describe(
    "DataLake fabric storage authentication details.",
  ).nullish(),
  "endpoint": z.string().describe("DataLake fabric storage endpoint to use.")
    .nullish(),
  "fabricPath": z.string().describe("Fabric path type to use.").nullish(),
  "guids": FabricGuids.describe("Fabric one lake Guids.").nullish(),
  "names": FabricNames.describe("Fabric one lake Names.").nullish(),
});

const DataLakeTargetStorage = z.looseObject({
  "datalakeStorage": DataLakeServiceStorage.describe(
    "DataLake service storage details.",
  ).nullish(),
  "localStorage": DataLakeLocalStorage.describe("Local storage details.")
    .nullish(),
  "fabricOneLake": DataLakeFabricStorage.describe(
    "Fabric one lake storage details.",
  ).nullish(),
});

const DataLakeConnectorProperties = z.looseObject({
  "databaseFormat": z.string().describe("DataLake database format to use.")
    .nullish(),
  "image": ContainerImage.describe(
    "The details of DataLakeConnector Docker Image.",
  ).nullish(),
  "instances": z.number().int().describe(
    "The number of DataLakeConnector pods to spin up.",
  ).nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpec.describe(
    "The details for connecting with Local Broker.",
  ).nullish(),
  "logLevel": z.string().describe(
    "The log level of the DataLake Connector instances.",
  ).nullish(),
  "nodeTolerations": NodeTolerations.describe(
    "The Node Tolerations for the DataLake Connector pods.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for connecting with Brokers.",
  ).nullish(),
  "target": DataLakeTargetStorage.describe(
    "The protocol to use for connecting with Brokers. NOTE - Enum only storage is supported at at time.",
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

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DataLakeConnectorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ dataLakeConnector resource")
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
  "properties": DataLakeConnectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataLakeConnectorPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "name": z.string().describe(
    "Name of the mq-data-lake-connector (path parameter dataLakeConnectorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "databaseFormat": z.string().describe(
      "DataLake database format to use. Known values: delta, parquet.",
    ).nullish(),
    "image": ContainerImageInput.describe(
      "The details of DataLakeConnector Docker Image.",
    ).nullish(),
    "instances": z.number().int().describe(
      "The number of DataLakeConnector pods to spin up.",
    ).nullish(),
    "localBrokerConnection": LocalBrokerConnectionSpecInput.describe(
      "The details for connecting with Local Broker.",
    ).nullish(),
    "logLevel": z.string().describe(
      "The log level of the DataLake Connector instances.",
    ).nullish(),
    "nodeTolerations": NodeTolerationsInput.describe(
      "The Node Tolerations for the DataLake Connector pods.",
    ).nullish(),
    "protocol": z.string().describe(
      "The protocol to use for connecting with Brokers. Known values: v3, v5.",
    ).nullish(),
    "target": DataLakeTargetStorageInput.describe(
      "The protocol to use for connecting with Brokers. NOTE - Enum only storage is supported at at time.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/dataLakeConnector. Registered at `@swamp/azure/iotoperationsmq/mq-data-lake-connector`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-data-lake-connector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/dataLakeConnector as last read from Azure",
      schema: DataLakeConnectorResource,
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
        "A mq-data-lake-connector found by list, named from its ARM ID",
      schema: DataLakeConnectorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-data-lake-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataLakeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-data-lake-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DataLakeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DataLakeConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-data-lake-connector resources; each is stored as an item named from its ARM ID. Operations: listByMqResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMqResource"]).default("listByMqResource")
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
