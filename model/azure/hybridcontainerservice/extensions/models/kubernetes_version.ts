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

// Auto-generated extension model for @swamp/azure/hybridcontainerservice/kubernetes-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridContainerService/kubernetesVersions.
 *
 * The supported kubernetes versions.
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
      "/{customLocationResourceUri}/providers/Microsoft.HybridContainerService/kubernetesVersions/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{customLocationResourceUri}/providers/Microsoft.HybridContainerService/kubernetesVersions/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{customLocationResourceUri}/providers/Microsoft.HybridContainerService/kubernetesVersions/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{customLocationResourceUri}/providers/Microsoft.HybridContainerService/kubernetesVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridContainerService",
    "resourceType": "kubernetesVersions",
    "instancePath":
      "/{customLocationResourceUri}/providers/Microsoft.HybridContainerService/kubernetesVersions/default",
    "pathParams": {
      "customLocationResourceUri": "customLocationResourceUri",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.values",
        "2026-04-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KubernetesVersionPropertiesInput = z.object({});

const KubernetesVersionProfilePropertiesInput = z.object({
  "values": z.array(KubernetesVersionPropertiesInput).describe(
    "List of supported Kubernetes versions",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation' Known values: CustomLocation.",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const KubernetesVersionPropertiesCreate: z.ZodType = z.object({});

const KubernetesVersionProfilePropertiesCreate: z.ZodType = z.object({
  "values": z.array(KubernetesVersionPropertiesCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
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

const KubernetesVersionReadiness = z.looseObject({
  "osType": z.string().describe(
    "The particular KubernetesVersion Image OS Type (Linux, Windows)",
  ).nullish(),
  "osSku": z.string().describe(
    "Specifies the OS SKU used by the agent pool. The default is CBLMariner if OSType is Linux. The default is Windows2019 when OSType is Windows.",
  ).nullish(),
  "ready": z.boolean().describe(
    "Whether the kubernetes version image is ready or not",
  ).nullish(),
  "errorMessage": z.string().describe(
    "The error message for version not being ready",
  ).nullish(),
});

const KubernetesPatchVersions = z.looseObject({
  "readiness": z.array(KubernetesVersionReadiness).describe(
    "Indicates whether the kubernetes version image is ready or not",
  ).nullish(),
  "upgrades": z.array(z.string()).describe(
    "Possible upgrade paths for given patch version",
  ).nullish(),
});

const KubernetesVersionProperties = z.looseObject({
  "version": z.string().describe("major.minor version of Kubernetes release")
    .nullish(),
  "isPreview": z.boolean().describe("Whether this version is in preview mode.")
    .nullish(),
  "patchVersions": z.record(z.string(), KubernetesPatchVersions.nullable())
    .describe("Patch versions of a Kubernetes release").nullish(),
});

const KubernetesVersionProfileProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.literal("Upgrading"),
    z.literal("Accepted"),
  ]).describe("Provisioning state of the resource").nullish(),
  "values": z.array(KubernetesVersionProperties).describe(
    "List of supported Kubernetes versions",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation'",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const KubernetesVersionProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the KubernetesVersionProfile")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": KubernetesVersionProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": KubernetesVersionProfilePropertiesCreate.nullish(),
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
  "customLocationResourceUri": z.string().describe(
    "Resource ID this kubernetes-version applies to (path parameter customLocationResourceUri).",
  ).optional(),
  "properties": KubernetesVersionProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridContainerService/kubernetesVersions. Registered at `@swamp/azure/hybridcontainerservice/kubernetes-version`. */
export const model = {
  type: "@swamp/azure/hybridcontainerservice/kubernetes-version",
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
        "Microsoft.HybridContainerService/kubernetesVersions as last read from Azure",
      schema: KubernetesVersionProfile,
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
      description: "A kubernetes-version found by list, named from its ARM ID",
      schema: KubernetesVersionProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the kubernetes-version, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Lists the supported kubernetes versions for the specified custom location",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the kubernetes-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the default kubernetes versions resource type",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List kubernetes-version resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
