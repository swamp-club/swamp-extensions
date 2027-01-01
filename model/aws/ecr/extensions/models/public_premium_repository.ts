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

// Auto-generated extension model for @swamp/aws/ecr/public-premium-repository
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ECR PublicPremiumRepository (AWS::ECR::PublicPremiumRepository).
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
  Key: z.string().min(1).max(127).describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().min(1).max(255).describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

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
  RepositoryName: z.string().min(2).max(205).regex(
    new RegExp(
      "^(?=.{2,205}$)[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
    ),
  ).describe(
    "The name to use for the premium repository. You can specify the name on its own (for example nginx-web-app) or prepend a namespace to group the repository into a category (for example project-a/nginx-web-app). You can give a premium repository the same name as a free repository in the same registry.",
  ),
  MarketplaceProducts: z.array(
    z.string().min(1).max(255).regex(new RegExp("^[A-Za-z0-9_-]+$")),
  ).describe(
    "The list of AWS Marketplace product IDs for the premium repository. You can specify from one to five product IDs. Your account must own each product, and each product must have an Amazon ECR Public Premium delivery option. You can't specify the same product ID more than once. You can remove a product only while the repository is in the DRAFT state. After the repository leaves the DRAFT state, you can only add products.",
  ).optional(),
  State: z.enum(["DRAFT", "AVAILABLE", "HIDDEN"]).describe(
    "The state of the premium repository. A premium repository in the DRAFT state is only accessible to you. In the AVAILABLE state, entitled buyers can pull from the repository, and it's listed in the Amazon ECR Public Gallery when at least one of its AWS Marketplace products is public. In the HIDDEN state, the repository isn't listed in the Amazon ECR Public Gallery, but buyers with an active entitlement can still pull from it. A repository can move from DRAFT to AVAILABLE, and between AVAILABLE and HIDDEN. It can't return to DRAFT. If you don't specify a state, the repository is created in DRAFT. You can't create a repository in the HIDDEN state. If you remove State from your template, the state doesn't change.",
  ).optional(),
  RepositoryPolicyText: z.record(z.string(), z.unknown()).describe(
    "The JSON repository policy text to apply to the premium repository. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html in the Amazon ECR Public User Guide.",
  ).optional(),
  RepositoryCatalogData: z.object({
    RepositoryDescription: z.string().max(1024).describe(
      "A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.",
    ).optional(),
    Architectures: z.array(z.string().min(1).max(50)).describe(
      "The system architectures that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters: ARM, ARM 64, x86, and x86-64. If you add an unsupported architecture, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.",
    ).optional(),
    OperatingSystems: z.array(z.string().min(1).max(50)).describe(
      "The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters: Linux and Windows. If you add an unsupported operating system, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.",
    ).optional(),
    Categories: z.array(
      z.enum([
        "BASE_IMAGES",
        "APPLICATION_RUNTIMES",
        "DATABASES",
        "AI_ML",
        "NETWORKING",
        "SECURITY",
        "MONITORING",
        "CI_CD_TOOLS",
        "KUBERNETES_EXTENSIONS",
        "WEB_SERVERS",
        "STREAMING",
      ]),
    ).describe(
      "The categories that the repository belongs to in the Amazon ECR Public Gallery. You can specify up to three categories, and each category can only be specified once.",
    ).optional(),
    AboutText: z.string().max(25600).describe(
      "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
    ).optional(),
    UsageText: z.string().max(25600).describe(
      "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
    ).optional(),
  }).describe(
    "The details about the premium repository that are publicly visible in the Amazon ECR Public Gallery. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its AWS Marketplace products is public. This resource doesn't manage the repository logo.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The metadata that you apply to the premium repository to help categorize and organize your repositories. Each tag consists of a key and a value. You define both of them.",
  ).optional(),
});

