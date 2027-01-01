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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-relationship-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/relationshipLinks.
 *
 * Gets information about the specified relationship Link.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationshipLinks/{relationshipLinkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationshipLinks/{relationshipLinkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationshipLinks/{relationshipLinkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationshipLinks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/relationshipLinks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationshipLinks/{relationshipLinkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "relationshipLinkName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RelationshipLinkFieldMappingInput = z.object({
  "interactionFieldName": z.string().describe(
    "The field name on the Interaction Type.",
  ),
  "linkType": z.enum(["UpdateAlways", "CopyIfNull"]).describe("Link type.")
    .nullish(),
  "relationshipFieldName": z.string().describe(
    "The field name on the Relationship metadata.",
  ),
});

const ParticipantProfilePropertyReferenceInput = z.object({
  "interactionPropertyName": z.string().describe(
    "The source interaction property that maps to the target profile property.",
  ),
  "profilePropertyName": z.string().describe(
    "The target profile property that maps to the source interaction property.",
  ),
});

const RelationshipLinkDefinitionInput = z.object({
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Relationship Link.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Relationship Link.",
  ).nullish(),
  "interactionType": z.string().describe(
    "The InteractionType associated with the Relationship Link.",
  ),
  "mappings": z.array(RelationshipLinkFieldMappingInput).describe(
    "The mappings between Interaction and Relationship fields.",
  ).nullish(),
  "profilePropertyReferences": z.array(ParticipantProfilePropertyReferenceInput)
    .describe("The property references for the Profile of the Relationship."),
  "relatedProfilePropertyReferences": z.array(
    ParticipantProfilePropertyReferenceInput,
  ).describe(
    "The property references for the Related Profile of the Relationship.",
  ),
  "relationshipName": z.string().describe(
    "The Relationship associated with the Link.",
  ),
});

const RelationshipLinkFieldMappingCreate: z.ZodType = z.object({
  "interactionFieldName": z.string().nullish(),
  "linkType": z.string().nullish(),
  "relationshipFieldName": z.string().nullish(),
});

const ParticipantProfilePropertyReferenceCreate: z.ZodType = z.object({
  "interactionPropertyName": z.string().nullish(),
  "profilePropertyName": z.string().nullish(),
});

const RelationshipLinkDefinitionCreate: z.ZodType = z.object({
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "interactionType": z.string().nullish(),
  "mappings": z.array(RelationshipLinkFieldMappingCreate).nullish(),
  "profilePropertyReferences": z.array(
    ParticipantProfilePropertyReferenceCreate,
  ).nullish(),
  "relatedProfilePropertyReferences": z.array(
    ParticipantProfilePropertyReferenceCreate,
  ).nullish(),
  "relationshipName": z.string().nullish(),
});

const RelationshipLinkFieldMapping = z.looseObject({
  "interactionFieldName": z.string().describe(
    "The field name on the Interaction Type.",
  ).nullish(),
  "linkType": z.string().describe("Link type.").nullish(),
  "relationshipFieldName": z.string().describe(
    "The field name on the Relationship metadata.",
  ).nullish(),
});

const ParticipantProfilePropertyReference = z.looseObject({
  "interactionPropertyName": z.string().describe(
    "The source interaction property that maps to the target profile property.",
  ).nullish(),
  "profilePropertyName": z.string().describe(
    "The target profile property that maps to the source interaction property.",
  ).nullish(),
});

const RelationshipLinkDefinition = z.looseObject({
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Relationship Link.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Relationship Link.",
  ).nullish(),
  "interactionType": z.string().describe(
    "The InteractionType associated with the Relationship Link.",
  ).nullish(),
  "linkName": z.string().describe("The name of the Relationship Link.")
    .nullish(),
  "mappings": z.array(RelationshipLinkFieldMapping).describe(
    "The mappings between Interaction and Relationship fields.",
  ).nullish(),
  "profilePropertyReferences": z.array(ParticipantProfilePropertyReference)
    .describe("The property references for the Profile of the Relationship.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "relatedProfilePropertyReferences": z.array(
    ParticipantProfilePropertyReference,
  ).describe(
    "The property references for the Related Profile of the Relationship.",
  ).nullish(),
  "relationshipName": z.string().describe(
    "The Relationship associated with the Link.",
  ).nullish(),
  "relationshipGuidId": z.string().describe("The relationship guid id.")
    .nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
});

const RelationshipLinkResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RelationshipLinkDefinition.describe(
    "The definition of relationship link.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RelationshipLinkDefinitionCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "name": z.string().describe(
    "Name of the hub-relationship-link (path parameter relationshipLinkName).",
  ).optional(),
  "properties": RelationshipLinkDefinitionInput.describe(
    "The definition of relationship link.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/relationshipLinks. Registered at `@swamp/azure/customerinsights/hub-relationship-link`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-relationship-link",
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
        "Microsoft.CustomerInsights/hubs/relationshipLinks as last read from Azure",
      schema: RelationshipLinkResourceFormat,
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
        "A hub-relationship-link found by list, named from its ARM ID",
      schema: RelationshipLinkResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-relationship-link, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified relationship Link.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-relationship-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a relationship link within a hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-relationship-link resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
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
