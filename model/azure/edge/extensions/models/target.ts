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

// Auto-generated extension model for @swamp/azure/edge/target
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Edge/targets.
 *
 * Target Resource. Represents a resource to be deployed on the edge.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Edge/targets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "installSolution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/installSolution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solution",
        "wire": "solution",
      },
      {
        "arg": "solutionVersion",
        "wire": "solutionVersion",
      },
      {
        "arg": "solutionVersionId",
        "wire": "solutionVersionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "uninstallSolution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/uninstallSolution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solutionName",
        "wire": "solutionName",
      },
      {
        "arg": "solutionTemplateId",
        "wire": "solutionTemplateId",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "removeRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/removeRevision",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solution",
        "wire": "solution",
      },
      {
        "arg": "solutionTemplateId",
        "wire": "solutionTemplateId",
      },
      {
        "arg": "solutionVersion",
        "wire": "solutionVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "resolveConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/resolveConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solutionTemplate",
        "wire": "solutionTemplate",
      },
      {
        "arg": "solutionTemplateVersion",
        "wire": "solutionTemplateVersion",
      },
      {
        "arg": "solutionTemplateVersionId",
        "wire": "solutionTemplateVersionId",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
      {
        "arg": "solutionDependencies",
        "wire": "solutionDependencies",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "reviewSolutionVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/reviewSolutionVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solutionTemplate",
        "wire": "solutionTemplate",
      },
      {
        "arg": "solutionTemplateVersion",
        "wire": "solutionTemplateVersion",
      },
      {
        "arg": "solutionTemplateVersionId",
        "wire": "solutionTemplateVersionId",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
      {
        "arg": "solutionDependencies",
        "wire": "solutionDependencies",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "publishSolutionVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/publishSolutionVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solution",
        "wire": "solution",
      },
      {
        "arg": "solutionVersion",
        "wire": "solutionVersion",
      },
      {
        "arg": "reviewId",
        "wire": "reviewId",
      },
      {
        "arg": "solutionVersionId",
        "wire": "solutionVersionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "updateExternalValidationStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/updateExternalValidationStatus",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solutionVersionId",
        "wire": "solutionVersionId",
      },
      {
        "arg": "errorDetails",
        "wire": "errorDetails",
      },
      {
        "arg": "externalValidationId",
        "wire": "externalValidationId",
      },
      {
        "arg": "validationStatus",
        "wire": "validationStatus",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "unstageSolutionVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}/unstageSolutionVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "solution",
        "wire": "solution",
      },
      {
        "arg": "solutionVersion",
        "wire": "solutionVersion",
      },
      {
        "arg": "reviewId",
        "wire": "reviewId",
      },
      {
        "arg": "solutionVersionId",
        "wire": "solutionVersionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Edge",
    "resourceType": "targets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/targets/{targetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "targetName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExtendedLocationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const TargetPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "contextId": z.string().nullish(),
  "targetSpecification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "hierarchyLevel": z.string().nullish(),
  "solutionScope": z.string().nullish(),
  "state": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const TargetUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "contextId": z.string().nullish(),
  "targetSpecification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "hierarchyLevel": z.string().nullish(),
  "solutionScope": z.string().nullish(),
  "state": z.string().nullish(),
});

const SolutionDependencyParameterInput: z.ZodType = z.object({
  "solutionVersionId": z.string().describe("Solution Version Id").nullish(),
  "solutionTemplateId": z.string().describe("Solution Template Id").nullish(),
  "solutionTemplateVersion": z.string().describe("Solution Template Version")
    .nullish(),
  "solutionInstanceName": z.string().describe("Solution Instance Name")
    .nullish(),
  "targetId": z.string().describe("Target Id").nullish(),
  "dependencies": z.array(z.lazy(() => SolutionDependencyParameterInput))
    .describe("Solution dependencies").nullish(),
});

const ErrorDetailInput: z.ZodType = z.object({});

const SystemData: z.ZodType = z.looseObject({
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

const ComponentStatus: z.ZodType = z.looseObject({
  "name": z.string().describe("Component name").nullish(),
  "status": z.string().describe("Component status").nullish(),
});

const TargetStatus: z.ZodType = z.looseObject({
  "name": z.string().describe("Target name").nullish(),
  "status": z.string().describe("Target status").nullish(),
  "componentStatuses": z.array(ComponentStatus).describe("Component statuses")
    .nullish(),
});

const DeploymentStatus: z.ZodType = z.looseObject({
  "lastModified": z.string().describe("The lastModified of the Status")
    .nullish(),
  "deployed": z.number().int().describe("Indicates if Instance is deployed")
    .nullish(),
  "expectedRunningJobId": z.number().int().describe(
    "The expected running job id",
  ).nullish(),
  "runningJobId": z.number().int().describe("The running job id").nullish(),
  "status": z.string().describe("Deployment status").nullish(),
  "statusDetails": z.string().describe("Status details").nullish(),
  "generation": z.number().int().describe("Deployment Generation").nullish(),
  "targetStatuses": z.array(TargetStatus).describe("Target resource statuses")
    .nullish(),
});

const TargetProperties: z.ZodType = z.looseObject({
  "description": z.string().describe("Description of target").nullish(),
  "displayName": z.string().describe("Display name of target").nullish(),
  "contextId": z.string().describe("ArmId of Context").nullish(),
  "targetSpecification": z.record(z.string(), z.unknown().nullable()).describe(
    "target spec",
  ).nullish(),
  "capabilities": z.array(z.string()).describe("List of capabilities")
    .nullish(),
  "hierarchyLevel": z.string().describe("Hierarchy Level").nullish(),
  "status": DeploymentStatus.describe("Status of target").nullish(),
  "solutionScope": z.string().describe("Scope of the target resource")
    .nullish(),
  "state": z.string().describe("State of resource").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Initialized"),
    z.literal("InProgress"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of resource").nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Target: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the target").nullish(),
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
  "properties": TargetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": TargetPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": TargetUpdatePropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the target (path parameter targetName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe("Description of target").nullish(),
    "displayName": z.string().describe("Display name of target").nullish(),
    "contextId": z.string().describe("ArmId of Context").nullish(),
    "targetSpecification": z.record(z.string(), z.unknown().nullable())
      .describe("target spec").nullish(),
    "capabilities": z.array(z.string()).describe("List of capabilities")
      .nullish(),
    "hierarchyLevel": z.string().describe("Hierarchy Level").nullish(),
    "solutionScope": z.string().describe("Scope of the target resource")
      .nullish(),
    "state": z.string().describe(
      "State of resource Known values: active, inactive.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Edge/targets. Registered at `@swamp/azure/edge/target`. */
export const model = {
  type: "@swamp/azure/edge/target",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, extendedLocation",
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
      description: "Microsoft.Edge/targets as last read from Azure",
      schema: Target,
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
      description: "A target found by list, named from its ARM ID",
      schema: Target,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the target, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Target Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the target is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "update a Target Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Target Resource",
      arguments: z.object({
        "forceDelete": z.boolean().describe("Force delete").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List target resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "installSolution": {
      description: "Post request to deploy",
      arguments: z.object({
        "solution": z.string().describe("Solution Name").nullish(),
        "solutionVersion": z.string().describe("Solution Version Name")
          .nullish(),
        "solutionVersionId": z.string().describe("Solution Version ARM Id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["installSolution"],
          "installSolution",
          args,
          true,
        ),
    },
    "uninstallSolution": {
      description: "Post request to uninstall",
      arguments: z.object({
        "solutionName": z.string().describe("Solution Name").nullish(),
        "solutionTemplateId": z.string().describe("Solution Template ARM Id")
          .nullish(),
        "solutionInstanceName": z.string().describe("Solution Instance Name")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["uninstallSolution"],
          "uninstallSolution",
          args,
          true,
        ),
    },
    "removeRevision": {
      description: "Post request to remove solution version revision",
      arguments: z.object({
        "solution": z.string().describe("Solution Name").nullish(),
        "solutionTemplateId": z.string().describe("Solution Template ARM Id")
          .nullish(),
        "solutionVersion": z.string().describe("Solution Version Name")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeRevision"],
          "removeRevision",
          args,
          true,
        ),
    },
    "resolveConfiguration": {
      description: "Post request to resolve configuration",
      arguments: z.object({
        "solutionTemplate": z.string().describe("Solution Template Name")
          .nullish(),
        "solutionTemplateVersion": z.string().describe(
          "Solution Template Version Name",
        ).nullish(),
        "solutionTemplateVersionId": z.string().describe(
          "Solution Template Version ARM Id",
        ).nullish(),
        "solutionInstanceName": z.string().describe("Solution Instance Name")
          .nullish(),
        "solutionDependencies": z.array(SolutionDependencyParameterInput)
          .describe("Solution Dependencies").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resolveConfiguration"],
          "resolveConfiguration",
          args,
          true,
        ),
    },
    "reviewSolutionVersion": {
      description: "Post request to review configuration",
      arguments: z.object({
        "solutionTemplate": z.string().describe("Solution Template Name")
          .nullish(),
        "solutionTemplateVersion": z.string().describe(
          "Solution Template Version Name",
        ).nullish(),
        "solutionTemplateVersionId": z.string().describe(
          "Solution Template Version ARM Id",
        ).nullish(),
        "solutionInstanceName": z.string().describe("Solution Instance Name")
          .nullish(),
        "solutionDependencies": z.array(SolutionDependencyParameterInput)
          .describe("Solution Dependencies").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reviewSolutionVersion"],
          "reviewSolutionVersion",
          args,
          true,
        ),
    },
    "publishSolutionVersion": {
      description: "Post request to publish",
      arguments: z.object({
        "solution": z.string().describe("Solution Name").nullish(),
        "solutionVersion": z.string().describe("Solution Version Name")
          .nullish(),
        "reviewId": z.string().describe("Review ID").nullish(),
        "solutionVersionId": z.string().describe("Solution Version ARM Id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["publishSolutionVersion"],
          "publishSolutionVersion",
          args,
          true,
        ),
    },
    "updateExternalValidationStatus": {
      description: "Post request to update external validation status",
      arguments: z.object({
        "solutionVersionId": z.string().describe("Solution Version Id")
          .nullish(),
        "errorDetails": ErrorDetailInput.describe(
          "Error Details if any failure is there",
        ).nullish(),
        "externalValidationId": z.string().describe("External validation id")
          .nullish(),
        "validationStatus": z.string().describe(
          "Validation Status of external validation Known values: Valid, Invalid.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateExternalValidationStatus"],
          "updateExternalValidationStatus",
          args,
          true,
        ),
    },
    "unstageSolutionVersion": {
      description: "Post request to unstage solution version",
      arguments: z.object({
        "solution": z.string().describe("Solution Name").nullish(),
        "solutionVersion": z.string().describe("Solution Version Name")
          .nullish(),
        "reviewId": z.string().describe("Review ID").nullish(),
        "solutionVersionId": z.string().describe("Solution Version ARM Id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unstageSolutionVersion"],
          "unstageSolutionVersion",
          args,
          true,
        ),
    },
  },
};
