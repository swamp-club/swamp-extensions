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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-registry-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/registryEndpoints.
 *
 * RegistryEndpoint resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/registryEndpoints/{registryEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/registryEndpoints/{registryEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/registryEndpoints/{registryEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "list:listByInstanceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/registryEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/registryEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/registryEndpoints/{registryEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "registryEndpointName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.host",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.trustSettings",
        "2024-11-01",
        "2025-10-01",
      ],
      [
        "properties.trustSettings.trustedSigningKeys",
        "2024-11-01",
        null,
      ],
      [
        "properties.trustSettings.trustedSigningKeys.type",
        "2024-11-01",
        null,
      ],
      [
        "properties.codeSigningCas",
        "2025-10-01",
        null,
      ],
      [
        "properties.codeSigningCas[].type",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RegistryEndpointAuthenticationInput = z.looseObject({
  "method": z.union([
    z.string(),
    z.string(),
    z.string(),
    z.literal("ArtifactPullSecret"),
  ]).describe("The authentication method."),
});

const RegistryEndpointTrustedSigningKeyInput = z.looseObject({
  "type": z.string().describe(
    "The trust type for the registry endpoint. Known values: Secret, ConfigMap.",
  ),
});

const RegistryEndpointTrustedSettingsInput = z.object({
  "trustedSigningKeys": RegistryEndpointTrustedSigningKeyInput.describe(
    "The trust properties for the registry endpoint.",
  ),
});

const RegistryEndpointPropertiesInput = z.object({
  "host": z.string().describe("The Container Registry endpoint hostname."),
  "authentication": RegistryEndpointAuthenticationInput.describe(
    "The authentication settings for the Azure Container Registry.",
  ),
  "trustSettings": RegistryEndpointTrustedSettingsInput.describe(
    "Trust settings for the registry endpoint",
  ).nullish(),
  "codeSigningCas": z.array(RegistryEndpointTrustedSigningKeyInput).describe(
    "The signing certificate authorities used by artifacts in the registry endpoint",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const RegistryEndpointSystemAssignedManagedIdentitySettingsCreate: z.ZodType = z
  .object({
    "audience": z.string().nullish(),
  });

const RegistryEndpointSystemAssignedIdentityAuthenticationCreate: z.ZodType = z
  .object({
    "method": z.literal("SystemAssignedManagedIdentity"),
    "systemAssignedManagedIdentitySettings":
      RegistryEndpointSystemAssignedManagedIdentitySettingsCreate.nullish(),
  });

const RegistryEndpointUserAssignedManagedIdentitySettingsCreate: z.ZodType = z
  .object({
    "clientId": z.string().nullish(),
    "scope": z.string().nullish(),
    "tenantId": z.string().nullish(),
  });

const RegistryEndpointUserAssignedIdentityAuthenticationCreate: z.ZodType = z
  .object({
    "method": z.literal("UserAssignedManagedIdentity"),
    "userAssignedManagedIdentitySettings":
      RegistryEndpointUserAssignedManagedIdentitySettingsCreate.nullish(),
  });

const RegistryEndpointAnonymousAuthenticationCreate: z.ZodType = z.object({
  "method": z.literal("Anonymous"),
  "anonymousSettings": z.unknown().nullish(),
});

const RegistryEndpointArtifactPullSecretSettingsCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const RegistryEndpointArtifactPullSecretAuthenticationCreate: z.ZodType = z
  .object({
    "method": z.literal("ArtifactPullSecret"),
    "artifactPullSecretSettings":
      RegistryEndpointArtifactPullSecretSettingsCreate.nullish(),
  });

const RegistryEndpointAuthenticationCreate: z.ZodType = z.union([
  RegistryEndpointSystemAssignedIdentityAuthenticationCreate,
  RegistryEndpointUserAssignedIdentityAuthenticationCreate,
  RegistryEndpointAnonymousAuthenticationCreate,
  RegistryEndpointArtifactPullSecretAuthenticationCreate,
  z.object({
    "method": z.union([
      z.string(),
      z.string(),
      z.string(),
      z.literal("ArtifactPullSecret"),
    ]).nullish(),
  }),
]);

const RegistryEndpointTrustedSigningKeySecretCreate: z.ZodType = z.object({
  "type": z.literal("Secret"),
  "secretRef": z.string().nullish(),
});

const RegistryEndpointTrustedSigningKeyConfigMapCreate: z.ZodType = z.object({
  "type": z.literal("ConfigMap"),
  "configMapRef": z.string().nullish(),
});

const RegistryEndpointTrustedSigningKeyCreate: z.ZodType = z.union([
  RegistryEndpointTrustedSigningKeySecretCreate,
  RegistryEndpointTrustedSigningKeyConfigMapCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const RegistryEndpointTrustedSettingsCreate: z.ZodType = z.object({
  "trustedSigningKeys": RegistryEndpointTrustedSigningKeyCreate.nullish(),
});

const RegistryEndpointPropertiesCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "authentication": RegistryEndpointAuthenticationCreate.nullish(),
  "trustSettings": RegistryEndpointTrustedSettingsCreate.nullish(),
  "codeSigningCas": z.array(RegistryEndpointTrustedSigningKeyCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const RegistryEndpointAuthentication = z.looseObject({
  "method": z.union([
    z.string(),
    z.string(),
    z.string(),
    z.literal("ArtifactPullSecret"),
  ]).describe("The authentication method.").nullish(),
});

const RegistryEndpointTrustedSigningKey = z.looseObject({
  "type": z.string().describe("The trust type for the registry endpoint.")
    .nullish(),
});

const RegistryEndpointTrustedSettings = z.looseObject({
  "trustedSigningKeys": RegistryEndpointTrustedSigningKey.describe(
    "The trust properties for the registry endpoint.",
  ).nullish(),
});

const RegistryEndpointProperties = z.looseObject({
  "host": z.string().describe("The Container Registry endpoint hostname.")
    .nullish(),
  "authentication": RegistryEndpointAuthentication.describe(
    "The authentication settings for the Azure Container Registry.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
  "trustSettings": RegistryEndpointTrustedSettings.describe(
    "Trust settings for the registry endpoint",
  ).nullish(),
  "codeSigningCas": z.array(RegistryEndpointTrustedSigningKey).describe(
    "The signing certificate authorities used by artifacts in the registry endpoint",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const RegistryEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of RegistryEndpoint resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RegistryEndpointProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RegistryEndpointPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the instance-registry-endpoint (path parameter registryEndpointName).",
  ).optional(),
  "properties": RegistryEndpointPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/registryEndpoints. Registered at `@swamp/azure/iotoperations/instance-registry-endpoint`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-registry-endpoint",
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
        "Microsoft.IoTOperations/instances/registryEndpoints as last read from Azure",
      schema: RegistryEndpointResource,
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
        "A instance-registry-endpoint found by list, named from its ARM ID",
      schema: RegistryEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-registry-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a RegistryEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-registry-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a RegistryEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-registry-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
      arguments: z.object({
        listOperation: z.enum(["listByInstanceResource"]).default(
          "listByInstanceResource",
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
