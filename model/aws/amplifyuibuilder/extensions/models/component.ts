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

// Auto-generated extension model for @swamp/aws/amplifyuibuilder/component
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AmplifyUIBuilder Component (AWS::AmplifyUIBuilder::Component).
 *
 * Wraps the CloudFormation resource type as a swamp model so create,
 * get, update, delete, sync, and list can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const PredicateSchema = z.object({
  Or: z.array(z.record(z.string(), z.unknown())).optional(),
  And: z.array(z.record(z.string(), z.unknown())).optional(),
  Field: z.string().optional(),
  Operator: z.string().optional(),
  Operand: z.string().optional(),
  OperandType: z.string().regex(new RegExp("^boolean|string|number$"))
    .optional(),
});

const ComponentBindingPropertiesValuePropertiesSchema = z.object({
  Model: z.string().optional(),
  Field: z.string().optional(),
  Predicates: z.array(PredicateSchema).optional(),
  UserAttribute: z.string().optional(),
  Bucket: z.string().optional(),
  Key: z.string().optional(),
  DefaultValue: z.string().optional(),
  SlotName: z.string().optional(),
});

const ComponentBindingPropertiesValueSchema = z.object({
  Type: z.string().optional(),
  BindingProperties: ComponentBindingPropertiesValuePropertiesSchema.optional(),
  DefaultValue: z.string().optional(),
});

const ComponentPropertyBindingPropertiesSchema = z.object({
  Property: z.string(),
  Field: z.string().optional(),
});

const FormBindingElementSchema = z.object({
  Element: z.string(),
  Property: z.string(),
});

const ComponentConditionPropertySchema = z.object({
  Property: z.string().optional(),
  Field: z.string().optional(),
  Operator: z.string().optional(),
  Operand: z.string().optional(),
  Then: z.record(z.string(), z.unknown()).optional(),
  Else: z.record(z.string(), z.unknown()).optional(),
  OperandType: z.string().optional(),
});

const ComponentPropertySchema = z.object({
  Value: z.string().optional(),
  BindingProperties: ComponentPropertyBindingPropertiesSchema.optional(),
  CollectionBindingProperties: ComponentPropertyBindingPropertiesSchema
    .optional(),
  DefaultValue: z.string().optional(),
  Model: z.string().optional(),
  Bindings: z.record(z.string(), FormBindingElementSchema).optional(),
  Event: z.string().optional(),
  UserAttribute: z.string().optional(),
  Concat: z.array(z.record(z.string(), z.unknown())).optional(),
  Condition: ComponentConditionPropertySchema.optional(),
  Configured: z.boolean().optional(),
  Type: z.string().optional(),
  ImportedValue: z.string().optional(),
  ComponentName: z.string().optional(),
  Property: z.string().optional(),
});

const MutationActionSetStateParameterSchema = z.object({
  ComponentName: z.string(),
  Property: z.string(),
  Set: ComponentPropertySchema,
});

const ActionParametersSchema = z.object({
  Type: ComponentPropertySchema.optional(),
  Url: ComponentPropertySchema.optional(),
  Anchor: ComponentPropertySchema.optional(),
  Target: ComponentPropertySchema.optional(),
  Global: ComponentPropertySchema.optional(),
  Model: z.string().optional(),
  Id: ComponentPropertySchema.optional(),
  Fields: z.record(z.string(), ComponentPropertySchema).optional(),
  State: MutationActionSetStateParameterSchema.optional(),
});

const ComponentEventSchema = z.object({
  Action: z.string().optional(),
  Parameters: ActionParametersSchema.optional(),
  BindingEvent: z.string().optional(),
});

const ComponentChildSchema = z.object({
  ComponentType: z.string(),
  Name: z.string(),
  Properties: z.record(z.string(), ComponentPropertySchema),
  Children: z.array(z.record(z.string(), z.unknown())).optional(),
  Events: z.record(z.string(), ComponentEventSchema).optional(),
  SourceId: z.string().optional(),
});

const SortPropertySchema = z.object({
  Field: z.string(),
  Direction: z.enum(["ASC", "DESC"]),
});

const ComponentDataConfigurationSchema = z.object({
  Model: z.string(),
  Sort: z.array(SortPropertySchema).optional(),
  Predicate: PredicateSchema.optional(),
  Identifiers: z.array(z.string()).optional(),
});

const ComponentVariantSchema = z.object({
  VariantValues: z.record(z.string(), z.string()).optional(),
  Overrides: z.record(z.string(), z.record(z.string(), z.string())).optional(),
});

const ComponentChildStateSchema = z.object({
  ComponentType: z.string(),
  Name: z.string(),
  Properties: z.record(z.string(), z.unknown()),
  Children: z.array(z.record(z.string(), z.unknown())),
  Events: z.record(z.string(), z.unknown()),
  SourceId: z.string(),
}).partial();

