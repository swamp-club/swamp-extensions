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

// Auto-generated extension model for @swamp/azure/securityinsights/sourcecontrol
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/sourcecontrols.
 *
 * Represents a SourceControl in Azure Security Insights.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/sourcecontrols/{sourceControlId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/sourcecontrols/{sourceControlId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/sourcecontrols",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
  },
  "sourceControlsDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/sourcecontrols/{sourceControlId}/delete",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "sourcecontrols",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/sourcecontrols/{sourceControlId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "sourceControlId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RepositoryInput = z.object({
  "url": z.string().describe("Url of repository."),
  "branch": z.string().describe("Branch name of repository."),
  "displayUrl": z.string().describe("Display url of repository.").nullish(),
});

const ServicePrincipalInput = z.object({
  "credentialsExpireOn": z.string().describe(
    "Expiration time of service principal credentials.",
  ).nullish(),
});

const RepositoryAccessInput = z.object({
  "kind": z.string().describe(
    "The kind of repository access credentials Known values: OAuth, PAT, App.",
  ),
  "code": z.string().meta({ sensitive: true }).describe(
    "OAuth Code. Required when `kind` is `OAuth`",
  ).nullish(),
  "state": z.string().meta({ sensitive: true }).describe(
    "OAuth State. Required when `kind` is `OAuth`",
  ).nullish(),
  "clientId": z.string().describe(
    "OAuth ClientId. Required when `kind` is `OAuth`",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "Personal Access Token. Required when `kind` is `PAT`",
  ).nullish(),
  "installationId": z.string().describe(
    "Application installation ID. Required when `kind` is `App`. Supported by `GitHub` only.",
  ).nullish(),
});

const WebhookInput = z.object({
  "rotateWebhookSecret": z.boolean().describe(
    "A flag to instruct the backend service to rotate webhook secret.",
  ).nullish(),
});

const RepositoryResourceInfoInput = z.object({
  "webhook": WebhookInput.describe(
    "The webhook object created for the source-control.",
  ).nullish(),
});

const SourceControlPropertiesInput = z.object({
  "displayName": z.string().describe("The display name of the source control"),
  "description": z.string().describe("A description of the source control")
    .nullish(),
  "repoType": z.string().describe(
    "The repository type of the source control Known values: Github, AzureDevOps.",
  ),
  "contentTypes": z.array(z.string()).describe(
    "Array of source control content types.",
  ),
  "repository": RepositoryInput.describe("Repository metadata."),
  "servicePrincipal": ServicePrincipalInput.describe(
    "Service principal metadata.",
  ).nullish(),
  "repositoryAccess": RepositoryAccessInput.describe(
    "Repository access credentials. This is write-only object and it never returns back to a user.",
  ).nullish(),
  "repositoryResourceInfo": RepositoryResourceInfoInput.describe(
    "Information regarding the resources created in user's repository.",
  ).nullish(),
});

const RepositoryCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "branch": z.string().nullish(),
  "displayUrl": z.string().nullish(),
});

const ServicePrincipalCreate: z.ZodType = z.object({
  "credentialsExpireOn": z.string().nullish(),
});

const RepositoryAccessCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "code": z.string().nullish(),
  "state": z.string().nullish(),
  "clientId": z.string().nullish(),
  "token": z.string().nullish(),
  "installationId": z.string().nullish(),
});

const WebhookCreate: z.ZodType = z.object({
  "rotateWebhookSecret": z.boolean().nullish(),
});

const RepositoryResourceInfoCreate: z.ZodType = z.object({
  "webhook": WebhookCreate.nullish(),
});

const SourceControlPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "repoType": z.string().nullish(),
  "contentTypes": z.array(z.string()).nullish(),
  "repository": RepositoryCreate.nullish(),
  "servicePrincipal": ServicePrincipalCreate.nullish(),
  "repositoryAccess": RepositoryAccessCreate.nullish(),
  "repositoryResourceInfo": RepositoryResourceInfoCreate.nullish(),
});

