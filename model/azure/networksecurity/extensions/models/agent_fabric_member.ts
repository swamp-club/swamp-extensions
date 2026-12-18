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

// Auto-generated extension model for @swamp/azure/networksecurity/agent-fabric-member
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/members.
 *
 * Member resource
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members/{memberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members/{memberName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members/{memberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members/{memberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "agentFabrics/members",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/members/{memberName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agentFabricName": "agentFabricName",
      "memberName": "name",
    },
    "knownApiVersions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
    "fieldVersions": [
      [
        "properties.fqdn",
        "2026-10-07-preview",
        null,
      ],
      [
        "properties.workload.memberGuid",
        "2026-10-07-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkloadBaseInput = z.looseObject({
  "type": z.string().describe(
    "The workload type. Known values: Foundry, ACI, AgentFabricSandbox, AKS. Set at create; cannot change.",
  ),
  "memberGuid": z.string().describe(
    "The unique identifier (GUID) assigned to the member when it is created. For most workload\ntypes this is assigned by the resource provider and is read-only. Starting in API version\n`2026-10-07-preview`, ACI workloads instead supply this value at creation: the ACI resource\nprovider generates the GUID for the sandbox and this field is immutable afterward. Starting in\nAPI version `2026-11-02-preview`, the ACI member resource name is this GUID: the service sets\nmemberGuid from the member name, and a value supplied in the request must match the member name. Set at create; cannot change.",
  ).nullish(),
});

const MemberPropertiesInput = z.object({
  "fqdn": z.string().describe(
    "The customer-provided fully qualified domain name associated with the member.",
  ).nullish(),
  "workload": WorkloadBaseInput.describe(
    "The workload configuration of the member. Set at creation and immutable\nthereafter; to change the workload, delete and recreate the member. Set at create; cannot change.",
  ).nullish(),
});

const AgentIdentityInput = z.object({
  "tenantId": z.string().describe(
    "The Azure tenant ID that owns the agent identity.",
  ),
  "agentId": z.string().describe(
    "The Entra agent ID representing the workload's identity.",
  ),
  "blueprintId": z.string().describe(
    "The Entra agent blueprint ID that this agent identity was instantiated from. The blueprint\ndescribes the agent's declared capabilities and is used to scope the policies applied to the\nworkload.",
  ).nullish(),
});

const AksWorkloadReferenceInput = z.object({
  "apiVersion": z.string().describe(
    "The API group and version of the workload, for example `apps/v1`.",
  ),
  "kind": z.string().describe(
    "The kind of the workload, for example `Deployment`.",
  ),
  "namespace": z.string().describe("The namespace the workload runs in."),
  "name": z.string().describe("The name of the workload."),
});

const AksWorkloadPortMappingInput = z.object({
  "name": z.string().describe("The name of the port mapping."),
  "servicePort": z.number().int().describe("The port exposed by the service."),
  "protocol": z.string().describe("The network protocol used by the endpoint."),
  "targetPort": z.number().int().describe(
    "The port on the workload targeted by the service.",
  ),
});

const AgentFabricSandboxEndpointInput = z.object({
  "name": z.string().describe("The name of the endpoint."),
  "port": z.number().int().describe("The port the endpoint listens on."),
  "servicePort": z.number().int().describe("The port exposed by the service."),
  "protocol": z.string().describe("The network protocol used by the endpoint."),
  "targetPort": z.number().int().describe(
    "The port on the workload targeted by the service.",
  ),
});

const AgentFabricSandboxImageInput = z.object({
  "uri": z.string().describe(
    "The image reference URI (e.g., registry/repository:tag).",
  ),
  "digest": z.string().describe(
    "The image content digest used to pin an exact image version.",
  ).nullish(),
  "pullPolicy": z.string().describe(
    "The policy controlling when the image is pulled. Known values: Always, IfNotPresent.",
  ).nullish(),
});

const AgentFabricSandboxResourcesInput = z.object({
  "cpu": z.string().describe("The amount of CPU to allocate to the workload."),
  "memory": z.string().describe(
    "The amount of memory to allocate to the workload.",
  ),
  "disk": z.string().describe("The amount of disk to allocate to the workload.")
    .nullish(),
});

const FoundryWorkloadCreate: z.ZodType = z.object({
  "type": z.literal("Foundry"),
  "memberGuid": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const AgentIdentityCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "agentId": z.string().nullish(),
  "blueprintId": z.string().nullish(),
});

const AciWorkloadCreate: z.ZodType = z.object({
  "type": z.literal("ACI"),
  "memberGuid": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "agentIdentity": AgentIdentityCreate.nullish(),
  "workloadId": z.string().nullish(),
});

const AksWorkloadReferenceCreate: z.ZodType = z.object({
  "apiVersion": z.string().nullish(),
  "kind": z.string().nullish(),
  "namespace": z.string().nullish(),
  "name": z.string().nullish(),
});

const AksWorkloadPortMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "servicePort": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "targetPort": z.number().int().nullish(),
});

const AksWorkloadCreate: z.ZodType = z.object({
  "type": z.literal("AKS"),
  "memberGuid": z.string().nullish(),
  "clusterAssociationId": z.string().nullish(),
  "clusterResourceId": z.string().nullish(),
  "workload": AksWorkloadReferenceCreate.nullish(),
  "endpoints": z.array(AksWorkloadPortMappingCreate).nullish(),
});

const AgentFabricSandboxImageCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "digest": z.string().nullish(),
  "pullPolicy": z.string().nullish(),
});

const AgentFabricSandboxResourcesCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
  "disk": z.string().nullish(),
});

const AgentFabricSandboxEndpointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "port": z.number().int().nullish(),
  "servicePort": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "targetPort": z.number().int().nullish(),
});

const AgentFabricSandboxWorkloadCreate: z.ZodType = z.object({
  "type": z.literal("AgentFabricSandbox"),
  "memberGuid": z.string().nullish(),
  "image": AgentFabricSandboxImageCreate.nullish(),
  "resources": AgentFabricSandboxResourcesCreate.nullish(),
  "agentIdentity": AgentIdentityCreate.nullish(),
  "endpoints": z.array(AgentFabricSandboxEndpointCreate).nullish(),
  "domain": z.string().nullish(),
});

const WorkloadBaseCreate: z.ZodType = z.union([
  FoundryWorkloadCreate,
  AciWorkloadCreate,
  AksWorkloadCreate,
  AgentFabricSandboxWorkloadCreate,
  z.object({
    "type": z.string().nullish(),
    "memberGuid": z.string().nullish(),
  }),
]);

const MemberPropertiesCreate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "workload": WorkloadBaseCreate.nullish(),
});

const MemberUpdatePropertiesUpdate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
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

const WorkloadBase = z.looseObject({
  "type": z.string().describe("The workload type.").nullish(),
  "workloadIdBefore20261102": z.string().describe(
    "The unique identifier assigned to the workload by the resource provider.",
  ).nullish(),
  "memberGuid": z.string().describe(
    "The unique identifier (GUID) assigned to the member when it is created. For most workload\ntypes this is assigned by the resource provider and is read-only. Starting in API version\n`2026-10-07-preview`, ACI workloads instead supply this value at creation: the ACI resource\nprovider generates the GUID for the sandbox and this field is immutable afterward. Starting in\nAPI version `2026-11-02-preview`, the ACI member resource name is this GUID: the service sets\nmemberGuid from the member name, and a value supplied in the request must match the member name.",
  ).nullish(),
});

