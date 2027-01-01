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

// Auto-generated extension model for @swamp/aws/appintegrations/application
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AppIntegrations Application (AWS::AppIntegrations::Application).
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

const ExternalUrlConfigSchema = z.object({
  AccessUrl: z.string().min(1).max(1000).regex(new RegExp("^\\w+\\:\\/\\/.*$"))
    .describe("The URL to access the application."),
  ApprovedOrigins: z.array(
    z.string().min(1).max(1000).regex(new RegExp("^\\w+\\:\\/\\/.*$")),
  ).describe("Additional URLs to allow list if different than the access URL.")
    .optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$"),
  ).describe("A key to identify the tag."),
  Value: z.string().min(0).max(256).describe(
    "Corresponding tag value for the key.",
  ),
});

const ContactHandlingSchema = z.object({
  Scope: z.enum(["CROSS_CONTACTS", "PER_CONTACT"]).describe(
    "Indicates whether the application refreshes for each contact or refreshes only with each new browser session.",
  ).optional(),
});

const ExternalUrlConfigStateSchema = z.object({
  AccessUrl: z.string(),
  ApprovedOrigins: z.array(z.string()),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const ContactHandlingStateSchema = z.object({
  Scope: z.string(),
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
  Name: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z0-9\\/\\._ \\-]+$"),
  ).describe("The name of the application.").optional(),
  Namespace: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z0-9/\\._\\-]+$"),
  ).describe("The namespace of the application.").optional(),
  Description: z.string().min(1).max(1000).describe(
    "The description of the application.",
  ).optional(),
  ApplicationSourceConfig: z.object({
    ExternalUrlConfig: ExternalUrlConfigSchema.describe(
      "The external URL source for the application.",
    ).optional(),
  }).describe(
    "The configuration for where the application should be loaded from.",
  ).optional(),
  Permissions: z.array(
    z.string().min(1).max(255).regex(new RegExp("^[a-zA-Z0-9\\/\\._\\-\\*]+$")),
  ).describe(
    "The configuration of events or requests that the application has access to.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags used to organize, track, or control access for this resource.",
  ).optional(),
  IsService: z.boolean().describe(
    "Indicates whether the application is a service.",
  ).optional(),
  ApplicationType: z.enum(["STANDARD", "SERVICE", "MCP_SERVER", "A2A_SERVER"])
    .describe("The type of application.").optional(),
  InitializationTimeout: z.number().int().describe(
    "The maximum time in milliseconds allowed to establish a connection with the workspace. Required when IsService is true.",
  ).optional(),
  ApplicationConfig: z.object({
    ContactHandling: ContactHandlingSchema.describe(
      "The contact handling configuration for the application.",
    ).optional(),
  }).describe(
    "The configuration settings for the application. Can't be used when IsService is true.",
  ).optional(),
  IframeConfig: z.object({
    Allow: z.array(z.string()).describe(
      "The list of features that are allowed in the iframe.",
    ).optional(),
    Sandbox: z.array(z.string()).describe(
      "The list of sandbox attributes for the iframe.",
    ).optional(),
  }).describe("The iframe configuration for the application.").optional(),
  AuthConfig: z.object({
    AuthType: z.enum(["API_KEY", "CONNECT_JWT"]).describe(
      "The type of authentication that Connect Customer uses to call the external application endpoint. Required for A2A_SERVER applications. API_KEY uses the AWS Secrets Manager secret in CredentialProviderIdentifier. CONNECT_JWT issues a short-lived, signed JSON Web Token (JWT) and doesn't need a stored credential.",
    ),
    CredentialProviderIdentifier: z.string().min(1).max(2048).describe(
      "The ARN of the AWS Secrets Manager secret that stores the credentials. The secret must be accessible to Connect Customer. Required when AuthType is API_KEY. Don't specify it when AuthType is CONNECT_JWT.",
    ).optional(),
    AudienceOverride: z.string().min(1).max(255).describe(
      "The value that Connect Customer uses as the audience (aud) claim of the JSON Web Token (JWT) that it issues. You can specify it only when AuthType is CONNECT_JWT. If you don't specify it, the audience is the AccessUrl of the application. The value can't contain connect.amazonaws.com.",
    ).optional(),
  }).describe(
    "The authentication settings that Connect Customer uses to call the external application endpoint. Required when ApplicationType is A2A_SERVER.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  Id: z.string().optional(),
  Namespace: z.string().optional(),
  Description: z.string().optional(),
  ApplicationArn: z.string(),
  ApplicationSourceConfig: z.object({
    ExternalUrlConfig: ExternalUrlConfigStateSchema,
  }).partial().optional(),
  Permissions: z.array(z.string()).optional(),
  Tags: z.array(TagStateSchema).optional(),
  IsService: z.boolean().optional(),
  ApplicationType: z.string().optional(),
  InitializationTimeout: z.number().optional(),
  ApplicationConfig: z.object({
    ContactHandling: ContactHandlingStateSchema,
  }).partial().optional(),
  IframeConfig: z.object({
    Allow: z.array(z.string()),
    Sandbox: z.array(z.string()),
  }).partial().optional(),
  AuthConfig: z.object({
    AuthType: z.string(),
    CredentialProviderIdentifier: z.string(),
    AudienceOverride: z.string(),
  }).partial().optional(),
  LastModifiedTime: z.string().optional(),
  LastModifiedRegion: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z0-9\\/\\._ \\-]+$"),
  ).describe("The name of the application.").optional(),
  Namespace: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z0-9/\\._\\-]+$"),
  ).describe("The namespace of the application.").optional(),
  Description: z.string().min(1).max(1000).describe(
    "The description of the application.",
  ).optional(),
  ApplicationSourceConfig: z.object({
    ExternalUrlConfig: ExternalUrlConfigSchema.describe(
      "The external URL source for the application.",
    ).optional(),
  }).describe(
    "The configuration for where the application should be loaded from.",
  ).optional(),
  Permissions: z.array(
    z.string().min(1).max(255).regex(new RegExp("^[a-zA-Z0-9\\/\\._\\-\\*]+$")),
  ).describe(
    "The configuration of events or requests that the application has access to.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags used to organize, track, or control access for this resource.",
  ).optional(),
  IsService: z.boolean().describe(
    "Indicates whether the application is a service.",
  ).optional(),
  ApplicationType: z.enum(["STANDARD", "SERVICE", "MCP_SERVER", "A2A_SERVER"])
    .describe("The type of application.").optional(),
  InitializationTimeout: z.number().int().describe(
    "The maximum time in milliseconds allowed to establish a connection with the workspace. Required when IsService is true.",
  ).optional(),
  ApplicationConfig: z.object({
    ContactHandling: ContactHandlingSchema.describe(
      "The contact handling configuration for the application.",
    ).optional(),
  }).describe(
    "The configuration settings for the application. Can't be used when IsService is true.",
  ).optional(),
  IframeConfig: z.object({
    Allow: z.array(z.string()).describe(
      "The list of features that are allowed in the iframe.",
    ).optional(),
    Sandbox: z.array(z.string()).describe(
      "The list of sandbox attributes for the iframe.",
    ).optional(),
  }).describe("The iframe configuration for the application.").optional(),
  AuthConfig: z.object({
    AuthType: z.enum(["API_KEY", "CONNECT_JWT"]).describe(
      "The type of authentication that Connect Customer uses to call the external application endpoint. Required for A2A_SERVER applications. API_KEY uses the AWS Secrets Manager secret in CredentialProviderIdentifier. CONNECT_JWT issues a short-lived, signed JSON Web Token (JWT) and doesn't need a stored credential.",
    ).optional(),
    CredentialProviderIdentifier: z.string().min(1).max(2048).describe(
      "The ARN of the AWS Secrets Manager secret that stores the credentials. The secret must be accessible to Connect Customer. Required when AuthType is API_KEY. Don't specify it when AuthType is CONNECT_JWT.",
    ).optional(),
    AudienceOverride: z.string().min(1).max(255).describe(
      "The value that Connect Customer uses as the audience (aud) claim of the JSON Web Token (JWT) that it issues. You can specify it only when AuthType is CONNECT_JWT. If you don't specify it, the audience is the AccessUrl of the application. The value can't contain connect.amazonaws.com.",
    ).optional(),
  }).describe(
    "The authentication settings that Connect Customer uses to call the external application endpoint. Required when ApplicationType is A2A_SERVER.",
  ).optional(),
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

