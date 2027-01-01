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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-interaction
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/interactions.
 *
 * Gets information about the specified interaction.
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
  listResources,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/interactions/{interactionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/interactions/{interactionName}",
    "lro": false,
    "query": [
      {
        "arg": "locale-code",
        "wire": "locale-code",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/interactions",
    "lro": false,
    "query": [
      {
        "arg": "locale-code",
        "wire": "locale-code",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "suggestRelationshipLinks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/interactions/{interactionName}/suggestRelationshipLinks",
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
    "resourceType": "hubs/interactions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/interactions/{interactionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "interactionName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [
      [
        "properties.participantProfiles[].participantPropertyReferences[].sourcePropertyName",
        "2017-04-26",
        null,
      ],
      [
        "properties.participantProfiles[].participantPropertyReferences[].targetPropertyName",
        "2017-04-26",
        null,
      ],
    ],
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

const ParticipantPropertyReferenceInput = z.object({
  "sourcePropertyName": z.string().describe(
    "The source property that maps to the target property.",
  ),
  "targetPropertyName": z.string().describe(
    "The target property that maps to the source property.",
  ),
});

const ParticipantInput = z.object({
  "profileTypeName": z.string().describe("Profile type name."),
  "participantPropertyReferences": z.array(ParticipantPropertyReferenceInput)
    .describe("The property references."),
  "participantName": z.string().describe("Participant name."),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions.",
  ).nullish(),
  "role": z.string().describe(
    "The role that the participant is playing in the interaction.",
  ).nullish(),
});

const DataSourceInput = z.object({});

const InteractionTypeDefinitionInput = z.object({
  "attributes": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "The attributes for the Type.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the property.",
  ).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display names for the property.",
  ).nullish(),
  "localizedAttributes": z.record(
    z.string(),
    z.record(z.string(), z.string().nullable()).nullable(),
  ).describe("Any custom localized attributes for the Type.").nullish(),
  "smallImage": z.string().describe(
    "Small Image associated with the Property or EntityType.",
  ).nullish(),
  "mediumImage": z.string().describe(
    "Medium Image associated with the Property or EntityType.",
  ).nullish(),
  "largeImage": z.string().describe(
    "Large Image associated with the Property or EntityType.",
  ).nullish(),
  "apiEntitySetName": z.string().describe(
    "The api entity set name. This becomes the odata entity set name for the entity Type being referred in this object.",
  ).nullish(),
  "entityType": z.enum(["None", "Profile", "Interaction", "Relationship"])
    .describe("Type of entity.").nullish(),
  "fields": z.array(PropertyDefinitionInput).describe(
    "The properties of the Profile.",
  ).nullish(),
  "instancesCount": z.number().int().describe("The instance count.").nullish(),
  "schemaItemTypeLink": z.string().describe(
    "The schema org link. This helps ACI identify and suggest semantic models.",
  ).nullish(),
  "timestampFieldName": z.string().describe(
    "The timestamp property name. Represents the time when the interaction or profile update happened.",
  ).nullish(),
  "typeName": z.string().describe("The name of the entity.").nullish(),
  "idPropertyNames": z.array(z.string()).describe(
    "The id property names. Properties which uniquely identify an interaction instance.",
  ).nullish(),
  "participantProfiles": z.array(ParticipantInput).describe(
    "Profiles that participated in the interaction.",
  ).nullish(),
  "primaryParticipantProfilePropertyName": z.string().describe(
    "The primary participant property name for an interaction ,This is used to logically represent the agent of the interaction, Specify the participant name here from ParticipantName.",
  ).nullish(),
  "defaultDataSource": DataSourceInput.describe(
    "Default data source is specifically used in cases where data source is not specified in an instance.",
  ).nullish(),
  "isActivity": z.boolean().describe(
    "An interaction can be tagged as an activity only during create. This enables the interaction to be editable and can enable merging of properties from multiple data sources based on precedence, which is defined at a link level.",
  ).nullish(),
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

const ParticipantPropertyReferenceCreate: z.ZodType = z.object({
  "sourcePropertyName": z.string().nullish(),
  "targetPropertyName": z.string().nullish(),
});

const ParticipantCreate: z.ZodType = z.object({
  "profileTypeName": z.string().nullish(),
  "participantPropertyReferences": z.array(ParticipantPropertyReferenceCreate)
    .nullish(),
  "participantName": z.string().nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "role": z.string().nullish(),
});

const DataSourceCreate: z.ZodType = z.object({});

const InteractionTypeDefinitionCreate: z.ZodType = z.object({
  "attributes": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "localizedAttributes": z.record(
    z.string(),
    z.record(z.string(), z.string().nullable()).nullable(),
  ).nullish(),
  "smallImage": z.string().nullish(),
  "mediumImage": z.string().nullish(),
  "largeImage": z.string().nullish(),
  "apiEntitySetName": z.string().nullish(),
  "entityType": z.string().nullish(),
  "fields": z.array(PropertyDefinitionCreate).nullish(),
  "instancesCount": z.number().int().nullish(),
  "schemaItemTypeLink": z.string().nullish(),
  "timestampFieldName": z.string().nullish(),
  "typeName": z.string().nullish(),
  "idPropertyNames": z.array(z.string()).nullish(),
  "participantProfiles": z.array(ParticipantCreate).nullish(),
  "primaryParticipantProfilePropertyName": z.string().nullish(),
  "defaultDataSource": DataSourceCreate.nullish(),
  "isActivity": z.boolean().nullish(),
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

const ParticipantPropertyReference = z.looseObject({
  "sourcePropertyName": z.string().describe(
    "The source property that maps to the target property.",
  ).nullish(),
  "targetPropertyName": z.string().describe(
    "The target property that maps to the source property.",
  ).nullish(),
});

const Participant = z.looseObject({
  "profileTypeName": z.string().describe("Profile type name.").nullish(),
  "participantPropertyReferences": z.array(ParticipantPropertyReference)
    .describe("The property references.").nullish(),
  "participantName": z.string().describe("Participant name.").nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions.",
  ).nullish(),
  "role": z.string().describe(
    "The role that the participant is playing in the interaction.",
  ).nullish(),
});

const InteractionTypeDefinition = z.looseObject({
  "attributes": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "The attributes for the Type.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized descriptions for the property.",
  ).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display names for the property.",
  ).nullish(),
  "localizedAttributes": z.record(
    z.string(),
    z.record(z.string(), z.string().nullable()).nullable(),
  ).describe("Any custom localized attributes for the Type.").nullish(),
  "smallImage": z.string().describe(
    "Small Image associated with the Property or EntityType.",
  ).nullish(),
  "mediumImage": z.string().describe(
    "Medium Image associated with the Property or EntityType.",
  ).nullish(),
  "largeImage": z.string().describe(
    "Large Image associated with the Property or EntityType.",
  ).nullish(),
  "apiEntitySetName": z.string().describe(
    "The api entity set name. This becomes the odata entity set name for the entity Type being referred in this object.",
  ).nullish(),
  "entityType": z.string().describe("Type of entity.").nullish(),
  "fields": z.array(PropertyDefinition).describe(
    "The properties of the Profile.",
  ).nullish(),
  "instancesCount": z.number().int().describe("The instance count.").nullish(),
  "lastChangedUtc": z.string().describe(
    "The last changed time for the type definition.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "schemaItemTypeLink": z.string().describe(
    "The schema org link. This helps ACI identify and suggest semantic models.",
  ).nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
  "timestampFieldName": z.string().describe(
    "The timestamp property name. Represents the time when the interaction or profile update happened.",
  ).nullish(),
  "typeName": z.string().describe("The name of the entity.").nullish(),
  "idPropertyNames": z.array(z.string()).describe(
    "The id property names. Properties which uniquely identify an interaction instance.",
  ).nullish(),
  "participantProfiles": z.array(Participant).describe(
    "Profiles that participated in the interaction.",
  ).nullish(),
  "primaryParticipantProfilePropertyName": z.string().describe(
    "The primary participant property name for an interaction ,This is used to logically represent the agent of the interaction, Specify the participant name here from ParticipantName.",
  ).nullish(),
  "dataSourcePrecedenceRules": z.array(DataSourcePrecedence).describe(
    "This is specific to interactions modeled as activities. Data sources are used to determine where data is stored and also in precedence rules.",
  ).nullish(),
  "defaultDataSource": DataSource.describe(
    "Default data source is specifically used in cases where data source is not specified in an instance.",
  ).nullish(),
  "isActivity": z.boolean().describe(
    "An interaction can be tagged as an activity only during create. This enables the interaction to be editable and can enable merging of properties from multiple data sources based on precedence, which is defined at a link level.",
  ).nullish(),
});

const InteractionResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InteractionTypeDefinition.describe(
    "The Interaction Type Definition",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InteractionTypeDefinitionCreate.nullish(),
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
    "Name of the hub-interaction (path parameter interactionName).",
  ).optional(),
  "properties": InteractionTypeDefinitionInput.describe(
    "The Interaction Type Definition",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/interactions. Registered at `@swamp/azure/customerinsights/hub-interaction`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-interaction",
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
        "Microsoft.CustomerInsights/hubs/interactions as last read from Azure",
      schema: InteractionResourceFormat,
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
      description: "A hub-interaction found by list, named from its ARM ID",
      schema: InteractionResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-interaction, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified interaction.",
      arguments: z.object({
        "locale-code": z.string().describe(
          "Locale of interaction to retrieve, default is en-us.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-interaction is gone.",
      arguments: z.object({
        "locale-code": z.string().describe(
          "Locale of interaction to retrieve, default is en-us.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List hub-interaction resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
          .describe("Which list operation to call"),
        "locale-code": z.string().describe(
          "Locale of interaction to retrieve, default is en-us.",
        ).optional(),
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
    "suggestRelationshipLinks": {
      description: "Suggests relationships to create relationship links.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["suggestRelationshipLinks"],
          "suggestRelationshipLinks",
          args,
          true,
        ),
    },
  },
};
