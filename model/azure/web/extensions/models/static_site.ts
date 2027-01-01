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

// Auto-generated extension model for @swamp/azure/web/static-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/staticSites.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "list:getStaticSitesByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/staticSites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteUsers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
    "pathArgs": {
      "authprovider": "authprovider",
    },
  },
  "deleteStaticSiteUser": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
    "pathArgs": {
      "authprovider": "authprovider",
      "userid": "userid",
    },
  },
  "updateStaticSiteUser": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
    "pathArgs": {
      "authprovider": "authprovider",
      "userid": "userid",
    },
  },
  "createOrUpdateStaticSiteAppSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/appsettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "createOrUpdateStaticSiteFunctionAppSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/functionappsettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "createUserRolesInvitationLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/createUserInvitation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "detachStaticSite": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/detach",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteFunctions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/functions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteAppSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/listAppSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "listStaticSiteConfiguredRoles": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/listConfiguredRoles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "listStaticSiteFunctionAppSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/listFunctionAppSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "getPrivateLinkResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "resetStaticSiteApiKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/resetapikey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "getDatabaseConnectionsWithDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/showDatabaseConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
    ],
  },
  "createZipDeploymentForStaticSite": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/zipdeploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "staticSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties.buildProperties.outputLocation",
        "2020-12-01",
        null,
      ],
      [
        "properties.buildProperties.appBuildCommand",
        "2020-12-01",
        null,
      ],
      [
        "properties.buildProperties.apiBuildCommand",
        "2020-12-01",
        null,
      ],
      [
        "properties.buildProperties.skipGithubActionWorkflowGeneration",
        "2020-12-01",
        null,
      ],
      [
        "properties.buildProperties.githubActionSecretNameOverride",
        "2020-12-01",
        null,
      ],
      [
        "properties.stagingEnvironmentPolicy",
        "2020-12-01",
        null,
      ],
      [
        "properties.allowConfigFileUpdates",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties.templateRepositoryUrl",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties.owner",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties.repositoryName",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties.description",
        "2020-12-01",
        null,
      ],
      [
        "properties.templateProperties.isPrivate",
        "2020-12-01",
        null,
      ],
      [
        "properties.provider",
        "2021-03-01",
        null,
      ],
      [
        "properties.enterpriseGradeCdnStatus",
        "2021-03-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-03-01",
        null,
      ],
      [
        "sku.skuCapacity.elasticMaximum",
        "2020-12-01",
        null,
      ],
      [
        "identity",
        "2020-12-01",
        null,
      ],
      [
        "identity.type",
        "2020-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StaticSiteBuildPropertiesInput: z.ZodType = z.object({
  "appLocation": z.string().describe(
    "The path to the app code within the repository.",
  ).nullish(),
  "apiLocation": z.string().describe(
    "The path to the api code within the repository.",
  ).nullish(),
  "appArtifactLocation": z.string().describe(
    "Deprecated: The path of the app artifacts after building (deprecated in favor of OutputLocation)",
  ).nullish(),
  "outputLocation": z.string().describe(
    "The output path of the app after building.",
  ).nullish(),
  "appBuildCommand": z.string().describe(
    "A custom command to run during deployment of the static content application.",
  ).nullish(),
  "apiBuildCommand": z.string().describe(
    "A custom command to run during deployment of the Azure Functions API application.",
  ).nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().describe(
    "Skip Github Action workflow generation.",
  ).nullish(),
  "githubActionSecretNameOverride": z.string().describe(
    "Github Action secret name override.",
  ).nullish(),
});

const StaticSiteTemplateOptionsInput: z.ZodType = z.object({
  "templateRepositoryUrl": z.string().describe(
    "URL of the template repository. The newly generated repository will be based on this one.",
  ).nullish(),
  "owner": z.string().describe("Owner of the newly generated repository.")
    .nullish(),
  "repositoryName": z.string().describe(
    "Name of the newly generated repository.",
  ).nullish(),
  "description": z.string().describe(
    "Description of the newly generated repository.",
  ).nullish(),
  "isPrivate": z.boolean().describe(
    "Whether or not the newly generated repository is a private repository. Defaults to false (i.e. public).",
  ).nullish(),
});

