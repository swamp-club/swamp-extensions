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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-online-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/onlineEndpoints.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints",
    "lro": false,
    "query": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "computeType",
        "wire": "computeType",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/regenerateKeys",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
      {
        "arg": "keyValue",
        "wire": "keyValue",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "getToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/token",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/onlineEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "endpointName": "name",
    },
    "knownApiVersions": [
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
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "tags",
        "2022-05-01",
        null,
      ],
      [
        "location",
        "2022-05-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.authMode",
        "2022-05-01",
        null,
      ],
      [
        "properties.description",
        "2022-05-01",
        null,
      ],
      [
        "properties.keys",
        "2022-05-01",
        null,
      ],
      [
        "properties.properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.compute",
        "2022-05-01",
        null,
      ],
      [
        "properties.mirrorTraffic",
        "2023-04-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-10-01",
        null,
      ],
      [
        "properties.traffic",
        "2022-05-01",
        null,
      ],
      [
        "identity",
        "2022-05-01",
        null,
      ],
      [
        "identity.type",
        "2022-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-05-01",
        null,
      ],
      [
        "kind",
        "2022-05-01",
        null,
      ],
      [
        "sku",
        "2022-05-01",
        null,
      ],
      [
        "sku.name",
        "2022-05-01",
        null,
      ],
      [
        "sku.tier",
        "2022-05-01",
        null,
      ],
      [
        "sku.size",
        "2022-05-01",
        null,
      ],
      [
        "sku.family",
        "2022-05-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointAuthKeysInput = z.object({
  "primaryKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The primary key. Set at create; cannot change.",
  ).nullish(),
  "secondaryKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The secondary key. Set at create; cannot change.",
  ).nullish(),
});

