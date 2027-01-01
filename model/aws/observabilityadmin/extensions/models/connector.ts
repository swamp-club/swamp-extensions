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

// Auto-generated extension model for @swamp/aws/observabilityadmin/connector
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for ObservabilityAdmin Connector (AWS::ObservabilityAdmin::Connector).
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

const AzureConnectorConfigurationSchema = z.object({
  TenantIdentifier: z.string().min(36).max(36).regex(
    new RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    ),
  ).describe("The Azure tenant ID."),
  ClientIdentifier: z.string().min(36).max(36).regex(
    new RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    ),
  ).describe("The client ID of the Azure application."),
});

const AzureSubscriptionScopeSchema = z.object({
  All: z.record(z.string(), z.unknown()).describe(
    "Every subscription the connector can access.",
  ).optional(),
  Ids: z.array(
    z.string().min(36).max(36).regex(
      new RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      ),
    ),
  ).describe("The subscription IDs.").optional(),
});

const TagFilterSchema = z.object({
  Key: z.string().min(1).max(512).regex(
    new RegExp("^[^<>%&\\\\?/${}'\"`\\u0000-\\u001F\\u007F]+$"),
  ).describe("The tag key."),
  Values: z.array(
    z.string().min(0).max(256).regex(
      new RegExp("^[^${}'\"`\\\\<>\\u0000-\\u001F\\u007F]*$"),
    ),
  ).describe("The tag values."),
});

const AzureResourceIdScopeSchema = z.object({
  Region: z.string().min(1).max(64).regex(new RegExp("^[a-z0-9]+$")).describe(
    "An Azure region name, for example eastus.",
  ),
  ResourceIds: z.array(
    z.string().min(1).max(1024).regex(
      new RegExp(
        "^/[sS][uU][bB][sS][cC][rR][iI][pP][tT][iI][oO][nN][sS]/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}(/[rR][eE][sS][oO][uU][rR][cC][eE][gG][rR][oO][uU][pP][sS]/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+)?/[pP][rR][oO][vV][iI][dD][eE][rR][sS]/[A-Za-z0-9.]+/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+(/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+)*$",
      ),
    ),
  ).describe("The Azure resource IDs."),
});

const AzureScopeSchema = z.object({
  Subscriptions: AzureSubscriptionScopeSchema.describe(
    "All subscriptions, or a list of subscription IDs.",
  ).optional(),
  Regions: z.array(z.string().min(1).max(64).regex(new RegExp("^[a-z0-9]+$")))
    .describe("The Azure regions.").optional(),
  ResourceTypes: z.array(
    z.string().min(1).max(256).regex(
      new RegExp("^[A-Za-z0-9]+\\.[A-Za-z0-9]+/[A-Za-z0-9/]+$"),
    ),
  ).describe("The Azure resource types.").optional(),
  TagFilters: z.array(TagFilterSchema).describe("Azure resource tag filters.")
    .optional(),
  Resources: z.array(AzureResourceIdScopeSchema).describe(
    "Specific Azure resources, grouped by region.",
  ).optional(),
});

const AzureScopeItemSchema = z.object({
  TelemetryTypes: z.array(z.enum(["ResourceLogs", "Metrics", "FlowLogs"]))
    .describe("The Azure telemetry types."),
  Scope: AzureScopeSchema.describe(
    "The Azure resources to collect telemetry from.",
  ),
});

const TelemetryManifestSourceSchema = z.object({
  Azure: z.array(AzureScopeItemSchema).describe(
    "The Azure telemetry types to collect and the scope to collect them from.",
  ).optional(),
});

const AzureEventHubConfigurationSchema = z.object({
  Tier: z.enum(["Standard", "Premium"]).describe("The Event Hubs tier."),
  PartitionCount: z.number().int().min(1).max(100).describe(
    "The number of partitions.",
  ),
});

