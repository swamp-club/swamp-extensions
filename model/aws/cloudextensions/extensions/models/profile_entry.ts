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

// Auto-generated extension model for @swamp/aws/cloudextensions/profile-entry
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for CloudExtensions ProfileEntry (AWS::CloudExtensions::ProfileEntry).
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

const AuthenticationSchema = z.object({
  None: z.boolean().describe(
    "Whether clients may interact with the extension interface without authenticating.",
  ).optional(),
  RuntimeCredentials: z.record(z.string(), z.unknown()).describe(
    "Clients sign their requests with SigV4 using the AWS credentials the runtime holds.",
  ).optional(),
  ExtensionKey: z.object({
    AccessKeyId: z.string().regex(new RegExp("^CXEK[A-Z0-9]{16}$")).describe(
      "The service-generated access key id.",
    ).optional(),
    SecretKey: z.object({
      Literal: z.string().regex(new RegExp("^[a-zA-Z0-9-]{16,36}$")).describe(
        "The secret key value supplied inline.",
      ).optional(),
      Reference: z.string().min(54).max(566).regex(
        new RegExp(
          "^arn:[a-z0-9-]+:secretsmanager:[a-z0-9-]*:[0-9]{0,12}:secret:[a-zA-Z0-9/_+=\\.@-]+$",
        ),
      ).describe("The ARN of a Secrets Manager secret holding the secret key.")
        .optional(),
    }).describe(
      "The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.",
    ).optional(),
  }).describe(
    "Clients sign their requests with SigV4 using a key the service issues for the interface.",
  ).optional(),
});

const InterfaceSchema = z.object({
  InterfaceId: z.string().regex(new RegExp("^[a-z]([a-zA-Z0-9]{2,31})$"))
    .describe("The id of an interface the extension declares."),
  Http: z.object({
    Authentication: AuthenticationSchema.describe(
      "How clients authenticate to the interface. When omitted, the interface uses the profile default.",
    ).optional(),
    BasePath: z.string().min(2).max(256).regex(
      new RegExp("^[a-zA-Z0-9~-][a-zA-Z0-9._~-]*$"),
    ).describe(
      "The base path the service serves the interface under, one path segment without a slash.",
    ).optional(),
  }).describe("Options for an HTTP interface."),
});

const InheritedExtensionKeySchema = z.object({
  AccessKeyId: z.string().regex(new RegExp("^CXEK[A-Z0-9]{16}$")).describe(
    "The service-generated access key id.",
  ).optional(),
});

const InheritedAuthenticationSchema = z.object({
  None: z.boolean().describe(
    "Whether clients may interact with the extension interface without authenticating.",
  ).optional(),
  RuntimeCredentials: z.record(z.string(), z.unknown()).describe(
    "Clients sign their requests with SigV4 using the AWS credentials the runtime holds.",
  ).optional(),
  ExtensionKey: InheritedExtensionKeySchema.describe(
    "Clients sign their requests with SigV4 using a key the service issued for the profile. The secret key is never returned.",
  ).optional(),
});

