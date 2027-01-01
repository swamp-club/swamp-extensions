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

// Auto-generated extension model for @swamp/aws/inspectorv2/code-security-integration
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for InspectorV2 CodeSecurityIntegration (AWS::InspectorV2::CodeSecurityIntegration).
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

const CodeSecurityIntegrationVpcConfigurationSchema = z.object({
  vpcId: z.string().regex(new RegExp("^vpc-([a-z0-9]{8}|[a-z0-9]{17})$")),
  vpcEndpointId: z.string().regex(
    new RegExp("^vpce-[0-9a-f]{8}([0-9a-f]{9})?$"),
  ),
  codeConnectionsHostArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[\\w]+)*:(codestar-connections|codeconnections):.+:[0-9]{12}:host\\/.+$",
    ),
  ).optional(),
  subnetIds: z.array(
    z.string().regex(new RegExp("^subnet-([a-z0-9]{8}|[a-z0-9]{17})$")),
  ).optional(),
  securityGroups: z.array(
    z.string().regex(new RegExp("^sg-([a-z0-9]{8}|[a-z0-9]{17})$")),
  ).optional(),
  tlsCertificate: z.string().min(1).max(16384).optional(),
});

const CreateGitLabSelfManagedIntegrationDetailSchema = z.object({
  instanceUrl: z.string().regex(
    new RegExp("^https://[-a-zA-Z0-9()@:%_+.~#?&//=]{1,1024}$"),
  ),
  accessToken: z.string(),
  vpcConfiguration: CodeSecurityIntegrationVpcConfigurationSchema.optional(),
});

const CreateGitHubEnterpriseIntegrationDetailSchema = z.object({
  instanceUrl: z.string().regex(
    new RegExp("^https://[-a-zA-Z0-9()@:%_+.~#?&//=]{1,1024}$"),
  ),
  vpcConfiguration: CodeSecurityIntegrationVpcConfigurationSchema.optional(),
});

const UpdateGitLabSelfManagedIntegrationDetailSchema = z.object({
  authCode: z.string().min(1).max(1024),
  stateToken: z.string().min(1).max(1024).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .optional(),
});

const UpdateGitHubIntegrationDetailSchema = z.object({
  code: z.string().min(1).max(1024),
  installationId: z.string().min(1).max(1024),
  stateToken: z.string().min(1).max(1024).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .optional(),
});

const UpdateGitHubEnterpriseServerAppInstallationDetailSchema = z.object({
  code: z.string().min(1).max(1024),
  installationId: z.string().min(1).max(1024).regex(new RegExp("^[0-9]+$")),
  stateToken: z.string().min(1).max(1024).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .optional(),
});

const GitHubEnterpriseServerAppRegistrationDetailSchema = z.object({
  manifestCode: z.string().min(1).max(1024).regex(
    new RegExp("^[a-zA-Z0-9._~+/-]+$"),
  ),
});

const UpdateGitHubEnterpriseServerIntegrationDetailSchema = z.object({
  appInstallation: UpdateGitHubEnterpriseServerAppInstallationDetailSchema
    .optional(),
  appRegistration: GitHubEnterpriseServerAppRegistrationDetailSchema.optional(),
});

const CodeSecurityIntegrationVpcConfigurationStateSchema = z.object({
  vpcId: z.string(),
  vpcEndpointId: z.string(),
  codeConnectionsHostArn: z.string(),
  subnetIds: z.array(z.string()),
  securityGroups: z.array(z.string()),
  tlsCertificate: z.string(),
}).partial();

const CreateGitLabSelfManagedIntegrationDetailStateSchema = z.object({
  instanceUrl: z.string(),
  accessToken: z.string(),
  vpcConfiguration: CodeSecurityIntegrationVpcConfigurationStateSchema,
}).partial();

const CreateGitHubEnterpriseIntegrationDetailStateSchema = z.object({
  instanceUrl: z.string(),
  vpcConfiguration: CodeSecurityIntegrationVpcConfigurationStateSchema,
}).partial();

const UpdateGitLabSelfManagedIntegrationDetailStateSchema = z.object({
  authCode: z.string(),
  stateToken: z.string(),
}).partial();

const UpdateGitHubIntegrationDetailStateSchema = z.object({
  code: z.string(),
  installationId: z.string(),
  stateToken: z.string(),
}).partial();

const UpdateGitHubEnterpriseServerAppInstallationDetailStateSchema = z.object({
  code: z.string(),
  installationId: z.string(),
  stateToken: z.string(),
}).partial();

const GitHubEnterpriseServerAppRegistrationDetailStateSchema = z.object({
  manifestCode: z.string(),
}).partial();

