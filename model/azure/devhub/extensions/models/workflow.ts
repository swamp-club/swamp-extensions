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

// Auto-generated extension model for @swamp/azure/devhub/workflow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevHub/workflows.
 *
 * Resource representation of a workflow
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows",
    "lro": false,
    "query": [
      {
        "arg": "managedClusterResource",
        "wire": "managedClusterResource",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/workflows",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevHub",
    "resourceType": "workflows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/workflows/{workflowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01-preview",
        null,
      ],
      [
        "tags",
        "2023-08-01",
        null,
      ],
      [
        "location",
        "2023-08-01",
        null,
      ],
      [
        "properties",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.repositoryOwner",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.repositoryName",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.branchName",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.dockerfile",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.dockerBuildContext",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties.manifestType",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties.kubeManifestLocations",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties.helmChartPath",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties.helmValues",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.deploymentProperties.overrides",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.namespace",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.acr",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.acr.acrSubscriptionId",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.acr.acrResourceGroup",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.acr.acrRegistryName",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.acr.acrRepositoryName",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.oidcCredentials",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.oidcCredentials.azureClientId",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.oidcCredentials.azureTenantId",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.aksResourceId",
        "2023-08-01",
        null,
      ],
      [
        "properties.githubWorkflowProfile.lastWorkflowRun",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.generationLanguage",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.languageVersion",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.builderVersion",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.port",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.appName",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.dockerfileOutputDirectory",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.manifestOutputDirectory",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.dockerfileGenerationMode",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.manifestGenerationMode",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.manifestType",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.imageName",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.namespace",
        "2023-08-01",
        null,
      ],
      [
        "properties.artifactGenerationProperties.imageTag",
        "2023-08-01",
        null,
      ],
      [
        "properties.azurePipelineProfile",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository.repositoryOwner",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository.repositoryName",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository.branchName",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository.adoOrganization",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.repository.projectName",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.armServiceConnection",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.build",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.build.dockerfile",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.build.dockerBuildContext",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment.manifestType",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment.kubeManifestLocations",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment.helmChartPath",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment.helmValues",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.deployment.overrides",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.namespace",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.acr",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.clusterId",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.pullRequest",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.azurePipelineProfile.lastWorkflowRun",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.repositoryProvider",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.workflowTemplate",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.workflowTemplate.templateId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.workflowTemplate.destination",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.workflowTemplate.parameters",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.deploymentTemplate",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.deploymentTemplate.templateId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.deploymentTemplate.destination",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.deploymentTemplate.parameters",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.dockerfileTemplate",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.dockerfileTemplate.templateId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.dockerfileTemplate.destination",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.dockerfileTemplate.parameters",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.manifestTemplates",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.manifestTemplates[].templateId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.manifestTemplates[].destination",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.manifestTemplates[].parameters",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.repository",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.repository.repositoryOwner",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.repository.repositoryName",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.repository.branchName",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.oidcCredentials",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.oidcCredentials.azureClientId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.gitHubProviderProfile.oidcCredentials.azureTenantId",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository.repositoryOwner",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository.repositoryName",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository.branchName",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository.adoOrganization",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.repository.projectName",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.adoProviderProfile.armServiceConnection",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.pullRequest",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.templateWorkflowProfile.lastWorkflowRun",
        "2025-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeploymentInput = z.object({
  "manifestType": z.string().describe(
    "Determines the type of manifests within the repository. Known values: helm, kube, kustomize.",
  ).nullish(),
  "kubeManifestLocations": z.array(z.string()).nullish(),
  "helmChartPath": z.string().describe(
    "Helm chart directory path in repository.",
  ).nullish(),
  "helmValues": z.string().describe(
    "Helm Values.yaml file location in repository.",
  ).nullish(),
  "overrides": z.record(z.string(), z.string().nullable()).describe(
    "Manifest override values.",
  ).nullish(),
});

