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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-aio-application-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/aioApplicationDefinitions.
 *
 * AioApplicationDefinition resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "list:listByInstanceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/aioApplicationDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/aioApplicationDefinitions/{aioApplicationDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "aioApplicationDefinitionName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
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
        "properties.aioMetadata",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioMetadata.aioMinVersion",
        "2024-11-01",
        null,
      ],
      [
        "properties.aioMetadata.aioMaxVersion",
        "2024-11-01",
        null,
      ],
      [
        "properties.applicationMetadataRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails.imageName",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails.registrySettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails.registrySettings.registrySettingsType",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails.tagDigestSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.imageDetails.tagDigestSettings.tagDigestType",
        "2024-11-01",
        null,
      ],
      [
        "properties.applicationSource",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.applicationType",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.resources",
        "2024-11-01",
        null,
      ],
      [
        "properties.resources.requests",
        "2024-11-01",
        null,
      ],
      [
        "properties.resources.requests.cpu",
        "2024-11-01",
        null,
      ],
      [
        "properties.resources.requests.memory",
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

const AioApplicationDefinitionMetadataInput = z.object({
  "aioMinVersion": z.string().describe(
    "The minimum version of AIO required for the connector.",
  ).nullish(),
  "aioMaxVersion": z.string().describe(
    "The maximum version of AIO required for the connector.",
  ).nullish(),
});

const AkriConnectorsRegistrySettingsInput = z.looseObject({
  "registrySettingsType": z.string().describe(
    "Known values: RegistryEndpointRef, ContainerRegistry.",
  ),
});

const AkriConnectorsTagDigestSettingsInput = z.looseObject({
  "tagDigestType": z.string().describe(
    "The tag or digest type. Known values: Tag, Digest.",
  ),
});

const AioApplicationDefinitionImageInput = z.object({
  "imageName": z.string().describe(
    "The image name without any registry reference, tag, or digest.",
  ),
  "registrySettings": AkriConnectorsRegistrySettingsInput.describe(
    "The registry settings for the image. You can omit this field if using the default docker hub repository or using a local image.",
  ).nullish(),
  "tagDigestSettings": AkriConnectorsTagDigestSettingsInput.describe(
    "Optional image tag or digest. If not specified, the default tag is `latest`.",
  ).nullish(),
});

const AioApplicationResourceQuantitiesInput = z.object({
  "cpu": z.string().describe(
    "The CPU quantity uses the same units as Kubernetes CPU limits. See [Meaning of CPU](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu).",
  ).nullish(),
  "memory": z.string().describe(
    "The memory quantity uses the same units as Kubernetes memory limits. See [Meaning of memory](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory).",
  ).nullish(),
});

const AioApplicationDefinitionResourcesInput = z.object({
  "requests": AioApplicationResourceQuantitiesInput.describe(
    "The minimum compute resources reserved for the application container.",
  ).nullish(),
});

const AioApplicationDefinitionPropertiesInput = z.object({
  "aioMetadata": AioApplicationDefinitionMetadataInput.describe(
    "The AIO version range supported by the application image.",
  ).nullish(),
  "applicationMetadataRef": z.string().describe(
    "A reference to the application metadata document in a container registry.",
  ),
  "imageDetails": AioApplicationDefinitionImageInput.describe(
    "The image and the settings used to resolve and pull it.",
  ),
  "applicationSource": z.string().describe(
    "The source of the application deployment. This value cannot be changed after creation. Known values: Marketplace, UserDefined. Set at create; cannot change.",
  ),
  "applicationType": z.string().describe(
    "The application type. Connector configurations require a parent definition with applicationType set to connector. This value cannot be changed after creation. Known values: AioApplication, Connector. Set at create; cannot change.",
  ),
  "resources": AioApplicationDefinitionResourcesInput.describe(
    "The compute resources for the application container.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const AioApplicationDefinitionMetadataCreate: z.ZodType = z.object({
  "aioMinVersion": z.string().nullish(),
  "aioMaxVersion": z.string().nullish(),
});

const AkriConnectorsRegistryEndpointRefCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("RegistryEndpointRef"),
  "registryEndpointRef": z.string().nullish(),
});

const AkriConnectorsImagePullSecretCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
});

const AkriConnectorsContainerRegistrySettingsCreate: z.ZodType = z.object({
  "registry": z.string().nullish(),
  "imagePullSecrets": z.array(AkriConnectorsImagePullSecretCreate).nullish(),
});

const AkriConnectorsContainerRegistryCreate: z.ZodType = z.object({
  "registrySettingsType": z.literal("ContainerRegistry"),
  "containerRegistrySettings": AkriConnectorsContainerRegistrySettingsCreate
    .nullish(),
});

const AkriConnectorsRegistrySettingsCreate: z.ZodType = z.union([
  AkriConnectorsRegistryEndpointRefCreate,
  AkriConnectorsContainerRegistryCreate,
  z.object({
    "registrySettingsType": z.string().nullish(),
  }),
]);