const AzureFlowLogStorageAccountScopeSchema = z.object({
  Region: z.string().min(1).max(64).regex(new RegExp("^[a-z0-9]+$")).describe(
    "An Azure region name, for example eastus.",
  ),
  StorageAccountIds: z.array(
    z.string().min(1).max(1024).regex(
      new RegExp(
        "^/[sS][uU][bB][sS][cC][rR][iI][pP][tT][iI][oO][nN][sS]/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/[rR][eE][sS][oO][uU][rR][cC][eE][gG][rR][oO][uU][pP][sS]/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+/[pP][rR][oO][vV][iI][dD][eE][rR][sS]/[mM][iI][cC][rR][oO][sS][oO][fF][tT]\\.[sS][tT][oO][rR][aA][gG][eE]/[sS][tT][oO][rR][aA][gG][eE][aA][cC][cC][oO][uU][nN][tT][sS]/[a-z0-9]{3,24}$",
      ),
    ),
  ).describe("The storage account resource IDs."),
});

const AzureFlowLogsInfrastructureSchema = z.object({
  CustomerManaged: z.object({
    StorageAccounts: z.array(AzureFlowLogStorageAccountScopeSchema).describe(
      "The storage accounts, grouped by region.",
    ),
  }).describe("Flow logs in storage accounts you manage.").optional(),
  AwsManaged: z.object({
    RetentionDays: z.number().int().min(1).max(365).describe(
      "How many days to keep the flow logs.",
    ),
  }).describe("Flow logs in storage that AWS manages.").optional(),
});

const AzureInfrastructureSchema = z.object({
  SubscriptionId: z.string().min(36).max(36).regex(
    new RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    ),
  ).describe("An Azure subscription ID.").optional(),
  EventHubs: z.array(AzureEventHubConfigurationSchema).describe(
    "The Event Hubs configuration.",
  ).optional(),
  FlowLogs: AzureFlowLogsInfrastructureSchema.describe(
    "Where Azure flow logs are stored.",
  ).optional(),
});

