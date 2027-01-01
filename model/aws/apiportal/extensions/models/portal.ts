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
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const CognitoConfigSchema = z.object({
  AppClientId: z.string().min(1).max(256).describe(
    "The ID of the user pool app client the portal uses.",
  ),
  IdentityPoolId: z.string().min(1).max(64).regex(
    new RegExp("^[\\w-]+:[0-9a-f-]+$"),
  ).describe(
    "The ID of the Cognito identity pool. Required only for fine-grained access control.",
  ).optional(),
  UserPoolArn: z.string().min(20).max(2048).describe(
    "The ARN of the Cognito user pool.",
  ),
  UserPoolDomain: z.string().min(20).max(2048).describe(
    "The domain of the user pool's hosted sign-in pages.",
  ),
});

const AuthorizationConfigSchema = z.object({
  CognitoConfig: CognitoConfigSchema.describe(
    "Readers sign in through an Amazon Cognito user pool.",
  ).optional(),
  None: z.record(z.string(), z.unknown()).describe(
    "The portal is public and readers do not sign in.",
  ).optional(),
});

const CustomColorsSchema = z.object({
  AccentColor: z.string().min(1).max(16).describe(
    "The color of links, buttons, and other highlighted elements.",
  ),
  BackgroundColor: z.string().min(1).max(16).describe(
    "The page background color.",
  ),
  ErrorValidationColor: z.string().min(1).max(16).describe(
    "The color of error and validation messages.",
  ),
  HeaderColor: z.string().min(1).max(16).describe("The header color."),
  NavigationColor: z.string().min(1).max(16).describe(
    "The navigation pane color.",
  ),
  TextColor: z.string().min(1).max(16).describe("The text color."),
});

const PortalThemeSchema = z.object({
  CustomColors: CustomColorsSchema.describe("The colors used in the portal."),
});

const ACMManagedSchema = z.object({
  CertificateArn: z.string().min(10).max(2048).describe(
    "The ARN of the ACM certificate for the domain. The certificate must be in us-east-1, issued, not private, and must cover the domain name.",
  ),
  DomainName: z.string().min(3).max(256).describe("The domain name."),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const CognitoConfigStateSchema = z.object({
  AppClientId: z.string(),
  IdentityPoolId: z.string(),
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
      "Whether access to individual products in the portal is controlled per reader.",
    ),
  }).describe(
    "How readers sign in to the portal, and whether fine-grained access control is on.",
  ).optional(),
  PortalContent: z.object({
    Description: z.string().min(0).max(1024).describe(
      "A description of the portal, up to 1024 characters.",
    ).optional(),
    DisplayName: z.string().min(3).max(255).describe(
      "The name shown in the portal, from 3 to 255 characters.",
    ),
    Theme: PortalThemeSchema.describe("The colors and logo of the portal."),
  }).describe("The portal's display name, description, and theme.").optional(),
  EndpointConfiguration: z.object({
    ACMManaged: ACMManagedSchema.describe(
      "Serve the portal on your own domain, using a certificate from AWS Certificate Manager.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Serve the portal only on its default domain.",
    ).optional(),
  }).describe("The domain configuration of the portal.").optional(),
  LogoUri: z.string().min(0).max(1092).describe(
    "The S3 location of the portal logo, in the form s3://bucket/key.",
  ).optional(),
  IncludedProductArns: z.array(z.string().min(20).max(2048)).describe(
    "The ARNs of the products the portal includes.",
  ).optional(),
  RumAppMonitorName: z.string().min(0).max(255).describe(
    "The name of the CloudWatch RUM app monitor that collects reader telemetry for the portal.",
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
      "Whether access to individual products in the portal is controlled per reader.",
    ).optional(),
  }).describe(
    "How readers sign in to the portal, and whether fine-grained access control is on.",
  ).optional(),
  PortalContent: z.object({
    Description: z.string().min(0).max(1024).describe(
      "A description of the portal, up to 1024 characters.",
    ).optional(),
    DisplayName: z.string().min(3).max(255).describe(
      "The name shown in the portal, from 3 to 255 characters.",
    ).optional(),
    Theme: PortalThemeSchema.describe("The colors and logo of the portal.")
      .optional(),
  }).describe("The portal's display name, description, and theme.").optional(),
  EndpointConfiguration: z.object({
    ACMManaged: ACMManagedSchema.describe(
      "Serve the portal on your own domain, using a certificate from AWS Certificate Manager.",
    ).optional(),
    None: z.record(z.string(), z.unknown()).describe(
      "Serve the portal only on its default domain.",
    ).optional(),
  }).describe("The domain configuration of the portal.").optional(),
  LogoUri: z.string().min(0).max(1092).describe(
    "The S3 location of the portal logo, in the form s3://bucket/key.",
  ).optional(),
  IncludedProductArns: z.array(z.string().min(20).max(2048)).describe(
    "The ARNs of the products the portal includes.",
  ).optional(),
  RumAppMonitorName: z.string().min(0).max(255).describe(
    "The name of the CloudWatch RUM app monitor that collects reader telemetry for the portal.",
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
        const { existed, canonical } = await deleteResource(
          "AWS::APIPortal::Portal",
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
          { "primary": ["PortalArn"], "additional": [["PortalId"]] },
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
