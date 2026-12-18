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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-connected-registry
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/connectedRegistries.
 *
 * An object that represents a connected registry for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "deactivate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}/deactivate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
  },
  "resync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}/resync",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/connectedRegistries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/connectedRegistries/{connectedRegistryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "connectedRegistryName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "properties",
        "2025-04-01",
        null,
      ],
      [
        "properties.mode",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.id",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties.tokenId",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties.schedule",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties.syncWindow",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties.messageTtl",
        "2025-04-01",
        null,
      ],
      [
        "properties.parent.syncProperties.authType",
        "2026-11-01",
        null,
      ],
      [
        "properties.clientTokenIds",
        "2025-04-01",
        null,
      ],
      [
        "properties.loginServer",
        "2025-04-01",
        null,
      ],
      [
        "properties.logging",
        "2025-04-01",
        null,
      ],
      [
        "properties.logging.logLevel",
        "2025-04-01",
        null,
      ],
      [
        "properties.logging.auditLogStatus",
        "2025-04-01",
        null,
      ],
      [
        "properties.notificationsList",
        "2025-04-01",
        null,
      ],
      [
        "properties.garbageCollection",
        "2025-04-01",
        null,
      ],
      [
        "properties.garbageCollection.enabled",
        "2025-04-01",
        null,
      ],
      [
        "properties.garbageCollection.schedule",
        "2025-04-01",
        null,
      ],
      [
        "properties.registrySyncResult",
        "2026-11-01",
        null,
      ],
      [
        "properties.registrySyncResult.lastSyncStartTime",
        "2025-11-01",
        null,
      ],
      [
        "properties.registrySyncResult.lastSyncEndTime",
        "2025-11-01",
        null,
      ],
      [
        "properties.registrySyncResult.lastSuccessfulSyncEndTime",
        "2025-11-01",
        null,
      ],
      [
        "identity",
        "2026-11-01",
        null,
      ],
      [
        "identity.type",
        "2025-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SyncPropertiesInput = z.object({
  "tokenId": z.string().describe(
    "The resource ID of the ACR token used to authenticate the connected registry to its parent during sync.",
  ).nullish(),
  "schedule": z.string().describe(
    "The cron expression indicating the schedule that the connected registry will sync with its parent.",
  ).nullish(),
  "syncWindow": z.string().describe(
    "The time window during which sync is enabled for each schedule occurrence. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ).nullish(),
  "messageTtl": z.string().describe(
    "The period of time for which a message is available to sync before it is expired. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ),
  "authType": z.string().describe(
    "The authentication type used for the connected registry to sync with its parent. Known values: SyncToken, ManagedIdentity.",
  ).nullish(),
});

const ParentPropertiesInput = z.object({
  "id": z.string().describe(
    "The resource ID of the parent to which the connected registry will be associated.",
  ).nullish(),
  "syncProperties": SyncPropertiesInput.describe(
    "The sync properties of the connected registry with its parent.",
  ),
});

const LoginServerPropertiesInput = z.object({});

const LoggingPropertiesInput = z.object({
  "logLevel": z.string().describe(
    "The verbosity of logs persisted on the connected registry. Known values: Debug, Information, Warning, Error, None.",
  ).nullish(),
  "auditLogStatus": z.string().describe(
    "Indicates whether audit logs are enabled on the connected registry. Known values: Enabled, Disabled.",
  ).nullish(),
});

const GarbageCollectionPropertiesInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether garbage collection is enabled for the connected registry.",
  ).nullish(),
  "schedule": z.string().describe(
    "The cron expression indicating the schedule that the connected registry will run garbage collection.",
  ).nullish(),
});

const RegistrySyncResultInput = z.object({
  "lastSyncStartTime": z.string().describe(
    "The time that the connected registry's most recent sync started.",
  ).nullish(),
  "lastSyncEndTime": z.string().describe(
    "The time that the connected registry's most recent sync ended.",
  ).nullish(),
  "lastSuccessfulSyncEndTime": z.string().describe(
    "The time that the connected registry's most recent successful sync ended.",
  ).nullish(),
});

