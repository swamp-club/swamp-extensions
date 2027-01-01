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

// Auto-generated extension model for @swamp/aws/glue/catalog
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Glue Catalog (AWS::Glue::Catalog).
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

const AssetsSyncConfigurationSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether asset synchronization is enabled.",
  ),
  RefreshIntervalMinutes: z.number().int().min(15).max(10080).describe(
    "How often the crawler synchronizes assets, in minutes. Glue enforces a service-side minimum that may be higher than the minimum accepted here.",
  ).optional(),
});

const LineageSyncConfigurationSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether lineage synchronization is enabled.",
  ),
  RefreshIntervalMinutes: z.number().int().min(15).max(10080).describe(
    "How often the crawler synchronizes lineage, in minutes. Glue enforces a service-side minimum that may be higher than the minimum accepted here.",
  ).optional(),
});

const SyncConfigurationSchema = z.object({
  RoleArn: z.string().describe(
    "The IAM role, in the catalog owner's account, that the crawlers Glue manages on your behalf assume.",
  ),
  AssetsSyncConfiguration: AssetsSyncConfigurationSchema.describe(
    "Configuration for synchronizing assets from the external data source. Omitting this property on an update leaves the stored configuration unchanged; set Status to DISABLED to stop synchronizing assets.",
  ).optional(),
  LineageSyncConfiguration: LineageSyncConfigurationSchema.describe(
    "Configuration for synchronizing lineage from the external data source. Omitting this property on an update leaves the stored configuration unchanged; set Status to DISABLED to stop synchronizing lineage.",
  ).optional(),
});

const DataLakeAccessPropertiesSchema = z.object({
  DataLakeAccess: z.boolean().describe(
    "Turns on or off data lake access for Apache Spark applications that access Amazon Redshift databases in the Data Catalog from any non-Redshift engine.",
  ).optional(),
  DataTransferRole: z.string().describe(
    "A role that will be assumed by Glue for transferring data into/out of the staging bucket during a query.",
  ).optional(),
  KmsKey: z.string().describe(
    "An encryption key that will be used for the staging bucket that will be created along with the catalog.",
  ).optional(),
  CatalogType: z.string().describe(
    "Specifies a federated catalog type for the native catalog resource.",
  ).optional(),
  AllowFullTableExternalDataAccess: z.enum(["True", "False"]).describe(
    "Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.",
  ).optional(),
});

const DataLakePrincipalSchema = z.object({
  DataLakePrincipalIdentifier: z.string().min(1).max(255).describe(
    "An identifier for the Lake Formation principal.",
  ).optional(),
});

const PrincipalPermissionsSchema = z.object({
  Principal: DataLakePrincipalSchema.describe("The Lake Formation principal.")
    .optional(),
  Permissions: z.array(
    z.enum([
      "ALL",
      "SELECT",
      "ALTER",
      "DROP",
      "DELETE",
      "INSERT",
      "CREATE_DATABASE",
      "CREATE_TABLE",
      "DATA_LOCATION_ACCESS",
    ]),
  ).describe("The permissions that are granted to the principal.").optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).describe("The value for the tag."),
});

const ErrorDetailStateSchema = z.object({
  ErrorCode: z.string(),
  ErrorMessage: z.string(),
}).partial();

const ManagedCrawlerDetailsStateSchema = z.object({
  CrawlerArn: z.string(),
  Status: z.string(),
  Error: ErrorDetailStateSchema,
}).partial();

const AssetsSyncConfigurationStateSchema = z.object({
  Status: z.string(),
  RefreshIntervalMinutes: z.number(),
  ManagedCrawlerDetails: ManagedCrawlerDetailsStateSchema,
}).partial();

const LineageSyncConfigurationStateSchema = z.object({
  Status: z.string(),
  RefreshIntervalMinutes: z.number(),
  ManagedCrawlerDetails: ManagedCrawlerDetailsStateSchema,
}).partial();

