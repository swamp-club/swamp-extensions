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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-migration-entity
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/migrationEntities.
 *
 * Migration Entity resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities/{migrationEntityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities/{migrationEntityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities/{migrationEntityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities/{migrationEntityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/migrationEntities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/migrationEntities/{migrationEntityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "migrationEntityName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-06-01-preview",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-03-30-preview",
    ],
    "fieldVersions": [
      [
        "properties.toolReportedMigrationStatus",
        "2026-08-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MigrationSpecificPropertiesBaseInput = z.looseObject({
  "instanceType": z.string().describe(
    "Discriminator for migration specific properties. Known values: ServerMigration.",
  ),
});

const MigrationEntityPropertiesInput = z.object({
  "partnerResourceArmId": z.string().describe(
    "ARM Resource Identifier for the partner resource.",
  ).nullish(),
  "targetAzureResourceArmId": z.string().describe(
    "target Azure Resource ARM Id.",
  ).nullish(),
  "associatedInventoryResourceId": z.string().describe(
    "inventory resource id ",
  ),
  "inventoryDisplayName": z.string().describe("Display Name of the Workload."),
  "associatedAssessmentId": z.string().describe("Associated Assessment Id")
    .nullish(),
  "associatedWaveId": z.string().describe("associated Wave Id").nullish(),
  "associatedMigrationEntityGroupIds": z.array(z.string()).describe(
    "associated Migration Entity Group Id",
  ).nullish(),
  "target": z.string().describe("Target of the Migration Entity.").nullish(),
  "executionStage": z.string().describe("Execution Stage of Migration Entity.")
    .nullish(),
  "executionStatus": z.string().describe(
    "Execution Status of Migration Entity.",
  ).nullish(),
  "migrationSpecificProperties": MigrationSpecificPropertiesBaseInput.describe(
    "Migration specific properties for the entity.",
  ).nullish(),
  "migrationTool": z.string().describe(
    "Migration Tool of the Migration Entity.",
  ).nullish(),
  "migrationPath": z.string().describe("Migration path").nullish(),
  "assessedEntityArmId": z.string().describe(
    "Assessed Entity Azure resource Id",
  ).nullish(),
  "toolReportedMigrationStatus": z.string().describe(
    "Migration status reported by the migration tool.",
  ).nullish(),
});

const ServerMigrationSpecificPropertiesCreate: z.ZodType = z.object({
  "instanceType": z.literal("ServerMigration"),
  "drApplianceInventoryId": z.string().nullish(),
  "currentJobId": z.string().nullish(),
});

const MigrationSpecificPropertiesBaseCreate: z.ZodType = z.union([
  ServerMigrationSpecificPropertiesCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const MigrationEntityPropertiesCreate: z.ZodType = z.object({
  "partnerResourceArmId": z.string().nullish(),
  "targetAzureResourceArmId": z.string().nullish(),
  "associatedInventoryResourceId": z.string().nullish(),
  "inventoryDisplayName": z.string().nullish(),
  "associatedAssessmentId": z.string().nullish(),
  "associatedWaveId": z.string().nullish(),
  "associatedMigrationEntityGroupIds": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "executionStage": z.string().nullish(),
  "executionStatus": z.string().nullish(),
  "migrationSpecificProperties": MigrationSpecificPropertiesBaseCreate
    .nullish(),
  "migrationTool": z.string().nullish(),
  "migrationPath": z.string().nullish(),
  "assessedEntityArmId": z.string().nullish(),
  "toolReportedMigrationStatus": z.string().nullish(),
});

const MigrationEntityPatchPropertiesUpdate: z.ZodType = z.object({
  "executionStage": z.string().nullish(),
  "executionStatus": z.string().nullish(),
  "toolReportedMigrationStatus": z.string().nullish(),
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

const MigrationSpecificPropertiesBase = z.looseObject({
  "instanceType": z.string().describe(
    "Discriminator for migration specific properties.",
  ).nullish(),
});

const MigrationEntityProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "partnerResourceArmId": z.string().describe(
    "ARM Resource Identifier for the partner resource.",
  ).nullish(),
  "targetAzureResourceArmId": z.string().describe(
    "target Azure Resource ARM Id.",
  ).nullish(),
  "associatedInventoryResourceId": z.string().describe("inventory resource id ")
    .nullish(),
  "inventoryDisplayName": z.string().describe("Display Name of the Workload.")
    .nullish(),
  "associatedAssessmentId": z.string().describe("Associated Assessment Id")
    .nullish(),
  "associatedWaveId": z.string().describe("associated Wave Id").nullish(),
  "associatedMigrationEntityGroupIds": z.array(z.string()).describe(
    "associated Migration Entity Group Id",
  ).nullish(),
  "executionStartDate": z.string().describe(
    "Execution start date for Migration Entity.",
  ).nullish(),
  "target": z.string().describe("Target of the Migration Entity.").nullish(),
  "migrationStrategy": z.string().describe("Strategy of Migration Entity.")
    .nullish(),
  "executionStage": z.string().describe("Execution Stage of Migration Entity.")
    .nullish(),
  "executionStatus": z.string().describe(
    "Execution Status of Migration Entity.",
  ).nullish(),
  "executionReadiness": z.string().describe(
    "Execution Readiness of Migration Entity.",
  ).nullish(),
  "migrationSpecificProperties": MigrationSpecificPropertiesBase.describe(
    "Migration specific properties for the entity.",
  ).nullish(),
  "migrationTool": z.string().describe(
    "Migration Tool of the Migration Entity.",
  ).nullish(),
  "migrationPath": z.string().describe("Migration path").nullish(),
  "assessedEntityArmId": z.string().describe(
    "Assessed Entity Azure resource Id",
  ).nullish(),
  "toolReportedMigrationStatus": z.string().describe(
    "Migration status reported by the migration tool.",
  ).nullish(),
});

const MigrationEntity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Migration Entity ARM name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MigrationEntityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MigrationEntityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MigrationEntityPatchPropertiesUpdate.nullish(),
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the migrate-project-migration-entity (path parameter migrationEntityName).",
  ).optional(),
  "properties": z.object({
    "partnerResourceArmId": z.string().describe(
      "ARM Resource Identifier for the partner resource.",
    ).nullish(),
    "targetAzureResourceArmId": z.string().describe(
      "target Azure Resource ARM Id.",
    ).nullish(),
    "associatedInventoryResourceId": z.string().describe(
      "inventory resource id ",
    ).nullish(),
    "inventoryDisplayName": z.string().describe("Display Name of the Workload.")
      .nullish(),
    "associatedAssessmentId": z.string().describe("Associated Assessment Id")
      .nullish(),
    "associatedWaveId": z.string().describe("associated Wave Id").nullish(),
    "associatedMigrationEntityGroupIds": z.array(z.string()).describe(
      "associated Migration Entity Group Id",
    ).nullish(),
    "target": z.string().describe("Target of the Migration Entity.").nullish(),
    "executionStage": z.string().describe(
      "Execution Stage of Migration Entity.",
    ).nullish(),
    "executionStatus": z.string().describe(
      "Execution Status of Migration Entity.",
    ).nullish(),
    "migrationSpecificProperties": z.looseObject({
      "instanceType": z.union([z.string(), z.literal("ServerMigration")])
        .describe(
          "Discriminator for migration specific properties. Known values: ServerMigration.",
        ).nullish(),
      "drApplianceInventoryId": z.string().nullish(),
      "currentJobId": z.string().nullish(),
    }).describe("Migration specific properties for the entity.").nullish(),
    "migrationTool": z.string().describe(
      "Migration Tool of the Migration Entity.",
    ).nullish(),
    "migrationPath": z.string().describe("Migration path").nullish(),
    "assessedEntityArmId": z.string().describe(
      "Assessed Entity Azure resource Id",
    ).nullish(),
    "toolReportedMigrationStatus": z.string().describe(
      "Migration status reported by the migration tool.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/migrationEntities. Registered at `@swamp/azure/migrate/migrate-project-migration-entity`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-migration-entity",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Migrate/migrateProjects/migrationEntities as last read from Azure",
      schema: MigrationEntity,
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
        "A migrate-project-migration-entity found by list, named from its ARM ID",
      schema: MigrationEntity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the migrate-project-migration-entity, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MigrationEntity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-migration-entity is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a migration entity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MigrationEntity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project-migration-entity resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
