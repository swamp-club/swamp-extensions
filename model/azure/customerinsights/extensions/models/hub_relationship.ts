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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-relationship
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/relationships.
 *
 * Gets information about the specified relationship.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationships/{relationshipName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationships/{relationshipName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationships/{relationshipName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationships",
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
    "resourceType": "hubs/relationships",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/relationships/{relationshipName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "relationshipName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProfileEnumValidValuesFormatInput = z.object({
  "value": z.number().int().describe("The integer value of the enum member.")
    .nullish(),
  "localizedValueNames": z.record(z.string(), z.string().nullable()).describe(
    "Localized names of the enum member.",
  ).nullish(),
});

const PropertyDefinitionInput = z.object({
  "arrayValueSeparator": z.string().describe(
    "Array value separator for properties with isArray set.",
  ).nullish(),
  "enumValidValues": z.array(ProfileEnumValidValuesFormatInput).describe(
    "Describes valid values for an enum property.",
  ).nullish(),
  "fieldName": z.string().describe("Name of the property."),
  "fieldType": z.string().describe("Type of the property."),
  "isArray": z.boolean().describe(
    "Indicates if the property is actually an array of the fieldType above on the data api.",
  ).nullish(),
  "isEnum": z.boolean().describe("Indicates if the property is an enum.")
    .nullish(),
  "isFlagEnum": z.boolean().describe(
    "Indicates if the property is an flag enum.",
  ).nullish(),
  "isImage": z.boolean().describe("Whether the property is an Image.")
    .nullish(),
  "isLocalizedString": z.boolean().describe(
    "Whether the property is a localized string.",
  ).nullish(),
  "isName": z.boolean().describe(
    "Whether the property is a name or a part of name.",
  ).nullish(),
  "isRequired": z.boolean().describe(
    "Whether property value is required on instances, IsRequired field only for Interaction. Profile Instance will not check for required field.",
  ).nullish(),
  "propertyId": z.string().describe("The ID associated with the property.")
    .nullish(),
  "schemaItemPropLink": z.string().describe(
    "URL encoded schema.org item prop link for the property.",
  ).nullish(),
  "maxLength": z.number().int().describe(
    "Max length of string. Used only if type is string.",
  ).nullish(),
  "isAvailableInGraph": z.boolean().describe(
    "Whether property is available in graph or not.",
  ).nullish(),
});

const RelationshipTypeFieldMappingInput = z.object({
  "profileFieldName": z.string().describe(
    "Specifies the fieldName in profile.",
  ),
  "relatedProfileKeyProperty": z.string().describe(
    "Specifies the KeyProperty (from StrongId) of the related profile.",
  ),
});

const RelationshipTypeMappingInput = z.object({
  "fieldMappings": z.array(RelationshipTypeFieldMappingInput).describe(
    "Maps a profile property with the StrongId of related profile. This is an array to support StrongIds that are composite key as well.",
  ),
});

const RelationshipDefinitionInput = z.object({
  "cardinality": z.enum(["OneToOne", "OneToMany", "ManyToMany"]).describe(
    "The Relationship Cardinality.",
  ).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Relationship.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Relationship.",
  ).nullish(),
  "expiryDateTimeUtc": z.string().describe("The expiry date time in UTC.")
    .nullish(),
  "fields": z.array(PropertyDefinitionInput).describe(
    "The properties of the Relationship.",
  ).nullish(),
  "lookupMappings": z.array(RelationshipTypeMappingInput).describe(
    "Optional property to be used to map fields in profile to their strong ids in related profile.",
  ).nullish(),
  "profileType": z.string().describe("Profile type."),
  "relatedProfileType": z.string().describe(
    "Related profile being referenced.",
  ),
});

const ProfileEnumValidValuesFormatCreate: z.ZodType = z.object({
  "value": z.number().int().nullish(),
  "localizedValueNames": z.record(z.string(), z.string().nullable()).nullish(),
});

const PropertyDefinitionCreate: z.ZodType = z.object({
  "arrayValueSeparator": z.string().nullish(),
  "enumValidValues": z.array(ProfileEnumValidValuesFormatCreate).nullish(),
  "fieldName": z.string().nullish(),
  "fieldType": z.string().nullish(),
  "isArray": z.boolean().nullish(),
  "isEnum": z.boolean().nullish(),
  "isFlagEnum": z.boolean().nullish(),
  "isImage": z.boolean().nullish(),
  "isLocalizedString": z.boolean().nullish(),
  "isName": z.boolean().nullish(),
  "isRequired": z.boolean().nullish(),
  "propertyId": z.string().nullish(),
  "schemaItemPropLink": z.string().nullish(),
  "maxLength": z.number().int().nullish(),
  "isAvailableInGraph": z.boolean().nullish(),
});

const RelationshipTypeFieldMappingCreate: z.ZodType = z.object({
  "profileFieldName": z.string().nullish(),
  "relatedProfileKeyProperty": z.string().nullish(),
});

const RelationshipTypeMappingCreate: z.ZodType = z.object({
  "fieldMappings": z.array(RelationshipTypeFieldMappingCreate).nullish(),
});

const RelationshipDefinitionCreate: z.ZodType = z.object({
  "cardinality": z.string().nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "expiryDateTimeUtc": z.string().nullish(),
  "fields": z.array(PropertyDefinitionCreate).nullish(),
  "lookupMappings": z.array(RelationshipTypeMappingCreate).nullish(),
  "profileType": z.string().nullish(),
  "relatedProfileType": z.string().nullish(),
});

const ProfileEnumValidValuesFormat = z.looseObject({
  "value": z.number().int().describe("The integer value of the enum member.")
    .nullish(),
  "localizedValueNames": z.record(z.string(), z.string().nullable()).describe(
    "Localized names of the enum member.",
  ).nullish(),
});

const DataSource = z.looseObject({
  "name": z.string().describe("The data source name").nullish(),
  "dataSourceType": z.string().describe("The data source type.").nullish(),
  "status": z.string().describe("The data source status.").nullish(),
  "id": z.number().int().describe("The data source ID.").nullish(),
  "dataSourceReferenceId": z.string().describe("The data source reference id.")
    .nullish(),
});

const DataSourcePrecedence = z.looseObject({
  "dataSource": DataSource.describe(
    "Data Source is a way for us to know the source of instances. A single type can have data coming in from multiple places. In activities we use this to determine precedence rules.",
  ).nullish(),
  "precedence": z.number().int().describe("the precedence value.").nullish(),
});

const PropertyDefinition = z.looseObject({
  "arrayValueSeparator": z.string().describe(
    "Array value separator for properties with isArray set.",
  ).nullish(),
  "enumValidValues": z.array(ProfileEnumValidValuesFormat).describe(
    "Describes valid values for an enum property.",
  ).nullish(),
  "fieldName": z.string().describe("Name of the property.").nullish(),
  "fieldType": z.string().describe("Type of the property.").nullish(),
  "isArray": z.boolean().describe(
    "Indicates if the property is actually an array of the fieldType above on the data api.",
  ).nullish(),
  "isEnum": z.boolean().describe("Indicates if the property is an enum.")
    .nullish(),
  "isFlagEnum": z.boolean().describe(
    "Indicates if the property is an flag enum.",
  ).nullish(),
  "isImage": z.boolean().describe("Whether the property is an Image.")
    .nullish(),
  "isLocalizedString": z.boolean().describe(
    "Whether the property is a localized string.",
  ).nullish(),
  "isName": z.boolean().describe(
    "Whether the property is a name or a part of name.",
  ).nullish(),
  "isRequired": z.boolean().describe(
    "Whether property value is required on instances, IsRequired field only for Interaction. Profile Instance will not check for required field.",
  ).nullish(),
  "propertyId": z.string().describe("The ID associated with the property.")
    .nullish(),
  "schemaItemPropLink": z.string().describe(
    "URL encoded schema.org item prop link for the property.",
  ).nullish(),
  "maxLength": z.number().int().describe(
    "Max length of string. Used only if type is string.",
  ).nullish(),
  "isAvailableInGraph": z.boolean().describe(
    "Whether property is available in graph or not.",
  ).nullish(),
  "dataSourcePrecedenceRules": z.array(DataSourcePrecedence).describe(
    "This is specific to interactions modeled as activities. Data sources are used to determine where data is stored and also in precedence rules.",
  ).nullish(),
});

const RelationshipTypeFieldMapping = z.looseObject({
  "profileFieldName": z.string().describe("Specifies the fieldName in profile.")
    .nullish(),
  "relatedProfileKeyProperty": z.string().describe(
    "Specifies the KeyProperty (from StrongId) of the related profile.",
  ).nullish(),
});

const RelationshipTypeMapping = z.looseObject({
  "fieldMappings": z.array(RelationshipTypeFieldMapping).describe(
    "Maps a profile property with the StrongId of related profile. This is an array to support StrongIds that are composite key as well.",
  ).nullish(),
});

const RelationshipDefinition = z.looseObject({
  "cardinality": z.string().describe("The Relationship Cardinality.").nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the Relationship.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the Relationship.",
  ).nullish(),
  "expiryDateTimeUtc": z.string().describe("The expiry date time in UTC.")
    .nullish(),
  "fields": z.array(PropertyDefinition).describe(
    "The properties of the Relationship.",
  ).nullish(),
  "lookupMappings": z.array(RelationshipTypeMapping).describe(
    "Optional property to be used to map fields in profile to their strong ids in related profile.",
  ).nullish(),
  "profileType": z.string().describe("Profile type.").nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "relationshipName": z.string().describe("The Relationship name.").nullish(),
  "relatedProfileType": z.string().describe("Related profile being referenced.")
    .nullish(),
  "relationshipGuidId": z.string().describe("The relationship guid id.")
    .nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
});

const RelationshipResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RelationshipDefinition.describe(
    "The definition of Relationship.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RelationshipDefinitionCreate.nullish(),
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
    "Name of the hub-relationship (path parameter relationshipName).",
  ).optional(),
  "properties": RelationshipDefinitionInput.describe(
    "The definition of Relationship.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/relationships. Registered at `@swamp/azure/customerinsights/hub-relationship`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-relationship",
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
        "Microsoft.CustomerInsights/hubs/relationships as last read from Azure",
      schema: RelationshipResourceFormat,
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
      description: "A hub-relationship found by list, named from its ARM ID",
      schema: RelationshipResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-relationship, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified relationship.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-relationship is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a relationship within a hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-relationship resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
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