const StaticSiteInput: z.ZodType = z.object({
  "repositoryUrl": z.string().describe(
    "URL for the repository of the static site.",
  ).nullish(),
  "branch": z.string().describe("The target branch in the repository.")
    .nullish(),
  "repositoryToken": z.string().describe(
    "A user's github repository token. This is used to setup the Github Actions workflow file and API secrets.",
  ).nullish(),
  "buildProperties": StaticSiteBuildPropertiesInput.describe(
    "Build properties to configure on the repository.",
  ).nullish(),
  "stagingEnvironmentPolicy": z.enum(["Enabled", "Disabled"]).describe(
    "State indicating whether staging environments are allowed or not allowed for a static web app.",
  ).nullish(),
  "allowConfigFileUpdates": z.boolean().describe(
    "<code>false</code> if config file is locked for this static web app; otherwise, <code>true</code>.",
  ).nullish(),
  "templateProperties": StaticSiteTemplateOptionsInput.describe(
    "Template options for generating a new repository.",
  ).nullish(),
  "provider": z.string().describe(
    "The provider that submitted the last deployment to the primary environment of the static site.",
  ).nullish(),
  "enterpriseGradeCdnStatus": z.string().describe(
    "State indicating the status of the enterprise grade CDN serving traffic to the static web app. Known values: Enabled, Enabling, Disabled, Disabling.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "State indicating whether public traffic are allowed or not for a static web app. Allowed Values: 'Enabled', 'Disabled' or an empty string.",
  ).nullish(),
});

