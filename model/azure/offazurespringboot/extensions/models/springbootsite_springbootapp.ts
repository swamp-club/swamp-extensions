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

// Auto-generated extension model for @swamp/azure/offazurespringboot/springbootsite-springbootapp
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzureSpringBoot/springbootsites/springbootapps.
 *
 * Get a springbootapps resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps/{springbootappsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps/{springbootappsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps/{springbootappsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps/{springbootappsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzureSpringBoot",
    "resourceType": "springbootsites/springbootapps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzureSpringBoot/springbootsites/{siteName}/springbootapps/{springbootappsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "springbootappsName": "name",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.appName",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.artifactName",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.appPort",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.appType",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationConfigurations",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationConfigurations[].key",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationConfigurations[].value",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.bindingPorts",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.buildJdkVersion",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.certificates",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.checksum",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.dependencies",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.environments",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.instanceCount",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.jarFileLocation",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.jvmMemoryInMB",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.jvmOptions",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.miscs",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.miscs[].key",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.miscs[].value",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.instances",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.instances[].machineArmId",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.instances[].instanceCount",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.instances[].jvmMemoryInMB",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.runtimeJdkVersion",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.servers",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.machineArmIds",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.springBootVersion",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.staticContentLocations",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.connectionStrings",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.lastModifiedTime",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.lastUpdatedTime",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].id",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].code",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].summaryMessage",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].runAsAccountId",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].message",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].possibleCauses",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].recommendedAction",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].severity",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.errors[].updatedTimeStamp",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.labels",
        "2024-04-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ErrorSchemaInput = z.object({
  "id": z.number().int().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCauses": z.string().describe("The error possible causes.").nullish(),
  "recommendedAction": z.string().describe("The error recommended action")
    .nullish(),
  "severity": z.string().describe("The error severity").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const SpringbootappsPropertiesInput = z.object({
  "appName": z.string().describe("The name of SpringBootApp.").nullish(),
  "artifactName": z.string().describe("The artifact name of SpringBootApp.")
    .nullish(),
  "appPort": z.number().int().describe("The application port.").nullish(),
  "appType": z.string().describe(
    "The application type, whether it is a SpringBoot app.",
  ).nullish(),
  "applicationConfigurations": z.array(z.object({
    "key": z.string().describe("The application config file name."),
    "value": z.string().describe(
      "The application config file content, only contains config keys.",
    ).nullish(),
  })).describe("The application configuration file list.").nullish(),
  "bindingPorts": z.array(z.number().int()).describe(
    "The application binding port list.",
  ).nullish(),
  "buildJdkVersion": z.string().describe("The jdk version in build.").nullish(),
  "certificates": z.array(z.string()).describe("The certificate file list.")
    .nullish(),
  "checksum": z.string().describe("The checksum of jar file.").nullish(),
  "dependencies": z.array(z.string()).describe("The dependency list.")
    .nullish(),
  "environments": z.array(z.string()).describe("The environment variable list.")
    .nullish(),
  "instanceCount": z.number().int().describe(
    "The total instance count the app deployed.",
  ).nullish(),
  "jarFileLocation": z.string().describe("The jar file location on the server.")
    .nullish(),
  "jvmMemoryInMB": z.number().int().describe("The jvm heap memory allocated.")
    .nullish(),
  "jvmOptions": z.array(z.string()).describe("The jvm options.").nullish(),
  "miscs": z.array(z.object({
    "key": z.string().describe("The miscs. key."),
    "value": z.string().describe("The miscs. value.").nullish(),
  })).describe("The other types of date collected.").nullish(),
  "instances": z.array(z.object({
    "machineArmId": z.string().describe(
      "The machine ARM resource Id of this app instance",
    ),
    "instanceCount": z.number().int().describe(
      "The instance count of this app instance",
    ).nullish(),
    "jvmMemoryInMB": z.number().int().describe(
      "The jvm heap memory allocated of this app instance",
    ).nullish(),
  })).describe("The breakdown info for app instances on all the servers")
    .nullish(),
  "runtimeJdkVersion": z.string().describe(
    "The jdk version installed on server",
  ).nullish(),
  "servers": z.array(z.string()).describe("The server list the app installed")
    .nullish(),
  "machineArmIds": z.array(z.string()).describe(
    "The machine ARM id list the app belongs to.",
  ).nullish(),
  "springBootVersion": z.string().describe("The spring boot version.")
    .nullish(),
  "staticContentLocations": z.array(z.string()).describe(
    "The static content location list.",
  ).nullish(),
  "connectionStrings": z.array(z.string()).describe(
    "The connection string list.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Time when this springbootapps jar file was last modified.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Time when this springbootapps instance was last refreshed.",
  ).nullish(),
  "errors": z.array(ErrorSchemaInput).describe("The list of errors.").nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels",
  ).nullish(),
});

