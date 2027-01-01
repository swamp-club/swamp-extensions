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

// Auto-generated extension model for @swamp/aws/assurance/environment
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Assurance Environment (AWS::Assurance::Environment).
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
  Key: z.string().min(1).max(128).describe("The tag key."),
  Value: z.string().min(0).max(256).describe("The tag value."),
});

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
  EnvironmentName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9._-]+$"),
  ).describe(
    "The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.",
  ).optional(),
  Description: z.string().max(512).describe(
    "Human-readable description of the environment.",
  ).optional(),
  DomainPrefix: z.string().min(3).max(64).regex(
    new RegExp("^[a-z][a-z0-9-]{1,62}[a-z0-9]$"),
  ).describe(
    "Domain prefix for the environment portal URL. Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.",
  ).optional(),
  OperatorRole: z.string().min(1).max(256).regex(
    new RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role/.+$"),
  ).describe("ARN of the IAM operator role used by AWS Assurance.").optional(),
  IdentityStore: z.object({
    InstanceArn: z.string().min(20).max(2048).regex(
      new RegExp("^arn:aws[a-zA-Z-]*:sso:::instance/.*$"),
    ).describe("ARN of the customer's IAM Identity Center instance."),
    IdentityCenterRole: z.string().min(1).max(256).regex(
      new RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role/.+$"),
    ).describe(
      "IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.",
    ),
  }).describe(
    "Identity store configuration for the environment. AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.",
  ).optional(),
  KmsKeyArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key/[a-zA-Z0-9-]+$",
    ),
  ).describe("ARN of a customer-managed KMS key for evidence encryption.")
    .optional(),
  Regions: z.array(z.string().min(1).max(64)).describe(
    "List of AWS regions in scope for evaluation.",
  ).optional(),
  EnvironmentScope: z.enum(["ORGANIZATION", "SINGLE_ACCOUNT"]).describe(
    "The set of AWS accounts the environment evaluates. ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.",
  ).optional(),
  OrganizationalUnitIds: z.array(
    z.string().min(16).max(68).regex(
      new RegExp("^ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$"),
    ),
  ).describe(
    "Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags associated with the environment.")
    .optional(),
});

const StateSchema = z.object({
  EnvironmentArn: z.string(),
  EnvironmentId: z.string().optional(),
  EnvironmentName: z.string().optional(),
  Description: z.string().optional(),
  DomainPrefix: z.string().optional(),
  ServiceRole: z.string().optional(),
  OperatorRole: z.string().optional(),
  IdentityStore: z.object({
    InstanceArn: z.string(),
    IdentityCenterRole: z.string(),
    ApplicationArn: z.string(),
    Region: z.string(),
  }).partial().optional(),
  KmsKeyArn: z.string().optional(),
  Regions: z.array(z.string()).optional(),
  EnvironmentScope: z.string().optional(),
  OrganizationalUnitIds: z.array(z.string()).optional(),
  Status: z.string().optional(),
  CreatedAt: z.string().optional(),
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
  EnvironmentName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9._-]+$"),
  ).describe(
    "The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.",
  ).optional(),
  Description: z.string().max(512).describe(
    "Human-readable description of the environment.",
  ).optional(),
  DomainPrefix: z.string().min(3).max(64).regex(
    new RegExp("^[a-z][a-z0-9-]{1,62}[a-z0-9]$"),
  ).describe(
    "Domain prefix for the environment portal URL. Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.",
  ).optional(),
  OperatorRole: z.string().min(1).max(256).regex(
    new RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role/.+$"),
  ).describe("ARN of the IAM operator role used by AWS Assurance.").optional(),
  IdentityStore: z.object({
    InstanceArn: z.string().min(20).max(2048).regex(
      new RegExp("^arn:aws[a-zA-Z-]*:sso:::instance/.*$"),
    ).describe("ARN of the customer's IAM Identity Center instance.")
      .optional(),
    IdentityCenterRole: z.string().min(1).max(256).regex(
      new RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role/.+$"),
    ).describe(
      "IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.",
    ).optional(),
  }).describe(
    "Identity store configuration for the environment. AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.",
  ).optional(),
  KmsKeyArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key/[a-zA-Z0-9-]+$",
    ),
  ).describe("ARN of a customer-managed KMS key for evidence encryption.")
    .optional(),
  Regions: z.array(z.string().min(1).max(64)).describe(
    "List of AWS regions in scope for evaluation.",
  ).optional(),
  EnvironmentScope: z.enum(["ORGANIZATION", "SINGLE_ACCOUNT"]).describe(
    "The set of AWS accounts the environment evaluates. ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.",
  ).optional(),
  OrganizationalUnitIds: z.array(
    z.string().min(16).max(68).regex(
      new RegExp("^ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$"),
    ),
  ).describe(
    "Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags associated with the environment.")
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

/** Swamp extension model for Assurance Environment. Registered at `@swamp/aws/assurance/environment`. */
export const model = {
  type: "@swamp/aws/assurance/environment",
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
      description: "Assurance Environment resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Assurance Environment",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["EnvironmentName"].filter((k) => g[k] === undefined);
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
          "AWS::Assurance::Environment",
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
      description: "Get a Assurance Environment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Assurance Environment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Assurance::Environment",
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
      description: "Update a Assurance Environment",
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
        const identifier = existing.EnvironmentArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Assurance::Environment",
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
          "AWS::Assurance::Environment",
          identifier,
          currentState,
          desiredState,
          ["EnvironmentName", "DomainPrefix"],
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
      description: "Delete a Assurance Environment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Assurance Environment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Assurance::Environment",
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
          { "primary": ["EnvironmentArn"], "additional": [["EnvironmentId"]] },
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
      description: "Sync Assurance Environment state from AWS",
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
        const identifier = existing.EnvironmentArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Assurance::Environment",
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
      description: "List Assurance Environment resources",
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
          "AWS::Assurance::Environment",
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
            (item.properties?.EnvironmentArn?.toString() ?? item.identifier)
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