const SkuCapacityInput: z.ZodType = z.object({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const CapabilityInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescriptionInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacityInput.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(CapabilityInput).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const StaticSiteBuildPropertiesCreate: z.ZodType = z.object({
  "appLocation": z.string().nullish(),
  "apiLocation": z.string().nullish(),
  "appArtifactLocation": z.string().nullish(),
  "outputLocation": z.string().nullish(),
  "appBuildCommand": z.string().nullish(),
  "apiBuildCommand": z.string().nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().nullish(),
  "githubActionSecretNameOverride": z.string().nullish(),
});

const StaticSiteTemplateOptionsCreate: z.ZodType = z.object({
  "templateRepositoryUrl": z.string().nullish(),
  "owner": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "description": z.string().nullish(),
  "isPrivate": z.boolean().nullish(),
});

const StaticSiteCreate: z.ZodType = z.object({
  "repositoryUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "repositoryToken": z.string().nullish(),
  "buildProperties": StaticSiteBuildPropertiesCreate.nullish(),
  "stagingEnvironmentPolicy": z.string().nullish(),
  "allowConfigFileUpdates": z.boolean().nullish(),
  "templateProperties": StaticSiteTemplateOptionsCreate.nullish(),
  "provider": z.string().nullish(),
  "enterpriseGradeCdnStatus": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const SkuCapacityCreate: z.ZodType = z.object({
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
  "elasticMaximum": z.number().int().nullish(),
  "default": z.number().int().nullish(),
  "scaleType": z.string().nullish(),
});

const CapabilityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "reason": z.string().nullish(),
});

const SkuDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "skuCapacity": SkuCapacityCreate.nullish(),
  "locations": z.array(z.string()).nullish(),
  "capabilities": z.array(CapabilityCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const StaticSiteBuildPropertiesUpdate: z.ZodType = z.object({
  "appLocation": z.string().nullish(),
  "apiLocation": z.string().nullish(),
  "appArtifactLocation": z.string().nullish(),
  "outputLocation": z.string().nullish(),
  "appBuildCommand": z.string().nullish(),
  "apiBuildCommand": z.string().nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().nullish(),
  "githubActionSecretNameOverride": z.string().nullish(),
});

const StaticSiteTemplateOptionsUpdate: z.ZodType = z.object({
  "templateRepositoryUrl": z.string().nullish(),
  "owner": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "description": z.string().nullish(),
  "isPrivate": z.boolean().nullish(),
});

const StaticSiteUpdate: z.ZodType = z.object({
  "repositoryUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "repositoryToken": z.string().nullish(),
  "buildProperties": StaticSiteBuildPropertiesUpdate.nullish(),
  "stagingEnvironmentPolicy": z.string().nullish(),
  "allowConfigFileUpdates": z.boolean().nullish(),
  "templateProperties": StaticSiteTemplateOptionsUpdate.nullish(),
  "provider": z.string().nullish(),
  "enterpriseGradeCdnStatus": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const StaticSiteUserARMResourcePropertiesInput: z.ZodType = z.object({
  "roles": z.string().describe(
    "The roles for the static site user, in free-form string format",
  ).nullish(),
});

const StaticSiteUserInvitationRequestResourcePropertiesInput: z.ZodType = z
  .object({
    "domain": z.string().describe(
      "The domain name for the static site custom domain.",
    ).nullish(),
    "provider": z.string().describe(
      "The identity provider for the static site user.",
    ).nullish(),
    "userDetails": z.string().describe("The user id for the static site user.")
      .nullish(),
    "roles": z.string().describe(
      "The roles for the static site user, in free-form string format",
    ).nullish(),
    "numHoursToExpiration": z.number().int().describe(
      "The number of hours the sas token stays valid",
    ).nullish(),
  });

const StaticSiteResetPropertiesARMResourcePropertiesInput: z.ZodType = z.object(
  {
    "repositoryToken": z.string().describe(
      "The token which proves admin privileges to the repository.",
    ).nullish(),
    "shouldUpdateRepository": z.boolean().describe(
      "Determines whether the repository should be updated with the new properties.",
    ).nullish(),
  },
);

const StaticSiteZipDeploymentInput: z.ZodType = z.object({
  "appZipUrl": z.string().describe("URL for the zipped app content").nullish(),
  "apiZipUrl": z.string().describe("URL for the zipped api content").nullish(),
  "deploymentTitle": z.string().describe("A title to label the deployment")
    .nullish(),
  "provider": z.string().describe("The provider submitting this deployment")
    .nullish(),
  "functionLanguage": z.string().describe(
    "The language of the api content, if it exists",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const StaticSiteBuildProperties: z.ZodType = z.looseObject({
  "appLocation": z.string().describe(
    "The path to the app code within the repository.",
  ).nullish(),
  "apiLocation": z.string().describe(
    "The path to the api code within the repository.",
  ).nullish(),
  "appArtifactLocation": z.string().describe(
    "Deprecated: The path of the app artifacts after building (deprecated in favor of OutputLocation)",
  ).nullish(),
  "outputLocation": z.string().describe(
    "The output path of the app after building.",
  ).nullish(),
  "appBuildCommand": z.string().describe(
    "A custom command to run during deployment of the static content application.",
  ).nullish(),
  "apiBuildCommand": z.string().describe(
    "A custom command to run during deployment of the Azure Functions API application.",
  ).nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().describe(
    "Skip Github Action workflow generation.",
  ).nullish(),
  "githubActionSecretNameOverride": z.string().describe(
    "Github Action secret name override.",
  ).nullish(),
});

const ArmPlan: z.ZodType = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "publisher": z.string().describe("The publisher.").nullish(),
  "product": z.string().describe("The product.").nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "version": z.string().describe("Version of product.").nullish(),
});

const ArmIdWrapper: z.ZodType = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkConnectionState: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of a private link connection")
    .nullish(),
  "description": z.string().describe("Description of a private link connection")
    .nullish(),
  "actionsRequired": z.string().describe(
    "ActionsRequired for a private link connection",
  ).nullish(),
});

const RemotePrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().nullish(),
  "privateEndpoint": ArmIdWrapper.describe(
    "PrivateEndpoint of a remote private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkConnectionState.describe(
    "The state of a private link connection",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Private IPAddresses mapped to the remote private endpoint",
  ).nullish(),
});

const RemotePrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RemotePrivateEndpointConnectionProperties.describe(
    "RemotePrivateEndpointConnection resource specific properties",
  ).nullish(),
});

