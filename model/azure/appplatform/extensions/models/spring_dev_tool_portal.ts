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

// Auto-generated extension model for @swamp/azure/appplatform/spring-dev-tool-portal
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/DevToolPortals.
 *
 * Get the Application Live  and its properties.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/DevToolPortals/{devToolPortalName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/DevToolPortals/{devToolPortalName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/DevToolPortals/{devToolPortalName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/devToolPortals",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/DevToolPortals",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/DevToolPortals/{devToolPortalName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "devToolPortalName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-12-01",
        null,
      ],
      [
        "properties.public",
        "2023-12-01",
        null,
      ],
      [
        "properties.ssoProperties",
        "2023-12-01",
        null,
      ],
      [
        "properties.ssoProperties.scopes",
        "2023-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientId",
        "2023-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientSecret",
        "2023-12-01",
        null,
      ],
      [
        "properties.ssoProperties.metadataUrl",
        "2023-12-01",
        null,
      ],
      [
        "properties.features",
        "2023-12-01",
        null,
      ],
      [
        "properties.features.applicationAccelerator",
        "2023-12-01",
        null,
      ],
      [
        "properties.features.applicationAccelerator.state",
        "2023-12-01",
        null,
      ],
      [
        "properties.features.applicationLiveView",
        "2023-12-01",
        null,
      ],
      [
        "properties.features.applicationLiveView.state",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DevToolPortalSsoPropertiesInput = z.object({
  "scopes": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "metadataUrl": z.string().describe(
    "The URI of a JSON file with generic OIDC provider configuration.",
  ).nullish(),
});

const DevToolPortalFeatureDetailInput = z.object({
  "state": z.string().describe(
    "State of the plugin Known values: Enabled, Disabled.",
  ).nullish(),
});

const DevToolPortalFeatureSettingsInput = z.object({
  "applicationAccelerator": DevToolPortalFeatureDetailInput.describe(
    "Detail of Accelerator plugin",
  ).nullish(),
  "applicationLiveView": DevToolPortalFeatureDetailInput.describe(
    "Detail of App Live View plugin",
  ).nullish(),
});

const DevToolPortalPropertiesInput = z.object({
  "public": z.boolean().describe(
    "Indicates whether the resource exposes public endpoint",
  ).nullish(),
  "ssoProperties": DevToolPortalSsoPropertiesInput.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "features": DevToolPortalFeatureSettingsInput.describe(
    "Settings for Dev Tool Portal",
  ).nullish(),
});

const DevToolPortalSsoPropertiesCreate: z.ZodType = z.object({
  "scopes": z.array(z.string()).nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "metadataUrl": z.string().nullish(),
});

const DevToolPortalFeatureDetailCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const DevToolPortalFeatureSettingsCreate: z.ZodType = z.object({
  "applicationAccelerator": DevToolPortalFeatureDetailCreate.nullish(),
  "applicationLiveView": DevToolPortalFeatureDetailCreate.nullish(),
});

const DevToolPortalPropertiesCreate: z.ZodType = z.object({
  "public": z.boolean().nullish(),
  "ssoProperties": DevToolPortalSsoPropertiesCreate.nullish(),
  "features": DevToolPortalFeatureSettingsCreate.nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const DevToolPortalResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "Cpu quantity allocated to each Dev Tool Portal instance. 1 core can be represented by 1 or 1000m",
  ).nullish(),
  "memory": z.string().describe(
    "Memory quantity allocated to each Dev Tool Portal instance. 1 GB can be represented by 1Gi or 1024Mi.",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Desired instance count of Dev Tool Portal.",
  ).nullish(),
});

const DevToolPortalInstance = z.looseObject({
  "name": z.string().describe("Name of the Dev Tool Portal instance.")
    .nullish(),
  "status": z.string().describe(
    "Status of the Dev Tool Portal instance. It can be Pending, Running, Succeeded, Failed, Unknown.",
  ).nullish(),
});

const DevToolPortalComponent = z.looseObject({
  "name": z.string().nullish(),
  "resourceRequests": DevToolPortalResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "instances": z.array(DevToolPortalInstance).describe(
    "Collection of instances belong to Dev Tool Portal.",
  ).nullish(),
});

const DevToolPortalSsoProperties = z.looseObject({
  "scopes": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "metadataUrl": z.string().describe(
    "The URI of a JSON file with generic OIDC provider configuration.",
  ).nullish(),
});

const DevToolPortalFeatureDetail = z.looseObject({
  "state": z.string().describe("State of the plugin").nullish(),
  "route": z.string().describe("Route path to visit the plugin").nullish(),
});

const DevToolPortalFeatureSettings = z.looseObject({
  "applicationAccelerator": DevToolPortalFeatureDetail.describe(
    "Detail of Accelerator plugin",
  ).nullish(),
  "applicationLiveView": DevToolPortalFeatureDetail.describe(
    "Detail of App Live View plugin",
  ).nullish(),
});

const DevToolPortalProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the Dev Tool Portal.")
    .nullish(),
  "components": z.array(DevToolPortalComponent).describe(
    "Collection of components belong to Dev Tool Portal.",
  ).nullish(),
  "public": z.boolean().describe(
    "Indicates whether the resource exposes public endpoint",
  ).nullish(),
  "url": z.string().describe(
    "URL of the resource, exposed when 'public' is true.",
  ).nullish(),
  "ssoProperties": DevToolPortalSsoProperties.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "features": DevToolPortalFeatureSettings.describe(
    "Settings for Dev Tool Portal",
  ).nullish(),
});

const DevToolPortalResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": DevToolPortalProperties.describe(
    "Dev Tool Portal properties payload",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DevToolPortalPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the spring-dev-tool-portal (path parameter devToolPortalName).",
  ).optional(),
  "properties": DevToolPortalPropertiesInput.describe(
    "Dev Tool Portal properties payload",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/DevToolPortals. Registered at `@swamp/azure/appplatform/spring-dev-tool-portal`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-dev-tool-portal",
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
        "Microsoft.AppPlatform/Spring/DevToolPortals as last read from Azure",
      schema: DevToolPortalResource,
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
        "A spring-dev-tool-portal found by list, named from its ARM ID",
      schema: DevToolPortalResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-dev-tool-portal, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Application Live  and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-dev-tool-portal is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Disable the default Dev Tool Portal.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-dev-tool-portal resources; each is stored as an item named from its ARM ID. Operations: list.",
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
