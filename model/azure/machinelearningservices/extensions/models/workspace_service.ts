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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/services.
 *
 * Get a Service by name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-05-15-preview",
      "2020-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/services/{serviceName}",
    "lro": false,
    "query": [
      {
        "arg": "expand",
        "wire": "expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-05-15-preview",
      "2020-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-04-01",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-05-15-preview",
      "2020-05-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/services",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "modelId",
        "wire": "modelId",
      },
      {
        "arg": "modelName",
        "wire": "modelName",
      },
      {
        "arg": "tag",
        "wire": "tag",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "runId",
        "wire": "runId",
      },
      {
        "arg": "expand",
        "wire": "expand",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-05-15-preview",
      "2020-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/services/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2021-04-01",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-05-15-preview",
      "2020-05-01-preview",
    ],
    "fieldVersions": [
      [
        "description",
        "2021-01-01",
        null,
      ],
      [
        "kvTags",
        "2021-01-01",
        null,
      ],
      [
        "properties",
        "2021-01-01",
        null,
      ],
      [
        "keys",
        "2021-01-01",
        null,
      ],
      [
        "keys.primaryKey",
        "2021-01-01",
        null,
      ],
      [
        "keys.secondaryKey",
        "2021-01-01",
        null,
      ],
      [
        "computeType",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.driverProgram",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.assets",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.assets[].id",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.assets[].mimeType",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.assets[].url",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.assets[].unpack",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.modelIds",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].id",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].name",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].framework",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].frameworkVersion",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].version",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].datasets",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].datasets[].name",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].datasets[].id",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].url",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].mimeType",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].description",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].createdTime",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].modifiedTime",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].unpack",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].parentModelId",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].runId",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].experimentName",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].kvTags",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].properties",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].derivedModelIds",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].sampleInputData",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].sampleOutputData",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.cpu",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.cpuLimit",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.memoryInGB",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.memoryInGBLimit",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.gpu",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.models[].resourceRequirements.fpga",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.name",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.version",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.python",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.python.interpreterPath",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.python.userManagedDependencies",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.python.condaDependencies",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.python.baseCondaEnvironment",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.environmentVariables",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseImage",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseDockerfile",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseImageRegistry",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseImageRegistry.address",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseImageRegistry.username",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.docker.baseImageRegistry.password",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.repositories",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.packages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.packages[].group",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.packages[].artifact",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.packages[].version",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.spark.precachePackages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.rVersion",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.userManaged",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.rscriptPath",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.snapshotDate",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.cranPackages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.cranPackages[].name",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.cranPackages[].repository",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.gitHubPackages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.gitHubPackages[].repository",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.gitHubPackages[].authToken",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.customUrlPackages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.r.bioConductorPackages",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environment.inferencingStackVersion",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environmentReference",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environmentReference.name",
        "2021-01-01",
        null,
      ],
      [
        "environmentImageRequest.environmentReference.version",
        "2021-01-01",
        null,
      ],
      [
        "location",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImageAssetInput = z.object({
  "id": z.string().describe("The Asset Id.").nullish(),
  "mimeType": z.string().describe("The mime type.").nullish(),
  "url": z.string().describe("The Url of the Asset.").nullish(),
  "unpack": z.boolean().describe("Whether the Asset is unpacked.").nullish(),
});

const DatasetReferenceInput = z.object({
  "name": z.string().describe("The name of the dataset reference.").nullish(),
  "id": z.string().describe("The id of the dataset reference.").nullish(),
});

const ContainerResourceRequirementsInput = z.object({
  "cpu": z.number().describe(
    "The minimum amount of CPU cores to be used by the container. More info:\nhttps://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/",
  ).nullish(),
  "cpuLimit": z.number().describe(
    "The maximum amount of CPU cores allowed to be used by the container. More info:\nhttps://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/",
  ).nullish(),
  "memoryInGB": z.number().describe(
    "The minimum amount of memory (in GB) to be used by the container. More info:\nhttps://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/",
  ).nullish(),
  "memoryInGBLimit": z.number().describe(
    "The maximum amount of memory (in GB) allowed to be used by the container. More info:\nhttps://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/",
  ).nullish(),
  "gpu": z.number().int().describe("The number of GPU cores in the container.")
    .nullish(),
  "fpga": z.number().int().describe(
    "The number of FPGA PCIE devices exposed to the container. Must be multiple of 2.",
  ).nullish(),
});

const ModelInput = z.object({
  "id": z.string().describe("The Model Id.").nullish(),
  "name": z.string().describe("The Model name."),
  "framework": z.string().describe("The Model framework.").nullish(),
  "frameworkVersion": z.string().describe("The Model framework version.")
    .nullish(),
  "version": z.number().int().describe(
    "The Model version assigned by Model Management Service.",
  ).nullish(),
  "datasets": z.array(DatasetReferenceInput).describe(
    "The list of datasets associated with the model.",
  ).nullish(),
  "url": z.string().describe("The URL of the Model. Usually a SAS URL."),
  "mimeType": z.string().describe(
    "The MIME type of Model content. For more details about MIME type, please open https://www.iana.org/assignments/media-types/media-types.xhtml",
  ),
  "description": z.string().describe("The Model description text.").nullish(),
  "createdTime": z.string().describe("The Model creation time (UTC).")
    .nullish(),
  "modifiedTime": z.string().describe("The Model last modified time (UTC).")
    .nullish(),
  "unpack": z.boolean().describe(
    "Indicates whether we need to unpack the Model during docker Image creation.",
  ).nullish(),
  "parentModelId": z.string().describe("The Parent Model Id.").nullish(),
  "runId": z.string().describe("The RunId that created this model.").nullish(),
  "experimentName": z.string().describe(
    "The name of the experiment where this model was created.",
  ).nullish(),
  "kvTags": z.record(z.string(), z.string().nullable()).describe(
    "The Model tag dictionary. Items are mutable.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The Model property dictionary. Properties are immutable.",
  ).nullish(),
  "derivedModelIds": z.array(z.string()).describe(
    "Models derived from this model",
  ).nullish(),
  "sampleInputData": z.string().describe(
    "Sample Input Data for the Model. A reference to a dataset in the workspace in the format aml://dataset/{datasetId}",
  ).nullish(),
  "sampleOutputData": z.string().describe(
    "Sample Output Data for the Model. A reference to a dataset in the workspace in the format aml://dataset/{datasetId}",
  ).nullish(),
  "resourceRequirements": ContainerResourceRequirementsInput.describe(
    "Resource requirements for the model",
  ).nullish(),
});

const SparkMavenPackageInput = z.object({
  "group": z.string().nullish(),
  "artifact": z.string().nullish(),
  "version": z.string().nullish(),
});

const RCranPackageInput = z.object({
  "name": z.string().describe("The package name.").nullish(),
  "repository": z.string().describe("The repository name.").nullish(),
});

const RGitHubPackageInput = z.object({
  "repository": z.string().describe(
    "Repository address in the format username/repo[/subdir][@ref|#pull].",
  ).nullish(),
  "authToken": z.string().meta({ sensitive: true }).describe(
    "Personal access token to install from a private repo",
  ).nullish(),
});

const ImageAssetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "mimeType": z.string().nullish(),
  "url": z.string().nullish(),
  "unpack": z.boolean().nullish(),
});

const DatasetReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
});

const ContainerResourceRequirementsCreate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "cpuLimit": z.number().nullish(),
  "memoryInGB": z.number().nullish(),
  "memoryInGBLimit": z.number().nullish(),
  "gpu": z.number().int().nullish(),
  "fpga": z.number().int().nullish(),
});

const ModelCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "framework": z.string().nullish(),
  "frameworkVersion": z.string().nullish(),
  "version": z.number().int().nullish(),
  "datasets": z.array(DatasetReferenceCreate).nullish(),
  "url": z.string().nullish(),
  "mimeType": z.string().nullish(),
  "description": z.string().nullish(),
  "createdTime": z.string().nullish(),
  "modifiedTime": z.string().nullish(),
  "unpack": z.boolean().nullish(),
  "parentModelId": z.string().nullish(),
  "runId": z.string().nullish(),
  "experimentName": z.string().nullish(),
  "kvTags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
  "derivedModelIds": z.array(z.string()).nullish(),
  "sampleInputData": z.string().nullish(),
  "sampleOutputData": z.string().nullish(),
  "resourceRequirements": ContainerResourceRequirementsCreate.nullish(),
});

const SparkMavenPackageCreate: z.ZodType = z.object({
  "group": z.string().nullish(),
  "artifact": z.string().nullish(),
  "version": z.string().nullish(),
});

const RCranPackageCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "repository": z.string().nullish(),
});

const RGitHubPackageCreate: z.ZodType = z.object({
  "repository": z.string().nullish(),
  "authToken": z.string().nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The clientId(aka appId) of the user assigned identity.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("The user assigned identities associated with the resource.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the sku").nullish(),
  "tier": z.string().describe("Tier of the sku like Basic or Enterprise")
    .nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe(
    "An identifier for the identity that created the resource",
  ).nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC)")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "An identifier for the identity that last modified the resource",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const ErrorDetail = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
});

const ErrorResponse = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
  "target": z.string().describe("The target of the particular error").nullish(),
  "details": z.array(ErrorDetail).describe("An array of error detail objects.")
    .nullish(),
});

const ServiceResponseBase = z.looseObject({
  "description": z.string().describe("The service description.").nullish(),
  "kvTags": z.record(z.string(), z.string().nullable()).describe(
    "The service tag dictionary. Tags are mutable.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The service property dictionary. Properties are immutable.",
  ).nullish(),
  "state": z.string().describe("The current state of the service.").nullish(),
  "error": z.looseObject({
    "error": ErrorResponse.describe("The error response.").nullish(),
  }).describe("The error details.").nullish(),
  "computeType": z.string().describe(
    "The compute environment type for the service.",
  ).nullish(),
  "deploymentType": z.string().describe("The deployment type for the service.")
    .nullish(),
});