const ACRInput = z.object({
  "acrSubscriptionId": z.string().describe("ACR subscription id").nullish(),
  "acrResourceGroup": z.string().describe("ACR resource group").nullish(),
  "acrRegistryName": z.string().describe("ACR registry").nullish(),
  "acrRepositoryName": z.string().describe("ACR repository").nullish(),
});

const GitHubWorkflowProfileOidcCredentialsInput = z.object({
  "azureClientId": z.string().describe("Azure Application Client ID").nullish(),
  "azureTenantId": z.string().describe("Azure Directory (tenant) ID").nullish(),
});

const WorkflowRunInput = z.object({});

const GitHubWorkflowProfileInput = z.object({
  "repositoryOwner": z.string().describe("Repository Owner").nullish(),
  "repositoryName": z.string().describe("Repository Name").nullish(),
  "branchName": z.string().describe("Repository Branch Name").nullish(),
  "dockerfile": z.string().describe(
    "Path to the Dockerfile within the repository.",
  ).nullish(),
  "dockerBuildContext": z.string().describe(
    "Path to Dockerfile Build Context within the repository.",
  ).nullish(),
  "deploymentProperties": DeploymentInput.describe(
    "Deployment details of the repository associated with the workflow.",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace the application is deployed to.",
  ).nullish(),
  "acr": ACRInput.describe("Information on the azure container registry")
    .nullish(),
  "oidcCredentials": GitHubWorkflowProfileOidcCredentialsInput.describe(
    "The fields needed for OIDC with GitHub.",
  ).nullish(),
  "aksResourceId": z.string().describe(
    "The Azure Kubernetes Cluster Resource the application will be deployed to.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRunInput.nullish(),
});

const ArtifactGenerationPropertiesInput = z.object({
  "generationLanguage": z.string().describe(
    "The programming language used. Known values: clojure, csharp, erlang, go, gomodule, gradle, java, javascript, php, python, ruby, rust, swift.",
  ).nullish(),
  "languageVersion": z.string().describe(
    "The version of the language image used for execution in the generated dockerfile.",
  ).nullish(),
  "builderVersion": z.string().describe(
    "The version of the language image used for building the code in the generated dockerfile.",
  ).nullish(),
  "port": z.string().describe("The port the application is exposed on.")
    .nullish(),
  "appName": z.string().describe("The name of the app.").nullish(),
  "dockerfileOutputDirectory": z.string().describe(
    "The directory to output the generated Dockerfile to.",
  ).nullish(),
  "manifestOutputDirectory": z.string().describe(
    "The directory to output the generated manifests to.",
  ).nullish(),
  "dockerfileGenerationMode": z.string().describe(
    "The mode of generation to be used for generating Dockerfiles. Known values: enabled, disabled.",
  ).nullish(),
  "manifestGenerationMode": z.string().describe(
    "The mode of generation to be used for generating Manifest. Known values: enabled, disabled.",
  ).nullish(),
  "manifestType": z.string().describe(
    "Determines the type of manifests to be generated. Known values: helm, kube.",
  ).nullish(),
  "imageName": z.string().describe("The name of the image to be generated.")
    .nullish(),
  "namespace": z.string().describe(
    "The namespace to deploy the application to.",
  ).nullish(),
  "imageTag": z.string().describe("The tag to apply to the generated image.")
    .nullish(),
});

const ADORepositoryInput = z.object({
  "repositoryOwner": z.string().describe(
    "The owner of the repository the workflow is associated with.",
  ).nullish(),
  "repositoryName": z.string().describe(
    "The name of the repository the workflow is associated with.",
  ).nullish(),
  "branchName": z.string().describe(
    "The name of the branch the workflow is associated with.",
  ).nullish(),
  "adoOrganization": z.string().describe(
    "The name of the Azure DevOps organization the pipeline is associated with.",
  ).nullish(),
  "projectName": z.string().describe(
    "The name of the project the pipeline is associated with.",
  ).nullish(),
});

const BuildInput = z.object({
  "dockerfile": z.string().describe(
    "Path to the Dockerfile within the repository.",
  ).nullish(),
  "dockerBuildContext": z.string().describe(
    "Path to Dockerfile Build Context within the repository.",
  ).nullish(),
});

const PullRequestInput = z.object({});

const AzurePipelineProfileInput = z.object({
  "repository": ADORepositoryInput.describe(
    "Details of the ADO repository associated with the workflow.",
  ).nullish(),
  "armServiceConnection": z.string().describe(
    "The name of the ARM Service Connection the pipeline is associated with.",
  ).nullish(),
  "build": BuildInput.describe(
    "Build details of the repository associated with the workflow.",
  ).nullish(),
  "deployment": DeploymentInput.describe(
    "Deployment details of the repository associated with the workflow.",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace the application is deployed to.",
  ).nullish(),
  "acr": z.string().describe(
    "Resource identifier for azure container registry repository associated with the workflow.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The Azure Kubernetes Cluster Resource the application will be deployed to.",
  ).nullish(),
  "pullRequest": PullRequestInput.describe(
    "Details of the pull request containing the workflow.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRunInput.nullish(),
});

const TemplateReferenceInput = z.object({
  "templateId": z.string().describe("The versioned template arm resource id.")
    .nullish(),
  "destination": z.string().describe("destination for template creation")
    .nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "parameters for template creation",
  ).nullish(),
});

const GitHubRepositoryInput = z.object({
  "repositoryOwner": z.string().describe(
    "The owner of the repository the workflow is associated with.",
  ).nullish(),
  "repositoryName": z.string().describe(
    "The name of the repository the workflow is associated with.",
  ).nullish(),
  "branchName": z.string().describe(
    "The name of the branch the workflow is associated with.",
  ).nullish(),
});

const OidcCredentialsInput = z.object({
  "azureClientId": z.string().describe("Azure Application Client ID").nullish(),
  "azureTenantId": z.string().describe("Azure Directory (tenant) ID").nullish(),
});

const GitHubProviderProfileInput = z.object({
  "repository": GitHubRepositoryInput.describe(
    "Details of the GitHub repository associated with the workflow.",
  ).nullish(),
  "oidcCredentials": OidcCredentialsInput.describe(
    "The fields needed for OIDC with GitHub.",
  ).nullish(),
});

const ADOProviderProfileInput = z.object({
  "repository": ADORepositoryInput.describe(
    "Details of the ADO repository associated with the workflow.",
  ).nullish(),
  "armServiceConnection": z.string().describe(
    "The name of the ARM Service Connection the pipeline is associated with.",
  ).nullish(),
});

const TemplateWorkflowProfileInput = z.object({
  "repositoryProvider": z.string().describe(
    "The status of the Pull Request submitted against the users repository. Known values: github, ado.",
  ).nullish(),
  "workflowTemplate": TemplateReferenceInput.describe(
    "The properties of ADO OAuth.",
  ).nullish(),
  "deploymentTemplate": TemplateReferenceInput.describe(
    "The properties of ADO OAuth.",
  ).nullish(),
  "dockerfileTemplate": TemplateReferenceInput.describe(
    "The properties of ADO OAuth.",
  ).nullish(),
  "manifestTemplates": z.array(TemplateReferenceInput).nullish(),
  "gitHubProviderProfile": GitHubProviderProfileInput.describe(
    "Details of the GitHub repository and credentials associated with the workflow.",
  ).nullish(),
  "adoProviderProfile": ADOProviderProfileInput.describe(
    "Details of the GitHub repository associated with the workflow.",
  ).nullish(),
  "pullRequest": PullRequestInput.describe(
    "Details of the pull request containing the workflow.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRunInput.nullish(),
});

const WorkflowPropertiesInput = z.object({
  "githubWorkflowProfile": GitHubWorkflowProfileInput.describe(
    "Profile of a github workflow.",
  ).nullish(),
  "artifactGenerationProperties": ArtifactGenerationPropertiesInput.describe(
    "Properties for generating artifacts like dockerfile and manifests.",
  ).nullish(),
  "azurePipelineProfile": AzurePipelineProfileInput.describe(
    "Profile of an azure pipeline.",
  ).nullish(),
  "templateWorkflowProfile": TemplateWorkflowProfileInput.describe(
    "Profile of an template workflow.",
  ).nullish(),
});

const DeploymentCreate: z.ZodType = z.object({
  "manifestType": z.string().nullish(),
  "kubeManifestLocations": z.array(z.string()).nullish(),
  "helmChartPath": z.string().nullish(),
  "helmValues": z.string().nullish(),
  "overrides": z.record(z.string(), z.string().nullable()).nullish(),
});

const ACRCreate: z.ZodType = z.object({
  "acrSubscriptionId": z.string().nullish(),
  "acrResourceGroup": z.string().nullish(),
  "acrRegistryName": z.string().nullish(),
  "acrRepositoryName": z.string().nullish(),
});

const GitHubWorkflowProfileOidcCredentialsCreate: z.ZodType = z.object({
  "azureClientId": z.string().nullish(),
  "azureTenantId": z.string().nullish(),
});

const WorkflowRunCreate: z.ZodType = z.object({});

const GitHubWorkflowProfileCreate: z.ZodType = z.object({
  "repositoryOwner": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "branchName": z.string().nullish(),
  "dockerfile": z.string().nullish(),
  "dockerBuildContext": z.string().nullish(),
  "deploymentProperties": DeploymentCreate.nullish(),
  "namespace": z.string().nullish(),
  "acr": ACRCreate.nullish(),
  "oidcCredentials": GitHubWorkflowProfileOidcCredentialsCreate.nullish(),
  "aksResourceId": z.string().nullish(),
  "lastWorkflowRun": WorkflowRunCreate.nullish(),
});

const ArtifactGenerationPropertiesCreate: z.ZodType = z.object({
  "generationLanguage": z.string().nullish(),
  "languageVersion": z.string().nullish(),
  "builderVersion": z.string().nullish(),
  "port": z.string().nullish(),
  "appName": z.string().nullish(),
  "dockerfileOutputDirectory": z.string().nullish(),
  "manifestOutputDirectory": z.string().nullish(),
  "dockerfileGenerationMode": z.string().nullish(),
  "manifestGenerationMode": z.string().nullish(),
  "manifestType": z.string().nullish(),
  "imageName": z.string().nullish(),
  "namespace": z.string().nullish(),
  "imageTag": z.string().nullish(),
});

const ADORepositoryCreate: z.ZodType = z.object({
  "repositoryOwner": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "branchName": z.string().nullish(),
  "adoOrganization": z.string().nullish(),
  "projectName": z.string().nullish(),
});

const BuildCreate: z.ZodType = z.object({
  "dockerfile": z.string().nullish(),
  "dockerBuildContext": z.string().nullish(),
});

const PullRequestCreate: z.ZodType = z.object({});

const AzurePipelineProfileCreate: z.ZodType = z.object({
  "repository": ADORepositoryCreate.nullish(),
  "armServiceConnection": z.string().nullish(),
  "build": BuildCreate.nullish(),
  "deployment": DeploymentCreate.nullish(),
  "namespace": z.string().nullish(),
  "acr": z.string().nullish(),
  "clusterId": z.string().nullish(),
  "pullRequest": PullRequestCreate.nullish(),
  "lastWorkflowRun": WorkflowRunCreate.nullish(),
});

const TemplateReferenceCreate: z.ZodType = z.object({
  "templateId": z.string().nullish(),
  "destination": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const GitHubRepositoryCreate: z.ZodType = z.object({
  "repositoryOwner": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "branchName": z.string().nullish(),
});

const OidcCredentialsCreate: z.ZodType = z.object({
  "azureClientId": z.string().nullish(),
  "azureTenantId": z.string().nullish(),
});

const GitHubProviderProfileCreate: z.ZodType = z.object({
  "repository": GitHubRepositoryCreate.nullish(),
  "oidcCredentials": OidcCredentialsCreate.nullish(),
});

const ADOProviderProfileCreate: z.ZodType = z.object({
  "repository": ADORepositoryCreate.nullish(),
  "armServiceConnection": z.string().nullish(),
});

const TemplateWorkflowProfileCreate: z.ZodType = z.object({
  "repositoryProvider": z.string().nullish(),
  "workflowTemplate": TemplateReferenceCreate.nullish(),
  "deploymentTemplate": TemplateReferenceCreate.nullish(),
  "dockerfileTemplate": TemplateReferenceCreate.nullish(),
  "manifestTemplates": z.array(TemplateReferenceCreate).nullish(),
  "gitHubProviderProfile": GitHubProviderProfileCreate.nullish(),
  "adoProviderProfile": ADOProviderProfileCreate.nullish(),
  "pullRequest": PullRequestCreate.nullish(),
  "lastWorkflowRun": WorkflowRunCreate.nullish(),
});

const WorkflowPropertiesCreate: z.ZodType = z.object({
  "githubWorkflowProfile": GitHubWorkflowProfileCreate.nullish(),
  "artifactGenerationProperties": ArtifactGenerationPropertiesCreate.nullish(),
  "azurePipelineProfile": AzurePipelineProfileCreate.nullish(),
  "templateWorkflowProfile": TemplateWorkflowProfileCreate.nullish(),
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

const Deployment = z.looseObject({
  "manifestType": z.string().describe(
    "Determines the type of manifests within the repository.",
  ).nullish(),
  "kubeManifestLocations": z.array(z.string()).nullish(),
  "helmChartPath": z.string().describe(
    "Helm chart directory path in repository.",
  ).nullish(),
  "helmValues": z.string().describe(
    "Helm Values.yaml file location in repository.",
  ).nullish(),
  "overrides": z.record(z.string(), z.string().nullable()).describe(
    "Manifest override values.",
  ).nullish(),
});

const ACR = z.looseObject({
  "acrSubscriptionId": z.string().describe("ACR subscription id").nullish(),
  "acrResourceGroup": z.string().describe("ACR resource group").nullish(),
  "acrRegistryName": z.string().describe("ACR registry").nullish(),
  "acrRepositoryName": z.string().describe("ACR repository").nullish(),
});

const GitHubWorkflowProfileOidcCredentials = z.looseObject({
  "azureClientId": z.string().describe("Azure Application Client ID").nullish(),
  "azureTenantId": z.string().describe("Azure Directory (tenant) ID").nullish(),
});

const WorkflowRun = z.looseObject({
  "succeeded": z.boolean().describe("Describes if the workflow run succeeded.")
    .nullish(),
  "workflowRunURL": z.string().describe("URL to the run of the workflow.")
    .nullish(),
  "lastRunAt": z.string().describe("The timestamp of the last workflow run.")
    .nullish(),
  "workflowRunStatus": z.string().describe(
    "Describes the status of the workflow run",
  ).nullish(),
});

const GitHubWorkflowProfile = z.looseObject({
  "repositoryOwner": z.string().describe("Repository Owner").nullish(),
  "repositoryName": z.string().describe("Repository Name").nullish(),
  "branchName": z.string().describe("Repository Branch Name").nullish(),
  "dockerfile": z.string().describe(
    "Path to the Dockerfile within the repository.",
  ).nullish(),
  "dockerBuildContext": z.string().describe(
    "Path to Dockerfile Build Context within the repository.",
  ).nullish(),
  "deploymentProperties": Deployment.describe(
    "Deployment details of the repository associated with the workflow.",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace the application is deployed to.",
  ).nullish(),
  "acr": ACR.describe("Information on the azure container registry").nullish(),
  "oidcCredentials": GitHubWorkflowProfileOidcCredentials.describe(
    "The fields needed for OIDC with GitHub.",
  ).nullish(),
  "aksResourceId": z.string().describe(
    "The Azure Kubernetes Cluster Resource the application will be deployed to.",
  ).nullish(),
  "prURL": z.string().describe(
    "The URL to the Pull Request submitted against the users repository.",
  ).nullish(),
  "pullNumber": z.number().int().describe(
    "The number associated with the submitted pull request.",
  ).nullish(),
  "prStatus": z.string().describe(
    "The status of the Pull Request submitted against the users repository.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRun.nullish(),
  "authStatus": z.string().describe(
    "Determines the authorization status of requests.",
  ).nullish(),
});

const ArtifactGenerationProperties = z.looseObject({
  "generationLanguage": z.string().describe("The programming language used.")
    .nullish(),
  "languageVersion": z.string().describe(
    "The version of the language image used for execution in the generated dockerfile.",
  ).nullish(),
  "builderVersion": z.string().describe(
    "The version of the language image used for building the code in the generated dockerfile.",
  ).nullish(),
  "port": z.string().describe("The port the application is exposed on.")
    .nullish(),
  "appName": z.string().describe("The name of the app.").nullish(),
  "dockerfileOutputDirectory": z.string().describe(
    "The directory to output the generated Dockerfile to.",
  ).nullish(),
  "manifestOutputDirectory": z.string().describe(
    "The directory to output the generated manifests to.",
  ).nullish(),
  "dockerfileGenerationMode": z.string().describe(
    "The mode of generation to be used for generating Dockerfiles.",
  ).nullish(),
  "manifestGenerationMode": z.string().describe(
    "The mode of generation to be used for generating Manifest.",
  ).nullish(),
  "manifestType": z.string().describe(
    "Determines the type of manifests to be generated.",
  ).nullish(),
  "imageName": z.string().describe("The name of the image to be generated.")
    .nullish(),
  "namespace": z.string().describe(
    "The namespace to deploy the application to.",
  ).nullish(),
  "imageTag": z.string().describe("The tag to apply to the generated image.")
    .nullish(),
});

const ADORepository = z.looseObject({
  "repositoryOwner": z.string().describe(
    "The owner of the repository the workflow is associated with.",
  ).nullish(),
  "repositoryName": z.string().describe(
    "The name of the repository the workflow is associated with.",
  ).nullish(),
  "branchName": z.string().describe(
    "The name of the branch the workflow is associated with.",
  ).nullish(),
  "adoOrganization": z.string().describe(
    "The name of the Azure DevOps organization the pipeline is associated with.",
  ).nullish(),
  "projectName": z.string().describe(
    "The name of the project the pipeline is associated with.",
  ).nullish(),
});

const Build = z.looseObject({
  "dockerfile": z.string().describe(
    "Path to the Dockerfile within the repository.",
  ).nullish(),
  "dockerBuildContext": z.string().describe(
    "Path to Dockerfile Build Context within the repository.",
  ).nullish(),
});

const PullRequest = z.looseObject({
  "prURL": z.string().describe(
    "The URL to the Pull Request submitted against the users repository.",
  ).nullish(),
  "pullNumber": z.number().int().describe(
    "The number associated with the submitted pull request.",
  ).nullish(),
  "prStatus": z.string().describe(
    "The status of the Pull Request submitted against the users repository.",
  ).nullish(),
});

const AzurePipelineProfile = z.looseObject({
  "repository": ADORepository.describe(
    "Details of the ADO repository associated with the workflow.",
  ).nullish(),
  "armServiceConnection": z.string().describe(
    "The name of the ARM Service Connection the pipeline is associated with.",
  ).nullish(),
  "build": Build.describe(
    "Build details of the repository associated with the workflow.",
  ).nullish(),
  "deployment": Deployment.describe(
    "Deployment details of the repository associated with the workflow.",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace the application is deployed to.",
  ).nullish(),
  "acr": z.string().describe(
    "Resource identifier for azure container registry repository associated with the workflow.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The Azure Kubernetes Cluster Resource the application will be deployed to.",
  ).nullish(),
  "pullRequest": PullRequest.describe(
    "Details of the pull request containing the workflow.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRun.nullish(),
  "authStatus": z.string().describe(
    "Determines the authorization status of requests.",
  ).nullish(),
});

const TemplateReference = z.looseObject({
  "templateId": z.string().describe("The versioned template arm resource id.")
    .nullish(),
  "destination": z.string().describe("destination for template creation")
    .nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "parameters for template creation",
  ).nullish(),
});

const GitHubRepository = z.looseObject({
  "repositoryOwner": z.string().describe(
    "The owner of the repository the workflow is associated with.",
  ).nullish(),
  "repositoryName": z.string().describe(
    "The name of the repository the workflow is associated with.",
  ).nullish(),
  "branchName": z.string().describe(
    "The name of the branch the workflow is associated with.",
  ).nullish(),
});

const OidcCredentials = z.looseObject({
  "azureClientId": z.string().describe("Azure Application Client ID").nullish(),
  "azureTenantId": z.string().describe("Azure Directory (tenant) ID").nullish(),
});

const GitHubProviderProfile = z.looseObject({
  "repository": GitHubRepository.describe(
    "Details of the GitHub repository associated with the workflow.",
  ).nullish(),
  "oidcCredentials": OidcCredentials.describe(
    "The fields needed for OIDC with GitHub.",
  ).nullish(),
});

const ADOProviderProfile = z.looseObject({
  "repository": ADORepository.describe(
    "Details of the ADO repository associated with the workflow.",
  ).nullish(),
  "armServiceConnection": z.string().describe(
    "The name of the ARM Service Connection the pipeline is associated with.",
  ).nullish(),
});

const TemplateWorkflowProfile = z.looseObject({
  "repositoryProvider": z.string().describe(
    "The status of the Pull Request submitted against the users repository.",
  ).nullish(),
  "workflowTemplate": TemplateReference.describe("The properties of ADO OAuth.")
    .nullish(),
  "deploymentTemplate": TemplateReference.describe(
    "The properties of ADO OAuth.",
  ).nullish(),
  "dockerfileTemplate": TemplateReference.describe(
    "The properties of ADO OAuth.",
  ).nullish(),
  "manifestTemplates": z.array(TemplateReference).nullish(),
  "gitHubProviderProfile": GitHubProviderProfile.describe(
    "Details of the GitHub repository and credentials associated with the workflow.",
  ).nullish(),
  "adoProviderProfile": ADOProviderProfile.describe(
    "Details of the GitHub repository associated with the workflow.",
  ).nullish(),
  "pullRequest": PullRequest.describe(
    "Details of the pull request containing the workflow.",
  ).nullish(),
  "lastWorkflowRun": WorkflowRun.nullish(),
  "authStatus": z.string().describe(
    "Determines the authorization status of requests.",
  ).nullish(),
});

const WorkflowProperties = z.looseObject({
  "githubWorkflowProfile": GitHubWorkflowProfile.describe(
    "Profile of a github workflow.",
  ).nullish(),
  "artifactGenerationProperties": ArtifactGenerationProperties.describe(
    "Properties for generating artifacts like dockerfile and manifests.",
  ).nullish(),
  "azurePipelineProfile": AzurePipelineProfile.describe(
    "Profile of an azure pipeline.",
  ).nullish(),
  "templateWorkflowProfile": TemplateWorkflowProfile.describe(
    "Profile of an template workflow.",
  ).nullish(),
});

const Workflow = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the workflow resource.").nullish(),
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
  "properties": WorkflowProperties.describe("Properties of a workflow.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkflowPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the workflow (path parameter workflowName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkflowPropertiesInput.describe("Properties of a workflow.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DevHub/workflows. Registered at `@swamp/azure/devhub/workflow`. */
export const model = {
  type: "@swamp/azure/devhub/workflow",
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
      description: "Microsoft.DevHub/workflows as last read from Azure",
      schema: Workflow,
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
      description: "A workflow found by list, named from its ARM ID",
      schema: Workflow,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workflow, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a workflow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a workflow",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workflow resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "managedClusterResource": z.string().describe(
          "The ManagedCluster resource associated with the workflows.",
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
