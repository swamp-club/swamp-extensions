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

// Auto-generated extension model for @swamp/aws/lakeformation/data-lake-settings
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for LakeFormation DataLakeSettings (AWS::LakeFormation::DataLakeSettings).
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

const DataLakePrincipalSchema = z.object({
  DataLakePrincipalIdentifier: z.string().describe(
    "An identifier for the Lake Formation principal.",
  ),
});

const PrincipalPermissionsSchema = z.object({
  Principal: DataLakePrincipalSchema.describe(
    "The principal who is granted permissions.",
  ),
  Permissions: z.array(z.string()).describe(
    "The permissions that are granted to the principal.",
  ),
});

const DataLakePrincipalStateSchema = z.object({
  DataLakePrincipalIdentifier: z.string(),
}).partial();

const PrincipalPermissionsStateSchema = z.object({
  Principal: DataLakePrincipalStateSchema,
  Permissions: z.array(z.string()),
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
  Admins: z.array(DataLakePrincipalSchema).describe(
    "A list of Lake Formation principals designated as data lake administrators.",
  ).optional(),
  ReadOnlyAdmins: z.array(DataLakePrincipalSchema).describe(
    "A list of Lake Formation principals designated as read-only administrators.",
  ).optional(),
  AllowExternalDataFiltering: z.boolean().describe(
    "Whether to allow Amazon EMR clusters or other third-party query engines to access data managed by Lake Formation.",
  ).optional(),
  AllowFullTableExternalDataAccess: z.boolean().describe(
    "Whether to allow a third-party query engine to get data access credentials without session tags when a caller has full table access.",
  ).optional(),
  AuthorizedSessionTagValueList: z.array(z.string()).describe(
    "Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user's role while assuming it.",
  ).optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsSchema)
    .describe(
      "Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.",
    ).optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsSchema).describe(
    "Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.",
  ).optional(),
  ExternalDataFilteringAllowList: z.array(DataLakePrincipalSchema).describe(
    "A list of the account IDs of Amazon Web Services accounts of third-party applications that are allowed to access data managed by Lake Formation.",
  ).optional(),
  MutationType: z.string().describe(
    "Enum which can be set to REPLACE or APPEND. If set to REPLACE, the resource will override existing settings on UPDATE. CREATE will fail with RESOURCE EXISTS if settings are not in their default state. DELETE will reset the settings to their default state. If set to APPEND, array/object properties it sets will be merged with the existing settings. If boolean properties are set with MutationType APPEND, the UniqueId will be set to `main` and no other stack will be able to manage boolean properties.",
  ).optional(),
  Parameters: z.record(z.string(), z.string()).describe(
    "A key-value map that provides an additional configuration on your data lake.",
  ).optional(),
  TrustedResourceOwners: z.array(z.string()).describe(
    "A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs).",
  ).optional(),
});

const StateSchema = z.object({
  CatalogId: z.string(),
  UniqueId: z.string(),
  Admins: z.array(DataLakePrincipalStateSchema).optional(),
  ReadOnlyAdmins: z.array(DataLakePrincipalStateSchema).optional(),
  AllowExternalDataFiltering: z.boolean().optional(),
  AllowFullTableExternalDataAccess: z.boolean().optional(),
  AuthorizedSessionTagValueList: z.array(z.string()).optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsStateSchema)
    .optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsStateSchema)
    .optional(),
  ExternalDataFilteringAllowList: z.array(DataLakePrincipalStateSchema)
    .optional(),
  MutationType: z.string().optional(),
  Parameters: z.record(z.string(), z.unknown()).optional(),
  TrustedResourceOwners: z.array(z.string()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Admins: z.array(DataLakePrincipalSchema).describe(
    "A list of Lake Formation principals designated as data lake administrators.",
  ).optional(),
  ReadOnlyAdmins: z.array(DataLakePrincipalSchema).describe(
    "A list of Lake Formation principals designated as read-only administrators.",
  ).optional(),
  AllowExternalDataFiltering: z.boolean().describe(
    "Whether to allow Amazon EMR clusters or other third-party query engines to access data managed by Lake Formation.",
  ).optional(),
  AllowFullTableExternalDataAccess: z.boolean().describe(
    "Whether to allow a third-party query engine to get data access credentials without session tags when a caller has full table access.",
  ).optional(),
  AuthorizedSessionTagValueList: z.array(z.string()).describe(
    "Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user's role while assuming it.",
  ).optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsSchema)
    .describe(
      "Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.",
    ).optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsSchema).describe(
    "Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.",
  ).optional(),
  ExternalDataFilteringAllowList: z.array(DataLakePrincipalSchema).describe(
    "A list of the account IDs of Amazon Web Services accounts of third-party applications that are allowed to access data managed by Lake Formation.",
  ).optional(),
  MutationType: z.string().describe(
    "Enum which can be set to REPLACE or APPEND. If set to REPLACE, the resource will override existing settings on UPDATE. CREATE will fail with RESOURCE EXISTS if settings are not in their default state. DELETE will reset the settings to their default state. If set to APPEND, array/object properties it sets will be merged with the existing settings. If boolean properties are set with MutationType APPEND, the UniqueId will be set to `main` and no other stack will be able to manage boolean properties.",
  ).optional(),
  Parameters: z.record(z.string(), z.string()).describe(
    "A key-value map that provides an additional configuration on your data lake.",
  ).optional(),
  TrustedResourceOwners: z.array(z.string()).describe(
    "A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs).",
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

/** Swamp extension model for LakeFormation DataLakeSettings. Registered at `@swamp/aws/lakeformation/data-lake-settings`. */
export const model = {
  type: "@swamp/aws/lakeformation/data-lake-settings",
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
      description: "LakeFormation DataLakeSettings resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a LakeFormation DataLakeSettings",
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
          "AWS::LakeFormation::DataLakeSettings",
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
      description: "Get a LakeFormation DataLakeSettings",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the LakeFormation DataLakeSettings",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::LakeFormation::DataLakeSettings",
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
      description: "Update a LakeFormation DataLakeSettings",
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
          existing.CatalogId?.toString(),
          existing.UniqueId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        const currentState = await readResource(
          "AWS::LakeFormation::DataLakeSettings",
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
          "AWS::LakeFormation::DataLakeSettings",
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
      description: "Delete a LakeFormation DataLakeSettings",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the LakeFormation DataLakeSettings",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::LakeFormation::DataLakeSettings",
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
          { "primary": ["CatalogId", "UniqueId"] },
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
      description: "Sync LakeFormation DataLakeSettings state from AWS",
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
          existing.CatalogId?.toString(),
          existing.UniqueId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        try {
          const result = await readResource(
            "AWS::LakeFormation::DataLakeSettings",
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
