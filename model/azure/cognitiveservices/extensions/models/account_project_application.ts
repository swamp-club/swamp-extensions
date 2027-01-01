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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-project-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/projects/applications.
 *
 * Agent Application resource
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications",
    "lro": false,
    "query": [
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "names",
        "wire": "names",
      },
      {
        "arg": "searchText",
        "wire": "searchText",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "orderByAsc",
        "wire": "orderByAsc",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "listAgents": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}/listAgents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}/enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}/disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/projects/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "projectName": "projectName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AgentReferencePropertiesInput = z.object({
  "agentId": z.string().nullable().describe(
    "Gets the agent's unique identifier within the organization (subscription).",
  ).nullish(),
  "agentName": z.string().nullable().describe(
    "Gets the agent's name (unique within the project/app).",
  ).nullish(),
});

const AssignedIdentityInput = z.object({
  "kind": z.string().describe(
    "Specifies the kind of Entra identity described by this object. Known values: AgentBlueprint, AgentInstance, AgenticUser, Managed, None.",
  ),
  "type": z.string().describe(
    "Enumeration of identity types, from the perspective of management. Known values: System, User, None.",
  ),
  "clientId": z.string().describe("The client ID of the identity."),
  "principalId": z.string().describe("The principal ID of the identity."),
  "tenantId": z.string().describe("The tenant ID of the identity."),
  "subject": z.string().nullable().describe(
    "The subject of this identity assignment.",
  ).nullish(),
});

const ApplicationAuthorizationPolicyInput = z.looseObject({
  "type": z.string().describe(
    "Authorization scheme type. Known values: Default, OrganizationScope, Channels, Custom.",
  ),
});

const TrafficRoutingRuleInput = z.object({
  "ruleId": z.string().nullable().describe(
    "The identifier of this traffic routing rule.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "A user-provided description for this traffic routing rule.",
  ).nullish(),
  "deploymentId": z.string().nullable().describe(
    "The unique identifier of the deployment to which traffic is routed by this rule.",
  ).nullish(),
  "trafficPercentage": z.number().int().describe(
    "Gets or sets the percentage of traffic allocated to this instance.",
  ).nullish(),
});

const ApplicationTrafficRoutingPolicyInput = z.object({
  "protocol": z.string().describe(
    "Methodology used to route traffic to the application's deployments. Known values: FixedRatio.",
  ).nullish(),
  "rules": z.array(TrafficRoutingRuleInput).nullable().describe(
    "Gets or sets the collection of traffic routing rules.",
  ).nullish(),
});

const AgenticApplicationPropertiesInput = z.object({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "displayName": z.string().nullable().describe(
    "The display name of the application.",
  ).nullish(),
  "baseUrl": z.string().nullable().describe(
    "The application's dedicated invocation endpoint.",
  ).nullish(),
  "agents": z.array(AgentReferencePropertiesInput).nullable().describe(
    "The list of agent definitions comprising this application, returned as references to the objects under the parent project; use this to obtain a flat list of all agent-version pairs represented by this application.",
  ).nullish(),
  "agentIdentityBlueprint": AssignedIdentityInput.nullable().describe(
    "The EntraId Agentic Blueprint of the application.",
  ).nullish(),
  "defaultInstanceIdentity": AssignedIdentityInput.nullable().describe(
    "The (default) agent instance identity of the application.",
  ).nullish(),
  "authorizationPolicy": ApplicationAuthorizationPolicyInput.nullable()
    .describe(
      "Gets or sets the authorization policy associated with this agentic application instance.",
    ).nullish(),
  "trafficRoutingPolicy": ApplicationTrafficRoutingPolicyInput.nullable()
    .describe(
      "Gets or sets the traffic routing policy for the application's deployments.",
    ).nullish(),
});

const AgentReferencePropertiesCreate: z.ZodType = z.object({
  "agentId": z.string().nullable().nullish(),
  "agentName": z.string().nullable().nullish(),
});

const AssignedIdentityCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "type": z.string().nullish(),
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "subject": z.string().nullable().nullish(),
});

const RoleBasedBuiltInAuthorizationPolicyCreate: z.ZodType = z.object({
  "type": z.literal("Default"),
});

const OrganizationSharedBuiltInAuthorizationPolicyCreate: z.ZodType = z.object({
  "type": z.literal("OrganizationScope"),
});

const ChannelsBuiltInAuthorizationPolicyCreate: z.ZodType = z.object({
  "type": z.literal("Channels"),
});

const ApplicationAuthorizationPolicyCreate: z.ZodType = z.union([
  RoleBasedBuiltInAuthorizationPolicyCreate,
  OrganizationSharedBuiltInAuthorizationPolicyCreate,
  ChannelsBuiltInAuthorizationPolicyCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TrafficRoutingRuleCreate: z.ZodType = z.object({
  "ruleId": z.string().nullable().nullish(),
  "description": z.string().nullable().nullish(),
  "deploymentId": z.string().nullable().nullish(),
  "trafficPercentage": z.number().int().nullish(),
});

const ApplicationTrafficRoutingPolicyCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "rules": z.array(TrafficRoutingRuleCreate).nullable().nullish(),
});

const AgenticApplicationPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "baseUrl": z.string().nullable().nullish(),
  "agents": z.array(AgentReferencePropertiesCreate).nullable().nullish(),
  "agentIdentityBlueprint": AssignedIdentityCreate.nullable().nullish(),
  "defaultInstanceIdentity": AssignedIdentityCreate.nullable().nullish(),
  "authorizationPolicy": ApplicationAuthorizationPolicyCreate.nullable()
    .nullish(),
  "trafficRoutingPolicy": ApplicationTrafficRoutingPolicyCreate.nullable()
    .nullish(),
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

const AgentReferenceProperties = z.looseObject({
  "agentId": z.string().nullable().describe(
    "Gets the agent's unique identifier within the organization (subscription).",
  ).nullish(),
  "agentName": z.string().nullable().describe(
    "Gets the agent's name (unique within the project/app).",
  ).nullish(),
});

const AssignedIdentity = z.looseObject({
  "kind": z.string().describe(
    "Specifies the kind of Entra identity described by this object.",
  ).nullish(),
  "type": z.string().describe(
    "Enumeration of identity types, from the perspective of management.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the identity.").nullish(),
  "principalId": z.string().describe("The principal ID of the identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of the identity.").nullish(),
  "subject": z.string().nullable().describe(
    "The subject of this identity assignment.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Represents the provisioning state of an identity resource.",
  ).nullish(),
});

const ApplicationAuthorizationPolicy = z.looseObject({
  "type": z.string().describe("Authorization scheme type.").nullish(),
});

const TrafficRoutingRule = z.looseObject({
  "ruleId": z.string().nullable().describe(
    "The identifier of this traffic routing rule.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "A user-provided description for this traffic routing rule.",
  ).nullish(),
  "deploymentId": z.string().nullable().describe(
    "The unique identifier of the deployment to which traffic is routed by this rule.",
  ).nullish(),
  "trafficPercentage": z.number().int().describe(
    "Gets or sets the percentage of traffic allocated to this instance.",
  ).nullish(),
});

const ApplicationTrafficRoutingPolicy = z.looseObject({
  "protocol": z.string().describe(
    "Methodology used to route traffic to the application's deployments.",
  ).nullish(),
  "rules": z.array(TrafficRoutingRule).nullable().describe(
    "Gets or sets the collection of traffic routing rules.",
  ).nullish(),
});

const AgenticApplicationProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "displayName": z.string().nullable().describe(
    "The display name of the application.",
  ).nullish(),
  "baseUrl": z.string().nullable().describe(
    "The application's dedicated invocation endpoint.",
  ).nullish(),
  "agents": z.array(AgentReferenceProperties).nullable().describe(
    "The list of agent definitions comprising this application, returned as references to the objects under the parent project; use this to obtain a flat list of all agent-version pairs represented by this application.",
  ).nullish(),
  "agentIdentityBlueprint": AssignedIdentity.nullable().describe(
    "The EntraId Agentic Blueprint of the application.",
  ).nullish(),
  "defaultInstanceIdentity": AssignedIdentity.nullable().describe(
    "The (default) agent instance identity of the application.",
  ).nullish(),
  "authorizationPolicy": ApplicationAuthorizationPolicy.nullable().describe(
    "Gets or sets the authorization policy associated with this agentic application instance.",
  ).nullish(),
  "trafficRoutingPolicy": ApplicationTrafficRoutingPolicy.nullable().describe(
    "Gets or sets the traffic routing policy for the application's deployments.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the application.",
  ).nullish(),
  "isEnabled": z.boolean().describe("Enabledstate of the application.")
    .nullish(),
});

const AgentApplication = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name for the Agent Application.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgenticApplicationProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AgenticApplicationPropertiesCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the account-project-application (path parameter name).",
  ).optional(),
  "properties": AgenticApplicationPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/projects/applications. Registered at `@swamp/azure/cognitiveservices/account-project-application`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-project-application",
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
        "Microsoft.CognitiveServices/accounts/projects/applications as last read from Azure",
      schema: AgentApplication,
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
        "A account-project-application found by list, named from its ARM ID",
      schema: AgentApplication,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-project-application, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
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
      description: "Gets an Agent Application by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-project-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Agent Application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-project-application resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "count": z.number().int().describe(
          "Number of agent applications to be retrieved in a page of results.",
        ).optional(),
        "$skip": z.number().int().describe(
          "Number of agent applications to skip.",
        ).optional(),
        "$skipToken": z.string().describe("Continuation token for pagination.")
          .optional(),
        "names": z.array(z.string()).describe(
          "Names of agent applications to retrieve.",
        ).optional(),
        "searchText": z.string().describe(
          "Search text for filtering agent applications.",
        ).optional(),
        "orderBy": z.string().describe("Field to order by.").optional(),
        "orderByAsc": z.boolean().describe(
          "Whether to order in ascending order.",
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
    "listAgents": {
      description: "Lists agents for an Agent Application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAgents"],
          "listAgents",
          args,
          false,
        ),
    },
    "enable": {
      description: "Enables an Agent Application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
    "disable": {
      description: "Disables an Agent Application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
  },
};
