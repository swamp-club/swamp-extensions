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

// Auto-generated extension model for @swamp/azure/security/security-connector-devop-azure-dev-ops-org-project-repo
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityConnectors/devops/azureDevOpsOrgs/projects/repos.
 *
 * Azure DevOps Repository resource.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/azureDevOpsOrgs/{orgName}/projects/{projectName}/repos/{repoName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/azureDevOpsOrgs/{orgName}/projects/{projectName}/repos/{repoName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/azureDevOpsOrgs/{orgName}/projects/{projectName}/repos/{repoName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/azureDevOpsOrgs/{orgName}/projects/{projectName}/repos",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityConnectors/devops/azureDevOpsOrgs/projects/repos",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/azureDevOpsOrgs/{orgName}/projects/{projectName}/repos/{repoName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "securityConnectorName": "securityConnectorName",
      "orgName": "orgName",
      "projectName": "projectName",
      "repoName": "name",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.parentOrgName",
        "2024-04-01",
        null,
      ],
      [
        "properties.parentProjectName",
        "2024-04-01",
        null,
      ],
      [
        "properties.onboardingState",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.state",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.categoryConfigurations",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.categoryConfigurations[].minimumSeverityLevel",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.categoryConfigurations[].category",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.branchConfiguration",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.branchConfiguration.branchNames",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.branchConfiguration.annotateDefaultBranch",
        "2024-04-01",
        null,
      ],
      [
        "properties.actionableRemediation.inheritFromParentState",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CategoryConfigurationInput = z.object({
  "minimumSeverityLevel": z.string().describe(
    "Gets or sets minimum severity level for a given category.",
  ).nullish(),
  "category": z.string().describe(
    "Rule categories.\nCode - code scanning results.\nArtifact scanning results.\nDependencies scanning results.\nIaC results.\nSecrets scanning results.\nContainer scanning results. Known values: Code, Artifacts, Dependencies, Secrets, IaC, Containers.",
  ).nullish(),
});

const TargetBranchConfigurationInput = z.object({
  "branchNames": z.array(z.string()).describe(
    "Gets or sets branches that should have annotations.",
  ).nullish(),
  "annotateDefaultBranch": z.string().describe(
    "Configuration of PR Annotations on default branch.\n\nEnabled - PR Annotations are enabled on the resource's default branch.\nDisabled - PR Annotations are disabled on the resource's default branch. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ActionableRemediationInput = z.object({
  "state": z.string().describe(
    "ActionableRemediation Setting.\nNone - the setting was never set.\nEnabled - ActionableRemediation is enabled.\nDisabled - ActionableRemediation is disabled. Known values: None, Disabled, Enabled.",
  ).nullish(),
  "categoryConfigurations": z.array(CategoryConfigurationInput).describe(
    "Gets or sets list of categories and severity levels.",
  ).nullish(),
  "branchConfiguration": TargetBranchConfigurationInput.describe(
    "Repository branch configuration for PR Annotations.",
  ).nullish(),
  "inheritFromParentState": z.string().describe(
    "Update Settings.\n\nEnabled - Resource should inherit configurations from parent.\nDisabled - Resource should not inherit configurations from parent. Known values: Disabled, Enabled.",
  ).nullish(),
});

const AzureDevOpsRepositoryPropertiesInput = z.object({
  "parentOrgName": z.string().describe(
    "Gets or sets parent Azure DevOps Organization name.",
  ).nullish(),
  "parentProjectName": z.string().describe(
    "Gets or sets parent Azure DevOps Project name.",
  ).nullish(),
  "onboardingState": z.string().describe(
    "Details about resource onboarding status across all connectors.\n\nOnboardedByOtherConnector - this resource has already been onboarded to another connector. This is only applicable to top-level resources.\nOnboarded - this resource has already been onboarded by the specified connector.\nNotOnboarded - this resource has not been onboarded to any connector.\nNotApplicable - the onboarding state is not applicable to the current endpoint. Known values: NotApplicable, OnboardedByOtherConnector, Onboarded, NotOnboarded.",
  ).nullish(),
  "actionableRemediation": ActionableRemediationInput.describe(
    "Configuration payload for PR Annotations.",
  ).nullish(),
});

const CategoryConfigurationCreate: z.ZodType = z.object({
  "minimumSeverityLevel": z.string().nullish(),
  "category": z.string().nullish(),
});

const TargetBranchConfigurationCreate: z.ZodType = z.object({
  "branchNames": z.array(z.string()).nullish(),
  "annotateDefaultBranch": z.string().nullish(),
});

const ActionableRemediationCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "categoryConfigurations": z.array(CategoryConfigurationCreate).nullish(),
  "branchConfiguration": TargetBranchConfigurationCreate.nullish(),
  "inheritFromParentState": z.string().nullish(),
});

const AzureDevOpsRepositoryPropertiesCreate: z.ZodType = z.object({
  "parentOrgName": z.string().nullish(),
  "parentProjectName": z.string().nullish(),
  "onboardingState": z.string().nullish(),
  "actionableRemediation": ActionableRemediationCreate.nullish(),
});

const CategoryConfigurationUpdate: z.ZodType = z.object({
  "minimumSeverityLevel": z.string().nullish(),
  "category": z.string().nullish(),
});

const TargetBranchConfigurationUpdate: z.ZodType = z.object({
  "branchNames": z.array(z.string()).nullish(),
  "annotateDefaultBranch": z.string().nullish(),
});

const ActionableRemediationUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "categoryConfigurations": z.array(CategoryConfigurationUpdate).nullish(),
  "branchConfiguration": TargetBranchConfigurationUpdate.nullish(),
  "inheritFromParentState": z.string().nullish(),
});

const AzureDevOpsRepositoryPropertiesUpdate: z.ZodType = z.object({
  "parentOrgName": z.string().nullish(),
  "parentProjectName": z.string().nullish(),
  "onboardingState": z.string().nullish(),
  "actionableRemediation": ActionableRemediationUpdate.nullish(),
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

const CategoryConfiguration = z.looseObject({
  "minimumSeverityLevel": z.string().describe(
    "Gets or sets minimum severity level for a given category.",
  ).nullish(),
  "category": z.string().describe(
    "Rule categories.\nCode - code scanning results.\nArtifact scanning results.\nDependencies scanning results.\nIaC results.\nSecrets scanning results.\nContainer scanning results.",
  ).nullish(),
});

const TargetBranchConfiguration = z.looseObject({
  "branchNames": z.array(z.string()).describe(
    "Gets or sets branches that should have annotations.",
  ).nullish(),
  "annotateDefaultBranch": z.string().describe(
    "Configuration of PR Annotations on default branch.\n\nEnabled - PR Annotations are enabled on the resource's default branch.\nDisabled - PR Annotations are disabled on the resource's default branch.",
  ).nullish(),
});

const ActionableRemediation = z.looseObject({
  "state": z.string().describe(
    "ActionableRemediation Setting.\nNone - the setting was never set.\nEnabled - ActionableRemediation is enabled.\nDisabled - ActionableRemediation is disabled.",
  ).nullish(),
  "categoryConfigurations": z.array(CategoryConfiguration).describe(
    "Gets or sets list of categories and severity levels.",
  ).nullish(),
  "branchConfiguration": TargetBranchConfiguration.describe(
    "Repository branch configuration for PR Annotations.",
  ).nullish(),
  "inheritFromParentState": z.string().describe(
    "Update Settings.\n\nEnabled - Resource should inherit configurations from parent.\nDisabled - Resource should not inherit configurations from parent.",
  ).nullish(),
});

const AzureDevOpsRepositoryProperties = z.looseObject({
  "provisioningStatusMessage": z.string().describe(
    "Gets the resource status message.",
  ).nullish(),
  "provisioningStatusUpdateTimeUtc": z.string().describe(
    "Gets the time when resource was last checked.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.\n\nPending - Provisioning pending.\nFailed - Provisioning failed.\nSucceeded - Successful provisioning.\nCanceled - Provisioning canceled.\nPendingDeletion - Deletion pending.\nDeletionSuccess - Deletion successful.\nDeletionFailure - Deletion failure.",
  ).nullish(),
  "parentOrgName": z.string().describe(
    "Gets or sets parent Azure DevOps Organization name.",
  ).nullish(),
  "parentProjectName": z.string().describe(
    "Gets or sets parent Azure DevOps Project name.",
  ).nullish(),
  "repoId": z.string().describe("Gets or sets Azure DevOps Repository id.")
    .nullish(),
  "repoUrl": z.string().describe("Gets or sets Azure DevOps Repository url.")
    .nullish(),
  "visibility": z.string().describe(
    "Gets or sets Azure DevOps repository visibility, whether it is public or private etc.",
  ).nullish(),
  "onboardingState": z.string().describe(
    "Details about resource onboarding status across all connectors.\n\nOnboardedByOtherConnector - this resource has already been onboarded to another connector. This is only applicable to top-level resources.\nOnboarded - this resource has already been onboarded by the specified connector.\nNotOnboarded - this resource has not been onboarded to any connector.\nNotApplicable - the onboarding state is not applicable to the current endpoint.",
  ).nullish(),
  "actionableRemediation": ActionableRemediation.describe(
    "Configuration payload for PR Annotations.",
  ).nullish(),
});

const AzureDevOpsRepository = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The repository name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AzureDevOpsRepositoryProperties.describe(
    "Azure DevOps Repository properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AzureDevOpsRepositoryPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AzureDevOpsRepositoryPropertiesUpdate.nullish(),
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
  "securityConnectorName": z.string().describe(
    "Path parameter securityConnectorName.",
  ).optional(),
  "orgName": z.string().describe("Path parameter orgName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the security-connector-devop-azure-dev-ops-org-project-repo (path parameter repoName).",
  ).optional(),
  "properties": AzureDevOpsRepositoryPropertiesInput.describe(
    "Azure DevOps Repository properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/securityConnectors/devops/azureDevOpsOrgs/projects/repos. Registered at `@swamp/azure/security/security-connector-devop-azure-dev-ops-org-project-repo`. */
export const model = {
  type:
    "@swamp/azure/security/security-connector-devop-azure-dev-ops-org-project-repo",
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
        "Microsoft.Security/securityConnectors/devops/azureDevOpsOrgs/projects/repos as last read from Azure",
      schema: AzureDevOpsRepository,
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
        "A security-connector-devop-azure-dev-ops-org-project-repo found by list, named from its ARM ID",
      schema: AzureDevOpsRepository,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the security-connector-devop-azure-dev-ops-org-project-repo, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a monitored Azure DevOps repository resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-connector-devop-azure-dev-ops-org-project-repo is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a monitored Azure DevOps repository resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List security-connector-devop-azure-dev-ops-org-project-repo resources; each is stored as an item named from its ARM ID. Operations: list.",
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
