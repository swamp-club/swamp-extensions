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

// Auto-generated extension model for @swamp/azure/appplatform/spring-build-service-build
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/buildServices/builds.
 *
 * Get a KPack build.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builds/{buildName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builds/{buildName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builds/{buildName}",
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
    ],
  },
  "list:listBuilds": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builds",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/buildServices/builds",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builds/{buildName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "buildServiceName": "buildServiceName",
      "buildName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-04-01",
        null,
      ],
      [
        "properties.relativePath",
        "2022-04-01",
        null,
      ],
      [
        "properties.builder",
        "2022-04-01",
        null,
      ],
      [
        "properties.agentPool",
        "2022-04-01",
        null,
      ],
      [
        "properties.env",
        "2022-04-01",
        null,
      ],
      [
        "properties.apms",
        "2023-12-01",
        null,
      ],
      [
        "properties.apms[].resourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.certificates",
        "2023-12-01",
        null,
      ],
      [
        "properties.certificates[].resourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.resourceRequests",
        "2022-12-01",
        null,
      ],
      [
        "properties.resourceRequests.cpu",
        "2022-12-01",
        null,
      ],
      [
        "properties.resourceRequests.memory",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApmReferenceInput = z.object({
  "resourceId": z.string().describe("Resource Id of the APM"),
});

const CertificateReferenceInput = z.object({
  "resourceId": z.string().describe("Resource Id of the certificate"),
});

const BuildResourceRequestsInput = z.object({
  "cpu": z.string().describe(
    "Optional Cpu allocated to the build resource. 1 core can be represented by 1 or 1000m. \r\nThe default value is 1, this should not exceed build service agent pool cpu size.",
  ).nullish(),
  "memory": z.string().describe(
    "Optional Memory allocated to the build resource. 1 GB can be represented by 1Gi or 1024Mi. \r\nThe default value is 2Gi, this should not exceed build service agent pool memory size.",
  ).nullish(),
});

const BuildPropertiesInput = z.object({
  "relativePath": z.string().describe("The relative path of source code")
    .nullish(),
  "builder": z.string().describe(
    "The resource id of builder to build the source code",
  ).nullish(),
  "agentPool": z.string().describe("The resource id of agent pool").nullish(),
  "env": z.record(z.string(), z.string().nullable()).describe(
    "The environment variables for this build",
  ).nullish(),
  "apms": z.array(ApmReferenceInput).describe("The APMs for this build")
    .nullish(),
  "certificates": z.array(CertificateReferenceInput).describe(
    "The CA Certificates for this build",
  ).nullish(),
  "resourceRequests": BuildResourceRequestsInput.describe(
    "The customized build resource for this build",
  ).nullish(),
});

const ApmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const CertificateReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const BuildResourceRequestsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const BuildPropertiesCreate: z.ZodType = z.object({
  "relativePath": z.string().nullish(),
  "builder": z.string().nullish(),
  "agentPool": z.string().nullish(),
  "env": z.record(z.string(), z.string().nullable()).nullish(),
  "apms": z.array(ApmReferenceCreate).nullish(),
  "certificates": z.array(CertificateReferenceCreate).nullish(),
  "resourceRequests": BuildResourceRequestsCreate.nullish(),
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

const ApmReference = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the APM").nullish(),
});

const CertificateReference = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the certificate").nullish(),
});

const TriggeredBuildResult = z.looseObject({
  "id": z.string().describe("The unique build id of this build result")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of this build result",
  ).nullish(),
  "image": z.string().describe("The container image of this build result")
    .nullish(),
  "lastTransitionTime": z.string().describe(
    "The last transition time of this build result",
  ).nullish(),
  "lastTransitionReason": z.string().describe(
    "The last transition reason of this build result",
  ).nullish(),
  "lastTransitionStatus": z.string().describe(
    "The last transition status of this build result",
  ).nullish(),
});

const BuildResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "Optional Cpu allocated to the build resource. 1 core can be represented by 1 or 1000m. \r\nThe default value is 1, this should not exceed build service agent pool cpu size.",
  ).nullish(),
  "memory": z.string().describe(
    "Optional Memory allocated to the build resource. 1 GB can be represented by 1Gi or 1024Mi. \r\nThe default value is 2Gi, this should not exceed build service agent pool memory size.",
  ).nullish(),
});

const BuildProperties = z.looseObject({
  "relativePath": z.string().describe("The relative path of source code")
    .nullish(),
  "builder": z.string().describe(
    "The resource id of builder to build the source code",
  ).nullish(),
  "agentPool": z.string().describe("The resource id of agent pool").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the KPack build result",
  ).nullish(),
  "env": z.record(z.string(), z.string().nullable()).describe(
    "The environment variables for this build",
  ).nullish(),
  "apms": z.array(ApmReference).describe("The APMs for this build").nullish(),
  "certificates": z.array(CertificateReference).describe(
    "The CA Certificates for this build",
  ).nullish(),
  "triggeredBuildResult": TriggeredBuildResult.describe(
    " The build result triggered by this build",
  ).nullish(),
  "resourceRequests": BuildResourceRequests.describe(
    "The customized build resource for this build",
  ).nullish(),
});

const Build = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": BuildProperties.describe("Properties of the build resource")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BuildPropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "buildServiceName": z.string().describe("Path parameter buildServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the spring-build-service-build (path parameter buildName).",
  ).optional(),
  "properties": BuildPropertiesInput.describe(
    "Properties of the build resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/buildServices/builds. Registered at `@swamp/azure/appplatform/spring-build-service-build`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-build-service-build",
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
        "Microsoft.AppPlatform/Spring/buildServices/builds as last read from Azure",
      schema: Build,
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
        "A spring-build-service-build found by list, named from its ARM ID",
      schema: Build,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-build-service-build, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a KPack build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-build-service-build is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "delete a KPack build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-build-service-build resources; each is stored as an item named from its ARM ID. Operations: listBuilds.",
      arguments: z.object({
        listOperation: z.enum(["listBuilds"]).default("listBuilds")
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