const MemberProperties = z.looseObject({
  "fqdn": z.string().describe(
    "The customer-provided fully qualified domain name associated with the member.",
  ).nullish(),
  "workload": WorkloadBase.describe(
    "The workload configuration of the member. Set at creation and immutable\nthereafter; to change the workload, delete and recreate the member.",
  ).nullish(),
  "spiffeId": z.string().describe(
    "The SPIFFE ID that identifies this member's workload identity, system-assigned by the service\nat creation time. It takes the form `spiffe://<trustDomain>/<agentFabricName>/<memberName>`,\nusing the owning fabric's trust domain (or the default `microsoft.agentfabric` when unset), with\nall segments lower-cased to conform to the SPIFFE ID scheme. Read-only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const Member = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Member").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": MemberProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MemberPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MemberUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "agentFabricName": z.string().describe("Path parameter agentFabricName.")
    .optional(),
  "name": z.string().describe(
    "Name of the agent-fabric-member (path parameter memberName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "fqdn": z.string().describe(
      "The customer-provided fully qualified domain name associated with the member.",
    ).nullish(),
    "workload": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("Foundry"),
        z.literal("ACI"),
        z.literal("AKS"),
        z.literal("AgentFabricSandbox"),
      ]).describe(
        "The workload type. Known values: Foundry, ACI, AgentFabricSandbox, AKS. Set at create; cannot change.",
      ).nullish(),
      "memberGuid": z.string().describe(
        "The unique identifier (GUID) assigned to the member when it is created. For most workload\ntypes this is assigned by the resource provider and is read-only. Starting in API version\n`2026-10-07-preview`, ACI workloads instead supply this value at creation: the ACI resource\nprovider generates the GUID for the sandbox and this field is immutable afterward. Starting in\nAPI version `2026-11-02-preview`, the ACI member resource name is this GUID: the service sets\nmemberGuid from the member name, and a value supplied in the request must match the member name. Set at create; cannot change.",
      ).nullish(),
      "resourceId": z.string().describe(
        "The Azure Resource Manager resource ID of the Foundry resource.",
      ).nullish(),
      "agentIdentity": AgentIdentityInput.describe(
        "The Entra agent identity associated with the workload.",
      ).nullish(),
      "workloadId": z.string().describe(
        "The human-readable name of the ACI sandbox. The ACI resource provider supplies it at creation.\nIt must be unique within the agent fabric and cannot be changed after the member is created.\nThe member resource name is the sandbox GUID, not this name. Set at create; cannot change.",
      ).nullish(),
      "clusterAssociationId": z.string().describe(
        "The Azure Resource Manager resource ID of the cluster association through which this member's workload is enrolled.",
      ).nullish(),
      "clusterResourceId": z.string().describe(
        "The Azure Resource Manager resource ID of the managed cluster that hosts the workload.",
      ).nullish(),
      "workload": AksWorkloadReferenceInput.describe(
        "The Kubernetes workload enrolled as this member. Reported when the workload is discovered in the enrolled cluster; member identity derives from the fabric and member name alone.",
      ).nullish(),
      "endpoints": z.union([
        z.array(AksWorkloadPortMappingInput),
        z.array(AgentFabricSandboxEndpointInput),
      ]).describe("The network endpoints exposed by the workload.").nullish(),
      "image": AgentFabricSandboxImageInput.describe(
        "The container image to run for the workload.",
      ).nullish(),
      "resources": AgentFabricSandboxResourcesInput.describe(
        "The compute resources allocated to the workload.",
      ).nullish(),
      "domain": z.string().describe(
        "The resolvable DNS name assigned to the workload.",
      ).nullish(),
    }).describe(
      "The workload configuration of the member. Set at creation and immutable\nthereafter; to change the workload, delete and recreate the member. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/members. Registered at `@swamp/azure/networksecurity/agent-fabric-member`. */
export const model = {
  type: "@swamp/azure/networksecurity/agent-fabric-member",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkSecurity/agentFabrics/members as last read from Azure",
      schema: Member,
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
      description: "A agent-fabric-member found by list, named from its ARM ID",
      schema: Member,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the agent-fabric-member, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Member",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agent-fabric-member is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Member",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Member",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List agent-fabric-member resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
          .describe("Which list operation to call"),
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
