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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-user-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/users/environments.
 *
 * An environment, which is essentially an ARM template deployment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments/{environmentName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/users/environments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/users/{userName}/environments/{environmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "userName": "userName",
      "environmentName": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArmTemplateParameterPropertiesInput = z.object({
  "name": z.string().describe("The name of the template parameter.").nullish(),
  "value": z.string().describe("The value of the template parameter.")
    .nullish(),
});

const EnvironmentDeploymentPropertiesInput = z.object({
  "armTemplateId": z.string().describe(
    "The Azure Resource Manager template's identifier.",
  ).nullish(),
  "parameters": z.array(ArmTemplateParameterPropertiesInput).describe(
    "The parameters of the Azure Resource Manager template.",
  ).nullish(),
});

const EnvironmentPropertiesInput = z.object({
  "deploymentProperties": EnvironmentDeploymentPropertiesInput.describe(
    "The deployment properties of the environment.",
  ).nullish(),
  "armTemplateDisplayName": z.string().describe(
    "The display name of the Azure Resource Manager template that produced the environment.",
  ).nullish(),
});

const ArmTemplateParameterPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EnvironmentDeploymentPropertiesCreate: z.ZodType = z.object({
  "armTemplateId": z.string().nullish(),
  "parameters": z.array(ArmTemplateParameterPropertiesCreate).nullish(),
});

const EnvironmentPropertiesCreate: z.ZodType = z.object({
  "deploymentProperties": EnvironmentDeploymentPropertiesCreate.nullish(),
  "armTemplateDisplayName": z.string().nullish(),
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

const ArmTemplateParameterProperties = z.looseObject({
  "name": z.string().describe("The name of the template parameter.").nullish(),
  "value": z.string().describe("The value of the template parameter.")
    .nullish(),
});

const EnvironmentDeploymentProperties = z.looseObject({
  "armTemplateId": z.string().describe(
    "The Azure Resource Manager template's identifier.",
  ).nullish(),
  "parameters": z.array(ArmTemplateParameterProperties).describe(
    "The parameters of the Azure Resource Manager template.",
  ).nullish(),
});

const EnvironmentProperties = z.looseObject({
  "deploymentProperties": EnvironmentDeploymentProperties.describe(
    "The deployment properties of the environment.",
  ).nullish(),
  "armTemplateDisplayName": z.string().describe(
    "The display name of the Azure Resource Manager template that produced the environment.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "The identifier of the resource group containing the environment's resources.",
  ).nullish(),
  "createdByUser": z.string().describe("The creator of the environment.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const DtlEnvironment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the environment.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EnvironmentProperties.describe(
    "The properties of the environment.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EnvironmentPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "userName": z.string().describe("Path parameter userName.").optional(),
  "name": z.string().describe(
    "Name of the lab-user-environment (path parameter environmentName).",
  ).optional(),
  "properties": EnvironmentPropertiesInput.describe(
    "The properties of the environment.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/users/environments. Registered at `@swamp/azure/devtestlab/lab-user-environment`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-user-environment",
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
        "Microsoft.DevTestLab/labs/users/environments as last read from Azure",
      schema: DtlEnvironment,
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
        "A lab-user-environment found by list, named from its ARM ID",
      schema: DtlEnvironment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-user-environment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get environment.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=deploymentProperties)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-user-environment is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=deploymentProperties)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of environments. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete environment. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-user-environment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=deploymentProperties)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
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
