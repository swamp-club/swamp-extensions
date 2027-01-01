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

// Auto-generated extension model for @swamp/azure/sql/server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers.
 *
 * An Azure SQL Database server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/servers",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "listInaccessibleByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/inaccessibleDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
    ],
  },
  "replace": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "values",
        "wire": "values",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2015-05-01-preview",
    ],
  },
  "listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/replicationLinks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "serverOperationsListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
    ],
  },
  "importDatabase": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/import",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "databaseName",
        "wire": "databaseName",
      },
      {
        "arg": "edition",
        "wire": "edition",
      },
      {
        "arg": "serviceObjectiveName",
        "wire": "serviceObjectiveName",
      },
      {
        "arg": "maxSizeBytes",
        "wire": "maxSizeBytes",
      },
      {
        "arg": "storageKeyType",
        "wire": "storageKeyType",
      },
      {
        "arg": "storageKey",
        "wire": "storageKey",
      },
      {
        "arg": "storageUri",
        "wire": "storageUri",
      },
      {
        "arg": "administratorLogin",
        "wire": "administratorLogin",
      },
      {
        "arg": "administratorLoginPassword",
        "wire": "administratorLoginPassword",
      },
      {
        "arg": "authenticationType",
        "wire": "authenticationType",
      },
      {
        "arg": "networkIsolation",
        "wire": "networkIsolation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2014-04-01",
    ],
  },
  "refreshStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/refreshExternalGovernanceStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
  },
  "serverUsagesListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01",
      "2014-04-01-legacy",
      "2014-04-01",
    ],
  },
  "serversCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/tdeCertificates",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "serverTableAuditingPoliciesListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/auditingPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties.minimalTlsVersion",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-11-01",
        null,
      ],
      [
        "properties.primaryUserAssignedIdentityId",
        "2021-11-01",
        null,
      ],
      [
        "properties.federatedClientId",
        "2021-11-01",
        null,
      ],
      [
        "properties.keyId",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.administratorType",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.principalType",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.login",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.sid",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.tenantId",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.azureADOnlyAuthentication",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.status",
        "2026-11-01-preview",
        null,
      ],
      [
        "properties.restrictOutboundNetworkAccess",
        "2021-11-01",
        null,
      ],
      [
        "properties.isIPv6Enabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.retentionDays",
        "2025-01-01",
        null,
      ],
      [
        "properties.createMode",
        "2025-01-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServerExternalAdministratorInput = z.object({
  "administratorType": z.string().describe(
    "Type of the sever administrator. Known values: ActiveDirectory.",
  ).nullish(),
  "principalType": z.string().describe(
    "Principal Type of the sever administrator. Known values: User, Group, Application.",
  ).nullish(),
  "login": z.string().describe("Login name of the server administrator.")
    .nullish(),
  "sid": z.string().describe("SID (object ID) of the server administrator.")
    .nullish(),
  "tenantId": z.string().describe("Tenant ID of the administrator.").nullish(),
  "azureADOnlyAuthentication": z.boolean().describe(
    "Azure Active Directory only Authentication enabled.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the external administrator. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ServerPropertiesInput = z.object({
  "administratorLogin": z.string().describe(
    "Administrator username for the server. Once created it cannot be changed. Set at create; cannot change.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator login password (required for server creation).",
  ).nullish(),
  "version": z.string().describe("The version of the server.").nullish(),
  "minimalTlsVersion": z.string().describe(
    "Minimal TLS version. Allowed values: 'None', 1.0', '1.1', '1.2', '1.3' Known values: None, 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled' or 'SecuredByPerimeter' Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The resource id of a user assigned identity to be used by default.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The Client id used for cross tenant CMK scenario",
  ).nullish(),
  "keyId": z.string().describe("A CMK URI of the key to use for encryption.")
    .nullish(),
  "administrators": ServerExternalAdministratorInput.describe(
    "The Azure Active Directory administrator can be utilized during server creation and for server updates, except for the azureADOnlyAuthentication property. To update the azureADOnlyAuthentication property, individual API must be used. Set at create; cannot change.",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.string().describe(
    "Whether or not to restrict outbound network access for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled' Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "isIPv6Enabled": z.string().describe(
    "Whether or not to enable IPv6 support for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled' Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "retentionDays": z.number().int().describe(
    "Number of days this server will stay soft-deleted.",
  ).nullish(),
  "createMode": z.string().describe(
    "Create mode for server, only valid values for this are Normal and Restore. Known values: Normal, Restore. Set at create; cannot change.",
  ).nullish(),
});

const UserIdentityInput = z.object({});

const ResourceIdentityInput = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
});