const OnlineEndpointPropertiesInput = z.object({
  "authMode": z.string().describe(
    "[Required] The authentication method for invoking the endpoint (data plane operation). Use 'Key' for key-based authentication. Use 'AMLToken' for Azure Machine Learning token-based authentication. Use 'AADToken' for Microsoft Entra token-based authentication. Known values: AMLToken, Key, AADToken.",
  ),
  "description": z.string().nullable().describe(
    "Description of the inference endpoint.",
  ).nullish(),
  "keys": EndpointAuthKeysInput.nullable().meta({ sensitive: true }).describe(
    "EndpointAuthKeys to set initially on an Endpoint.\nThis property will always be returned as null. AuthKey values must be retrieved using the ListKeys API. Set at create; cannot change.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Property dictionary. Properties can be added, but not removed or altered.",
    ).nullish(),
  "compute": z.string().nullable().describe(
    "ARM resource ID of the compute if it exists.\noptional",
  ).nullish(),
  "mirrorTraffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .describe(
      "Percentage of traffic to be mirrored to each deployment without using returned scoring. Traffic values need to sum to utmost 50.",
    ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enum to determine whether PublicNetworkAccess is Enabled or Disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "traffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .describe(
      "Percentage of traffic from endpoint to divert to each deployment. Traffic values need to sum to 100.",
    ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const EndpointAuthKeysCreate: z.ZodType = z.object({
  "primaryKey": z.string().nullable().nullish(),
  "secondaryKey": z.string().nullable().nullish(),
});

const OnlineEndpointPropertiesCreate: z.ZodType = z.object({
  "authMode": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "keys": EndpointAuthKeysCreate.nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "compute": z.string().nullable().nullish(),
  "mirrorTraffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "traffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PartialManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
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

const EndpointAuthKeys = z.looseObject({
  "primaryKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The primary key.",
  ).nullish(),
  "secondaryKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The secondary key.",
  ).nullish(),
});

const OnlineEndpointProperties = z.looseObject({
  "authMode": z.string().describe(
    "[Required] The authentication method for invoking the endpoint (data plane operation). Use 'Key' for key-based authentication. Use 'AMLToken' for Azure Machine Learning token-based authentication. Use 'AADToken' for Microsoft Entra token-based authentication.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "Description of the inference endpoint.",
  ).nullish(),
  "keys": EndpointAuthKeys.nullable().meta({ sensitive: true }).describe(
    "EndpointAuthKeys to set initially on an Endpoint.\nThis property will always be returned as null. AuthKey values must be retrieved using the ListKeys API.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Property dictionary. Properties can be added, but not removed or altered.",
    ).nullish(),
  "scoringUri": z.string().nullable().describe("Endpoint URI.").nullish(),
  "swaggerUri": z.string().nullable().describe("Endpoint Swagger URI.")
    .nullish(),
  "compute": z.string().nullable().describe(
    "ARM resource ID of the compute if it exists.\noptional",
  ).nullish(),
  "mirrorTraffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .describe(
      "Percentage of traffic to be mirrored to each deployment without using returned scoring. Traffic values need to sum to utmost 50.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the endpoint.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enum to determine whether PublicNetworkAccess is Enabled or Disabled.",
  ).nullish(),
  "traffic": z.record(z.string(), z.number().int().nullable()).nullable()
    .describe(
      "Percentage of traffic from endpoint to divert to each deployment. Traffic values need to sum to 100.",
    ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const OnlineEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Online Endpoint name.").nullish(),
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
  "properties": OnlineEndpointProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": Sku.describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OnlineEndpointPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullish(),
  "identity": PartialManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-online-endpoint (path parameter endpointName).",
  ).optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.record(z.string(), z.string().nullable().nullable()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": OnlineEndpointPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.union([
      z.record(z.string(), UserAssignedIdentityInput.nullable().nullable()),
      z.record(z.string(), z.unknown().nullable()),
    ]).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Sku details required for ARM contract for Autoscaling.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/onlineEndpoints. Registered at `@swamp/azure/machinelearningservices/workspace-online-endpoint`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-online-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name, tags, location, properties, identity, kind, sku",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/onlineEndpoints as last read from Azure",
      schema: OnlineEndpoint,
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
        "A workspace-online-endpoint found by list, named from its ARM ID",
      schema: OnlineEndpoint,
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
        "Create the workspace-online-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Online Endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-online-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Online Endpoint (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Online Endpoint (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-online-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "nameArg": z.string().describe("Name of the endpoint.").optional(),
        "count": z.number().int().describe(
          "Number of endpoints to be retrieved in a page of results.",
        ).optional(),
        "computeType": z.string().describe(
          "EndpointComputeType to be filtered by. Known values: Managed, Kubernetes, AzureMLCompute.",
        ).optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "tagsArg": z.string().describe(
          "A set of tags with which to filter the returned models. It is a comma separated string of tags key or tags key=value. Example: tagKey1,tagKey2,tagKey3=value3 .",
        ).optional(),
        "propertiesArg": z.string().describe(
          "A set of properties with which to filter the returned models. It is a comma separated string of properties key and/or properties key=value Example: propKey1,propKey2,propKey3=value3 .",
        ).optional(),
        "orderBy": z.string().describe(
          "The option to order the response. Known values: CreatedAtDesc, CreatedAtAsc, UpdatedAtDesc, UpdatedAtAsc.",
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
    "listKeys": {
      description:
        "List EndpointAuthKeys for an Endpoint using Key-based authentication.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKeys": {
      description:
        "Regenerate EndpointAuthKeys for an Endpoint using Key-based authentication (asynchronous).",
      arguments: z.object({
        "keyType": z.string().describe(
          "[Required] Specification for which type of key to generate. Primary or Secondary. Known values: Primary, Secondary.",
        ).nullish(),
        "keyValue": z.string().nullable().meta({ sensitive: true }).describe(
          "The value the key is set to.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
        ),
    },
    "getToken": {
      description:
        "Retrieve a valid AML token for an Endpoint using AMLToken-based authentication.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getToken"],
          "getToken",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