const StateSchema = z.object({
  RepositoryName: z.string(),
  MarketplaceProducts: z.array(z.string()).optional(),
  State: z.string().optional(),
  RepositoryPolicyText: z.union([z.string(), z.record(z.string(), z.unknown())])
    .optional(),
  RepositoryCatalogData: z.object({
    RepositoryDescription: z.string(),
    Architectures: z.array(z.string()),
    OperatingSystems: z.array(z.string()),
    Categories: z.array(z.string()),
    AboutText: z.string(),
    UsageText: z.string(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Arn: z.string().optional(),
  RepositoryUri: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  RepositoryName: z.string().min(2).max(205).regex(
    new RegExp(
      "^(?=.{2,205}$)[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
    ),
  ).describe(
    "The name to use for the premium repository. You can specify the name on its own (for example nginx-web-app) or prepend a namespace to group the repository into a category (for example project-a/nginx-web-app). You can give a premium repository the same name as a free repository in the same registry.",
  ).optional(),
  MarketplaceProducts: z.array(
    z.string().min(1).max(255).regex(new RegExp("^[A-Za-z0-9_-]+$")),
  ).describe(
    "The list of AWS Marketplace product IDs for the premium repository. You can specify from one to five product IDs. Your account must own each product, and each product must have an Amazon ECR Public Premium delivery option. You can't specify the same product ID more than once. You can remove a product only while the repository is in the DRAFT state. After the repository leaves the DRAFT state, you can only add products.",
  ).optional(),
  State: z.enum(["DRAFT", "AVAILABLE", "HIDDEN"]).describe(
    "The state of the premium repository. A premium repository in the DRAFT state is only accessible to you. In the AVAILABLE state, entitled buyers can pull from the repository, and it's listed in the Amazon ECR Public Gallery when at least one of its AWS Marketplace products is public. In the HIDDEN state, the repository isn't listed in the Amazon ECR Public Gallery, but buyers with an active entitlement can still pull from it. A repository can move from DRAFT to AVAILABLE, and between AVAILABLE and HIDDEN. It can't return to DRAFT. If you don't specify a state, the repository is created in DRAFT. You can't create a repository in the HIDDEN state. If you remove State from your template, the state doesn't change.",
  ).optional(),
  RepositoryPolicyText: z.record(z.string(), z.unknown()).describe(
    "The JSON repository policy text to apply to the premium repository. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html in the Amazon ECR Public User Guide.",
  ).optional(),
  RepositoryCatalogData: z.object({
    RepositoryDescription: z.string().max(1024).describe(
      "A short description of the contents of the repository. This text appears in both the image details and also when searching for repositories on the Amazon ECR Public Gallery.",
    ).optional(),
    Architectures: z.array(z.string().min(1).max(50)).describe(
      "The system architectures that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported architectures appear as badges on the repository and are used as search filters: ARM, ARM 64, x86, and x86-64. If you add an unsupported architecture, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.",
    ).optional(),
    OperatingSystems: z.array(z.string().min(1).max(50)).describe(
      "The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported operating systems appear as badges on the repository and are used as search filters: Linux and Windows. If you add an unsupported operating system, it's associated with the repository and can be retrieved using the API but isn't discoverable in the Amazon ECR Public Gallery.",
    ).optional(),
    Categories: z.array(
      z.enum([
        "BASE_IMAGES",
        "APPLICATION_RUNTIMES",
        "DATABASES",
        "AI_ML",
        "NETWORKING",
        "SECURITY",
        "MONITORING",
        "CI_CD_TOOLS",
        "KUBERNETES_EXTENSIONS",
        "WEB_SERVERS",
        "STREAMING",
      ]),
    ).describe(
      "The categories that the repository belongs to in the Amazon ECR Public Gallery. You can specify up to three categories, and each category can only be specified once.",
    ).optional(),
    AboutText: z.string().max(25600).describe(
      "A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in markdown format.",
    ).optional(),
    UsageText: z.string().max(25600).describe(
      "Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage text provides context, support information, and additional usage details for users of the repository. The text must be in markdown format.",
    ).optional(),
  }).describe(
    "The details about the premium repository that are publicly visible in the Amazon ECR Public Gallery. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its AWS Marketplace products is public. This resource doesn't manage the repository logo.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The metadata that you apply to the premium repository to help categorize and organize your repositories. Each tag consists of a key and a value. You define both of them.",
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

/** Swamp extension model for ECR PublicPremiumRepository. Registered at `@swamp/aws/ecr/public-premium-repository`. */
export const model = {
  type: "@swamp/aws/ecr/public-premium-repository",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.08.1",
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
      description: "ECR PublicPremiumRepository resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ECR PublicPremiumRepository",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["MarketplaceProducts", "RepositoryName"].filter((k) =>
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
          "AWS::ECR::PublicPremiumRepository",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.RepositoryName ?? g.RepositoryName)?.toString() ?? "current")
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a ECR PublicPremiumRepository",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ECR PublicPremiumRepository",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ECR::PublicPremiumRepository",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.RepositoryName ?? context.globalArgs.RepositoryName)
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
    update: {
      description: "Update a ECR PublicPremiumRepository",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.RepositoryName?.toString() ?? "current")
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
        const identifier = existing.RepositoryName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::ECR::PublicPremiumRepository",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::ECR::PublicPremiumRepository",
          identifier,
          currentState,
          desiredState,
          ["RepositoryName"],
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
      description: "Delete a ECR PublicPremiumRepository",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ECR PublicPremiumRepository",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ECR::PublicPremiumRepository",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.RepositoryName?.toString() ?? args.identifier)
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["RepositoryName"] },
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
      description: "Sync ECR PublicPremiumRepository state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.RepositoryName?.toString() ?? "current")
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
        const identifier = existing.RepositoryName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ECR::PublicPremiumRepository",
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
      description: "List ECR PublicPremiumRepository resources",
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
          "AWS::ECR::PublicPremiumRepository",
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
            (item.properties?.RepositoryName?.toString() ?? item.identifier)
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
