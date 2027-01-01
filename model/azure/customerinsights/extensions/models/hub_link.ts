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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/links.
 *
 * Gets a link in the hub.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/links/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/links/{linkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/links/{linkName}",
    "lro": false,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/links",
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
    "resourceType": "hubs/links",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/links/{linkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "linkName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [
      [
        "properties.sourceEntityType",
        "2017-04-26",
        null,
      ],
      [
        "properties.targetEntityType",
        "2017-04-26",
        null,
      ],
      [
        "properties.sourceEntityTypeName",
        "2017-04-26",
        null,
      ],
      [
        "properties.targetEntityTypeName",
        "2017-04-26",
        null,
      ],
      [
        "properties.mappings[].sourcePropertyName",
        "2017-04-26",
        null,
      ],
      [
        "properties.mappings[].targetPropertyName",
        "2017-04-26",
        null,
      ],
      [
        "properties.participantPropertyReferences[].sourcePropertyName",
        "2017-04-26",
        null,
      ],
      [
        "properties.participantPropertyReferences[].targetPropertyName",
        "2017-04-26",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TypePropertiesMappingInput = z.object({
  "sourcePropertyName": z.string().describe(
    " Property name on the source Entity Type.",
  ),
  "targetPropertyName": z.string().describe(
    "Property name on the target Entity Type.",
  ),
  "linkType": z.enum(["UpdateAlways", "CopyIfNull"]).describe("Link type.")
    .nullish(),
});

const ParticipantPropertyReferenceInput = z.object({
  "sourcePropertyName": z.string().describe(
    "The source property that maps to the target property.",
  ),
  "targetPropertyName": z.string().describe(
    "The target property that maps to the source property.",
  ),
});

const LinkDefinitionInput = z.object({
  "sourceEntityType": z.enum(["None", "Profile", "Interaction", "Relationship"])
    .describe("Type of source entity."),
  "targetEntityType": z.enum(["None", "Profile", "Interaction", "Relationship"])
    .describe("Type of target entity."),
  "sourceEntityTypeName": z.string().describe(
    "Name of the source Entity Type.",
  ),
  "targetEntityTypeName": z.string().describe(
    "Name of the target Entity Type.",
  ),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Link.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Link.",
  ).nullish(),
  "mappings": z.array(TypePropertiesMappingInput).describe(
    "The set of properties mappings between the source and target Types.",
  ).nullish(),
  "participantPropertyReferences": z.array(ParticipantPropertyReferenceInput)
    .describe("The properties that represent the participating profile."),
  "referenceOnly": z.boolean().describe(
    "Indicating whether the link is reference only link. This flag is ignored if the Mappings are defined. If the mappings are not defined and it is set to true, links processing will not create or update profiles.",
  ).nullish(),
  "operationType": z.enum(["Upsert", "Delete"]).describe(
    "Determines whether this link is supposed to create or delete instances if Link is NOT Reference Only.",
  ).nullish(),
});

const TypePropertiesMappingCreate: z.ZodType = z.object({
  "sourcePropertyName": z.string().nullish(),
  "targetPropertyName": z.string().nullish(),
  "linkType": z.string().nullish(),
});

const ParticipantPropertyReferenceCreate: z.ZodType = z.object({
  "sourcePropertyName": z.string().nullish(),
  "targetPropertyName": z.string().nullish(),
});

const LinkDefinitionCreate: z.ZodType = z.object({
  "sourceEntityType": z.string().nullish(),
  "targetEntityType": z.string().nullish(),
  "sourceEntityTypeName": z.string().nullish(),
  "targetEntityTypeName": z.string().nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "mappings": z.array(TypePropertiesMappingCreate).nullish(),
  "participantPropertyReferences": z.array(ParticipantPropertyReferenceCreate)
    .nullish(),
  "referenceOnly": z.boolean().nullish(),
  "operationType": z.string().nullish(),
});

const TypePropertiesMapping = z.looseObject({
  "sourcePropertyName": z.string().describe(
    " Property name on the source Entity Type.",
  ).nullish(),
  "targetPropertyName": z.string().describe(
    "Property name on the target Entity Type.",
  ).nullish(),
  "linkType": z.string().describe("Link type.").nullish(),
});

const ParticipantPropertyReference = z.looseObject({
  "sourcePropertyName": z.string().describe(
    "The source property that maps to the target property.",
  ).nullish(),
  "targetPropertyName": z.string().describe(
    "The target property that maps to the source property.",
  ).nullish(),
});

const LinkDefinition = z.looseObject({
  "tenantId": z.string().describe("The hub name.").nullish(),
  "linkName": z.string().describe("The link name.").nullish(),
  "sourceEntityType": z.string().describe("Type of source entity.").nullish(),
  "targetEntityType": z.string().describe("Type of target entity.").nullish(),
  "sourceEntityTypeName": z.string().describe("Name of the source Entity Type.")
    .nullish(),
  "targetEntityTypeName": z.string().describe("Name of the target Entity Type.")
    .nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Link.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Link.",
  ).nullish(),
  "mappings": z.array(TypePropertiesMapping).describe(
    "The set of properties mappings between the source and target Types.",
  ).nullish(),
  "participantPropertyReferences": z.array(ParticipantPropertyReference)
    .describe("The properties that represent the participating profile.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "referenceOnly": z.boolean().describe(
    "Indicating whether the link is reference only link. This flag is ignored if the Mappings are defined. If the mappings are not defined and it is set to true, links processing will not create or update profiles.",
  ).nullish(),
  "operationType": z.string().describe(
    "Determines whether this link is supposed to create or delete instances if Link is NOT Reference Only.",
  ).nullish(),
});

const LinkResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": LinkDefinition.describe("The definition of Link.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LinkDefinitionCreate.nullish(),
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
  "name": z.string().describe("Name of the hub-link (path parameter linkName).")
    .optional(),
  "properties": LinkDefinitionInput.describe("The definition of Link.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/links. Registered at `@swamp/azure/customerinsights/hub-link`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-link",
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
        "Microsoft.CustomerInsights/hubs/links as last read from Azure",
      schema: LinkResourceFormat,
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
      description: "A hub-link found by list, named from its ARM ID",
      schema: LinkResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-link, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a link in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a link in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-link resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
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
