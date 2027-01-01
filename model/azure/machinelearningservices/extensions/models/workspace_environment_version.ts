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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-environment-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/environments/versions.
 *
 * Azure Resource Manager resource envelope.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "listViewType",
        "wire": "listViewType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "publish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions/{version}/publish",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationName",
        "wire": "destinationName",
      },
      {
        "arg": "destinationVersion",
        "wire": "destinationVersion",
      },
      {
        "arg": "registryName",
        "wire": "registryName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/environments/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/environments/{name}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "environmentName",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.description",
        "2022-05-01",
        null,
      ],
      [
        "properties.properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.tags",
        "2022-05-01",
        null,
      ],
      [
        "properties.isAnonymous",
        "2022-05-01",
        null,
      ],
      [
        "properties.isArchived",
        "2022-05-01",
        null,
      ],
      [
        "properties.autoRebuild",
        "2022-10-01",
        null,
      ],
      [
        "properties.build",
        "2022-05-01",
        null,
      ],
      [
        "properties.build.contextUri",
        "2022-05-01",
        null,
      ],
      [
        "properties.build.dockerfilePath",
        "2022-05-01",
        null,
      ],
      [
        "properties.condaFile",
        "2022-05-01",
        null,
      ],
      [
        "properties.image",
        "2022-05-01",
        null,
      ],
      [
        "properties.imageDetails",
        "2026-03-01",
        "2026-11-01",
      ],
      [
        "properties.imageDetails.exists",
        "2025-12-01",
        null,
      ],
      [
        "properties.imageDetails.image",
        "2025-12-01",
        null,
      ],
      [
        "properties.imageDetails.vulnerabilityFindings",
        "2025-12-01",
        null,
      ],
      [
        "properties.inferenceConfig",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.livenessRoute",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.livenessRoute.path",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.livenessRoute.port",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.readinessRoute",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.readinessRoute.path",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.readinessRoute.port",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.scoringRoute",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.scoringRoute.path",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.scoringRoute.port",
        "2022-05-01",
        null,
      ],
      [
        "properties.inferenceConfig.startupRoute",
        "2024-10-01",
        null,
      ],
      [
        "properties.osType",
        "2022-05-01",
        null,
      ],
      [
        "properties.stage",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BuildContextInput = z.object({
  "contextUri": z.string().describe(
    '[Required] URI of the Docker build context used to build the image. Supports blob URIs on environment creation and may return blob or Git URIs.\n<seealso href="https://docs.docker.com/engine/reference/commandline/build/#extended-description" /> Set at create; cannot change.',
  ),
  "dockerfilePath": z.string().describe(
    'Path to the Dockerfile in the build context.\n<seealso href="https://docs.docker.com/engine/reference/builder/" /> Set at create; cannot change.',
  ).nullish(),
});

const ImageInfoInput = z.object({
  "digest": z.string().nullable().describe("Image digest").nullish(),
  "hostname": z.string().nullable().describe("Container registry host name")
    .nullish(),
  "repository": z.string().nullable().describe("Repository name").nullish(),
  "tag": z.string().nullable().describe("Image tag").nullish(),
});

const PackageDetailsInput = z.object({
  "installPath": z.string().nullable().describe("Install path.").nullish(),
  "installedVersion": z.string().nullable().describe("Installed version.")
    .nullish(),
  "name": z.string().nullable().describe("Package or dependency name.")
    .nullish(),
  "patchedVersion": z.string().nullable().describe("Patched version.")
    .nullish(),
});

const VulnerabilityDetailsInput = z.object({
  "cve": z.string().nullable().describe("CVE id.").nullish(),
  "cveUrl": z.string().nullable().describe("CVE url.").nullish(),
  "dueDate": z.string().nullable().describe(
    "DueDate for vulnerability. Provider data or PublishDate + 30 days.",
  ).nullish(),
  "packageDetails": z.array(PackageDetailsInput).nullable().describe(
    "Dependency details.",
  ).nullish(),
  "patchable": z.boolean().describe(
    "Indicates if there is a known patch for vulnerability.",
  ).nullish(),
  "providerId": z.string().nullable().describe(
    "Vulnerability ID from provider.",
  ).nullish(),
  "publishDate": z.string().nullable().describe("Vulnerability publish date.")
    .nullish(),
  "risk": z.string().describe(
    "Vulnerability Risk value. Known values: UNKNOWN, CRITICAL, HIGH, MEDIUM, LOW.",
  ).nullish(),
  "solution": z.string().nullable().describe("Vulnerability description.")
    .nullish(),
  "title": z.string().nullable().describe("Vulnerability name.").nullish(),
  "vendorId": z.string().nullable().describe(
    "Vendor vulnerability ID (USN, GH Advisory, etc).",
  ).nullish(),
  "vendorUrl": z.string().nullable().describe("Vendor vulnerability url.")
    .nullish(),
});

const VulnerabilityFindingsInput = z.object({
  "assetId": z.string().nullable().describe("AssetId (Image digest).")
    .nullish(),
  "data": z.array(VulnerabilityDetailsInput).nullable().describe(
    "List of vulnerability findings.",
  ).nullish(),
  "generatedTime": z.string().describe("Time the report was generated.")
    .nullish(),
  "lastScanDate": z.string().nullable().describe("Scan result date.").nullish(),
  "scanner": z.string().nullable().describe("Vulnerability scanner name.")
    .nullish(),
  "source": z.string().nullable().describe("Data source (internal).").nullish(),
});

const ImageDetailsInput = z.object({
  "exists": z.boolean().describe("Indicates if image exists").nullish(),
  "image": ImageInfoInput.nullable().describe("Container image details")
    .nullish(),
  "vulnerabilityFindings": VulnerabilityFindingsInput.nullable().describe(
    "Vulnerability findings details",
  ).nullish(),
});

const RouteInput = z.object({
  "path": z.string().describe("[Required] The path for the route."),
  "port": z.number().int().describe("[Required] The port for the route."),
});

const InferenceContainerPropertiesInput = z.object({
  "livenessRoute": RouteInput.describe(
    "The route to check the liveness of the inference server container.",
  ).nullish(),
  "readinessRoute": RouteInput.describe(
    "The route to check the readiness of the inference server container.",
  ).nullish(),
  "scoringRoute": RouteInput.describe(
    "The port to send the scoring requests to, within the inference server container.",
  ).nullish(),
  "startupRoute": RouteInput.nullable().describe(
    "The route to check the startup of the application in the container.",
  ).nullish(),
});

const EnvironmentVersionPropertiesInput = z.object({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration). Set at create; cannot change.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "autoRebuild": z.string().describe(
    "AutoRebuild setting for the derived image Known values: Disabled, OnBaseImageUpdate. Set at create; cannot change.",
  ).nullish(),
  "build": BuildContextInput.describe(
    "Configuration settings for Docker build context. Set at create; cannot change.",
  ).nullish(),
  "condaFile": z.string().describe(
    'Standard configuration file used by Conda that lets you install any kind of package, including Python, R, and C/C++ packages.\n<see href="https://repo2docker.readthedocs.io/en/latest/config_files.html#environment-yml-install-a-conda-environment" /> Set at create; cannot change.',
  ).nullish(),
  "image": z.string().describe(
    'Name of the image that will be used for the environment.\n<seealso href="https://docs.microsoft.com/en-us/azure/machine-learning/how-to-deploy-custom-docker-image#use-a-custom-base-image" /> Set at create; cannot change.',
  ).nullish(),
  "imageDetails": ImageDetailsInput.describe("Environment image details.")
    .nullish(),
  "inferenceConfig": InferenceContainerPropertiesInput.describe(
    "Defines configuration specific to inference. Set at create; cannot change.",
  ).nullish(),
  "osType": z.string().describe(
    "The type of operating system. Known values: Linux, Windows. Set at create; cannot change.",
  ).nullish(),
  "stage": z.string().nullable().describe(
    "Stage in the environment lifecycle assigned to this environment",
  ).nullish(),
});

