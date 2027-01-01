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

// Auto-generated extension model for @swamp/aws/resiliencehubv2/test-template
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ResilienceHubV2 TestTemplate (AWS::ResilienceHubV2::TestTemplate).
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

const ActionSchema = z.object({
  ActionName: z.string().min(1).max(255).regex(new RegExp("^\\S{1,255}$"))
    .describe("A name for the action, unique within the template."),
  ActionId: z.string().min(1).max(255).regex(new RegExp("^\\S{1,255}$"))
    .describe("The AWS FIS action ID, for example aws:ec2:stop-instances."),
  Parameters: z.record(z.string(), z.string().min(1).max(1024)).describe(
    "The AWS FIS action parameters.",
  ).optional(),
  StartAfter: z.array(
    z.string().min(1).max(255).regex(new RegExp("^\\S{1,255}$")),
  ).describe(
    "The names of the actions that must finish before this action starts.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The tag key."),
  Value: z.string().min(0).max(256).describe("The tag value."),
});

const ActionStateSchema = z.object({
  ActionName: z.string(),
  ActionId: z.string(),
  Parameters: z.record(z.string(), z.unknown()),
  StartAfter: z.array(z.string()),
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
  Name: z.string().min(2).max(60).regex(
    new RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$"),
  ).describe("The name of the test template. It must be unique in the account.")
    .optional(),
  Description: z.string().max(500).describe(
    "The description of the test template.",
  ).optional(),
  VersionDescription: z.string().max(500).describe(
    "A note on the template's latest version. When the template is created it can only be Initial version, the note of version 1. Setting or changing it in a stack update creates a new version.",
  ).optional(),
  TestBoundary: z.enum(["AVAILABILITY_ZONE", "REGION", "MULTI_REGION"])
    .describe("The boundary of the tests created from the template.")
    .optional(),
  EvaluationCriteria: z.enum(["RTO", "SUSTAINED_HEALTH"]).describe(
    "How a test run created from the template is evaluated.",
  ).optional(),
  Actions: z.array(ActionSchema).describe(
    "The fault injection actions the template runs.",
  ).optional(),
  SharingEnabled: z.boolean().describe(
    "Whether the template is shared with the accounts of the organization. Only the management account or the delegated administrator can enable sharing.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags assigned to the test template.")
    .optional(),
});

const StateSchema = z.object({
  TestTemplateArn: z.string(),
  Name: z.string().optional(),
  Description: z.string().optional(),
  VersionDescription: z.string().optional(),
  TestBoundary: z.string().optional(),
  EvaluationCriteria: z.string().optional(),
  Actions: z.array(ActionStateSchema).optional(),
  SharingEnabled: z.boolean().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Version: z.string().optional(),
  CreatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(2).max(60).regex(
    new RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$"),
  ).describe("The name of the test template. It must be unique in the account.")
    .optional(),
  Description: z.string().max(500).describe(
    "The description of the test template.",
  ).optional(),
  VersionDescription: z.string().max(500).describe(
    "A note on the template's latest version. When the template is created it can only be Initial version, the note of version 1. Setting or changing it in a stack update creates a new version.",
  ).optional(),
  TestBoundary: z.enum(["AVAILABILITY_ZONE", "REGION", "MULTI_REGION"])
    .describe("The boundary of the tests created from the template.")
    .optional(),
  EvaluationCriteria: z.enum(["RTO", "SUSTAINED_HEALTH"]).describe(
    "How a test run created from the template is evaluated.",
  ).optional(),
  Actions: z.array(ActionSchema).describe(
    "The fault injection actions the template runs.",
  ).optional(),
  SharingEnabled: z.boolean().describe(
    "Whether the template is shared with the accounts of the organization. Only the management account or the delegated administrator can enable sharing.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags assigned to the test template.")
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

/** Swamp extension model for ResilienceHubV2 TestTemplate. Registered at `@swamp/aws/resiliencehubv2/test-template`. */
export const model = {
  type: "@swamp/aws/resiliencehubv2/test-template",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.29.1",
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
      description: "ResilienceHubV2 TestTemplate resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ResilienceHubV2 TestTemplate",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "Actions",
          "EvaluationCriteria",
          "Name",
          "TestBoundary",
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
          "AWS::ResilienceHubV2::TestTemplate",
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
      description: "Get a ResilienceHubV2 TestTemplate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ResilienceHubV2 TestTemplate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ResilienceHubV2::TestTemplate",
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
      description: "Update a ResilienceHubV2 TestTemplate",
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
        const identifier = existing.TestTemplateArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::ResilienceHubV2::TestTemplate",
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
          "AWS::ResilienceHubV2::TestTemplate",
          identifier,
          currentState,
          desiredState,
          ["Name", "TestBoundary"],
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
      description: "Delete a ResilienceHubV2 TestTemplate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ResilienceHubV2 TestTemplate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ResilienceHubV2::TestTemplate",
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
          { "primary": ["TestTemplateArn"] },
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
      description: "Sync ResilienceHubV2 TestTemplate state from AWS",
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
        const identifier = existing.TestTemplateArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ResilienceHubV2::TestTemplate",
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
      description: "List ResilienceHubV2 TestTemplate resources",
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
          "AWS::ResilienceHubV2::TestTemplate",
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
            (item.properties?.TestTemplateArn?.toString() ?? item.identifier)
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
