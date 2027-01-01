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

// Auto-generated extension model for @swamp/azure/security/security-connector-devop-git-hub-owner-repo
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityConnectors/devops/gitHubOwners/repos.
 *
 * GitHub Repository resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/gitHubOwners/{ownerName}/repos/{repoName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/gitHubOwners/{ownerName}/repos",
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
  "gitHubRepositoriesCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/gitHubOwners/{ownerName}/repos/{repoName}/issues",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "securityAssessmentResourceId",
        "wire": "securityAssessmentResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityConnectors/devops/gitHubOwners/repos",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/gitHubOwners/{ownerName}/repos/{repoName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "securityConnectorName": "securityConnectorName",
      "ownerName": "ownerName",
      "repoName": "name",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const GitHubRepositoryProperties = z.looseObject({
  "provisioningStatusMessage": z.string().describe(
    "Gets the resource status message.",
  ).nullish(),
  "provisioningStatusUpdateTimeUtc": z.string().describe(
    "Gets the time when resource was last checked.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.\n\nPending - Provisioning pending.\nFailed - Provisioning failed.\nSucceeded - Successful provisioning.\nCanceled - Provisioning canceled.\nPendingDeletion - Deletion pending.\nDeletionSuccess - Deletion successful.\nDeletionFailure - Deletion failure.",
  ).nullish(),
  "repoId": z.string().describe(
    'Gets or sets GitHub Repository id.\n\nThis is a numeric id defined by Github.\nEg: "123456".',
  ).nullish(),
  "repoName": z.string().describe(
    'Gets or sets GitHub Repository name.\nEg: "new-repo-1".',
  ).nullish(),
  "repoFullName": z.string().describe(
    'Gets or sets GitHub Full Name.\nRepository name, prefixed with Owner name.\nEg: "my-org/new-repo-1".',
  ).nullish(),
  "onboardingState": z.string().describe(
    "Details about resource onboarding status across all connectors.\n\nOnboardedByOtherConnector - this resource has already been onboarded to another connector. This is only applicable to top-level resources.\nOnboarded - this resource has already been onboarded by the specified connector.\nNotOnboarded - this resource has not been onboarded to any connector.\nNotApplicable - the onboarding state is not applicable to the current endpoint.",
  ).nullish(),
  "repoUrl": z.string().describe("Gets or sets GitHub Repository url.")
    .nullish(),
  "parentOwnerName": z.string().describe(
    "Gets or sets parent GitHub Owner name.",
  ).nullish(),
});

const GitHubRepository = z.looseObject({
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
  "properties": GitHubRepositoryProperties.describe(
    "GitHub Repository properties.",
  ).nullish(),
});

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
  "ownerName": z.string().describe("Path parameter ownerName.").optional(),
  "name": z.string().describe(
    "Name of the security-connector-devop-git-hub-owner-repo (path parameter repoName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Security/securityConnectors/devops/gitHubOwners/repos. Registered at `@swamp/azure/security/security-connector-devop-git-hub-owner-repo`. */
export const model = {
  type: "@swamp/azure/security/security-connector-devop-git-hub-owner-repo",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, securityConnectorName, ownerName, name",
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
        "Microsoft.Security/securityConnectors/devops/gitHubOwners/repos as last read from Azure",
      schema: GitHubRepository,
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
        "A security-connector-devop-git-hub-owner-repo found by list, named from its ARM ID",
      schema: GitHubRepository,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns a monitored GitHub repository.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-connector-devop-git-hub-owner-repo is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List security-connector-devop-git-hub-owner-repo resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "gitHubRepositoriesCreate": {
      description:
        "Creates a GitHub issue for the specified repository and assessment.",
      arguments: z.object({
        "securityAssessmentResourceId": z.string().describe(
          "The security assessment resource id that the issue will be opened based on.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gitHubRepositoriesCreate"],
          "gitHubRepositoriesCreate",
          args,
          true,
        ),
    },
  },
};
