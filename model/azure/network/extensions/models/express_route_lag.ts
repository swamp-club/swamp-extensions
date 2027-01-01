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

// Auto-generated extension model for @swamp/azure/network/express-route-lag
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteLags.
 *
 * ExpressRouteLag resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteLags",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "generateLoa": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/generateLoa",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "customerName",
        "wire": "customerName",
      },
      {
        "arg": "members",
        "wire": "members",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "linksGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
    "pathArgs": {
      "linkName": "linkName",
    },
  },
  "linksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "membersGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members/{memberName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
    "pathArgs": {
      "linkName": "linkName",
      "memberName": "memberName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteLags",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "expressRouteLagName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
    "fieldVersions": [
      [
        "properties.authorizations",
        "2026-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExpressRouteLinkMacSecConfigInput = z.object({
  "cknSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CKN key.",
  ).nullish(),
  "cakSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CAK key.",
  ).nullish(),
  "cipher": z.string().describe(
    "Mac security cipher. Known values: GcmAes256, GcmAes128, GcmAesXpn128, GcmAesXpn256.",
  ).nullish(),
  "sciState": z.string().describe(
    "Sci mode enabled/disabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ExpressRouteLagMemberPropertiesFormatInput = z.object({
  "adminState": z.string().describe(
    "Administrative state of the member port. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ExpressRouteLagMemberInput = z.object({
  "properties": ExpressRouteLagMemberPropertiesFormatInput.describe(
    "ExpressRouteLagMember properties.",
  ).nullish(),
});

const ExpressRouteLagLinkPropertiesFormatInput = z.object({
  "adminState": z.string().describe(
    "Administrative state of the link. Known values: Enabled, Disabled.",
  ).nullish(),
  "macSecConfig": ExpressRouteLinkMacSecConfigInput.describe(
    "MacSec configuration.",
  ).nullish(),
  "members": z.array(ExpressRouteLagMemberInput).describe(
    "The set of members of the ExpressRouteLagLink resource.",
  ).nullish(),
});

const ExpressRouteLagLinkInput = z.object({
  "properties": ExpressRouteLagLinkPropertiesFormatInput.describe(
    "ExpressRouteLagLink properties.",
  ).nullish(),
});

const ExpressRouteLagAuthorizationPropertiesFormatInput = z.object({});

const ExpressRouteLagAuthorizationInput = z.object({
  "name": z.string().describe(
    "The authorization name, unique within the parent ExpressRoute LAG.",
  ).nullish(),
  "properties": ExpressRouteLagAuthorizationPropertiesFormatInput.describe(
    "ExpressRouteLag authorization properties.",
  ).nullish(),
});

const ExpressRouteLagPropertiesFormatInput = z.object({
  "peeringLocation": z.string().describe(
    "The name of the peering location that the ExpressRouteLag is mapped to physically.",
  ).nullish(),
  "bandwidthInGbps": z.number().int().describe(
    "Bandwidth of procured LAG in Gbps.",
  ).nullish(),
  "encapsulation": z.string().describe(
    "Encapsulation method on LAG. Known values: Dot1Q, QinQ.",
  ).nullish(),
  "links": z.array(ExpressRouteLagLinkInput).describe(
    "The set of links of the ExpressRouteLag resource.",
  ).nullish(),
  "authorizations": z.array(ExpressRouteLagAuthorizationInput).describe(
    "The set of authorizations of the ExpressRouteLag resource.",
  ).nullish(),
  "billingType": z.string().describe(
    "The billing type of the ExpressRouteLag resource. Known values: MeteredData, UnlimitedData.",
  ).nullish(),
  "numberOfPorts": z.number().int().describe("Number of ports in the LAG.")
    .nullish(),
  "minimumActivePortsRequired": z.number().int().describe(
    "Minimum number of active ports required for LAG.",
  ).nullish(),
  "lacpTimer": z.string().describe(
    "LACP timer configuration. Known values: Fast, Slow.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ExpressRouteLinkMacSecConfigCreate: z.ZodType = z.object({
  "cknSecretIdentifier": z.string().nullish(),
  "cakSecretIdentifier": z.string().nullish(),
  "cipher": z.string().nullish(),
  "sciState": z.string().nullish(),
});

const ExpressRouteLagMemberPropertiesFormatCreate: z.ZodType = z.object({
  "adminState": z.string().nullish(),
});

const ExpressRouteLagMemberCreate: z.ZodType = z.object({
  "properties": ExpressRouteLagMemberPropertiesFormatCreate.nullish(),
});

const ExpressRouteLagLinkPropertiesFormatCreate: z.ZodType = z.object({
  "adminState": z.string().nullish(),
  "macSecConfig": ExpressRouteLinkMacSecConfigCreate.nullish(),
  "members": z.array(ExpressRouteLagMemberCreate).nullish(),
});

const ExpressRouteLagLinkCreate: z.ZodType = z.object({
  "properties": ExpressRouteLagLinkPropertiesFormatCreate.nullish(),
});

const ExpressRouteLagAuthorizationPropertiesFormatCreate: z.ZodType = z.object(
  {},
);

const ExpressRouteLagAuthorizationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ExpressRouteLagAuthorizationPropertiesFormatCreate.nullish(),
});

const ExpressRouteLagPropertiesFormatCreate: z.ZodType = z.object({
  "peeringLocation": z.string().nullish(),
  "bandwidthInGbps": z.number().int().nullish(),
  "encapsulation": z.string().nullish(),
  "links": z.array(ExpressRouteLagLinkCreate).nullish(),
  "authorizations": z.array(ExpressRouteLagAuthorizationCreate).nullish(),
  "billingType": z.string().nullish(),
  "numberOfPorts": z.number().int().nullish(),
  "minimumActivePortsRequired": z.number().int().nullish(),
  "lacpTimer": z.string().nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesUpdate:
  z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesUpdate
      .nullable(),
  ).nullish(),
});