const ConnectedRegistryPropertiesInput = z.object({
  "mode": z.string().describe(
    "The mode of the connected registry resource that indicates the permissions of the registry. Known values: ReadWrite, ReadOnly, Registry, Mirror.",
  ),
  "parent": ParentPropertiesInput.describe(
    "The parent of the connected registry.",
  ),
  "clientTokenIds": z.array(z.string()).describe(
    "The list of the ACR token resource IDs used to authenticate clients to the connected registry.",
  ).nullish(),
  "loginServer": LoginServerPropertiesInput.describe(
    "The login server properties of the connected registry.",
  ).nullish(),
  "logging": LoggingPropertiesInput.describe(
    "The logging properties of the connected registry.",
  ).nullish(),
  "notificationsList": z.array(z.string()).describe(
    "The list of notifications subscription information for the connected registry.",
  ).nullish(),
  "garbageCollection": GarbageCollectionPropertiesInput.describe(
    "The garbage collection properties of the connected registry.",
  ).nullish(),
  "registrySyncResult": RegistrySyncResultInput.describe(
    "The result of the connected registry's most recent sync with its parent.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SyncUpdatePropertiesInput = z.object({
  "schedule": z.string().describe(
    "The cron expression indicating the schedule that the connected registry will sync with its parent.",
  ).nullish(),
  "syncWindow": z.string().describe(
    "The time window during which sync is enabled for each schedule occurrence. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ).nullish(),
  "messageTtl": z.string().describe(
    "The period of time for which a message is available to sync before it is expired. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ).nullish(),
  "authType": z.string().describe(
    "The authentication type used for the connected registry to sync with its parent. Known values: SyncToken, ManagedIdentity.",
  ).nullish(),
});

const SyncPropertiesCreate: z.ZodType = z.object({
  "tokenId": z.string().nullish(),
  "schedule": z.string().nullish(),
  "syncWindow": z.string().nullish(),
  "messageTtl": z.string().nullish(),
  "authType": z.string().nullish(),
});

const ParentPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "syncProperties": SyncPropertiesCreate.nullish(),
});

const LoginServerPropertiesCreate: z.ZodType = z.object({});

const LoggingPropertiesCreate: z.ZodType = z.object({
  "logLevel": z.string().nullish(),
  "auditLogStatus": z.string().nullish(),
});

const GarbageCollectionPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "schedule": z.string().nullish(),
});

const RegistrySyncResultCreate: z.ZodType = z.object({
  "lastSyncStartTime": z.string().nullish(),
  "lastSyncEndTime": z.string().nullish(),
  "lastSuccessfulSyncEndTime": z.string().nullish(),
});

const ConnectedRegistryPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "parent": ParentPropertiesCreate.nullish(),
  "clientTokenIds": z.array(z.string()).nullish(),
  "loginServer": LoginServerPropertiesCreate.nullish(),
  "logging": LoggingPropertiesCreate.nullish(),
  "notificationsList": z.array(z.string()).nullish(),
  "garbageCollection": GarbageCollectionPropertiesCreate.nullish(),
  "registrySyncResult": RegistrySyncResultCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SyncUpdatePropertiesUpdate: z.ZodType = z.object({
  "schedule": z.string().nullish(),
  "syncWindow": z.string().nullish(),
  "messageTtl": z.string().nullish(),
  "authType": z.string().nullish(),
});

const LoggingPropertiesUpdate: z.ZodType = z.object({
  "logLevel": z.string().nullish(),
  "auditLogStatus": z.string().nullish(),
});

const GarbageCollectionPropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "schedule": z.string().nullish(),
});

