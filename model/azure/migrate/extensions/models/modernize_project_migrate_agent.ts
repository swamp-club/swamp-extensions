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

// Auto-generated extension model for @swamp/azure/migrate/modernize-project-migrate-agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/modernizeProjects/migrateAgents.
 *
 * Gets the details of the modernizeProject agent.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents/{agentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents/{agentName}/refresh",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "modernizeProjects/migrateAgents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents/{agentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "modernizeProjectName": "modernizeProjectName",
      "agentName": "name",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IdentityModelInput = z.object({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Gets or sets the client/application Id of the SPN with which MigrateAgent communicates to\r\nservice.",
  ).nullish(),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "audience": z.string().describe(
    "Gets or sets the audience of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "Gets or sets the authority of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
});

const MigrateAgentModelCustomPropertiesInput = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type."),
});

const MigrateAgentModelPropertiesInput = z.object({
  "machineId": z.string().describe(
    "Gets or sets the machine Id where MigrateAgent is running.",
  ).nullish(),
  "machineName": z.string().describe(
    "Gets or sets the machine name where MigrateAgent is running.",
  ).nullish(),
  "authenticationIdentity": IdentityModelInput.describe("Identity model.")
    .nullish(),
  "customProperties": MigrateAgentModelCustomPropertiesInput.describe(
    "MigrateAgent model custom properties.",
  ).nullish(),
});

const IdentityModelCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "audience": z.string().nullish(),
  "aadAuthority": z.string().nullish(),
});

const VMwareMigrateAgentModelCustomPropertiesCreate: z.ZodType = z.looseObject({
  "instanceType": z.literal("VMwareMigrateAgentModelCustomProperties"),
  "vmwareSiteId": z.string().nullish(),
  "fabricFriendlyName": z.string().nullish(),
});

const MigrateAgentModelCustomPropertiesCreate: z.ZodType = z.union([
  VMwareMigrateAgentModelCustomPropertiesCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const MigrateAgentModelPropertiesCreate: z.ZodType = z.object({
  "machineId": z.string().nullish(),
  "machineName": z.string().nullish(),
  "authenticationIdentity": IdentityModelCreate.nullish(),
  "customProperties": MigrateAgentModelCustomPropertiesCreate.nullish(),
});

const IdentityModel = z.looseObject({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Gets or sets the client/application Id of the SPN with which MigrateAgent communicates to\r\nservice.",
  ).nullish(),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "audience": z.string().describe(
    "Gets or sets the audience of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "Gets or sets the authority of the SPN with which MigrateAgent communicates to service.",
  ).nullish(),
});

const InnerHealthErrorModel = z.looseObject({
  "id": z.string().describe("Gets the ID.").nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to\r\nuniquely identify the count of items affected by a specific category and severity\r\nas well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "id": z.string().describe("Gets the ID.").nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const MigrateAgentModelCustomProperties = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type.")
    .nullish(),
});

const MigrateAgentModelProperties = z.looseObject({
  "correlationId": z.string().describe(
    "Gets or sets the MigrateAgent correlation Id.",
  ).nullish(),
  "machineId": z.string().describe(
    "Gets or sets the machine Id where MigrateAgent is running.",
  ).nullish(),
  "machineName": z.string().describe(
    "Gets or sets the machine name where MigrateAgent is running.",
  ).nullish(),
  "authenticationIdentity": IdentityModel.describe("Identity model.").nullish(),
  "isResponsive": z.boolean().describe(
    "Gets or sets a value indicating whether MigrateAgent is responsive.",
  ).nullish(),
  "lastHeartbeat": z.string().describe(
    "Gets or sets the time when last heartbeat was sent by the MigrateAgent.",
  ).nullish(),
  "versionNumber": z.string().describe("Gets or sets the MigrateAgent version.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the MigrateAgent.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the list of health errors.",
  ).nullish(),
  "customProperties": MigrateAgentModelCustomProperties.describe(
    "MigrateAgent model custom properties.",
  ).nullish(),
});

const MigrateAgentModel = z.looseObject({
  "properties": MigrateAgentModelProperties.describe(
    "MigrateAgent model properties.",
  ).nullish(),
  "id": z.string().describe("Gets or sets the Id of the resource.").nullish(),
  "name": z.string().describe("Gets or sets the name of the resource.")
    .nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "systemData": z.looseObject({
    "createdBy": z.string().describe(
      "Gets or sets identity that created the resource.",
    ).nullish(),
    "createdByType": z.string().describe(
      "Gets or sets the type of identity that created the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "createdAt": z.string().describe(
      "Gets or sets the timestamp of resource creation (UTC).",
    ).nullish(),
    "lastModifiedBy": z.string().describe(
      "Gets or sets the identity that last modified the resource.",
    ).nullish(),
    "lastModifiedByType": z.string().describe(
      "Gets or sets the type of identity that last modified the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "lastModifiedAt": z.string().describe(
      "Gets or sets the timestamp of resource last modification (UTC).",
    ).nullish(),
  }).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MigrateAgentModelPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "modernizeProjectName": z.string().describe(
    "Path parameter modernizeProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the modernize-project-migrate-agent (path parameter agentName).",
  ).optional(),
  "properties": MigrateAgentModelPropertiesInput.describe(
    "MigrateAgent model properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/modernizeProjects/migrateAgents. Registered at `@swamp/azure/migrate/modernize-project-migrate-agent`. */
export const model = {
  type: "@swamp/azure/migrate/modernize-project-migrate-agent",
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
        "Microsoft.Migrate/modernizeProjects/migrateAgents as last read from Azure",
      schema: MigrateAgentModel,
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
        "Create the modernize-project-migrate-agent, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the modernizeProject agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the modernize-project-migrate-agent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the modernizeProject agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "refresh": {
      description: "Refreshes the modernizeProject agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
  },
};