const BuildContextCreate: z.ZodType = z.object({
  "contextUri": z.string().nullish(),
  "dockerfilePath": z.string().nullish(),
});

const ImageInfoCreate: z.ZodType = z.object({
  "digest": z.string().nullable().nullish(),
  "hostname": z.string().nullable().nullish(),
  "repository": z.string().nullable().nullish(),
  "tag": z.string().nullable().nullish(),
});

const PackageDetailsCreate: z.ZodType = z.object({
  "installPath": z.string().nullable().nullish(),
  "installedVersion": z.string().nullable().nullish(),
  "name": z.string().nullable().nullish(),
  "patchedVersion": z.string().nullable().nullish(),
});

const VulnerabilityDetailsCreate: z.ZodType = z.object({
  "cve": z.string().nullable().nullish(),
  "cveUrl": z.string().nullable().nullish(),
  "dueDate": z.string().nullable().nullish(),
  "packageDetails": z.array(PackageDetailsCreate).nullable().nullish(),
  "patchable": z.boolean().nullish(),
  "providerId": z.string().nullable().nullish(),
  "publishDate": z.string().nullable().nullish(),
  "risk": z.string().nullish(),
  "solution": z.string().nullable().nullish(),
  "title": z.string().nullable().nullish(),
  "vendorId": z.string().nullable().nullish(),
  "vendorUrl": z.string().nullable().nullish(),
});

