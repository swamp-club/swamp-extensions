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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-project-application-agent-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/projects/applications/agentDeployments.
 *
 * Agent Deployment resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments",
    "lro": false,
    "query": [
      {
        "arg": "count",
        "wire": "count",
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
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}/start",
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
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}/stop",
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
    "resourceType": "accounts/projects/applications/agentDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/applications/{appName}/agentDeployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "projectName": "projectName",
      "appName": "appName",
      "deploymentName": "name",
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

const AgentProtocolVersionInput = z.object({
  "protocol": z.string().describe(
    "The protocol used by the agent/exposed by a deployment. Known values: Agent, A2A, Responses.",
  ).nullish(),
  "version": z.string().nullable().describe("The version of the protocol.")
    .nullish(),
});

const VersionedAgentReferenceInput = z.object({
  "agentId": z.string().nullable().describe(
    "Gets the agent's unique identifier within the organization (subscription).",
  ).nullish(),
  "agentName": z.string().nullable().describe(
    "Gets the agent's name (unique within the project/app).",
  ).nullish(),
  "agentVersion": z.string().nullable().describe(
    "Gets the agent's version (unique for each agent lineage).",
  ).nullish(),
});

const AgentDeploymentPropertiesInput = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "displayName": z.string().nullable().describe(
    "Gets or sets the display name of the deployment.",
  ).nullish(),
  "deploymentId": z.string().nullable().describe(
    "Gets or sets the unique identifier of the deployment.",
  ).nullish(),
  "state": z.string().nullable().describe(
    "Gets or sets the current operational state of the deployment (and, intrinsically, of the comprising agents).",
  ).nullish(),
  "protocols": z.array(AgentProtocolVersionInput).nullable().describe(
    "Gets or sets the supported protocol types and versions exposed by this deployment.",
  ).nullish(),
  "agents": z.array(VersionedAgentReferenceInput).nullable().describe(
    "Returns a flat list of agent:version deployed in this deployment.",
  ).nullish(),
  "deploymentType": z.string().describe(
    "Gets or sets the type of deployment for the agent. Known values: Managed, Hosted, Custom.",
  ),
});

const AgentProtocolVersionCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "version": z.string().nullable().nullish(),
});

const VersionedAgentReferenceCreate: z.ZodType = z.object({
  "agentId": z.string().nullable().nullish(),
  "agentName": z.string().nullable().nullish(),
  "agentVersion": z.string().nullable().nullish(),
});

const ManagedAgentDeploymentCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "deploymentId": z.string().nullable().nullish(),
  "state": z.string().nullable().nullish(),
  "protocols": z.array(AgentProtocolVersionCreate).nullable().nullish(),
  "agents": z.array(VersionedAgentReferenceCreate).nullable().nullish(),
  "deploymentType": z.literal("Managed"),
});

const HostedAgentDeploymentCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "deploymentId": z.string().nullable().nullish(),
  "state": z.string().nullable().nullish(),
  "protocols": z.array(AgentProtocolVersionCreate).nullable().nullish(),
  "agents": z.array(VersionedAgentReferenceCreate).nullable().nullish(),
  "deploymentType": z.literal("Hosted"),
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
});

const AgentDeploymentPropertiesCreate: z.ZodType = z.union([
  ManagedAgentDeploymentCreate,
  HostedAgentDeploymentCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
    "displayName": z.string().nullable().nullish(),
    "deploymentId": z.string().nullable().nullish(),
    "state": z.string().nullable().nullish(),
    "protocols": z.array(AgentProtocolVersionCreate).nullable().nullish(),
    "agents": z.array(VersionedAgentReferenceCreate).nullable().nullish(),
    "deploymentType": z.string().nullish(),
  }),
]);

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

const AgentProtocolVersion = z.looseObject({
  "protocol": z.string().describe(
    "The protocol used by the agent/exposed by a deployment.",
  ).nullish(),
  "version": z.string().nullable().describe("The version of the protocol.")
    .nullish(),
});

const VersionedAgentReference = z.looseObject({
  "agentId": z.string().nullable().describe(
    "Gets the agent's unique identifier within the organization (subscription).",
  ).nullish(),
  "agentName": z.string().nullable().describe(
    "Gets the agent's name (unique within the project/app).",
  ).nullish(),
  "agentVersion": z.string().nullable().describe(
    "Gets the agent's version (unique for each agent lineage).",
  ).nullish(),
});

const AgentDeploymentProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "displayName": z.string().nullable().describe(
    "Gets or sets the display name of the deployment.",
  ).nullish(),
  "deploymentId": z.string().nullable().describe(
    "Gets or sets the unique identifier of the deployment.",
  ).nullish(),
  "state": z.string().nullable().describe(
    "Gets or sets the current operational state of the deployment (and, intrinsically, of the comprising agents).",
  ).nullish(),
  "protocols": z.array(AgentProtocolVersion).nullable().describe(
    "Gets or sets the supported protocol types and versions exposed by this deployment.",
  ).nullish(),
  "agents": z.array(VersionedAgentReference).nullable().describe(
    "Returns a flat list of agent:version deployed in this deployment.",
  ).nullish(),
  "deploymentType": z.string().describe(
    "Gets or sets the type of deployment for the agent.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the agent deployment.",
  ).nullish(),
});

const AgentDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the deployment associated with the Cognitive Services Account",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgentDeploymentProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AgentDeploymentPropertiesCreate.nullish(),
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
  "appName": z.string().describe("Path parameter appName.").optional(),
  "name": z.string().describe(
    "Name of the account-project-application-agent-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": AgentDeploymentPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/projects/applications/agentDeployments. Registered at `@swamp/azure/cognitiveservices/account-project-application-agent-deployment`. */
export const model = {
  type:
    "@swamp/azure/cognitiveservices/account-project-application-agent-deployment",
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
        "Microsoft.CognitiveServices/accounts/projects/applications/agentDeployments as last read from Azure",
      schema: AgentDeployment,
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
        "A account-project-application-agent-deployment found by list, named from its ARM ID",
      schema: AgentDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-project-application-agent-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an Agent Deployment by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-project-application-agent-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Agent Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-project-application-agent-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "count": z.number().int().describe(
          "Number of agent deployments to be retrieved in a page of results.",
        ).optional(),
        "$skipToken": z.string().describe("Continuation token for pagination.")
          .optional(),
        "names": z.array(z.string()).describe(
          "Names of agent deployments to retrieve.",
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
    "start": {
      description: "Starts an Agent Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops an Agent Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