const ComponentVariantStateSchema = z.object({
  VariantValues: z.record(z.string(), z.unknown()),
  Overrides: z.record(z.string(), z.unknown()),
}).partial();

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessKeyId: z.string().meta({ sensitive: true }).describe(
    "AWS access key ID; overrides AWS_ACCESS_KEY_ID environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).describe(
    "AWS secret access key; overrides AWS_SECRET_ACCESS_KEY environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  sessionToken: z.string().meta({ sensitive: true }).describe(
    "AWS session token for temporary credentials; overrides AWS_SESSION_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  region: z.string().describe(
    "AWS region; overrides AWS_REGION / AWS_DEFAULT_REGION environment variables and ~/.aws/config profile region. Defaults to us-east-1.",
  ).optional(),
  AppId: z.string().optional(),
  BindingProperties: z.record(z.string(), ComponentBindingPropertiesValueSchema)
    .optional(),
  Children: z.array(ComponentChildSchema).optional(),
  CollectionProperties: z.record(z.string(), ComponentDataConfigurationSchema)
    .optional(),
  ComponentType: z.string().min(1).max(255).optional(),
  EnvironmentName: z.string().optional(),
  Events: z.record(z.string(), ComponentEventSchema).optional(),
  Name: z.string().min(1).max(255).optional(),
  Overrides: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  Properties: z.record(z.string(), ComponentPropertySchema).optional(),
  SchemaVersion: z.string().optional(),
  SourceId: z.string().optional(),
  Tags: z.record(z.string(), z.string().min(1).max(256)).optional(),
  Variants: z.array(ComponentVariantSchema).optional(),
});

const StateSchema = z.object({
  AppId: z.string(),
  BindingProperties: z.record(z.string(), z.unknown()).optional(),
  Children: z.array(ComponentChildStateSchema).optional(),
  CollectionProperties: z.record(z.string(), z.unknown()).optional(),
  ComponentType: z.string().optional(),
  CreatedAt: z.string().optional(),
  EnvironmentName: z.string(),
  Events: z.record(z.string(), z.unknown()).optional(),
  Id: z.string(),
  ModifiedAt: z.string().optional(),
  Name: z.string().optional(),
  Overrides: z.record(z.string(), z.unknown()).optional(),
  Properties: z.record(z.string(), z.unknown()).optional(),
  SchemaVersion: z.string().optional(),
  SourceId: z.string().optional(),
  Tags: z.record(z.string(), z.unknown()).optional(),
  Variants: z.array(ComponentVariantStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  AppId: z.string().optional(),
  BindingProperties: z.record(z.string(), ComponentBindingPropertiesValueSchema)
    .optional(),
  Children: z.array(ComponentChildSchema).optional(),
  CollectionProperties: z.record(z.string(), ComponentDataConfigurationSchema)
    .optional(),
  ComponentType: z.string().min(1).max(255).optional(),
  EnvironmentName: z.string().optional(),
  Events: z.record(z.string(), ComponentEventSchema).optional(),
  Name: z.string().min(1).max(255).optional(),
  Overrides: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  Properties: z.record(z.string(), ComponentPropertySchema).optional(),
  SchemaVersion: z.string().optional(),
  SourceId: z.string().optional(),
  Tags: z.record(z.string(), z.string().min(1).max(256)).optional(),
  Variants: z.array(ComponentVariantSchema).optional(),
});

const _credentialKeys = new Set([
  "accessKeyId",
  "secretAccessKey",
  "sessionToken",
  "region",
]);

function _buildCredentials(g: Record<string, unknown>): AwsCredentials {
  return {
    accessKeyId: g.accessKeyId as string | undefined,
    secretAccessKey: g.secretAccessKey as string | undefined,
    sessionToken: g.sessionToken as string | undefined,
    region: g.region as string | undefined,
  };
}

/** Swamp extension model for AmplifyUIBuilder Component. Registered at `@swamp/aws/amplifyuibuilder/component`. */
export const model = {
  type: "@swamp/aws/amplifyuibuilder/component",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.25.1",
      description:
        "Added: BindingProperties, CollectionProperties, Events, Properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "AmplifyUIBuilder Component resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AmplifyUIBuilder Component",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::AmplifyUIBuilder::Component",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a AmplifyUIBuilder Component",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyUIBuilder Component",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AmplifyUIBuilder::Component",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a AmplifyUIBuilder Component",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const idParts = [
          existing.AppId?.toString(),
          existing.EnvironmentName?.toString(),
          existing.Id?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        const currentState = await readResource(
          "AWS::AmplifyUIBuilder::Component",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::AmplifyUIBuilder::Component",
          identifier,
          currentState,
          desiredState,
          ["AppId", "EnvironmentName"],
          credentials,
        );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a AmplifyUIBuilder Component",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyUIBuilder Component",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AmplifyUIBuilder::Component",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["AppId", "EnvironmentName", "Id"] },
          instanceName,
          canonical,
          {
            identifier: args.identifier,
            existed,
            status: existed ? "deleted" : "not_found",
            deletedAt: new Date().toISOString(),
          },
        );
      },
    },
    sync: {
      description: "Sync AmplifyUIBuilder Component state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const idParts = [
          existing.AppId?.toString(),
          existing.EnvironmentName?.toString(),
          existing.Id?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        try {
          const result = await readResource(
            "AWS::AmplifyUIBuilder::Component",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              identifier,
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List AmplifyUIBuilder Component resources",
      arguments: z.object({
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
        resourceModel: z.string().describe(
          "JSON resource model for parent-scoped listing (e.g. parent identifier)",
        ).optional(),
      }),
      execute: async (
        args: { maxPages?: number; resourceModel?: string },
        context: any,
      ) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { items, nextToken } = await listResources(
          "AWS::AmplifyUIBuilder::Component",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName = item.identifier.replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "");
          const handle = await context.writeResource("state", instanceName, {
            ...item.properties,
            _identifier: item.identifier,
          });
          dataHandles.push(handle);
        }
        return {
          dataHandles,
          result: { count: items.length, nextPageToken: nextToken },
        };
      },
    },
  },
};
