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

// Auto-generated extension model for @swamp/azure/networksecurity/agent-fabric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/agentFabrics.
 *
 * AgentFabric resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkSecurity/agentFabrics",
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
    "resourceType": "agentFabrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agentFabricName": "name",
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
        "properties.contentInspectionProfile",
        "2026-10-07-preview",
        null,
      ],
      [
        "properties.trustDomain",
        "2026-07-21-preview",
        null,
      ],
      [
        "identity",
        "2026-07-21-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContentInspectionProfileInput = z.object({
  "endpoint": z.string().describe(
    "The HTTPS account endpoint, for example `https://contoso.cognitiveservices.azure.com/`.\nOnly Azure Content Safety account endpoints in the service's supported Azure cloud are\naccepted. Credentials must not be forwarded to other destinations, including redirects.\nRequired together with apiKey in a nonempty request profile, including key rotation.\nChanging the endpoint requires a key for the new account; the stored key is not reused.",
  ).nullish(),
  "apiKey": z.string().meta({ sensitive: true }).describe(
    "The nonempty API key for the specified account. Required together with endpoint in every\nnonempty request profile, even when the endpoint is unchanged. Supplying a different key\nwith the endpoint on PUT rotates the stored credential. A missing key in a nonempty profile\nis rejected without retrieving a saved key or comparing with the saved endpoint to permit omission.\nNull and empty values are rejected, not treated as removal. The key is never returned in\nresource, list, or long-running operation responses.",
  ).nullish(),
});

const AgentFabricPropertiesInput = z.object({
  "defaultPolicyGroups": z.array(z.string()).describe(
    "The default policy groups to apply to all members of this fabric. A fabric without a configured\ninspection connection cannot reference a group containing any ContentInspection policy,\neven when that policy's selectors currently match no traffic.\nFor an existing fabric, compatibility uses the stored configuration when PUT omits\ncontentInspectionProfile or supplies an empty object. Existing legacy fabrics retain their regional\nContent Safety connection, which satisfies the inspection prerequisite without new probes.\nA connection still being validated is not an absent connection. Removing a group\nreference remains allowed, subject to other validation.",
  ).nullish(),
  "contentInspectionProfile": ContentInspectionProfileInput.describe(
    "The connection to the customer's Azure Content Safety account. For a new\nfabric created with API version `2026-10-07-preview` or later, omitting this profile or supplying {}\nrequests no inspection capability and uses no platform-owned account or shared-key fallback.\n\nFor an existing fabric, omitting the profile from PUT, including requests from older clients,\nor supplying {} preserves its customer-owned connection, legacy regional connection, or absence\nof connection. The empty object is a request for no connection change, not a stored replacement\nprofile. Neither omission nor {} removes, probes, or creates a connection or cancels a pending\nconnection update. Other Fabric fields and policy compatibility rules still apply.\nA nonempty request profile requires both endpoint and apiKey, even at the unchanged endpoint.\nPUT can rotate the key or replace the endpoint by supplying the complete pair. Tags- or\nidentity-only PATCH requests cannot change this profile.\n\nExisting legacy fabrics without a profile retain their regional Content Safety endpoint and\nauthentication path. Omission or {} triggers no connection probe, account-management call, key\nretrieval, or credential requirement. Supplying a complete profile explicitly configures a\ncustomer-owned connection; there is no automatic conversion or failed-connection fallback\nto regional credentials.\n\nThe customer owns, pays for, and operates the account. The service does not create, reserve,\nmanage, or delete it. The service validates new or changed endpoint/credential configuration\nand the required Content Safety API before activation; configuration alone does not indicate\nreadiness or active policy enforcement. Unchanged configuration, GET, and list do not trigger\na new validation request. A failed replacement preserves the existing connection and credential,\nincluding a legacy regional connection.",
  ).nullish(),
  "trustDomain": z.string().describe(
    "The trust domain that scopes this fabric's member identities. It is the leading component of\neach member's identity, which takes the form `<trustDomain>/<agentFabricName>/<memberName>`.\nSet at creation and immutable thereafter; when omitted, the shared default trust domain\n`microsoft.agentfabric` is used. Set at create; cannot change.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned.",
  ),
});

const ContentInspectionProfileCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "apiKey": z.string().nullish(),
});

