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

// Auto-generated extension model for @swamp/aws/iam/samlprovider
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for IAM SAMLProvider (AWS::IAM::SAMLProvider).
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

const TagSchema = z.object({
  Value: z.string().min(1).max(256).describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Key: z.string().min(1).max(128).describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const SAMLPrivateKeySchema = z.object({
  KeyId: z.string().min(22).max(64).regex(new RegExp("[A-Z0-9]+")).describe(
    "The unique identifier for the SAML private key.",
  ),
  Timestamp: z.string().describe(
    "The date and time, in ISO 8601 date-time  format, when the private key was uploaded.",
  ),
});

const ContextProviderKeyDefinitionSchema = z.object({
  SourceKey: z.string().min(1).max(128).describe(
    "The source key in the identity provider assertion.",
  ),
  TargetKey: z.string().min(1).max(128).describe(
    "The target key to map the source key to.",
  ).optional(),
});

const TagStateSchema = z.object({
  Value: z.string(),
  Key: z.string(),
}).partial();

const SAMLPrivateKeyStateSchema = z.object({
  KeyId: z.string(),
  Timestamp: z.string(),
}).partial();

const ContextProviderKeyDefinitionStateSchema = z.object({
  SourceKey: z.string(),
  TargetKey: z.string(),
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
  Name: z.string().min(1).max(128).regex(new RegExp("[\\w._-]+")).optional(),
  SamlMetadataDocument: z.string().min(1000).max(10000000).optional(),
  Tags: z.array(TagSchema).optional(),
  AssertionEncryptionMode: z.enum(["Allowed", "Required"]).describe(
    "The encryption setting for the SAML provider",
  ).optional(),
  AddPrivateKey: z.string().min(1).max(16384).regex(
    new RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+"),
  ).describe("The private key from your external identity provider").optional(),
  RemovePrivateKey: z.string().min(22).max(64).regex(new RegExp("[A-Z0-9]+"))
    .describe("The Key ID of the private key to remove").optional(),
  PrivateKeyList: z.array(SAMLPrivateKeySchema).optional(),
  ContextProvider: z.object({
    SubjectSourceKey: z.string().min(1).max(128).describe(
      "The source key from the identity provider assertion used to derive the subject.",
    ),
    SubjectTypeValue: z.string().min(0).max(128).describe(
      "The static subject type value. Mutually exclusive with SubjectTypeSourceKey. An empty value is treated as absent.",
    ).optional(),
    SubjectTypeSourceKey: z.string().min(1).max(128).describe(
      "The source key from the identity provider assertion used to derive the subject type. Mutually exclusive with SubjectTypeValue.",
    ).optional(),
    KeyDefinitionList: z.array(ContextProviderKeyDefinitionSchema).describe(
      "A list of source-to-target key mappings, up to 10. Order is not significant.",
    ).optional(),
  }).describe(
    "The context provider configuration for the SAML provider, used to map claims from the identity provider assertion into trusted context.",
  ).optional(),
  IdentityCenterInstanceArn: z.string().min(10).max(1224).describe(
    "The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with the SAML provider.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  SamlMetadataDocument: z.string().optional(),
  Arn: z.string(),
  Tags: z.array(TagStateSchema).optional(),
  AssertionEncryptionMode: z.string().optional(),
  AddPrivateKey: z.string().optional(),
  RemovePrivateKey: z.string().optional(),
  PrivateKeyList: z.array(SAMLPrivateKeyStateSchema).optional(),
  SamlProviderUUID: z.string().optional(),
  ContextProvider: z.object({
    SubjectSourceKey: z.string(),
    SubjectTypeValue: z.string(),
    SubjectTypeSourceKey: z.string(),
    KeyDefinitionList: z.array(ContextProviderKeyDefinitionStateSchema),
  }).partial().optional(),
  IdentityCenterInstanceArn: z.string().optional(),
  IdentityStoreArn: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(128).regex(new RegExp("[\\w._-]+")).optional(),
  SamlMetadataDocument: z.string().min(1000).max(10000000).optional(),
  Tags: z.array(TagSchema).optional(),
  AssertionEncryptionMode: z.enum(["Allowed", "Required"]).describe(
    "The encryption setting for the SAML provider",
  ).optional(),
  AddPrivateKey: z.string().min(1).max(16384).regex(
    new RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+"),
  ).describe("The private key from your external identity provider").optional(),
  RemovePrivateKey: z.string().min(22).max(64).regex(new RegExp("[A-Z0-9]+"))
    .describe("The Key ID of the private key to remove").optional(),
  PrivateKeyList: z.array(SAMLPrivateKeySchema).optional(),
  ContextProvider: z.object({
    SubjectSourceKey: z.string().min(1).max(128).describe(
      "The source key from the identity provider assertion used to derive the subject.",
    ).optional(),
    SubjectTypeValue: z.string().min(0).max(128).describe(
      "The static subject type value. Mutually exclusive with SubjectTypeSourceKey. An empty value is treated as absent.",
    ).optional(),
    SubjectTypeSourceKey: z.string().min(1).max(128).describe(
      "The source key from the identity provider assertion used to derive the subject type. Mutually exclusive with SubjectTypeValue.",
    ).optional(),
    KeyDefinitionList: z.array(ContextProviderKeyDefinitionSchema).describe(
      "A list of source-to-target key mappings, up to 10. Order is not significant.",
    ).optional(),
  }).describe(
    "The context provider configuration for the SAML provider, used to map claims from the identity provider assertion into trusted context.",
  ).optional(),
  IdentityCenterInstanceArn: z.string().min(10).max(1224).describe(
    "The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with the SAML provider.",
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

/** Swamp extension model for IAM SAMLProvider. Registered at `@swamp/aws/iam/samlprovider`. */
export const model = {
  type: "@swamp/aws/iam/samlprovider",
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
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "Added: ContextProvider, IdentityCenterInstanceArn",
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
      description: "IAM SAMLProvider resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a IAM SAMLProvider",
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
          "AWS::IAM::SAMLProvider",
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
      description: "Get a IAM SAMLProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM SAMLProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::IAM::SAMLProvider",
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
      description: "Update a IAM SAMLProvider",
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
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::IAM::SAMLProvider",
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
          "AWS::IAM::SAMLProvider",
          identifier,
          currentState,
          desiredState,
          ["Name", "AddPrivateKey", "RemovePrivateKey"],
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
      description: "Delete a IAM SAMLProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM SAMLProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::IAM::SAMLProvider",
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
          { "primary": ["Arn"] },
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
      description: "Sync IAM SAMLProvider state from AWS",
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
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::IAM::SAMLProvider",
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
      description: "List IAM SAMLProvider resources",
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
          "AWS::IAM::SAMLProvider",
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
            (item.properties?.Arn?.toString() ?? item.identifier).replace(
              /[\/\\]/g,
              "_",
            ).replace(/\.\./g, "_").replace(/\0/g, "");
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