const SyncConfigurationStateSchema = z.object({
  RoleArn: z.string(),
  AssetsSyncConfiguration: AssetsSyncConfigurationStateSchema,
  LineageSyncConfiguration: LineageSyncConfigurationStateSchema,
}).partial();

const DataLakeAccessPropertiesStateSchema = z.object({
  DataLakeAccess: z.boolean(),
  DataTransferRole: z.string(),
  KmsKey: z.string(),
  CatalogType: z.string(),
  ManagedWorkgroupName: z.string(),
  ManagedWorkgroupStatus: z.string(),
  RedshiftDatabaseName: z.string(),
  AllowFullTableExternalDataAccess: z.string(),
}).partial();

const DataLakePrincipalStateSchema = z.object({
  DataLakePrincipalIdentifier: z.string(),
}).partial();

const PrincipalPermissionsStateSchema = z.object({
  Principal: DataLakePrincipalStateSchema,
  Permissions: z.array(z.string()),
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
  Name: z.string().min(1).max(255).describe(
    "The name of the catalog to create.",
  ).optional(),
  Description: z.string().max(2048).describe("A description of the catalog.")
    .optional(),
  Parameters: z.record(z.string(), z.string()).describe(
    "A map of key-value pairs that define parameters and properties of the catalog.",
  ).optional(),
  FederatedCatalog: z.object({
    Identifier: z.string().describe(
      "A unique identifier for the federated catalog.",
    ).optional(),
    ConnectionName: z.string().describe(
      "The name of the connection to an external data source.",
    ).optional(),
    ConnectionType: z.string().describe(
      "The type of connection used to access the federated catalog. Synchronization is only supported for certain connection types.",
    ).optional(),
    SyncConfiguration: SyncConfigurationSchema.describe(
      "Configuration for synchronizing a federated catalog with its external data source. Removing this property does not disable synchronization: Glue keeps the stored configuration for anything omitted from an update. To stop synchronizing, set the Status of each mode to DISABLED.",
    ).optional(),
  }).describe(
    "A FederatedCatalog structure that references an entity outside the Glue Data Catalog.",
  ).optional(),
  TargetRedshiftCatalog: z.object({
    CatalogArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the catalog resource.",
    ),
  }).describe(
    "A structure that describes a target catalog for resource linking.",
  ).optional(),
  CatalogProperties: z.object({
    DataLakeAccessProperties: DataLakeAccessPropertiesSchema.describe(
      "Data lake access properties for the catalog.",
    ).optional(),
  }).describe(
    "A structure that specifies data lake access properties and other custom properties.",
  ).optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsSchema).describe(
    "An array of PrincipalPermissions objects for default table permissions.",
  ).optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsSchema)
    .describe(
      "An array of PrincipalPermissions objects for default database permissions.",
    ).optional(),
  AllowFullTableExternalDataAccess: z.enum(["True", "False"]).describe(
    "Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.",
  ).optional(),
  OverwriteChildResourcePermissionsWithDefault: z.enum(["Accept", "Deny"])
    .describe(
      "Specifies whether to overwrite child resource permissions with the default permissions.",
    ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
  ).optional(),
});