const ExpressRouteLinkMacSecConfig = z.looseObject({
  "cknSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CKN key.",
  ).nullish(),
  "cakSecretIdentifier": z.string().describe(
    "Keyvault Secret Identifier URL containing Mac security CAK key.",
  ).nullish(),
  "cipher": z.string().describe("Mac security cipher.").nullish(),
  "sciState": z.string().describe("Sci mode enabled/disabled.").nullish(),
});

const ExpressRouteLagMemberPropertiesFormat = z.looseObject({
  "interfaceName": z.string().describe("Name of Azure router interface.")
    .nullish(),
  "patchPanelId": z.string().describe(
    "Mapping between physical port to patch panel port.",
  ).nullish(),
  "rackId": z.string().describe("Mapping of physical patch panel to rack.")
    .nullish(),
  "coloLocation": z.string().describe("Cololocation for ExpressRoute member.")
    .nullish(),
  "connectorType": z.string().describe("Physical fiber port type.").nullish(),
  "adminState": z.string().describe("Administrative state of the member port.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route LAG member resource.",
  ).nullish(),
});

const ExpressRouteLagMember = z.looseObject({
  "id": z.string().describe("The unique identifier of the resource.").nullish(),
  "properties": ExpressRouteLagMemberPropertiesFormat.describe(
    "ExpressRouteLagMember properties.",
  ).nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "name": z.string().describe(
    "Name of child member resource that is unique among child member resources of the parent.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteLagLinkPropertiesFormat = z.looseObject({
  "routerName": z.string().describe(
    "Name of Azure router associated with link.",
  ).nullish(),
  "interfaceName": z.string().describe("Name of Azure router interface.")
    .nullish(),
  "adminState": z.string().describe("Administrative state of the link.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route LAG link resource.",
  ).nullish(),
  "macSecConfig": ExpressRouteLinkMacSecConfig.describe("MacSec configuration.")
    .nullish(),
  "members": z.array(ExpressRouteLagMember).describe(
    "The set of members of the ExpressRouteLagLink resource.",
  ).nullish(),
});

const ExpressRouteLagLink = z.looseObject({
  "id": z.string().describe("The unique identifier of the resource.").nullish(),
  "properties": ExpressRouteLagLinkPropertiesFormat.describe(
    "ExpressRouteLagLink properties.",
  ).nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "name": z.string().describe(
    "Name of child link resource that is unique among child link resources of the parent.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ExpressRouteLagAuthorizationPropertiesFormat = z.looseObject({
  "authorizationUseStatus": z.string().describe("The authorization use status.")
    .nullish(),
  "circuitResourceUri": z.string().describe(
    "The reference to the ExpressRoute circuit resource using the authorization.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the authorization resource.",
  ).nullish(),
});

const ExpressRouteLagAuthorization = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The authorization name, unique within the parent ExpressRoute LAG.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ExpressRouteLagAuthorizationPropertiesFormat.describe(
    "ExpressRouteLag authorization properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteLagPropertiesFormat = z.looseObject({
  "peeringLocation": z.string().describe(
    "The name of the peering location that the ExpressRouteLag is mapped to physically.",
  ).nullish(),
  "bandwidthInGbps": z.number().int().describe(
    "Bandwidth of procured LAG in Gbps.",
  ).nullish(),
  "provisionedBandwidthInGbps": z.number().describe(
    "Aggregate Gbps of associated circuit bandwidths.",
  ).nullish(),
  "mtu": z.string().describe("Maximum transmission unit of the LAG.").nullish(),
  "encapsulation": z.string().describe("Encapsulation method on LAG.")
    .nullish(),
  "etherType": z.string().describe("Ether type of the LAG.").nullish(),
  "links": z.array(ExpressRouteLagLink).describe(
    "The set of links of the ExpressRouteLag resource.",
  ).nullish(),
  "circuits": z.array(SubResource).describe(
    "Reference the ExpressRoute circuit(s) that are provisioned on this ExpressRouteLag resource.",
  ).nullish(),
  "authorizations": z.array(ExpressRouteLagAuthorization).describe(
    "The set of authorizations of the ExpressRouteLag resource.",
  ).nullish(),
  "allocationDate": z.string().describe(
    "The date and time when the ExpressRouteLag was allocated.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route LAG resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the express route LAG resource.",
  ).nullish(),
  "billingType": z.string().describe(
    "The billing type of the ExpressRouteLag resource.",
  ).nullish(),
  "numberOfPorts": z.number().int().describe("Number of ports in the LAG.")
    .nullish(),
  "minimumActivePortsRequired": z.number().int().describe(
    "Minimum number of active ports required for LAG.",
  ).nullish(),
  "lacpTimer": z.string().describe("LACP timer configuration.").nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ExpressRouteLag = z.looseObject({
  "id": z.string().describe("The unique identifier of the resource.").nullish(),
  "name": z.string().describe("The name of ExpressRouteLag.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteLagPropertiesFormat.describe(
    "ExpressRouteLag properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The identity of ExpressRouteLag, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExpressRouteLagPropertiesFormatCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the express-route-lag (path parameter expressRouteLagName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteLagPropertiesFormatInput.describe(
    "ExpressRouteLag properties.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of ExpressRouteLag, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/expressRouteLags. Registered at `@swamp/azure/network/express-route-lag`. */
export const model = {
  type: "@swamp/azure/network/express-route-lag",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
      description: "Microsoft.Network/expressRouteLags as last read from Azure",
      schema: ExpressRouteLag,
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
      description: "A express-route-lag found by list, named from its ARM ID",
      schema: ExpressRouteLag,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the express-route-lag, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the requested ExpressRouteLag resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-lag is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update ExpressRouteLag tags or identity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified ExpressRouteLag resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List express-route-lag resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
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
    "generateLoa": {
      description:
        "Generate a letter of authorization for the requested ExpressRouteLag resource.",
      arguments: z.object({
        "customerName": z.string().describe("The customer name.").nullish(),
        "members": z.array(z.string()).describe(
          "The list of member names for which LOA should be generated.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateLoa"],
          "generateLoa",
          args,
          true,
        ),
    },
    "linksGet": {
      description: "Retrieves the specified ExpressRouteLagLink resource.",
      arguments: z.object({
        "linkName": z.string().describe("Path parameter linkName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["linksGet"], "linksGet", args, false),
    },
    "linksList": {
      description:
        "Retrieve the ExpressRouteLagLink sub-resources of the specified ExpressRouteLag resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linksList"],
          "linksList",
          args,
          false,
        ),
    },
    "membersGet": {
      description: "Retrieves the specified ExpressRouteLagMember resource.",
      arguments: z.object({
        "linkName": z.string().describe("Path parameter linkName."),
        "memberName": z.string().describe("Path parameter memberName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["membersGet"],
          "membersGet",
          args,
          false,
        ),
    },
  },
};