const ServiceResource = z.looseObject({
  "id": z.string().describe("Specifies the resource ID.").nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("The sku of the workspace.").nullish(),
  "systemData": SystemData.describe("Read only system data").nullish(),
  "properties": ServiceResponseBase.describe("Service properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "description": z.string().nullish(),
    "kvTags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "keys": z.object({
      "primaryKey": z.string().nullish(),
      "secondaryKey": z.string().nullish(),
    }).nullish(),
    "computeType": z.literal("ACI"),
    "environmentImageRequest": z.object({
      "driverProgram": z.string().nullish(),
      "assets": z.array(ImageAssetCreate).nullish(),
      "modelIds": z.array(z.string()).nullish(),
      "models": z.array(ModelCreate).nullish(),
      "environment": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
        "python": z.object({
          "interpreterPath": z.string().nullish(),
          "userManagedDependencies": z.boolean().nullish(),
          "condaDependencies": z.unknown().nullish(),
          "baseCondaEnvironment": z.string().nullish(),
        }).nullish(),
        "environmentVariables": z.record(z.string(), z.string().nullable())
          .nullish(),
        "docker": z.object({
          "baseImage": z.string().nullish(),
          "baseDockerfile": z.string().nullish(),
          "baseImageRegistry": z.object({
            "address": z.string().nullish(),
            "username": z.string().nullish(),
            "password": z.string().nullish(),
          }).nullish(),
        }).nullish(),
        "spark": z.object({
          "repositories": z.array(z.string()).nullish(),
          "packages": z.array(SparkMavenPackageCreate).nullish(),
          "precachePackages": z.boolean().nullish(),
        }).nullish(),
        "r": z.object({
          "rVersion": z.string().nullish(),
          "userManaged": z.boolean().nullish(),
          "rscriptPath": z.string().nullish(),
          "snapshotDate": z.string().nullish(),
          "cranPackages": z.array(RCranPackageCreate).nullish(),
          "gitHubPackages": z.array(RGitHubPackageCreate).nullish(),
          "customUrlPackages": z.array(z.string()).nullish(),
          "bioConductorPackages": z.array(z.string()).nullish(),
        }).nullish(),
        "inferencingStackVersion": z.string().nullish(),
      }).nullish(),
      "environmentReference": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
      }).nullish(),
    }).nullish(),
    "location": z.string().nullish(),
    "containerResourceRequirements": ContainerResourceRequirementsCreate
      .nullish(),
    "authEnabled": z.boolean().nullish(),
    "sslEnabled": z.boolean().nullish(),
    "appInsightsEnabled": z.boolean().nullish(),
    "dataCollection": z.object({
      "eventHubEnabled": z.boolean().nullish(),
      "storageEnabled": z.boolean().nullish(),
    }).nullish(),
    "sslCertificate": z.string().nullish(),
    "sslKey": z.string().nullish(),
    "cname": z.string().nullish(),
    "dnsNameLabel": z.string().nullish(),
    "vnetConfiguration": z.object({
      "vnetName": z.string().nullish(),
      "subnetName": z.string().nullish(),
    }).nullish(),
    "encryptionProperties": z.object({
      "vaultBaseUrl": z.string().nullish(),
      "keyName": z.string().nullish(),
      "keyVersion": z.string().nullish(),
    }).nullish(),
  }),
  z.object({
    "description": z.string().nullish(),
    "kvTags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "keys": z.object({
      "primaryKey": z.string().nullish(),
      "secondaryKey": z.string().nullish(),
    }).nullish(),
    "computeType": z.literal("Custom"),
    "environmentImageRequest": z.object({
      "driverProgram": z.string().nullish(),
      "assets": z.array(ImageAssetCreate).nullish(),
      "modelIds": z.array(z.string()).nullish(),
      "models": z.array(ModelCreate).nullish(),
      "environment": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
        "python": z.object({
          "interpreterPath": z.string().nullish(),
          "userManagedDependencies": z.boolean().nullish(),
          "condaDependencies": z.unknown().nullish(),
          "baseCondaEnvironment": z.string().nullish(),
        }).nullish(),
        "environmentVariables": z.record(z.string(), z.string().nullable())
          .nullish(),
        "docker": z.object({
          "baseImage": z.string().nullish(),
          "baseDockerfile": z.string().nullish(),
          "baseImageRegistry": z.object({
            "address": z.string().nullish(),
            "username": z.string().nullish(),
            "password": z.string().nullish(),
          }).nullish(),
        }).nullish(),
        "spark": z.object({
          "repositories": z.array(z.string()).nullish(),
          "packages": z.array(SparkMavenPackageCreate).nullish(),
          "precachePackages": z.boolean().nullish(),
        }).nullish(),
        "r": z.object({
          "rVersion": z.string().nullish(),
          "userManaged": z.boolean().nullish(),
          "rscriptPath": z.string().nullish(),
          "snapshotDate": z.string().nullish(),
          "cranPackages": z.array(RCranPackageCreate).nullish(),
          "gitHubPackages": z.array(RGitHubPackageCreate).nullish(),
          "customUrlPackages": z.array(z.string()).nullish(),
          "bioConductorPackages": z.array(z.string()).nullish(),
        }).nullish(),
        "inferencingStackVersion": z.string().nullish(),
      }).nullish(),
      "environmentReference": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
      }).nullish(),
    }).nullish(),
    "location": z.string().nullish(),
    "isDefault": z.boolean().nullish(),
    "trafficPercentile": z.number().nullish(),
    "type": z.string().nullish(),
  }),
  z.object({
    "description": z.string().nullish(),
    "kvTags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "keys": z.object({
      "primaryKey": z.string().nullish(),
      "secondaryKey": z.string().nullish(),
    }).nullish(),
    "computeType": z.literal("AKS"),
    "environmentImageRequest": z.object({
      "driverProgram": z.string().nullish(),
      "assets": z.array(ImageAssetCreate).nullish(),
      "modelIds": z.array(z.string()).nullish(),
      "models": z.array(ModelCreate).nullish(),
      "environment": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
        "python": z.object({
          "interpreterPath": z.string().nullish(),
          "userManagedDependencies": z.boolean().nullish(),
          "condaDependencies": z.unknown().nullish(),
          "baseCondaEnvironment": z.string().nullish(),
        }).nullish(),
        "environmentVariables": z.record(z.string(), z.string().nullable())
          .nullish(),
        "docker": z.object({
          "baseImage": z.string().nullish(),
          "baseDockerfile": z.string().nullish(),
          "baseImageRegistry": z.object({
            "address": z.string().nullish(),
            "username": z.string().nullish(),
            "password": z.string().nullish(),
          }).nullish(),
        }).nullish(),
        "spark": z.object({
          "repositories": z.array(z.string()).nullish(),
          "packages": z.array(SparkMavenPackageCreate).nullish(),
          "precachePackages": z.boolean().nullish(),
        }).nullish(),
        "r": z.object({
          "rVersion": z.string().nullish(),
          "userManaged": z.boolean().nullish(),
          "rscriptPath": z.string().nullish(),
          "snapshotDate": z.string().nullish(),
          "cranPackages": z.array(RCranPackageCreate).nullish(),
          "gitHubPackages": z.array(RGitHubPackageCreate).nullish(),
          "customUrlPackages": z.array(z.string()).nullish(),
          "bioConductorPackages": z.array(z.string()).nullish(),
        }).nullish(),
        "inferencingStackVersion": z.string().nullish(),
      }).nullish(),
      "environmentReference": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
      }).nullish(),
    }).nullish(),
    "location": z.string().nullish(),
    "isDefault": z.boolean().nullish(),
    "trafficPercentile": z.number().nullish(),
    "type": z.string().nullish(),
    "numReplicas": z.number().int().nullish(),
    "dataCollection": z.object({
      "eventHubEnabled": z.boolean().nullish(),
      "storageEnabled": z.boolean().nullish(),
    }).nullish(),
    "computeName": z.string().nullish(),
    "appInsightsEnabled": z.boolean().nullish(),
    "autoScaler": z.object({
      "autoscaleEnabled": z.boolean().nullish(),
      "minReplicas": z.number().int().nullish(),
      "maxReplicas": z.number().int().nullish(),
      "targetUtilization": z.number().int().nullish(),
      "refreshPeriodInSeconds": z.number().int().nullish(),
    }).nullish(),
    "containerResourceRequirements": ContainerResourceRequirementsCreate
      .nullish(),
    "maxConcurrentRequestsPerContainer": z.number().int().nullish(),
    "maxQueueWaitMs": z.number().int().nullish(),
    "namespace": z.string().nullish(),
    "scoringTimeoutMs": z.number().int().nullish(),
    "authEnabled": z.boolean().nullish(),
    "livenessProbeRequirements": z.object({
      "failureThreshold": z.number().int().nullish(),
      "successThreshold": z.number().int().nullish(),
      "timeoutSeconds": z.number().int().nullish(),
      "periodSeconds": z.number().int().nullish(),
      "initialDelaySeconds": z.number().int().nullish(),
    }).nullish(),
    "aadAuthEnabled": z.boolean().nullish(),
  }),
  z.object({
    "description": z.string().nullish(),
    "kvTags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "keys": z.object({
      "primaryKey": z.string().nullish(),
      "secondaryKey": z.string().nullish(),
    }).nullish(),
    "computeType": z.string().nullish(),
    "environmentImageRequest": z.object({
      "driverProgram": z.string().nullish(),
      "assets": z.array(ImageAssetCreate).nullish(),
      "modelIds": z.array(z.string()).nullish(),
      "models": z.array(ModelCreate).nullish(),
      "environment": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
        "python": z.object({
          "interpreterPath": z.string().nullish(),
          "userManagedDependencies": z.boolean().nullish(),
          "condaDependencies": z.unknown().nullish(),
          "baseCondaEnvironment": z.string().nullish(),
        }).nullish(),
        "environmentVariables": z.record(z.string(), z.string().nullable())
          .nullish(),
        "docker": z.object({
          "baseImage": z.string().nullish(),
          "baseDockerfile": z.string().nullish(),
          "baseImageRegistry": z.object({
            "address": z.string().nullish(),
            "username": z.string().nullish(),
            "password": z.string().nullish(),
          }).nullish(),
        }).nullish(),
        "spark": z.object({
          "repositories": z.array(z.string()).nullish(),
          "packages": z.array(SparkMavenPackageCreate).nullish(),
          "precachePackages": z.boolean().nullish(),
        }).nullish(),
        "r": z.object({
          "rVersion": z.string().nullish(),
          "userManaged": z.boolean().nullish(),
          "rscriptPath": z.string().nullish(),
          "snapshotDate": z.string().nullish(),
          "cranPackages": z.array(RCranPackageCreate).nullish(),
          "gitHubPackages": z.array(RGitHubPackageCreate).nullish(),
          "customUrlPackages": z.array(z.string()).nullish(),
          "bioConductorPackages": z.array(z.string()).nullish(),
        }).nullish(),
        "inferencingStackVersion": z.string().nullish(),
      }).nullish(),
      "environmentReference": z.object({
        "name": z.string().nullish(),
        "version": z.string().nullish(),
      }).nullish(),
    }).nullish(),
    "location": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["computeType"];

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
  "name": z.string().describe(
    "Name of the workspace-service (path parameter serviceName).",
  ).optional(),
  "description": z.string().describe("The description of the service.")
    .nullish(),
  "kvTags": z.record(z.string(), z.string().nullable()).describe(
    "The service tag dictionary. Tags are mutable.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The service properties dictionary. Properties are immutable.",
  ).nullish(),
  "keys": z.object({
    "primaryKey": z.string().meta({ sensitive: true }).describe(
      "The primary key.",
    ).nullish(),
    "secondaryKey": z.string().meta({ sensitive: true }).describe(
      "The secondary key.",
    ).nullish(),
  }).describe("The authentication keys.").nullish(),
  "computeType": z.string().describe(
    "The compute environment type for the service. Known values: ACI, AKS.",
  ).nullish(),
  "environmentImageRequest": z.object({
    "driverProgram": z.string().describe("The name of the driver file.")
      .nullish(),
    "assets": z.array(ImageAssetInput).describe("The list of assets.")
      .nullish(),
    "modelIds": z.array(z.string()).describe("The list of model Ids.")
      .nullish(),
    "models": z.array(ModelInput).describe("The list of models.").nullish(),
    "environment": z.object({
      "name": z.string().describe("The name of the environment.").nullish(),
      "version": z.string().describe("The environment version.").nullish(),
      "python": z.object({
        "interpreterPath": z.string().describe(
          "The python interpreter path to use if an environment build is not required. The path specified gets used to call the user script.",
        ).nullish(),
        "userManagedDependencies": z.boolean().describe(
          "True means that AzureML reuses an existing python environment; False means that AzureML will create a python environment based on the Conda dependencies specification.",
        ).nullish(),
        "condaDependencies": z.unknown().describe(
          "A JObject containing Conda dependencies.",
        ).nullish(),
        "baseCondaEnvironment": z.string().nullish(),
      }).describe("Settings for a Python environment.").nullish(),
      "environmentVariables": z.record(z.string(), z.string().nullable())
        .describe(
          "Definition of environment variables to be defined in the environment.",
        ).nullish(),
      "docker": z.object({
        "baseImage": z.string().describe(
          "Base image used for Docker-based runs. Mutually exclusive with BaseDockerfile.",
        ).nullish(),
        "baseDockerfile": z.string().describe(
          "Base Dockerfile used for Docker-based runs. Mutually exclusive with BaseImage.",
        ).nullish(),
        "baseImageRegistry": z.object({
          "address": z.string().nullish(),
          "username": z.string().meta({ sensitive: true }).nullish(),
          "password": z.string().meta({ sensitive: true }).nullish(),
        }).describe("Image registry that contains the base image.").nullish(),
      }).describe("The definition of a Docker container.").nullish(),
      "spark": z.object({
        "repositories": z.array(z.string()).describe(
          "The list of spark repositories.",
        ).nullish(),
        "packages": z.array(SparkMavenPackageInput).describe(
          "The Spark packages to use.",
        ).nullish(),
        "precachePackages": z.boolean().describe(
          "Whether to precache the packages.",
        ).nullish(),
      }).describe("The configuration for a Spark environment.").nullish(),
      "r": z.object({
        "rVersion": z.string().describe("The version of R to be installed")
          .nullish(),
        "userManaged": z.boolean().describe(
          "Indicates whether the environment is managed by user or by AzureML.",
        ).nullish(),
        "rscriptPath": z.string().describe(
          "The Rscript path to use if an environment build is not required.\r\nThe path specified gets used to call the user script.",
        ).nullish(),
        "snapshotDate": z.string().describe(
          'Date of MRAN snapshot to use in YYYY-MM-DD format, e.g. "2019-04-17"',
        ).nullish(),
        "cranPackages": z.array(RCranPackageInput).describe(
          "The CRAN packages to use.",
        ).nullish(),
        "gitHubPackages": z.array(RGitHubPackageInput).describe(
          "The packages directly from GitHub.",
        ).nullish(),
        "customUrlPackages": z.array(z.string()).describe(
          "The packages from custom urls.",
        ).nullish(),
        "bioConductorPackages": z.array(z.string()).describe(
          "The packages from Bioconductor.",
        ).nullish(),
      }).describe("Settings for a R environment.").nullish(),
      "inferencingStackVersion": z.string().describe(
        'The inferencing stack version added to the image. To avoid adding an inferencing stack, do not set this value. Valid values: "latest".',
      ).nullish(),
    }).describe("The details of the AZURE ML environment.").nullish(),
    "environmentReference": z.object({
      "name": z.string().describe("Name of the environment.").nullish(),
      "version": z.string().describe("Version of the environment.").nullish(),
    }).describe("The unique identifying details of the AZURE ML environment.")
      .nullish(),
  }).describe("The Environment, models and assets needed for inferencing.")
    .nullish(),
  "location": z.string().describe("The name of the Azure location/region.")
    .nullish(),
  "containerResourceRequirements": ContainerResourceRequirementsInput.describe(
    "The container resource requirements.",
  ).nullish(),
  "authEnabled": z.boolean().describe(
    "Whether or not authentication is enabled on the service.",
  ).nullish(),
  "sslEnabled": z.boolean().describe("Whether or not SSL is enabled.")
    .nullish(),
  "appInsightsEnabled": z.boolean().describe(
    "Whether or not Application Insights is enabled.",
  ).nullish(),
  "dataCollection": z.object({
    "eventHubEnabled": z.boolean().describe(
      "Option for enabling/disabling Event Hub.",
    ).nullish(),
    "storageEnabled": z.boolean().describe(
      "Option for enabling/disabling storage.",
    ).nullish(),
  }).describe("Details of the data collection options specified.").nullish(),
  "sslCertificate": z.string().describe(
    "The public SSL certificate in PEM format to use if SSL is enabled.",
  ).nullish(),
  "sslKey": z.string().describe(
    "The public SSL key in PEM format for the certificate.",
  ).nullish(),
  "cname": z.string().describe("The CName for the service.").nullish(),
  "dnsNameLabel": z.string().describe("The Dns label for the service.")
    .nullish(),
  "vnetConfiguration": z.object({
    "vnetName": z.string().describe("The name of the virtual network.")
      .nullish(),
    "subnetName": z.string().describe("The name of the virtual network subnet.")
      .nullish(),
  }).describe("The virtual network configuration.").nullish(),
  "encryptionProperties": z.object({
    "vaultBaseUrl": z.string().describe("vault base Url"),
    "keyName": z.string().describe("Encryption Key name"),
    "keyVersion": z.string().describe("Encryption Key Version"),
  }).describe("The encryption properties.").nullish(),
  "isDefault": z.boolean().describe("Is this the default variant.").nullish(),
  "trafficPercentile": z.number().describe(
    "The amount of traffic variant receives.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the variant. Known values: Control, Treatment.",
  ).nullish(),
  "numReplicas": z.number().int().describe(
    "The number of replicas on the cluster.",
  ).nullish(),
  "computeName": z.string().describe("The name of the compute resource.")
    .nullish(),
  "autoScaler": z.object({
    "autoscaleEnabled": z.boolean().describe(
      "Option to enable/disable auto scaling.",
    ).nullish(),
    "minReplicas": z.number().int().describe(
      "The minimum number of replicas to scale down to.",
    ).nullish(),
    "maxReplicas": z.number().int().describe(
      "The maximum number of replicas in the cluster.",
    ).nullish(),
    "targetUtilization": z.number().int().describe(
      "The target utilization percentage to use for determining whether to scale the cluster.",
    ).nullish(),
    "refreshPeriodInSeconds": z.number().int().describe(
      "The amount of seconds to wait between auto scale updates.",
    ).nullish(),
  }).describe("The auto scaler properties.").nullish(),
  "maxConcurrentRequestsPerContainer": z.number().int().describe(
    "The maximum number of concurrent requests per container.",
  ).nullish(),
  "maxQueueWaitMs": z.number().int().describe(
    "Maximum time a request will wait in the queue (in milliseconds). After this time, the service will return 503 (Service Unavailable)",
  ).nullish(),
  "namespace": z.string().describe("Kubernetes namespace for the service.")
    .nullish(),
  "scoringTimeoutMs": z.number().int().describe(
    "The scoring timeout in milliseconds.",
  ).nullish(),
  "livenessProbeRequirements": z.object({
    "failureThreshold": z.number().int().describe(
      "The number of failures to allow before returning an unhealthy status.",
    ).nullish(),
    "successThreshold": z.number().int().describe(
      "The number of successful probes before returning a healthy status.",
    ).nullish(),
    "timeoutSeconds": z.number().int().describe("The probe timeout in seconds.")
      .nullish(),
    "periodSeconds": z.number().int().describe(
      "The length of time between probes in seconds.",
    ).nullish(),
    "initialDelaySeconds": z.number().int().describe(
      "The delay before the first probe in seconds.",
    ).nullish(),
  }).describe("The liveness probe requirements.").nullish(),
  "aadAuthEnabled": z.boolean().describe(
    "Whether or not AAD authentication is enabled.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/services. Registered at `@swamp/azure/machinelearningservices/workspace-service`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-service",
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
        "Microsoft.MachineLearningServices/workspaces/services as last read from Azure",
      schema: ServiceResource,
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
      description: "A workspace-service found by list, named from its ARM ID",
      schema: ServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Service by name.",
      arguments: z.object({
        "expand": z.boolean().describe("Set to True to include Model details.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-service is gone.",
      arguments: z.object({
        "expand": z.boolean().describe("Set to True to include Model details.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a specific Service..",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-service resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "modelId": z.string().describe("The Model Id.").optional(),
        "modelName": z.string().describe("The Model name.").optional(),
        "tag": z.string().describe("The object tag.").optional(),
        "tags": z.string().describe(
          "A set of tags with which to filter the returned services. It is a comma separated string of tags key or tags key=value Example: tagKey1,tagKey2,tagKey3=value3 .",
        ).optional(),
        "propertiesArg": z.string().describe(
          "A set of properties with which to filter the returned services. It is a comma separated string of properties key and/or properties key=value Example: propKey1,propKey2,propKey3=value3 .",
        ).optional(),
        "runId": z.string().describe("runId for model associated with service.")
          .optional(),
        "expand": z.boolean().describe("Set to True to include Model details.")
          .optional(),
        "orderby": z.string().describe(
          "The option to order the response. Known values: CreatedAtDesc, CreatedAtAsc, UpdatedAtDesc, UpdatedAtAsc.",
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
  },
};
