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

// Auto-generated extension model for @swamp/azure/devops/pipeline
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevOps/pipelines.
 *
 * Gets an existing Pipeline.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines/{pipelineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevOps/pipelines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevOps",
    "resourceType": "pipelines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOps/pipelines/{pipelineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "pipelineName": "name",
    },
    "knownApiVersions": [
      "2020-07-13-preview",
      "2019-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.pipelineType",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.repositoryType",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.id",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.defaultBranch",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.authorization",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.authorization.authorizationType",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.authorization.parameters",
        "2020-07-13-preview",
        null,
      ],
      [
        "properties.bootstrapConfiguration.sourceRepository.properties",
        "2020-07-13-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthorizationInput = z.object({
  "authorizationType": z.string().describe(
    "Type of authorization. Known values: personalAccessToken.",
  ),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Authorization parameters corresponding to the authorization type.",
  ).nullish(),
});

const CodeRepositoryInput = z.object({
  "repositoryType": z.string().describe(
    "Type of code repository. Known values: gitHub, vstsGit.",
  ),
  "id": z.string().describe(
    "Unique immutable identifier of the code repository.",
  ),
  "defaultBranch": z.string().describe(
    "Default branch used to configure Continuous Integration (CI) in the pipeline.",
  ),
  "authorization": AuthorizationInput.describe(
    "Authorization info to access the code repository.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Repository-specific properties.",
  ).nullish(),
});

const PipelineTemplateInput = z.object({
  "id": z.string().describe("Unique identifier of the pipeline template."),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of input parameters used in the pipeline template.",
  ).nullish(),
});

const BootstrapConfigurationInput = z.object({
  "sourceRepository": CodeRepositoryInput.describe(
    "Repository containing the source code for the pipeline. Currently only 'azurePipeline' pipeline type supports this.",
  ).nullish(),
  "template": PipelineTemplateInput.describe(
    "Template used to bootstrap the pipeline.",
  ),
});

const PipelinePropertiesInput = z.looseObject({
  "pipelineType": z.string().describe(
    "Specifies which CI/CD provider to use. Valid options are 'azurePipeline', 'githubWorkflow'. Known values: githubWorkflow, azurePipeline.",
  ),
  "bootstrapConfiguration": BootstrapConfigurationInput.describe(
    "Configuration used to bootstrap the Pipeline.",
  ),
});

const AuthorizationCreate: z.ZodType = z.object({
  "authorizationType": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const CodeRepositoryCreate: z.ZodType = z.object({
  "repositoryType": z.string().nullish(),
  "id": z.string().nullish(),
  "defaultBranch": z.string().nullish(),
  "authorization": AuthorizationCreate.nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const PipelineTemplateCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const BootstrapConfigurationCreate: z.ZodType = z.object({
  "sourceRepository": CodeRepositoryCreate.nullish(),
  "template": PipelineTemplateCreate.nullish(),
});

const OrganizationReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ProjectReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AzurePipelinePropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["pipelineId"]),
  z.looseObject({
    "pipelineType": z.literal("azurePipeline"),
    "bootstrapConfiguration": BootstrapConfigurationCreate.nullish(),
    "organization": OrganizationReferenceCreate.nullish(),
    "project": ProjectReferenceCreate.nullish(),
  }),
);

const GithubWorkflowPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["pipelineId"]),
  z.looseObject({
    "pipelineType": z.literal("githubWorkflow"),
    "bootstrapConfiguration": BootstrapConfigurationCreate.nullish(),
    "repository": CodeRepositoryCreate.nullish(),
  }),
);

const PipelinePropertiesCreate: z.ZodType = z.union([
  AzurePipelinePropertiesCreate,
  GithubWorkflowPropertiesCreate,
  z.object({
    "pipelineType": z.string().nullish(),
    "bootstrapConfiguration": BootstrapConfigurationCreate.nullish(),
  }),
]);

const Authorization = z.looseObject({
  "authorizationType": z.string().describe("Type of authorization.").nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Authorization parameters corresponding to the authorization type.",
  ).nullish(),
});

const CodeRepository = z.looseObject({
  "repositoryType": z.string().describe("Type of code repository.").nullish(),
  "id": z.string().describe(
    "Unique immutable identifier of the code repository.",
  ).nullish(),
  "defaultBranch": z.string().describe(
    "Default branch used to configure Continuous Integration (CI) in the pipeline.",
  ).nullish(),
  "authorization": Authorization.describe(
    "Authorization info to access the code repository.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Repository-specific properties.",
  ).nullish(),
});

const PipelineTemplate = z.looseObject({
  "id": z.string().describe("Unique identifier of the pipeline template.")
    .nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of input parameters used in the pipeline template.",
  ).nullish(),
});

const BootstrapConfiguration = z.looseObject({
  "sourceRepository": CodeRepository.describe(
    "Repository containing the source code for the pipeline. Currently only 'azurePipeline' pipeline type supports this.",
  ).nullish(),
  "template": PipelineTemplate.describe(
    "Template used to bootstrap the pipeline.",
  ).nullish(),
});

const PipelineProperties = z.looseObject({
  "pipelineId": z.number().int().describe("Unique identifier of the Pipeline")
    .nullish(),
  "pipelineType": z.string().describe(
    "Specifies which CI/CD provider to use. Valid options are 'azurePipeline', 'githubWorkflow'.",
  ).nullish(),
  "bootstrapConfiguration": BootstrapConfiguration.describe(
    "Configuration used to bootstrap the Pipeline.",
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

const Pipeline = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "type": z.string().describe("Resource Type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "properties": PipelineProperties.describe(
    "Custom properties of the Pipeline.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata pertaining to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PipelinePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the pipeline (path parameter pipelineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "properties": PipelinePropertiesInput.describe(
    "Custom properties of the Pipeline.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevOps/pipelines. Registered at `@swamp/azure/devops/pipeline`. */
export const model = {
  type: "@swamp/azure/devops/pipeline",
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
      description: "Microsoft.DevOps/pipelines as last read from Azure",
      schema: Pipeline,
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
      description: "A pipeline found by list, named from its ARM ID",
      schema: Pipeline,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the pipeline, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing Pipeline.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pipeline is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the properties of an Azure Pipeline. Currently, it is not supported on 'githubWorkflow' pipeline type and only tags can be updated for 'azurePipeline' pipeline type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Pipeline.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pipeline resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
