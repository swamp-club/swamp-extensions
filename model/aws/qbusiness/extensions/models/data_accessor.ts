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

// Auto-generated extension model for @swamp/aws/qbusiness/data-accessor
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for QBusiness DataAccessor (AWS::QBusiness::DataAccessor).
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

const DocumentAttributeSchema = z.object({
  Name: z.string().min(1).max(200).regex(
    new RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$"),
  ),
  Value: z.object({
    StringValue: z.string().max(2048).optional(),
    StringListValue: z.array(z.string().min(1).max(2048)).optional(),
    LongValue: z.number().optional(),
    DateValue: z.string().optional(),
  }),
});

const AttributeFilterSchema = z.object({
  AndAllFilters: z.array(z.record(z.string(), z.unknown())).optional(),
  OrAllFilters: z.array(z.record(z.string(), z.unknown())).optional(),
  NotFilter: z.record(z.string(), z.unknown()).optional(),
  EqualsTo: DocumentAttributeSchema.optional(),
  ContainsAll: DocumentAttributeSchema.optional(),
  ContainsAny: DocumentAttributeSchema.optional(),
  GreaterThan: DocumentAttributeSchema.optional(),
  GreaterThanOrEquals: DocumentAttributeSchema.optional(),
  LessThan: DocumentAttributeSchema.optional(),
  LessThanOrEquals: DocumentAttributeSchema.optional(),
});

const ActionFilterConfigurationSchema = z.object({
  DocumentAttributeFilter: AttributeFilterSchema,
});

const ActionConfigurationSchema = z.object({
  Action: z.string().regex(new RegExp("^qbusiness:[a-zA-Z]+$")),
  FilterConfiguration: ActionFilterConfigurationSchema.optional(),
});