const SkuCapacity: z.ZodType = z.looseObject({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const Capability: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescription: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacity.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(Capability).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const ErrorEntity: z.ZodType = z.looseObject({
  "extendedCode": z.string().describe("Type of error.").nullish(),
  "messageTemplate": z.string().describe("Message template.").nullish(),
  "parameters": z.array(z.string()).describe("Parameters for the template.")
    .nullish(),
  "innerErrors": z.array(z.lazy(() => ErrorEntity)).describe("Inner errors.")
    .nullish(),
  "details": z.array(z.lazy(() => ErrorEntity)).describe("Error Details.")
    .nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "code": z.string().describe("Basic error code.").nullish(),
  "message": z.string().describe("Any details of the error.").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "tenantId": z.string().describe("Tenant of managed service identity.")
    .nullish(),
  "principalId": z.string().describe(
    "Principal Id of managed service identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const ResponseMessageEnvelopeRemotePrivateEndpointConnection: z.ZodType = z
  .looseObject({
    "id": z.string().describe(
      "Resource Id. Typically ID is populated only for responses to GET requests. Caller is responsible for passing in this\nvalue for GET requests only.\nFor example: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupId}/providers/Microsoft.Web/sites/{sitename}",
    ).nullish(),
    "name": z.string().describe("Name of resource.").nullish(),
    "type": z.string().describe('Type of resource e.g "Microsoft.Web/sites".')
      .nullish(),
    "location": z.string().describe(
      "Geographical region resource belongs to e.g. SouthCentralUS, SouthEastAsia.",
    ).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Tags associated with resource.",
    ).nullish(),
    "plan": ArmPlan.describe("Azure resource manager plan.").nullish(),
    "properties": RemotePrivateEndpointConnection.describe(
      "Resource specific properties.",
    ).nullish(),
    "sku": SkuDescription.describe("SKU description of the resource.")
      .nullish(),
    "status": z.string().describe("Azure-AsyncOperation Status info.")
      .nullish(),
    "error": ErrorEntity.describe("Azure-AsyncOperation Error info.").nullish(),
    "identity": ManagedServiceIdentity.describe("MSI resource").nullish(),
    "zones": z.array(z.string()).describe(
      "Logical Availability Zones the service is hosted in",
    ).nullish(),
  });

const StaticSiteTemplateOptions: z.ZodType = z.looseObject({
  "templateRepositoryUrl": z.string().describe(
    "URL of the template repository. The newly generated repository will be based on this one.",
  ).nullish(),
  "owner": z.string().describe("Owner of the newly generated repository.")
    .nullish(),
  "repositoryName": z.string().describe(
    "Name of the newly generated repository.",
  ).nullish(),
  "description": z.string().describe(
    "Description of the newly generated repository.",
  ).nullish(),
  "isPrivate": z.boolean().describe(
    "Whether or not the newly generated repository is a private repository. Defaults to false (i.e. public).",
  ).nullish(),
});

const StaticSiteUserProvidedFunctionAppProperties: z.ZodType = z.looseObject({
  "functionAppResourceId": z.string().describe(
    "The resource id of the function app registered with the static site",
  ).nullish(),
  "functionAppRegion": z.string().describe(
    "The region of the function app registered with the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the function app was registered with the static site.",
  ).nullish(),
});

const StaticSiteUserProvidedFunctionApp: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": StaticSiteUserProvidedFunctionAppProperties.describe(
    "StaticSiteUserProvidedFunctionApp resource specific properties",
  ).nullish(),
});

const StaticSiteLinkedBackend: z.ZodType = z.looseObject({
  "backendResourceId": z.string().describe(
    "The resource id of the backend linked to the static site",
  ).nullish(),
  "region": z.string().describe(
    "The region of the backend linked to the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the backend was linked to the static site.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the linking process.",
  ).nullish(),
});

const StaticSiteDatabaseConnectionConfigurationFileOverview: z.ZodType = z
  .looseObject({
    "fileName": z.string().describe("The name of the configuration file.")
      .nullish(),
    "contents": z.string().describe("The Base64 encoding of the file contents.")
      .nullish(),
    "type": z.string().describe("The type of configuration file.").nullish(),
  });

const DatabaseConnectionOverview: z.ZodType = z.looseObject({
  "resourceId": z.string().describe("The resource id of the database.")
    .nullish(),
  "connectionIdentity": z.string().describe(
    "If present, the identity is used in conjunction with connection string to connect to the database. Use of the system-assigned managed identity is indicated with the string 'SystemAssigned', while use of a user-assigned managed identity is indicated with the resource id of the managed identity resource.",
  ).nullish(),
  "region": z.string().describe("The region of the database resource.")
    .nullish(),
  "configurationFiles": z.array(
    StaticSiteDatabaseConnectionConfigurationFileOverview,
  ).describe(
    "A list of configuration files associated with this database connection.",
  ).nullish(),
  "name": z.string().describe(
    "If present, the name of this database connection resource.",
  ).nullish(),
});

const StaticSite: z.ZodType = z.looseObject({
  "defaultHostname": z.string().describe(
    "The default autogenerated hostname for the static site.",
  ).nullish(),
  "repositoryUrl": z.string().describe(
    "URL for the repository of the static site.",
  ).nullish(),
  "branch": z.string().describe("The target branch in the repository.")
    .nullish(),
  "customDomains": z.array(z.string()).describe(
    "The custom domains associated with this static site.",
  ).nullish(),
  "repositoryToken": z.string().describe(
    "A user's github repository token. This is used to setup the Github Actions workflow file and API secrets.",
  ).nullish(),
  "buildProperties": StaticSiteBuildProperties.describe(
    "Build properties to configure on the repository.",
  ).nullish(),
  "privateEndpointConnections": z.array(
    ResponseMessageEnvelopeRemotePrivateEndpointConnection,
  ).describe("Private endpoint connections").nullish(),
  "stagingEnvironmentPolicy": z.string().describe(
    "State indicating whether staging environments are allowed or not allowed for a static web app.",
  ).nullish(),
  "allowConfigFileUpdates": z.boolean().describe(
    "<code>false</code> if config file is locked for this static web app; otherwise, <code>true</code>.",
  ).nullish(),
  "templateProperties": StaticSiteTemplateOptions.describe(
    "Template options for generating a new repository.",
  ).nullish(),
  "contentDistributionEndpoint": z.string().describe(
    "The content distribution endpoint for the static site.",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "userProvidedFunctionApps": z.array(StaticSiteUserProvidedFunctionApp)
    .describe("User provided function apps registered with the static site")
    .nullish(),
  "linkedBackends": z.array(StaticSiteLinkedBackend).describe(
    "Backends linked to the static side",
  ).nullish(),
  "provider": z.string().describe(
    "The provider that submitted the last deployment to the primary environment of the static site.",
  ).nullish(),
  "enterpriseGradeCdnStatus": z.string().describe(
    "State indicating the status of the enterprise grade CDN serving traffic to the static web app.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "State indicating whether public traffic are allowed or not for a static web app. Allowed Values: 'Enabled', 'Disabled' or an empty string.",
  ).nullish(),
  "databaseConnections": z.array(DatabaseConnectionOverview).describe(
    "Database connections for the static site",
  ).nullish(),
});

const StaticSiteARMResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the static site.").nullish(),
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
  "properties": StaticSite.describe("Core resource properties").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "sku": SkuDescription.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Managed service identity.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StaticSiteCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuDescriptionCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": StaticSiteUpdate.nullish(),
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
  "name": z.string().describe("Name of the static-site (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": StaticSiteInput.describe("Core resource properties").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "sku": SkuDescriptionInput.describe(
    "Description of a SKU for a scalable resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe("Managed service identity.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Web/staticSites. Registered at `@swamp/azure/web/static-site`. */
export const model = {
  type: "@swamp/azure/web/static-site",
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
      description: "Microsoft.Web/staticSites as last read from Azure",
      schema: StaticSiteARMResource,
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
      description: "A static-site found by list, named from its ARM ID",
      schema: StaticSiteARMResource,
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
        "Create the static-site, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Gets the details of a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the static-site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Creates a new static site in an existing resource group, or updates an existing static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Deletes a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List static-site resources; each is stored as an item named from its ARM ID. Operations: getStaticSitesByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["getStaticSitesByResourceGroup", "list"])
          .default("getStaticSitesByResourceGroup")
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
    "listStaticSiteUsers": {
      description: "Description for Gets the list of users of a static site.",
      arguments: z.object({
        "authprovider": z.string().describe("Path parameter authprovider."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteUsers"],
          "listStaticSiteUsers",
          args,
          false,
        ),
    },
    "deleteStaticSiteUser": {
      description:
        "Description for Deletes the user entry from the static site.",
      arguments: z.object({
        "authprovider": z.string().describe("Path parameter authprovider."),
        "userid": z.string().describe("Path parameter userid."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteStaticSiteUser"],
          "deleteStaticSiteUser",
          args,
          true,
        ),
    },
    "updateStaticSiteUser": {
      description: "Description for Updates a user entry with the listed roles",
      arguments: z.object({
        "authprovider": z.string().describe("Path parameter authprovider."),
        "userid": z.string().describe("Path parameter userid."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": StaticSiteUserARMResourcePropertiesInput.describe(
          "StaticSiteUserARMResource resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStaticSiteUser"],
          "updateStaticSiteUser",
          args,
          true,
        ),
    },
    "createOrUpdateStaticSiteAppSettings": {
      description:
        "Description for Creates or updates the app settings of a static site.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateStaticSiteAppSettings"],
          "createOrUpdateStaticSiteAppSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "createOrUpdateStaticSiteFunctionAppSettings": {
      description:
        "Description for Creates or updates the function app settings of a static site.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateStaticSiteFunctionAppSettings"],
          "createOrUpdateStaticSiteFunctionAppSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "createUserRolesInvitationLink": {
      description:
        "Description for Creates an invitation link for a user with the role",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": StaticSiteUserInvitationRequestResourcePropertiesInput
          .describe(
            "StaticSiteUserInvitationRequestResource resource specific properties",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createUserRolesInvitationLink"],
          "createUserRolesInvitationLink",
          args,
          true,
        ),
    },
    "detachStaticSite": {
      description: "Description for Detaches a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachStaticSite"],
          "detachStaticSite",
          args,
          true,
        ),
    },
    "listStaticSiteFunctions": {
      description: "Description for Gets the functions of a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteFunctions"],
          "listStaticSiteFunctions",
          args,
          false,
        ),
    },
    "listStaticSiteAppSettings": {
      description:
        "Description for Gets the application settings of a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteAppSettings"],
          "listStaticSiteAppSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "listStaticSiteConfiguredRoles": {
      description:
        "Description for Lists the roles configured for the static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteConfiguredRoles"],
          "listStaticSiteConfiguredRoles",
          args,
          false,
        ),
    },
    "listStaticSiteFunctionAppSettings": {
      description:
        "Description for Gets the application settings of a static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteFunctionAppSettings"],
          "listStaticSiteFunctionAppSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "listStaticSiteSecrets": {
      description:
        "Description for Lists the secrets for an existing static site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteSecrets"],
          "listStaticSiteSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "getPrivateLinkResources": {
      description: "Description for Gets the private link resources",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getPrivateLinkResources"],
          "getPrivateLinkResources",
          args,
          false,
        ),
    },
    "resetStaticSiteApiKey": {
      description:
        "Description for Resets the api key for an existing static site.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": StaticSiteResetPropertiesARMResourcePropertiesInput
          .describe(
            "StaticSiteResetPropertiesARMResource resource specific properties",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetStaticSiteApiKey"],
          "resetStaticSiteApiKey",
          args,
          true,
        ),
    },
    "getDatabaseConnectionsWithDetails": {
      description: "Returns details of database connections for a static site",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDatabaseConnectionsWithDetails"],
          "getDatabaseConnectionsWithDetails",
          args,
          false,
          "secretResult",
        ),
    },
    "createZipDeploymentForStaticSite": {
      description: "Description for Deploys zipped content to a static site.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": StaticSiteZipDeploymentInput.describe(
          "Core resource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createZipDeploymentForStaticSite"],
          "createZipDeploymentForStaticSite",
          args,
          true,
        ),
    },
  },
};
