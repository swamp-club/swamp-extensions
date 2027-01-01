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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects.
 *
 * Get information related to a specific migrate project. Returns a json object of type 'migrateProject' as specified in the models section.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Migrate/migrateProjects",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "createWavesFromPlan": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/createWavesFromPlan",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "assessmentArmId",
        "wire": "assessmentArmId",
      },
      {
        "arg": "migrationPath",
        "wire": "migrationPath",
      },
      {
        "arg": "waveSelection",
        "wire": "waveSelection",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "fetchSasUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/fetchSASUri",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "assessmentArmId",
        "wire": "assessmentArmId",
      },
      {
        "arg": "migrationPath",
        "wire": "migrationPath",
      },
      {
        "arg": "sasVersionId",
        "wire": "sasVersionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "generateWavePlan": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/generateWavePlan",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "assessmentArmId",
        "wire": "assessmentArmId",
      },
      {
        "arg": "migrationPath",
        "wire": "migrationPath",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "getWavePlans": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/getWavePlans",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "assessmentArmId",
        "wire": "assessmentArmId",
      },
      {
        "arg": "migrationPath",
        "wire": "migrationPath",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "importWavePlan": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/importWavePlan",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "assessmentArmId",
        "wire": "assessmentArmId",
      },
      {
        "arg": "migrationPath",
        "wire": "migrationPath",
      },
      {
        "arg": "sasVersionId",
        "wire": "sasVersionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "refreshEntities": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/refreshEntities",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "migrationEntityIds",
        "wire": "migrationEntityIds",
      },
      {
        "arg": "migrationEntityGroupIds",
        "wire": "migrationEntityGroupIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
  "refreshSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/refreshSummary",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "goal",
        "wire": "goal",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "registerTool": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/registerTool",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tool",
        "wire": "tool",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "getToolRegistrationDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/registrationDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tool",
        "wire": "tool",
      },
      {
        "arg": "applicationDetails",
        "wire": "applicationDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "getSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/taskSummary",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scopeId",
        "wire": "scopeId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
    "pathArgs": {
      "projectName": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MigrateProjectPropertiesInput = z.object({
  "serviceEndpoint": z.string().describe("Service endpoint.").nullish(),
  "utilityStorageAccountId": z.string().describe("Utility storage account id.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the state of public network access. Known values: NotSpecified, Enabled, Disabled.",
  ).nullish(),
});

const MigrateProjectPropertiesCreate: z.ZodType = z.object({
  "serviceEndpoint": z.string().nullish(),
  "utilityStorageAccountId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const MigrateProjectPropertiesUpdate: z.ZodType = z.object({
  "serviceEndpoint": z.string().nullish(),
  "utilityStorageAccountId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const WaveSelectionItemInput = z.object({
  "waveName": z.string().describe(
    "The ARM-compliant wave resource name used to create the wave.",
  ),
  "waveDisplayName": z.string().describe(
    "Optional friendly name used during wave creation.",
  ).nullish(),
});

const AadAppDetailsInput = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
});