const ConnectedRegistryUpdatePropertiesUpdate: z.ZodType = z.object({
  "syncProperties": SyncUpdatePropertiesUpdate.nullish(),
  "logging": LoggingPropertiesUpdate.nullish(),
  "clientTokenIds": z.array(z.string()).nullish(),
  "notificationsList": z.array(z.string()).nullish(),
  "garbageCollection": GarbageCollectionPropertiesUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const ActivationProperties = z.looseObject({
  "status": z.string().describe(
    "The activation status of the connected registry.",
  ).nullish(),
});

const SyncProperties = z.looseObject({
  "tokenId": z.string().describe(
    "The resource ID of the ACR token used to authenticate the connected registry to its parent during sync.",
  ).nullish(),
  "schedule": z.string().describe(
    "The cron expression indicating the schedule that the connected registry will sync with its parent.",
  ).nullish(),
  "syncWindow": z.string().describe(
    "The time window during which sync is enabled for each schedule occurrence. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ).nullish(),
  "messageTtl": z.string().describe(
    "The period of time for which a message is available to sync before it is expired. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.",
  ).nullish(),
  "lastSyncTime": z.string().describe(
    "The last time a sync occurred between the connected registry and its parent.",
  ).nullish(),
  "gatewayEndpoint": z.string().describe(
    "The gateway endpoint used by the connected registry to communicate with its parent.",
  ).nullish(),
  "authType": z.string().describe(
    "The authentication type used for the connected registry to sync with its parent.",
  ).nullish(),
});

const ParentProperties = z.looseObject({
  "id": z.string().describe(
    "The resource ID of the parent to which the connected registry will be associated.",
  ).nullish(),
  "syncProperties": SyncProperties.describe(
    "The sync properties of the connected registry with its parent.",
  ).nullish(),
});

const TlsCertificateProperties = z.looseObject({
  "type": z.string().describe("The type of certificate location.").nullish(),
  "location": z.string().describe("Indicates the location of the certificates.")
    .nullish(),
});

const TlsProperties = z.looseObject({
  "status": z.string().describe(
    "Indicates whether HTTPS is enabled for the login server.",
  ).nullish(),
  "certificate": TlsCertificateProperties.describe(
    "The certificate used to configure HTTPS for the login server.",
  ).nullish(),
});

const LoginServerProperties = z.looseObject({
  "host": z.string().describe(
    "The host of the connected registry. Can be FQDN or IP.",
  ).nullish(),
  "tls": TlsProperties.describe(
    "The TLS properties of the connected registry login server.",
  ).nullish(),
});

const LoggingProperties = z.looseObject({
  "logLevel": z.string().describe(
    "The verbosity of logs persisted on the connected registry.",
  ).nullish(),
  "auditLogStatus": z.string().describe(
    "Indicates whether audit logs are enabled on the connected registry.",
  ).nullish(),
});

const StatusDetailProperties = z.looseObject({
  "type": z.string().describe(
    "The component of the connected registry corresponding to the status.",
  ).nullish(),
  "code": z.string().describe("The HTTP status code.").nullish(),
  "description": z.string().describe("The description of the status.")
    .nullish(),
  "timestamp": z.string().describe("The timestamp of the status.").nullish(),
  "correlationId": z.string().describe("The correlation ID of the status.")
    .nullish(),
  "totalGib": z.number().describe(
    "The total disk space in gibibytes (Gib, base-2).",
  ).nullish(),
  "availableGib": z.number().describe(
    "The available disk space in gibibytes (Gib, base-2).",
  ).nullish(),
});

const GarbageCollectionProperties = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether garbage collection is enabled for the connected registry.",
  ).nullish(),
  "schedule": z.string().describe(
    "The cron expression indicating the schedule that the connected registry will run garbage collection.",
  ).nullish(),
});

const RegistrySyncResult = z.looseObject({
  "syncTrigger": z.string().describe(
    "The action that triggered the most recent registry sync.",
  ).nullish(),
  "syncState": z.string().describe(
    "The status of the connected registry's most recent sync.",
  ).nullish(),
  "lastSyncStartTime": z.string().describe(
    "The time that the connected registry's most recent sync started.",
  ).nullish(),
  "lastSyncEndTime": z.string().describe(
    "The time that the connected registry's most recent sync ended.",
  ).nullish(),
  "lastSuccessfulSyncEndTime": z.string().describe(
    "The time that the connected registry's most recent successful sync ended.",
  ).nullish(),
});

const ConnectedRegistryProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode of the connected registry resource that indicates the permissions of the registry.",
  ).nullish(),
  "version": z.string().describe(
    "The current version of ACR runtime on the connected registry.",
  ).nullish(),
  "connectionState": z.string().describe(
    "The current connection state of the connected registry.",
  ).nullish(),
  "lastActivityTime": z.string().describe(
    "The last activity time of the connected registry.",
  ).nullish(),
  "activation": ActivationProperties.describe(
    "The activation properties of the connected registry.",
  ).nullish(),
  "parent": ParentProperties.describe("The parent of the connected registry.")
    .nullish(),
  "clientTokenIds": z.array(z.string()).describe(
    "The list of the ACR token resource IDs used to authenticate clients to the connected registry.",
  ).nullish(),
  "loginServer": LoginServerProperties.describe(
    "The login server properties of the connected registry.",
  ).nullish(),
  "logging": LoggingProperties.describe(
    "The logging properties of the connected registry.",
  ).nullish(),
  "statusDetails": z.array(StatusDetailProperties).describe(
    "The list of current statuses of the connected registry.",
  ).nullish(),
  "notificationsList": z.array(z.string()).describe(
    "The list of notifications subscription information for the connected registry.",
  ).nullish(),
  "garbageCollection": GarbageCollectionProperties.describe(
    "The garbage collection properties of the connected registry.",
  ).nullish(),
  "registrySyncResult": RegistrySyncResult.describe(
    "The result of the connected registry's most recent sync with its parent.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ConnectedRegistry = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the connected registry.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectedRegistryProperties.describe(
    "The properties of the connected registry.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The user-assigned managed identity used by the on-prem connected registry to authenticate with the cloud registry for sync operations. Requires authType to be ManagedIdentity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectedRegistryPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConnectedRegistryUpdatePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-connected-registry (path parameter connectedRegistryName).",
  ).optional(),
  "properties": z.object({
    "mode": z.string().describe(
      "The mode of the connected registry resource that indicates the permissions of the registry. Known values: ReadWrite, ReadOnly, Registry, Mirror.",
    ).nullish(),
    "parent": ParentPropertiesInput.describe(
      "The parent of the connected registry.",
    ).nullish(),
    "clientTokenIds": z.array(z.string()).describe(
      "The list of the ACR token resource IDs used to authenticate clients to the connected registry.",
    ).nullish(),
    "loginServer": LoginServerPropertiesInput.describe(
      "The login server properties of the connected registry.",
    ).nullish(),
    "logging": LoggingPropertiesInput.describe(
      "The logging properties of the connected registry.",
    ).nullish(),
    "notificationsList": z.array(z.string()).describe(
      "The list of notifications subscription information for the connected registry.",
    ).nullish(),
    "garbageCollection": GarbageCollectionPropertiesInput.describe(
      "The garbage collection properties of the connected registry.",
    ).nullish(),
    "registrySyncResult": RegistrySyncResultInput.describe(
      "The result of the connected registry's most recent sync with its parent.",
    ).nullish(),
    "syncProperties": SyncUpdatePropertiesInput.describe(
      "The sync properties of the connected registry with its parent.",
    ).nullish(),
  }).describe("The properties of the connected registry.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The user-assigned managed identity used by the on-prem connected registry to authenticate with the cloud registry for sync operations. Requires authType to be ManagedIdentity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/connectedRegistries. Registered at `@swamp/azure/containerregistry/registry-connected-registry`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-connected-registry",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ContainerRegistry/registries/connectedRegistries as last read from Azure",
      schema: ConnectedRegistry,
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
        "A registry-connected-registry found by list, named from its ARM ID",
      schema: ConnectedRegistry,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-connected-registry, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the connected registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-connected-registry is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a connected registry with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a connected registry from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-connected-registry resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of connectedRegistries to return. The parameters that can be filtered are parent.id (the resource id of the connectedRegistry parent), mode, and connectionState. The supported operator is eq.",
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
    "deactivate": {
      description: "Deactivates the connected registry instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deactivate"],
          "deactivate",
          args,
          true,
        ),
    },
    "resync": {
      description: "Resync the connected registry instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resync"], "resync", args, true),
    },
  },
};
