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

// Auto-generated extension model for @swamp/aws/iam/workload-identity-template
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for IAM WorkloadIdentityTemplate (AWS::IAM::WorkloadIdentityTemplate).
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
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ).describe(
    "The key name of the tag. It must be 1 to 128 Unicode characters, must not use the reserved aws: prefix, and can contain Unicode letters, digits, whitespace, and _.: / = + - @.",
  ),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ).describe(
    "The value for the tag. It can be 0 to 256 Unicode characters and can contain Unicode letters, digits, whitespace, and _.: / = + - @.",
  ),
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
  Name: z.string().min(1).max(128).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .describe(
      "The name of the workload identity template. It is the leaf of the template's own resource Amazon Resource Name (ARN), and it does not appear in any rendered workload identifier. Not accepted with TemplateDefinition.",
    ).optional(),
  WorkloadIdentityProviderArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:aws(?:-[a-z]+)*:iam::(?:[0-9]{12}|o-[a-z0-9]{10,32}):workload-identity-provider/[A-Za-z0-9_.-]{1,128}$",
    ),
  ).describe(
    "The ARN of the workload identity provider the template is associated with. Not accepted with TemplateDefinition.",
  ).optional(),
  Description: z.string().max(1000).regex(
    new RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$"),
  ).describe(
    "An optional description of the workload identity template. The accepted characters are tab, line feed, carriage return, printable ASCII, and U+00A1 through U+00FF, as IAM accepts them. Not accepted with TemplateDefinition.",
  ).optional(),
  ResourceScope: z.enum(["ACCOUNT", "ORGANIZATION"]).describe(
    "The scope the workload identity template is created at. ACCOUNT is your account and ORGANIZATION is your organization. IAM defaults an omitted value to ACCOUNT. Not accepted with TemplateDefinition.",
  ).optional(),
  PathPrefix: z.string().min(1).max(64).regex(
    new RegExp(
      "^(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+(?:/(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+)*$",
    ),
  ).describe(
    "An optional namespace: the segments between the workload identity provider's naming root and the leaf of a rendered workload identifier. The value is segments only, with no leading slash, no trailing slash and no empty segment, for example analytics/jobs. No segment can be exactly. or.., because a rendered identifier must not carry a relative path modifier. Not accepted with TemplateDefinition.",
  ).optional(),
  PathPattern: z.string().min(3).max(16384).regex(
    new RegExp(
      "^(?=.*\\{)(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+)(?:/(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+))*$",
    ),
  ).describe(
    "The pattern that workload identifiers are rendered from. The value is slash-delimited segments with no leading slash, no trailing slash and no empty segment. Each segment is either a plain literal or exactly one whole placeholder, never a mix of the two, and at least one placeholder is required. A placeholder is an attestation context key wrapped in braces, spelled exactly as the condition key is spelled, for example {aws:WorkloadAttestation/aws/eks/ClusterName}/prod/{aws:WorkloadAttestation/aws/eks/Namespace}. A placeholder can contain slashes of its own, so you cannot find the number of segments in a pattern by splitting the value on the slash character. Every placeholder must name a context key that is known for its attestation source: IAM rejects the pattern when you write it if a key is unknown, or if a key resolves to the caller's identity rather than to something the workload proved. Not accepted with TemplateDefinition, which supplies it from the template definition.",
  ).optional(),
  AttestationPolicy: z.record(z.string(), z.unknown()).describe(
    "The attestation policy for the workload identity template. A JSON policy document, given as an object or as a JSON string. Not accepted with TemplateDefinition, which supplies it from the template definition.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the workload identity template.",
  ).optional(),
  TemplateDefinition: z.object({
    TemplateDefinitionArn: z.string().min(20).max(2048).regex(
      new RegExp(
        "^arn:aws(?:-[a-z]+)*:iam::aws:workload-identity-template-definition/[A-Za-z0-9._/-]+:[0-9]+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the service-owned workload identity template definition to render from.",
    ),
    ReplacementValues: z.record(
      z.string(),
      z.object({
        Values: z.array(z.string()).describe(
          "One to 20 values this entry supplies to the template definition. The value is a list rather than a single string because a policy condition routinely takes several values.",
        ),
      }),
    ).describe(
      "The values the definition leaves open, keyed by the name the definition gives each one.",
    ),
  }).describe(
    "Names a service-owned template definition and carries only the values that definition leaves open. Supplying it selects the template definition mode, in which IAM renders PathPattern and AttestationPolicy from the definition, so you author neither. There is no Tags member here: Tags is the top-level Tags property in both modes, and ReplacementValues is never a channel for tags. Not accepted with Name, WorkloadIdentityProviderArn, PathPattern, PathPrefix, Description, ResourceScope, or AttestationPolicy.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Name: z.string().optional(),
  WorkloadIdentityProviderArn: z.string().optional(),
  Description: z.string().optional(),
  ResourceScope: z.string().optional(),
  PathPrefix: z.string().optional(),
  PathPattern: z.string().optional(),
  AttestationPolicy: z.union([z.string(), z.record(z.string(), z.unknown())])
    .optional(),
  Tags: z.array(TagStateSchema).optional(),
  TemplateDefinition: z.object({
    TemplateDefinitionArn: z.string(),
    ReplacementValues: z.record(z.string(), z.unknown()),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(128).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .describe(
      "The name of the workload identity template. It is the leaf of the template's own resource Amazon Resource Name (ARN), and it does not appear in any rendered workload identifier. Not accepted with TemplateDefinition.",
    ).optional(),
  WorkloadIdentityProviderArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:aws(?:-[a-z]+)*:iam::(?:[0-9]{12}|o-[a-z0-9]{10,32}):workload-identity-provider/[A-Za-z0-9_.-]{1,128}$",
    ),
  ).describe(
    "The ARN of the workload identity provider the template is associated with. Not accepted with TemplateDefinition.",
  ).optional(),
  Description: z.string().max(1000).regex(
    new RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$"),
  ).describe(
    "An optional description of the workload identity template. The accepted characters are tab, line feed, carriage return, printable ASCII, and U+00A1 through U+00FF, as IAM accepts them. Not accepted with TemplateDefinition.",
  ).optional(),
  ResourceScope: z.enum(["ACCOUNT", "ORGANIZATION"]).describe(
    "The scope the workload identity template is created at. ACCOUNT is your account and ORGANIZATION is your organization. IAM defaults an omitted value to ACCOUNT. Not accepted with TemplateDefinition.",
  ).optional(),
  PathPrefix: z.string().min(1).max(64).regex(
    new RegExp(
      "^(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+(?:/(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+)*$",
    ),
  ).describe(
    "An optional namespace: the segments between the workload identity provider's naming root and the leaf of a rendered workload identifier. The value is segments only, with no leading slash, no trailing slash and no empty segment, for example analytics/jobs. No segment can be exactly. or.., because a rendered identifier must not carry a relative path modifier. Not accepted with TemplateDefinition.",
  ).optional(),
  PathPattern: z.string().min(3).max(16384).regex(
    new RegExp(
      "^(?=.*\\{)(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+)(?:/(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:/|$))[A-Za-z0-9._-]+))*$",
    ),
  ).describe(
    "The pattern that workload identifiers are rendered from. The value is slash-delimited segments with no leading slash, no trailing slash and no empty segment. Each segment is either a plain literal or exactly one whole placeholder, never a mix of the two, and at least one placeholder is required. A placeholder is an attestation context key wrapped in braces, spelled exactly as the condition key is spelled, for example {aws:WorkloadAttestation/aws/eks/ClusterName}/prod/{aws:WorkloadAttestation/aws/eks/Namespace}. A placeholder can contain slashes of its own, so you cannot find the number of segments in a pattern by splitting the value on the slash character. Every placeholder must name a context key that is known for its attestation source: IAM rejects the pattern when you write it if a key is unknown, or if a key resolves to the caller's identity rather than to something the workload proved. Not accepted with TemplateDefinition, which supplies it from the template definition.",
  ).optional(),
  AttestationPolicy: z.record(z.string(), z.unknown()).describe(
    "The attestation policy for the workload identity template. A JSON policy document, given as an object or as a JSON string. Not accepted with TemplateDefinition, which supplies it from the template definition.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the workload identity template.",
  ).optional(),
  TemplateDefinition: z.object({
    TemplateDefinitionArn: z.string().min(20).max(2048).regex(
      new RegExp(
        "^arn:aws(?:-[a-z]+)*:iam::aws:workload-identity-template-definition/[A-Za-z0-9._/-]+:[0-9]+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the service-owned workload identity template definition to render from.",
    ).optional(),
    ReplacementValues: z.record(
      z.string(),
      z.object({
        Values: z.array(z.string()).describe(
          "One to 20 values this entry supplies to the template definition. The value is a list rather than a single string because a policy condition routinely takes several values.",
        ).optional(),
      }),
    ).describe(
      "The values the definition leaves open, keyed by the name the definition gives each one.",
    ).optional(),
  }).describe(
    "Names a service-owned template definition and carries only the values that definition leaves open. Supplying it selects the template definition mode, in which IAM renders PathPattern and AttestationPolicy from the definition, so you author neither. There is no Tags member here: Tags is the top-level Tags property in both modes, and ReplacementValues is never a channel for tags. Not accepted with Name, WorkloadIdentityProviderArn, PathPattern, PathPrefix, Description, ResourceScope, or AttestationPolicy.",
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

/** Swamp extension model for IAM WorkloadIdentityTemplate. Registered at `@swamp/aws/iam/workload-identity-template`. */
export const model = {
  type: "@swamp/aws/iam/workload-identity-template",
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
      description: "IAM WorkloadIdentityTemplate resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a IAM WorkloadIdentityTemplate",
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
          "AWS::IAM::WorkloadIdentityTemplate",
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
      description: "Get a IAM WorkloadIdentityTemplate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM WorkloadIdentityTemplate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::IAM::WorkloadIdentityTemplate",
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
      description: "Update a IAM WorkloadIdentityTemplate",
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
          "AWS::IAM::WorkloadIdentityTemplate",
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
          "AWS::IAM::WorkloadIdentityTemplate",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "WorkloadIdentityProviderArn",
            "Description",
            "ResourceScope",
            "PathPrefix",
            "PathPattern",
            "TemplateDefinition",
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
      description: "Delete a IAM WorkloadIdentityTemplate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM WorkloadIdentityTemplate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::IAM::WorkloadIdentityTemplate",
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
      description: "Sync IAM WorkloadIdentityTemplate state from AWS",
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
            "AWS::IAM::WorkloadIdentityTemplate",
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
      description: "List IAM WorkloadIdentityTemplate resources",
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
          "AWS::IAM::WorkloadIdentityTemplate",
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
