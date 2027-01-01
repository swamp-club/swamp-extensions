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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-broker-authorization
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/brokers/authorizations.
 *
 * Instance broker authorizations resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authorizations/{authorizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authorizations/{authorizationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authorizations/{authorizationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authorizations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/brokers/authorizations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}/authorizations/{authorizationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "brokerName": "brokerName",
      "authorizationName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.cache",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].brokerResources",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].brokerResources[].method",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].brokerResources[].clientIds",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].brokerResources[].topics",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].principals",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].principals.attributes",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].principals.clientIds",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].principals.usernames",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].stateStoreResources",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].stateStoreResources[].keyType",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].stateStoreResources[].keys",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorizationPolicies.rules[].stateStoreResources[].method",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BrokerResourceRuleInput = z.object({
  "method": z.string().describe(
    "Give access for a Broker method (i.e., Connect, Subscribe, or Publish). Known values: Connect, Publish, Subscribe.",
  ),
  "clientIds": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection. This subfield may be set if the method is Connect.",
  ).nullish(),
  "topics": z.array(z.string()).describe(
    "A list of topics or topic patterns that match the topics that the clients can publish or subscribe to. This subfield is required if the method is Publish or Subscribe.",
  ).nullish(),
});

const PrincipalDefinitionInput = z.object({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).describe(
    "A list of key-value pairs that match the attributes of the clients. The attributes are case-sensitive and must match the attributes provided by the clients during authentication.",
  ).nullish(),
  "clientIds": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection.",
  ).nullish(),
  "usernames": z.array(z.string()).describe(
    "A list of usernames that match the clients. The usernames are case-sensitive and must match the usernames provided by the clients during authentication.",
  ).nullish(),
});

const StateStoreResourceRuleInput = z.object({
  "keyType": z.string().describe(
    "Allowed keyTypes pattern, string, binary. The key type used for matching, for example pattern tries to match the key to a glob-style pattern and string checks key is equal to value provided in keys. Known values: Pattern, String, Binary.",
  ),
  "keys": z.array(z.string()).describe(
    "Give access to state store keys for the corresponding principals defined. When key type is pattern set glob-style pattern (e.g., '*', 'clients/*').",
  ),
  "method": z.string().describe(
    "Give access for `Read`, `Write` and `ReadWrite` access level. Known values: Read, Write, ReadWrite.",
  ),
});

const AuthorizationRuleInput = z.object({
  "brokerResources": z.array(BrokerResourceRuleInput).describe(
    "Give access to Broker methods and topics.",
  ),
  "principals": PrincipalDefinitionInput.describe(
    "Give access to clients based on the following properties.",
  ),
  "stateStoreResources": z.array(StateStoreResourceRuleInput).describe(
    "Give access to state store resources.",
  ).nullish(),
});

const AuthorizationConfigInput = z.object({
  "cache": z.string().describe(
    "Enable caching of the authorization rules. Known values: Enabled, Disabled.",
  ).nullish(),
  "rules": z.array(AuthorizationRuleInput).describe(
    "The authorization rules to follow. If no rule is set, but Authorization Resource is used that would mean DenyAll.",
  ).nullish(),
});

const BrokerAuthorizationPropertiesInput = z.object({
  "authorizationPolicies": AuthorizationConfigInput.describe(
    "The list of authorization policies supported by the Authorization Resource.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const BrokerResourceRuleCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "clientIds": z.array(z.string()).nullish(),
  "topics": z.array(z.string()).nullish(),
});

const PrincipalDefinitionCreate: z.ZodType = z.object({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).nullish(),
  "clientIds": z.array(z.string()).nullish(),
  "usernames": z.array(z.string()).nullish(),
});

const StateStoreResourceRuleCreate: z.ZodType = z.object({
  "keyType": z.string().nullish(),
  "keys": z.array(z.string()).nullish(),
  "method": z.string().nullish(),
});

