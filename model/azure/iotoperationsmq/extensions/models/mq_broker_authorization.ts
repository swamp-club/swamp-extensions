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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-broker-authorization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/authorization.
 *
 * MQ broker/authorization resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization/{authorizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization/{authorizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization/{authorizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization/{authorizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByBrokerResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/broker/authorization",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}/authorization/{authorizationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "brokerName": "brokerName",
      "authorizationName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceInfoDefinitionInput = z.object({
  "method": z.string().describe(
    "The type of action that the clients can perform on the broker: Connect, Publish or Subscribe. Known values: Connect, Publish, Subscribe.",
  ),
  "topics": z.array(z.string()).describe(
    "A list of topics or topic patterns that match the topics that the clients can publish or subscribe to. This subfield is required if the method is Publish or Subscribe.",
  ).nullish(),
});

const PrincipalDefinitionInput = z.object({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).describe(
    "A list of key-value pairs that match the attributes of the clients. The attributes are case-sensitive and must match the attributes provided by the clients during authentication.",
  ).nullish(),
  "clientids": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection.",
  ).nullish(),
  "usernames": z.array(z.string()).describe(
    "A list of usernames that match the clients. The usernames are case-sensitive and must match the usernames provided by the clients during authentication.",
  ).nullish(),
});

const AuthorizationBasicRuleInput = z.object({
  "brokerResources": z.array(ResourceInfoDefinitionInput).describe(
    "This subfield defines the broker resources that the Basic Rule is applied on.",
  ),
  "principals": PrincipalDefinitionInput.describe(
    "This subfield defines the identities that represent the clients.",
  ),
});

const AuthorizationConfigInput = z.object({
  "enableCache": z.boolean().describe(
    "Enable caching of the authorization rules.",
  ).nullish(),
  "rules": z.array(AuthorizationBasicRuleInput).describe(
    "Authorization Rules to be used. If no rule is set, but Authorization Resource is used that would mean DenyAll.",
  ).nullish(),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ResourceInfoDefinitionCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "topics": z.array(z.string()).nullish(),
});

const PrincipalDefinitionCreate: z.ZodType = z.object({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).nullish(),
  "clientids": z.array(z.string()).nullish(),
  "usernames": z.array(z.string()).nullish(),
});

const AuthorizationBasicRuleCreate: z.ZodType = z.object({
  "brokerResources": z.array(ResourceInfoDefinitionCreate).nullish(),
  "principals": PrincipalDefinitionCreate.nullish(),
});

const AuthorizationConfigCreate: z.ZodType = z.object({
  "enableCache": z.boolean().nullish(),
  "rules": z.array(AuthorizationBasicRuleCreate).nullish(),
});

const BrokerAuthorizationPropertiesCreate: z.ZodType = z.object({
  "authorizationPolicies": AuthorizationConfigCreate.nullish(),
  "listenerRef": z.array(z.string()).nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ResourceInfoDefinitionUpdate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "topics": z.array(z.string()).nullish(),
});

const PrincipalDefinitionUpdate: z.ZodType = z.object({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).nullish(),
  "clientids": z.array(z.string()).nullish(),
  "usernames": z.array(z.string()).nullish(),
});

const AuthorizationBasicRuleUpdate: z.ZodType = z.object({
  "brokerResources": z.array(ResourceInfoDefinitionUpdate).nullish(),
  "principals": PrincipalDefinitionUpdate.nullish(),
});

const AuthorizationConfigUpdate: z.ZodType = z.object({
  "enableCache": z.boolean().nullish(),
  "rules": z.array(AuthorizationBasicRuleUpdate).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "authorizationPolicies": AuthorizationConfigUpdate.nullish(),
  "listenerRef": z.array(z.string()).nullish(),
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

const ResourceInfoDefinition = z.looseObject({
  "method": z.string().describe(
    "The type of action that the clients can perform on the broker: Connect, Publish or Subscribe.",
  ).nullish(),
  "topics": z.array(z.string()).describe(
    "A list of topics or topic patterns that match the topics that the clients can publish or subscribe to. This subfield is required if the method is Publish or Subscribe.",
  ).nullish(),
});

const PrincipalDefinition = z.looseObject({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).describe(
    "A list of key-value pairs that match the attributes of the clients. The attributes are case-sensitive and must match the attributes provided by the clients during authentication.",
  ).nullish(),
  "clientids": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection.",
  ).nullish(),
  "usernames": z.array(z.string()).describe(
    "A list of usernames that match the clients. The usernames are case-sensitive and must match the usernames provided by the clients during authentication.",
  ).nullish(),
});

const AuthorizationBasicRule = z.looseObject({
  "brokerResources": z.array(ResourceInfoDefinition).describe(
    "This subfield defines the broker resources that the Basic Rule is applied on.",
  ).nullish(),
  "principals": PrincipalDefinition.describe(
    "This subfield defines the identities that represent the clients.",
  ).nullish(),
});

const AuthorizationConfig = z.looseObject({
  "enableCache": z.boolean().describe(
    "Enable caching of the authorization rules.",
  ).nullish(),
  "rules": z.array(AuthorizationBasicRule).describe(
    "Authorization Rules to be used. If no rule is set, but Authorization Resource is used that would mean DenyAll.",
  ).nullish(),
});

const BrokerAuthorizationProperties = z.looseObject({
  "authorizationPolicies": AuthorizationConfig.describe(
    "The list of authorization policies supported by the Authorization Resource.",
  ).nullish(),
  "listenerRef": z.array(z.string()).describe(
    "The array of listener Resources it supports.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerAuthorizationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ broker/authorization resource")
    .nullish(),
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
  "properties": BrokerAuthorizationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BrokerAuthorizationPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "brokerName": z.string().describe("Path parameter brokerName.").optional(),
  "name": z.string().describe(
    "Name of the mq-broker-authorization (path parameter authorizationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "authorizationPolicies": AuthorizationConfigInput.describe(
      "The list of authorization policies supported by the Authorization Resource.",
    ).nullish(),
    "listenerRef": z.array(z.string()).describe(
      "The array of listener Resources it supports.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker/authorization. Registered at `@swamp/azure/iotoperationsmq/mq-broker-authorization`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-broker-authorization",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, brokerName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/broker/authorization as last read from Azure",
      schema: BrokerAuthorizationResource,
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
        "A mq-broker-authorization found by list, named from its ARM ID",
      schema: BrokerAuthorizationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-broker-authorization, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BrokerAuthorizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-broker-authorization is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BrokerAuthorizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BrokerAuthorizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-broker-authorization resources; each is stored as an item named from its ARM ID. Operations: listByBrokerResource.",
      arguments: z.object({
        listOperation: z.enum(["listByBrokerResource"]).default(
          "listByBrokerResource",
        )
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