const ErrorSchemaCreate: z.ZodType = z.object({
  "id": z.number().int().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const SpringbootappsPropertiesCreate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "artifactName": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "appType": z.string().nullish(),
  "applicationConfigurations": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).nullish(),
  "bindingPorts": z.array(z.number().int()).nullish(),
  "buildJdkVersion": z.string().nullish(),
  "certificates": z.array(z.string()).nullish(),
  "checksum": z.string().nullish(),
  "dependencies": z.array(z.string()).nullish(),
  "environments": z.array(z.string()).nullish(),
  "instanceCount": z.number().int().nullish(),
  "jarFileLocation": z.string().nullish(),
  "jvmMemoryInMB": z.number().int().nullish(),
  "jvmOptions": z.array(z.string()).nullish(),
  "miscs": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).nullish(),
  "instances": z.array(z.object({
    "machineArmId": z.string().nullish(),
    "instanceCount": z.number().int().nullish(),
    "jvmMemoryInMB": z.number().int().nullish(),
  })).nullish(),
  "runtimeJdkVersion": z.string().nullish(),
  "servers": z.array(z.string()).nullish(),
  "machineArmIds": z.array(z.string()).nullish(),
  "springBootVersion": z.string().nullish(),
  "staticContentLocations": z.array(z.string()).nullish(),
  "connectionStrings": z.array(z.string()).nullish(),
  "lastModifiedTime": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "errors": z.array(ErrorSchemaCreate).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ErrorSchemaUpdate: z.ZodType = z.object({
  "id": z.number().int().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const SpringbootappsPropertiesUpdate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "artifactName": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "appType": z.string().nullish(),
  "applicationConfigurations": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).nullish(),
  "bindingPorts": z.array(z.number().int()).nullish(),
  "buildJdkVersion": z.string().nullish(),
  "certificates": z.array(z.string()).nullish(),
  "checksum": z.string().nullish(),
  "dependencies": z.array(z.string()).nullish(),
  "environments": z.array(z.string()).nullish(),
  "instanceCount": z.number().int().nullish(),
  "jarFileLocation": z.string().nullish(),
  "jvmMemoryInMB": z.number().int().nullish(),
  "jvmOptions": z.array(z.string()).nullish(),
  "miscs": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).nullish(),
  "instances": z.array(z.object({
    "machineArmId": z.string().nullish(),
    "instanceCount": z.number().int().nullish(),
    "jvmMemoryInMB": z.number().int().nullish(),
  })).nullish(),
  "runtimeJdkVersion": z.string().nullish(),
  "servers": z.array(z.string()).nullish(),
  "machineArmIds": z.array(z.string()).nullish(),
  "springBootVersion": z.string().nullish(),
  "staticContentLocations": z.array(z.string()).nullish(),
  "connectionStrings": z.array(z.string()).nullish(),
  "lastModifiedTime": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "errors": z.array(ErrorSchemaUpdate).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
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

