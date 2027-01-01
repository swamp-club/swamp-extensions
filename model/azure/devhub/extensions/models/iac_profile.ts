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

// Auto-generated extension model for @swamp/azure/devhub/iac-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevHub/iacProfiles.
 *
 * Resource representation of a IacProfile.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/iacProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "export": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}/export",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "templateName",
        "wire": "templateName",
      },
      {
        "arg": "resourceGroupIds",
        "wire": "resourceGroupIds",
      },
      {
        "arg": "siteId",
        "wire": "siteId",
      },
      {
        "arg": "instanceName",
        "wire": "instanceName",
      },
      {
        "arg": "instanceStage",
        "wire": "instanceStage",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "scale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}/scale",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "templateName",
        "wire": "templateName",
      },
      {
        "arg": "scaleRequirement",
        "wire": "scaleRequirement",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
  "iacProfilesSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}/sync",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevHub",
    "resourceType": "iacProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevHub/iacProfiles/{iacProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "iacProfileName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IacGitHubProfileInput = z.object({
  "repositoryName": z.string().describe("Repository Name").nullish(),
  "repositoryMainBranch": z.string().describe("Repository Main Branch")
    .nullish(),
  "repositoryOwner": z.string().describe("Repository Owner").nullish(),
  "branchName": z.string().describe("Repository Branch Name").nullish(),
});

const TerraformProfileInput = z.object({
  "storageAccountSubscription": z.string().describe(
    "Terraform Storage Account Subscription",
  ).nullish(),
  "storageAccountResourceGroup": z.string().describe(
    "Terraform Storage Account Resource Group",
  ).nullish(),
  "storageAccountName": z.string().describe("Terraform Storage Account Name")
    .nullish(),
  "storageContainerName": z.string().describe("Terraform Container Name")
    .nullish(),
});

const StagePropertiesInput = z.object({
  "stageName": z.string().describe("Stage Name").nullish(),
  "dependencies": z.array(z.string()).nullish(),
  "gitEnvironment": z.string().nullish(),
});

const IacTemplateDetailsInput = z.object({
  "productName": z.string().describe("The name of the products.").nullish(),
  "count": z.number().int().describe("Count of the product").nullish(),
  "namingConvention": z.string().describe("Naming convention of this product")
    .nullish(),
});

const IacTemplatePropertiesInput = z.object({
  "templateName": z.string().describe("Template Name").nullish(),
  "sourceResourceId": z.string().describe("the source store of the template")
    .nullish(),
  "instanceStage": z.string().describe("the source stage of the template")
    .nullish(),
  "instanceName": z.string().describe(
    "the sample instance name of the template",
  ).nullish(),
  "templateDetails": z.array(IacTemplateDetailsInput).nullish(),
});

const IacProfilePropertiesInput = z.object({
  "githubProfile": IacGitHubProfileInput.describe(
    "GitHub Profile of a IacProfile",
  ).nullish(),
  "terraformProfile": TerraformProfileInput.describe(
    "Terraform Profile of a IacProfile",
  ).nullish(),
  "stages": z.array(StagePropertiesInput).nullish(),
  "templates": z.array(IacTemplatePropertiesInput).nullish(),
});

const IacGitHubProfileCreate: z.ZodType = z.object({
  "repositoryName": z.string().nullish(),
  "repositoryMainBranch": z.string().nullish(),
  "repositoryOwner": z.string().nullish(),
  "branchName": z.string().nullish(),
});

const TerraformProfileCreate: z.ZodType = z.object({
  "storageAccountSubscription": z.string().nullish(),
  "storageAccountResourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageContainerName": z.string().nullish(),
});

const StagePropertiesCreate: z.ZodType = z.object({
  "stageName": z.string().nullish(),
  "dependencies": z.array(z.string()).nullish(),
  "gitEnvironment": z.string().nullish(),
});

const IacTemplateDetailsCreate: z.ZodType = z.object({
  "productName": z.string().nullish(),
  "count": z.number().int().nullish(),
  "namingConvention": z.string().nullish(),
});

const IacTemplatePropertiesCreate: z.ZodType = z.object({
  "templateName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "instanceStage": z.string().nullish(),
  "instanceName": z.string().nullish(),
  "templateDetails": z.array(IacTemplateDetailsCreate).nullish(),
});

const IacProfilePropertiesCreate: z.ZodType = z.object({
  "githubProfile": IacGitHubProfileCreate.nullish(),
  "terraformProfile": TerraformProfileCreate.nullish(),
  "stages": z.array(StagePropertiesCreate).nullish(),
  "templates": z.array(IacTemplatePropertiesCreate).nullish(),
});

const ScalePropertyInput = z.object({
  "region": z.string().describe("The region of the store").nullish(),
  "stage": z.string().describe("The stage of the store").nullish(),
  "numberOfStore": z.number().int().describe("Number of the store").nullish(),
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

const IacGitHubProfile = z.looseObject({
  "repositoryName": z.string().describe("Repository Name").nullish(),
  "repositoryMainBranch": z.string().describe("Repository Main Branch")
    .nullish(),
  "repositoryOwner": z.string().describe("Repository Owner").nullish(),
  "authStatus": z.string().describe(
    "Determines the authorization status of requests.",
  ).nullish(),
  "pullNumber": z.number().int().describe(
    "The number associated with the submitted pull request.",
  ).nullish(),
  "prStatus": z.string().describe(
    "The status of the Pull Request submitted against the users repository.",
  ).nullish(),
  "branchName": z.string().describe("Repository Branch Name").nullish(),
});

const TerraformProfile = z.looseObject({
  "storageAccountSubscription": z.string().describe(
    "Terraform Storage Account Subscription",
  ).nullish(),
  "storageAccountResourceGroup": z.string().describe(
    "Terraform Storage Account Resource Group",
  ).nullish(),
  "storageAccountName": z.string().describe("Terraform Storage Account Name")
    .nullish(),
  "storageContainerName": z.string().describe("Terraform Container Name")
    .nullish(),
});

const StageProperties = z.looseObject({
  "stageName": z.string().describe("Stage Name").nullish(),
  "dependencies": z.array(z.string()).nullish(),
  "gitEnvironment": z.string().nullish(),
});

const IacTemplateDetails = z.looseObject({
  "productName": z.string().describe("The name of the products.").nullish(),
  "count": z.number().int().describe("Count of the product").nullish(),
  "namingConvention": z.string().describe("Naming convention of this product")
    .nullish(),
});

const IacTemplateProperties = z.looseObject({
  "templateName": z.string().describe("Template Name").nullish(),
  "sourceResourceId": z.string().describe("the source store of the template")
    .nullish(),
  "instanceStage": z.string().describe("the source stage of the template")
    .nullish(),
  "instanceName": z.string().describe(
    "the sample instance name of the template",
  ).nullish(),
  "templateDetails": z.array(IacTemplateDetails).nullish(),
  "quickStartTemplateType": z.string().describe(
    "Determines the authorization status of requests.",
  ).nullish(),
});

const IacProfileProperties = z.looseObject({
  "githubProfile": IacGitHubProfile.describe("GitHub Profile of a IacProfile")
    .nullish(),
  "terraformProfile": TerraformProfile.describe(
    "Terraform Profile of a IacProfile",
  ).nullish(),
  "stages": z.array(StageProperties).nullish(),
  "templates": z.array(IacTemplateProperties).nullish(),
});

const IacProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the IacProfile.").nullish(),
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
  "properties": IacProfileProperties.describe("Properties of a IacProfile.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": IacProfilePropertiesCreate.nullish(),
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
    "Name of the iac-profile (path parameter iacProfileName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": IacProfilePropertiesInput.describe(
    "Properties of a IacProfile.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevHub/iacProfiles. Registered at `@swamp/azure/devhub/iac-profile`. */
export const model = {
  type: "@swamp/azure/devhub/iac-profile",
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
      description: "Microsoft.DevHub/iacProfiles as last read from Azure",
      schema: IacProfile,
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
      description: "A iac-profile found by list, named from its ARM ID",
      schema: IacProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the iac-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a IacProfile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iac-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a IacProfile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a IacProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List iac-profile resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "export": {
      description: "Export a template",
      arguments: z.object({
        "templateName": z.string().describe("Template Name").nullish(),
        "resourceGroupIds": z.array(z.string()).nullish(),
        "siteId": z.string().nullish(),
        "instanceName": z.string().nullish(),
        "instanceStage": z.string().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["export"], "export", args, true),
    },
    "scale": {
      description: "Scale by template",
      arguments: z.object({
        "templateName": z.string().describe("Template Name").nullish(),
        "scaleRequirement": z.array(ScalePropertyInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["scale"], "scale", args, true),
    },
    "iacProfilesSync": {
      description: "Sync template",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["iacProfilesSync"],
          "iacProfilesSync",
          args,
          true,
        ),
    },
  },
};
