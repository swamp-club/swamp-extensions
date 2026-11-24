// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/aws/apiportal/portal
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for APIPortal Portal (AWS::APIPortal::Portal).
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
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const CognitoConfigSchema = z.object({
  AppClientId: z.string().min(1).max(256).describe("The app client ID."),
  UserPoolArn: z.string().min(20).max(2048).describe("The user pool ARN."),
  UserPoolDomain: z.string().min(20).max(2048).describe(
    "The user pool domain.",
  ),
});

const AuthorizationConfigSchema = z.object({
  CognitoConfig: CognitoConfigSchema.describe(
    "The configuration for using Amazon Cognito user pools to control access to your portal.",
  ).optional(),
  None: z.record(z.string(), z.unknown()).describe(
    "Provide no authorization for your portal. This makes your portal publicly accessible on the web.",
  ).optional(),
});

const CustomColorsSchema = z.object({
  AccentColor: z.string().min(1).max(16),
  BackgroundColor: z.string().min(1).max(16),
  ErrorValidationColor: z.string().min(1).max(16),
  HeaderColor: z.string().min(1).max(16),
  NavigationColor: z.string().min(1).max(16),
  TextColor: z.string().min(1).max(16),
});

const PortalThemeSchema = z.object({
  CustomColors: CustomColorsSchema.describe(
    "Represents custom colors for a published portal.",
  ),
});