const ServerExternalAdministratorCreate: z.ZodType = z.object({
  "administratorType": z.string().nullish(),
  "principalType": z.string().nullish(),
  "login": z.string().nullish(),
  "sid": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "azureADOnlyAuthentication": z.boolean().nullish(),
  "status": z.string().nullish(),
});

const ServerPropertiesCreate: z.ZodType = z.object({
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "administrators": ServerExternalAdministratorCreate.nullish(),
  "restrictOutboundNetworkAccess": z.string().nullish(),
  "isIPv6Enabled": z.string().nullish(),
  "retentionDays": z.number().int().nullish(),
  "createMode": z.string().nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({});

const ResourceIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
  "type": z.string().nullish(),
});

const UserIdentityUpdate: z.ZodType = z.object({});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityUpdate.nullable())
    .nullish(),
  "type": z.string().nullish(),
});

const ServerPropertiesUpdate: z.ZodType = z.object({
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "restrictOutboundNetworkAccess": z.string().nullish(),
  "isIPv6Enabled": z.string().nullish(),
  "retentionDays": z.number().int().nullish(),
});

const ServerFirewallRulePropertiesInput = z.object({
  "startIpAddress": z.string().describe(
    "The start IP address of the firewall rule. Must be IPv4 format. Use value '0.0.0.0' for all Azure-internal IP addresses.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address of the firewall rule. Must be IPv4 format. Must be greater than or equal to startIpAddress. Use value '0.0.0.0' for all Azure-internal IP addresses.",
  ).nullish(),
});

const FirewallRuleInput = z.object({
  "name": z.string().describe("Resource name.").nullish(),
  "properties": ServerFirewallRulePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const NetworkIsolationSettingsInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "The resource id for the storage account used to store BACPAC file. If set, private endpoint connection will be created for the storage account. Must match storage account used for StorageUri parameter. Set at create; cannot change.",
  ).nullish(),
  "sqlServerResourceId": z.string().describe(
    "The resource id for the SQL server which is the target of this request. If set, private endpoint connection will be created for the SQL server. Must match server which is target of the operation. Set at create; cannot change.",
  ).nullish(),
});

const TdeCertificatePropertiesInput = z.object({
  "privateBlob": z.string().describe(
    "The base64 encoded certificate private blob.",
  ),
  "certPassword": z.string().meta({ sensitive: true }).describe(
    "The certificate password.",
  ).nullish(),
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

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "The actions required for private link service connection.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("Group IDs.").nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateProperty
    .describe("Connection state of the private endpoint connection.").nullish(),
  "provisioningState": z.string().describe(
    "State of the private endpoint connection.",
  ).nullish(),
});

const ServerPrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties",
  ).nullish(),
});

const ServerExternalAdministrator = z.looseObject({
  "administratorType": z.string().describe("Type of the sever administrator.")
    .nullish(),
  "principalType": z.string().describe(
    "Principal Type of the sever administrator.",
  ).nullish(),
  "login": z.string().describe("Login name of the server administrator.")
    .nullish(),
  "sid": z.string().describe("SID (object ID) of the server administrator.")
    .nullish(),
  "tenantId": z.string().describe("Tenant ID of the administrator.").nullish(),
  "azureADOnlyAuthentication": z.boolean().describe(
    "Azure Active Directory only Authentication enabled.",
  ).nullish(),
  "status": z.string().describe("The status of the external administrator.")
    .nullish(),
});

const ServerProperties = z.looseObject({
  "administratorLogin": z.string().describe(
    "Administrator username for the server. Once created it cannot be changed.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator login password (required for server creation).",
  ).nullish(),
  "version": z.string().describe("The version of the server.").nullish(),
  "state": z.string().describe("The state of the server.").nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "The fully qualified domain name of the server.",
  ).nullish(),
  "privateEndpointConnections": z.array(ServerPrivateEndpointConnection)
    .describe("List of private endpoint connections on a server").nullish(),
  "minimalTlsVersion": z.string().describe(
    "Minimal TLS version. Allowed values: 'None', 1.0', '1.1', '1.2', '1.3'",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled' or 'SecuredByPerimeter'",
  ).nullish(),
  "workspaceFeature": z.string().describe(
    "Whether or not existing server has a workspace created and if it allows connection from workspace",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The resource id of a user assigned identity to be used by default.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The Client id used for cross tenant CMK scenario",
  ).nullish(),
  "keyId": z.string().describe("A CMK URI of the key to use for encryption.")
    .nullish(),
  "administrators": ServerExternalAdministrator.describe(
    "The Azure Active Directory administrator can be utilized during server creation and for server updates, except for the azureADOnlyAuthentication property. To update the azureADOnlyAuthentication property, individual API must be used.",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.string().describe(
    "Whether or not to restrict outbound network access for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'",
  ).nullish(),
  "isIPv6Enabled": z.string().describe(
    "Whether or not to enable IPv6 support for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'",
  ).nullish(),
  "externalGovernanceStatus": z.string().describe(
    "Status of external governance.",
  ).nullish(),
  "retentionDays": z.number().int().describe(
    "Number of days this server will stay soft-deleted.",
  ).nullish(),
  "createMode": z.string().describe(
    "Create mode for server, only valid values for this are Normal and Restore.",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "clientId": z.string().describe("The Azure Active Directory client id.")
    .nullish(),
});

const ResourceIdentity = z.looseObject({
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource.",
  ).nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
});

