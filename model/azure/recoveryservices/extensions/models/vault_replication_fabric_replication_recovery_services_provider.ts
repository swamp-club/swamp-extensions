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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-fabric-replication-recovery-services-provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationRecoveryServicesProviders.
 *
 * Provider details.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "list:listByReplicationFabrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "refreshProvider": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}/refreshProvider",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "recoveryServicesProvidersDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}/remove",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/replicationFabrics/replicationRecoveryServicesProviders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationRecoveryServicesProviders/{providerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "fabricName": "fabricName",
      "providerName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
    "fieldVersions": [
      [
        "properties",
        "2018-01-10",
        null,
      ],
      [
        "properties.machineName",
        "2018-01-10",
        null,
      ],
      [
        "properties.machineId",
        "2018-07-10",
        null,
      ],
      [
        "properties.biosId",
        "2021-02-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput",
        "2018-01-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput.tenantId",
        "2018-01-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput.applicationId",
        "2018-01-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput.objectId",
        "2018-01-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput.audience",
        "2018-01-10",
        null,
      ],
      [
        "properties.authenticationIdentityInput.aadAuthority",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput.tenantId",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput.applicationId",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput.objectId",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput.audience",
        "2018-01-10",
        null,
      ],
      [
        "properties.resourceAccessIdentityInput.aadAuthority",
        "2018-01-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput",
        "2018-07-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput.tenantId",
        "2018-07-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput.applicationId",
        "2018-07-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput.objectId",
        "2018-07-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput.audience",
        "2018-07-10",
        null,
      ],
      [
        "properties.dataPlaneAuthenticationIdentityInput.aadAuthority",
        "2018-07-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityProviderInputInput = z.object({
  "tenantId": z.string().describe(
    "The tenant Id for the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ),
  "applicationId": z.string().describe(
    "The application/client Id for the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ),
  "objectId": z.string().describe(
    "The object Id of the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ),
  "audience": z.string().describe(
    "The intended Audience of the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ),
  "aadAuthority": z.string().describe(
    "The base authority for Azure Active Directory authentication.",
  ),
});

const AddRecoveryServicesProviderInputPropertiesInput = z.object({
  "machineName": z.string().describe(
    "The name of the machine where the provider is getting added.",
  ),
  "machineId": z.string().describe(
    "The Id of the machine where the provider is getting added.",
  ).nullish(),
  "biosId": z.string().describe("The Bios Id of the machine.").nullish(),
  "authenticationIdentityInput": IdentityProviderInputInput.describe(
    "The identity provider input for DRA authentication.",
  ),
  "resourceAccessIdentityInput": IdentityProviderInputInput.describe(
    "The identity provider input for resource access.",
  ),
  "dataPlaneAuthenticationIdentityInput": IdentityProviderInputInput.describe(
    "The identity provider input for data plane authentication.",
  ).nullish(),
});

const IdentityProviderInputCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "audience": z.string().nullish(),
  "aadAuthority": z.string().nullish(),
});

const AddRecoveryServicesProviderInputPropertiesCreate: z.ZodType = z.object({
  "machineName": z.string().nullish(),
  "machineId": z.string().nullish(),
  "biosId": z.string().nullish(),
  "authenticationIdentityInput": IdentityProviderInputCreate.nullish(),
  "resourceAccessIdentityInput": IdentityProviderInputCreate.nullish(),
  "dataPlaneAuthenticationIdentityInput": IdentityProviderInputCreate.nullish(),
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

const InnerHealthError = z.looseObject({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const HealthError = z.looseObject({
  "innerHealthErrors": z.array(InnerHealthError).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const IdentityProviderDetails = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant Id for the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ).nullish(),
  "applicationId": z.string().describe(
    "The application/client Id for the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object Id of the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ).nullish(),
  "audience": z.string().describe(
    "The intended Audience of the service principal with which the on-premise management/data plane components would communicate with our Azure services.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "The base authority for Azure Active Directory authentication.",
  ).nullish(),
});

const VersionDetails = z.looseObject({
  "version": z.string().describe("The agent version.").nullish(),
  "expiryDate": z.string().describe("Version expiry date.").nullish(),
  "status": z.string().describe(
    "A value indicating whether security update required.",
  ).nullish(),
});

const RecoveryServicesProviderProperties = z.looseObject({
  "fabricType": z.string().describe("Type of the site.").nullish(),
  "friendlyName": z.string().describe("Friendly name of the DRA.").nullish(),
  "providerVersion": z.string().describe("The provider version.").nullish(),
  "serverVersion": z.string().describe("The fabric provider.").nullish(),
  "providerVersionState": z.string().describe("DRA version status.").nullish(),
  "providerVersionExpiryDate": z.string().describe(
    "Expiry date of the version.",
  ).nullish(),
  "fabricFriendlyName": z.string().describe("The fabric friendly name.")
    .nullish(),
  "lastHeartBeat": z.string().describe(
    "Time when last heartbeat was sent by the DRA.",
  ).nullish(),
  "connectionStatus": z.string().describe(
    "A value indicating whether DRA is responsive.",
  ).nullish(),
  "protectedItemCount": z.number().int().describe(
    "Number of protected VMs currently managed by the DRA.",
  ).nullish(),
  "allowedScenarios": z.array(z.string()).describe(
    "The scenarios allowed on this provider.",
  ).nullish(),
  "healthErrorDetails": z.array(HealthError).describe(
    "The recovery services provider health error details.",
  ).nullish(),
  "draIdentifier": z.string().describe("The DRA Id.").nullish(),
  "machineId": z.string().describe("The machine Id.").nullish(),
  "machineName": z.string().describe("The machine name.").nullish(),
  "biosId": z.string().describe("The Bios Id.").nullish(),
  "authenticationIdentityDetails": IdentityProviderDetails.describe(
    "The authentication identity details.",
  ).nullish(),
  "resourceAccessIdentityDetails": IdentityProviderDetails.describe(
    "The resource access identity details.",
  ).nullish(),
  "dataPlaneAuthenticationIdentityDetails": IdentityProviderDetails.describe(
    "The data plane authentication identity details.",
  ).nullish(),
  "providerVersionDetails": VersionDetails.describe(
    "The provider version details.",
  ).nullish(),
});

const RecoveryServicesProvider = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Recovery services provider name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryServicesProviderProperties.describe(
    "Provider properties.",
  ).nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AddRecoveryServicesProviderInputPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "name": z.string().describe(
    "Name of the vault-replication-fabric-replication-recovery-services-provider (path parameter providerName).",
  ).optional(),
  "properties": AddRecoveryServicesProviderInputPropertiesInput.describe(
    "The properties of an add provider request.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationRecoveryServicesProviders. Registered at `@swamp/azure/recoveryservices/vault-replication-fabric-replication-recovery-services-provider`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-replication-fabric-replication-recovery-services-provider",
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
        "Microsoft.RecoveryServices/vaults/replicationFabrics/replicationRecoveryServicesProviders as last read from Azure",
      schema: RecoveryServicesProvider,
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
        "A vault-replication-fabric-replication-recovery-services-provider found by list, named from its ARM ID",
      schema: RecoveryServicesProvider,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-fabric-replication-recovery-services-provider, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of registered recovery services provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-fabric-replication-recovery-services-provider is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "The operation to purge(force delete) a recovery services provider from the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-fabric-replication-recovery-services-provider resources; each is stored as an item named from its ARM ID. Operations: listByReplicationFabrics.",
      arguments: z.object({
        listOperation: z.enum(["listByReplicationFabrics"]).default(
          "listByReplicationFabrics",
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
    "refreshProvider": {
      description:
        "The operation to refresh the information from the recovery services provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshProvider"],
          "refreshProvider",
          args,
          true,
        ),
    },
    "recoveryServicesProvidersDelete": {
      description:
        "The operation to removes/delete(unregister) a recovery services provider from the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryServicesProvidersDelete"],
          "recoveryServicesProvidersDelete",
          args,
          true,
        ),
    },
  },
};
