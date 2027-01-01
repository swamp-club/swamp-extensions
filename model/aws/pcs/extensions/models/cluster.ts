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

// Auto-generated extension model for @swamp/aws/pcs/cluster
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for PCS Cluster (AWS::PCS::Cluster).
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

const AccountingSchema = z.object({
  DefaultPurgeTimeInDays: z.number().int().min(-1).max(10000).describe(
    "The default value for all purge settings for `slurmdbd.conf`. For more information, see the [slurmdbd.conf documentation at SchedMD](https://slurm.schedmd.com/slurmdbd.conf.html). The default value is `-1`. A value of `-1` means there is no purge time and records persist as long as the cluster exists.",
  ).optional(),
  Mode: z.enum(["STANDARD", "NONE"]).describe(
    "The default value is `NONE`. A value of `STANDARD` means that Slurm accounting is enabled.",
  ),
});

const SlurmRestSchema = z.object({
  Mode: z.enum(["STANDARD", "NONE"]).describe(
    "The default value is `NONE`. A value of `STANDARD` means that Slurm Rest is enabled.",
  ),
});

const AuthKeySchema = z.object({
  SecretArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the the shared Slurm key.",
  ),
  SecretVersion: z.string().describe("The version of the shared Slurm key."),
});

const JwtKeySchema = z.object({
  SecretArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the JWT key secret.",
  ),
  SecretVersion: z.string().describe("The version of the JWT key secret."),
});

const JwtAuthSchema = z.object({
  JwtKey: JwtKeySchema.describe("JWT key configuration.").optional(),
});

const SlurmCustomSettingSchema = z.object({
  ParameterName: z.string().describe(
    "AWS PCS supports configuration of the following Slurm parameters for clusters: Prolog, Epilog, and SelectTypeParameters.",
  ),
  ParameterValue: z.string().describe(
    "The value for the configured Slurm setting.",
  ),
});

const CgroupCustomSettingSchema = z.object({
  ParameterName: z.string().describe("The cgroup.conf parameter name."),
  ParameterValue: z.string().describe(
    "The value for the cgroup.conf parameter.",
  ),
});

const SlurmdbdCustomSettingSchema = z.object({
  ParameterName: z.string().describe("The slurmdbd.conf parameter name."),
  ParameterValue: z.string().describe(
    "The value for the slurmdbd.conf parameter.",
  ),
});

const JobSubmitScriptSourceSchema = z.object({
  ScriptLocation: z.string().min(1).max(1024).regex(
    new RegExp("^s3://[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]/.+$"),
  ).describe(
    "The Amazon S3 URI of the plugin script, in the form `s3://bucket/key`. The identity that calls AWS PCS must be able to read this object.",
  ),
  S3VersionId: z.string().max(1024).describe(
    "The version ID of the Amazon S3 object that contains the plugin script.",
  ).optional(),
  Checksum: z.string().min(64).max(64).regex(new RegExp("^[a-fA-F0-9]{64}$"))
    .describe(
      "The SHA-256 checksum of the plugin script, as a 64-character hexadecimal string.",
    ).optional(),
});

const JobSubmitPluginSchema = z.object({
  Name: z.string().min(1).max(64).regex(
    new RegExp("^[A-Za-z0-9][A-Za-z0-9_-]*$"),
  ).describe(
    "The name of the plugin. The name must be unique within the cluster, and is also the script's filename on the controller.",
  ),
  Type: z.enum(["STARLARK"]).describe(
    "The runtime that runs the plugin script. The only supported value is `STARLARK`.",
  ),
  ScriptSource: JobSubmitScriptSourceSchema.describe(
    "The source location and integrity information for the plugin script.",
  ),
});

const EndpointStateSchema = z.object({
  Port: z.string(),
  PrivateIpAddress: z.string(),
  Ipv6Address: z.string(),
  Type: z.string(),
  PublicIpAddress: z.string(),
}).partial();

const ErrorInfoStateSchema = z.object({
  Code: z.string(),
  Message: z.string(),
}).partial();

const AccountingStateSchema = z.object({
  DefaultPurgeTimeInDays: z.number(),
  Mode: z.string(),
}).partial();

const SlurmRestStateSchema = z.object({
  Mode: z.string(),
}).partial();

const AuthKeyStateSchema = z.object({
  SecretArn: z.string(),
  SecretVersion: z.string(),
}).partial();

const JwtKeyStateSchema = z.object({
  SecretArn: z.string(),
  SecretVersion: z.string(),
}).partial();

const JwtAuthStateSchema = z.object({
  JwtKey: JwtKeyStateSchema,
}).partial();

