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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-web-app-collector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/webAppCollectors.
 *
 * The web app collector REST object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCollectors/{collectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCollectors/{collectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCollectors/{collectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCollectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/webAppCollectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/webAppCollectors/{collectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "collectorName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.id",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.version",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.lastHeartbeatUtc",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails.authority",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails.applicationId",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails.audience",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails.objectId",
        "2024-01-15",
        null,
      ],
      [
        "properties.agentProperties.spnDetails.tenantId",
        "2024-01-15",
        null,
      ],
      [
        "properties.discoverySiteId",
        "2024-01-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CollectorAgentSpnPropertiesBaseInput = z.object({
  "authority": z.string().describe("Gets the AAD authority endpoint.")
    .nullish(),
  "applicationId": z.string().describe("Gets the AAD application id.")
    .nullish(),
  "audience": z.string().describe("Gets the AAD audience url.").nullish(),
  "objectId": z.string().describe("Gets the object id of the AAD application.")
    .nullish(),
  "tenantId": z.string().describe("Gets the tenant id of the AAD application.")
    .nullish(),
});

const CollectorAgentPropertiesBaseInput = z.object({
  "id": z.string().describe("Gets the collector agent id.").nullish(),
  "version": z.string().describe("Gets the collector agent version.").nullish(),
  "lastHeartbeatUtc": z.string().describe(
    "Gets the collector last heartbeat time.",
  ).nullish(),
  "spnDetails": CollectorAgentSpnPropertiesBaseInput.describe(
    "Gets or sets the SPN details.",
  ).nullish(),
});

const CollectorPropertiesBaseWithAgentInput = z.object({
  "agentProperties": CollectorAgentPropertiesBaseInput.describe(
    "Gets or sets the collector agent properties.",
  ).nullish(),
  "discoverySiteId": z.string().describe("Gets the discovery site id.")
    .nullish(),
});

const CollectorAgentSpnPropertiesBaseCreate: z.ZodType = z.object({
  "authority": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "audience": z.string().nullish(),
  "objectId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const CollectorAgentPropertiesBaseCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "version": z.string().nullish(),
  "lastHeartbeatUtc": z.string().nullish(),
  "spnDetails": CollectorAgentSpnPropertiesBaseCreate.nullish(),
});

const CollectorPropertiesBaseWithAgentCreate: z.ZodType = z.object({
  "agentProperties": CollectorAgentPropertiesBaseCreate.nullish(),
  "discoverySiteId": z.string().nullish(),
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

const CollectorAgentSpnPropertiesBase = z.looseObject({
  "authority": z.string().describe("Gets the AAD authority endpoint.")
    .nullish(),
  "applicationId": z.string().describe("Gets the AAD application id.")
    .nullish(),
  "audience": z.string().describe("Gets the AAD audience url.").nullish(),
  "objectId": z.string().describe("Gets the object id of the AAD application.")
    .nullish(),
  "tenantId": z.string().describe("Gets the tenant id of the AAD application.")
    .nullish(),
});

const CollectorAgentPropertiesBase = z.looseObject({
  "id": z.string().describe("Gets the collector agent id.").nullish(),
  "version": z.string().describe("Gets the collector agent version.").nullish(),
  "lastHeartbeatUtc": z.string().describe(
    "Gets the collector last heartbeat time.",
  ).nullish(),
  "spnDetails": CollectorAgentSpnPropertiesBase.describe(
    "Gets or sets the SPN details.",
  ).nullish(),
});

const CollectorPropertiesBaseWithAgent = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "agentProperties": CollectorAgentPropertiesBase.describe(
    "Gets or sets the collector agent properties.",
  ).nullish(),
  "discoverySiteId": z.string().describe("Gets the discovery site id.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Gets the Timestamp when collector was created.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Timestamp when collector was last updated.",
  ).nullish(),
});

const WebAppCollector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Web app collector ARM name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CollectorPropertiesBaseWithAgent.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CollectorPropertiesBaseWithAgentCreate.nullish(),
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the assessment-project-web-app-collector (path parameter collectorName).",
  ).optional(),
  "properties": CollectorPropertiesBaseWithAgentInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/webAppCollectors. Registered at `@swamp/azure/migrate/assessment-project-web-app-collector`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-web-app-collector",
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
        "Microsoft.Migrate/assessmentProjects/webAppCollectors as last read from Azure",
      schema: WebAppCollector,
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
        "A assessment-project-web-app-collector found by list, named from its ARM ID",
      schema: WebAppCollector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-web-app-collector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a WebAppCollector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-web-app-collector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a WebAppCollector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-web-app-collector resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