const StateSchema = z.object({
  CatalogId: z.string().optional(),
  ResourceArn: z.string(),
  CreateTime: z.string().optional(),
  UpdateTime: z.string().optional(),
  Name: z.string().optional(),
  Description: z.string().optional(),
  Parameters: z.record(z.string(), z.unknown()).optional(),
  FederatedCatalog: z.object({
    Identifier: z.string(),
    ConnectionName: z.string(),
    ConnectionType: z.string(),
    SyncConfiguration: SyncConfigurationStateSchema,
  }).partial().optional(),
  TargetRedshiftCatalog: z.object({
    CatalogArn: z.string(),
  }).partial().optional(),
  CatalogProperties: z.object({
    DataLakeAccessProperties: DataLakeAccessPropertiesStateSchema,
    CustomProperties: z.record(z.string(), z.unknown()),
  }).partial().optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsStateSchema)
    .optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsStateSchema)
    .optional(),
  AllowFullTableExternalDataAccess: z.string().optional(),
  OverwriteChildResourcePermissionsWithDefault: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(255).describe(
    "The name of the catalog to create.",
  ).optional(),
  Description: z.string().max(2048).describe("A description of the catalog.")
    .optional(),
  Parameters: z.record(z.string(), z.string()).describe(
    "A map of key-value pairs that define parameters and properties of the catalog.",
  ).optional(),
  FederatedCatalog: z.object({
    Identifier: z.string().describe(
      "A unique identifier for the federated catalog.",
    ).optional(),
    ConnectionName: z.string().describe(
      "The name of the connection to an external data source.",
    ).optional(),
    ConnectionType: z.string().describe(
      "The type of connection used to access the federated catalog. Synchronization is only supported for certain connection types.",
    ).optional(),
    SyncConfiguration: SyncConfigurationSchema.describe(
      "Configuration for synchronizing a federated catalog with its external data source. Removing this property does not disable synchronization: Glue keeps the stored configuration for anything omitted from an update. To stop synchronizing, set the Status of each mode to DISABLED.",
    ).optional(),
  }).describe(
    "A FederatedCatalog structure that references an entity outside the Glue Data Catalog.",
  ).optional(),
  TargetRedshiftCatalog: z.object({
    CatalogArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the catalog resource.",
    ).optional(),
  }).describe(
    "A structure that describes a target catalog for resource linking.",
  ).optional(),
  CatalogProperties: z.object({
    DataLakeAccessProperties: DataLakeAccessPropertiesSchema.describe(
      "Data lake access properties for the catalog.",
    ).optional(),
  }).describe(
    "A structure that specifies data lake access properties and other custom properties.",
  ).optional(),
  CreateTableDefaultPermissions: z.array(PrincipalPermissionsSchema).describe(
    "An array of PrincipalPermissions objects for default table permissions.",
  ).optional(),
  CreateDatabaseDefaultPermissions: z.array(PrincipalPermissionsSchema)
    .describe(
      "An array of PrincipalPermissions objects for default database permissions.",
    ).optional(),
  AllowFullTableExternalDataAccess: z.enum(["True", "False"]).describe(
    "Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.",
  ).optional(),
  OverwriteChildResourcePermissionsWithDefault: z.enum(["Accept", "Deny"])
    .describe(
      "Specifies whether to overwrite child resource permissions with the default permissions.",
    ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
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

/** Swamp extension model for Glue Catalog. Registered at `@swamp/aws/glue/catalog`. */
export const model = {
  type: "@swamp/aws/glue/catalog",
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
      toVersion: "2026.10.14.1",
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
      toVersion: "2026.11.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.17.1",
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
      description: "Glue Catalog resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Glue Catalog",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Name"].filter((k) => g[k] === undefined);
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
          "AWS::Glue::Catalog",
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
      description: "Get a Glue Catalog",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Glue Catalog",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Glue::Catalog",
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
      description: "Update a Glue Catalog",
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
        const identifier = existing.ResourceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Glue::Catalog",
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
          "AWS::Glue::Catalog",
          identifier,
          currentState,
          desiredState,
          ["Name"],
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
      description: "Delete a Glue Catalog",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Glue Catalog",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Glue::Catalog",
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
          { "primary": ["ResourceArn"] },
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
      description: "Sync Glue Catalog state from AWS",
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
        const identifier = existing.ResourceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Glue::Catalog",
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
      description: "List Glue Catalog resources",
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
        const { items, nextToken } = await listResources("AWS::Glue::Catalog", {
          resourceModel: args.resourceModel,
          maxPages: args.maxPages,
          credentials,
        });
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.ResourceArn?.toString() ?? item.identifier)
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
