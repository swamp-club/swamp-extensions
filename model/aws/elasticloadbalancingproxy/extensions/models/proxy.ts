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

// Auto-generated extension model for @swamp/aws/elasticloadbalancingproxy/proxy
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ElasticLoadBalancingProxy Proxy (AWS::ElasticLoadBalancingProxy::Proxy).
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

const AttributeSchema = z.object({
  Key: z.string().min(1).max(1024).describe("The name of the attribute."),
  Value: z.string().max(2048).describe("The value of the attribute."),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

const AttributeStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const SubnetAndZoneStateSchema = z.object({
  SubnetId: z.string(),
  ZoneId: z.string(),
  ZoneName: z.string(),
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
  Name: z.string().min(1).max(32).regex(
    new RegExp("(^[a-zA-Z0-9]+$|^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]$)"),
  ).describe(
    "The name of the proxy. The name must be unique within your account for the Region.",
  ).optional(),
  Type: z.enum(["envoy"]).describe("The type of the proxy.").optional(),
  ProxyVersion: z.string().min(1).max(64).regex(new RegExp("^\\d+\\.\\d+$"))
    .describe("The version of the proxy software to run.").optional(),
  RoleArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:[a-z-]+:iam::[0-9]{12}:role/.+$"),
  ).describe(
    "The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. The role's trust policy must allow the ELB for Envoy service to assume the role.",
  ).optional(),
  IpAddressingConfiguration: z.object({
    Ipv4Addressability: z.enum(["off", "internet-facing", "internal"]).describe(
      "The IPv4 addressability of the proxy.",
    ),
    Ipv6Addressability: z.enum(["off", "internet-facing", "internal"]).describe(
      "The IPv6 addressability of the proxy.",
    ),
  }).describe(
    "The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.",
  ).optional(),
  Subnets: z.array(z.string().min(1).max(1024).regex(new RegExp("^subnet-.+$")))
    .describe(
      "The IDs of the subnets the proxy is deployed into. All subnets must belong to the same VPC and must be in distinct Availability Zones.",
    ).optional(),
  SecurityGroups: z.array(
    z.string().min(1).max(1024).regex(new RegExp("^sg-.+$")),
  ).describe("The IDs of the security groups associated with the proxy.")
    .optional(),
  ConfigurationFile: z.object({
    ConfigurationBytes: z.string().regex(
      new RegExp(
        "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}(?:==)?|[A-Za-z0-9+/]{3}=?)?$(?![\\s\\S])",
      ),
    ).describe(
      "The base64-encoded contents of the proxy configuration file. The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).",
    ),
  }).describe("The configuration file for the proxy.").optional(),
  ConfigurationArchive: z.object({
    ConfigurationBytes: z.string().regex(
      new RegExp(
        "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}(?:==)?|[A-Za-z0-9+/]{3}=?)?$(?![\\s\\S])",
      ),
    ).describe(
      "The base64-encoded contents of the proxy configuration archive. The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.",
    ),
  }).describe(
    "The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.",
  ).optional(),
  Attributes: z.array(AttributeSchema).describe(
    "The configurable attributes of the proxy, as a list of key-value pairs. Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.",
  ).optional(),
  CustomerKmsKeyArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:[a-z-]+:kms:[a-z0-9-]+:[0-9]{12}:key/(mrk-)?[a-f0-9-]+$"),
  ).describe(
    "The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. Omit it to use a key owned by the service.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags assigned to the proxy.")
    .optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Name: z.string().optional(),
  Type: z.string().optional(),
  ProxyVersion: z.string().optional(),
  RoleArn: z.string().optional(),
  IpAddressingConfiguration: z.object({
    Ipv4Addressability: z.string(),
    Ipv6Addressability: z.string(),
  }).partial().optional(),
  Subnets: z.array(z.string()).optional(),
  SecurityGroups: z.array(z.string()).optional(),
  ConfigurationFile: z.object({
    ConfigurationBytes: z.string(),
  }).partial().optional(),
  ConfigurationArchive: z.object({
    ConfigurationBytes: z.string(),
  }).partial().optional(),
  Attributes: z.array(AttributeStateSchema).optional(),
  CustomerKmsKeyArn: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  DnsName: z.string().optional(),
  VpcId: z.string().optional(),
  Status: z.string().optional(),
  CreatedAt: z.string().optional(),
  AvailabilityZones: z.array(SubnetAndZoneStateSchema).optional(),
  ConfigurationMetadata: z.object({
    ConfigFileHash: z.string(),
    ConfigArchiveHash: z.string(),
    ConfigFileLastUpdatedAt: z.string(),
    ConfigArchiveLastUpdatedAt: z.string(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(32).regex(
    new RegExp("(^[a-zA-Z0-9]+$|^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]$)"),
  ).describe(
    "The name of the proxy. The name must be unique within your account for the Region.",
  ).optional(),
  Type: z.enum(["envoy"]).describe("The type of the proxy.").optional(),
  ProxyVersion: z.string().min(1).max(64).regex(new RegExp("^\\d+\\.\\d+$"))
    .describe("The version of the proxy software to run.").optional(),
  RoleArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:[a-z-]+:iam::[0-9]{12}:role/.+$"),
  ).describe(
    "The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. The role's trust policy must allow the ELB for Envoy service to assume the role.",
  ).optional(),
  IpAddressingConfiguration: z.object({
    Ipv4Addressability: z.enum(["off", "internet-facing", "internal"]).describe(
      "The IPv4 addressability of the proxy.",
    ).optional(),
    Ipv6Addressability: z.enum(["off", "internet-facing", "internal"]).describe(
      "The IPv6 addressability of the proxy.",
    ).optional(),
  }).describe(
    "The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.",
  ).optional(),
  Subnets: z.array(z.string().min(1).max(1024).regex(new RegExp("^subnet-.+$")))
    .describe(
      "The IDs of the subnets the proxy is deployed into. All subnets must belong to the same VPC and must be in distinct Availability Zones.",
    ).optional(),
  SecurityGroups: z.array(
    z.string().min(1).max(1024).regex(new RegExp("^sg-.+$")),
  ).describe("The IDs of the security groups associated with the proxy.")
    .optional(),
  ConfigurationFile: z.object({
    ConfigurationBytes: z.string().regex(
      new RegExp(
        "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}(?:==)?|[A-Za-z0-9+/]{3}=?)?$(?![\\s\\S])",
      ),
    ).describe(
      "The base64-encoded contents of the proxy configuration file. The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).",
    ).optional(),
  }).describe("The configuration file for the proxy.").optional(),
  ConfigurationArchive: z.object({
    ConfigurationBytes: z.string().regex(
      new RegExp(
        "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}(?:==)?|[A-Za-z0-9+/]{3}=?)?$(?![\\s\\S])",
      ),
    ).describe(
      "The base64-encoded contents of the proxy configuration archive. The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.",
    ).optional(),
  }).describe(
    "The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.",
  ).optional(),
  Attributes: z.array(AttributeSchema).describe(
    "The configurable attributes of the proxy, as a list of key-value pairs. Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.",
  ).optional(),
  CustomerKmsKeyArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:[a-z-]+:kms:[a-z0-9-]+:[0-9]{12}:key/(mrk-)?[a-f0-9-]+$"),
  ).describe(
    "The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. Omit it to use a key owned by the service.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags assigned to the proxy.")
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

/** Swamp extension model for ElasticLoadBalancingProxy Proxy. Registered at `@swamp/aws/elasticloadbalancingproxy/proxy`. */
export const model = {
  type: "@swamp/aws/elasticloadbalancingproxy/proxy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.01.1",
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
      description: "ElasticLoadBalancingProxy Proxy resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ElasticLoadBalancingProxy Proxy",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "IpAddressingConfiguration",
          "Name",
          "ProxyVersion",
          "RoleArn",
          "SecurityGroups",
          "Subnets",
          "Type",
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
          "AWS::ElasticLoadBalancingProxy::Proxy",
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
      description: "Get a ElasticLoadBalancingProxy Proxy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ElasticLoadBalancingProxy Proxy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ElasticLoadBalancingProxy::Proxy",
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
      description: "Update a ElasticLoadBalancingProxy Proxy",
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
          "AWS::ElasticLoadBalancingProxy::Proxy",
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
          "AWS::ElasticLoadBalancingProxy::Proxy",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "Type",
            "ProxyVersion",
            "RoleArn",
            "IpAddressingConfiguration",
          ],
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
      description: "Delete a ElasticLoadBalancingProxy Proxy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ElasticLoadBalancingProxy Proxy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ElasticLoadBalancingProxy::Proxy",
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
      description: "Sync ElasticLoadBalancingProxy Proxy state from AWS",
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
            "AWS::ElasticLoadBalancingProxy::Proxy",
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
      description: "List ElasticLoadBalancingProxy Proxy resources",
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
          "AWS::ElasticLoadBalancingProxy::Proxy",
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