const VulnerabilityFindingsCreate: z.ZodType = z.object({
  "assetId": z.string().nullable().nullish(),
  "data": z.array(VulnerabilityDetailsCreate).nullable().nullish(),
  "generatedTime": z.string().nullish(),
  "lastScanDate": z.string().nullable().nullish(),
  "scanner": z.string().nullable().nullish(),
  "source": z.string().nullable().nullish(),
});

const ImageDetailsCreate: z.ZodType = z.object({
  "exists": z.boolean().nullish(),
  "image": ImageInfoCreate.nullable().nullish(),
  "vulnerabilityFindings": VulnerabilityFindingsCreate.nullable().nullish(),
});

const RouteCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const InferenceContainerPropertiesCreate: z.ZodType = z.object({
  "livenessRoute": RouteCreate.nullish(),
  "readinessRoute": RouteCreate.nullish(),
  "scoringRoute": RouteCreate.nullish(),
  "startupRoute": RouteCreate.nullable().nullish(),
});

const EnvironmentVersionPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "isAnonymous": z.boolean().nullish(),
  "isArchived": z.boolean().nullish(),
  "autoRebuild": z.string().nullish(),
  "build": BuildContextCreate.nullish(),
  "condaFile": z.string().nullish(),
  "image": z.string().nullish(),
  "imageDetails": ImageDetailsCreate.nullish(),
  "inferenceConfig": InferenceContainerPropertiesCreate.nullish(),
  "osType": z.string().nullish(),
  "stage": z.string().nullable().nullish(),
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

const BuildContext = z.looseObject({
  "contextUri": z.string().describe(
    '[Required] URI of the Docker build context used to build the image. Supports blob URIs on environment creation and may return blob or Git URIs.\n<seealso href="https://docs.docker.com/engine/reference/commandline/build/#extended-description" />',
  ).nullish(),
  "dockerfilePath": z.string().describe(
    'Path to the Dockerfile in the build context.\n<seealso href="https://docs.docker.com/engine/reference/builder/" />',
  ).nullish(),
});

const ImageInfo = z.looseObject({
  "digest": z.string().nullable().describe("Image digest").nullish(),
  "hostname": z.string().nullable().describe("Container registry host name")
    .nullish(),
  "repository": z.string().nullable().describe("Repository name").nullish(),
  "tag": z.string().nullable().describe("Image tag").nullish(),
});

const PackageDetails = z.looseObject({
  "installPath": z.string().nullable().describe("Install path.").nullish(),
  "installedVersion": z.string().nullable().describe("Installed version.")
    .nullish(),
  "name": z.string().nullable().describe("Package or dependency name.")
    .nullish(),
  "patchedVersion": z.string().nullable().describe("Patched version.")
    .nullish(),
});

const VulnerabilityDetails = z.looseObject({
  "cve": z.string().nullable().describe("CVE id.").nullish(),
  "cveUrl": z.string().nullable().describe("CVE url.").nullish(),
  "dueDate": z.string().nullable().describe(
    "DueDate for vulnerability. Provider data or PublishDate + 30 days.",
  ).nullish(),
  "id": z.string().nullable().describe("Vulnerability ID.").nullish(),
  "packageDetails": z.array(PackageDetails).nullable().describe(
    "Dependency details.",
  ).nullish(),
  "patchable": z.boolean().describe(
    "Indicates if there is a known patch for vulnerability.",
  ).nullish(),
  "providerId": z.string().nullable().describe(
    "Vulnerability ID from provider.",
  ).nullish(),
  "publishDate": z.string().nullable().describe("Vulnerability publish date.")
    .nullish(),
  "risk": z.string().describe("Vulnerability Risk value.").nullish(),
  "solution": z.string().nullable().describe("Vulnerability description.")
    .nullish(),
  "title": z.string().nullable().describe("Vulnerability name.").nullish(),
  "vendorId": z.string().nullable().describe(
    "Vendor vulnerability ID (USN, GH Advisory, etc).",
  ).nullish(),
  "vendorUrl": z.string().nullable().describe("Vendor vulnerability url.")
    .nullish(),
});

