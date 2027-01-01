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

// Auto-generated extension model for @swamp/azure/powerbi/private-link-services-for-power-bi
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PowerBI/privateLinkServicesForPowerBI.
 *
 * Gets all the private link resources for the given Azure resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerBI/privateLinkServicesForPowerBI/{azureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerBI/privateLinkServicesForPowerBI/{azureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerBI/privateLinkServicesForPowerBI/{azureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerBI/privateLinkServicesForPowerBI/{azureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PowerBI",
    "resourceType": "privateLinkServicesForPowerBI",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerBI/privateLinkServicesForPowerBI/{azureResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureResourceName": "name",
    },
    "knownApiVersions": [
      "2020-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({
  "id": z.string().describe("Specifies the id of private endpoint.").nullish(),
});

const ConnectionStateInput = z.object({
  "status": z.string().describe(
    "Status of the connection. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "Specifies the private endpoint.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateInput.describe(
    "Specifies the connection state.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
  ).nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Specifies the properties of the private endpoint connection.",
  ).nullish(),
});

const TenantPropertiesInput = z.object({
  "tenantId": z.string().describe("Specifies the tenant id of the resource.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe("Specifies the private endpoint connections of the resource.")
    .nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const TenantPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
});

const PrivateEndpointUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesUpdate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointUpdate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateUpdate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionUpdate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesUpdate.nullish(),
});

const TenantPropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionUpdate)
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Specifies the id of private endpoint.").nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe("Specifies the private endpoint.")
    .nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Specifies the connection state.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("Specifies the id of the resource.").nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "The system meta data relating to this resource.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Specifies the properties of the private endpoint connection.",
  ).nullish(),
});

const TenantProperties = z.looseObject({
  "tenantId": z.string().describe("Specifies the tenant id of the resource.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Specifies the private endpoint connections of the resource.",
  ).nullish(),
});

const TenantResource = z.looseObject({
  "id": z.string().describe(
    "Specifies the resource identifier of the resource.",
  ).nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "The system metadata relating to this resource.",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "properties": TenantProperties.describe(
    "Specifies the properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Specifies the tags of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": TenantPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": TenantPropertiesUpdate.nullish(),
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
    "Name of the private-link-services-for-power-bi (path parameter azureResourceName).",
  ).optional(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "properties": TenantPropertiesInput.describe(
    "Specifies the properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Specifies the tags of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.PowerBI/privateLinkServicesForPowerBI. Registered at `@swamp/azure/powerbi/private-link-services-for-power-bi`. */
export const model = {
  type: "@swamp/azure/powerbi/private-link-services-for-power-bi",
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
        "Microsoft.PowerBI/privateLinkServicesForPowerBI as last read from Azure",
      schema: z.array(TenantResource),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-link-services-for-power-bi, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The client tenant id in header. This is a GUID-formatted string (e.g. 00000000-0000-0000-0000-000000000000).",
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
        "Gets all the private link resources for the given Azure resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-services-for-power-bi is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Creates or updates a Private Link Service Resource for Power BI.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The client tenant id in header. This is a GUID-formatted string (e.g. 00000000-0000-0000-0000-000000000000).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Private Link Service Resource for Power BI.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