const ErrorSchema = z.looseObject({
  "id": z.number().int().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCauses": z.string().describe("The error possible causes.").nullish(),
  "recommendedAction": z.string().describe("The error recommended action")
    .nullish(),
  "severity": z.string().describe("The error severity").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const SpringbootappsProperties = z.looseObject({
  "appName": z.string().describe("The name of SpringBootApp.").nullish(),
  "artifactName": z.string().describe("The artifact name of SpringBootApp.")
    .nullish(),
  "appPort": z.number().int().describe("The application port.").nullish(),
  "appType": z.string().describe(
    "The application type, whether it is a SpringBoot app.",
  ).nullish(),
  "applicationConfigurations": z.array(z.looseObject({
    "key": z.string().describe("The application config file name.").nullish(),
    "value": z.string().describe(
      "The application config file content, only contains config keys.",
    ).nullish(),
  })).describe("The application configuration file list.").nullish(),
  "bindingPorts": z.array(z.number().int()).describe(
    "The application binding port list.",
  ).nullish(),
  "buildJdkVersion": z.string().describe("The jdk version in build.").nullish(),
  "certificates": z.array(z.string()).describe("The certificate file list.")
    .nullish(),
  "checksum": z.string().describe("The checksum of jar file.").nullish(),
  "dependencies": z.array(z.string()).describe("The dependency list.")
    .nullish(),
  "environments": z.array(z.string()).describe("The environment variable list.")
    .nullish(),
  "instanceCount": z.number().int().describe(
    "The total instance count the app deployed.",
  ).nullish(),
  "jarFileLocation": z.string().describe("The jar file location on the server.")
    .nullish(),
  "jvmMemoryInMB": z.number().int().describe("The jvm heap memory allocated.")
    .nullish(),
  "jvmOptions": z.array(z.string()).describe("The jvm options.").nullish(),
  "miscs": z.array(z.looseObject({
    "key": z.string().describe("The miscs. key.").nullish(),
    "value": z.string().describe("The miscs. value.").nullish(),
  })).describe("The other types of date collected.").nullish(),
  "instances": z.array(z.looseObject({
    "machineArmId": z.string().describe(
      "The machine ARM resource Id of this app instance",
    ).nullish(),
    "instanceCount": z.number().int().describe(
      "The instance count of this app instance",
    ).nullish(),
    "jvmMemoryInMB": z.number().int().describe(
      "The jvm heap memory allocated of this app instance",
    ).nullish(),
  })).describe("The breakdown info for app instances on all the servers")
    .nullish(),
  "runtimeJdkVersion": z.string().describe(
    "The jdk version installed on server",
  ).nullish(),
  "servers": z.array(z.string()).describe("The server list the app installed")
    .nullish(),
  "machineArmIds": z.array(z.string()).describe(
    "The machine ARM id list the app belongs to.",
  ).nullish(),
  "springBootVersion": z.string().describe("The spring boot version.")
    .nullish(),
  "staticContentLocations": z.array(z.string()).describe(
    "The static content location list.",
  ).nullish(),
  "connectionStrings": z.array(z.string()).describe(
    "The connection string list.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Time when this springbootapps jar file was last modified.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Time when this springbootapps instance was last refreshed.",
  ).nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
  "errors": z.array(ErrorSchema).describe("The list of errors.").nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels",
  ).nullish(),
});

const SpringbootappsModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SpringbootappsProperties.describe(
    "The springbootapps resource definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SpringbootappsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SpringbootappsPropertiesUpdate.nullish(),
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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the springbootsite-springbootapp (path parameter springbootappsName).",
  ).optional(),
  "properties": SpringbootappsPropertiesInput.describe(
    "The springbootapps resource definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzureSpringBoot/springbootsites/springbootapps. Registered at `@swamp/azure/offazurespringboot/springbootsite-springbootapp`. */
export const model = {
  type: "@swamp/azure/offazurespringboot/springbootsite-springbootapp",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, name, properties",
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
        "Microsoft.OffAzureSpringBoot/springbootsites/springbootapps as last read from Azure",
      schema: SpringbootappsModel,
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
        "A springbootsite-springbootapp found by list, named from its ARM ID",
      schema: SpringbootappsModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the springbootsite-springbootapp, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a springbootapps resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the springbootsite-springbootapp is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a springbootapps resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a springbootapps resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List springbootsite-springbootapp resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
  },
};