const VulnerabilityFindings = z.looseObject({
  "assetId": z.string().nullable().describe("AssetId (Image digest).")
    .nullish(),
  "criticalFindingsCount": z.number().int().describe(
    "Number of critical findings.",
  ).nullish(),
  "data": z.array(VulnerabilityDetails).nullable().describe(
    "List of vulnerability findings.",
  ).nullish(),
  "generatedTime": z.string().describe("Time the report was generated.")
    .nullish(),
  "highFindingsCount": z.number().int().describe("Number of high findings.")
    .nullish(),
  "lastScanDate": z.string().nullable().describe("Scan result date.").nullish(),
  "scanner": z.string().nullable().describe("Vulnerability scanner name.")
    .nullish(),
  "source": z.string().nullable().describe("Data source (internal).").nullish(),
  "totalFindingsCount": z.number().int().describe("Total findings count.")
    .nullish(),
});

const ImageDetails = z.looseObject({
  "exists": z.boolean().describe("Indicates if image exists").nullish(),
  "image": ImageInfo.nullable().describe("Container image details").nullish(),
  "vulnerabilityFindings": VulnerabilityFindings.nullable().describe(
    "Vulnerability findings details",
  ).nullish(),
});

const Route = z.looseObject({
  "path": z.string().describe("[Required] The path for the route.").nullish(),
  "port": z.number().int().describe("[Required] The port for the route.")
    .nullish(),
});

const InferenceContainerProperties = z.looseObject({
  "livenessRoute": Route.describe(
    "The route to check the liveness of the inference server container.",
  ).nullish(),
  "readinessRoute": Route.describe(
    "The route to check the readiness of the inference server container.",
  ).nullish(),
  "scoringRoute": Route.describe(
    "The port to send the scoring requests to, within the inference server container.",
  ).nullish(),
  "startupRoute": Route.nullable().describe(
    "The route to check the startup of the application in the container.",
  ).nullish(),
});

const EnvironmentVersionProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration).",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "autoRebuild": z.string().describe(
    "AutoRebuild setting for the derived image",
  ).nullish(),
  "build": BuildContext.describe(
    "Configuration settings for Docker build context.",
  ).nullish(),
  "condaFile": z.string().describe(
    'Standard configuration file used by Conda that lets you install any kind of package, including Python, R, and C/C++ packages.\n<see href="https://repo2docker.readthedocs.io/en/latest/config_files.html#environment-yml-install-a-conda-environment" />',
  ).nullish(),
  "environmentType": z.string().describe(
    'Environment type is either user managed or curated by the Azure ML service\n<see href="https://docs.microsoft.com/en-us/azure/machine-learning/resource-curated-environments" />',
  ).nullish(),
  "image": z.string().describe(
    'Name of the image that will be used for the environment.\n<seealso href="https://docs.microsoft.com/en-us/azure/machine-learning/how-to-deploy-custom-docker-image#use-a-custom-base-image" />',
  ).nullish(),
  "imageDetails": ImageDetails.describe("Environment image details.").nullish(),
  "inferenceConfig": InferenceContainerProperties.describe(
    "Defines configuration specific to inference.",
  ).nullish(),
  "osType": z.string().describe("The type of operating system.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the environment version.",
  ).nullish(),
  "stage": z.string().nullable().describe(
    "Stage in the environment lifecycle assigned to this environment",
  ).nullish(),
});

const EnvironmentVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Version identifier. This is case-sensitive.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EnvironmentVersionProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EnvironmentVersionPropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "environmentName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the workspace-environment-version (path parameter version).",
  ).optional(),
  "properties": EnvironmentVersionPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/environments/versions. Registered at `@swamp/azure/machinelearningservices/workspace-environment-version`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-environment-version",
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
      toVersion: "2026.12.22.1",
      description:
        "API versions added: 2026-11-01. Nested fields removed in the new API versions: properties.imageDetails",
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
        "Microsoft.MachineLearningServices/workspaces/environments/versions as last read from Azure",
      schema: EnvironmentVersion,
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
        "A workspace-environment-version found by list, named from its ARM ID",
      schema: EnvironmentVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-environment-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-environment-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-environment-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$orderBy": z.string().describe("Ordering of list.").optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "listViewType": z.string().describe(
          "View type for including/excluding (for example) archived entities. Known values: ActiveOnly, ArchivedOnly, All.",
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
    "publish": {
      description: "Publish version asset into registry.",
      arguments: z.object({
        "destinationName": z.string().nullable().describe(
          "Destination asset name",
        ).nullish(),
        "destinationVersion": z.string().nullable().describe(
          "Destination asset version",
        ).nullish(),
        "registryName": z.string().nullable().describe(
          "Destination registry name",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["publish"], "publish", args, true),
    },
  },
};
