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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-connection-rai-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections/raiPolicies.
 *
 * Azure OpenAI Content Filters resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/raiPolicies/{raiPolicyName}",
    "lro": true,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/raiPolicies/{raiPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/raiPolicies/{raiPolicyName}",
    "lro": true,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/raiPolicies",
    "lro": false,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/connections/raiPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/raiPolicies/{raiPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "connectionName": "connectionName",
      "raiPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.basePolicyName",
        "2025-12-01",
        null,
      ],
      [
        "properties.completionBlocklists",
        "2025-12-01",
        null,
      ],
      [
        "properties.completionBlocklists[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.completionBlocklists[].blocklistName",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters[].allowedContentLevel",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters[].enabled",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.contentFilters[].source",
        "2025-12-01",
        null,
      ],
      [
        "properties.mode",
        "2025-12-01",
        null,
      ],
      [
        "properties.promptBlocklists",
        "2025-12-01",
        null,
      ],
      [
        "properties.promptBlocklists[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.promptBlocklists[].blocklistName",
        "2025-12-01",
        null,
      ],
      [
        "properties.type",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RaiBlocklistConfigInput = z.object({
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "blocklistName": z.string().describe("Name of ContentFilter.").nullish(),
});

const RaiPolicyContentFilterInput = z.object({
  "allowedContentLevel": z.string().describe(
    "Level at which content is filtered. Known values: Low, Medium, High.",
  ).nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "enabled": z.boolean().describe("If the ContentFilter is enabled.").nullish(),
  "name": z.string().describe("Name of ContentFilter.").nullish(),
  "source": z.string().describe(
    "Content source to apply the Content Filters. Known values: Prompt, Completion.",
  ).nullish(),
});

const RaiPolicyPropertiesInput = z.object({
  "basePolicyName": z.string().describe("Name of the base Content Filters.")
    .nullish(),
  "completionBlocklists": z.array(RaiBlocklistConfigInput).nullish(),
  "contentFilters": z.array(RaiPolicyContentFilterInput).nullish(),
  "mode": z.string().describe(
    "Content Filters mode. Known values: Default, Deferred, Blocking.",
  ).nullish(),
  "promptBlocklists": z.array(RaiBlocklistConfigInput).nullish(),
  "type": z.string().describe(
    "Content Filters policy type. Known values: UserManaged, SystemManaged.",
  ).nullish(),
});

const RaiBlocklistConfigCreate: z.ZodType = z.object({
  "blocking": z.boolean().nullish(),
  "blocklistName": z.string().nullish(),
});

const RaiPolicyContentFilterCreate: z.ZodType = z.object({
  "allowedContentLevel": z.string().nullish(),
  "blocking": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
  "name": z.string().nullish(),
  "source": z.string().nullish(),
});

const RaiPolicyPropertiesCreate: z.ZodType = z.object({
  "basePolicyName": z.string().nullish(),
  "completionBlocklists": z.array(RaiBlocklistConfigCreate).nullish(),
  "contentFilters": z.array(RaiPolicyContentFilterCreate).nullish(),
  "mode": z.string().nullish(),
  "promptBlocklists": z.array(RaiBlocklistConfigCreate).nullish(),
  "type": z.string().nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const RaiBlocklistConfig = z.looseObject({
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "blocklistName": z.string().describe("Name of ContentFilter.").nullish(),
});

const RaiPolicyContentFilter = z.looseObject({
  "allowedContentLevel": z.string().describe(
    "Level at which content is filtered.",
  ).nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "enabled": z.boolean().describe("If the ContentFilter is enabled.").nullish(),
  "name": z.string().describe("Name of ContentFilter.").nullish(),
  "source": z.string().describe("Content source to apply the Content Filters.")
    .nullish(),
});

const RaiPolicyProperties = z.looseObject({
  "basePolicyName": z.string().describe("Name of the base Content Filters.")
    .nullish(),
  "completionBlocklists": z.array(RaiBlocklistConfig).nullish(),
  "contentFilters": z.array(RaiPolicyContentFilter).nullish(),
  "mode": z.string().describe("Content Filters mode.").nullish(),
  "promptBlocklists": z.array(RaiBlocklistConfig).nullish(),
  "type": z.string().describe("Content Filters policy type.").nullish(),
});

const RaiPolicyPropertiesBasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Rai Policy.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RaiPolicyProperties.describe(
    "Azure OpenAI Content Filters properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RaiPolicyPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "connectionName": z.string().describe("Path parameter connectionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-connection-rai-policy (path parameter raiPolicyName).",
  ).optional(),
  "properties": RaiPolicyPropertiesInput.describe(
    "Azure OpenAI Content Filters properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections/raiPolicies. Registered at `@swamp/azure/machinelearningservices/workspace-connection-rai-policy`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-connection-rai-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.MachineLearningServices/workspaces/connections/raiPolicies as last read from Azure",
      schema: RaiPolicyPropertiesBasicResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A workspace-connection-rai-policy found by list, named from its ARM ID",
      schema: RaiPolicyPropertiesBasicResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-connection-rai-policy, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description:
        "Gets the specified Content Filters associated with the Azure OpenAI connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-connection-rai-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified Content Filters associated with the Azure OpenAI connection.",
      arguments: z.object({
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-connection-rai-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