const UpdateGitHubEnterpriseServerIntegrationDetailStateSchema = z.object({
  appInstallation: UpdateGitHubEnterpriseServerAppInstallationDetailStateSchema,
  appRegistration: GitHubEnterpriseServerAppRegistrationDetailStateSchema,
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
  Name: z.string().min(1).max(60).regex(new RegExp("^[a-zA-Z0-9-_$:.]*$"))
    .describe("Code Security Integration name").optional(),
  Type: z.enum(["GITLAB_SELF_MANAGED", "GITHUB", "GITHUB_ENTERPRISE_SERVER"])
    .describe("Integration Type").optional(),
  CreateIntegrationDetails: z.object({
    gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetailSchema
      .optional(),
    githubEnterprise: CreateGitHubEnterpriseIntegrationDetailSchema.optional(),
  }).describe("Create Integration Details").optional(),
  UpdateIntegrationDetails: z.object({
    gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetailSchema
      .optional(),
    github: UpdateGitHubIntegrationDetailSchema.optional(),
    githubEnterpriseServer: UpdateGitHubEnterpriseServerIntegrationDetailSchema
      .optional(),
  }).describe("Update Integration Details").optional(),
  Tags: z.record(z.string(), z.string().regex(new RegExp("^.{1,255}$")))
    .optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  Type: z.string().optional(),
  CreateIntegrationDetails: z.object({
    gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetailStateSchema,
    githubEnterprise: CreateGitHubEnterpriseIntegrationDetailStateSchema,
  }).partial().optional(),
  UpdateIntegrationDetails: z.object({
    gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetailStateSchema,
    github: UpdateGitHubIntegrationDetailStateSchema,
    githubEnterpriseServer:
      UpdateGitHubEnterpriseServerIntegrationDetailStateSchema,
  }).partial().optional(),
  Status: z.string().optional(),
  StatusReason: z.string().optional(),
  Arn: z.string(),
  AuthorizationUrl: z.string().optional(),
  CreatedAt: z.string().optional(),
  LastUpdatedAt: z.string().optional(),
  Tags: z.record(z.string(), z.unknown()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(60).regex(new RegExp("^[a-zA-Z0-9-_$:.]*$"))
    .describe("Code Security Integration name").optional(),
  Type: z.enum(["GITLAB_SELF_MANAGED", "GITHUB", "GITHUB_ENTERPRISE_SERVER"])
    .describe("Integration Type").optional(),
  CreateIntegrationDetails: z.object({
    gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetailSchema
      .optional(),
    githubEnterprise: CreateGitHubEnterpriseIntegrationDetailSchema.optional(),
  }).describe("Create Integration Details").optional(),
  UpdateIntegrationDetails: z.object({
    gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetailSchema
      .optional(),
    github: UpdateGitHubIntegrationDetailSchema.optional(),
    githubEnterpriseServer: UpdateGitHubEnterpriseServerIntegrationDetailSchema
      .optional(),
  }).describe("Update Integration Details").optional(),
  Tags: z.record(z.string(), z.string().regex(new RegExp("^.{1,255}$")))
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

/** Swamp extension model for InspectorV2 CodeSecurityIntegration. Registered at `@swamp/aws/inspectorv2/code-security-integration`. */
export const model = {
  type: "@swamp/aws/inspectorv2/code-security-integration",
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
      toVersion: "2026.08.13.1",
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
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.09.1",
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
      description: "InspectorV2 CodeSecurityIntegration resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a InspectorV2 CodeSecurityIntegration",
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
          "AWS::InspectorV2::CodeSecurityIntegration",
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
      description: "Get a InspectorV2 CodeSecurityIntegration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the InspectorV2 CodeSecurityIntegration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::InspectorV2::CodeSecurityIntegration",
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
      description: "Update a InspectorV2 CodeSecurityIntegration",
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
          "AWS::InspectorV2::CodeSecurityIntegration",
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
          "AWS::InspectorV2::CodeSecurityIntegration",
          identifier,
          currentState,
          desiredState,
          ["CreateIntegrationDetails"],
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
      description: "Delete a InspectorV2 CodeSecurityIntegration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the InspectorV2 CodeSecurityIntegration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::InspectorV2::CodeSecurityIntegration",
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
      description: "Sync InspectorV2 CodeSecurityIntegration state from AWS",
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
            "AWS::InspectorV2::CodeSecurityIntegration",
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
      description: "List InspectorV2 CodeSecurityIntegration resources",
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
          "AWS::InspectorV2::CodeSecurityIntegration",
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
