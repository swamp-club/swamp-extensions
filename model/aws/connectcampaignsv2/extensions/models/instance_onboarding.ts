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

// Auto-generated extension model for @swamp/aws/connectcampaignsv2/instance-onboarding
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ConnectCampaignsV2 InstanceOnboarding (AWS::ConnectCampaignsV2::InstanceOnboarding).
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
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const GlobalArgsSchema = z.object({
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
  ConnectInstanceId: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9_\\-.]*$"),
  ).describe("Amazon Connect Instance Id"),
  EncryptionConfig: z.object({
    Enabled: z.boolean().describe(
      "Whether custom (KMS) encryption is enabled.",
    ),
    EncryptionType: z.enum(["KMS"]).describe(
      "Server-side encryption type. KMS is the only supported type.",
    ).optional(),
    KeyArn: z.string().min(0).max(500).describe(
      "The KMS key ARN used when custom encryption is enabled.",
    ).optional(),
  }).describe(
    "Encryption config for the Connect instance. Sensitive data is always encrypted; if disabled the service encrypts with its own key, if enabled a KMS key must be provided and KMS charges apply.",
  ).optional(),
});

const StateSchema = z.object({
  ConnectInstanceId: z.string(),
  EncryptionConfig: z.object({
    Enabled: z.boolean(),
    EncryptionType: z.string(),
    KeyArn: z.string(),
  }).partial().optional(),
  ServiceLinkedRoleArn: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ConnectInstanceId: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9_\\-.]*$"),
  ).describe("Amazon Connect Instance Id").optional(),
  EncryptionConfig: z.object({
    Enabled: z.boolean().describe("Whether custom (KMS) encryption is enabled.")
      .optional(),
    EncryptionType: z.enum(["KMS"]).describe(
      "Server-side encryption type. KMS is the only supported type.",
    ).optional(),
    KeyArn: z.string().min(0).max(500).describe(
      "The KMS key ARN used when custom encryption is enabled.",
    ).optional(),
  }).describe(
    "Encryption config for the Connect instance. Sensitive data is always encrypted; if disabled the service encrypts with its own key, if enabled a KMS key must be provided and KMS charges apply.",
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

/** Swamp extension model for ConnectCampaignsV2 InstanceOnboarding. Registered at `@swamp/aws/connectcampaignsv2/instance-onboarding`. */
export const model = {
  type: "@swamp/aws/connectcampaignsv2/instance-onboarding",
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
      description: "ConnectCampaignsV2 InstanceOnboarding resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ConnectCampaignsV2 InstanceOnboarding",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ConnectInstanceId", "EncryptionConfig"].filter((k) =>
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
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::ConnectCampaignsV2::InstanceOnboarding",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.ConnectInstanceId ?? g.ConnectInstanceId)?.toString() ??
            "current").replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(
              /\0/g,
              "",
            );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a ConnectCampaignsV2 InstanceOnboarding",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ConnectCampaignsV2 InstanceOnboarding",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ConnectCampaignsV2::InstanceOnboarding",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.ConnectInstanceId ?? context.globalArgs.ConnectInstanceId)
            ?.toString() ?? args.identifier).replace(/[\/\\]/g, "_").replace(
              /\.\./g,
              "_",
            ).replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a ConnectCampaignsV2 InstanceOnboarding",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ConnectCampaignsV2 InstanceOnboarding",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ConnectCampaignsV2::InstanceOnboarding",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.ConnectInstanceId?.toString() ?? args.identifier)
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["ConnectInstanceId"] },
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
      description: "Sync ConnectCampaignsV2 InstanceOnboarding state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.ConnectInstanceId?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.ConnectInstanceId?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ConnectCampaignsV2::InstanceOnboarding",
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
      description: "List ConnectCampaignsV2 InstanceOnboarding resources",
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
          "AWS::ConnectCampaignsV2::InstanceOnboarding",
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
            (item.properties?.ConnectInstanceId?.toString() ?? item.identifier)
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