const AuthorizationRuleCreate: z.ZodType = z.object({
  "brokerResources": z.array(BrokerResourceRuleCreate).nullish(),
  "principals": PrincipalDefinitionCreate.nullish(),
  "stateStoreResources": z.array(StateStoreResourceRuleCreate).nullish(),
});

const AuthorizationConfigCreate: z.ZodType = z.object({
  "cache": z.string().nullish(),
  "rules": z.array(AuthorizationRuleCreate).nullish(),
});

const BrokerAuthorizationPropertiesCreate: z.ZodType = z.object({
  "authorizationPolicies": AuthorizationConfigCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const BrokerResourceRule = z.looseObject({
  "method": z.string().describe(
    "Give access for a Broker method (i.e., Connect, Subscribe, or Publish).",
  ).nullish(),
  "clientIds": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection. This subfield may be set if the method is Connect.",
  ).nullish(),
  "topics": z.array(z.string()).describe(
    "A list of topics or topic patterns that match the topics that the clients can publish or subscribe to. This subfield is required if the method is Publish or Subscribe.",
  ).nullish(),
});

const PrincipalDefinition = z.looseObject({
  "attributes": z.array(z.record(z.string(), z.string().nullable())).describe(
    "A list of key-value pairs that match the attributes of the clients. The attributes are case-sensitive and must match the attributes provided by the clients during authentication.",
  ).nullish(),
  "clientIds": z.array(z.string()).describe(
    "A list of client IDs that match the clients. The client IDs are case-sensitive and must match the client IDs provided by the clients during connection.",
  ).nullish(),
  "usernames": z.array(z.string()).describe(
    "A list of usernames that match the clients. The usernames are case-sensitive and must match the usernames provided by the clients during authentication.",
  ).nullish(),
});

const StateStoreResourceRule = z.looseObject({
  "keyType": z.string().describe(
    "Allowed keyTypes pattern, string, binary. The key type used for matching, for example pattern tries to match the key to a glob-style pattern and string checks key is equal to value provided in keys.",
  ).nullish(),
  "keys": z.array(z.string()).describe(
    "Give access to state store keys for the corresponding principals defined. When key type is pattern set glob-style pattern (e.g., '*', 'clients/*').",
  ).nullish(),
  "method": z.string().describe(
    "Give access for `Read`, `Write` and `ReadWrite` access level.",
  ).nullish(),
});

const AuthorizationRule = z.looseObject({
  "brokerResources": z.array(BrokerResourceRule).describe(
    "Give access to Broker methods and topics.",
  ).nullish(),
  "principals": PrincipalDefinition.describe(
    "Give access to clients based on the following properties.",
  ).nullish(),
  "stateStoreResources": z.array(StateStoreResourceRule).describe(
    "Give access to state store resources.",
  ).nullish(),
});

const AuthorizationConfig = z.looseObject({
  "cache": z.string().describe("Enable caching of the authorization rules.")
    .nullish(),
  "rules": z.array(AuthorizationRule).describe(
    "The authorization rules to follow. If no rule is set, but Authorization Resource is used that would mean DenyAll.",
  ).nullish(),
});

const BrokerAuthorizationProperties = z.looseObject({
  "authorizationPolicies": AuthorizationConfig.describe(
    "The list of authorization policies supported by the Authorization Resource.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerAuthorizationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Instance broker authorization resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BrokerAuthorizationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BrokerAuthorizationPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "brokerName": z.string().describe("Path parameter brokerName.").optional(),
  "name": z.string().describe(
    "Name of the instance-broker-authorization (path parameter authorizationName).",
  ).optional(),
  "properties": BrokerAuthorizationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/brokers/authorizations. Registered at `@swamp/azure/iotoperations/instance-broker-authorization`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-broker-authorization",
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
        "Microsoft.IoTOperations/instances/brokers/authorizations as last read from Azure",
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
        "A instance-broker-authorization found by list, named from its ARM ID",
      schema: BrokerAuthorizationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-broker-authorization, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the instance-broker-authorization is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BrokerAuthorizationResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-broker-authorization resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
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