const RepositoryAccessObjectInput = z.object({
  "repositoryAccess": RepositoryAccessInput.describe(
    "RepositoryAccess properties",
  ),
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

const Repository = z.looseObject({
  "url": z.string().describe("Url of repository.").nullish(),
  "branch": z.string().describe("Branch name of repository.").nullish(),
  "displayUrl": z.string().describe("Display url of repository.").nullish(),
  "deploymentLogsUrl": z.string().describe(
    "Url to access repository action logs.",
  ).nullish(),
});

const ServicePrincipal = z.looseObject({
  "id": z.string().describe("Id of service principal.").nullish(),
  "tenantId": z.string().describe("Tenant id of service principal.").nullish(),
  "appId": z.string().describe("App id of service principal.").nullish(),
  "credentialsExpireOn": z.string().describe(
    "Expiration time of service principal credentials.",
  ).nullish(),
});

const WorkloadIdentityFederation = z.looseObject({
  "id": z.string().describe("Id of Workload Identity Federation.").nullish(),
  "tenantId": z.string().describe("Tenant id of Workload Identity Federation.")
    .nullish(),
  "appId": z.string().describe("App id of Workload Identity Federation.")
    .nullish(),
  "subject": z.string().describe("Subject of Workload Identity Federation.")
    .nullish(),
  "issuer": z.string().describe("Issuer of Workload Identity Federation.")
    .nullish(),
});

const RepositoryAccess = z.looseObject({
  "kind": z.string().describe("The kind of repository access credentials")
    .nullish(),
  "code": z.string().meta({ sensitive: true }).describe(
    "OAuth Code. Required when `kind` is `OAuth`",
  ).nullish(),
  "state": z.string().meta({ sensitive: true }).describe(
    "OAuth State. Required when `kind` is `OAuth`",
  ).nullish(),
  "clientId": z.string().describe(
    "OAuth ClientId. Required when `kind` is `OAuth`",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "Personal Access Token. Required when `kind` is `PAT`",
  ).nullish(),
  "installationId": z.string().describe(
    "Application installation ID. Required when `kind` is `App`. Supported by `GitHub` only.",
  ).nullish(),
});

const Webhook = z.looseObject({
  "webhookId": z.string().describe("Unique identifier for the webhook.")
    .nullish(),
  "webhookUrl": z.string().describe("URL that gets invoked by the webhook.")
    .nullish(),
  "webhookSecretUpdateTime": z.string().describe(
    "Time when the webhook secret was updated.",
  ).nullish(),
  "rotateWebhookSecret": z.boolean().describe(
    "A flag to instruct the backend service to rotate webhook secret.",
  ).nullish(),
});

const GitHubResourceInfo = z.looseObject({
  "appInstallationId": z.string().describe(
    "GitHub application installation id.",
  ).nullish(),
});

const AzureDevOpsResourceInfo = z.looseObject({
  "pipelineId": z.string().describe(
    "Id of the pipeline created for the source-control.",
  ).nullish(),
  "serviceConnectionId": z.string().describe(
    "Id of the service-connection created for the source-control.",
  ).nullish(),
});

const RepositoryResourceInfo = z.looseObject({
  "webhook": Webhook.describe(
    "The webhook object created for the source-control.",
  ).nullish(),
  "gitHubResourceInfo": GitHubResourceInfo.describe(
    "Resources created in GitHub for this source-control.",
  ).nullish(),
  "azureDevOpsResourceInfo": AzureDevOpsResourceInfo.describe(
    "Resources created in Azure DevOps for this source-control.",
  ).nullish(),
});

const Deployment = z.looseObject({
  "deploymentId": z.string().describe("Deployment identifier.").nullish(),
  "deploymentState": z.string().describe("Current status of the deployment.")
    .nullish(),
  "deploymentResult": z.string().describe("The outcome of the deployment.")
    .nullish(),
  "deploymentTime": z.string().describe(
    "The time when the deployment finished.",
  ).nullish(),
  "deploymentLogsUrl": z.string().describe(
    "Url to access repository action logs.",
  ).nullish(),
});

const DeploymentInfo = z.looseObject({
  "deploymentFetchStatus": z.string().describe(
    "Status while fetching the last deployment.",
  ).nullish(),
  "deployment": Deployment.describe("Deployment information.").nullish(),
  "message": z.string().describe(
    "Additional details about the deployment that can be shown to the user.",
  ).nullish(),
});

const PullRequest = z.looseObject({
  "url": z.string().describe("URL of pull request").nullish(),
  "state": z.string().describe("State of the pull request").nullish(),
});

const SourceControlProperties = z.looseObject({
  "id": z.string().describe("The id (a Guid) of the source control").nullish(),
  "version": z.string().describe(
    "The version number associated with the source control",
  ).nullish(),
  "displayName": z.string().describe("The display name of the source control")
    .nullish(),
  "description": z.string().describe("A description of the source control")
    .nullish(),
  "repoType": z.string().describe("The repository type of the source control")
    .nullish(),
  "contentTypes": z.array(z.string()).describe(
    "Array of source control content types.",
  ).nullish(),
  "repository": Repository.describe("Repository metadata.").nullish(),
  "servicePrincipal": ServicePrincipal.describe("Service principal metadata.")
    .nullish(),
  "workloadIdentityFederation": WorkloadIdentityFederation.describe(
    "Workload Identity metadata.",
  ).nullish(),
  "repositoryAccess": RepositoryAccess.describe(
    "Repository access credentials. This is write-only object and it never returns back to a user.",
  ).nullish(),
  "repositoryResourceInfo": RepositoryResourceInfo.describe(
    "Information regarding the resources created in user's repository.",
  ).nullish(),
  "lastDeploymentInfo": DeploymentInfo.describe(
    "Information regarding the latest deployment for the source control.",
  ).nullish(),
  "pullRequest": PullRequest.describe(
    "Information regarding the pull request of the source control.",
  ).nullish(),
});

const SourceControl = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Source control Id").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SourceControlProperties.describe("source control properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SourceControlPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the sourcecontrol (path parameter sourceControlId).",
  ).optional(),
  "properties": SourceControlPropertiesInput.describe(
    "source control properties",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/sourcecontrols. Registered at `@swamp/azure/securityinsights/sourcecontrol`. */
export const model = {
  type: "@swamp/azure/securityinsights/sourcecontrol",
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
        "Microsoft.SecurityInsights/sourcecontrols as last read from Azure",
      schema: SourceControl,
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
      description: "A sourcecontrol found by list, named from its ARM ID",
      schema: SourceControl,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sourcecontrol, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a source control byt its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sourcecontrol is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List sourcecontrol resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "sourceControlsDelete": {
      description: "Delete a source control.",
      arguments: z.object({
        "propertiesArg": RepositoryAccessObjectInput.describe(
          "RepositoryAccess properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sourceControlsDelete"],
          "sourceControlsDelete",
          args,
          true,
        ),
    },
  },
};
