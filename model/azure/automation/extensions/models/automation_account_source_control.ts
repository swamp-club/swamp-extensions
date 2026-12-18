// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/automation/automation-account-source-control
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/sourceControls.
 *
 * Definition of the source control.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "sourceControlSyncJobListByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
  },
  "listBySyncJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}/streams",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "pathArgs": {
      "sourceControlSyncJobId": "sourceControlSyncJobId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/sourceControls",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "sourceControlName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.repoUrl",
        "2019-06-01",
        null,
      ],
      [
        "properties.branch",
        "2019-06-01",
        null,
      ],
      [
        "properties.folderPath",
        "2019-06-01",
        null,
      ],
      [
        "properties.autoSync",
        "2019-06-01",
        null,
      ],
      [
        "properties.publishRunbook",
        "2019-06-01",
        null,
      ],
      [
        "properties.sourceType",
        "2019-06-01",
        null,
      ],
      [
        "properties.securityToken",
        "2019-06-01",
        null,
      ],
      [
        "properties.securityToken.accessToken",
        "2019-06-01",
        null,
      ],
      [
        "properties.securityToken.refreshToken",
        "2019-06-01",
        null,
      ],
      [
        "properties.securityToken.tokenType",
        "2019-06-01",
        null,
      ],
      [
        "properties.description",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceControlSecurityTokenPropertiesInput = z.object({
  "accessToken": z.string().describe("The access token.").nullish(),
  "refreshToken": z.string().describe("The refresh token.").nullish(),
  "tokenType": z.string().describe(
    "The token type. Must be either PersonalAccessToken or Oauth. Known values: PersonalAccessToken, Oauth.",
  ).nullish(),
});

const SourceControlCreateOrUpdatePropertiesInput = z.object({
  "repoUrl": z.string().describe("The repo url of the source control.")
    .nullish(),
  "branch": z.string().describe(
    "The repo branch of the source control. Include branch as empty string for VsoTfvc.",
  ).nullish(),
  "folderPath": z.string().describe(
    "The folder path of the source control. Path must be relative.",
  ).nullish(),
  "autoSync": z.boolean().describe(
    "The auto async of the source control. Default is false.",
  ).nullish(),
  "publishRunbook": z.boolean().describe(
    "The auto publish of the source control. Default is true.",
  ).nullish(),
  "sourceType": z.string().describe(
    "The source type. Must be one of VsoGit, VsoTfvc, GitHub, case sensitive. Known values: VsoGit, VsoTfvc, GitHub.",
  ).nullish(),
  "securityToken": SourceControlSecurityTokenPropertiesInput.describe(
    "The authorization token for the repo of the source control.",
  ).nullish(),
  "description": z.string().describe(
    "The user description of the source control.",
  ).nullish(),
});

const SourceControlSecurityTokenPropertiesCreate: z.ZodType = z.object({
  "accessToken": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tokenType": z.string().nullish(),
});

const SourceControlCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "repoUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "autoSync": z.boolean().nullish(),
  "publishRunbook": z.boolean().nullish(),
  "sourceType": z.string().nullish(),
  "securityToken": SourceControlSecurityTokenPropertiesCreate.nullish(),
  "description": z.string().nullish(),
});

const SourceControlSecurityTokenPropertiesUpdate: z.ZodType = z.object({
  "accessToken": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tokenType": z.string().nullish(),
});

const SourceControlUpdatePropertiesUpdate: z.ZodType = z.object({
  "branch": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "autoSync": z.boolean().nullish(),
  "publishRunbook": z.boolean().nullish(),
  "securityToken": SourceControlSecurityTokenPropertiesUpdate.nullish(),
  "description": z.string().nullish(),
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

const SourceControlProperties = z.looseObject({
  "repoUrl": z.string().describe("The repo url of the source control.")
    .nullish(),
  "branch": z.string().describe(
    "The repo branch of the source control. Include branch as empty string for VsoTfvc.",
  ).nullish(),
  "folderPath": z.string().describe("The folder path of the source control.")
    .nullish(),
  "autoSync": z.boolean().describe(
    "The auto sync of the source control. Default is false.",
  ).nullish(),
  "publishRunbook": z.boolean().describe(
    "The auto publish of the source control. Default is true.",
  ).nullish(),
  "sourceType": z.string().describe(
    "The source type. Must be one of VsoGit, VsoTfvc, GitHub.",
  ).nullish(),
  "description": z.string().describe("The description.").nullish(),
  "creationTime": z.string().describe("The creation time.").nullish(),
  "lastModifiedTime": z.string().describe("The last modified time.").nullish(),
});

const SourceControl = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of source control.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SourceControlProperties.describe(
    "The properties of the source control.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SourceControlCreateOrUpdatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SourceControlUpdatePropertiesUpdate.nullish(),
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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-source-control (path parameter sourceControlName).",
  ).optional(),
  "properties": z.object({
    "repoUrl": z.string().describe("The repo url of the source control.")
      .nullish(),
    "branch": z.string().describe(
      "The repo branch of the source control. Include branch as empty string for VsoTfvc.",
    ).nullish(),
    "folderPath": z.string().describe(
      "The folder path of the source control. Path must be relative.",
    ).nullish(),
    "autoSync": z.boolean().describe(
      "The auto async of the source control. Default is false.",
    ).nullish(),
    "publishRunbook": z.boolean().describe(
      "The auto publish of the source control. Default is true.",
    ).nullish(),
    "sourceType": z.string().describe(
      "The source type. Must be one of VsoGit, VsoTfvc, GitHub, case sensitive. Known values: VsoGit, VsoTfvc, GitHub.",
    ).nullish(),
    "securityToken": SourceControlSecurityTokenPropertiesInput.describe(
      "The authorization token for the repo of the source control.",
    ).nullish(),
    "description": z.string().describe(
      "The user description of the source control.",
    ).nullish(),
  }).describe("The properties of the source control.").nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/sourceControls. Registered at `@swamp/azure/automation/automation-account-source-control`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-source-control",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Automation/automationAccounts/sourceControls as last read from Azure",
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
      description:
        "A automation-account-source-control found by list, named from its ARM ID",
      schema: SourceControl,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-source-control, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve the source control identified by source control name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-source-control is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a source control.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the source control.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-source-control resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
    "sourceControlSyncJobListByAutomationAccount": {
      description: "Retrieve a list of source control sync jobs.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sourceControlSyncJobListByAutomationAccount"],
          "sourceControlSyncJobListByAutomationAccount",
          args,
          false,
        ),
    },
    "listBySyncJob": {
      description:
        "Retrieve a list of sync job streams identified by sync job id.",
      arguments: z.object({
        "sourceControlSyncJobId": z.string().describe(
          "Path parameter sourceControlSyncJobId.",
        ),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySyncJob"],
          "listBySyncJob",
          args,
          false,
        ),
    },
  },
};