const Server = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the server.").nullish(),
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
  "properties": ServerProperties.describe("Resource properties.").nullish(),
  "identity": ResourceIdentity.describe(
    "The Azure Active Directory identity of the server.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of sql server. This is metadata used for the Azure portal experience.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServerPropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ResourceIdentityUpdate.nullish(),
  "properties": ServerPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe("Name of the server (path parameter serverName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ServerPropertiesInput.describe("Resource properties.")
    .nullish(),
  "identity": ResourceIdentityInput.describe(
    "The Azure Active Directory identity of the server.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers. Registered at `@swamp/azure/sql/server`. */
export const model = {
  type: "@swamp/azure/sql/server",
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
      description: "Methods added: serverTableAuditingPoliciesListByServer",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Sql/servers as last read from Azure",
      schema: Server,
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
      description: "A server found by list, named from its ARM ID",
      schema: Server,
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
        "Create the server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a server.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The child resources to include in the response.",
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
    "listInaccessibleByServer": {
      description: "Gets a list of inaccessible databases in a logical server",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listInaccessibleByServer"],
          "listInaccessibleByServer",
          args,
          false,
        ),
    },
    "replace": {
      description: "Replaces all firewall rules on the server.",
      arguments: z.object({
        "values": z.array(FirewallRuleInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["replace"], "replace", args, true),
    },
    "listByServer": {
      description: "Gets a list of replication links.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByServer"],
          "listByServer",
          args,
          false,
        ),
    },
    "serverOperationsListByServer": {
      description: "Gets a list of operations performed on the server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverOperationsListByServer"],
          "serverOperationsListByServer",
          args,
          false,
        ),
    },
    "importDatabase": {
      description: "Imports a bacpac into a new database.",
      arguments: z.object({
        "databaseName": z.string().describe(
          "Name of the import database. Set at create; cannot change.",
        ).nullish(),
        "edition": z.string().describe(
          "Edition of the import database. Set at create; cannot change.",
        ).nullish(),
        "serviceObjectiveName": z.string().describe(
          "Service level objective name of the import database. Set at create; cannot change.",
        ).nullish(),
        "maxSizeBytes": z.string().describe(
          "Max size in bytes for the import database. Set at create; cannot change.",
        ).nullish(),
        "storageKeyType": z.string().describe(
          "Storage key type: StorageAccessKey, SharedAccessKey, or ManagedIdentity. Known values: SharedAccessKey, StorageAccessKey, ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "storageKey": z.string().describe(
          "Storage key for the storage account. If StorageKeyType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "storageUri": z.string().describe(
          "Storage Uri. Set at create; cannot change.",
        ).nullish(),
        "administratorLogin": z.string().describe(
          "Administrator login name. If AuthenticationType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "administratorLoginPassword": z.string().meta({ sensitive: true })
          .describe(
            "Administrator login password. If AuthenticationType is ManagedIdentity, this field should not be specified. Set at create; cannot change.",
          ).nullish(),
        "authenticationType": z.string().describe(
          "Type of credentials provided for access to the target SQL server: SQL, ADPassword or ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "networkIsolation": NetworkIsolationSettingsInput.describe(
          "Optional resource information to enable network isolation for request. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importDatabase"],
          "importDatabase",
          args,
          true,
          "secretResult",
        ),
    },
    "refreshStatus": {
      description: "Refresh external governance enablement status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshStatus"],
          "refreshStatus",
          args,
          true,
        ),
    },
    "serverUsagesListByServer": {
      description: "Gets server usages.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverUsagesListByServer"],
          "serverUsagesListByServer",
          args,
          false,
        ),
    },
    "serversCreate": {
      description: "Creates a TDE certificate for a given server.",
      arguments: z.object({
        "propertiesArg": TdeCertificatePropertiesInput.describe(
          "Resource properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serversCreate"],
          "serversCreate",
          args,
          true,
        ),
    },
    "serverTableAuditingPoliciesListByServer": {
      description:
        "Lists a server's table auditing policies. Table auditing is deprecated, use blob auditing instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverTableAuditingPoliciesListByServer"],
          "serverTableAuditingPoliciesListByServer",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