const TelemetryManifestInfrastructureSchema = z.object({
  Azure: AzureInfrastructureSchema.describe(
    "The Azure infrastructure that carries the telemetry.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).describe("The value for the tag."),
});

const AzureConnectorConfigurationStateSchema = z.object({
  TenantIdentifier: z.string(),
  ClientIdentifier: z.string(),
}).partial();

const AzureSubscriptionScopeStateSchema = z.object({
  All: z.record(z.string(), z.unknown()),
  Ids: z.array(z.string()),
}).partial();

const TagFilterStateSchema = z.object({
  Key: z.string(),
  Values: z.array(z.string()),
}).partial();

const AzureResourceIdScopeStateSchema = z.object({
  Region: z.string(),
  ResourceIds: z.array(z.string()),
}).partial();

const AzureScopeStateSchema = z.object({
  Subscriptions: AzureSubscriptionScopeStateSchema,
  Regions: z.array(z.string()),
  ResourceTypes: z.array(z.string()),
  TagFilters: z.array(TagFilterStateSchema),
  Resources: z.array(AzureResourceIdScopeStateSchema),
}).partial();

const AzureScopeItemStateSchema = z.object({
  TelemetryTypes: z.array(z.string()),
  Scope: AzureScopeStateSchema,
}).partial();

const TelemetryManifestSourceStateSchema = z.object({
  Azure: z.array(AzureScopeItemStateSchema),
}).partial();

const AzureEventHubConfigurationStateSchema = z.object({
  Tier: z.string(),
  PartitionCount: z.number(),
}).partial();

const AzureFlowLogStorageAccountScopeStateSchema = z.object({
  Region: z.string(),
  StorageAccountIds: z.array(z.string()),
}).partial();

const AzureFlowLogsInfrastructureStateSchema = z.object({
  CustomerManaged: z.object({
    StorageAccounts: z.array(AzureFlowLogStorageAccountScopeStateSchema),
  }).partial(),
  AwsManaged: z.object({
    RetentionDays: z.number(),
  }).partial(),
}).partial();

const AzureInfrastructureStateSchema = z.object({
  SubscriptionId: z.string(),
  EventHubs: z.array(AzureEventHubConfigurationStateSchema),
  FlowLogs: AzureFlowLogsInfrastructureStateSchema,
}).partial();

const TelemetryManifestInfrastructureStateSchema = z.object({
  Azure: AzureInfrastructureStateSchema,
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
  Name: z.string().min(1).max(256).regex(
    new RegExp("^[a-zA-Z][a-zA-Z0-9\\-_.]*$"),
  ).describe("The name of the connector.").optional(),
  ConnectorConfiguration: z.object({
    Azure: AzureConnectorConfigurationSchema.describe(
      "The Azure tenant and application the connector authenticates as.",
    ).optional(),
  }).describe("The provider-specific configuration of the connector.")
    .optional(),
  RoleArn: z.string().min(20).max(1011).regex(
    new RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    ),
  ).describe("The ARN of the IAM role the connector uses.").optional(),
  TelemetryManifest: z.object({
    Source: TelemetryManifestSourceSchema.describe("The telemetry sources."),
    Infrastructure: TelemetryManifestInfrastructureSchema.describe(
      "The Azure infrastructure for the telemetry.",
    ).optional(),
  }).describe(
    "Which Azure telemetry the connector collects, and the Azure infrastructure that carries it.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  ConnectorConfiguration: z.object({
    Azure: AzureConnectorConfigurationStateSchema,
  }).partial().optional(),
  RoleArn: z.string().optional(),
  TelemetryManifest: z.object({
    Source: TelemetryManifestSourceStateSchema,
    Infrastructure: TelemetryManifestInfrastructureStateSchema,
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Arn: z.string(),
  Provider: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(256).regex(
    new RegExp("^[a-zA-Z][a-zA-Z0-9\\-_.]*$"),
  ).describe("The name of the connector.").optional(),
  ConnectorConfiguration: z.object({
    Azure: AzureConnectorConfigurationSchema.describe(
      "The Azure tenant and application the connector authenticates as.",
    ).optional(),
  }).describe("The provider-specific configuration of the connector.")
    .optional(),
  RoleArn: z.string().min(20).max(1011).regex(
    new RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    ),
  ).describe("The ARN of the IAM role the connector uses.").optional(),
  TelemetryManifest: z.object({
    Source: TelemetryManifestSourceSchema.describe("The telemetry sources.")
      .optional(),
    Infrastructure: TelemetryManifestInfrastructureSchema.describe(
      "The Azure infrastructure for the telemetry.",
    ).optional(),
  }).describe(
    "Which Azure telemetry the connector collects, and the Azure infrastructure that carries it.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource",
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

/** Swamp extension model for ObservabilityAdmin Connector. Registered at `@swamp/aws/observabilityadmin/connector`. */
export const model = {
  type: "@swamp/aws/observabilityadmin/connector",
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
      description: "ObservabilityAdmin Connector resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ObservabilityAdmin Connector",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ConnectorConfiguration", "Name", "RoleArn"].filter((
          k,
        ) => g[k] === undefined);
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
          "AWS::ObservabilityAdmin::Connector",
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
      description: "Get a ObservabilityAdmin Connector",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ObservabilityAdmin Connector",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ObservabilityAdmin::Connector",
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
      description: "Update a ObservabilityAdmin Connector",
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
          "AWS::ObservabilityAdmin::Connector",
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
          "AWS::ObservabilityAdmin::Connector",
          identifier,
          currentState,
          desiredState,
          ["Name", "ConnectorConfiguration", "RoleArn"],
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
      description: "Delete a ObservabilityAdmin Connector",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ObservabilityAdmin Connector",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ObservabilityAdmin::Connector",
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
      description: "Sync ObservabilityAdmin Connector state from AWS",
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
            "AWS::ObservabilityAdmin::Connector",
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
      description: "List ObservabilityAdmin Connector resources",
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
          "AWS::ObservabilityAdmin::Connector",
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
