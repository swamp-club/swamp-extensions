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

// Auto-generated extension model for @swamp/aws/apiportal/product-api-page
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for APIPortal ProductApiPage (AWS::APIPortal::ProductApiPage).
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

const IdentifierPartsSchema = z.object({
  Path: z.string().min(1).max(4096).describe("The request path of the API."),
  Method: z.string().min(1).max(20).describe("The HTTP method of the API."),
  ResourceArn: z.string().min(20).max(2048).describe(
    "The ARN of the resource that serves the API.",
  ),
});

const DisplayContentOverridesSchema = z.object({
  ApiUrl: z.string().min(1).max(1024).describe(
    "The invoke URL shown on the page and used by Try-It.",
  ).optional(),
  OperationName: z.string().min(1).max(255).describe(
    "The operation name shown as the page title, from 1 to 255 characters.",
  ).optional(),
  Body: z.string().min(1).max(32768).describe(
    "Override for the documentation body.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const IdentifierPartsStateSchema = z.object({
  Path: z.string(),
  Method: z.string(),
  ResourceArn: z.string(),
}).partial();

const DisplayContentOverridesStateSchema = z.object({
  ApiUrl: z.string(),
  OperationName: z.string(),
  Body: z.string(),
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
  ProductId: z.string().min(10).max(30).regex(new RegExp("^[a-z0-9]+$"))
    .describe("The identifier of the product.").optional(),
  ManagedApiId: z.string().min(10).max(30).regex(new RegExp("^[a-z0-9]+$"))
    .describe("The identifier of the Managed API.").optional(),
  ApiId: z.object({
    IdentifierParts: IdentifierPartsSchema.describe(
      "The resource, method, and path that identify the API.",
    ),
  }).describe("The API the page documents.").optional(),
  DisplayContent: z.object({
    Overrides: DisplayContentOverridesSchema.describe(
      "Replace the generated content with your own.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Use the content generated from the Managed API.",
    ).optional(),
  }).describe("The content shown on the page.").optional(),
  TryItState: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether Try-It is enabled on the page.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the product API page.",
  ).optional(),
});

const StateSchema = z.object({
  ProductApiPageArn: z.string(),
  ProductApiPageId: z.string().optional(),
  ProductId: z.string().optional(),
  ManagedApiId: z.string().optional(),
  ApiId: z.object({
    IdentifierParts: IdentifierPartsStateSchema,
  }).partial().optional(),
  DisplayContent: z.object({
    Overrides: DisplayContentOverridesStateSchema,
    None: z.record(z.string(), z.unknown()),
    ApiUrl: z.string(),
    OperationName: z.string(),
    Body: z.string(),
  }).partial().optional(),
  TryItState: z.string().optional(),
  Status: z.string().optional(),
  StatusException: z.object({
    Exception: z.string(),
    Message: z.string(),
  }).partial().optional(),
  UpdatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ProductId: z.string().min(10).max(30).regex(new RegExp("^[a-z0-9]+$"))
    .describe("The identifier of the product.").optional(),
  ManagedApiId: z.string().min(10).max(30).regex(new RegExp("^[a-z0-9]+$"))
    .describe("The identifier of the Managed API.").optional(),
  ApiId: z.object({
    IdentifierParts: IdentifierPartsSchema.describe(
      "The resource, method, and path that identify the API.",
    ).optional(),
  }).describe("The API the page documents.").optional(),
  DisplayContent: z.object({
    Overrides: DisplayContentOverridesSchema.describe(
      "Replace the generated content with your own.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Use the content generated from the Managed API.",
    ).optional(),
  }).describe("The content shown on the page.").optional(),
  TryItState: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether Try-It is enabled on the page.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the product API page.",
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

/** Swamp extension model for APIPortal ProductApiPage. Registered at `@swamp/aws/apiportal/product-api-page`. */
export const model = {
  type: "@swamp/aws/apiportal/product-api-page",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.23.1",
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
      description: "APIPortal ProductApiPage resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a APIPortal ProductApiPage",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ProductId"].filter((k) => g[k] === undefined);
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
          "AWS::APIPortal::ProductApiPage",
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
      description: "Get a APIPortal ProductApiPage",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the APIPortal ProductApiPage",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::APIPortal::ProductApiPage",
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
      description: "Update a APIPortal ProductApiPage",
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
        const identifier = existing.ProductApiPageArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::APIPortal::ProductApiPage",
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
          "AWS::APIPortal::ProductApiPage",
          identifier,
          currentState,
          desiredState,
          ["ProductId", "ManagedApiId"],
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
      description: "Delete a APIPortal ProductApiPage",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the APIPortal ProductApiPage",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::APIPortal::ProductApiPage",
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
          {
            "primary": ["ProductApiPageArn"],
            "additional": [["ProductId", "ProductApiPageId"]],
          },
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
      description: "Sync APIPortal ProductApiPage state from AWS",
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
        const identifier = existing.ProductApiPageArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::APIPortal::ProductApiPage",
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
      description: "List APIPortal ProductApiPage resources",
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
          "AWS::APIPortal::ProductApiPage",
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
            (item.properties?.ProductApiPageArn?.toString() ?? item.identifier)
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