const DataAccessorIdcTrustedTokenIssuerConfigurationSchema = z.object({
  IdcTrustedTokenIssuerArn: z.string().min(0).max(1284).regex(
    new RegExp(
      "^arn:aws:sso::[0-9]{12}:trustedTokenIssuer/(sso)?ins-[a-zA-Z0-9-.]{16}/tti-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    ),
  ),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const DocumentAttributeStateSchema = z.object({
  Name: z.string(),
  Value: z.object({
    StringValue: z.string(),
    StringListValue: z.array(z.string()),
    LongValue: z.number(),
    DateValue: z.string(),
  }).partial(),
}).partial();

const AttributeFilterStateSchema = z.object({
  AndAllFilters: z.array(z.record(z.string(), z.unknown())),
  OrAllFilters: z.array(z.record(z.string(), z.unknown())),
  NotFilter: z.record(z.string(), z.unknown()),
  EqualsTo: DocumentAttributeStateSchema,
  ContainsAll: DocumentAttributeStateSchema,
  ContainsAny: DocumentAttributeStateSchema,
  GreaterThan: DocumentAttributeStateSchema,
  GreaterThanOrEquals: DocumentAttributeStateSchema,
  LessThan: DocumentAttributeStateSchema,
  LessThanOrEquals: DocumentAttributeStateSchema,
}).partial();

const ActionFilterConfigurationStateSchema = z.object({
  DocumentAttributeFilter: AttributeFilterStateSchema,
}).partial();

const ActionConfigurationStateSchema = z.object({
  Action: z.string(),
  FilterConfiguration: ActionFilterConfigurationStateSchema,
}).partial();

const DataAccessorIdcTrustedTokenIssuerConfigurationStateSchema = z.object({
  IdcTrustedTokenIssuerArn: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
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
  ActionConfigurations: z.array(ActionConfigurationSchema).optional(),
  ApplicationId: z.string().min(36).max(36).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$"),
  ).optional(),
  AuthenticationDetail: z.object({
    AuthenticationType: z.enum(["AWS_IAM_IDC_TTI", "AWS_IAM_IDC_AUTH_CODE"]),
    AuthenticationConfiguration: z.object({
      IdcTrustedTokenIssuerConfiguration:
        DataAccessorIdcTrustedTokenIssuerConfigurationSchema.optional(),
    }).optional(),
    ExternalIds: z.array(
      z.string().min(1).max(1000).regex(
        new RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$"),
      ),
    ).optional(),
  }).optional(),
  DisplayName: z.string().min(1).max(100).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$"),
  ).optional(),
  Principal: z.string().min(1).max(1284).regex(
    new RegExp("^arn:aws:iam::[0-9]{12}:role/[a-zA-Z0-9_/+=,.@-]+$"),
  ).optional(),
  Tags: z.array(TagSchema).optional(),
});

const StateSchema = z.object({
  ActionConfigurations: z.array(ActionConfigurationStateSchema).optional(),
  ApplicationId: z.string(),
  AuthenticationDetail: z.object({
    AuthenticationType: z.string(),
    AuthenticationConfiguration: z.object({
      IdcTrustedTokenIssuerConfiguration:
        DataAccessorIdcTrustedTokenIssuerConfigurationStateSchema,
    }).partial(),
    ExternalIds: z.array(z.string()),
  }).partial().optional(),
  CreatedAt: z.string().optional(),
  DataAccessorArn: z.string().optional(),
  DataAccessorId: z.string(),
  DisplayName: z.string().optional(),
  IdcApplicationArn: z.string().optional(),
  Principal: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  UpdatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ActionConfigurations: z.array(ActionConfigurationSchema).optional(),
  ApplicationId: z.string().min(36).max(36).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$"),
  ).optional(),
  AuthenticationDetail: z.object({
    AuthenticationType: z.enum(["AWS_IAM_IDC_TTI", "AWS_IAM_IDC_AUTH_CODE"])
      .optional(),
    AuthenticationConfiguration: z.object({
      IdcTrustedTokenIssuerConfiguration:
        DataAccessorIdcTrustedTokenIssuerConfigurationSchema.optional(),
    }).optional(),
    ExternalIds: z.array(
      z.string().min(1).max(1000).regex(
        new RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$"),
      ),
    ).optional(),
  }).optional(),
  DisplayName: z.string().min(1).max(100).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$"),
  ).optional(),
  Principal: z.string().min(1).max(1284).regex(
    new RegExp("^arn:aws:iam::[0-9]{12}:role/[a-zA-Z0-9_/+=,.@-]+$"),
  ).optional(),
  Tags: z.array(TagSchema).optional(),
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

/** Swamp extension model for QBusiness DataAccessor. Registered at `@swamp/aws/qbusiness/data-accessor`. */
export const model = {
  type: "@swamp/aws/qbusiness/data-accessor",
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
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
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
      description: "QBusiness DataAccessor resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a QBusiness DataAccessor",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "ActionConfigurations",
          "ApplicationId",
          "DisplayName",
          "Principal",
        ].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::QBusiness::DataAccessor",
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
      description: "Get a QBusiness DataAccessor",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the QBusiness DataAccessor",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::QBusiness::DataAccessor",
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
      description: "Update a QBusiness DataAccessor",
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
          existing.ApplicationId?.toString(),
          existing.DataAccessorId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        const currentState = await readResource(
          "AWS::QBusiness::DataAccessor",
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
          "AWS::QBusiness::DataAccessor",
          identifier,
          currentState,
          desiredState,
          ["ApplicationId", "Principal"],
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
      description: "Delete a QBusiness DataAccessor",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the QBusiness DataAccessor",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::QBusiness::DataAccessor",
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
          { "primary": ["ApplicationId", "DataAccessorId"] },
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
      description: "Sync QBusiness DataAccessor state from AWS",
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
          existing.ApplicationId?.toString(),
          existing.DataAccessorId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        try {
          const result = await readResource(
            "AWS::QBusiness::DataAccessor",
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
      description: "List QBusiness DataAccessor resources",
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
          "AWS::QBusiness::DataAccessor",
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
