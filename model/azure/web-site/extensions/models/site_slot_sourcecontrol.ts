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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-sourcecontrol
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/sourcecontrols.
 *
 * Source control configuration for an app.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sourcecontrols/web",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sourcecontrols/web",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sourcecontrols/web",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sourcecontrols/web",
    "lro": false,
    "query": [
      {
        "arg": "additionalFlags",
        "wire": "additionalFlags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/sourcecontrols",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sourcecontrols/web",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.isGitHubAction",
        "2020-06-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.codeConfiguration",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.codeConfiguration.runtimeStack",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.codeConfiguration.runtimeVersion",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.containerConfiguration",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.containerConfiguration.serverUrl",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.containerConfiguration.imageName",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.containerConfiguration.username",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.containerConfiguration.password",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.isLinux",
        "2020-12-01",
        null,
      ],
      [
        "properties.gitHubActionConfiguration.generateWorkflowFile",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GitHubActionCodeConfigurationInput = z.object({
  "runtimeStack": z.string().describe(
    "Runtime stack is used to determine the workflow file content for code base apps.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "Runtime version is used to determine what build version to set in the workflow file.",
  ).nullish(),
});

const GitHubActionContainerConfigurationInput = z.object({
  "serverUrl": z.string().describe(
    "The server URL for the container registry where the build will be hosted.",
  ).nullish(),
  "imageName": z.string().describe("The image name for the build.").nullish(),
  "username": z.string().describe(
    "The username used to upload the image to the container registry.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password used to upload the image to the container registry.",
  ).nullish(),
});

const GitHubActionConfigurationInput = z.object({
  "codeConfiguration": GitHubActionCodeConfigurationInput.describe(
    "GitHub Action code configuration.",
  ).nullish(),
  "containerConfiguration": GitHubActionContainerConfigurationInput.describe(
    "GitHub Action container configuration.",
  ).nullish(),
  "isLinux": z.boolean().describe(
    "This will help determine the workflow configuration to select.",
  ).nullish(),
  "generateWorkflowFile": z.boolean().describe(
    "Workflow option to determine whether the workflow file should be generated and written to the repository.",
  ).nullish(),
});

const SiteSourceControlPropertiesInput = z.object({
  "repoUrl": z.string().describe(
    "Repository or source control URL. Set at create; cannot change.",
  ).nullish(),
  "branch": z.string().describe(
    "Name of branch to use for deployment. Set at create; cannot change.",
  ).nullish(),
  "isManualIntegration": z.boolean().describe(
    "<code>true</code> to limit to manual integration; <code>false</code> to enable continuous integration (which configures webhooks into online repos like GitHub). Set at create; cannot change.",
  ).nullish(),
  "isGitHubAction": z.boolean().describe(
    "<code>true</code> if this is deployed via GitHub action. Set at create; cannot change.",
  ).nullish(),
  "deploymentRollbackEnabled": z.boolean().describe(
    "<code>true</code> to enable deployment rollback; otherwise, <code>false</code>. Set at create; cannot change.",
  ).nullish(),
  "isMercurial": z.boolean().describe(
    "<code>true</code> for a Mercurial repository; <code>false</code> for a Git repository. Set at create; cannot change.",
  ).nullish(),
  "gitHubActionConfiguration": GitHubActionConfigurationInput.describe(
    "If GitHub Action is selected, than the associated configuration.",
  ).nullish(),
});

const GitHubActionCodeConfigurationCreate: z.ZodType = z.object({
  "runtimeStack": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const GitHubActionContainerConfigurationCreate: z.ZodType = z.object({
  "serverUrl": z.string().nullish(),
  "imageName": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const GitHubActionConfigurationCreate: z.ZodType = z.object({
  "codeConfiguration": GitHubActionCodeConfigurationCreate.nullish(),
  "containerConfiguration": GitHubActionContainerConfigurationCreate.nullish(),
  "isLinux": z.boolean().nullish(),
  "generateWorkflowFile": z.boolean().nullish(),
});

const SiteSourceControlPropertiesCreate: z.ZodType = z.object({
  "repoUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "isManualIntegration": z.boolean().nullish(),
  "isGitHubAction": z.boolean().nullish(),
  "deploymentRollbackEnabled": z.boolean().nullish(),
  "isMercurial": z.boolean().nullish(),
  "gitHubActionConfiguration": GitHubActionConfigurationCreate.nullish(),
});

const GitHubActionCodeConfigurationUpdate: z.ZodType = z.object({
  "runtimeStack": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const GitHubActionContainerConfigurationUpdate: z.ZodType = z.object({
  "serverUrl": z.string().nullish(),
  "imageName": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const GitHubActionConfigurationUpdate: z.ZodType = z.object({
  "codeConfiguration": GitHubActionCodeConfigurationUpdate.nullish(),
  "containerConfiguration": GitHubActionContainerConfigurationUpdate.nullish(),
  "isLinux": z.boolean().nullish(),
  "generateWorkflowFile": z.boolean().nullish(),
});

const SiteSourceControlPropertiesUpdate: z.ZodType = z.object({
  "gitHubActionConfiguration": GitHubActionConfigurationUpdate.nullish(),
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

const GitHubActionCodeConfiguration = z.looseObject({
  "runtimeStack": z.string().describe(
    "Runtime stack is used to determine the workflow file content for code base apps.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "Runtime version is used to determine what build version to set in the workflow file.",
  ).nullish(),
});

const GitHubActionContainerConfiguration = z.looseObject({
  "serverUrl": z.string().describe(
    "The server URL for the container registry where the build will be hosted.",
  ).nullish(),
  "imageName": z.string().describe("The image name for the build.").nullish(),
  "username": z.string().describe(
    "The username used to upload the image to the container registry.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password used to upload the image to the container registry.",
  ).nullish(),
});

const GitHubActionConfiguration = z.looseObject({
  "codeConfiguration": GitHubActionCodeConfiguration.describe(
    "GitHub Action code configuration.",
  ).nullish(),
  "containerConfiguration": GitHubActionContainerConfiguration.describe(
    "GitHub Action container configuration.",
  ).nullish(),
  "isLinux": z.boolean().describe(
    "This will help determine the workflow configuration to select.",
  ).nullish(),
  "generateWorkflowFile": z.boolean().describe(
    "Workflow option to determine whether the workflow file should be generated and written to the repository.",
  ).nullish(),
});

const SiteSourceControlProperties = z.looseObject({
  "repoUrl": z.string().describe("Repository or source control URL.").nullish(),
  "branch": z.string().describe("Name of branch to use for deployment.")
    .nullish(),
  "isManualIntegration": z.boolean().describe(
    "<code>true</code> to limit to manual integration; <code>false</code> to enable continuous integration (which configures webhooks into online repos like GitHub).",
  ).nullish(),
  "isGitHubAction": z.boolean().describe(
    "<code>true</code> if this is deployed via GitHub action.",
  ).nullish(),
  "deploymentRollbackEnabled": z.boolean().describe(
    "<code>true</code> to enable deployment rollback; otherwise, <code>false</code>.",
  ).nullish(),
  "isMercurial": z.boolean().describe(
    "<code>true</code> for a Mercurial repository; <code>false</code> for a Git repository.",
  ).nullish(),
  "gitHubActionConfiguration": GitHubActionConfiguration.describe(
    "If GitHub Action is selected, than the associated configuration.",
  ).nullish(),
});

const SiteSourceControl = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SiteSourceControlProperties.describe(
    "SiteSourceControl resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SiteSourceControlPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SiteSourceControlPropertiesUpdate.nullish(),
  "kind": z.string().nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "properties": SiteSourceControlPropertiesInput.describe(
    "SiteSourceControl resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/sourcecontrols. Registered at `@swamp/azure/web-site/site-slot-sourcecontrol`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-sourcecontrol",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/slots/sourcecontrols as last read from Azure",
      schema: SiteSourceControl,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-slot-sourcecontrol, or converge it to the definition (PUT is idempotent).",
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
        "Description for Gets the source control configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-sourcecontrol is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Updates the source control configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Description for Deletes the source control configuration of an app.",
      arguments: z.object({
        "additionalFlags": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