const ProjectSummary = z.looseObject({
  "instanceType": z.string().describe("Instance type.").nullish(),
  "refreshSummaryState": z.string().describe("Refresh summary state.")
    .nullish(),
  "lastSummaryRefreshedTime": z.string().describe("Last summary refresh time.")
    .nullish(),
  "extendedSummary": z.record(z.string(), z.string().nullable()).describe(
    "Extended summary.",
  ).nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("Private link connection state.").nullish(),
  "description": z.string().describe("Description of the object.").nullish(),
  "actionsRequired": z.string().describe("Action required.").nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "privateEndpoint": ResourceId.describe(
    "Defines resource ID of a private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Gets the properties of the object.").nullish(),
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

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("Relative URL to get this Sites.").nullish(),
  "name": z.string().describe("Gets the name of the resource.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "eTag": z.string().describe(
    "Gets the tag for optimistic concurrency control.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Gets the properties of the object.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const MigrateProjectProperties = z.looseObject({
  "registeredTools": z.array(z.string()).describe(
    "Register tools inside project.",
  ).nullish(),
  "serviceEndpoint": z.string().describe("Service endpoint.").nullish(),
  "summary": z.record(z.string(), ProjectSummary.nullable()).describe(
    "Project summary.",
  ).nullish(),
  "lastSummaryRefreshedTime": z.string().describe("Last summary refresh time.")
    .nullish(),
  "refreshSummaryState": z.string().describe("Refresh summary state.")
    .nullish(),
  "utilityStorageAccountId": z.string().describe("Utility storage account id.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the state of public network access.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Gets the private endpoint connections.",
  ).nullish(),
});

const MigrateProject = z.looseObject({
  "properties": MigrateProjectProperties.describe(
    "Properties of a migrate project.",
  ).nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "location": z.string().describe("Azure location in which project is created.")
    .nullish(),
  "id": z.string().describe(
    "Path reference to this project /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}",
  ).nullish(),
  "name": z.string().describe("Name of the project.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/migrateProjects].",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MigrateProjectPropertiesCreate.nullish(),
  "eTag": z.string().nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MigrateProjectPropertiesUpdate.nullish(),
  "eTag": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the migrate-project (path parameter migrateProjectName).",
  ).optional(),
  "properties": MigrateProjectPropertiesInput.describe(
    "Properties of a migrate project.",
  ).nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "location": z.string().describe(
    "Azure location in which project is created. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects. Registered at `@swamp/azure/migrate/migrate-project`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project",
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
      description: "Microsoft.Migrate/migrateProjects as last read from Azure",
      schema: MigrateProject,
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
      description: "A migrate-project found by list, named from its ARM ID",
      schema: MigrateProject,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the migrate-project, or converge it to the definition (PUT is idempotent).",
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
        "Get information related to a specific migrate project. Returns a json object of type 'migrateProject' as specified in the models section.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a project with specified name. Supports partial updates, for example only tags can be provided.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the migrate project. It deletes summary of the project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
    "createWavesFromPlan": {
      description:
        "Create waves from a previously generated wave plan based on assessment data and selected wave names.",
      arguments: z.object({
        "assessmentArmId": z.string().describe(
          "The assessment ARM ID to capture migration preference, saving and scope.",
        ).nullish(),
        "migrationPath": z.string().describe("The migration path preference.")
          .nullish(),
        "waveSelection": z.array(WaveSelectionItemInput).describe(
          "The wave selection list. If null or empty, all waves from the wave plan will be included.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createWavesFromPlan"],
          "createWavesFromPlan",
          args,
          true,
          "secretResult",
        ),
    },
    "fetchSasUri": {
      description:
        "Mint a write-only SAS URI for customer CSV uploads, later consumed by importWavePlan.",
      arguments: z.object({
        "assessmentArmId": z.string().describe(
          "The assessment ARM ID identifying the wave plan to amend.",
        ).nullish(),
        "migrationPath": z.string().describe(
          "The migration path identifying the wave plan to amend.",
        ).nullish(),
        "sasVersionId": z.string().describe(
          "An optional caller-supplied SAS version ID folded into the deterministic staging blob name so concurrent upload sessions stage to distinct blobs.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchSasUri"],
          "fetchSasUri",
          args,
          true,
          "secretResult",
        ),
    },
    "generateWavePlan": {
      description: "A long-running resource action.",
      arguments: z.object({
        "assessmentArmId": z.string().describe(
          "ARM Id of the assessment for which the wave plan report is to be generated.",
        ).nullish(),
        "migrationPath": z.string().describe(
          "Optional. Specify the migration path for which the wave plan report is to be generated. If not specified, the default will be used",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateWavePlan"],
          "generateWavePlan",
          args,
          true,
        ),
    },
    "getWavePlans": {
      description:
        "List wave plans previously generated for a given assessment, optionally scoped to a migration path.",
      arguments: z.object({
        "assessmentArmId": z.string().describe(
          "The assessment ARM ID to scope the listing to.",
        ).nullish(),
        "migrationPath": z.string().describe(
          "The optional migration path filter. When omitted, plans across all migration paths are returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getWavePlans"],
          "getWavePlans",
          args,
          false,
        ),
    },
    "importWavePlan": {
      description:
        "Ingest a customer-uploaded wave-plan CSV and produce the updated wave-plan artifacts. Long-running operation.",
      arguments: z.object({
        "assessmentArmId": z.string().describe(
          "The assessment ARM ID to scope the import to.",
        ).nullish(),
        "migrationPath": z.string().describe(
          "The migration path identifying the existing wave plan being amended.",
        ).nullish(),
        "sasVersionId": z.string().describe(
          "An optional caller-supplied SAS version ID. Must match the value passed to fetchSASUri when the CSV was staged.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importWavePlan"],
          "importWavePlan",
          args,
          true,
        ),
    },
    "refreshEntities": {
      description:
        "Refresh execution status for migration entities and groups within a migrate project. This operation triggers status updates from partner migration services.",
      arguments: z.object({
        "migrationEntityIds": z.array(z.string()).describe(
          "List of migration entity ARM IDs to refresh. Each ID must be a fully qualified ARM resource ID belonging to the same subscription and resource group as the migrate project.",
        ).nullish(),
        "migrationEntityGroupIds": z.array(z.string()).describe(
          "List of migration entity group ARM IDs. All entities within these groups will be refreshed. Each ID must be a fully qualified ARM resource ID belonging to the same subscription and resource group as the migrate project.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshEntities"],
          "refreshEntities",
          args,
          true,
        ),
    },
    "refreshSummary": {
      description: "Refresh the summary of the migrate project.",
      arguments: z.object({
        "goal": z.string().describe(
          "Gets or sets the goal for which summary needs to be refreshed. Known values: Servers, Databases.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSummary"],
          "refreshSummary",
          args,
          true,
        ),
    },
    "registerTool": {
      description: "Registers a tool with the migrate project.",
      arguments: z.object({
        "tool": z.string().describe(
          "Gets or sets the tool to be registered. Known values: ServerDiscovery, ServerAssessment, ServerMigration, Cloudamize, Turbonomic, Zerto, CorentTech, ServerAssessmentV1, ServerMigration_Replication, Carbonite, DataMigrationAssistant, DatabaseMigrationService, Device42, JetStream, RackWare, UnifyCloud, Flexera, ServerDiscovery_Import, Lakeside, AppServiceMigrationAssistant, Movere, CloudSphere, Modernization, ServerMigration_DataReplication, Unknown.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["registerTool"],
          "registerTool",
          args,
          true,
        ),
    },
    "getToolRegistrationDetails": {
      description: "getToolRegistrationDetails",
      arguments: z.object({
        "tool": z.string().describe(
          "Known values: ServerDiscovery, ServerAssessment, ServerMigration, Cloudamize, Turbonomic, Zerto, CorentTech, ServerAssessmentV1, ServerMigration_Replication, Carbonite, DataMigrationAssistant, DatabaseMigrationService, Device42, JetStream, RackWare, UnifyCloud, Flexera, ServerDiscovery_Import, Lakeside, AppServiceMigrationAssistant, Movere, CloudSphere, Modernization, ServerMigration_DataReplication, Unknown.",
        ).nullish(),
        "applicationDetails": AadAppDetailsInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getToolRegistrationDetails"],
          "getToolRegistrationDetails",
          args,
          false,
        ),
    },
    "getSummary": {
      description: "Retrieves task summary across all tasks in the project.",
      arguments: z.object({
        "scopeId": z.string().describe("Task Scope ARM Id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSummary"],
          "getSummary",
          args,
          false,
        ),
    },
  },
};