const AgentFabricPropertiesCreate: z.ZodType = z.object({
  "defaultPolicyGroups": z.array(z.string()).nullish(),
  "contentInspectionProfile": ContentInspectionProfileCreate.nullish(),
  "trustDomain": z.string().nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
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

const ContentInspectionProfile = z.looseObject({
  "endpoint": z.string().describe(
    "The HTTPS account endpoint, for example `https://contoso.cognitiveservices.azure.com/`.\nOnly Azure Content Safety account endpoints in the service's supported Azure cloud are\naccepted. Credentials must not be forwarded to other destinations, including redirects.\nRequired together with apiKey in a nonempty request profile, including key rotation.\nChanging the endpoint requires a key for the new account; the stored key is not reused.",
  ).nullish(),
  "apiKey": z.string().meta({ sensitive: true }).describe(
    "The nonempty API key for the specified account. Required together with endpoint in every\nnonempty request profile, even when the endpoint is unchanged. Supplying a different key\nwith the endpoint on PUT rotates the stored credential. A missing key in a nonempty profile\nis rejected without retrieving a saved key or comparing with the saved endpoint to permit omission.\nNull and empty values are rejected, not treated as removal. The key is never returned in\nresource, list, or long-running operation responses.",
  ).nullish(),
});

const AgentFabricProperties = z.looseObject({
  "resourceGuid": z.string().describe(
    "The unique identifier (GUID) assigned to the agent fabric by the resource provider when it is created.",
  ).nullish(),
  "defaultPolicyGroups": z.array(z.string()).describe(
    "The default policy groups to apply to all members of this fabric. A fabric without a configured\ninspection connection cannot reference a group containing any ContentInspection policy,\neven when that policy's selectors currently match no traffic.\nFor an existing fabric, compatibility uses the stored configuration when PUT omits\ncontentInspectionProfile or supplies an empty object. Existing legacy fabrics retain their regional\nContent Safety connection, which satisfies the inspection prerequisite without new probes.\nA connection still being validated is not an absent connection. Removing a group\nreference remains allowed, subject to other validation.",
  ).nullish(),
  "contentInspectionProfile": ContentInspectionProfile.describe(
    "The connection to the customer's Azure Content Safety account. For a new\nfabric created with API version `2026-10-07-preview` or later, omitting this profile or supplying {}\nrequests no inspection capability and uses no platform-owned account or shared-key fallback.\n\nFor an existing fabric, omitting the profile from PUT, including requests from older clients,\nor supplying {} preserves its customer-owned connection, legacy regional connection, or absence\nof connection. The empty object is a request for no connection change, not a stored replacement\nprofile. Neither omission nor {} removes, probes, or creates a connection or cancels a pending\nconnection update. Other Fabric fields and policy compatibility rules still apply.\nA nonempty request profile requires both endpoint and apiKey, even at the unchanged endpoint.\nPUT can rotate the key or replace the endpoint by supplying the complete pair. Tags- or\nidentity-only PATCH requests cannot change this profile.\n\nExisting legacy fabrics without a profile retain their regional Content Safety endpoint and\nauthentication path. Omission or {} triggers no connection probe, account-management call, key\nretrieval, or credential requirement. Supplying a complete profile explicitly configures a\ncustomer-owned connection; there is no automatic conversion or failed-connection fallback\nto regional credentials.\n\nThe customer owns, pays for, and operates the account. The service does not create, reserve,\nmanage, or delete it. The service validates new or changed endpoint/credential configuration\nand the required Content Safety API before activation; configuration alone does not indicate\nreadiness or active policy enforcement. Unchanged configuration, GET, and list do not trigger\na new validation request. A failed replacement preserves the existing connection and credential,\nincluding a legacy regional connection.",
  ).nullish(),
  "trustDomain": z.string().describe(
    "The trust domain that scopes this fabric's member identities. It is the leading component of\neach member's identity, which takes the form `<trustDomain>/<agentFabricName>/<memberName>`.\nSet at creation and immutable thereafter; when omitted, the shared default trust domain\n`microsoft.agentfabric` is used.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
});

const AgentFabric = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the AgentFabric").nullish(),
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
  "properties": AgentFabricProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed service identity assigned to this fabric. The service uses it to reach the\nclusters associated with the fabric on the customer's behalf.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AgentFabricPropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the agent-fabric (path parameter agentFabricName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AgentFabricPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The managed service identity assigned to this fabric. The service uses it to reach the\nclusters associated with the fabric on the customer's behalf.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/agentFabrics. Registered at `@swamp/azure/networksecurity/agent-fabric`. */
export const model = {
  type: "@swamp/azure/networksecurity/agent-fabric",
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
        "Microsoft.NetworkSecurity/agentFabrics as last read from Azure",
      schema: AgentFabric,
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
      description: "A agent-fabric found by list, named from its ARM ID",
      schema: AgentFabric,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the agent-fabric, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AgentFabric",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agent-fabric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AgentFabric",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AgentFabric",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List agent-fabric resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