const ACMManagedSchema = z.object({
  CertificateArn: z.string().min(10).max(2048).describe("The certificate ARN."),
  DomainName: z.string().min(3).max(256).describe("The domain name."),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const CognitoConfigStateSchema = z.object({
  AppClientId: z.string(),
  UserPoolArn: z.string(),
  UserPoolDomain: z.string(),
}).partial();

const AuthorizationConfigStateSchema = z.object({
  CognitoConfig: CognitoConfigStateSchema,
  None: z.record(z.string(), z.unknown()),
}).partial();

const CustomColorsStateSchema = z.object({
  AccentColor: z.string(),
  BackgroundColor: z.string(),
  ErrorValidationColor: z.string(),
  HeaderColor: z.string(),
  NavigationColor: z.string(),
  TextColor: z.string(),
}).partial();

const PortalThemeStateSchema = z.object({
  CustomColors: CustomColorsStateSchema,
  LogoUploadedAt: z.string(),
}).partial();

const ACMManagedStateSchema = z.object({
  CertificateArn: z.string(),
  DomainName: z.string(),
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
  Authorization: z.object({
    AuthorizationConfig: AuthorizationConfigSchema.describe(
      "Exactly one of the members is set: None for no authorization, or CognitoConfig for Amazon Cognito.",
    ),
    FineGrainedAccessControl: z.enum(["ENABLED", "DISABLED"]).describe(
      "Whether fine-grained access control is enforced for the portal. No default: the template states the posture explicitly.",
    ),
  }).describe("Represents an authorization configuration for a portal.")
    .optional(),
  PortalContent: z.object({
    Description: z.string().min(0).max(1024).describe(
      "A description of the portal.",
    ).optional(),
    DisplayName: z.string().min(3).max(255).describe(
      "The display name for the portal.",
    ),
    Theme: PortalThemeSchema.describe("Defines the theme for a portal."),
  }).describe(
    "Contains the content that is visible to portal consumers including the themes, display names, and description.",
  ).optional(),
  EndpointConfiguration: z.object({
    ACMManaged: ACMManagedSchema.describe(
      "Represents a domain name and certificate for a portal.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Provide no authorization for your portal. This makes your portal publicly accessible on the web.",
    ).optional(),
  }).describe("Represents an endpoint configuration for a portal.").optional(),
  LogoUri: z.string().min(0).max(1092).describe("The logo URI").optional(),
  IncludedProductArns: z.array(z.string().min(20).max(2048)).describe(
    "The ARNs of the products included in the portal.",
  ).optional(),
  RumAppMonitorName: z.string().min(0).max(255).describe(
    "The name of the Amazon CloudWatch RUM app monitor.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags associated with a portal.")
    .optional(),
});

const StateSchema = z.object({
  PortalArn: z.string(),
  PortalId: z.string().optional(),
  Authorization: z.object({
    AuthorizationConfig: AuthorizationConfigStateSchema,
    FineGrainedAccessControl: z.string(),
  }).partial().optional(),
  PortalContent: z.object({
    Description: z.string(),
    DisplayName: z.string(),
    Theme: PortalThemeStateSchema,
  }).partial().optional(),
  EndpointConfiguration: z.object({
    ACMManaged: ACMManagedStateSchema,
    None: z.record(z.string(), z.unknown()),
    CertificateArn: z.string(),
    DomainName: z.string(),
    PortalDefaultDomainName: z.string(),
    PortalDomainHostedZoneId: z.string(),
  }).partial().optional(),
  LogoUri: z.string().optional(),
  IncludedProductArns: z.array(z.string()).optional(),
  RumAppMonitorName: z.string().optional(),
  UpdatedAt: z.string().optional(),
  PublishedAt: z.string().optional(),
  PublishDescription: z.string().optional(),
  PublishStatus: z.string().optional(),
  StatusException: z.object({
    Exception: z.string(),
    Message: z.string(),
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
  Authorization: z.object({
    AuthorizationConfig: AuthorizationConfigSchema.describe(
      "Exactly one of the members is set: None for no authorization, or CognitoConfig for Amazon Cognito.",
    ).optional(),
    FineGrainedAccessControl: z.enum(["ENABLED", "DISABLED"]).describe(
      "Whether fine-grained access control is enforced for the portal. No default: the template states the posture explicitly.",
    ).optional(),
  }).describe("Represents an authorization configuration for a portal.")
    .optional(),
  PortalContent: z.object({
    Description: z.string().min(0).max(1024).describe(
      "A description of the portal.",
    ).optional(),
    DisplayName: z.string().min(3).max(255).describe(
      "The display name for the portal.",
    ).optional(),
    Theme: PortalThemeSchema.describe("Defines the theme for a portal.")
      .optional(),
  }).describe(
    "Contains the content that is visible to portal consumers including the themes, display names, and description.",
  ).optional(),
  EndpointConfiguration: z.object({
    ACMManaged: ACMManagedSchema.describe(
      "Represents a domain name and certificate for a portal.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Provide no authorization for your portal. This makes your portal publicly accessible on the web.",
    ).optional(),
  }).describe("Represents an endpoint configuration for a portal.").optional(),
  LogoUri: z.string().min(0).max(1092).describe("The logo URI").optional(),
  IncludedProductArns: z.array(z.string().min(20).max(2048)).describe(
    "The ARNs of the products included in the portal.",
  ).optional(),
  RumAppMonitorName: z.string().min(0).max(255).describe(
    "The name of the Amazon CloudWatch RUM app monitor.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags associated with a portal.")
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

/** Swamp extension model for APIPortal Portal. Registered at `@swamp/aws/apiportal/portal`. */
export const model = {
  type: "@swamp/aws/apiportal/portal",
  version: "2026.11.24.1",
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "APIPortal Portal resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a APIPortal Portal",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "Authorization",
          "EndpointConfiguration",
          "PortalContent",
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
          "AWS::APIPortal::Portal",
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
      description: "Get a APIPortal Portal",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the APIPortal Portal",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::APIPortal::Portal",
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
      description: "Update a APIPortal Portal",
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
        const identifier = existing.PortalArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::APIPortal::Portal",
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
          "AWS::APIPortal::Portal",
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
      description: "Delete a APIPortal Portal",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the APIPortal Portal",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed } = await deleteResource(
          "AWS::APIPortal::Portal",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource("state", instanceName, {
          identifier: args.identifier,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
    sync: {
      description: "Sync APIPortal Portal state from AWS",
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
        const identifier = existing.PortalArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::APIPortal::Portal",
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
      description: "List APIPortal Portal resources",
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
          "AWS::APIPortal::Portal",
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
            (item.properties?.PortalArn?.toString() ?? item.identifier).replace(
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
