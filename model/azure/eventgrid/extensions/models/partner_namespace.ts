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

// Auto-generated extension model for @swamp/azure/eventgrid/partner-namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/partnerNamespaces.
 *
 * EventGrid Partner Namespace.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/partnerNamespaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "listSharedAccessKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "partnerNamespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "partnerNamespaceName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "tags",
        "2022-06-15",
        null,
      ],
      [
        "location",
        "2022-06-15",
        null,
      ],
      [
        "properties",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerRegistrationFullyQualifiedId",
        "2022-06-15",
        null,
      ],
      [
        "properties.minimumTlsVersionAllowed",
        "2025-02-15",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-06-15",
        null,
      ],
      [
        "properties.inboundIpRules",
        "2022-06-15",
        null,
      ],
      [
        "properties.inboundIpRules[].ipMask",
        "2022-06-15",
        null,
      ],
      [
        "properties.inboundIpRules[].action",
        "2022-06-15",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicRoutingMode",
        "2022-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InboundIpRuleInput = z.object({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask. Known values: Allow.",
  ).nullish(),
});

const PartnerNamespacePropertiesInput = z.object({
  "partnerRegistrationFullyQualifiedId": z.string().describe(
    "The fully qualified ARM Id of the partner registration that should be associated with this partner namespace. This takes the following format:\n/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerRegistrations/{partnerRegistrationName}.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this partner namespace Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PartnerNamespaceProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRuleInput).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the partner namespace.",
  ).nullish(),
  "partnerTopicRoutingMode": z.string().describe(
    "This determines if events published to this partner namespace should use the source attribute in the event payload\nor use the channel name in the header when matching to the partner topic. If none is specified, source attribute routing will be used to match the partner topic. Known values: SourceEventAttribute, ChannelNameHeader.",
  ).nullish(),
});

const InboundIpRuleCreate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const PartnerNamespacePropertiesCreate: z.ZodType = z.object({
  "partnerRegistrationFullyQualifiedId": z.string().nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleCreate).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "partnerTopicRoutingMode": z.string().nullish(),
});

const InboundIpRuleUpdate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const PartnerNamespaceUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleUpdate).nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection connection.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

const InboundIpRule = z.looseObject({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask.",
  ).nullish(),
});

const PartnerNamespaceProperties = z.looseObject({
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the partner namespace.",
  ).nullish(),
  "partnerRegistrationFullyQualifiedId": z.string().describe(
    "The fully qualified ARM Id of the partner registration that should be associated with this partner namespace. This takes the following format:\n/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerRegistrations/{partnerRegistrationName}.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this partner namespace",
  ).nullish(),
  "endpoint": z.string().describe("Endpoint for the partner namespace.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PartnerNamespaceProperties.InboundIpRules" />',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRule).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the partner namespace.",
  ).nullish(),
  "partnerTopicRoutingMode": z.string().describe(
    "This determines if events published to this partner namespace should use the source attribute in the event payload\nor use the channel name in the header when matching to the partner topic. If none is specified, source attribute routing will be used to match the partner topic.",
  ).nullish(),
});

const PartnerNamespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the partner namespace.").nullish(),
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
  "properties": PartnerNamespaceProperties.describe(
    "Properties of the Partner Namespace.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PartnerNamespacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PartnerNamespaceUpdateParameterPropertiesUpdate.nullish(),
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
    "Name of the partner-namespace (path parameter partnerNamespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "partnerRegistrationFullyQualifiedId": z.string().describe(
      "The fully qualified ARM Id of the partner registration that should be associated with this partner namespace. This takes the following format:\n/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerRegistrations/{partnerRegistrationName}.",
    ).nullish(),
    "minimumTlsVersionAllowed": z.string().describe(
      "Minimum TLS version of the publisher allowed to publish to this partner namespace Known values: 1.0, 1.1, 1.2, 1.3.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PartnerNamespaceProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
    ).nullish(),
    "inboundIpRules": z.array(InboundIpRuleInput).describe(
      "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the partner namespace.",
    ).nullish(),
    "partnerTopicRoutingMode": z.string().describe(
      "This determines if events published to this partner namespace should use the source attribute in the event payload\nor use the channel name in the header when matching to the partner topic. If none is specified, source attribute routing will be used to match the partner topic. Known values: SourceEventAttribute, ChannelNameHeader.",
    ).nullish(),
  }).describe("Properties of the Partner Namespace.").nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/partnerNamespaces. Registered at `@swamp/azure/eventgrid/partner-namespace`. */
export const model = {
  type: "@swamp/azure/eventgrid/partner-namespace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.EventGrid/partnerNamespaces as last read from Azure",
      schema: PartnerNamespace,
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
      description: "A partner-namespace found by list, named from its ARM ID",
      schema: PartnerNamespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner-namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a partner namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner-namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a partner namespace with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing partner namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List partner-namespace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
    "listSharedAccessKeys": {
      description: "List the two keys used to publish to a partner namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSharedAccessKeys"],
          "listSharedAccessKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description: "Regenerate a shared access key for a partner namespace.",
      arguments: z.object({
        "keyName": z.string().describe("Key name to regenerate (key1 or key2).")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
