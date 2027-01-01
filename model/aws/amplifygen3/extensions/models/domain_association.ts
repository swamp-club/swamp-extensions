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

// Auto-generated extension model for @swamp/aws/amplifygen3/domain-association
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AmplifyGen3 DomainAssociation (AWS::AmplifyGen3::DomainAssociation).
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

const AliasRoutingSchema = z.object({
  AliasArn: z.string().min(1).max(512).describe("The ARN of the alias."),
});

const RedirectRoutingSchema = z.object({
  TargetUrl: z.string().min(8).max(2048).regex(new RegExp("^https://.*$"))
    .describe("The URL to redirect to."),
  StatusCode: z.enum(["HTTP_301", "HTTP_302", "HTTP_307", "HTTP_308"]).describe(
    "The HTTP status code of the redirect.",
  ),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]+$"),
  ).describe("The tag key."),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]*$"),
  ).describe("The tag value."),
});

const AliasRoutingStateSchema = z.object({
  AliasArn: z.string(),
}).partial();

const RedirectRoutingStateSchema = z.object({
  TargetUrl: z.string(),
  StatusCode: z.string(),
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
  AppName: z.string().min(1).max(40).describe("The name of the app.")
    .optional(),
  DomainName: z.string().min(4).max(64).regex(
    new RegExp("^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.){1,31}[a-z]{2,}$"),
  ).describe("The custom domain name.").optional(),
  Routing: z.object({
    Alias: AliasRoutingSchema.describe(
      "Routes the domain to an alias of an environment.",
    ).optional(),
    Redirect: RedirectRoutingSchema.describe(
      "Redirects requests for the domain to a URL.",
    ).optional(),
  }).describe(
    "Where requests for the domain go. Specify exactly one of Alias and Redirect.",
  ).optional(),
  DnsManagementType: z.enum(["ROUTE_53", "MANUAL", "NS_DELEGATION"]).describe(
    "Who manages the domain's DNS records. ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the resource.")
    .optional(),
});

const StateSchema = z.object({
  AppName: z.string().optional(),
  DomainName: z.string().optional(),
  DomainAssociationArn: z.string(),
  Routing: z.object({
    Alias: AliasRoutingStateSchema,
    Redirect: RedirectRoutingStateSchema,
  }).partial().optional(),
  DnsManagementType: z.string().optional(),
  CreatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  AppName: z.string().min(1).max(40).describe("The name of the app.")
    .optional(),
  DomainName: z.string().min(4).max(64).regex(
    new RegExp("^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.){1,31}[a-z]{2,}$"),
  ).describe("The custom domain name.").optional(),
  Routing: z.object({
    Alias: AliasRoutingSchema.describe(
      "Routes the domain to an alias of an environment.",
    ).optional(),
    Redirect: RedirectRoutingSchema.describe(
      "Redirects requests for the domain to a URL.",
    ).optional(),
  }).describe(
    "Where requests for the domain go. Specify exactly one of Alias and Redirect.",
  ).optional(),
  DnsManagementType: z.enum(["ROUTE_53", "MANUAL", "NS_DELEGATION"]).describe(
    "Who manages the domain's DNS records. ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the resource.")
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

/** Swamp extension model for AmplifyGen3 DomainAssociation. Registered at `@swamp/aws/amplifygen3/domain-association`. */
export const model = {
  type: "@swamp/aws/amplifygen3/domain-association",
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
      description: "AmplifyGen3 DomainAssociation resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AmplifyGen3 DomainAssociation",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "AppName",
          "DnsManagementType",
          "DomainName",
          "Routing",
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
          "AWS::AmplifyGen3::DomainAssociation",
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
      description: "Get a AmplifyGen3 DomainAssociation",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 DomainAssociation",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AmplifyGen3::DomainAssociation",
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
      description: "Update a AmplifyGen3 DomainAssociation",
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
        const identifier = existing.DomainAssociationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::AmplifyGen3::DomainAssociation",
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
          "AWS::AmplifyGen3::DomainAssociation",
          identifier,
          currentState,
          desiredState,
          ["AppName", "DomainName", "DnsManagementType"],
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
      description: "Delete a AmplifyGen3 DomainAssociation",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 DomainAssociation",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AmplifyGen3::DomainAssociation",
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
          {
            "primary": ["DomainAssociationArn"],
            "additional": [["AppName", "DomainName"]],
          },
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
      description: "Sync AmplifyGen3 DomainAssociation state from AWS",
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
        const identifier = existing.DomainAssociationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::AmplifyGen3::DomainAssociation",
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
      description: "List AmplifyGen3 DomainAssociation resources",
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
          "AWS::AmplifyGen3::DomainAssociation",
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
            (item.properties?.DomainAssociationArn?.toString() ??
              item.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
              .replace(/\0/g, "");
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