const AkriConnectorsTagCreate: z.ZodType = z.object({
  "tagDigestType": z.literal("Tag"),
  "tag": z.string().nullish(),
});

const AkriConnectorsDigestCreate: z.ZodType = z.object({
  "tagDigestType": z.literal("Digest"),
  "digest": z.string().nullish(),
});

const AkriConnectorsTagDigestSettingsCreate: z.ZodType = z.union([
  AkriConnectorsTagCreate,
  AkriConnectorsDigestCreate,
  z.object({
    "tagDigestType": z.string().nullish(),
  }),
]);

const AioApplicationDefinitionImageCreate: z.ZodType = z.object({
  "imageName": z.string().nullish(),
  "registrySettings": AkriConnectorsRegistrySettingsCreate.nullish(),
  "tagDigestSettings": AkriConnectorsTagDigestSettingsCreate.nullish(),
});

const AioApplicationResourceQuantitiesCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const AioApplicationDefinitionResourcesCreate: z.ZodType = z.object({
  "requests": AioApplicationResourceQuantitiesCreate.nullish(),
});

const AioApplicationDefinitionPropertiesCreate: z.ZodType = z.object({
  "aioMetadata": AioApplicationDefinitionMetadataCreate.nullish(),
  "applicationMetadataRef": z.string().nullish(),
  "imageDetails": AioApplicationDefinitionImageCreate.nullish(),
  "applicationSource": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "resources": AioApplicationDefinitionResourcesCreate.nullish(),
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

const AioApplicationDefinitionMetadata = z.looseObject({
  "aioMinVersion": z.string().describe(
    "The minimum version of AIO required for the connector.",
  ).nullish(),
  "aioMaxVersion": z.string().describe(
    "The maximum version of AIO required for the connector.",
  ).nullish(),
});

const AkriConnectorsRegistrySettings = z.looseObject({
  "registrySettingsType": z.string().nullish(),
});

const AkriConnectorsTagDigestSettings = z.looseObject({
  "tagDigestType": z.string().describe("The tag or digest type.").nullish(),
});

const AioApplicationDefinitionImage = z.looseObject({
  "imageName": z.string().describe(
    "The image name without any registry reference, tag, or digest.",
  ).nullish(),
  "registrySettings": AkriConnectorsRegistrySettings.describe(
    "The registry settings for the image. You can omit this field if using the default docker hub repository or using a local image.",
  ).nullish(),
  "tagDigestSettings": AkriConnectorsTagDigestSettings.describe(
    "Optional image tag or digest. If not specified, the default tag is `latest`.",
  ).nullish(),
});

const AioApplicationResourceQuantities = z.looseObject({
  "cpu": z.string().describe(
    "The CPU quantity uses the same units as Kubernetes CPU limits. See [Meaning of CPU](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu).",
  ).nullish(),
  "memory": z.string().describe(
    "The memory quantity uses the same units as Kubernetes memory limits. See [Meaning of memory](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory).",
  ).nullish(),
});

const AioApplicationDefinitionResources = z.looseObject({
  "requests": AioApplicationResourceQuantities.describe(
    "The minimum compute resources reserved for the application container.",
  ).nullish(),
});

const AioApplicationDefinitionProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "aioMetadata": AioApplicationDefinitionMetadata.describe(
    "The AIO version range supported by the application image.",
  ).nullish(),
  "applicationMetadataRef": z.string().describe(
    "A reference to the application metadata document in a container registry.",
  ).nullish(),
  "imageDetails": AioApplicationDefinitionImage.describe(
    "The image and the settings used to resolve and pull it.",
  ).nullish(),
  "applicationSource": z.string().describe(
    "The source of the application deployment. This value cannot be changed after creation.",
  ).nullish(),
  "applicationType": z.string().describe(
    "The application type. Connector configurations require a parent definition with applicationType set to connector. This value cannot be changed after creation.",
  ).nullish(),
  "resources": AioApplicationDefinitionResources.describe(
    "The compute resources for the application container.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const AioApplicationDefinitionResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the AioApplicationDefinition resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AioApplicationDefinitionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AioApplicationDefinitionPropertiesCreate.nullish(),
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
    "Name of the instance-aio-application-definition (path parameter aioApplicationDefinitionName).",
  ).optional(),
  "properties": AioApplicationDefinitionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/aioApplicationDefinitions. Registered at `@swamp/azure/iotoperations/instance-aio-application-definition`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-aio-application-definition",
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
        "Microsoft.IoTOperations/instances/aioApplicationDefinitions as last read from Azure",
      schema: AioApplicationDefinitionResource,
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
        "A instance-aio-application-definition found by list, named from its ARM ID",
      schema: AioApplicationDefinitionResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-aio-application-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AioApplicationDefinitionResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-aio-application-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AioApplicationDefinitionResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-aio-application-definition resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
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