const InheritedHttpSchema = z.object({
  Authentication: InheritedAuthenticationSchema.describe(
    "The authentication inherited for HTTP interfaces.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

const AuthenticationStateSchema = z.object({
  None: z.boolean(),
  RuntimeCredentials: z.record(z.string(), z.unknown()),
  ExtensionKey: z.object({
    AccessKeyId: z.string(),
    SecretKey: z.object({
      Literal: z.string(),
      Reference: z.string(),
    }).partial(),
  }).partial(),
}).partial();

const InterfaceStateSchema = z.object({
  InterfaceId: z.string(),
  Http: z.object({
    Authentication: AuthenticationStateSchema,
    BasePath: z.string(),
  }).partial(),
}).partial();

const InheritedExtensionKeyStateSchema = z.object({
  AccessKeyId: z.string(),
}).partial();

const InheritedAuthenticationStateSchema = z.object({
  None: z.boolean(),
  RuntimeCredentials: z.record(z.string(), z.unknown()),
  ExtensionKey: InheritedExtensionKeyStateSchema,
}).partial();

const InheritedHttpStateSchema = z.object({
  Authentication: InheritedAuthenticationStateSchema,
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
  Name: z.string().min(2).max(32).regex(
    new RegExp("^[a-z][a-z0-9]+([_-][a-z0-9]+)*$"),
  ).describe(
    "The name of the entry, unique within its profile. Defaults to the name of the extension.",
  ).optional(),
  Description: z.string().min(1).max(256).regex(
    new RegExp("^[^ \\p{Cc}][^\\p{Cc}]*$", "u"),
  ).describe("A description of the entry.").optional(),
  ProfileId: z.string().regex(new RegExp("^[a-z0-9]{10,63}$")).describe(
    "The identifier of the profile this entry belongs to.",
  ).optional(),
  ExtensionId: z.string().min(6).max(49).regex(
    new RegExp("^[a-z0-9]{3,16}:[a-z][a-z0-9]+([_-][a-z0-9]+)*$"),
  ).describe(
    "The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.",
  ).optional(),
  Interfaces: z.array(InterfaceSchema).describe(
    "Options for the interfaces the extension declares, one item per interface id.",
  ).optional(),
  ExecutionRole: z.string().min(20).max(1011).regex(
    new RegExp(
      "^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role/[a-zA-Z0-9/_+=,.@-]+$",
    ),
  ).describe(
    "The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.",
  ).optional(),
  VersionPolicy: z.object({
    UpdateStrategy: z.enum(["AUTOMATIC", "MANUAL"]).describe(
      "The update strategy to use when a new extension version is available.",
    ).optional(),
    VersionSelector: z.string().regex(
      new RegExp(
        "^(0|[1-9]\\d{0,7})(\\.[xX*](\\.[xX*])?|\\.(0|[1-9]\\d{0,7})(\\.([xX*]|0|[1-9]\\d{0,7}))?)?$",
      ),
    ).describe(
      "An optional version selector that constrains which extension versions are eligible.",
    ).optional(),
  }).describe(
    "Controls which extension version this entry tracks and how it adopts new releases.",
  ).optional(),
  Settings: z.record(z.string(), z.unknown()).describe(
    "The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.",
  ).optional(),
  Approve: z.array(
    z.string().min(3).max(128).regex(
      new RegExp(
        "^[a-z][a-zA-Z0-9]{2,31}(\\.([a-z][a-zA-Z0-9]{2,31}|0|[1-9][0-9]?))*$",
      ),
    ),
  ).describe(
    "The capability paths to approve. Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.",
  ).optional(),
  Inherited: z.object({
    ExecutionRole: z.string().min(20).max(1011).regex(
      new RegExp(
        "^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role/[a-zA-Z0-9/_+=,.@-]+$",
      ),
    ).describe("The execution role inherited from the profile.").optional(),
    InterfaceDefaults: z.object({
      Http: InheritedHttpSchema.describe("The defaults for HTTP interfaces.")
        .optional(),
    }).describe("The interface defaults inherited from the profile.")
      .optional(),
  }).describe("The defaults the entry inherits from its profile.").optional(),
  Tags: z.array(TagSchema).describe("Tags to assign to the profile entry.")
    .optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Id: z.string().optional(),
  Name: z.string().optional(),
  Description: z.string().optional(),
  ProfileId: z.string().optional(),
  ProfileName: z.string().optional(),
  ExtensionId: z.string().optional(),
  ExtensionDisplayName: z.string().optional(),
  Interfaces: z.array(InterfaceStateSchema).optional(),
  ExecutionRole: z.string().optional(),
  VersionPolicy: z.object({
    UpdateStrategy: z.string(),
    VersionSelector: z.string(),
  }).partial().optional(),
  ResolvedVersion: z.string().optional(),
  LatestVersion: z.string().optional(),
  Settings: z.record(z.string(), z.unknown()).optional(),
  EffectiveSettings: z.record(z.string(), z.unknown()).optional(),
  Approve: z.array(z.string()).optional(),
  Approved: z.record(z.string(), z.unknown()).optional(),
  Inherited: z.object({
    ExecutionRole: z.string(),
    InterfaceDefaults: z.object({
      Http: InheritedHttpStateSchema,
    }).partial(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(2).max(32).regex(
    new RegExp("^[a-z][a-z0-9]+([_-][a-z0-9]+)*$"),
  ).describe(
    "The name of the entry, unique within its profile. Defaults to the name of the extension.",
  ).optional(),
  Description: z.string().min(1).max(256).regex(
    new RegExp("^[^ \\p{Cc}][^\\p{Cc}]*$", "u"),
  ).describe("A description of the entry.").optional(),
  ProfileId: z.string().regex(new RegExp("^[a-z0-9]{10,63}$")).describe(
    "The identifier of the profile this entry belongs to.",
  ).optional(),
  ExtensionId: z.string().min(6).max(49).regex(
    new RegExp("^[a-z0-9]{3,16}:[a-z][a-z0-9]+([_-][a-z0-9]+)*$"),
  ).describe(
    "The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.",
  ).optional(),
  Interfaces: z.array(InterfaceSchema).describe(
    "Options for the interfaces the extension declares, one item per interface id.",
  ).optional(),
  ExecutionRole: z.string().min(20).max(1011).regex(
    new RegExp(
      "^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role/[a-zA-Z0-9/_+=,.@-]+$",
    ),
  ).describe(
    "The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.",
  ).optional(),
  VersionPolicy: z.object({
    UpdateStrategy: z.enum(["AUTOMATIC", "MANUAL"]).describe(
      "The update strategy to use when a new extension version is available.",
    ).optional(),
    VersionSelector: z.string().regex(
      new RegExp(
        "^(0|[1-9]\\d{0,7})(\\.[xX*](\\.[xX*])?|\\.(0|[1-9]\\d{0,7})(\\.([xX*]|0|[1-9]\\d{0,7}))?)?$",
      ),
    ).describe(
      "An optional version selector that constrains which extension versions are eligible.",
    ).optional(),
  }).describe(
    "Controls which extension version this entry tracks and how it adopts new releases.",
  ).optional(),
  Settings: z.record(z.string(), z.unknown()).describe(
    "The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.",
  ).optional(),
  Approve: z.array(
    z.string().min(3).max(128).regex(
      new RegExp(
        "^[a-z][a-zA-Z0-9]{2,31}(\\.([a-z][a-zA-Z0-9]{2,31}|0|[1-9][0-9]?))*$",
      ),
    ),
  ).describe(
    "The capability paths to approve. Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.",
  ).optional(),
  Inherited: z.object({
    ExecutionRole: z.string().min(20).max(1011).regex(
      new RegExp(
        "^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role/[a-zA-Z0-9/_+=,.@-]+$",
      ),
    ).describe("The execution role inherited from the profile.").optional(),
    InterfaceDefaults: z.object({
      Http: InheritedHttpSchema.describe("The defaults for HTTP interfaces.")
        .optional(),
    }).describe("The interface defaults inherited from the profile.")
      .optional(),
  }).describe("The defaults the entry inherits from its profile.").optional(),
  Tags: z.array(TagSchema).describe("Tags to assign to the profile entry.")
    .optional(),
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

/** Swamp extension model for CloudExtensions ProfileEntry. Registered at `@swamp/aws/cloudextensions/profile-entry`. */
export const model = {
  type: "@swamp/aws/cloudextensions/profile-entry",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.05.1",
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
      description: "CloudExtensions ProfileEntry resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a CloudExtensions ProfileEntry",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ExtensionId", "ProfileId"].filter((k) =>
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
          "AWS::CloudExtensions::ProfileEntry",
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
      description: "Get a CloudExtensions ProfileEntry",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudExtensions ProfileEntry",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::CloudExtensions::ProfileEntry",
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
      description: "Update a CloudExtensions ProfileEntry",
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
          "AWS::CloudExtensions::ProfileEntry",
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
          "AWS::CloudExtensions::ProfileEntry",
          identifier,
          currentState,
          desiredState,
          ["ProfileId", "ExtensionId"],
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
      description: "Delete a CloudExtensions ProfileEntry",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudExtensions ProfileEntry",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::CloudExtensions::ProfileEntry",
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
          { "primary": ["Arn"], "additional": [["ProfileId", "Id"]] },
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
      description: "Sync CloudExtensions ProfileEntry state from AWS",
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
            "AWS::CloudExtensions::ProfileEntry",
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
      description: "List CloudExtensions ProfileEntry resources",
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
          "AWS::CloudExtensions::ProfileEntry",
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