/** Swamp extension model for AppIntegrations Application. Registered at `@swamp/aws/appintegrations/application`. */
export const model = {
  type: "@swamp/aws/appintegrations/application",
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
      toVersion: "2026.04.09.1",
      description: "Added: ApplicationType",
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
      toVersion: "2026.11.18.1",
      description: "Added: AuthConfig",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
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
      description: "AppIntegrations Application resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AppIntegrations Application",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ApplicationSourceConfig", "Name", "Namespace"].filter(
          (k) => g[k] === undefined,
        );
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
          "AWS::AppIntegrations::Application",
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
      description: "Get a AppIntegrations Application",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AppIntegrations Application",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AppIntegrations::Application",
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
      description: "Update a AppIntegrations Application",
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
        const identifier = existing.ApplicationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::AppIntegrations::Application",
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
          "AWS::AppIntegrations::Application",
          identifier,
          currentState,
          desiredState,
          undefined,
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
      description: "Delete a AppIntegrations Application",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AppIntegrations Application",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AppIntegrations::Application",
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
          { "primary": ["ApplicationArn"] },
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
      description: "Sync AppIntegrations Application state from AWS",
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
        const identifier = existing.ApplicationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::AppIntegrations::Application",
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
      description: "List AppIntegrations Application resources",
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
          "AWS::AppIntegrations::Application",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.ApplicationArn?.toString() ?? item.identifier)
              .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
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
