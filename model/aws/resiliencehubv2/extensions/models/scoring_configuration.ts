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

// Auto-generated extension model for @swamp/aws/resiliencehubv2/scoring-configuration
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ResilienceHubV2 ScoringConfiguration (AWS::ResilienceHubV2::ScoringConfiguration).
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

const FailureModeFindingSeveritySchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether the signal counts in the score.",
  ).optional(),
  Weight: z.number().int().min(0).max(100).describe(
    "The weight of the signal. The weights of the enabled signals must add up to 100.",
  ).optional(),
});

const FailureModeFindingResolutionRateSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether the signal counts in the score.",
  ).optional(),
  Weight: z.number().int().min(0).max(100).describe(
    "The weight of the signal. The weights of the enabled signals must add up to 100.",
  ).optional(),
  ResolutionTargetDays: z.number().int().min(1).max(90).describe(
    "The number of days within which a finding should be resolved.",
  ).optional(),
});

const PolicyAchievabilitySchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether the signal counts in the score.",
  ).optional(),
  Weight: z.number().int().min(0).max(100).describe(
    "The weight of the signal. The weights of the enabled signals must add up to 100.",
  ).optional(),
});

const FailureModeAssessmentRecencySchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether the signal counts in the score.",
  ).optional(),
  Weight: z.number().int().min(0).max(100).describe(
    "The weight of the signal. The weights of the enabled signals must add up to 100.",
  ).optional(),
  StalenessThresholdDays: z.number().int().min(1).max(90).describe(
    "The number of days after which an assessment counts as stale.",
  ).optional(),
});

const FailureModeAssessmentSchema = z.object({
  FailureModeFindingSeverity: FailureModeFindingSeveritySchema.describe(
    "How severe the open failure mode findings are.",
  ).optional(),
  FailureModeFindingResolutionRate: FailureModeFindingResolutionRateSchema
    .describe("How many findings are resolved within the target time.")
    .optional(),
  PolicyAchievability: PolicyAchievabilitySchema.describe(
    "How achievable the policy is.",
  ).optional(),
  FailureModeAssessmentRecency: FailureModeAssessmentRecencySchema.describe(
    "How recent the latest failure mode assessment is.",
  ).optional(),
});

const TestRunSuccessRateSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether the signal counts in the score.",
  ).optional(),
  Weight: z.number().int().min(0).max(100).describe(
    "The weight of the signal. The weights of the enabled signals must add up to 100.",
  ).optional(),
});

const ResilienceTestingSchema = z.object({
  TestRunSuccessRate: TestRunSuccessRateSchema.describe(
    "The success rate of test runs.",
  ).optional(),
});

const FailureModeFindingSeverityStateSchema = z.object({
  Status: z.string(),
  Weight: z.number(),
}).partial();

const FailureModeFindingResolutionRateStateSchema = z.object({
  Status: z.string(),
  Weight: z.number(),
  ResolutionTargetDays: z.number(),
}).partial();

const PolicyAchievabilityStateSchema = z.object({
  Status: z.string(),
  Weight: z.number(),
}).partial();

const FailureModeAssessmentRecencyStateSchema = z.object({
  Status: z.string(),
  Weight: z.number(),
  StalenessThresholdDays: z.number(),
}).partial();

const FailureModeAssessmentStateSchema = z.object({
  FailureModeFindingSeverity: FailureModeFindingSeverityStateSchema,
  FailureModeFindingResolutionRate: FailureModeFindingResolutionRateStateSchema,
  PolicyAchievability: PolicyAchievabilityStateSchema,
  FailureModeAssessmentRecency: FailureModeAssessmentRecencyStateSchema,
}).partial();

const TestRunSuccessRateStateSchema = z.object({
  Status: z.string(),
  Weight: z.number(),
}).partial();

const ResilienceTestingStateSchema = z.object({
  TestRunSuccessRate: TestRunSuccessRateStateSchema,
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
  Scope: z.enum(["ACCOUNT", "ORG_STANDARD"]).describe(
    "ACCOUNT applies to this account. ORG_STANDARD applies to every account of the Organization and can be set only by the management account or the delegated administrator. If you don't specify a scope, ACCOUNT is used.",
  ).optional(),
  Signals: z.object({
    FailureModeAssessment: FailureModeAssessmentSchema.describe(
      "The signals from failure mode assessments.",
    ).optional(),
    ResilienceTesting: ResilienceTestingSchema.describe(
      "The signals from resilience tests.",
    ).optional(),
  }).describe("The signals that make up the score.").optional(),
  ScoreThresholds: z.object({
    Good: z.number().int().min(0).max(100).describe(
      "The minimum score of the GOOD band.",
    ).optional(),
    Fair: z.number().int().min(0).max(100).describe(
      "The minimum score of the FAIR band.",
    ).optional(),
  }).describe("The minimum scores of the GOOD and FAIR bands.").optional(),
});

const StateSchema = z.object({
  AccountId: z.string(),
  Status: z.string().optional(),
  Scope: z.string().optional(),
  Signals: z.object({
    FailureModeAssessment: FailureModeAssessmentStateSchema,
    ResilienceTesting: ResilienceTestingStateSchema,
  }).partial().optional(),
  ScoreThresholds: z.object({
    Good: z.number(),
    Fair: z.number(),
  }).partial().optional(),
  Source: z.string().optional(),
  UpdatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Scope: z.enum(["ACCOUNT", "ORG_STANDARD"]).describe(
    "ACCOUNT applies to this account. ORG_STANDARD applies to every account of the Organization and can be set only by the management account or the delegated administrator. If you don't specify a scope, ACCOUNT is used.",
  ).optional(),
  Signals: z.object({
    FailureModeAssessment: FailureModeAssessmentSchema.describe(
      "The signals from failure mode assessments.",
    ).optional(),
    ResilienceTesting: ResilienceTestingSchema.describe(
      "The signals from resilience tests.",
    ).optional(),
  }).describe("The signals that make up the score.").optional(),
  ScoreThresholds: z.object({
    Good: z.number().int().min(0).max(100).describe(
      "The minimum score of the GOOD band.",
    ).optional(),
    Fair: z.number().int().min(0).max(100).describe(
      "The minimum score of the FAIR band.",
    ).optional(),
  }).describe("The minimum scores of the GOOD and FAIR bands.").optional(),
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

/** Swamp extension model for ResilienceHubV2 ScoringConfiguration. Registered at `@swamp/aws/resiliencehubv2/scoring-configuration`. */
export const model = {
  type: "@swamp/aws/resiliencehubv2/scoring-configuration",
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
      description: "ResilienceHubV2 ScoringConfiguration resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ResilienceHubV2 ScoringConfiguration",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ScoreThresholds", "Signals"].filter((k) =>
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
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
      description: "Get a ResilienceHubV2 ScoringConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ResilienceHubV2 ScoringConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
      description: "Update a ResilienceHubV2 ScoringConfiguration",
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
        const identifier = existing.AccountId?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
      description: "Delete a ResilienceHubV2 ScoringConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ResilienceHubV2 ScoringConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
          { "primary": ["AccountId"] },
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
      description: "Sync ResilienceHubV2 ScoringConfiguration state from AWS",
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
        const identifier = existing.AccountId?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ResilienceHubV2::ScoringConfiguration",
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
      description: "List ResilienceHubV2 ScoringConfiguration resources",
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
          "AWS::ResilienceHubV2::ScoringConfiguration",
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
            (item.properties?.AccountId?.toString() ?? item.identifier).replace(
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