const SlurmCustomSettingStateSchema = z.object({
  ParameterName: z.string(),
  ParameterValue: z.string(),
}).partial();

const CgroupCustomSettingStateSchema = z.object({
  ParameterName: z.string(),
  ParameterValue: z.string(),
}).partial();

const SlurmdbdCustomSettingStateSchema = z.object({
  ParameterName: z.string(),
  ParameterValue: z.string(),
}).partial();

const JobSubmitScriptSourceStateSchema = z.object({
  ScriptLocation: z.string(),
  S3VersionId: z.string(),
  Checksum: z.string(),
}).partial();

const JobSubmitPluginStateSchema = z.object({
  Name: z.string(),
  Type: z.string(),
  ScriptSource: JobSubmitScriptSourceStateSchema,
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
  Name: z.string().describe("The name that identifies the cluster.").optional(),
  Networking: z.object({
    SecurityGroupIds: z.array(z.string()).describe(
      "The list of security group IDs associated with the Elastic Network Interface (ENI) created in subnets.",
    ).optional(),
    SubnetIds: z.array(z.string()).describe(
      "The list of subnet IDs where AWS PCS creates an Elastic Network Interface (ENI) to enable communication between managed controllers and AWS PCS resources. The subnet must have an available IP address, cannot reside in AWS Outposts, AWS Wavelength, or an AWS Local Zone. AWS PCS currently supports only 1 subnet in this list.",
    ).optional(),
    NetworkType: z.enum(["IPV4", "IPV6"]).describe(
      "The IP of the cluster (IPV4 or IPV6)",
    ).optional(),
  }).describe("The networking configuration for the cluster's control plane.")
    .optional(),
  Scheduler: z.object({
    Type: z.enum(["SLURM"]).describe(
      "The software AWS PCS uses to manage cluster scaling and job scheduling.",
    ),
    Version: z.string().describe(
      "The version of the specified scheduling software that AWS PCS uses to manage cluster scaling and job scheduling.",
    ),
  }).describe(
    "The cluster management and job scheduling software associated with the cluster.",
  ).optional(),
  Size: z.enum(["SMALL", "MEDIUM", "LARGE"]).describe(
    "The size of the cluster.",
  ).optional(),
  SlurmConfiguration: z.object({
    Accounting: AccountingSchema.describe(
      "The accounting configuration includes configurable settings for Slurm accounting.",
    ).optional(),
    SlurmRest: SlurmRestSchema.describe(
      "The SlurmRest configuration includes configurable settings for Slurm Rest.",
    ).optional(),
    AuthKey: AuthKeySchema.describe(
      "The shared Slurm key for authentication, also known as the cluster secret.",
    ).optional(),
    JwtAuth: JwtAuthSchema.describe(
      "JWT authentication configuration for Slurm.",
    ).optional(),
    ScaleDownIdleTimeInSeconds: z.number().int().min(1).describe(
      "The time before an idle node is scaled down.",
    ).optional(),
    SlurmCustomSettings: z.array(SlurmCustomSettingSchema).describe(
      "Additional Slurm-specific configuration that directly maps to Slurm settings.",
    ).optional(),
    CgroupCustomSettings: z.array(CgroupCustomSettingSchema).describe(
      "Additional cgroup-specific configuration that directly maps to cgroup.conf settings.",
    ).optional(),
    SlurmdbdCustomSettings: z.array(SlurmdbdCustomSettingSchema).describe(
      "Additional slurmdbd-specific configuration that directly maps to slurmdbd.conf settings.",
    ).optional(),
    JobSubmitPlugins: z.array(JobSubmitPluginSchema).describe(
      "Job submit plugins that run at job-submission time.",
    ).optional(),
  }).describe("Additional options related to the Slurm scheduler.").optional(),
  Tags: z.record(z.string(), z.string()).describe(
    "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Endpoints: z.array(EndpointStateSchema).optional(),
  ErrorInfo: z.array(ErrorInfoStateSchema).optional(),
  Id: z.string().optional(),
  Name: z.string().optional(),
  Networking: z.object({
    SecurityGroupIds: z.array(z.string()),
    SubnetIds: z.array(z.string()),
    NetworkType: z.string(),
  }).partial().optional(),
  Scheduler: z.object({
    Type: z.string(),
    Version: z.string(),
  }).partial().optional(),
  Size: z.string().optional(),
  SlurmConfiguration: z.object({
    Accounting: AccountingStateSchema,
    SlurmRest: SlurmRestStateSchema,
    AuthKey: AuthKeyStateSchema,
    JwtAuth: JwtAuthStateSchema,
    ScaleDownIdleTimeInSeconds: z.number(),
    SlurmCustomSettings: z.array(SlurmCustomSettingStateSchema),
    CgroupCustomSettings: z.array(CgroupCustomSettingStateSchema),
    SlurmdbdCustomSettings: z.array(SlurmdbdCustomSettingStateSchema),
    JobSubmitPlugins: z.array(JobSubmitPluginStateSchema),
  }).partial().optional(),
  Status: z.string().optional(),
  Tags: z.record(z.string(), z.unknown()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().describe("The name that identifies the cluster.").optional(),
  Networking: z.object({
    SecurityGroupIds: z.array(z.string()).describe(
      "The list of security group IDs associated with the Elastic Network Interface (ENI) created in subnets.",
    ).optional(),
    SubnetIds: z.array(z.string()).describe(
      "The list of subnet IDs where AWS PCS creates an Elastic Network Interface (ENI) to enable communication between managed controllers and AWS PCS resources. The subnet must have an available IP address, cannot reside in AWS Outposts, AWS Wavelength, or an AWS Local Zone. AWS PCS currently supports only 1 subnet in this list.",
    ).optional(),
    NetworkType: z.enum(["IPV4", "IPV6"]).describe(
      "The IP of the cluster (IPV4 or IPV6)",
    ).optional(),
  }).describe("The networking configuration for the cluster's control plane.")
    .optional(),
  Scheduler: z.object({
    Type: z.enum(["SLURM"]).describe(
      "The software AWS PCS uses to manage cluster scaling and job scheduling.",
    ).optional(),
    Version: z.string().describe(
      "The version of the specified scheduling software that AWS PCS uses to manage cluster scaling and job scheduling.",
    ).optional(),
  }).describe(
    "The cluster management and job scheduling software associated with the cluster.",
  ).optional(),
  Size: z.enum(["SMALL", "MEDIUM", "LARGE"]).describe(
    "The size of the cluster.",
  ).optional(),
  SlurmConfiguration: z.object({
    Accounting: AccountingSchema.describe(
      "The accounting configuration includes configurable settings for Slurm accounting.",
    ).optional(),
    SlurmRest: SlurmRestSchema.describe(
      "The SlurmRest configuration includes configurable settings for Slurm Rest.",
    ).optional(),
    AuthKey: AuthKeySchema.describe(
      "The shared Slurm key for authentication, also known as the cluster secret.",
    ).optional(),
    JwtAuth: JwtAuthSchema.describe(
      "JWT authentication configuration for Slurm.",
    ).optional(),
    ScaleDownIdleTimeInSeconds: z.number().int().min(1).describe(
      "The time before an idle node is scaled down.",
    ).optional(),
    SlurmCustomSettings: z.array(SlurmCustomSettingSchema).describe(
      "Additional Slurm-specific configuration that directly maps to Slurm settings.",
    ).optional(),
    CgroupCustomSettings: z.array(CgroupCustomSettingSchema).describe(
      "Additional cgroup-specific configuration that directly maps to cgroup.conf settings.",
    ).optional(),
    SlurmdbdCustomSettings: z.array(SlurmdbdCustomSettingSchema).describe(
      "Additional slurmdbd-specific configuration that directly maps to slurmdbd.conf settings.",
    ).optional(),
    JobSubmitPlugins: z.array(JobSubmitPluginSchema).describe(
      "Job submit plugins that run at job-submission time.",
    ).optional(),
  }).describe("Additional options related to the Slurm scheduler.").optional(),
  Tags: z.record(z.string(), z.string()).describe(
    "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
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

/** Swamp extension model for PCS Cluster. Registered at `@swamp/aws/pcs/cluster`. */
export const model = {
  type: "@swamp/aws/pcs/cluster",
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
      toVersion: "2026.06.23.1",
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
      toVersion: "2026.10.25.1",
      description: "Added: Tags",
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
      toVersion: "2026.11.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.10.1",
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
      description: "PCS Cluster resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a PCS Cluster",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Networking", "Scheduler", "Size"].filter((k) =>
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
          "AWS::PCS::Cluster",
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
      description: "Get a PCS Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the PCS Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::PCS::Cluster",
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
      description: "Update a PCS Cluster",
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
          "AWS::PCS::Cluster",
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
          "AWS::PCS::Cluster",
          identifier,
          currentState,
          desiredState,
          ["Name", "Networking", "Size"],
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
      description: "Delete a PCS Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the PCS Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::PCS::Cluster",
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
      description: "Sync PCS Cluster state from AWS",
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
            "AWS::PCS::Cluster",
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
      description: "List PCS Cluster resources",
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
        const { items, nextToken } = await listResources("AWS::PCS::Cluster", {
          resourceModel: args.resourceModel,
          maxPages: args.maxPages,
          credentials,
        });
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
