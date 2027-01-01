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

// Auto-generated extension model for @swamp/aws/lakeformation/permissions
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for LakeFormation Permissions (AWS::LakeFormation::Permissions).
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
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const DatabaseResourceSchema = z.object({
  CatalogId: z.string().optional(),
  Name: z.string().optional(),
});

const DataLocationResourceSchema = z.object({
  S3Resource: z.string().optional(),
  CatalogId: z.string().optional(),
});

const ColumnWildcardSchema = z.object({
  ExcludedColumnNames: z.array(z.string()).optional(),
});

const TableWithColumnsResourceSchema = z.object({
  DatabaseName: z.string().optional(),
  ColumnNames: z.array(z.string()).optional(),
  CatalogId: z.string().optional(),
  Name: z.string().optional(),
  ColumnWildcard: ColumnWildcardSchema.optional(),
});

const TableResourceSchema = z.object({
  DatabaseName: z.string().optional(),
  CatalogId: z.string().optional(),
  TableWildcard: z.record(z.string(), z.unknown()).optional(),
  Name: z.string().optional(),
});

const DatabaseResourceStateSchema = z.object({
  CatalogId: z.string(),
  Name: z.string(),
}).partial();

const DataLocationResourceStateSchema = z.object({
  S3Resource: z.string(),
  CatalogId: z.string(),
}).partial();

const ColumnWildcardStateSchema = z.object({
  ExcludedColumnNames: z.array(z.string()),
}).partial();

const TableWithColumnsResourceStateSchema = z.object({
  DatabaseName: z.string(),
  ColumnNames: z.array(z.string()),
  CatalogId: z.string(),
  Name: z.string(),
  ColumnWildcard: ColumnWildcardStateSchema,
}).partial();

const TableResourceStateSchema = z.object({
  DatabaseName: z.string(),
  CatalogId: z.string(),
  TableWildcard: z.record(z.string(), z.unknown()),
  Name: z.string(),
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
  Resource: z.object({
    DatabaseResource: DatabaseResourceSchema.optional(),
    DataLocationResource: DataLocationResourceSchema.optional(),
    TableWithColumnsResource: TableWithColumnsResourceSchema.optional(),
    TableResource: TableResourceSchema.optional(),
  }).optional(),
  Permissions: z.array(z.string()).optional(),
  DataLakePrincipal: z.object({
    DataLakePrincipalIdentifier: z.string().optional(),
  }).optional(),
  PermissionsWithGrantOption: z.array(z.string()).optional(),
});

const StateSchema = z.object({
  Resource: z.object({
    DatabaseResource: DatabaseResourceStateSchema,
    DataLocationResource: DataLocationResourceStateSchema,
    TableWithColumnsResource: TableWithColumnsResourceStateSchema,
    TableResource: TableResourceStateSchema,
  }).partial().optional(),
  Permissions: z.array(z.string()).optional(),
  Id: z.string(),
  DataLakePrincipal: z.object({
    DataLakePrincipalIdentifier: z.string(),
  }).partial().optional(),
  PermissionsWithGrantOption: z.array(z.string()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Resource: z.object({
    DatabaseResource: DatabaseResourceSchema.optional(),
    DataLocationResource: DataLocationResourceSchema.optional(),
    TableWithColumnsResource: TableWithColumnsResourceSchema.optional(),
    TableResource: TableResourceSchema.optional(),
  }).optional(),
  Permissions: z.array(z.string()).optional(),
  DataLakePrincipal: z.object({
    DataLakePrincipalIdentifier: z.string().optional(),
  }).optional(),
  PermissionsWithGrantOption: z.array(z.string()).optional(),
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

/** Swamp extension model for LakeFormation Permissions. Registered at `@swamp/aws/lakeformation/permissions`. */
export const model = {
  type: "@swamp/aws/lakeformation/permissions",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "LakeFormation Permissions resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a LakeFormation Permissions",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["DataLakePrincipal", "Resource"].filter((k) =>
          g[k] === undefined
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
          "AWS::LakeFormation::Permissions",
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
      description: "Get a LakeFormation Permissions",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the LakeFormation Permissions",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::LakeFormation::Permissions",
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
      description: "Update a LakeFormation Permissions",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::LakeFormation::Permissions",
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
          "AWS::LakeFormation::Permissions",
          identifier,
          currentState,
          desiredState,
          ["DataLakePrincipal", "Resource"],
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
      description: "Delete a LakeFormation Permissions",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the LakeFormation Permissions",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::LakeFormation::Permissions",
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
          { "primary": ["Id"] },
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
      description: "Sync LakeFormation Permissions state from AWS",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::LakeFormation::Permissions",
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
  },
};
