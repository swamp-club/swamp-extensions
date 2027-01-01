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

// Auto-generated extension model for @swamp/azure/web-site/site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites.
 *
 * A web app, a mobile app backend, or an API app.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}",
    "lro": false,
    "query": [
      {
        "arg": "deleteMetrics",
        "wire": "deleteMetrics",
      },
      {
        "arg": "deleteEmptyServerFarm",
        "wire": "deleteEmptyServerFarm",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites",
    "lro": false,
    "query": [
      {
        "arg": "includeSlots",
        "wire": "includeSlots",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Web/sites",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "analyzeCustomHostnameSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/analyzeCustomHostname",
    "lro": false,
    "query": [
      {
        "arg": "hostName",
        "wire": "hostName",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "applySlotConfigurationSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/applySlotConfig",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "backupSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateApplicationSettingsSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/appsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listApplicationSettingsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/appsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateAuthSettingsSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/authsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getAuthSettingsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/authsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateAzureStorageAccountsSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/azurestorageaccounts",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listAzureStorageAccountsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/azurestorageaccounts/list",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateBackupConfigurationSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "deleteBackupConfigurationSlot": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getBackupConfigurationSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/backup/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateConnectionStringsSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/connectionstrings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listConnectionStringsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/connectionstrings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateMetadataSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/metadata",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listMetadataSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/metadata/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listPublishingCredentialsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/publishingcredentials/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "updateSitePushSettingsSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/pushsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSitePushSettingsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/pushsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getWebSiteContainerLogsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/containerlogs",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getContainerLogsZipSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/containerlogs/zip/download",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "discoverBackupSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/discoverbackup",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getFunctionsAdminTokenSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/functions/admin/token",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listHostKeysSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/listkeys",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSyncStatusSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/listsyncstatus",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "syncFunctionsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/sync",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "createOrUpdateHostSecretSlot": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/{keyType}/{keyName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "value",
        "wire": "value",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "keyType": "keyType",
      "keyName": "keyName",
    },
  },
  "deleteHostSecretSlot": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/{keyType}/{keyName}",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "keyType": "keyType",
      "keyName": "keyName",
    },
  },
  "listHybridConnectionsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hybridConnectionRelays",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listRelayServiceConnectionsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hybridconnection",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "isCloneableSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/iscloneable",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSiteBackupsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/listbackups",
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
      "slot": "slot",
    },
  },
  "listSyncFunctionTriggersSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/listsyncfunctiontriggerstatus",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getNetworkTraceOperationSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTrace/operationresults/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "operationId": "operationId",
    },
  },
  "startWebSiteNetworkTraceSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTrace/start",
    "lro": false,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "startWebSiteNetworkTraceOperationSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTrace/startOperation",
    "lro": true,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "stopWebSiteNetworkTraceSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTrace/stop",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getNetworkTracesSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTrace/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "operationId": "operationId",
    },
  },
  "getNetworkTraceOperationSlotV2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTraces/current/operationresults/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "operationId": "operationId",
    },
  },
  "getNetworkTracesSlotV2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/networkTraces/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
      "operationId": "operationId",
    },
  },
  "generateNewSitePublishingPasswordSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/newpassword",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listPerfMonCountersSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/perfcounters",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getSitePhpErrorLogFlagSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/phplogging",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listPremierAddOnsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/premieraddons",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "getPrivateLinkResourcesSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/privateLinkResources",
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
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listPublishingProfileXmlWithSecretsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/publishxml",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
      },
      {
        "arg": "includeDisasterRecoveryEndpoints",
        "wire": "includeDisasterRecoveryEndpoints",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "resetSlotConfigurationSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/resetSlotConfig",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "restartSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/restart",
    "lro": false,
    "query": [
      {
        "arg": "softRestart",
        "wire": "softRestart",
      },
      {
        "arg": "synchronous",
        "wire": "synchronous",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "restoreFromBackupBlobSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/restoreFromBackupBlob",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "restoreFromDeletedAppSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/restoreFromDeletedApp",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "restoreSnapshotSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/restoreSnapshot",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSlotDifferencesSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/slotsdiffs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "swapSlotSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/slotsswap",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSnapshotsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshots",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listSnapshotsFromDRSecondarySlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshotsdr",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "startSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/start",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "startNetworkTraceSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/startNetworkTrace",
    "lro": true,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "stopSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/stop",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "stopNetworkTraceSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/stopNetworkTrace",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "syncRepositorySlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/sync",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "syncFunctionTriggersSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/syncfunctiontriggers",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listUsagesSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "deployWorkflowArtifactsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/deployWorkflowArtifacts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appSettings",
        "wire": "appSettings",
      },
      {
        "arg": "files",
        "wire": "files",
      },
      {
        "arg": "filesToDelete",
        "wire": "filesToDelete",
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
    ],
    "pathArgs": {
      "slot": "slot",
    },
  },
  "listWorkflowsConnectionsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/listWorkflowsConnections",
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
    "pathArgs": {
      "slot": "slot",
    },
  },
  "analyzeCustomHostname": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/analyzeCustomHostname",
    "lro": false,
    "query": [
      {
        "arg": "hostName",
        "wire": "hostName",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "applySlotConfigToProduction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/applySlotConfig",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateApplicationSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/appsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listApplicationSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/appsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateAuthSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/authsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "getAuthSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/authsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateAzureStorageAccounts": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/azurestorageaccounts",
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "listAzureStorageAccounts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/azurestorageaccounts/list",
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "updateBackupConfiguration": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "deleteBackupConfiguration": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/backup",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getBackupConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/backup/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateConnectionStrings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/connectionstrings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listConnectionStrings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/connectionstrings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateMetadata": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/metadata",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listMetadata": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/metadata/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listPublishingCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/publishingcredentials/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "updateSitePushSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/pushsettings",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listSitePushSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/pushsettings/list",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getWebSiteContainerLogs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/containerlogs",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getContainerLogsZip": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/containerlogs/zip/download",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "discoverBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/discoverbackup",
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "getOneDeployStatus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/extensions/onedeploy",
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
    ],
  },
  "createOneDeployOperation": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/extensions/onedeploy",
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
    ],
  },
  "getFunctionsAdminToken": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/admin/token",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listHostKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/listkeys",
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
      "2018-02-01",
    ],
  },
  "listSyncStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/listsyncstatus",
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
      "2018-02-01",
    ],
  },
  "syncFunctions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/sync",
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
      "2018-02-01",
    ],
  },
  "createOrUpdateHostSecret": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/{keyType}/{keyName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "value",
        "wire": "value",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "keyType": "keyType",
      "keyName": "keyName",
    },
  },
  "deleteHostSecret": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/{keyType}/{keyName}",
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
      "2018-02-01",
    ],
    "pathArgs": {
      "keyType": "keyType",
      "keyName": "keyName",
    },
  },
  "listHybridConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hybridConnectionRelays",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listRelayServiceConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hybridconnection",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "isCloneable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/iscloneable",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listSiteBackups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/listbackups",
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
  "listSyncFunctionTriggers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/listsyncfunctiontriggerstatus",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "updateMachineKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/updatemachinekey",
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
    ],
  },
  "migrateStorage": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/migrate",
    "lro": true,
    "query": [
      {
        "arg": "subscriptionName",
        "wire": "subscriptionName",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "migrateMySql": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/migratemysql",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listNetworkSecurityPerimeterConfigurations": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations",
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
    ],
  },
  "getNetworkSecurityPerimeterConfiguration": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterReference}",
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
    ],
    "pathArgs": {
      "networkSecurityPerimeterReference": "networkSecurityPerimeterReference",
    },
  },
  "getNetworkTraceOperation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTrace/operationresults/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "startWebSiteNetworkTrace": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTrace/start",
    "lro": false,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "startWebSiteNetworkTraceOperation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTrace/startOperation",
    "lro": true,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "stopWebSiteNetworkTrace": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTrace/stop",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getNetworkTraces": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTrace/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "getNetworkTraceOperationV2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTraces/current/operationresults/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "getNetworkTracesV2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkTraces/{operationId}",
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
      "2018-11-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "generateNewSitePublishingPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/newpassword",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listPerfMonCounters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/perfcounters",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getSitePhpErrorLogFlag": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/phplogging",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listPremierAddOns": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/premieraddons",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "getPrivateLinkResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/privateLinkResources",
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
  "listPublishingProfileXmlWithSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/publishxml",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
      },
      {
        "arg": "includeDisasterRecoveryEndpoints",
        "wire": "includeDisasterRecoveryEndpoints",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "resetProductionSlotConfig": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/resetSlotConfig",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/restart",
    "lro": false,
    "query": [
      {
        "arg": "softRestart",
        "wire": "softRestart",
      },
      {
        "arg": "synchronous",
        "wire": "synchronous",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "restoreFromBackupBlob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/restoreFromBackupBlob",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "restoreFromDeletedApp": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/restoreFromDeletedApp",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "restoreSnapshot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/restoreSnapshot",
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
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "listSlotDifferencesFromProduction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slotsdiffs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "swapSlotWithProduction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slotsswap",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "preserveVnet",
        "wire": "preserveVnet",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listSnapshots": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshots",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listSnapshotsFromDRSecondary": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshotsdr",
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/start",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "startNetworkTrace": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/startNetworkTrace",
    "lro": true,
    "query": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "maxFrameLength",
        "wire": "maxFrameLength",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/stop",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "stopNetworkTrace": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/stopNetworkTrace",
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
      "2018-11-01",
      "2018-02-01",
    ],
  },
  "syncRepository": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/sync",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "syncFunctionTriggers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/syncfunctiontriggers",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "deployWorkflowArtifacts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/deployWorkflowArtifacts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appSettings",
        "wire": "appSettings",
      },
      {
        "arg": "files",
        "wire": "files",
      },
      {
        "arg": "filesToDelete",
        "wire": "filesToDelete",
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
    ],
  },
  "listWorkflowsConnections": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/listWorkflowsConnections",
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
  "listHistoryForWebApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendationHistory",
    "lro": false,
    "query": [
      {
        "arg": "expiredOnly",
        "wire": "expiredOnly",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "listRecommendedRulesForWebApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations",
    "lro": false,
    "query": [
      {
        "arg": "featured",
        "wire": "featured",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "disableAllForWebApp": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations/disable",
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
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "resetAllFiltersForWebApp": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations/reset",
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
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "regenerateAccessKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/regenerateAccessKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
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
    ],
    "pathArgs": {
      "workflowName": "workflowName",
    },
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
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
        "arg": "identityArg",
        "wire": "identity",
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
    ],
    "pathArgs": {
      "workflowName": "workflowName",
    },
  },
  "refreshSiteSilos": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/refreshSilos",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "listMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/metricdefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "details",
        "wire": "details",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "recover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recover",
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
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listBySite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/resourceHealthMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "copyProductionSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slotcopy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetSlot",
        "wire": "targetSlot",
      },
      {
        "arg": "siteConfig",
        "wire": "siteConfig",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "discoverRestore": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/backups/discover",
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
      "2016-08-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}",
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
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.siteScopedCertificatesEnabled",
        "2026-03-15",
        null,
      ],
      [
        "properties.hostNameSslStates[].hostType",
        "2016-08-01",
        null,
      ],
      [
        "properties.reserved",
        "2016-08-01",
        null,
      ],
      [
        "properties.isXenon",
        "2018-02-01",
        null,
      ],
      [
        "properties.hyperV",
        "2018-02-01",
        null,
      ],
      [
        "properties.dnsConfiguration",
        "2023-12-01",
        null,
      ],
      [
        "properties.dnsConfiguration.dnsServers",
        "2023-12-01",
        null,
      ],
      [
        "properties.dnsConfiguration.dnsAltServer",
        "2023-12-01",
        null,
      ],
      [
        "properties.dnsConfiguration.dnsRetryAttemptTimeout",
        "2023-12-01",
        null,
      ],
      [
        "properties.dnsConfiguration.dnsRetryAttemptCount",
        "2023-12-01",
        null,
      ],
      [
        "properties.dnsConfiguration.dnsMaxCacheTimeout",
        "2023-12-01",
        null,
      ],
      [
        "properties.outboundVnetRouting",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.allTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.applicationTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.contentShareTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.imagePullTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.backupRestoreTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.outboundVnetRouting.managedIdentityTraffic",
        "2026-03-15",
        null,
      ],
      [
        "properties.siteConfig.numberOfWorkers",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.defaultDocuments",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.netFrameworkVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.phpVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.pythonVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.nodeVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.powerShellVersion",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.linuxFxVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.windowsFxVersion",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.requestTracingEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.requestTracingExpirationTime",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.remoteDebuggingEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.remoteDebuggingVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.httpLoggingEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.acrUseManagedIdentityCreds",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.acrUserManagedIdentityID",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.logsDirectorySizeLimit",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.detailedErrorLoggingEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.publishingUsername",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.appSettings",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.appSettings[].name",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.appSettings[].value",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.metadata",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.metadata[].name",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.metadata[].value",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.connectionStrings",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.connectionStrings[].name",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.connectionStrings[].connectionString",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.connectionStrings[].type",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.handlerMappings",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.handlerMappings[].extension",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.handlerMappings[].scriptProcessor",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.handlerMappings[].arguments",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.documentRoot",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.scmType",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.use32BitWorkerProcess",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.webSocketsEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.alwaysOn",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.javaVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.javaContainer",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.javaContainerVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.appCommandLine",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.managedPipelineMode",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].virtualPath",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].physicalPath",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].preloadEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].virtualDirectories",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].virtualDirectories[].virtualPath",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.virtualApplications[].virtualDirectories[].physicalPath",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.loadBalancing",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].actionHostName",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].reroutePercentage",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].changeStep",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].changeIntervalInMinutes",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].minReroutePercentage",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].maxReroutePercentage",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].changeDecisionCallbackUrl",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.experiments.rampUpRules[].name",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.limits",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.limits.maxPercentageCpu",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.limits.maxMemoryInMb",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.limits.maxDiskSizeInMb",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.requests",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.requests.count",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.requests.timeInterval",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.privateBytesInKB",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].status",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].subStatus",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].win32Status",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].count",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].timeInterval",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodes[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequests",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequests.timeTaken",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequests.path",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequests.count",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequests.timeInterval",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequestsWithPath",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequestsWithPath[].timeTaken",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequestsWithPath[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequestsWithPath[].count",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.slowRequestsWithPath[].timeInterval",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodesRange",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodesRange[].statusCodes",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodesRange[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodesRange[].count",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.triggers.statusCodesRange[].timeInterval",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions.actionType",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions.customAction",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions.customAction.exe",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions.customAction.parameters",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoHealRules.actions.minProcessExecutionTime",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.tracingOptions",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.vnetName",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.vnetRouteAllEnabled",
        "2020-06-01",
        null,
      ],
      [
        "properties.siteConfig.vnetPrivatePortsCount",
        "2020-06-01",
        null,
      ],
      [
        "properties.siteConfig.cors",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.cors.allowedOrigins",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.cors.supportCredentials",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.push",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.kind",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.properties",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.properties.isPushEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.properties.tagWhitelistJson",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.properties.tagsRequiringAuth",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.push.properties.dynamicTagsJson",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.apiDefinition",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.apiDefinition.url",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.apiManagementConfig",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.apiManagementConfig.id",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.autoSwapSlotName",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.localMySqlEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.managedServiceIdentityId",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.xManagedServiceIdentityId",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.keyVaultReferenceIdentity",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].ipAddress",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].subnetMask",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].vnetSubnetResourceId",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].vnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].subnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].action",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].tag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].priority",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].description",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictions[].headers",
        "2020-06-01",
        null,
      ],
      [
        "properties.siteConfig.ipSecurityRestrictionsDefaultAction",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].ipAddress",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].subnetMask",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].vnetSubnetResourceId",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].vnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].subnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].action",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].tag",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].priority",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].description",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictions[].headers",
        "2020-06-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictionsDefaultAction",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.scmIpSecurityRestrictionsUseMain",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.http20Enabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.http20ProxyFlag",
        "2024-11-01",
        null,
      ],
      [
        "properties.siteConfig.minTlsVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.siteConfig.minTlsCipherSuite",
        "2023-01-01",
        null,
      ],
      [
        "properties.siteConfig.scmMinTlsVersion",
        "2020-06-01",
        null,
      ],
      [
        "properties.siteConfig.ftpsState",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.preWarmedInstanceCount",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.functionAppScaleLimit",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.elasticWebAppScaleLimit",
        "2022-09-01",
        null,
      ],
      [
        "properties.siteConfig.healthCheckPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.siteConfig.functionsRuntimeScaleMonitoringEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.websiteTimeZone",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.minimumElasticInstanceCount",
        "2020-12-01",
        null,
      ],
      [
        "properties.siteConfig.azureStorageAccounts",
        "2018-02-01",
        null,
      ],
      [
        "properties.siteConfig.publicNetworkAccess",
        "2020-12-01",
        null,
      ],
      [
        "properties.functionAppConfig",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.type",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.value",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.authentication",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.authentication.type",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.authentication.userAssignedIdentityResourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.deployment.storage.authentication.storageAccountConnectionStringName",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.runtime",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.runtime.name",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.runtime.version",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.alwaysReady",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.alwaysReady[].name",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.alwaysReady[].instanceCount",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.maximumInstanceCount",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.instanceMemoryMB",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.triggers",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.triggers.http",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.scaleAndConcurrency.triggers.http.perInstanceConcurrency",
        "2023-12-01",
        null,
      ],
      [
        "properties.functionAppConfig.siteUpdateStrategy",
        "2025-05-01",
        null,
      ],
      [
        "properties.functionAppConfig.siteUpdateStrategy.type",
        "2025-03-01",
        null,
      ],
      [
        "properties.daprConfig",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.enabled",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.appId",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.appPort",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.httpReadBufferSize",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.httpMaxRequestSize",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.logLevel",
        "2023-01-01",
        null,
      ],
      [
        "properties.daprConfig.enableApiLogging",
        "2023-01-01",
        null,
      ],
      [
        "properties.aiIntegration",
        "2026-03-15",
        null,
      ],
      [
        "properties.aiIntegration.apiSpecPath",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers[].description",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers[].enabled",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers[].endpoint",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.mcp.servers[].toolList",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth.jwksUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth.issuer",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth.audience",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth.wellKnownOpenIdConfiguration",
        "2025-03-01",
        null,
      ],
      [
        "properties.aiIntegration.siteAuth.scopes",
        "2025-03-01",
        null,
      ],
      [
        "properties.workloadProfileName",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceConfig",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceConfig.cpu",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceConfig.memory",
        "2023-01-01",
        null,
      ],
      [
        "properties.clientAffinityPartitioningEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.clientAffinityProxyEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.clientCertMode",
        "2020-06-01",
        null,
      ],
      [
        "properties.clientCertExclusionPaths",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipMode",
        "2024-04-01",
        null,
      ],
      [
        "properties.endToEndEncryptionEnabled",
        "2023-01-01",
        null,
      ],
      [
        "properties.sshEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.customDomainVerificationId",
        "2020-06-01",
        null,
      ],
      [
        "properties.dailyMemoryTimeQuota",
        "2016-08-01",
        null,
      ],
      [
        "properties.cloningInfo.sourceWebAppLocation",
        "2018-02-01",
        null,
      ],
      [
        "properties.httpsOnly",
        "2016-08-01",
        null,
      ],
      [
        "properties.redundancyMode",
        "2018-02-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-03-01",
        null,
      ],
      [
        "properties.storageAccountRequired",
        "2020-10-01",
        null,
      ],
      [
        "properties.keyVaultReferenceIdentity",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2024-04-01",
        null,
      ],
      [
        "properties.virtualNetworkSubnetId",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedEnvironmentId",
        "2022-09-01",
        null,
      ],
      [
        "properties.platformReleaseChannel",
        "2026-03-15",
        null,
      ],
      [
        "properties.maintenanceEnabled",
        "2026-07-15",
        null,
      ],
      [
        "identity",
        "2016-08-01",
        null,
      ],
      [
        "identity.type",
        "2016-08-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2018-02-01",
        null,
      ],
      [
        "extendedLocation",
        "2021-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HostNameSslStateInput = z.object({
  "name": z.string().describe("Hostname.").nullish(),
  "sslState": z.enum(["Disabled", "SniEnabled", "IpBasedEnabled"]).describe(
    "SSL type.",
  ).nullish(),
  "virtualIP": z.string().describe(
    "Virtual IP address assigned to the hostname if IP based SSL is enabled.",
  ).nullish(),
  "thumbprint": z.string().describe("SSL certificate thumbprint.").nullish(),
  "toUpdate": z.boolean().describe(
    "Set to <code>true</code> to update existing hostname.",
  ).nullish(),
  "hostType": z.enum(["Standard", "Repository"]).describe(
    "Indicates whether the hostname is a standard or repository hostname.",
  ).nullish(),
});

const SiteDnsConfigInput = z.object({
  "dnsServers": z.array(z.string()).describe(
    "List of custom DNS servers to be used by an app for lookups. Maximum 5 dns servers can be set.",
  ).nullish(),
  "dnsAltServer": z.string().describe(
    "Alternate DNS server to be used by apps. This property replicates the WEBSITE_DNS_ALT_SERVER app setting.",
  ).nullish(),
  "dnsRetryAttemptTimeout": z.number().int().describe(
    "Timeout for a single dns lookup in seconds. Allowed range: 1-30. Default is 3.",
  ).nullish(),
  "dnsRetryAttemptCount": z.number().int().describe(
    "Total number of retries for dns lookup. Allowed range: 1-5. Default is 3.",
  ).nullish(),
  "dnsMaxCacheTimeout": z.number().int().describe(
    "Custom time for DNS to be cached in seconds. Allowed range: 0-60. Default is 30 seconds. 0 means caching disabled.",
  ).nullish(),
});

const OutboundVnetRoutingInput = z.object({
  "allTraffic": z.boolean().describe(
    "Enables all other routing options defined in OutboundVnetRouting if this setting is set to true.",
  ).nullish(),
  "applicationTraffic": z.boolean().describe(
    "This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied. Previously called VnetRouteAllEnabled.",
  ).nullish(),
  "contentShareTraffic": z.boolean().describe(
    "Enables accessing content over virtual network. Previously called VnetContentShareEnabled",
  ).nullish(),
  "imagePullTraffic": z.boolean().describe(
    "Enables pulling image over Virtual Network. Previously called VnetImagePullEnabled.",
  ).nullish(),
  "backupRestoreTraffic": z.boolean().describe(
    "Enables Backup and Restore operations over virtual network. Previously called VnetBackupRestoreEnabled",
  ).nullish(),
  "managedIdentityTraffic": z.boolean().describe(
    "Enables Managed Identity operations over virtual network.",
  ).nullish(),
});

const NameValuePairInput = z.object({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const ConnStringInfoInput = z.object({
  "name": z.string().describe("Name of connection string.").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string value.",
  ).nullish(),
  "type": z.enum([
    "MySql",
    "SQLServer",
    "SQLAzure",
    "Custom",
    "NotificationHub",
    "ServiceBus",
    "EventHub",
    "ApiHub",
    "DocDb",
    "RedisCache",
    "PostgreSQL",
  ]).describe("Type of database.").nullish(),
});

const HandlerMappingInput = z.object({
  "extension": z.string().describe(
    "Requests with this extension will be handled using the specified FastCGI application.",
  ).nullish(),
  "scriptProcessor": z.string().describe(
    "The absolute path to the FastCGI application.",
  ).nullish(),
  "arguments": z.string().describe(
    "Command-line arguments to be passed to the script processor.",
  ).nullish(),
});

const VirtualDirectoryInput = z.object({
  "virtualPath": z.string().describe("Path to virtual application.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
});

const VirtualApplicationInput = z.object({
  "virtualPath": z.string().describe("Virtual path.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
  "preloadEnabled": z.boolean().describe(
    "<code>true</code> if preloading is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "virtualDirectories": z.array(VirtualDirectoryInput).describe(
    "Virtual directories for virtual application.",
  ).nullish(),
});

const RampUpRuleInput = z.object({
  "actionHostName": z.string().describe(
    "Hostname of a slot to which the traffic will be redirected if decided to. E.g. myapp-stage.azurewebsites.net.",
  ).nullish(),
  "reroutePercentage": z.number().describe(
    "Percentage of the traffic which will be redirected to <code>ActionHostName</code>.",
  ).nullish(),
  "changeStep": z.number().describe(
    "In auto ramp up scenario this is the step to add/remove from <code>ReroutePercentage</code> until it reaches \\n<code>MinReroutePercentage</code> or\n<code>MaxReroutePercentage</code>. Site metrics are checked every N minutes specified in <code>ChangeIntervalInMinutes</code>.\\nCustom decision algorithm\ncan be provided in TiPCallback site extension which URL can be specified in <code>ChangeDecisionCallbackUrl</code>.",
  ).nullish(),
  "changeIntervalInMinutes": z.number().int().describe(
    "Specifies interval in minutes to reevaluate ReroutePercentage.",
  ).nullish(),
  "minReroutePercentage": z.number().describe(
    "Specifies lower boundary above which ReroutePercentage will stay.",
  ).nullish(),
  "maxReroutePercentage": z.number().describe(
    "Specifies upper boundary below which ReroutePercentage will stay.",
  ).nullish(),
  "changeDecisionCallbackUrl": z.string().describe(
    "Custom decision algorithm can be provided in TiPCallback site extension which URL can be specified.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule. The recommended name would be to point to the slot which will receive the traffic in the experiment.",
  ).nullish(),
});

const ExperimentsInput = z.object({
  "rampUpRules": z.array(RampUpRuleInput).describe("List of ramp-up rules.")
    .nullish(),
});

const SiteLimitsInput = z.object({
  "maxPercentageCpu": z.number().describe(
    "Maximum allowed CPU usage percentage.",
  ).nullish(),
  "maxMemoryInMb": z.number().int().describe(
    "Maximum allowed memory usage in MB.",
  ).nullish(),
  "maxDiskSizeInMb": z.number().int().describe(
    "Maximum allowed disk size usage in MB.",
  ).nullish(),
});

const RequestsBasedTriggerInput = z.object({
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesBasedTriggerInput = z.object({
  "status": z.number().int().describe("HTTP status code.").nullish(),
  "subStatus": z.number().int().describe("Request Sub Status.").nullish(),
  "win32Status": z.number().int().describe("Win32 error code.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
  "path": z.string().describe("Request Path").nullish(),
});

const SlowRequestsBasedTriggerInput = z.object({
  "timeTaken": z.string().describe("Time taken.").nullish(),
  "path": z.string().describe("Request Path.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesRangeBasedTriggerInput = z.object({
  "statusCodes": z.string().describe("HTTP status code.").nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const AutoHealTriggersInput = z.object({
  "requests": RequestsBasedTriggerInput.describe(
    "A rule based on total requests.",
  ).nullish(),
  "privateBytesInKB": z.number().int().describe(
    "A rule based on private bytes.",
  ).nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerInput).describe(
    "A rule based on status codes.",
  ).nullish(),
  "slowRequests": SlowRequestsBasedTriggerInput.describe(
    "A rule based on request execution time.",
  ).nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerInput).describe(
    "A rule based on multiple Slow Requests Rule with path",
  ).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerInput).describe(
    "A rule based on status codes ranges.",
  ).nullish(),
});

const AutoHealCustomActionInput = z.object({
  "exe": z.string().describe("Executable to be run.").nullish(),
  "parameters": z.string().describe("Parameters for the executable.").nullish(),
});

const AutoHealActionsInput = z.object({
  "actionType": z.enum(["Recycle", "LogEvent", "CustomAction"]).describe(
    "Predefined action to be taken.",
  ).nullish(),
  "customAction": AutoHealCustomActionInput.describe(
    "Custom action to be taken.",
  ).nullish(),
  "minProcessExecutionTime": z.string().describe(
    "Minimum time the process must execute\nbefore taking the action",
  ).nullish(),
});

const AutoHealRulesInput = z.object({
  "triggers": AutoHealTriggersInput.describe(
    "Conditions that describe when to execute the auto-heal actions.",
  ).nullish(),
  "actions": AutoHealActionsInput.describe(
    "Actions to be executed when a rule is triggered.",
  ).nullish(),
});

const CorsSettingsInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin\ncalls (for example: http://example.com:12345). Use "*" to allow all.',
  ).nullish(),
  "supportCredentials": z.boolean().describe(
    "Gets or sets whether CORS requests with credentials are allowed. See\nhttps://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#Requests_with_credentials\nfor more details.",
  ).nullish(),
});

const PushSettingsPropertiesInput = z.object({
  "isPushEnabled": z.boolean().describe(
    "Gets or sets a flag indicating whether the Push endpoint is enabled.",
  ),
  "tagWhitelistJson": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that are whitelisted for use by the push registration endpoint.",
  ).nullish(),
  "tagsRequiringAuth": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that require user authentication to be used in the push registration endpoint.\nTags can consist of alphanumeric characters and the following:\n'_', '@', '#', '.', ':', '-'. \nValidation should be performed at the PushRequestHandler.",
  ).nullish(),
  "dynamicTagsJson": z.string().describe(
    "Gets or sets a JSON string containing a list of dynamic tags that will be evaluated from user claims in the push registration endpoint.",
  ).nullish(),
});

const PushSettingsInput = z.object({
  "kind": z.string().describe("Kind of resource.").nullish(),
  "properties": PushSettingsPropertiesInput.describe(
    "PushSettings resource specific properties",
  ).nullish(),
});

const ApiDefinitionInfoInput = z.object({
  "url": z.string().describe("The URL of the API definition.").nullish(),
});

const ApiManagementConfigInput = z.object({
  "id": z.string().describe("APIM-Api Identifier.").nullish(),
});

const IpSecurityRestrictionInput = z.object({
  "ipAddress": z.string().describe(
    "IP address the security restriction is valid for.\nIt can be in form of pure ipv4 address (required SubnetMask property) or\nCIDR notation such as ipv4/mask (leading bit match). For CIDR,\nSubnetMask property must not be specified.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "Subnet mask for the range of IP addresses the restriction is valid for.",
  ).nullish(),
  "vnetSubnetResourceId": z.string().describe("Virtual network resource id")
    .nullish(),
  "vnetTrafficTag": z.number().int().describe("(internal) Vnet traffic tag")
    .nullish(),
  "subnetTrafficTag": z.number().int().describe("(internal) Subnet traffic tag")
    .nullish(),
  "action": z.string().describe("Allow or Deny access for this IP range.")
    .nullish(),
  "tag": z.string().describe(
    "Defines what this IP filter will be used for. This is to support IP filtering on proxies. Known values: Default, XffProxy, ServiceTag.",
  ).nullish(),
  "priority": z.number().int().describe("Priority of IP restriction rule.")
    .nullish(),
  "name": z.string().describe("IP restriction rule name.").nullish(),
  "description": z.string().describe("IP restriction rule description.")
    .nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "IP restriction rule headers.\nX-Forwarded-Host (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-Host#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), all hosts(or lack of) are allowed.\n- A value is compared using ordinal-ignore-case (excluding port number).\n- Subdomain wildcards are permitted but don't match the root domain. For example, *.contoso.com matches the subdomain foo.contoso.com\nbut not the root domain contoso.com or multi-level foo.bar.contoso.com\n- Unicode host names are allowed but are converted to Punycode for matching.\n\nX-Forwarded-For (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-For#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), any forwarded-for chains (or lack of) are allowed.\n- If any address (excluding port number) in the chain (comma separated) matches the CIDR defined by the property.\n\nX-Azure-FDID and X-FD-HealthProbe.\nThe matching logic is exact match.",
  ).nullish(),
});

const AzureStorageInfoValueInput = z.object({
  "type": z.enum(["AzureFiles", "AzureBlob"]).describe("Type of storage.")
    .nullish(),
  "accountName": z.string().describe("Name of the storage account.").nullish(),
  "shareName": z.string().describe(
    "Name of the file share (container name, for Blob storage).",
  ).nullish(),
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "Access key for the storage account.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Path to mount the storage within the site's runtime environment.",
  ).nullish(),
  "protocol": z.string().describe(
    "Mounting protocol to use for the storage account. Known values: Smb, Http, Nfs.",
  ).nullish(),
});

const SiteConfigInput = z.object({
  "numberOfWorkers": z.number().int().describe("Number of workers.").nullish(),
  "defaultDocuments": z.array(z.string()).describe("Default documents.")
    .nullish(),
  "netFrameworkVersion": z.string().describe(".NET Framework version.")
    .nullish(),
  "phpVersion": z.string().describe("Version of PHP.").nullish(),
  "pythonVersion": z.string().describe("Version of Python.").nullish(),
  "nodeVersion": z.string().describe("Version of Node.js.").nullish(),
  "powerShellVersion": z.string().describe("Version of PowerShell.").nullish(),
  "linuxFxVersion": z.string().describe("Linux App Framework and version")
    .nullish(),
  "windowsFxVersion": z.string().describe("Xenon App Framework and version")
    .nullish(),
  "requestTracingEnabled": z.boolean().describe(
    "<code>true</code> if request tracing is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "requestTracingExpirationTime": z.string().describe(
    "Request tracing expiration time.",
  ).nullish(),
  "remoteDebuggingEnabled": z.boolean().describe(
    "<code>true</code> if remote debugging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "remoteDebuggingVersion": z.string().describe("Remote debugging version.")
    .nullish(),
  "httpLoggingEnabled": z.boolean().describe(
    "<code>true</code> if HTTP logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "acrUseManagedIdentityCreds": z.boolean().describe(
    "Flag to use Managed Identity Creds for ACR pull",
  ).nullish(),
  "acrUserManagedIdentityID": z.string().describe(
    "If using user managed identity, the user managed identity ClientId",
  ).nullish(),
  "logsDirectorySizeLimit": z.number().int().describe(
    "HTTP logs directory size limit.",
  ).nullish(),
  "detailedErrorLoggingEnabled": z.boolean().describe(
    "<code>true</code> if detailed error logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "publishingUsername": z.string().describe("Publishing user name.").nullish(),
  "appSettings": z.array(NameValuePairInput).describe(
    "Application settings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "metadata": z.array(NameValuePairInput).describe(
    "Application metadata. This property cannot be retrieved, since it may contain secrets.",
  ).nullish(),
  "connectionStrings": z.array(ConnStringInfoInput).describe(
    "Connection strings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "handlerMappings": z.array(HandlerMappingInput).describe("Handler mappings.")
    .nullish(),
  "documentRoot": z.string().describe("Document root.").nullish(),
  "scmType": z.string().describe(
    "SCM type. Known values: None, Dropbox, Tfs, LocalGit, GitHub, CodePlexGit, CodePlexHg, BitbucketGit, BitbucketHg, ExternalGit, ExternalHg, OneDrive, VSO, VSTSRM.",
  ).nullish(),
  "use32BitWorkerProcess": z.boolean().describe(
    "<code>true</code> to use 32-bit worker process; otherwise, <code>false</code>.",
  ).nullish(),
  "webSocketsEnabled": z.boolean().describe(
    "<code>true</code> if WebSocket is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "alwaysOn": z.boolean().describe(
    "<code>true</code> if Always On is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "javaVersion": z.string().describe("Java version.").nullish(),
  "javaContainer": z.string().describe("Java container.").nullish(),
  "javaContainerVersion": z.string().describe("Java container version.")
    .nullish(),
  "appCommandLine": z.string().describe("App command line to launch.")
    .nullish(),
  "managedPipelineMode": z.enum(["Integrated", "Classic"]).describe(
    "Managed pipeline mode.",
  ).nullish(),
  "virtualApplications": z.array(VirtualApplicationInput).describe(
    "Virtual applications.",
  ).nullish(),
  "loadBalancing": z.enum([
    "WeightedRoundRobin",
    "LeastRequests",
    "LeastResponseTime",
    "WeightedTotalTraffic",
    "RequestHash",
    "PerSiteRoundRobin",
    "LeastRequestsWithTieBreaker",
  ]).describe("Site load balancing.").nullish(),
  "experiments": ExperimentsInput.describe(
    "This is work around for polymorphic types.",
  ).nullish(),
  "limits": SiteLimitsInput.describe("Site limits.").nullish(),
  "autoHealEnabled": z.boolean().describe(
    "<code>true</code> if Auto Heal is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "autoHealRules": AutoHealRulesInput.describe("Auto Heal rules.").nullish(),
  "tracingOptions": z.string().describe("Tracing options.").nullish(),
  "vnetName": z.string().describe(
    "Virtual Network name. Set at create; cannot change.",
  ).nullish(),
  "vnetRouteAllEnabled": z.boolean().describe(
    "Virtual Network Route All enabled. This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied.",
  ).nullish(),
  "vnetPrivatePortsCount": z.number().int().describe(
    "The number of private ports assigned to this app. These will be assigned dynamically on runtime.",
  ).nullish(),
  "cors": CorsSettingsInput.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "push": PushSettingsInput.describe("Push endpoint settings.").nullish(),
  "apiDefinition": ApiDefinitionInfoInput.describe(
    "Information about the formal API definition for the app.",
  ).nullish(),
  "apiManagementConfig": ApiManagementConfigInput.describe(
    "Azure API management settings linked to the app.",
  ).nullish(),
  "autoSwapSlotName": z.string().describe("Auto-swap slot name.").nullish(),
  "localMySqlEnabled": z.boolean().describe(
    "<code>true</code> to enable local MySQL; otherwise, <code>false</code>.",
  ).nullish(),
  "managedServiceIdentityId": z.number().int().describe(
    "Managed Service Identity Id",
  ).nullish(),
  "xManagedServiceIdentityId": z.number().int().describe(
    "Explicit Managed Service Identity Id",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionInput).describe(
    "IP security restrictions for main.",
  ).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for main access restriction if no rules are matched. Known values: Allow, Deny.",
  ).nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionInput).describe(
    "IP security restrictions for scm.",
  ).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for scm access restriction if no rules are matched. Known values: Allow, Deny.",
  ).nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().describe(
    "IP security restrictions for scm to use main.",
  ).nullish(),
  "http20Enabled": z.boolean().describe(
    "Http20Enabled: configures a web site to allow clients to connect over http2.0",
  ).nullish(),
  "http20ProxyFlag": z.number().int().describe(
    "Http20ProxyFlag: Configures a website to allow http2.0 to pass be proxied all the way to the app. 0 = disabled, 1 = pass through all http2 traffic, 2 = pass through gRPC only.",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    "MinTlsVersion: configures the minimum version of TLS required for SSL requests Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "minTlsCipherSuite": z.string().describe(
    "The minimum strength TLS cipher suite allowed for an application Known values: TLS_AES_256_GCM_SHA384, TLS_AES_128_GCM_SHA256, TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384, TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256, TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256, TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384, TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA, TLS_RSA_WITH_AES_256_GCM_SHA384, TLS_RSA_WITH_AES_128_GCM_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA256, TLS_RSA_WITH_AES_128_CBC_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA, TLS_RSA_WITH_AES_128_CBC_SHA.",
  ).nullish(),
  "scmMinTlsVersion": z.string().describe(
    "ScmMinTlsVersion: configures the minimum version of TLS required for SSL requests for SCM site Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "ftpsState": z.string().describe(
    "State of FTP / FTPS service Known values: AllAllowed, FtpsOnly, Disabled.",
  ).nullish(),
  "preWarmedInstanceCount": z.number().int().describe(
    "Number of preWarmed instances.\nThis setting only applies to the Consumption and Elastic Plans",
  ).nullish(),
  "functionAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to the Consumption and Elastic Premium Plans",
  ).nullish(),
  "elasticWebAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to apps in plans where ElasticScaleEnabled is <code>true</code>",
  ).nullish(),
  "healthCheckPath": z.string().describe("Health check path").nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether functions runtime scale monitoring is enabled. When enabled,\nthe ScaleController will not monitor event sources directly, but will instead call to the\nruntime to get scale status.",
  ).nullish(),
  "websiteTimeZone": z.string().describe(
    "Sets the time zone a site uses for generating timestamps. Compatible with Linux and Windows App Service. Setting the WEBSITE_TIME_ZONE app setting takes precedence over this config. For Linux, expects tz database values https://www.iana.org/time-zones (for a quick reference see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For Windows, expects one of the time zones listed under HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones",
  ).nullish(),
  "minimumElasticInstanceCount": z.number().int().describe(
    "Number of minimum instance count for a site\nThis setting only applies to the Elastic Plans",
  ).nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueInput.nullable(),
  ).describe("List of Azure Storage Accounts.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic.",
  ).nullish(),
});

const FunctionsDeploymentStorageAuthenticationInput = z.object({
  "type": z.string().describe(
    "Property to select authentication type to access the selected storage account. Available options: SystemAssignedIdentity, UserAssignedIdentity, StorageAccountConnectionString. Known values: SystemAssignedIdentity, UserAssignedIdentity, StorageAccountConnectionString.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "Use this property for UserAssignedIdentity. Set the resource ID of the identity. Do not set a value for this property when using other authentication type.",
  ).nullish(),
  "storageAccountConnectionStringName": z.string().describe(
    "Use this property for StorageAccountConnectionString. Set the name of the app setting that has the storage account connection string. Do not set a value for this property when using other authentication type.",
  ).nullish(),
});

const FunctionsDeploymentStorageInput = z.object({
  "type": z.string().describe(
    "Property to select Azure Storage type. Available options: blobContainer. Known values: blobContainer.",
  ).nullish(),
  "value": z.string().describe(
    "Property to set the URL for the selected Azure Storage type. Example: For blobContainer, the value could be https://<storageAccountName>.blob.core.windows.net/<containerName>.",
  ).nullish(),
  "authentication": FunctionsDeploymentStorageAuthenticationInput.describe(
    "Authentication method to access the storage account for deployment.",
  ).nullish(),
});

const FunctionsDeploymentInput = z.object({
  "storage": FunctionsDeploymentStorageInput.describe(
    "Storage for deployed package used by the function app.",
  ).nullish(),
});

const FunctionsRuntimeInput = z.object({
  "name": z.string().describe(
    "Function app runtime name. Available options: dotnet-isolated, node, java, powershell, python, custom Known values: dotnet-isolated, node, java, powershell, python, go, custom.",
  ).nullish(),
  "version": z.string().nullable().describe(
    "Function app runtime version. Example: 8 (for dotnet-isolated)",
  ).nullish(),
});

const FunctionsAlwaysReadyConfigInput = z.object({
  "name": z.string().describe(
    "Either a function group or a function name is required. For additional information see https://aka.ms/flexconsumption/alwaysready.",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Sets the number of 'Always Ready' instances for a given function group or a specific function. For additional information see https://aka.ms/flexconsumption/alwaysready.",
  ).nullish(),
});

const FunctionsScaleAndConcurrencyTriggersHttpInput = z.object({
  "perInstanceConcurrency": z.number().int().describe(
    "The maximum number of concurrent HTTP trigger invocations per instance.",
  ).nullish(),
});

const FunctionsScaleAndConcurrencyTriggersInput = z.object({
  "http": FunctionsScaleAndConcurrencyTriggersHttpInput.describe(
    "Scale and concurrency settings for the HTTP trigger.",
  ).nullish(),
});

const FunctionsScaleAndConcurrencyInput = z.object({
  "alwaysReady": z.array(FunctionsAlwaysReadyConfigInput).describe(
    "'Always Ready' configuration for the function app.",
  ).nullish(),
  "maximumInstanceCount": z.number().int().describe(
    "The maximum number of on demand instances per function group.",
  ).nullish(),
  "instanceMemoryMB": z.number().int().describe(
    "Set the amount of memory allocated to each instance of the function app in MB. CPU and network bandwidth are allocated proportionally.",
  ).nullish(),
  "triggers": FunctionsScaleAndConcurrencyTriggersInput.describe(
    "Scale and concurrency settings for the function app triggers.",
  ).nullish(),
});

const FunctionsSiteUpdateStrategyInput = z.object({
  "type": z.string().describe(
    "Function app site update strategy type. Available options: Recreate, RollingUpdate Known values: Recreate, RollingUpdate.",
  ).nullish(),
});

const FunctionAppConfigInput = z.object({
  "deployment": FunctionsDeploymentInput.describe(
    "Function app deployment configuration.",
  ).nullish(),
  "runtime": FunctionsRuntimeInput.describe("Function app runtime settings.")
    .nullish(),
  "scaleAndConcurrency": FunctionsScaleAndConcurrencyInput.describe(
    "Function app scale and concurrency settings.",
  ).nullish(),
  "siteUpdateStrategy": FunctionsSiteUpdateStrategyInput.describe(
    "Function app site update strategy configuration.",
  ).nullish(),
});

const DaprConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appPort": z.number().int().describe(
    "Tells Dapr which port your application is listening on",
  ).nullish(),
  "httpReadBufferSize": z.number().int().describe(
    "Dapr max size of http header read buffer in KB to handle when sending multi-KB headers. Default is 65KB.",
  ).nullish(),
  "httpMaxRequestSize": z.number().int().describe(
    "Increasing max size of request body http servers parameter in MB to handle uploading of big files. Default is 4 MB.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Sets the log level for the Dapr sidecar. Allowed values are debug, info, warn, error. Default is info. Known values: info, debug, warn, error.",
  ).nullish(),
  "enableApiLogging": z.boolean().describe(
    "Enables API logging for the Dapr sidecar",
  ).nullish(),
});

const McpServerConfigInput = z.object({
  "name": z.string().describe("The name of the MCP server.").nullish(),
  "description": z.string().describe("The description of the MCP server.")
    .nullish(),
  "enabled": z.boolean().describe(
    "Whether the MCP server is enabled. Defaults to true when not specified on creation.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint path for the MCP server.")
    .nullish(),
  "toolList": z.array(z.string()).describe(
    "The list of tools exposed by this MCP server.",
  ).nullish(),
});

const McpSettingsInput = z.object({
  "servers": z.array(McpServerConfigInput).describe(
    "Array of MCP server configurations. This array is replaced in its entirety on update; individual servers cannot be patched independently. An empty array signals that MCP should be disabled/deleted.",
  ).nullish(),
});

const SiteAuthInfoInput = z.object({
  "jwksUri": z.string().describe("JWKS URL for verifying JWT signatures.")
    .nullish(),
  "issuer": z.string().describe(
    "Expected 'iss' claim. Required for custom site authentication if `wellKnownOpenIdConfiguration` is not provided.",
  ).nullish(),
  "audience": z.string().describe("Expected 'aud' claim.").nullish(),
  "wellKnownOpenIdConfiguration": z.string().describe(
    "OIDC metadata URL. Required for custom site authentication if `issuer` is not provided.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "OAuth scopes for Protected Resource Metadata (PRM). Required for custom site authentication.",
  ).nullish(),
});

const AiIntegrationInput = z.object({
  "apiSpecPath": z.string().describe(
    "Relative path to the API specification file from /home in site files.",
  ).nullish(),
  "mcp": McpSettingsInput.describe("MCP configuration.").nullish(),
  "siteAuth": SiteAuthInfoInput.describe(
    "External auth configuration for the MCP endpoint (used when EasyAuth is not enabled).",
  ).nullish(),
});

const ResourceConfigInput = z.object({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "1Gi"').nullish(),
});

const HostingEnvironmentProfileInput = z.object({
  "id": z.string().describe("Resource ID of the App Service Environment.")
    .nullish(),
});

const CloningInfoInput = z.object({
  "correlationId": z.string().describe(
    "Correlation ID of cloning operation. This ID ties multiple cloning operations\ntogether to use the same snapshot.",
  ).nullish(),
  "overwrite": z.boolean().describe(
    "<code>true</code> to overwrite destination app; otherwise, <code>false</code>.",
  ).nullish(),
  "cloneCustomHostNames": z.boolean().describe(
    "<code>true</code> to clone custom hostnames from source app; otherwise, <code>false</code>.",
  ).nullish(),
  "cloneSourceControl": z.boolean().describe(
    "<code>true</code> to clone source control from source app; otherwise, <code>false</code>.",
  ).nullish(),
  "sourceWebAppId": z.string().describe(
    "ARM resource ID of the source app. App resource ID is of the form\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName} for production slots and\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName}/slots/{slotName} for other slots.",
  ),
  "sourceWebAppLocation": z.string().describe(
    "Location of source app ex: West US or North Europe",
  ).nullish(),
  "hostingEnvironment": z.string().describe("App Service Environment.")
    .nullish(),
  "appSettingsOverrides": z.record(z.string(), z.string().nullable()).describe(
    "Application setting overrides for cloned app. If specified, these settings override the settings cloned\nfrom source app. Otherwise, application settings from source app are retained.",
  ).nullish(),
  "configureLoadBalancing": z.boolean().describe(
    "<code>true</code> to configure load balancing for source and destination app.",
  ).nullish(),
  "trafficManagerProfileId": z.string().describe(
    "ARM resource ID of the Traffic Manager profile to use, if it exists. Traffic Manager resource ID is of the form\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{profileName}.",
  ).nullish(),
  "trafficManagerProfileName": z.string().describe(
    "Name of Traffic Manager profile to create. This is only needed if Traffic Manager profile does not already exist.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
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

const ExtendedLocationInput = z.object({
  "name": z.string().describe("Name of extended location.").nullish(),
});

const HostNameSslStateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "sslState": z.string().nullish(),
  "virtualIP": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "toUpdate": z.boolean().nullish(),
  "hostType": z.string().nullish(),
});

const SiteDnsConfigCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
  "dnsAltServer": z.string().nullish(),
  "dnsRetryAttemptTimeout": z.number().int().nullish(),
  "dnsRetryAttemptCount": z.number().int().nullish(),
  "dnsMaxCacheTimeout": z.number().int().nullish(),
});

const OutboundVnetRoutingCreate: z.ZodType = z.object({
  "allTraffic": z.boolean().nullish(),
  "applicationTraffic": z.boolean().nullish(),
  "contentShareTraffic": z.boolean().nullish(),
  "imagePullTraffic": z.boolean().nullish(),
  "backupRestoreTraffic": z.boolean().nullish(),
  "managedIdentityTraffic": z.boolean().nullish(),
});

const NameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConnStringInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "type": z.string().nullish(),
});

const HandlerMappingCreate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "scriptProcessor": z.string().nullish(),
  "arguments": z.string().nullish(),
});

const VirtualDirectoryCreate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
});

const VirtualApplicationCreate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
  "preloadEnabled": z.boolean().nullish(),
  "virtualDirectories": z.array(VirtualDirectoryCreate).nullish(),
});

const RampUpRuleCreate: z.ZodType = z.object({
  "actionHostName": z.string().nullish(),
  "reroutePercentage": z.number().nullish(),
  "changeStep": z.number().nullish(),
  "changeIntervalInMinutes": z.number().int().nullish(),
  "minReroutePercentage": z.number().nullish(),
  "maxReroutePercentage": z.number().nullish(),
  "changeDecisionCallbackUrl": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExperimentsCreate: z.ZodType = z.object({
  "rampUpRules": z.array(RampUpRuleCreate).nullish(),
});

const SiteLimitsCreate: z.ZodType = z.object({
  "maxPercentageCpu": z.number().nullish(),
  "maxMemoryInMb": z.number().int().nullish(),
  "maxDiskSizeInMb": z.number().int().nullish(),
});

const RequestsBasedTriggerCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesBasedTriggerCreate: z.ZodType = z.object({
  "status": z.number().int().nullish(),
  "subStatus": z.number().int().nullish(),
  "win32Status": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
  "path": z.string().nullish(),
});

const SlowRequestsBasedTriggerCreate: z.ZodType = z.object({
  "timeTaken": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesRangeBasedTriggerCreate: z.ZodType = z.object({
  "statusCodes": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const AutoHealTriggersCreate: z.ZodType = z.object({
  "requests": RequestsBasedTriggerCreate.nullish(),
  "privateBytesInKB": z.number().int().nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerCreate).nullish(),
  "slowRequests": SlowRequestsBasedTriggerCreate.nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerCreate).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerCreate).nullish(),
});

const AutoHealCustomActionCreate: z.ZodType = z.object({
  "exe": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const AutoHealActionsCreate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
  "customAction": AutoHealCustomActionCreate.nullish(),
  "minProcessExecutionTime": z.string().nullish(),
});

const AutoHealRulesCreate: z.ZodType = z.object({
  "triggers": AutoHealTriggersCreate.nullish(),
  "actions": AutoHealActionsCreate.nullish(),
});

const CorsSettingsCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "supportCredentials": z.boolean().nullish(),
});

const PushSettingsPropertiesCreate: z.ZodType = z.object({
  "isPushEnabled": z.boolean().nullish(),
  "tagWhitelistJson": z.string().nullish(),
  "tagsRequiringAuth": z.string().nullish(),
  "dynamicTagsJson": z.string().nullish(),
});

const PushSettingsCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": PushSettingsPropertiesCreate.nullish(),
});

const ApiDefinitionInfoCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ApiManagementConfigCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpSecurityRestrictionCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "vnetSubnetResourceId": z.string().nullish(),
  "vnetTrafficTag": z.number().int().nullish(),
  "subnetTrafficTag": z.number().int().nullish(),
  "action": z.string().nullish(),
  "tag": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
});

const AzureStorageInfoValueCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "accountName": z.string().nullish(),
  "shareName": z.string().nullish(),
  "accessKey": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const SiteConfigCreate: z.ZodType = z.object({
  "numberOfWorkers": z.number().int().nullish(),
  "defaultDocuments": z.array(z.string()).nullish(),
  "netFrameworkVersion": z.string().nullish(),
  "phpVersion": z.string().nullish(),
  "pythonVersion": z.string().nullish(),
  "nodeVersion": z.string().nullish(),
  "powerShellVersion": z.string().nullish(),
  "linuxFxVersion": z.string().nullish(),
  "windowsFxVersion": z.string().nullish(),
  "requestTracingEnabled": z.boolean().nullish(),
  "requestTracingExpirationTime": z.string().nullish(),
  "remoteDebuggingEnabled": z.boolean().nullish(),
  "remoteDebuggingVersion": z.string().nullish(),
  "httpLoggingEnabled": z.boolean().nullish(),
  "acrUseManagedIdentityCreds": z.boolean().nullish(),
  "acrUserManagedIdentityID": z.string().nullish(),
  "logsDirectorySizeLimit": z.number().int().nullish(),
  "detailedErrorLoggingEnabled": z.boolean().nullish(),
  "publishingUsername": z.string().nullish(),
  "appSettings": z.array(NameValuePairCreate).nullish(),
  "metadata": z.array(NameValuePairCreate).nullish(),
  "connectionStrings": z.array(ConnStringInfoCreate).nullish(),
  "handlerMappings": z.array(HandlerMappingCreate).nullish(),
  "documentRoot": z.string().nullish(),
  "scmType": z.string().nullish(),
  "use32BitWorkerProcess": z.boolean().nullish(),
  "webSocketsEnabled": z.boolean().nullish(),
  "alwaysOn": z.boolean().nullish(),
  "javaVersion": z.string().nullish(),
  "javaContainer": z.string().nullish(),
  "javaContainerVersion": z.string().nullish(),
  "appCommandLine": z.string().nullish(),
  "managedPipelineMode": z.string().nullish(),
  "virtualApplications": z.array(VirtualApplicationCreate).nullish(),
  "loadBalancing": z.string().nullish(),
  "experiments": ExperimentsCreate.nullish(),
  "limits": SiteLimitsCreate.nullish(),
  "autoHealEnabled": z.boolean().nullish(),
  "autoHealRules": AutoHealRulesCreate.nullish(),
  "tracingOptions": z.string().nullish(),
  "vnetName": z.string().nullish(),
  "vnetRouteAllEnabled": z.boolean().nullish(),
  "vnetPrivatePortsCount": z.number().int().nullish(),
  "cors": CorsSettingsCreate.nullish(),
  "push": PushSettingsCreate.nullish(),
  "apiDefinition": ApiDefinitionInfoCreate.nullish(),
  "apiManagementConfig": ApiManagementConfigCreate.nullish(),
  "autoSwapSlotName": z.string().nullish(),
  "localMySqlEnabled": z.boolean().nullish(),
  "managedServiceIdentityId": z.number().int().nullish(),
  "xManagedServiceIdentityId": z.number().int().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionCreate).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionCreate).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().nullish(),
  "http20Enabled": z.boolean().nullish(),
  "http20ProxyFlag": z.number().int().nullish(),
  "minTlsVersion": z.string().nullish(),
  "minTlsCipherSuite": z.string().nullish(),
  "scmMinTlsVersion": z.string().nullish(),
  "ftpsState": z.string().nullish(),
  "preWarmedInstanceCount": z.number().int().nullish(),
  "functionAppScaleLimit": z.number().int().nullish(),
  "elasticWebAppScaleLimit": z.number().int().nullish(),
  "healthCheckPath": z.string().nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().nullish(),
  "websiteTimeZone": z.string().nullish(),
  "minimumElasticInstanceCount": z.number().int().nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueCreate.nullable(),
  ).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const FunctionsDeploymentStorageAuthenticationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "storageAccountConnectionStringName": z.string().nullish(),
});

const FunctionsDeploymentStorageCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "authentication": FunctionsDeploymentStorageAuthenticationCreate.nullish(),
});

const FunctionsDeploymentCreate: z.ZodType = z.object({
  "storage": FunctionsDeploymentStorageCreate.nullish(),
});

const FunctionsRuntimeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullable().nullish(),
});

const FunctionsAlwaysReadyConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instanceCount": z.number().int().nullish(),
});

const FunctionsScaleAndConcurrencyTriggersHttpCreate: z.ZodType = z.object({
  "perInstanceConcurrency": z.number().int().nullish(),
});

const FunctionsScaleAndConcurrencyTriggersCreate: z.ZodType = z.object({
  "http": FunctionsScaleAndConcurrencyTriggersHttpCreate.nullish(),
});

const FunctionsScaleAndConcurrencyCreate: z.ZodType = z.object({
  "alwaysReady": z.array(FunctionsAlwaysReadyConfigCreate).nullish(),
  "maximumInstanceCount": z.number().int().nullish(),
  "instanceMemoryMB": z.number().int().nullish(),
  "triggers": FunctionsScaleAndConcurrencyTriggersCreate.nullish(),
});

const FunctionsSiteUpdateStrategyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const FunctionAppConfigCreate: z.ZodType = z.object({
  "deployment": FunctionsDeploymentCreate.nullish(),
  "runtime": FunctionsRuntimeCreate.nullish(),
  "scaleAndConcurrency": FunctionsScaleAndConcurrencyCreate.nullish(),
  "siteUpdateStrategy": FunctionsSiteUpdateStrategyCreate.nullish(),
});

const DaprConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "appId": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "httpReadBufferSize": z.number().int().nullish(),
  "httpMaxRequestSize": z.number().int().nullish(),
  "logLevel": z.string().nullish(),
  "enableApiLogging": z.boolean().nullish(),
});

const McpServerConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "endpoint": z.string().nullish(),
  "toolList": z.array(z.string()).nullish(),
});

const McpSettingsCreate: z.ZodType = z.object({
  "servers": z.array(McpServerConfigCreate).nullish(),
});

const SiteAuthInfoCreate: z.ZodType = z.object({
  "jwksUri": z.string().nullish(),
  "issuer": z.string().nullish(),
  "audience": z.string().nullish(),
  "wellKnownOpenIdConfiguration": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const AiIntegrationCreate: z.ZodType = z.object({
  "apiSpecPath": z.string().nullish(),
  "mcp": McpSettingsCreate.nullish(),
  "siteAuth": SiteAuthInfoCreate.nullish(),
});

const ResourceConfigCreate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
});

const HostingEnvironmentProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CloningInfoCreate: z.ZodType = z.object({
  "correlationId": z.string().nullish(),
  "overwrite": z.boolean().nullish(),
  "cloneCustomHostNames": z.boolean().nullish(),
  "cloneSourceControl": z.boolean().nullish(),
  "sourceWebAppId": z.string().nullish(),
  "sourceWebAppLocation": z.string().nullish(),
  "hostingEnvironment": z.string().nullish(),
  "appSettingsOverrides": z.record(z.string(), z.string().nullable()).nullish(),
  "configureLoadBalancing": z.boolean().nullish(),
  "trafficManagerProfileId": z.string().nullish(),
  "trafficManagerProfileName": z.string().nullish(),
});

const SitePropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "siteScopedCertificatesEnabled": z.boolean().nullish(),
  "hostNameSslStates": z.array(HostNameSslStateCreate).nullish(),
  "serverFarmId": z.string().nullish(),
  "reserved": z.boolean().nullish(),
  "isXenon": z.boolean().nullish(),
  "hyperV": z.boolean().nullish(),
  "dnsConfiguration": SiteDnsConfigCreate.nullish(),
  "outboundVnetRouting": OutboundVnetRoutingCreate.nullish(),
  "siteConfig": SiteConfigCreate.nullish(),
  "functionAppConfig": FunctionAppConfigCreate.nullish(),
  "daprConfig": DaprConfigCreate.nullish(),
  "aiIntegration": AiIntegrationCreate.nullish(),
  "workloadProfileName": z.string().nullish(),
  "resourceConfig": ResourceConfigCreate.nullish(),
  "scmSiteAlsoStopped": z.boolean().nullish(),
  "hostingEnvironmentProfile": HostingEnvironmentProfileCreate.nullish(),
  "clientAffinityEnabled": z.boolean().nullish(),
  "clientAffinityPartitioningEnabled": z.boolean().nullish(),
  "clientAffinityProxyEnabled": z.boolean().nullish(),
  "clientCertEnabled": z.boolean().nullish(),
  "clientCertMode": z.string().nullish(),
  "clientCertExclusionPaths": z.string().nullish(),
  "ipMode": z.string().nullish(),
  "endToEndEncryptionEnabled": z.boolean().nullish(),
  "sshEnabled": z.boolean().nullish(),
  "hostNamesDisabled": z.boolean().nullish(),
  "customDomainVerificationId": z.string().nullish(),
  "containerSize": z.number().int().nullish(),
  "dailyMemoryTimeQuota": z.number().int().nullish(),
  "cloningInfo": CloningInfoCreate.nullish(),
  "httpsOnly": z.boolean().nullish(),
  "redundancyMode": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "storageAccountRequired": z.boolean().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
  "virtualNetworkSubnetId": z.string().nullish(),
  "managedEnvironmentId": z.string().nullish(),
  "platformReleaseChannel": z.string().nullish(),
  "maintenanceEnabled": z.boolean().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const HostNameSslStateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "sslState": z.string().nullish(),
  "virtualIP": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "toUpdate": z.boolean().nullish(),
  "hostType": z.string().nullish(),
});

const SiteDnsConfigUpdate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
  "dnsAltServer": z.string().nullish(),
  "dnsRetryAttemptTimeout": z.number().int().nullish(),
  "dnsRetryAttemptCount": z.number().int().nullish(),
  "dnsMaxCacheTimeout": z.number().int().nullish(),
});

const NameValuePairUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConnStringInfoUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "type": z.string().nullish(),
});

const HandlerMappingUpdate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "scriptProcessor": z.string().nullish(),
  "arguments": z.string().nullish(),
});

const VirtualDirectoryUpdate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
});

const VirtualApplicationUpdate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
  "preloadEnabled": z.boolean().nullish(),
  "virtualDirectories": z.array(VirtualDirectoryUpdate).nullish(),
});

const RampUpRuleUpdate: z.ZodType = z.object({
  "actionHostName": z.string().nullish(),
  "reroutePercentage": z.number().nullish(),
  "changeStep": z.number().nullish(),
  "changeIntervalInMinutes": z.number().int().nullish(),
  "minReroutePercentage": z.number().nullish(),
  "maxReroutePercentage": z.number().nullish(),
  "changeDecisionCallbackUrl": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExperimentsUpdate: z.ZodType = z.object({
  "rampUpRules": z.array(RampUpRuleUpdate).nullish(),
});

const SiteLimitsUpdate: z.ZodType = z.object({
  "maxPercentageCpu": z.number().nullish(),
  "maxMemoryInMb": z.number().int().nullish(),
  "maxDiskSizeInMb": z.number().int().nullish(),
});

const RequestsBasedTriggerUpdate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesBasedTriggerUpdate: z.ZodType = z.object({
  "status": z.number().int().nullish(),
  "subStatus": z.number().int().nullish(),
  "win32Status": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
  "path": z.string().nullish(),
});

const SlowRequestsBasedTriggerUpdate: z.ZodType = z.object({
  "timeTaken": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesRangeBasedTriggerUpdate: z.ZodType = z.object({
  "statusCodes": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const AutoHealTriggersUpdate: z.ZodType = z.object({
  "requests": RequestsBasedTriggerUpdate.nullish(),
  "privateBytesInKB": z.number().int().nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerUpdate).nullish(),
  "slowRequests": SlowRequestsBasedTriggerUpdate.nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerUpdate).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerUpdate).nullish(),
});

const AutoHealCustomActionUpdate: z.ZodType = z.object({
  "exe": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const AutoHealActionsUpdate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
  "customAction": AutoHealCustomActionUpdate.nullish(),
  "minProcessExecutionTime": z.string().nullish(),
});

const AutoHealRulesUpdate: z.ZodType = z.object({
  "triggers": AutoHealTriggersUpdate.nullish(),
  "actions": AutoHealActionsUpdate.nullish(),
});

const CorsSettingsUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "supportCredentials": z.boolean().nullish(),
});

const PushSettingsPropertiesUpdate: z.ZodType = z.object({
  "isPushEnabled": z.boolean().nullish(),
  "tagWhitelistJson": z.string().nullish(),
  "tagsRequiringAuth": z.string().nullish(),
  "dynamicTagsJson": z.string().nullish(),
});

const PushSettingsUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": PushSettingsPropertiesUpdate.nullish(),
});

const ApiDefinitionInfoUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ApiManagementConfigUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpSecurityRestrictionUpdate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "vnetSubnetResourceId": z.string().nullish(),
  "vnetTrafficTag": z.number().int().nullish(),
  "subnetTrafficTag": z.number().int().nullish(),
  "action": z.string().nullish(),
  "tag": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
});

const AzureStorageInfoValueUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "accountName": z.string().nullish(),
  "shareName": z.string().nullish(),
  "accessKey": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const SiteConfigUpdate: z.ZodType = z.object({
  "numberOfWorkers": z.number().int().nullish(),
  "defaultDocuments": z.array(z.string()).nullish(),
  "netFrameworkVersion": z.string().nullish(),
  "phpVersion": z.string().nullish(),
  "pythonVersion": z.string().nullish(),
  "nodeVersion": z.string().nullish(),
  "powerShellVersion": z.string().nullish(),
  "linuxFxVersion": z.string().nullish(),
  "windowsFxVersion": z.string().nullish(),
  "requestTracingEnabled": z.boolean().nullish(),
  "requestTracingExpirationTime": z.string().nullish(),
  "remoteDebuggingEnabled": z.boolean().nullish(),
  "remoteDebuggingVersion": z.string().nullish(),
  "httpLoggingEnabled": z.boolean().nullish(),
  "acrUseManagedIdentityCreds": z.boolean().nullish(),
  "acrUserManagedIdentityID": z.string().nullish(),
  "logsDirectorySizeLimit": z.number().int().nullish(),
  "detailedErrorLoggingEnabled": z.boolean().nullish(),
  "publishingUsername": z.string().nullish(),
  "appSettings": z.array(NameValuePairUpdate).nullish(),
  "metadata": z.array(NameValuePairUpdate).nullish(),
  "connectionStrings": z.array(ConnStringInfoUpdate).nullish(),
  "handlerMappings": z.array(HandlerMappingUpdate).nullish(),
  "documentRoot": z.string().nullish(),
  "scmType": z.string().nullish(),
  "use32BitWorkerProcess": z.boolean().nullish(),
  "webSocketsEnabled": z.boolean().nullish(),
  "alwaysOn": z.boolean().nullish(),
  "javaVersion": z.string().nullish(),
  "javaContainer": z.string().nullish(),
  "javaContainerVersion": z.string().nullish(),
  "appCommandLine": z.string().nullish(),
  "managedPipelineMode": z.string().nullish(),
  "virtualApplications": z.array(VirtualApplicationUpdate).nullish(),
  "loadBalancing": z.string().nullish(),
  "experiments": ExperimentsUpdate.nullish(),
  "limits": SiteLimitsUpdate.nullish(),
  "autoHealEnabled": z.boolean().nullish(),
  "autoHealRules": AutoHealRulesUpdate.nullish(),
  "tracingOptions": z.string().nullish(),
  "vnetRouteAllEnabled": z.boolean().nullish(),
  "vnetPrivatePortsCount": z.number().int().nullish(),
  "cors": CorsSettingsUpdate.nullish(),
  "push": PushSettingsUpdate.nullish(),
  "apiDefinition": ApiDefinitionInfoUpdate.nullish(),
  "apiManagementConfig": ApiManagementConfigUpdate.nullish(),
  "autoSwapSlotName": z.string().nullish(),
  "localMySqlEnabled": z.boolean().nullish(),
  "managedServiceIdentityId": z.number().int().nullish(),
  "xManagedServiceIdentityId": z.number().int().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionUpdate).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionUpdate).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().nullish(),
  "http20Enabled": z.boolean().nullish(),
  "http20ProxyFlag": z.number().int().nullish(),
  "minTlsVersion": z.string().nullish(),
  "minTlsCipherSuite": z.string().nullish(),
  "scmMinTlsVersion": z.string().nullish(),
  "ftpsState": z.string().nullish(),
  "preWarmedInstanceCount": z.number().int().nullish(),
  "functionAppScaleLimit": z.number().int().nullish(),
  "elasticWebAppScaleLimit": z.number().int().nullish(),
  "healthCheckPath": z.string().nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().nullish(),
  "websiteTimeZone": z.string().nullish(),
  "minimumElasticInstanceCount": z.number().int().nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueUpdate.nullable(),
  ).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const McpServerConfigUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "endpoint": z.string().nullish(),
  "toolList": z.array(z.string()).nullish(),
});

const McpSettingsUpdate: z.ZodType = z.object({
  "servers": z.array(McpServerConfigUpdate).nullish(),
});

const SiteAuthInfoUpdate: z.ZodType = z.object({
  "jwksUri": z.string().nullish(),
  "issuer": z.string().nullish(),
  "audience": z.string().nullish(),
  "wellKnownOpenIdConfiguration": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const AiIntegrationUpdate: z.ZodType = z.object({
  "apiSpecPath": z.string().nullish(),
  "mcp": McpSettingsUpdate.nullish(),
  "siteAuth": SiteAuthInfoUpdate.nullish(),
});

const SitePatchResourcePropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "siteScopedCertificatesEnabled": z.boolean().nullish(),
  "hostNameSslStates": z.array(HostNameSslStateUpdate).nullish(),
  "serverFarmId": z.string().nullish(),
  "dnsConfiguration": SiteDnsConfigUpdate.nullish(),
  "siteConfig": SiteConfigUpdate.nullish(),
  "aiIntegration": AiIntegrationUpdate.nullish(),
  "scmSiteAlsoStopped": z.boolean().nullish(),
  "clientAffinityEnabled": z.boolean().nullish(),
  "clientAffinityProxyEnabled": z.boolean().nullish(),
  "clientCertEnabled": z.boolean().nullish(),
  "clientCertMode": z.string().nullish(),
  "clientCertExclusionPaths": z.string().nullish(),
  "hostNamesDisabled": z.boolean().nullish(),
  "customDomainVerificationId": z.string().nullish(),
  "containerSize": z.number().int().nullish(),
  "dailyMemoryTimeQuota": z.number().int().nullish(),
  "httpsOnly": z.boolean().nullish(),
  "redundancyMode": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "storageAccountRequired": z.boolean().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "virtualNetworkSubnetId": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const BackupScheduleInput = z.object({
  "frequencyInterval": z.number().int().describe(
    "How often the backup should be executed (e.g. for weekly backup, this should be set to 7 and FrequencyUnit should be set to Day)",
  ),
  "frequencyUnit": z.enum(["Day", "Hour"]).describe(
    "The unit of time for how often the backup should be executed (e.g. for weekly backup, this should be set to Day and FrequencyInterval should be set to 7)",
  ),
  "keepAtLeastOneBackup": z.boolean().describe(
    "True if the retention policy should always keep at least one backup in the storage account, regardless how old it is; false otherwise.",
  ),
  "retentionPeriodInDays": z.number().int().describe(
    "After how many days backups should be deleted.",
  ),
  "startTime": z.string().describe("When the schedule should start working.")
    .nullish(),
});

const DatabaseBackupSettingInput = z.object({
  "databaseType": z.string().describe(
    "Database type (e.g. SqlAzure / MySql). Known values: SqlAzure, MySql, LocalMySql, PostgreSql.",
  ),
  "name": z.string().nullish(),
  "connectionStringName": z.string().describe(
    "Contains a connection string name that is linked to the SiteConfig.ConnectionStrings.\nThis is used during restore with overwrite connection strings options.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Contains a connection string to a database which is being backed up or restored. If the restore should happen to a new database, the database name inside is the new one.",
  ).nullish(),
});

const BackupRequestPropertiesInput = z.object({
  "backupName": z.string().describe("Name of the backup.").nullish(),
  "enabled": z.boolean().describe(
    "True if the backup schedule is enabled (must be included in that case), false if the backup schedule should be disabled.",
  ).nullish(),
  "storageAccountUrl": z.string().describe("SAS URL to the container."),
  "backupSchedule": BackupScheduleInput.describe(
    "Schedule for the backup if it is executed periodically.",
  ).nullish(),
  "databases": z.array(DatabaseBackupSettingInput).describe(
    "Databases included in the backup.",
  ).nullish(),
});

const SiteAuthSettingsPropertiesInput = z.object({
  "enabled": z.boolean().describe(
    "<code>true</code> if the Authentication / Authorization feature is enabled for the current app; otherwise, <code>false</code>.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "The RuntimeVersion of the Authentication / Authorization feature in use for the current app.\nThe setting in this value can control the behavior of certain features in the Authentication / Authorization module.",
  ).nullish(),
  "unauthenticatedClientAction": z.enum([
    "RedirectToLoginPage",
    "AllowAnonymous",
  ]).describe(
    "The action to take when an unauthenticated client attempts to access the app.",
  ).nullish(),
  "tokenStoreEnabled": z.boolean().describe(
    "<code>true</code> to durably store platform-specific security tokens that are obtained during login flows; otherwise, <code>false</code>.\nThe default is <code>false</code>.",
  ).nullish(),
  "allowedExternalRedirectUrls": z.array(z.string()).describe(
    "External URLs that can be redirected to as part of logging in or logging out of the app. Note that the query string part of the URL is ignored.\nThis is an advanced setting typically only needed by Windows Store application backends.\nNote that URLs within the current domain are always implicitly allowed.",
  ).nullish(),
  "defaultProvider": z.enum([
    "AzureActiveDirectory",
    "Facebook",
    "Google",
    "MicrosoftAccount",
    "Twitter",
    "Github",
  ]).describe(
    'The default authentication provider to use when multiple providers are configured.\nThis setting is only needed if multiple providers are configured and the unauthenticated client\naction is set to "RedirectToLoginPage".',
  ).nullish(),
  "tokenRefreshExtensionHours": z.number().describe(
    "The number of hours after session token expiration that a session token can be used to\ncall the token refresh API. The default is 72 hours.",
  ).nullish(),
  "clientId": z.string().describe(
    "The Client ID of this relying party application, known as the client_id.\nThis setting is required for enabling OpenID Connection authentication with Azure Active Directory or\nother 3rd party OpenID Connect providers.\nMore information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The Client Secret of this relying party application (in Azure Active Directory, this is also referred to as the Key).\nThis setting is optional. If no client secret is configured, the OpenID Connect implicit auth flow is used to authenticate end users.\nOtherwise, the OpenID Connect Authorization Code Flow is used to authenticate end users.\nMore information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html",
  ).nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret of the relying party application.",
  ).nullish(),
  "clientSecretCertificateThumbprint": z.string().describe(
    "An alternative to the client secret, that is the thumbprint of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret. It is also optional.",
  ).nullish(),
  "issuer": z.string().describe(
    "The OpenID Connect Issuer URI that represents the entity which issues access tokens for this application.\nWhen using Azure Active Directory, this value is the URI of the directory tenant, e.g. `https://sts.windows.net/{tenant-guid}/`.\nThis URI is a case-sensitive identifier for the token issuer.\nMore information on OpenID Connect Discovery: http://openid.net/specs/openid-connect-discovery-1_0.html",
  ).nullish(),
  "validateIssuer": z.boolean().describe(
    "Gets a value indicating whether the issuer should be a valid HTTPS url and be validated as such.",
  ).nullish(),
  "allowedAudiences": z.array(z.string()).describe(
    "Allowed audience values to consider when validating JSON Web Tokens issued by\nAzure Active Directory. Note that the <code>ClientID</code> value is always considered an\nallowed audience, regardless of this setting.",
  ).nullish(),
  "additionalLoginParams": z.array(z.string()).describe(
    'Login parameters to send to the OpenID Connect authorization endpoint when\na user logs in. Each parameter must be in the form "key=value".',
  ).nullish(),
  "aadClaimsAuthorization": z.string().describe(
    "Gets a JSON string containing the Azure AD Acl settings.",
  ).nullish(),
  "googleClientId": z.string().describe(
    "The OpenID Connect Client ID for the Google web application.\nThis setting is required for enabling Google Sign-In.\nGoogle Sign-In documentation: https://developers.google.com/identity/sign-in/web/",
  ).nullish(),
  "googleClientSecret": z.string().meta({ sensitive: true }).describe(
    "The client secret associated with the Google web application.\nThis setting is required for enabling Google Sign-In.\nGoogle Sign-In documentation: https://developers.google.com/identity/sign-in/web/",
  ).nullish(),
  "googleClientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret associated with\nthe Google web application.",
  ).nullish(),
  "googleOAuthScopes": z.array(z.string()).describe(
    'The OAuth 2.0 scopes that will be requested as part of Google Sign-In authentication.\nThis setting is optional. If not specified, "openid", "profile", and "email" are used as default scopes.\nGoogle Sign-In documentation: https://developers.google.com/identity/sign-in/web/',
  ).nullish(),
  "facebookAppId": z.string().describe(
    "The App ID of the Facebook app used for login.\nThis setting is required for enabling Facebook Login.\nFacebook Login documentation: https://developers.facebook.com/docs/facebook-login",
  ).nullish(),
  "facebookAppSecret": z.string().meta({ sensitive: true }).describe(
    "The App Secret of the Facebook app used for Facebook Login.\nThis setting is required for enabling Facebook Login.\nFacebook Login documentation: https://developers.facebook.com/docs/facebook-login",
  ).nullish(),
  "facebookAppSecretSettingName": z.string().describe(
    "The app setting name that contains the app secret used for Facebook Login.",
  ).nullish(),
  "facebookOAuthScopes": z.array(z.string()).describe(
    "The OAuth 2.0 scopes that will be requested as part of Facebook Login authentication.\nThis setting is optional.\nFacebook Login documentation: https://developers.facebook.com/docs/facebook-login",
  ).nullish(),
  "gitHubClientId": z.string().describe(
    "The Client Id of the GitHub app used for login.\nThis setting is required for enabling Github login",
  ).nullish(),
  "gitHubClientSecret": z.string().meta({ sensitive: true }).describe(
    "The Client Secret of the GitHub app used for Github Login.\nThis setting is required for enabling Github login.",
  ).nullish(),
  "gitHubClientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret of the Github\napp used for GitHub Login.",
  ).nullish(),
  "gitHubOAuthScopes": z.array(z.string()).describe(
    "The OAuth 2.0 scopes that will be requested as part of GitHub Login authentication.\nThis setting is optional",
  ).nullish(),
  "twitterConsumerKey": z.string().describe(
    "The OAuth 1.0a consumer key of the Twitter application used for sign-in.\nThis setting is required for enabling Twitter Sign-In.\nTwitter Sign-In documentation: https://dev.twitter.com/web/sign-in",
  ).nullish(),
  "twitterConsumerSecret": z.string().meta({ sensitive: true }).describe(
    "The OAuth 1.0a consumer secret of the Twitter application used for sign-in.\nThis setting is required for enabling Twitter Sign-In.\nTwitter Sign-In documentation: https://dev.twitter.com/web/sign-in",
  ).nullish(),
  "twitterConsumerSecretSettingName": z.string().describe(
    "The app setting name that contains the OAuth 1.0a consumer secret of the Twitter\napplication used for sign-in.",
  ).nullish(),
  "microsoftAccountClientId": z.string().describe(
    "The OAuth 2.0 client ID that was created for the app used for authentication.\nThis setting is required for enabling Microsoft Account authentication.\nMicrosoft Account OAuth documentation: https://dev.onedrive.com/auth/msa_oauth.htm",
  ).nullish(),
  "microsoftAccountClientSecret": z.string().meta({ sensitive: true }).describe(
    "The OAuth 2.0 client secret that was created for the app used for authentication.\nThis setting is required for enabling Microsoft Account authentication.\nMicrosoft Account OAuth documentation: https://dev.onedrive.com/auth/msa_oauth.htm",
  ).nullish(),
  "microsoftAccountClientSecretSettingName": z.string().describe(
    "The app setting name containing the OAuth 2.0 client secret that was created for the\napp used for authentication.",
  ).nullish(),
  "microsoftAccountOAuthScopes": z.array(z.string()).describe(
    'The OAuth 2.0 scopes that will be requested as part of Microsoft Account authentication.\nThis setting is optional. If not specified, "wl.basic" is used as the default scope.\nMicrosoft Account Scopes and permissions documentation: https://msdn.microsoft.com/en-us/library/dn631845.aspx',
  ).nullish(),
  "isAuthFromFile": z.string().describe(
    '"true" if the auth config settings should be read from a file,\n"false" otherwise',
  ).nullish(),
  "authFilePath": z.string().describe(
    "The path of the config file containing auth settings.\nIf the path is relative, base will the site's root directory.",
  ).nullish(),
  "configVersion": z.string().describe(
    "The ConfigVersion of the Authentication / Authorization feature in use for the current app.\nThe setting in this value can control the behavior of the control plane for Authentication / Authorization.",
  ).nullish(),
});

const ConnStringValueTypePairInput = z.object({
  "value": z.string().describe("Value of pair."),
  "type": z.enum([
    "MySql",
    "SQLServer",
    "SQLAzure",
    "Custom",
    "NotificationHub",
    "ServiceBus",
    "EventHub",
    "ApiHub",
    "DocDb",
    "RedisCache",
    "PostgreSQL",
  ]).describe("Type of database."),
});

const RestoreRequestPropertiesInput = z.object({
  "storageAccountUrl": z.string().describe("SAS URL to the container."),
  "blobName": z.string().describe("Name of a blob which contains the backup.")
    .nullish(),
  "overwrite": z.boolean().describe(
    "<code>true</code> if the restore operation can overwrite target app; otherwise, <code>false</code>. <code>true</code> is needed if trying to restore over an existing app.",
  ),
  "siteName": z.string().describe("Name of an app.").nullish(),
  "databases": z.array(DatabaseBackupSettingInput).describe(
    "Collection of databases which should be restored. This list has to match the list of databases included in the backup.",
  ).nullish(),
  "ignoreConflictingHostNames": z.boolean().describe(
    "Changes a logic when restoring an app with custom domains. <code>true</code> to remove custom domains automatically. If <code>false</code>, custom domains are added to \\nthe app's object when it is being restored, but that might fail due to conflicts during the operation.",
  ).nullish(),
  "ignoreDatabases": z.boolean().describe(
    "Ignore the databases and only restore the site content",
  ).nullish(),
  "appServicePlan": z.string().describe(
    "Specify app service plan that will own restored site.",
  ).nullish(),
  "operationType": z.enum([
    "Default",
    "Clone",
    "Relocation",
    "Snapshot",
    "CloudFS",
  ]).describe("Operation type.").nullish(),
  "adjustConnectionStrings": z.boolean().describe(
    "<code>true</code> if SiteConfig.ConnectionStrings should be set in new app; otherwise, <code>false</code>.",
  ).nullish(),
  "hostingEnvironment": z.string().describe(
    "App Service Environment name, if needed (only when restoring an app to an App Service Environment).",
  ).nullish(),
});

const DeletedAppRestoreRequestPropertiesInput = z.object({
  "deletedSiteId": z.string().describe(
    "ARM resource ID of the deleted app. Example:\n/subscriptions/{subId}/providers/Microsoft.Web/deletedSites/{deletedSiteId}",
  ).nullish(),
  "recoverConfiguration": z.boolean().describe(
    "If true, deleted site configuration, in addition to content, will be restored.",
  ).nullish(),
  "snapshotTime": z.string().describe(
    "Point in time to restore the deleted app from, formatted as a DateTime string.\nIf unspecified, default value is the time that the app was deleted.",
  ).nullish(),
  "useDRSecondary": z.boolean().describe(
    "If true, the snapshot is retrieved from DRSecondary endpoint.",
  ).nullish(),
});

const SnapshotRecoverySourceInput = z.object({
  "location": z.string().describe(
    "Geographical location of the source web app, e.g. SouthEastAsia, SouthCentralUS",
  ).nullish(),
  "id": z.string().describe(
    "ARM resource ID of the source app.\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName} for production slots and\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName}/slots/{slotName} for other slots.",
  ).nullish(),
});

const SnapshotRestoreRequestPropertiesInput = z.object({
  "snapshotTime": z.string().describe(
    "Point in time in which the app restore should be done, formatted as a DateTime string.",
  ).nullish(),
  "recoverySource": SnapshotRecoverySourceInput.describe(
    "Optional. Specifies the web app that snapshot contents will be retrieved from.\nIf empty, the targeted web app will be used as the source.",
  ).nullish(),
  "overwrite": z.boolean().describe(
    "If <code>true</code> the restore operation can overwrite source app; otherwise, <code>false</code>.",
  ),
  "recoverConfiguration": z.boolean().describe(
    "If true, site configuration, in addition to content, will be reverted.",
  ).nullish(),
  "ignoreConflictingHostNames": z.boolean().describe(
    "If true, custom hostname conflicts will be ignored when recovering to a target web app.\nThis setting is only necessary when RecoverConfiguration is enabled.",
  ).nullish(),
  "useDRSecondary": z.boolean().describe(
    "If true, the snapshot is retrieved from DRSecondary endpoint.",
  ).nullish(),
});

const StorageMigrationOptionsPropertiesInput = z.object({
  "azurefilesConnectionString": z.string().meta({ sensitive: true }).describe(
    "AzureFiles connection string. Set at create; cannot change.",
  ),
  "azurefilesShare": z.string().describe(
    "AzureFiles share. Set at create; cannot change.",
  ),
  "switchSiteAfterMigration": z.boolean().describe(
    "<code>true</code>if the app should be switched over; otherwise, <code>false</code>. Set at create; cannot change.",
  ).nullish(),
  "blockWriteAccessToSite": z.boolean().describe(
    "<code>true</code> if the app should be read only during copy operation; otherwise, <code>false</code>. Set at create; cannot change.",
  ).nullish(),
});

const MigrateMySqlRequestPropertiesInput = z.object({
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string to the remote MySQL database.",
  ),
  "migrationType": z.enum(["LocalToRemote", "RemoteToLocal"]).describe(
    "The type of migration operation to be done",
  ),
});

const IpAddressInput = z.object({
  "address": z.string().describe("The address.").nullish(),
});

const FlowEndpointsInput = z.object({
  "outgoingIpAddresses": z.array(IpAddressInput).describe(
    "The outgoing ip address.",
  ).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressInput).describe(
    "The access endpoint ip address.",
  ).nullish(),
});

const FlowEndpointsConfigurationInput = z.object({
  "workflow": FlowEndpointsInput.describe("The workflow endpoints.").nullish(),
  "connector": FlowEndpointsInput.describe("The connector endpoints.")
    .nullish(),
});

const IpAddressRangeInput = z.object({
  "addressRange": z.string().describe("The IP address range.").nullish(),
});

const OpenAuthenticationPolicyClaimInput = z.object({
  "name": z.string().describe("The name of the claim.").nullish(),
  "value": z.string().describe("The value of the claim.").nullish(),
});

const OpenAuthenticationAccessPolicyInput = z.object({
  "type": z.string().describe("Type of provider for OAuth. Known values: AAD.")
    .nullish(),
  "claims": z.array(OpenAuthenticationPolicyClaimInput).describe(
    "The access policy claims.",
  ).nullish(),
});

const OpenAuthenticationAccessPoliciesInput = z.object({
  "policies": z.record(
    z.string(),
    OpenAuthenticationAccessPolicyInput.nullable(),
  ).describe("Open authentication policies.").nullish(),
});

const FlowAccessControlConfigurationPolicyInput = z.object({
  "allowedCallerIpAddresses": z.array(IpAddressRangeInput).describe(
    "The allowed caller IP address ranges.",
  ).nullish(),
  "openAuthenticationPolicies": OpenAuthenticationAccessPoliciesInput.describe(
    "The authentication policies for workflow.",
  ).nullish(),
});

const FlowAccessControlConfigurationInput = z.object({
  "triggers": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for invoking workflow triggers.",
  ).nullish(),
  "contents": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for accessing workflow run contents.",
  ).nullish(),
  "actions": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for workflow actions.",
  ).nullish(),
  "workflowManagement": FlowAccessControlConfigurationPolicyInput.describe(
    "The access control configuration for workflow management.",
  ).nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("The resource id.").nullish(),
});

const WorkflowParameterInput = z.object({
  "type": z.string().describe(
    "The type. Known values: NotSpecified, String, SecureString, Int, Float, Bool, Array, Object, SecureObject.",
  ).nullish(),
  "value": z.unknown().describe("The value.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const WorkflowPropertiesInput = z.object({
  "state": z.string().describe(
    "The state. Known values: NotSpecified, Completed, Enabled, Disabled, Deleted, Suspended.",
  ).nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationInput.describe(
    "The endpoints configuration.",
  ).nullish(),
  "accessControl": FlowAccessControlConfigurationInput.describe(
    "The access control configuration.",
  ).nullish(),
  "integrationAccount": ResourceReferenceInput.describe(
    "The integration account.",
  ).nullish(),
  "integrationServiceEnvironment": ResourceReferenceInput.describe(
    "The integration service environment.",
  ).nullish(),
  "definition": z.unknown().describe("The definition.").nullish(),
  "parameters": z.record(z.string(), WorkflowParameterInput.nullable())
    .describe("The parameters.").nullish(),
  "kind": z.string().describe(
    "The workflow kind. Known values: Stateful, Stateless.",
  ).nullish(),
});

const SnapshotRecoveryTargetInput = z.object({
  "location": z.string().describe(
    "Geographical location of the target web app, e.g. SouthEastAsia, SouthCentralUS",
  ).nullish(),
  "id": z.string().describe(
    "ARM resource ID of the target app. \n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName} for production slots and \n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName}/slots/{slotName} for other slots.",
  ).nullish(),
});

const NameValuePairInput2 = z.object({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const ConnStringInfoInput2 = z.object({
  "name": z.string().describe("Name of connection string.").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string value.",
  ).nullish(),
  "type": z.enum([
    "MySql",
    "SQLServer",
    "SQLAzure",
    "Custom",
    "NotificationHub",
    "ServiceBus",
    "EventHub",
    "ApiHub",
    "DocDb",
    "RedisCache",
    "PostgreSQL",
  ]).describe("Type of database.").nullish(),
});

const HandlerMappingInput2 = z.object({
  "extension": z.string().describe(
    "Requests with this extension will be handled using the specified FastCGI application.",
  ).nullish(),
  "scriptProcessor": z.string().describe(
    "The absolute path to the FastCGI application.",
  ).nullish(),
  "arguments": z.string().describe(
    "Command-line arguments to be passed to the script processor.",
  ).nullish(),
});

const VirtualDirectoryInput2 = z.object({
  "virtualPath": z.string().describe("Path to virtual application.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
});

const VirtualApplicationInput2 = z.object({
  "virtualPath": z.string().describe("Virtual path.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
  "preloadEnabled": z.boolean().describe(
    "<code>true</code> if preloading is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "virtualDirectories": z.array(VirtualDirectoryInput2).describe(
    "Virtual directories for virtual application.",
  ).nullish(),
});

const RampUpRuleInput2 = z.object({
  "actionHostName": z.string().describe(
    "Hostname of a slot to which the traffic will be redirected if decided to. E.g. myapp-stage.azurewebsites.net.",
  ).nullish(),
  "reroutePercentage": z.number().describe(
    "Percentage of the traffic which will be redirected to <code>ActionHostName</code>.",
  ).nullish(),
  "changeStep": z.number().describe(
    "In auto ramp up scenario this is the step to add/remove from <code>ReroutePercentage</code> until it reaches \\n<code>MinReroutePercentage</code> or \n<code>MaxReroutePercentage</code>. Site metrics are checked every N minutes specified in <code>ChangeIntervalInMinutes</code>.\\nCustom decision algorithm \ncan be provided in TiPCallback site extension which URL can be specified in <code>ChangeDecisionCallbackUrl</code>.",
  ).nullish(),
  "changeIntervalInMinutes": z.number().int().describe(
    "Specifies interval in minutes to reevaluate ReroutePercentage.",
  ).nullish(),
  "minReroutePercentage": z.number().describe(
    "Specifies lower boundary above which ReroutePercentage will stay.",
  ).nullish(),
  "maxReroutePercentage": z.number().describe(
    "Specifies upper boundary below which ReroutePercentage will stay.",
  ).nullish(),
  "changeDecisionCallbackUrl": z.string().describe(
    "Custom decision algorithm can be provided in TiPCallback site extension which URL can be specified.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule. The recommended name would be to point to the slot which will receive the traffic in the experiment.",
  ).nullish(),
});

const ExperimentsInput2 = z.object({
  "rampUpRules": z.array(RampUpRuleInput2).describe("List of ramp-up rules.")
    .nullish(),
});

const SiteLimitsInput2 = z.object({
  "maxPercentageCpu": z.number().describe(
    "Maximum allowed CPU usage percentage.",
  ).nullish(),
  "maxMemoryInMb": z.number().int().describe(
    "Maximum allowed memory usage in MB.",
  ).nullish(),
  "maxDiskSizeInMb": z.number().int().describe(
    "Maximum allowed disk size usage in MB.",
  ).nullish(),
});

const RequestsBasedTriggerInput2 = z.object({
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesBasedTriggerInput2 = z.object({
  "status": z.number().int().describe("HTTP status code.").nullish(),
  "subStatus": z.number().int().describe("Request Sub Status.").nullish(),
  "win32Status": z.number().int().describe("Win32 error code.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const SlowRequestsBasedTriggerInput2 = z.object({
  "timeTaken": z.string().describe("Time taken.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const AutoHealTriggersInput2 = z.object({
  "requests": RequestsBasedTriggerInput2.describe(
    "A rule based on total requests.",
  ).nullish(),
  "privateBytesInKB": z.number().int().describe(
    "A rule based on private bytes.",
  ).nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerInput2).describe(
    "A rule based on status codes.",
  ).nullish(),
  "slowRequests": SlowRequestsBasedTriggerInput2.describe(
    "A rule based on request execution time.",
  ).nullish(),
});

const AutoHealCustomActionInput2 = z.object({
  "exe": z.string().describe("Executable to be run.").nullish(),
  "parameters": z.string().describe("Parameters for the executable.").nullish(),
});

const AutoHealActionsInput2 = z.object({
  "actionType": z.enum(["Recycle", "LogEvent", "CustomAction"]).describe(
    "Predefined action to be taken.",
  ).nullish(),
  "customAction": AutoHealCustomActionInput2.describe(
    "Custom action to be taken.",
  ).nullish(),
  "minProcessExecutionTime": z.string().describe(
    "Minimum time the process must execute\nbefore taking the action",
  ).nullish(),
});

const AutoHealRulesInput2 = z.object({
  "triggers": AutoHealTriggersInput2.describe(
    "Conditions that describe when to execute the auto-heal actions.",
  ).nullish(),
  "actions": AutoHealActionsInput2.describe(
    "Actions to be executed when a rule is triggered.",
  ).nullish(),
});

const CorsSettingsInput2 = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin\ncalls (for example: http://example.com:12345). Use "*" to allow all.',
  ).nullish(),
  "supportCredentials": z.boolean().describe(
    "Gets or sets whether CORS requests with credentials are allowed. See \nhttps://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#Requests_with_credentials\nfor more details.",
  ).nullish(),
});

const PushSettingsInput2 = z.object({
  "kind": z.string().describe("Kind of resource.").nullish(),
  "properties": z.object({
    "isPushEnabled": z.boolean().describe(
      "Gets or sets a flag indicating whether the Push endpoint is enabled.",
    ),
    "tagWhitelistJson": z.string().describe(
      "Gets or sets a JSON string containing a list of tags that are in the allowed list for use by the push registration endpoint.",
    ).nullish(),
    "tagsRequiringAuth": z.string().describe(
      "Gets or sets a JSON string containing a list of tags that require user authentication to be used in the push registration endpoint.\nTags can consist of alphanumeric characters and the following:\n'_', '@', '#', '.', ':', '-'. \nValidation should be performed at the PushRequestHandler.",
    ).nullish(),
    "dynamicTagsJson": z.string().describe(
      "Gets or sets a JSON string containing a list of dynamic tags that will be evaluated from user claims in the push registration endpoint.",
    ).nullish(),
  }).describe("PushSettings resource specific properties").nullish(),
});

const ApiDefinitionInfoInput2 = z.object({
  "url": z.string().describe("The URL of the API definition.").nullish(),
});

const ApiManagementConfigInput2 = z.object({
  "id": z.string().describe("APIM-Api Identifier.").nullish(),
});

const IpSecurityRestrictionInput2 = z.object({
  "ipAddress": z.string().describe(
    "IP address the security restriction is valid for.\nIt can be in form of pure ipv4 address (required SubnetMask property) or\nCIDR notation such as ipv4/mask (leading bit match). For CIDR,\nSubnetMask property must not be specified.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "Subnet mask for the range of IP addresses the restriction is valid for.",
  ).nullish(),
  "vnetSubnetResourceId": z.string().describe("Virtual network resource id")
    .nullish(),
  "vnetTrafficTag": z.number().int().describe("(internal) Vnet traffic tag")
    .nullish(),
  "subnetTrafficTag": z.number().int().describe("(internal) Subnet traffic tag")
    .nullish(),
  "action": z.string().describe("Allow or Deny access for this IP range.")
    .nullish(),
  "tag": z.string().describe(
    "Defines what this IP filter will be used for. This is to support IP filtering on proxies. Known values: Default, XffProxy, ServiceTag.",
  ).nullish(),
  "priority": z.number().int().describe("Priority of IP restriction rule.")
    .nullish(),
  "name": z.string().describe("IP restriction rule name.").nullish(),
  "description": z.string().describe("IP restriction rule description.")
    .nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "IP restriction rule headers.\nX-Forwarded-Host (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-Host#Examples). \nThe matching logic is ..\n- If the property is null or empty (default), all hosts(or lack of) are allowed.\n- A value is compared using ordinal-ignore-case (excluding port number).\n- Subdomain wildcards are permitted but don't match the root domain. For example, *.contoso.com matches the subdomain foo.contoso.com\n but not the root domain contoso.com or multi-level foo.bar.contoso.com\n- Unicode host names are allowed but are converted to Punycode for matching.\n\nX-Forwarded-For (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-For#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), any forwarded-for chains (or lack of) are allowed.\n- If any address (excluding port number) in the chain (comma separated) matches the CIDR defined by the property.\n\nX-Azure-FDID and X-FD-HealthProbe.\nThe matching logic is exact match.",
  ).nullish(),
});

const SiteConfigInput2 = z.object({
  "numberOfWorkers": z.number().int().describe("Number of workers.").nullish(),
  "defaultDocuments": z.array(z.string()).describe("Default documents.")
    .nullish(),
  "netFrameworkVersion": z.string().describe(".NET Framework version.")
    .nullish(),
  "phpVersion": z.string().describe("Version of PHP.").nullish(),
  "pythonVersion": z.string().describe("Version of Python.").nullish(),
  "nodeVersion": z.string().describe("Version of Node.js.").nullish(),
  "powerShellVersion": z.string().describe("Version of PowerShell.").nullish(),
  "linuxFxVersion": z.string().describe("Linux App Framework and version")
    .nullish(),
  "windowsFxVersion": z.string().describe("Xenon App Framework and version")
    .nullish(),
  "requestTracingEnabled": z.boolean().describe(
    "<code>true</code> if request tracing is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "requestTracingExpirationTime": z.string().describe(
    "Request tracing expiration time.",
  ).nullish(),
  "remoteDebuggingEnabled": z.boolean().describe(
    "<code>true</code> if remote debugging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "remoteDebuggingVersion": z.string().describe("Remote debugging version.")
    .nullish(),
  "httpLoggingEnabled": z.boolean().describe(
    "<code>true</code> if HTTP logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "acrUseManagedIdentityCreds": z.boolean().describe(
    "Flag to use Managed Identity Creds for ACR pull",
  ).nullish(),
  "acrUserManagedIdentityID": z.string().describe(
    "If using user managed identity, the user managed identity ClientId",
  ).nullish(),
  "logsDirectorySizeLimit": z.number().int().describe(
    "HTTP logs directory size limit.",
  ).nullish(),
  "detailedErrorLoggingEnabled": z.boolean().describe(
    "<code>true</code> if detailed error logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "publishingUsername": z.string().describe("Publishing user name.").nullish(),
  "appSettings": z.array(NameValuePairInput2).describe("Application settings.")
    .nullish(),
  "connectionStrings": z.array(ConnStringInfoInput2).describe(
    "Connection strings.",
  ).nullish(),
  "handlerMappings": z.array(HandlerMappingInput2).describe("Handler mappings.")
    .nullish(),
  "documentRoot": z.string().describe("Document root.").nullish(),
  "scmType": z.string().describe(
    "SCM type. Known values: None, Dropbox, Tfs, LocalGit, GitHub, CodePlexGit, CodePlexHg, BitbucketGit, BitbucketHg, ExternalGit, ExternalHg, OneDrive, VSO, VSTSRM.",
  ).nullish(),
  "use32BitWorkerProcess": z.boolean().describe(
    "<code>true</code> to use 32-bit worker process; otherwise, <code>false</code>.",
  ).nullish(),
  "webSocketsEnabled": z.boolean().describe(
    "<code>true</code> if WebSocket is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "alwaysOn": z.boolean().describe(
    "<code>true</code> if Always On is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "javaVersion": z.string().describe("Java version.").nullish(),
  "javaContainer": z.string().describe("Java container.").nullish(),
  "javaContainerVersion": z.string().describe("Java container version.")
    .nullish(),
  "appCommandLine": z.string().describe("App command line to launch.")
    .nullish(),
  "managedPipelineMode": z.enum(["Integrated", "Classic"]).describe(
    "Managed pipeline mode.",
  ).nullish(),
  "virtualApplications": z.array(VirtualApplicationInput2).describe(
    "Virtual applications.",
  ).nullish(),
  "loadBalancing": z.enum([
    "WeightedRoundRobin",
    "LeastRequests",
    "LeastResponseTime",
    "WeightedTotalTraffic",
    "RequestHash",
  ]).describe("Site load balancing.").nullish(),
  "experiments": ExperimentsInput2.describe(
    "This is work around for polymorphic types.",
  ).nullish(),
  "limits": SiteLimitsInput2.describe("Site limits.").nullish(),
  "autoHealEnabled": z.boolean().describe(
    "<code>true</code> if Auto Heal is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "autoHealRules": AutoHealRulesInput2.describe("Auto Heal rules.").nullish(),
  "tracingOptions": z.string().describe("Tracing options.").nullish(),
  "vnetName": z.string().describe(
    "Virtual Network name. Set at create; cannot change.",
  ).nullish(),
  "vnetRouteAllEnabled": z.boolean().describe(
    "Virtual Network Route All enabled. This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied.",
  ).nullish(),
  "vnetPrivatePortsCount": z.number().int().describe(
    "The number of private ports assigned to this app. These will be assigned dynamically on runtime.",
  ).nullish(),
  "cors": CorsSettingsInput2.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "push": PushSettingsInput2.describe("Push endpoint settings.").nullish(),
  "apiDefinition": ApiDefinitionInfoInput2.describe(
    "Information about the formal API definition for the app.",
  ).nullish(),
  "apiManagementConfig": ApiManagementConfigInput2.describe(
    "Azure API management settings linked to the app.",
  ).nullish(),
  "autoSwapSlotName": z.string().describe("Auto-swap slot name.").nullish(),
  "localMySqlEnabled": z.boolean().describe(
    "<code>true</code> to enable local MySQL; otherwise, <code>false</code>.",
  ).nullish(),
  "managedServiceIdentityId": z.number().int().describe(
    "Managed Service Identity Id",
  ).nullish(),
  "xManagedServiceIdentityId": z.number().int().describe(
    "Explicit Managed Service Identity Id",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionInput2).describe(
    "IP security restrictions for main.",
  ).nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionInput2).describe(
    "IP security restrictions for scm.",
  ).nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().describe(
    "IP security restrictions for scm to use main.",
  ).nullish(),
  "http20Enabled": z.boolean().describe(
    "Http20Enabled: configures a web site to allow clients to connect over http2.0",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    "MinTlsVersion: configures the minimum version of TLS required for SSL requests Known values: 1.0, 1.1, 1.2.",
  ).nullish(),
  "scmMinTlsVersion": z.string().describe(
    "ScmMinTlsVersion: configures the minimum version of TLS required for SSL requests for SCM site Known values: 1.0, 1.1, 1.2.",
  ).nullish(),
  "ftpsState": z.string().describe(
    "State of FTP / FTPS service Known values: AllAllowed, FtpsOnly, Disabled.",
  ).nullish(),
  "preWarmedInstanceCount": z.number().int().describe(
    "Number of preWarmed instances.\nThis setting only applies to the Consumption and Elastic Plans",
  ).nullish(),
  "healthCheckPath": z.string().describe("Health check path").nullish(),
});

const DatabaseBackupSettingInput2 = z.object({
  "databaseType": z.string().describe(
    "Database type (e.g. SqlAzure / MySql). Known values: SqlAzure, MySql, LocalMySql, PostgreSql.",
  ),
  "name": z.string().nullish(),
  "connectionStringName": z.string().describe(
    "Contains a connection string name that is linked to the SiteConfig.ConnectionStrings.\nThis is used during restore with overwrite connection strings options.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Contains a connection string to a database which is being backed up or restored. If the restore should happen to a new database, the database name inside is the new one.",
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

const HostNameSslState = z.looseObject({
  "name": z.string().describe("Hostname.").nullish(),
  "sslState": z.string().describe("SSL type.").nullish(),
  "virtualIP": z.string().describe(
    "Virtual IP address assigned to the hostname if IP based SSL is enabled.",
  ).nullish(),
  "thumbprint": z.string().describe("SSL certificate thumbprint.").nullish(),
  "toUpdate": z.boolean().describe(
    "Set to <code>true</code> to update existing hostname.",
  ).nullish(),
  "hostType": z.string().describe(
    "Indicates whether the hostname is a standard or repository hostname.",
  ).nullish(),
});

const SiteDnsConfig = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "List of custom DNS servers to be used by an app for lookups. Maximum 5 dns servers can be set.",
  ).nullish(),
  "dnsAltServer": z.string().describe(
    "Alternate DNS server to be used by apps. This property replicates the WEBSITE_DNS_ALT_SERVER app setting.",
  ).nullish(),
  "dnsRetryAttemptTimeout": z.number().int().describe(
    "Timeout for a single dns lookup in seconds. Allowed range: 1-30. Default is 3.",
  ).nullish(),
  "dnsRetryAttemptCount": z.number().int().describe(
    "Total number of retries for dns lookup. Allowed range: 1-5. Default is 3.",
  ).nullish(),
  "dnsMaxCacheTimeout": z.number().int().describe(
    "Custom time for DNS to be cached in seconds. Allowed range: 0-60. Default is 30 seconds. 0 means caching disabled.",
  ).nullish(),
  "dnsLegacySortOrder": z.boolean().describe(
    "Indicates that sites using Virtual network custom DNS servers are still sorting the list of DNS servers. Read-Only.",
  ).nullish(),
});

const OutboundVnetRouting = z.looseObject({
  "allTraffic": z.boolean().describe(
    "Enables all other routing options defined in OutboundVnetRouting if this setting is set to true.",
  ).nullish(),
  "applicationTraffic": z.boolean().describe(
    "This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied. Previously called VnetRouteAllEnabled.",
  ).nullish(),
  "contentShareTraffic": z.boolean().describe(
    "Enables accessing content over virtual network. Previously called VnetContentShareEnabled",
  ).nullish(),
  "imagePullTraffic": z.boolean().describe(
    "Enables pulling image over Virtual Network. Previously called VnetImagePullEnabled.",
  ).nullish(),
  "backupRestoreTraffic": z.boolean().describe(
    "Enables Backup and Restore operations over virtual network. Previously called VnetBackupRestoreEnabled",
  ).nullish(),
  "managedIdentityTraffic": z.boolean().describe(
    "Enables Managed Identity operations over virtual network.",
  ).nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const ConnStringInfo = z.looseObject({
  "name": z.string().describe("Name of connection string.").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string value.",
  ).nullish(),
  "type": z.string().describe("Type of database.").nullish(),
});

const SiteMachineKey = z.looseObject({
  "validation": z.string().describe("MachineKey validation.").nullish(),
  "validationKey": z.string().describe("Validation key.").nullish(),
  "decryption": z.string().describe("Algorithm used for decryption.").nullish(),
  "decryptionKey": z.string().describe("Decryption key.").nullish(),
});

const HandlerMapping = z.looseObject({
  "extension": z.string().describe(
    "Requests with this extension will be handled using the specified FastCGI application.",
  ).nullish(),
  "scriptProcessor": z.string().describe(
    "The absolute path to the FastCGI application.",
  ).nullish(),
  "arguments": z.string().describe(
    "Command-line arguments to be passed to the script processor.",
  ).nullish(),
});

const VirtualDirectory = z.looseObject({
  "virtualPath": z.string().describe("Path to virtual application.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
});

const VirtualApplication = z.looseObject({
  "virtualPath": z.string().describe("Virtual path.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
  "preloadEnabled": z.boolean().describe(
    "<code>true</code> if preloading is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "virtualDirectories": z.array(VirtualDirectory).describe(
    "Virtual directories for virtual application.",
  ).nullish(),
});

const RampUpRule = z.looseObject({
  "actionHostName": z.string().describe(
    "Hostname of a slot to which the traffic will be redirected if decided to. E.g. myapp-stage.azurewebsites.net.",
  ).nullish(),
  "reroutePercentage": z.number().describe(
    "Percentage of the traffic which will be redirected to <code>ActionHostName</code>.",
  ).nullish(),
  "changeStep": z.number().describe(
    "In auto ramp up scenario this is the step to add/remove from <code>ReroutePercentage</code> until it reaches \\n<code>MinReroutePercentage</code> or\n<code>MaxReroutePercentage</code>. Site metrics are checked every N minutes specified in <code>ChangeIntervalInMinutes</code>.\\nCustom decision algorithm\ncan be provided in TiPCallback site extension which URL can be specified in <code>ChangeDecisionCallbackUrl</code>.",
  ).nullish(),
  "changeIntervalInMinutes": z.number().int().describe(
    "Specifies interval in minutes to reevaluate ReroutePercentage.",
  ).nullish(),
  "minReroutePercentage": z.number().describe(
    "Specifies lower boundary above which ReroutePercentage will stay.",
  ).nullish(),
  "maxReroutePercentage": z.number().describe(
    "Specifies upper boundary below which ReroutePercentage will stay.",
  ).nullish(),
  "changeDecisionCallbackUrl": z.string().describe(
    "Custom decision algorithm can be provided in TiPCallback site extension which URL can be specified.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule. The recommended name would be to point to the slot which will receive the traffic in the experiment.",
  ).nullish(),
});

const Experiments = z.looseObject({
  "rampUpRules": z.array(RampUpRule).describe("List of ramp-up rules.")
    .nullish(),
});

const SiteLimits = z.looseObject({
  "maxPercentageCpu": z.number().describe(
    "Maximum allowed CPU usage percentage.",
  ).nullish(),
  "maxMemoryInMb": z.number().int().describe(
    "Maximum allowed memory usage in MB.",
  ).nullish(),
  "maxDiskSizeInMb": z.number().int().describe(
    "Maximum allowed disk size usage in MB.",
  ).nullish(),
});

const RequestsBasedTrigger = z.looseObject({
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesBasedTrigger = z.looseObject({
  "status": z.number().int().describe("HTTP status code.").nullish(),
  "subStatus": z.number().int().describe("Request Sub Status.").nullish(),
  "win32Status": z.number().int().describe("Win32 error code.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
  "path": z.string().describe("Request Path").nullish(),
});

const SlowRequestsBasedTrigger = z.looseObject({
  "timeTaken": z.string().describe("Time taken.").nullish(),
  "path": z.string().describe("Request Path.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesRangeBasedTrigger = z.looseObject({
  "statusCodes": z.string().describe("HTTP status code.").nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const AutoHealTriggers = z.looseObject({
  "requests": RequestsBasedTrigger.describe("A rule based on total requests.")
    .nullish(),
  "privateBytesInKB": z.number().int().describe(
    "A rule based on private bytes.",
  ).nullish(),
  "statusCodes": z.array(StatusCodesBasedTrigger).describe(
    "A rule based on status codes.",
  ).nullish(),
  "slowRequests": SlowRequestsBasedTrigger.describe(
    "A rule based on request execution time.",
  ).nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTrigger).describe(
    "A rule based on multiple Slow Requests Rule with path",
  ).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTrigger).describe(
    "A rule based on status codes ranges.",
  ).nullish(),
});

const AutoHealCustomAction = z.looseObject({
  "exe": z.string().describe("Executable to be run.").nullish(),
  "parameters": z.string().describe("Parameters for the executable.").nullish(),
});

const AutoHealActions = z.looseObject({
  "actionType": z.string().describe("Predefined action to be taken.").nullish(),
  "customAction": AutoHealCustomAction.describe("Custom action to be taken.")
    .nullish(),
  "minProcessExecutionTime": z.string().describe(
    "Minimum time the process must execute\nbefore taking the action",
  ).nullish(),
});

const AutoHealRules = z.looseObject({
  "triggers": AutoHealTriggers.describe(
    "Conditions that describe when to execute the auto-heal actions.",
  ).nullish(),
  "actions": AutoHealActions.describe(
    "Actions to be executed when a rule is triggered.",
  ).nullish(),
});

const CorsSettings = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin\ncalls (for example: http://example.com:12345). Use "*" to allow all.',
  ).nullish(),
  "supportCredentials": z.boolean().describe(
    "Gets or sets whether CORS requests with credentials are allowed. See\nhttps://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#Requests_with_credentials\nfor more details.",
  ).nullish(),
});

const PushSettingsProperties = z.looseObject({
  "isPushEnabled": z.boolean().describe(
    "Gets or sets a flag indicating whether the Push endpoint is enabled.",
  ).nullish(),
  "tagWhitelistJson": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that are whitelisted for use by the push registration endpoint.",
  ).nullish(),
  "tagsRequiringAuth": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that require user authentication to be used in the push registration endpoint.\nTags can consist of alphanumeric characters and the following:\n'_', '@', '#', '.', ':', '-'. \nValidation should be performed at the PushRequestHandler.",
  ).nullish(),
  "dynamicTagsJson": z.string().describe(
    "Gets or sets a JSON string containing a list of dynamic tags that will be evaluated from user claims in the push registration endpoint.",
  ).nullish(),
});

const PushSettings = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PushSettingsProperties.describe(
    "PushSettings resource specific properties",
  ).nullish(),
});

const ApiDefinitionInfo = z.looseObject({
  "url": z.string().describe("The URL of the API definition.").nullish(),
});

const ApiManagementConfig = z.looseObject({
  "id": z.string().describe("APIM-Api Identifier.").nullish(),
});

const IpSecurityRestriction = z.looseObject({
  "ipAddress": z.string().describe(
    "IP address the security restriction is valid for.\nIt can be in form of pure ipv4 address (required SubnetMask property) or\nCIDR notation such as ipv4/mask (leading bit match). For CIDR,\nSubnetMask property must not be specified.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "Subnet mask for the range of IP addresses the restriction is valid for.",
  ).nullish(),
  "vnetSubnetResourceId": z.string().describe("Virtual network resource id")
    .nullish(),
  "vnetTrafficTag": z.number().int().describe("(internal) Vnet traffic tag")
    .nullish(),
  "subnetTrafficTag": z.number().int().describe("(internal) Subnet traffic tag")
    .nullish(),
  "action": z.string().describe("Allow or Deny access for this IP range.")
    .nullish(),
  "tag": z.string().describe(
    "Defines what this IP filter will be used for. This is to support IP filtering on proxies.",
  ).nullish(),
  "priority": z.number().int().describe("Priority of IP restriction rule.")
    .nullish(),
  "name": z.string().describe("IP restriction rule name.").nullish(),
  "description": z.string().describe("IP restriction rule description.")
    .nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "IP restriction rule headers.\nX-Forwarded-Host (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-Host#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), all hosts(or lack of) are allowed.\n- A value is compared using ordinal-ignore-case (excluding port number).\n- Subdomain wildcards are permitted but don't match the root domain. For example, *.contoso.com matches the subdomain foo.contoso.com\nbut not the root domain contoso.com or multi-level foo.bar.contoso.com\n- Unicode host names are allowed but are converted to Punycode for matching.\n\nX-Forwarded-For (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-For#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), any forwarded-for chains (or lack of) are allowed.\n- If any address (excluding port number) in the chain (comma separated) matches the CIDR defined by the property.\n\nX-Azure-FDID and X-FD-HealthProbe.\nThe matching logic is exact match.",
  ).nullish(),
});

const AzureStorageInfoValue = z.looseObject({
  "type": z.string().describe("Type of storage.").nullish(),
  "accountName": z.string().describe("Name of the storage account.").nullish(),
  "shareName": z.string().describe(
    "Name of the file share (container name, for Blob storage).",
  ).nullish(),
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "Access key for the storage account.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Path to mount the storage within the site's runtime environment.",
  ).nullish(),
  "state": z.string().describe("State of the storage account.").nullish(),
  "protocol": z.string().describe(
    "Mounting protocol to use for the storage account.",
  ).nullish(),
});

const SiteConfig = z.looseObject({
  "numberOfWorkers": z.number().int().describe("Number of workers.").nullish(),
  "defaultDocuments": z.array(z.string()).describe("Default documents.")
    .nullish(),
  "netFrameworkVersion": z.string().describe(".NET Framework version.")
    .nullish(),
  "phpVersion": z.string().describe("Version of PHP.").nullish(),
  "pythonVersion": z.string().describe("Version of Python.").nullish(),
  "nodeVersion": z.string().describe("Version of Node.js.").nullish(),
  "powerShellVersion": z.string().describe("Version of PowerShell.").nullish(),
  "linuxFxVersion": z.string().describe("Linux App Framework and version")
    .nullish(),
  "windowsFxVersion": z.string().describe("Xenon App Framework and version")
    .nullish(),
  "requestTracingEnabled": z.boolean().describe(
    "<code>true</code> if request tracing is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "requestTracingExpirationTime": z.string().describe(
    "Request tracing expiration time.",
  ).nullish(),
  "remoteDebuggingEnabled": z.boolean().describe(
    "<code>true</code> if remote debugging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "remoteDebuggingVersion": z.string().describe("Remote debugging version.")
    .nullish(),
  "httpLoggingEnabled": z.boolean().describe(
    "<code>true</code> if HTTP logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "acrUseManagedIdentityCreds": z.boolean().describe(
    "Flag to use Managed Identity Creds for ACR pull",
  ).nullish(),
  "acrUserManagedIdentityID": z.string().describe(
    "If using user managed identity, the user managed identity ClientId",
  ).nullish(),
  "logsDirectorySizeLimit": z.number().int().describe(
    "HTTP logs directory size limit.",
  ).nullish(),
  "detailedErrorLoggingEnabled": z.boolean().describe(
    "<code>true</code> if detailed error logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "publishingUsername": z.string().describe("Publishing user name.").nullish(),
  "appSettings": z.array(NameValuePair).describe(
    "Application settings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "metadata": z.array(NameValuePair).describe(
    "Application metadata. This property cannot be retrieved, since it may contain secrets.",
  ).nullish(),
  "connectionStrings": z.array(ConnStringInfo).describe(
    "Connection strings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "machineKey": SiteMachineKey.describe("Site MachineKey.").nullish(),
  "handlerMappings": z.array(HandlerMapping).describe("Handler mappings.")
    .nullish(),
  "documentRoot": z.string().describe("Document root.").nullish(),
  "scmType": z.string().describe("SCM type.").nullish(),
  "use32BitWorkerProcess": z.boolean().describe(
    "<code>true</code> to use 32-bit worker process; otherwise, <code>false</code>.",
  ).nullish(),
  "webSocketsEnabled": z.boolean().describe(
    "<code>true</code> if WebSocket is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "alwaysOn": z.boolean().describe(
    "<code>true</code> if Always On is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "javaVersion": z.string().describe("Java version.").nullish(),
  "javaContainer": z.string().describe("Java container.").nullish(),
  "javaContainerVersion": z.string().describe("Java container version.")
    .nullish(),
  "appCommandLine": z.string().describe("App command line to launch.")
    .nullish(),
  "managedPipelineMode": z.string().describe("Managed pipeline mode.")
    .nullish(),
  "virtualApplications": z.array(VirtualApplication).describe(
    "Virtual applications.",
  ).nullish(),
  "loadBalancing": z.string().describe("Site load balancing.").nullish(),
  "experiments": Experiments.describe(
    "This is work around for polymorphic types.",
  ).nullish(),
  "limits": SiteLimits.describe("Site limits.").nullish(),
  "autoHealEnabled": z.boolean().describe(
    "<code>true</code> if Auto Heal is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "autoHealRules": AutoHealRules.describe("Auto Heal rules.").nullish(),
  "tracingOptions": z.string().describe("Tracing options.").nullish(),
  "vnetName": z.string().describe("Virtual Network name.").nullish(),
  "vnetRouteAllEnabled": z.boolean().describe(
    "Virtual Network Route All enabled. This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied.",
  ).nullish(),
  "vnetPrivatePortsCount": z.number().int().describe(
    "The number of private ports assigned to this app. These will be assigned dynamically on runtime.",
  ).nullish(),
  "cors": CorsSettings.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "push": PushSettings.describe("Push endpoint settings.").nullish(),
  "apiDefinition": ApiDefinitionInfo.describe(
    "Information about the formal API definition for the app.",
  ).nullish(),
  "apiManagementConfig": ApiManagementConfig.describe(
    "Azure API management settings linked to the app.",
  ).nullish(),
  "autoSwapSlotName": z.string().describe("Auto-swap slot name.").nullish(),
  "localMySqlEnabled": z.boolean().describe(
    "<code>true</code> to enable local MySQL; otherwise, <code>false</code>.",
  ).nullish(),
  "managedServiceIdentityId": z.number().int().describe(
    "Managed Service Identity Id",
  ).nullish(),
  "xManagedServiceIdentityId": z.number().int().describe(
    "Explicit Managed Service Identity Id",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestriction).describe(
    "IP security restrictions for main.",
  ).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for main access restriction if no rules are matched.",
  ).nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestriction).describe(
    "IP security restrictions for scm.",
  ).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for scm access restriction if no rules are matched.",
  ).nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().describe(
    "IP security restrictions for scm to use main.",
  ).nullish(),
  "http20Enabled": z.boolean().describe(
    "Http20Enabled: configures a web site to allow clients to connect over http2.0",
  ).nullish(),
  "http20ProxyFlag": z.number().int().describe(
    "Http20ProxyFlag: Configures a website to allow http2.0 to pass be proxied all the way to the app. 0 = disabled, 1 = pass through all http2 traffic, 2 = pass through gRPC only.",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    "MinTlsVersion: configures the minimum version of TLS required for SSL requests",
  ).nullish(),
  "minTlsCipherSuite": z.string().describe(
    "The minimum strength TLS cipher suite allowed for an application",
  ).nullish(),
  "scmMinTlsVersion": z.string().describe(
    "ScmMinTlsVersion: configures the minimum version of TLS required for SSL requests for SCM site",
  ).nullish(),
  "ftpsState": z.string().describe("State of FTP / FTPS service").nullish(),
  "preWarmedInstanceCount": z.number().int().describe(
    "Number of preWarmed instances.\nThis setting only applies to the Consumption and Elastic Plans",
  ).nullish(),
  "functionAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to the Consumption and Elastic Premium Plans",
  ).nullish(),
  "elasticWebAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to apps in plans where ElasticScaleEnabled is <code>true</code>",
  ).nullish(),
  "healthCheckPath": z.string().describe("Health check path").nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether functions runtime scale monitoring is enabled. When enabled,\nthe ScaleController will not monitor event sources directly, but will instead call to the\nruntime to get scale status.",
  ).nullish(),
  "websiteTimeZone": z.string().describe(
    "Sets the time zone a site uses for generating timestamps. Compatible with Linux and Windows App Service. Setting the WEBSITE_TIME_ZONE app setting takes precedence over this config. For Linux, expects tz database values https://www.iana.org/time-zones (for a quick reference see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For Windows, expects one of the time zones listed under HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones",
  ).nullish(),
  "minimumElasticInstanceCount": z.number().int().describe(
    "Number of minimum instance count for a site\nThis setting only applies to the Elastic Plans",
  ).nullish(),
  "azureStorageAccounts": z.record(z.string(), AzureStorageInfoValue.nullable())
    .describe("List of Azure Storage Accounts.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic.",
  ).nullish(),
});

const FunctionsDeploymentStorageAuthentication = z.looseObject({
  "type": z.string().describe(
    "Property to select authentication type to access the selected storage account. Available options: SystemAssignedIdentity, UserAssignedIdentity, StorageAccountConnectionString.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "Use this property for UserAssignedIdentity. Set the resource ID of the identity. Do not set a value for this property when using other authentication type.",
  ).nullish(),
  "storageAccountConnectionStringName": z.string().describe(
    "Use this property for StorageAccountConnectionString. Set the name of the app setting that has the storage account connection string. Do not set a value for this property when using other authentication type.",
  ).nullish(),
});

const FunctionsDeploymentStorage = z.looseObject({
  "type": z.string().describe(
    "Property to select Azure Storage type. Available options: blobContainer.",
  ).nullish(),
  "value": z.string().describe(
    "Property to set the URL for the selected Azure Storage type. Example: For blobContainer, the value could be https://<storageAccountName>.blob.core.windows.net/<containerName>.",
  ).nullish(),
  "authentication": FunctionsDeploymentStorageAuthentication.describe(
    "Authentication method to access the storage account for deployment.",
  ).nullish(),
});

const FunctionsDeployment = z.looseObject({
  "storage": FunctionsDeploymentStorage.describe(
    "Storage for deployed package used by the function app.",
  ).nullish(),
});

const FunctionsRuntime = z.looseObject({
  "name": z.string().describe(
    "Function app runtime name. Available options: dotnet-isolated, node, java, powershell, python, custom",
  ).nullish(),
  "version": z.string().nullable().describe(
    "Function app runtime version. Example: 8 (for dotnet-isolated)",
  ).nullish(),
});

const FunctionsAlwaysReadyConfig = z.looseObject({
  "name": z.string().describe(
    "Either a function group or a function name is required. For additional information see https://aka.ms/flexconsumption/alwaysready.",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Sets the number of 'Always Ready' instances for a given function group or a specific function. For additional information see https://aka.ms/flexconsumption/alwaysready.",
  ).nullish(),
});

const FunctionsScaleAndConcurrencyTriggersHttp = z.looseObject({
  "perInstanceConcurrency": z.number().int().describe(
    "The maximum number of concurrent HTTP trigger invocations per instance.",
  ).nullish(),
});

const FunctionsScaleAndConcurrencyTriggers = z.looseObject({
  "http": FunctionsScaleAndConcurrencyTriggersHttp.describe(
    "Scale and concurrency settings for the HTTP trigger.",
  ).nullish(),
});

const FunctionsScaleAndConcurrency = z.looseObject({
  "alwaysReady": z.array(FunctionsAlwaysReadyConfig).describe(
    "'Always Ready' configuration for the function app.",
  ).nullish(),
  "maximumInstanceCount": z.number().int().describe(
    "The maximum number of on demand instances per function group.",
  ).nullish(),
  "instanceMemoryMB": z.number().int().describe(
    "Set the amount of memory allocated to each instance of the function app in MB. CPU and network bandwidth are allocated proportionally.",
  ).nullish(),
  "triggers": FunctionsScaleAndConcurrencyTriggers.describe(
    "Scale and concurrency settings for the function app triggers.",
  ).nullish(),
});

const FunctionsSiteUpdateStrategy = z.looseObject({
  "type": z.string().describe(
    "Function app site update strategy type. Available options: Recreate, RollingUpdate",
  ).nullish(),
});

const FunctionAppConfig = z.looseObject({
  "deployment": FunctionsDeployment.describe(
    "Function app deployment configuration.",
  ).nullish(),
  "runtime": FunctionsRuntime.describe("Function app runtime settings.")
    .nullish(),
  "scaleAndConcurrency": FunctionsScaleAndConcurrency.describe(
    "Function app scale and concurrency settings.",
  ).nullish(),
  "siteUpdateStrategy": FunctionsSiteUpdateStrategy.describe(
    "Function app site update strategy configuration.",
  ).nullish(),
});

const DaprConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appPort": z.number().int().describe(
    "Tells Dapr which port your application is listening on",
  ).nullish(),
  "httpReadBufferSize": z.number().int().describe(
    "Dapr max size of http header read buffer in KB to handle when sending multi-KB headers. Default is 65KB.",
  ).nullish(),
  "httpMaxRequestSize": z.number().int().describe(
    "Increasing max size of request body http servers parameter in MB to handle uploading of big files. Default is 4 MB.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Sets the log level for the Dapr sidecar. Allowed values are debug, info, warn, error. Default is info.",
  ).nullish(),
  "enableApiLogging": z.boolean().describe(
    "Enables API logging for the Dapr sidecar",
  ).nullish(),
});

const McpServerConfig = z.looseObject({
  "name": z.string().describe("The name of the MCP server.").nullish(),
  "description": z.string().describe("The description of the MCP server.")
    .nullish(),
  "enabled": z.boolean().describe(
    "Whether the MCP server is enabled. Defaults to true when not specified on creation.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint path for the MCP server.")
    .nullish(),
  "toolList": z.array(z.string()).describe(
    "The list of tools exposed by this MCP server.",
  ).nullish(),
});

const McpSettings = z.looseObject({
  "servers": z.array(McpServerConfig).describe(
    "Array of MCP server configurations. This array is replaced in its entirety on update; individual servers cannot be patched independently. An empty array signals that MCP should be disabled/deleted.",
  ).nullish(),
});

const SiteAuthInfo = z.looseObject({
  "jwksUri": z.string().describe("JWKS URL for verifying JWT signatures.")
    .nullish(),
  "issuer": z.string().describe(
    "Expected 'iss' claim. Required for custom site authentication if `wellKnownOpenIdConfiguration` is not provided.",
  ).nullish(),
  "audience": z.string().describe("Expected 'aud' claim.").nullish(),
  "wellKnownOpenIdConfiguration": z.string().describe(
    "OIDC metadata URL. Required for custom site authentication if `issuer` is not provided.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "OAuth scopes for Protected Resource Metadata (PRM). Required for custom site authentication.",
  ).nullish(),
});

const AiIntegration = z.looseObject({
  "apiSpecPath": z.string().describe(
    "Relative path to the API specification file from /home in site files.",
  ).nullish(),
  "mcp": McpSettings.describe("MCP configuration.").nullish(),
  "siteAuth": SiteAuthInfo.describe(
    "External auth configuration for the MCP endpoint (used when EasyAuth is not enabled).",
  ).nullish(),
});

const ResourceConfig = z.looseObject({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "1Gi"').nullish(),
});

const HostingEnvironmentProfile = z.looseObject({
  "id": z.string().describe("Resource ID of the App Service Environment.")
    .nullish(),
  "name": z.string().describe("Name of the App Service Environment.").nullish(),
  "type": z.string().describe("Resource type of the App Service Environment.")
    .nullish(),
});

const CloningInfo = z.looseObject({
  "correlationId": z.string().describe(
    "Correlation ID of cloning operation. This ID ties multiple cloning operations\ntogether to use the same snapshot.",
  ).nullish(),
  "overwrite": z.boolean().describe(
    "<code>true</code> to overwrite destination app; otherwise, <code>false</code>.",
  ).nullish(),
  "cloneCustomHostNames": z.boolean().describe(
    "<code>true</code> to clone custom hostnames from source app; otherwise, <code>false</code>.",
  ).nullish(),
  "cloneSourceControl": z.boolean().describe(
    "<code>true</code> to clone source control from source app; otherwise, <code>false</code>.",
  ).nullish(),
  "sourceWebAppId": z.string().describe(
    "ARM resource ID of the source app. App resource ID is of the form\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName} for production slots and\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{siteName}/slots/{slotName} for other slots.",
  ).nullish(),
  "sourceWebAppLocation": z.string().describe(
    "Location of source app ex: West US or North Europe",
  ).nullish(),
  "hostingEnvironment": z.string().describe("App Service Environment.")
    .nullish(),
  "appSettingsOverrides": z.record(z.string(), z.string().nullable()).describe(
    "Application setting overrides for cloned app. If specified, these settings override the settings cloned\nfrom source app. Otherwise, application settings from source app are retained.",
  ).nullish(),
  "configureLoadBalancing": z.boolean().describe(
    "<code>true</code> to configure load balancing for source and destination app.",
  ).nullish(),
  "trafficManagerProfileId": z.string().describe(
    "ARM resource ID of the Traffic Manager profile to use, if it exists. Traffic Manager resource ID is of the form\n/subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{profileName}.",
  ).nullish(),
  "trafficManagerProfileName": z.string().describe(
    "Name of Traffic Manager profile to create. This is only needed if Traffic Manager profile does not already exist.",
  ).nullish(),
});

const SlotSwapStatus = z.looseObject({
  "timestampUtc": z.string().describe(
    "The time the last successful slot swap completed.",
  ).nullish(),
  "sourceSlotName": z.string().describe(
    "The source slot of the last swap operation.",
  ).nullish(),
  "destinationSlotName": z.string().describe(
    "The destination slot of the last swap operation.",
  ).nullish(),
});

const SiteProperties = z.looseObject({
  "state": z.string().describe("Current state of the app.").nullish(),
  "hostNames": z.array(z.string()).describe(
    "Hostnames associated with the app.",
  ).nullish(),
  "repositorySiteName": z.string().describe("Name of the repository site.")
    .nullish(),
  "usageState": z.string().describe(
    "State indicating whether the app has exceeded its quota usage. Read-only.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "<code>true</code> if the app is enabled; otherwise, <code>false</code>. Setting this value to false disables the app (takes the app offline).",
  ).nullish(),
  "siteScopedCertificatesEnabled": z.boolean().describe(
    "<code>true</code> if site scoped certificates are enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "enabledHostNames": z.array(z.string()).describe(
    "Enabled hostnames for the app.Hostnames need to be assigned (see HostNames) AND enabled. Otherwise,\nthe app is not served on those hostnames.",
  ).nullish(),
  "availabilityState": z.string().describe(
    "Management information availability state for the app.",
  ).nullish(),
  "hostNameSslStates": z.array(HostNameSslState).describe(
    "Hostname SSL states are used to manage the SSL bindings for app's hostnames.",
  ).nullish(),
  "serverFarmId": z.string().describe(
    'Resource ID of the associated App Service plan, formatted as: "/subscriptions/{subscriptionID}/resourceGroups/{groupName}/providers/Microsoft.Web/serverfarms/{appServicePlanName}".',
  ).nullish(),
  "reserved": z.boolean().describe(
    "<code>true</code> if reserved; otherwise, <code>false</code>.",
  ).nullish(),
  "isXenon": z.boolean().describe("Obsolete: Hyper-V sandbox.").nullish(),
  "hyperV": z.boolean().describe("Hyper-V sandbox.").nullish(),
  "lastModifiedTimeUtc": z.string().describe(
    "Last time the app was modified, in UTC. Read-only.",
  ).nullish(),
  "dnsConfiguration": SiteDnsConfig.describe(
    "Property to configure various DNS related settings for a site.",
  ).nullish(),
  "outboundVnetRouting": OutboundVnetRouting.describe(
    "Property to configure various outbound traffic routing options over virtual network for a site",
  ).nullish(),
  "siteConfig": SiteConfig.describe(
    "Configuration of an App Service app. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "functionAppConfig": FunctionAppConfig.describe(
    "Configuration specific of the Azure Function app.",
  ).nullish(),
  "daprConfig": DaprConfig.describe("Dapr configuration of the app.").nullish(),
  "aiIntegration": AiIntegration.describe(
    "AI integration configuration for the app.",
  ).nullish(),
  "workloadProfileName": z.string().describe(
    "Workload profile name for function app to execute on.",
  ).nullish(),
  "resourceConfig": ResourceConfig.describe(
    "Function app resource requirements.",
  ).nullish(),
  "trafficManagerHostNames": z.array(z.string()).describe(
    "Azure Traffic Manager hostnames associated with the app. Read-only.",
  ).nullish(),
  "scmSiteAlsoStopped": z.boolean().describe(
    "<code>true</code> to stop SCM (KUDU) site when the app is stopped; otherwise, <code>false</code>. The default is <code>false</code>.",
  ).nullish(),
  "targetSwapSlot": z.string().describe(
    "Specifies which deployment slot this app will swap into. Read-only.",
  ).nullish(),
  "hostingEnvironmentProfile": HostingEnvironmentProfile.describe(
    "App Service Environment to use for the app.",
  ).nullish(),
  "clientAffinityEnabled": z.boolean().describe(
    "<code>true</code> to enable client affinity; <code>false</code> to stop sending session affinity cookies, which route client requests in the same session to the same instance. Default is <code>true</code>.",
  ).nullish(),
  "clientAffinityPartitioningEnabled": z.boolean().describe(
    "<code>true</code> to enable client affinity partitioning using CHIPS cookies, this will add the <code>partitioned</code> property to the affinity cookies; <code>false</code> to stop sending partitioned affinity cookies. Default is <code>false</code>.",
  ).nullish(),
  "clientAffinityProxyEnabled": z.boolean().describe(
    "<code>true</code> to override client affinity cookie domain with X-Forwarded-Host request header. <code>false</code> to use default domain. Default is <code>false</code>.",
  ).nullish(),
  "clientCertEnabled": z.boolean().describe(
    "<code>true</code> to enable client certificate authentication (TLS mutual authentication); otherwise, <code>false</code>. Default is <code>false</code>.",
  ).nullish(),
  "clientCertMode": z.string().describe(
    "This composes with ClientCertEnabled setting.\n- ClientCertEnabled: false means ClientCert is ignored.\n- ClientCertEnabled: true and ClientCertMode: Required means ClientCert is required.\n- ClientCertEnabled: true and ClientCertMode: Optional means ClientCert is optional or accepted.",
  ).nullish(),
  "clientCertExclusionPaths": z.string().describe(
    "client certificate authentication comma-separated exclusion paths",
  ).nullish(),
  "ipMode": z.string().describe("Specifies the IP mode of the app.").nullish(),
  "endToEndEncryptionEnabled": z.boolean().describe(
    "Whether to use end to end encryption between the FrontEnd and the Worker",
  ).nullish(),
  "sshEnabled": z.boolean().describe("Whether to enable ssh access.").nullish(),
  "hostNamesDisabled": z.boolean().describe(
    "<code>true</code> to disable the public hostnames of the app; otherwise, <code>false</code>.\nIf <code>true</code>, the app is only accessible via API management process.",
  ).nullish(),
  "customDomainVerificationId": z.string().describe(
    "Unique identifier that verifies the custom domains assigned to the app. Customer will add this id to a txt record for verification.",
  ).nullish(),
  "outboundIpAddresses": z.string().describe(
    "List of IP addresses that the app uses for outbound connections (e.g. database access). Includes VIPs from tenants that site can be hosted with current settings. Read-only.",
  ).nullish(),
  "possibleOutboundIpAddresses": z.string().describe(
    "List of IP addresses that the app uses for outbound connections (e.g. database access). Includes VIPs from all tenants except dataComponent. Read-only.",
  ).nullish(),
  "containerSize": z.number().int().describe("Size of the function container.")
    .nullish(),
  "dailyMemoryTimeQuota": z.number().int().describe(
    "Maximum allowed daily memory-time quota (applicable on dynamic apps only).",
  ).nullish(),
  "suspendedTill": z.string().describe(
    "App suspended till in case memory-time quota is exceeded.",
  ).nullish(),
  "maxNumberOfWorkers": z.number().int().describe(
    "Maximum number of workers.\nThis only applies to Functions container.",
  ).nullish(),
  "cloningInfo": CloningInfo.describe(
    "If specified during app creation, the app is cloned from a source app.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Name of the resource group the app belongs to. Read-only.",
  ).nullish(),
  "isDefaultContainer": z.boolean().describe(
    "<code>true</code> if the app is a default container; otherwise, <code>false</code>.",
  ).nullish(),
  "defaultHostName": z.string().describe(
    "Default hostname of the app. Read-only.",
  ).nullish(),
  "slotSwapStatus": SlotSwapStatus.describe(
    "Status of the last deployment slot swap operation.",
  ).nullish(),
  "httpsOnly": z.boolean().describe(
    "HttpsOnly: configures a web site to accept only https requests. Issues redirect for\nhttp requests",
  ).nullish(),
  "redundancyMode": z.string().describe("Site redundancy mode").nullish(),
  "inProgressOperationId": z.string().describe(
    "Specifies an operation id if this site has a pending operation.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic. Allowed Values: 'Enabled', 'Disabled' or an empty string.",
  ).nullish(),
  "storageAccountRequired": z.boolean().describe(
    "Checks if Customer provided storage account is required",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "Specifies the scope of uniqueness for the default hostname during resource creation",
  ).nullish(),
  "virtualNetworkSubnetId": z.string().describe(
    "Azure Resource Manager ID of the Virtual network and subnet to be joined by Regional VNET Integration.\nThis must be of the form /subscriptions/{subscriptionName}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}",
  ).nullish(),
  "managedEnvironmentId": z.string().describe(
    "Azure Resource Manager ID of the customer's selected Managed Environment on which to host this app. This must be of the form /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.App/managedEnvironments/{managedEnvironmentName}",
  ).nullish(),
  "sku": z.string().describe(
    "Current SKU of application based on associated App Service Plan. Some valid SKU values are Free, Shared, Basic, Dynamic, FlexConsumption, Standard, Premium, PremiumV2, PremiumV3, Isolated, IsolatedV2",
  ).nullish(),
  "platformReleaseChannel": z.string().describe(
    "The platform release channel for the site. Latest receives updates earliest, followed by Standard, then Extended.",
  ).nullish(),
  "maintenanceEnabled": z.boolean().describe(
    "<code>true</code> if the app is in maintenance mode; otherwise, <code>false</code>. Setting this value to true puts the app in maintenance mode, making it return the maintenance custom error page. The maintenance custom error page is required to set the site to maintenance. Default value is <code>false</code>.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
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

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("Name of extended location.").nullish(),
  "type": z.string().describe("Type of extended location.").nullish(),
});

const Site = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the app.").nullish(),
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
  "properties": SiteProperties.describe("Site resource specific properties")
    .nullish(),
  "identity": ManagedServiceIdentity.describe("Managed service identity.")
    .nullish(),
  "extendedLocation": ExtendedLocation.describe("Extended Location.").nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SitePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": SitePatchResourcePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe("Name of the site (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "enabled": z.boolean().describe(
      "<code>true</code> if the app is enabled; otherwise, <code>false</code>. Setting this value to false disables the app (takes the app offline).",
    ).nullish(),
    "siteScopedCertificatesEnabled": z.boolean().describe(
      "<code>true</code> if site scoped certificates are enabled; otherwise, <code>false</code>.",
    ).nullish(),
    "hostNameSslStates": z.array(HostNameSslStateInput).describe(
      "Hostname SSL states are used to manage the SSL bindings for app's hostnames.",
    ).nullish(),
    "serverFarmId": z.string().describe(
      'Resource ID of the associated App Service plan, formatted as: "/subscriptions/{subscriptionID}/resourceGroups/{groupName}/providers/Microsoft.Web/serverfarms/{appServicePlanName}".',
    ).nullish(),
    "reserved": z.boolean().describe(
      "<code>true</code> if reserved; otherwise, <code>false</code>. Set at create; cannot change.",
    ).nullish(),
    "isXenon": z.boolean().describe(
      "Obsolete: Hyper-V sandbox. Set at create; cannot change.",
    ).nullish(),
    "hyperV": z.boolean().describe(
      "Hyper-V sandbox. Set at create; cannot change.",
    ).nullish(),
    "dnsConfiguration": SiteDnsConfigInput.describe(
      "Property to configure various DNS related settings for a site.",
    ).nullish(),
    "outboundVnetRouting": OutboundVnetRoutingInput.describe(
      "Property to configure various outbound traffic routing options over virtual network for a site",
    ).nullish(),
    "siteConfig": SiteConfigInput.describe(
      "Configuration of an App Service app. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
    ).nullish(),
    "functionAppConfig": FunctionAppConfigInput.describe(
      "Configuration specific of the Azure Function app.",
    ).nullish(),
    "daprConfig": DaprConfigInput.describe("Dapr configuration of the app.")
      .nullish(),
    "aiIntegration": AiIntegrationInput.describe(
      "AI integration configuration for the app.",
    ).nullish(),
    "workloadProfileName": z.string().describe(
      "Workload profile name for function app to execute on.",
    ).nullish(),
    "resourceConfig": ResourceConfigInput.describe(
      "Function app resource requirements.",
    ).nullish(),
    "scmSiteAlsoStopped": z.boolean().describe(
      "<code>true</code> to stop SCM (KUDU) site when the app is stopped; otherwise, <code>false</code>. The default is <code>false</code>.",
    ).nullish(),
    "hostingEnvironmentProfile": HostingEnvironmentProfileInput.describe(
      "App Service Environment to use for the app. Set at create; cannot change.",
    ).nullish(),
    "clientAffinityEnabled": z.boolean().describe(
      "<code>true</code> to enable client affinity; <code>false</code> to stop sending session affinity cookies, which route client requests in the same session to the same instance. Default is <code>true</code>.",
    ).nullish(),
    "clientAffinityPartitioningEnabled": z.boolean().describe(
      "<code>true</code> to enable client affinity partitioning using CHIPS cookies, this will add the <code>partitioned</code> property to the affinity cookies; <code>false</code> to stop sending partitioned affinity cookies. Default is <code>false</code>.",
    ).nullish(),
    "clientAffinityProxyEnabled": z.boolean().describe(
      "<code>true</code> to override client affinity cookie domain with X-Forwarded-Host request header. <code>false</code> to use default domain. Default is <code>false</code>.",
    ).nullish(),
    "clientCertEnabled": z.boolean().describe(
      "<code>true</code> to enable client certificate authentication (TLS mutual authentication); otherwise, <code>false</code>. Default is <code>false</code>.",
    ).nullish(),
    "clientCertMode": z.enum([
      "Required",
      "Optional",
      "OptionalInteractiveUser",
    ]).describe(
      "This composes with ClientCertEnabled setting.\n- ClientCertEnabled: false means ClientCert is ignored.\n- ClientCertEnabled: true and ClientCertMode: Required means ClientCert is required.\n- ClientCertEnabled: true and ClientCertMode: Optional means ClientCert is optional or accepted.",
    ).nullish(),
    "clientCertExclusionPaths": z.string().describe(
      "client certificate authentication comma-separated exclusion paths",
    ).nullish(),
    "ipMode": z.enum(["IPv4", "IPv6", "IPv4AndIPv6"]).describe(
      "Specifies the IP mode of the app.",
    ).nullish(),
    "endToEndEncryptionEnabled": z.boolean().describe(
      "Whether to use end to end encryption between the FrontEnd and the Worker",
    ).nullish(),
    "sshEnabled": z.boolean().describe("Whether to enable ssh access.")
      .nullish(),
    "hostNamesDisabled": z.boolean().describe(
      "<code>true</code> to disable the public hostnames of the app; otherwise, <code>false</code>.\nIf <code>true</code>, the app is only accessible via API management process.",
    ).nullish(),
    "customDomainVerificationId": z.string().describe(
      "Unique identifier that verifies the custom domains assigned to the app. Customer will add this id to a txt record for verification.",
    ).nullish(),
    "containerSize": z.number().int().describe(
      "Size of the function container.",
    ).nullish(),
    "dailyMemoryTimeQuota": z.number().int().describe(
      "Maximum allowed daily memory-time quota (applicable on dynamic apps only).",
    ).nullish(),
    "cloningInfo": CloningInfoInput.describe(
      "If specified during app creation, the app is cloned from a source app. Set at create; cannot change.",
    ).nullish(),
    "httpsOnly": z.boolean().describe(
      "HttpsOnly: configures a web site to accept only https requests. Issues redirect for\nhttp requests",
    ).nullish(),
    "redundancyMode": z.enum([
      "None",
      "Manual",
      "Failover",
      "ActiveActive",
      "GeoRedundant",
    ]).describe("Site redundancy mode").nullish(),
    "publicNetworkAccess": z.string().describe(
      "Property to allow or block all public traffic. Allowed Values: 'Enabled', 'Disabled' or an empty string.",
    ).nullish(),
    "storageAccountRequired": z.boolean().describe(
      "Checks if Customer provided storage account is required",
    ).nullish(),
    "keyVaultReferenceIdentity": z.string().describe(
      "Identity to use for Key Vault Reference authentication.",
    ).nullish(),
    "autoGeneratedDomainNameLabelScope": z.enum([
      "TenantReuse",
      "SubscriptionReuse",
      "ResourceGroupReuse",
      "NoReuse",
    ]).describe(
      "Specifies the scope of uniqueness for the default hostname during resource creation",
    ).nullish(),
    "virtualNetworkSubnetId": z.string().describe(
      "Azure Resource Manager ID of the Virtual network and subnet to be joined by Regional VNET Integration.\nThis must be of the form /subscriptions/{subscriptionName}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}",
    ).nullish(),
    "managedEnvironmentId": z.string().describe(
      "Azure Resource Manager ID of the customer's selected Managed Environment on which to host this app. This must be of the form /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.App/managedEnvironments/{managedEnvironmentName}",
    ).nullish(),
    "platformReleaseChannel": z.string().describe(
      "The platform release channel for the site. Latest receives updates earliest, followed by Standard, then Extended. Known values: Latest, Standard, Extended.",
    ).nullish(),
    "maintenanceEnabled": z.boolean().describe(
      "<code>true</code> if the app is in maintenance mode; otherwise, <code>false</code>. Setting this value to true puts the app in maintenance mode, making it return the maintenance custom error page. The maintenance custom error page is required to set the site to maintenance. Default value is <code>false</code>.",
    ).nullish(),
  }).describe("Site resource specific properties").nullish(),
  "identity": ManagedServiceIdentityInput.describe("Managed service identity.")
    .nullish(),
  "extendedLocation": ExtendedLocationInput.describe("Extended Location.")
    .nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/sites. Registered at `@swamp/azure/web-site/site`. */
export const model = {
  type: "@swamp/azure/web-site/site",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: listMetricDefinitions, listMetrics, recover, listBySite, copyProductionSlot",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: discoverRestore",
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
      description: "Microsoft.Web/sites as last read from Azure",
      schema: Site,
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
      description: "A site found by list, named from its ARM ID",
      schema: Site,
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
        "Create the site, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Description for Gets the details of a web, mobile, or API app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Creates a new web, mobile, or API app in an existing resource group, or updates an existing app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Description for Deletes a web, mobile, or API app, or one of the deployment slots.",
      arguments: z.object({
        "deleteMetrics": z.boolean().describe(
          "If true, web app metrics are also deleted.",
        ).optional(),
        "deleteEmptyServerFarm": z.boolean().describe(
          "Specify false if you want to keep empty App Service plan. By default, empty App Service plan is deleted.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "includeSlots": z.boolean().describe(
          "Specify <strong>true</strong> to include deployment slots in results. The default is false, which only gives you the production slot of all apps.",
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
    "analyzeCustomHostnameSlot": {
      description: "Description for Analyze a custom hostname.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "hostName": z.string().describe("Custom hostname.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["analyzeCustomHostnameSlot"],
          "analyzeCustomHostnameSlot",
          args,
          false,
        ),
    },
    "applySlotConfigurationSlot": {
      description:
        "Description for Applies the configuration settings from the target slot onto the current slot.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applySlotConfigurationSlot"],
          "applySlotConfigurationSlot",
          args,
          true,
        ),
    },
    "backupSlot": {
      description: "Description for Creates a backup of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": BackupRequestPropertiesInput.describe(
          "BackupRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupSlot"],
          "backupSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "updateApplicationSettingsSlot": {
      description:
        "Description for Replaces the application settings of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateApplicationSettingsSlot"],
          "updateApplicationSettingsSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "listApplicationSettingsSlot": {
      description: "Description for Gets the application settings of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listApplicationSettingsSlot"],
          "listApplicationSettingsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "updateAuthSettingsSlot": {
      description:
        "Description for Updates the Authentication / Authorization settings associated with web app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": SiteAuthSettingsPropertiesInput.describe(
          "SiteAuthSettings resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAuthSettingsSlot"],
          "updateAuthSettingsSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "getAuthSettingsSlot": {
      description:
        "Description for Gets the Authentication/Authorization settings of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAuthSettingsSlot"],
          "getAuthSettingsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "updateAzureStorageAccountsSlot": {
      description:
        "Description for Updates the Azure storage account configurations of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(
          z.string(),
          AzureStorageInfoValueInput.nullable(),
        ).describe("Azure storage accounts.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAzureStorageAccountsSlot"],
          "updateAzureStorageAccountsSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "listAzureStorageAccountsSlot": {
      description:
        "Description for Gets the Azure storage account configurations of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAzureStorageAccountsSlot"],
          "listAzureStorageAccountsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "updateBackupConfigurationSlot": {
      description:
        "Description for Updates the backup configuration of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": BackupRequestPropertiesInput.describe(
          "BackupRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBackupConfigurationSlot"],
          "updateBackupConfigurationSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "deleteBackupConfigurationSlot": {
      description:
        "Description for Deletes the backup configuration of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteBackupConfigurationSlot"],
          "deleteBackupConfigurationSlot",
          args,
          true,
        ),
    },
    "getBackupConfigurationSlot": {
      description: "Description for Gets the backup configuration of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBackupConfigurationSlot"],
          "getBackupConfigurationSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "updateConnectionStringsSlot": {
      description: "Description for Replaces the connection strings of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(
          z.string(),
          ConnStringValueTypePairInput.nullable(),
        ).describe("Connection strings.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateConnectionStringsSlot"],
          "updateConnectionStringsSlot",
          args,
          true,
        ),
    },
    "listConnectionStringsSlot": {
      description: "Description for Gets the connection strings of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionStringsSlot"],
          "listConnectionStringsSlot",
          args,
          false,
        ),
    },
    "updateMetadataSlot": {
      description: "Description for Replaces the metadata of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateMetadataSlot"],
          "updateMetadataSlot",
          args,
          true,
        ),
    },
    "listMetadataSlot": {
      description: "Description for Gets the metadata of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetadataSlot"],
          "listMetadataSlot",
          args,
          false,
        ),
    },
    "listPublishingCredentialsSlot": {
      description:
        "Description for Gets the Git/FTP publishing credentials of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPublishingCredentialsSlot"],
          "listPublishingCredentialsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "updateSitePushSettingsSlot": {
      description:
        "Description for Updates the Push settings associated with web app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": PushSettingsPropertiesInput.describe(
          "PushSettings resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSitePushSettingsSlot"],
          "updateSitePushSettingsSlot",
          args,
          true,
        ),
    },
    "listSitePushSettingsSlot": {
      description:
        "Description for Gets the Push settings associated with web app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSitePushSettingsSlot"],
          "listSitePushSettingsSlot",
          args,
          false,
        ),
    },
    "getWebSiteContainerLogsSlot": {
      description:
        "Description for Gets the last lines of docker logs for the given site",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getWebSiteContainerLogsSlot"],
          "getWebSiteContainerLogsSlot",
          args,
          false,
        ),
    },
    "getContainerLogsZipSlot": {
      description:
        "Description for Gets the ZIP archived docker log files for the given site",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getContainerLogsZipSlot"],
          "getContainerLogsZipSlot",
          args,
          false,
        ),
    },
    "discoverBackupSlot": {
      description:
        "Description for Discovers an existing app backup that can be restored from a blob in Azure storage. Use this to get information about the databases stored in a backup.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": RestoreRequestPropertiesInput.describe(
          "RestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["discoverBackupSlot"],
          "discoverBackupSlot",
          args,
          true,
          "secretResult",
        ),
    },
    "getFunctionsAdminTokenSlot": {
      description:
        "Description for Fetch a short lived token that can be exchanged for a master key.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFunctionsAdminTokenSlot"],
          "getFunctionsAdminTokenSlot",
          args,
          false,
        ),
    },
    "listHostKeysSlot": {
      description: "Description for Get host secrets for a function app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHostKeysSlot"],
          "listHostKeysSlot",
          args,
          false,
        ),
    },
    "listSyncStatusSlot": {
      description:
        "Description for This is to allow calling via powershell and ARM template.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSyncStatusSlot"],
          "listSyncStatusSlot",
          args,
          false,
        ),
    },
    "syncFunctionsSlot": {
      description:
        "Description for Syncs function trigger metadata to the management database",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncFunctionsSlot"],
          "syncFunctionsSlot",
          args,
          true,
        ),
    },
    "createOrUpdateHostSecretSlot": {
      description: "Description for Add or update a host level secret.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "keyType": z.string().describe("Path parameter keyType."),
        "keyName": z.string().describe("Path parameter keyName."),
        "nameArg": z.string().describe("Key name").nullish(),
        "value": z.string().describe("Key value").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateHostSecretSlot"],
          "createOrUpdateHostSecretSlot",
          args,
          true,
        ),
    },
    "deleteHostSecretSlot": {
      description: "Description for Delete a host level secret.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "keyType": z.string().describe("Path parameter keyType."),
        "keyName": z.string().describe("Path parameter keyName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteHostSecretSlot"],
          "deleteHostSecretSlot",
          args,
          true,
        ),
    },
    "listHybridConnectionsSlot": {
      description:
        "Description for Retrieves all Service Bus Hybrid Connections used by this Web App.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHybridConnectionsSlot"],
          "listHybridConnectionsSlot",
          args,
          false,
        ),
    },
    "listRelayServiceConnectionsSlot": {
      description:
        "Description for Gets hybrid connections configured for an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRelayServiceConnectionsSlot"],
          "listRelayServiceConnectionsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "isCloneableSlot": {
      description:
        "Description for Shows whether an app can be cloned to another resource group or subscription.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["isCloneableSlot"],
          "isCloneableSlot",
          args,
          true,
        ),
    },
    "listSiteBackupsSlot": {
      description: "Description for Gets existing backups of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSiteBackupsSlot"],
          "listSiteBackupsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "listSyncFunctionTriggersSlot": {
      description:
        "Description for This is to allow calling via powershell and ARM template.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSyncFunctionTriggersSlot"],
          "listSyncFunctionTriggersSlot",
          args,
          false,
        ),
    },
    "getNetworkTraceOperationSlot": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTraceOperationSlot"],
          "getNetworkTraceOperationSlot",
          args,
          false,
        ),
    },
    "startWebSiteNetworkTraceSlot": {
      description:
        "Description for Start capturing network packets for the site (To be deprecated).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startWebSiteNetworkTraceSlot"],
          "startWebSiteNetworkTraceSlot",
          args,
          true,
        ),
    },
    "startWebSiteNetworkTraceOperationSlot": {
      description:
        "Description for Start capturing network packets for the site.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startWebSiteNetworkTraceOperationSlot"],
          "startWebSiteNetworkTraceOperationSlot",
          args,
          true,
        ),
    },
    "stopWebSiteNetworkTraceSlot": {
      description:
        "Description for Stop ongoing capturing network packets for the site.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopWebSiteNetworkTraceSlot"],
          "stopWebSiteNetworkTraceSlot",
          args,
          true,
        ),
    },
    "getNetworkTracesSlot": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTracesSlot"],
          "getNetworkTracesSlot",
          args,
          false,
        ),
    },
    "getNetworkTraceOperationSlotV2": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTraceOperationSlotV2"],
          "getNetworkTraceOperationSlotV2",
          args,
          false,
        ),
    },
    "getNetworkTracesSlotV2": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTracesSlotV2"],
          "getNetworkTracesSlotV2",
          args,
          false,
        ),
    },
    "generateNewSitePublishingPasswordSlot": {
      description:
        "Description for Generates a new publishing password for an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateNewSitePublishingPasswordSlot"],
          "generateNewSitePublishingPasswordSlot",
          args,
          true,
        ),
    },
    "listPerfMonCountersSlot": {
      description: "Description for Gets perfmon counters for web app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPerfMonCountersSlot"],
          "listPerfMonCountersSlot",
          args,
          false,
        ),
    },
    "getSitePhpErrorLogFlagSlot": {
      description: "Description for Gets web app's event logs.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSitePhpErrorLogFlagSlot"],
          "getSitePhpErrorLogFlagSlot",
          args,
          false,
        ),
    },
    "listPremierAddOnsSlot": {
      description: "Description for Gets the premier add-ons of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPremierAddOnsSlot"],
          "listPremierAddOnsSlot",
          args,
          false,
        ),
    },
    "getPrivateLinkResourcesSlot": {
      description: "Description for Gets the private link resources",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getPrivateLinkResourcesSlot"],
          "getPrivateLinkResourcesSlot",
          args,
          false,
        ),
    },
    "listPublishingProfileXmlWithSecretsSlot": {
      description:
        "Description for Gets the publishing profile for an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "format": z.string().describe(
          "Name of the format. Valid values are:\nFileZilla3\nWebDeploy -- default\nFtp Known values: FileZilla3, WebDeploy, Ftp.",
        ).nullish(),
        "includeDisasterRecoveryEndpoints": z.boolean().describe(
          "Include the DisasterRecover endpoint if true",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPublishingProfileXmlWithSecretsSlot"],
          "listPublishingProfileXmlWithSecretsSlot",
          args,
          false,
        ),
    },
    "resetSlotConfigurationSlot": {
      description:
        "Description for Resets the configuration settings of the current slot if they were previously modified by calling the API with POST.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetSlotConfigurationSlot"],
          "resetSlotConfigurationSlot",
          args,
          true,
        ),
    },
    "restartSlot": {
      description:
        "Description for Restarts an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "softRestart": z.boolean().describe(
          "Specify true to apply the configuration settings and restarts the app only if necessary. By default, the API always restarts and reprovisions the app.",
        ).optional(),
        "synchronous": z.boolean().describe(
          "Specify true to block until the app is restarted. By default, it is set to false, and the API responds immediately (asynchronous).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartSlot"],
          "restartSlot",
          args,
          true,
        ),
    },
    "restoreFromBackupBlobSlot": {
      description:
        "Description for Restores an app from a backup blob in Azure Storage.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": RestoreRequestPropertiesInput.describe(
          "RestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreFromBackupBlobSlot"],
          "restoreFromBackupBlobSlot",
          args,
          true,
        ),
    },
    "restoreFromDeletedAppSlot": {
      description:
        "Description for Restores a deleted web app to this web app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": DeletedAppRestoreRequestPropertiesInput.describe(
          "DeletedAppRestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreFromDeletedAppSlot"],
          "restoreFromDeletedAppSlot",
          args,
          true,
        ),
    },
    "restoreSnapshotSlot": {
      description: "Description for Restores a web app from a snapshot.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": SnapshotRestoreRequestPropertiesInput.describe(
          "SnapshotRestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreSnapshotSlot"],
          "restoreSnapshotSlot",
          args,
          true,
        ),
    },
    "listSlotDifferencesSlot": {
      description:
        "Description for Get the difference in configuration settings between two web app slots.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSlotDifferencesSlot"],
          "listSlotDifferencesSlot",
          args,
          false,
        ),
    },
    "swapSlotSlot": {
      description: "Description for Swaps two deployment slots of an app.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["swapSlotSlot"],
          "swapSlotSlot",
          args,
          true,
        ),
    },
    "listSnapshotsSlot": {
      description: "Description for Returns all Snapshots to the user.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSnapshotsSlot"],
          "listSnapshotsSlot",
          args,
          false,
        ),
    },
    "listSnapshotsFromDRSecondarySlot": {
      description:
        "Description for Returns all Snapshots to the user from DRSecondary endpoint.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSnapshotsFromDRSecondarySlot"],
          "listSnapshotsFromDRSecondarySlot",
          args,
          false,
        ),
    },
    "startSlot": {
      description:
        "Description for Starts an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["startSlot"], "startSlot", args, true),
    },
    "startNetworkTraceSlot": {
      description:
        "Description for Start capturing network packets for the site.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startNetworkTraceSlot"],
          "startNetworkTraceSlot",
          args,
          true,
        ),
    },
    "stopSlot": {
      description:
        "Description for Stops an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stopSlot"], "stopSlot", args, true),
    },
    "stopNetworkTraceSlot": {
      description:
        "Description for Stop ongoing capturing network packets for the site.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopNetworkTraceSlot"],
          "stopNetworkTraceSlot",
          args,
          true,
        ),
    },
    "syncRepositorySlot": {
      description: "Description for Sync web app repository.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncRepositorySlot"],
          "syncRepositorySlot",
          args,
          true,
        ),
    },
    "syncFunctionTriggersSlot": {
      description:
        "Description for Syncs function trigger metadata to the management database",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncFunctionTriggersSlot"],
          "syncFunctionTriggersSlot",
          args,
          true,
        ),
    },
    "listUsagesSlot": {
      description:
        "Description for Gets the quota usage information of an app (or deployment slot, if specified).",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "$filter": z.string().describe(
          "Return only information specified in the filter (using OData syntax). For example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsagesSlot"],
          "listUsagesSlot",
          args,
          false,
        ),
    },
    "deployWorkflowArtifactsSlot": {
      description:
        "Description for Creates the artifacts for web site, or a deployment slot.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
        "appSettings": z.unknown().describe(
          "Application settings of the workflow.",
        ).nullish(),
        "files": z.record(z.string(), z.unknown().nullable()).describe(
          "Files of the app.",
        ).nullish(),
        "filesToDelete": z.array(z.string()).describe(
          "Files of the app to delete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deployWorkflowArtifactsSlot"],
          "deployWorkflowArtifactsSlot",
          args,
          true,
        ),
    },
    "listWorkflowsConnectionsSlot": {
      description:
        "Lists logic app's connections for web site, or a deployment slot.",
      arguments: z.object({
        "slot": z.string().describe("Path parameter slot."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWorkflowsConnectionsSlot"],
          "listWorkflowsConnectionsSlot",
          args,
          false,
        ),
    },
    "analyzeCustomHostname": {
      description: "Description for Analyze a custom hostname.",
      arguments: z.object({
        "hostName": z.string().describe("Custom hostname.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["analyzeCustomHostname"],
          "analyzeCustomHostname",
          args,
          false,
        ),
    },
    "applySlotConfigToProduction": {
      description:
        "Description for Applies the configuration settings from the target slot onto the current slot.",
      arguments: z.object({
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applySlotConfigToProduction"],
          "applySlotConfigToProduction",
          args,
          true,
        ),
    },
    "backup": {
      description: "Description for Creates a backup of an app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": BackupRequestPropertiesInput.describe(
          "BackupRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backup"],
          "backup",
          args,
          true,
          "secretResult",
        ),
    },
    "updateApplicationSettings": {
      description:
        "Description for Replaces the application settings of an app.",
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
          OPS["updateApplicationSettings"],
          "updateApplicationSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "listApplicationSettings": {
      description: "Description for Gets the application settings of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listApplicationSettings"],
          "listApplicationSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "updateAuthSettings": {
      description:
        "Description for Updates the Authentication / Authorization settings associated with web app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": SiteAuthSettingsPropertiesInput.describe(
          "SiteAuthSettings resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAuthSettings"],
          "updateAuthSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "getAuthSettings": {
      description:
        "Description for Gets the Authentication/Authorization settings of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAuthSettings"],
          "getAuthSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "updateAzureStorageAccounts": {
      description:
        "Description for Updates the Azure storage account configurations of an app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(
          z.string(),
          AzureStorageInfoValueInput.nullable(),
        ).describe("Azure storage accounts.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAzureStorageAccounts"],
          "updateAzureStorageAccounts",
          args,
          true,
          "secretResult",
        ),
    },
    "listAzureStorageAccounts": {
      description:
        "Description for Gets the Azure storage account configurations of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAzureStorageAccounts"],
          "listAzureStorageAccounts",
          args,
          false,
          "secretResult",
        ),
    },
    "updateBackupConfiguration": {
      description:
        "Description for Updates the backup configuration of an app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": BackupRequestPropertiesInput.describe(
          "BackupRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBackupConfiguration"],
          "updateBackupConfiguration",
          args,
          true,
          "secretResult",
        ),
    },
    "deleteBackupConfiguration": {
      description:
        "Description for Deletes the backup configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteBackupConfiguration"],
          "deleteBackupConfiguration",
          args,
          true,
        ),
    },
    "getBackupConfiguration": {
      description: "Description for Gets the backup configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBackupConfiguration"],
          "getBackupConfiguration",
          args,
          false,
          "secretResult",
        ),
    },
    "updateConnectionStrings": {
      description: "Description for Replaces the connection strings of an app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.record(
          z.string(),
          ConnStringValueTypePairInput.nullable(),
        ).describe("Connection strings.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateConnectionStrings"],
          "updateConnectionStrings",
          args,
          true,
          "secretResult",
        ),
    },
    "listConnectionStrings": {
      description: "Description for Gets the connection strings of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionStrings"],
          "listConnectionStrings",
          args,
          false,
          "secretResult",
        ),
    },
    "updateMetadata": {
      description: "Description for Replaces the metadata of an app.",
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
          OPS["updateMetadata"],
          "updateMetadata",
          args,
          true,
        ),
    },
    "listMetadata": {
      description: "Description for Gets the metadata of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetadata"],
          "listMetadata",
          args,
          false,
        ),
    },
    "listPublishingCredentials": {
      description:
        "Description for Gets the Git/FTP publishing credentials of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPublishingCredentials"],
          "listPublishingCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "updateSitePushSettings": {
      description:
        "Description for Updates the Push settings associated with web app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": PushSettingsPropertiesInput.describe(
          "PushSettings resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSitePushSettings"],
          "updateSitePushSettings",
          args,
          true,
        ),
    },
    "listSitePushSettings": {
      description:
        "Description for Gets the Push settings associated with web app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSitePushSettings"],
          "listSitePushSettings",
          args,
          false,
        ),
    },
    "getWebSiteContainerLogs": {
      description:
        "Description for Gets the last lines of docker logs for the given site",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getWebSiteContainerLogs"],
          "getWebSiteContainerLogs",
          args,
          false,
        ),
    },
    "getContainerLogsZip": {
      description:
        "Description for Gets the ZIP archived docker log files for the given site",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getContainerLogsZip"],
          "getContainerLogsZip",
          args,
          false,
        ),
    },
    "discoverBackup": {
      description:
        "Description for Discovers an existing app backup that can be restored from a blob in Azure storage. Use this to get information about the databases stored in a backup.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": RestoreRequestPropertiesInput.describe(
          "RestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["discoverBackup"],
          "discoverBackup",
          args,
          true,
          "secretResult",
        ),
    },
    "getOneDeployStatus": {
      description:
        "Description for Invoke onedeploy status API /api/deployments and gets the deployment status for the site",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOneDeployStatus"],
          "getOneDeployStatus",
          args,
          false,
        ),
    },
    "createOneDeployOperation": {
      description:
        "Description for Invoke the OneDeploy publish web app extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOneDeployOperation"],
          "createOneDeployOperation",
          args,
          true,
        ),
    },
    "getFunctionsAdminToken": {
      description:
        "Description for Fetch a short lived token that can be exchanged for a master key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFunctionsAdminToken"],
          "getFunctionsAdminToken",
          args,
          false,
          "secretResult",
        ),
    },
    "listHostKeys": {
      description: "Description for Get host secrets for a function app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHostKeys"],
          "listHostKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listSyncStatus": {
      description:
        "Description for This is to allow calling via powershell and ARM template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSyncStatus"],
          "listSyncStatus",
          args,
          false,
        ),
    },
    "syncFunctions": {
      description:
        "Description for Syncs function trigger metadata to the management database",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncFunctions"],
          "syncFunctions",
          args,
          true,
        ),
    },
    "createOrUpdateHostSecret": {
      description: "Description for Add or update a host level secret.",
      arguments: z.object({
        "keyType": z.string().describe("Path parameter keyType."),
        "keyName": z.string().describe("Path parameter keyName."),
        "nameArg": z.string().describe("Key name").nullish(),
        "value": z.string().describe("Key value").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateHostSecret"],
          "createOrUpdateHostSecret",
          args,
          true,
          "secretResult",
        ),
    },
    "deleteHostSecret": {
      description: "Description for Delete a host level secret.",
      arguments: z.object({
        "keyType": z.string().describe("Path parameter keyType."),
        "keyName": z.string().describe("Path parameter keyName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteHostSecret"],
          "deleteHostSecret",
          args,
          true,
        ),
    },
    "listHybridConnections": {
      description:
        "Description for Retrieves all Service Bus Hybrid Connections used by this Web App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHybridConnections"],
          "listHybridConnections",
          args,
          false,
        ),
    },
    "listRelayServiceConnections": {
      description:
        "Description for Gets hybrid connections configured for an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRelayServiceConnections"],
          "listRelayServiceConnections",
          args,
          false,
          "secretResult",
        ),
    },
    "isCloneable": {
      description:
        "Description for Shows whether an app can be cloned to another resource group or subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["isCloneable"],
          "isCloneable",
          args,
          true,
        ),
    },
    "listSiteBackups": {
      description: "Description for Gets existing backups of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSiteBackups"],
          "listSiteBackups",
          args,
          false,
          "secretResult",
        ),
    },
    "listSyncFunctionTriggers": {
      description:
        "Description for This is to allow calling via powershell and ARM template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSyncFunctionTriggers"],
          "listSyncFunctionTriggers",
          args,
          false,
        ),
    },
    "updateMachineKey": {
      description: "Updates the machine key of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateMachineKey"],
          "updateMachineKey",
          args,
          true,
        ),
    },
    "migrateStorage": {
      description: "Description for Restores a web app.",
      arguments: z.object({
        "subscriptionName": z.string().describe("Azure subscription"),
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": StorageMigrationOptionsPropertiesInput.describe(
          "StorageMigrationOptions resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateStorage"],
          "migrateStorage",
          args,
          true,
        ),
    },
    "migrateMySql": {
      description:
        "Description for Migrates a local (in-app) MySql database to a remote MySql database.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": MigrateMySqlRequestPropertiesInput.describe(
          "MigrateMySqlRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateMySql"],
          "migrateMySql",
          args,
          true,
        ),
    },
    "listNetworkSecurityPerimeterConfigurations": {
      description:
        "Description for Gets all Network Security Perimeter Association Configurations for the site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNetworkSecurityPerimeterConfigurations"],
          "listNetworkSecurityPerimeterConfigurations",
          args,
          false,
        ),
    },
    "getNetworkSecurityPerimeterConfiguration": {
      description:
        "Description for Gets the Network Security Perimeter Association Configuration for the site for the specified Network Security Perimeter Association reference.",
      arguments: z.object({
        "networkSecurityPerimeterReference": z.string().describe(
          "Path parameter networkSecurityPerimeterReference.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkSecurityPerimeterConfiguration"],
          "getNetworkSecurityPerimeterConfiguration",
          args,
          false,
        ),
    },
    "getNetworkTraceOperation": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTraceOperation"],
          "getNetworkTraceOperation",
          args,
          false,
        ),
    },
    "startWebSiteNetworkTrace": {
      description:
        "Description for Start capturing network packets for the site (To be deprecated).",
      arguments: z.object({
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startWebSiteNetworkTrace"],
          "startWebSiteNetworkTrace",
          args,
          true,
        ),
    },
    "startWebSiteNetworkTraceOperation": {
      description:
        "Description for Start capturing network packets for the site.",
      arguments: z.object({
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startWebSiteNetworkTraceOperation"],
          "startWebSiteNetworkTraceOperation",
          args,
          true,
        ),
    },
    "stopWebSiteNetworkTrace": {
      description:
        "Description for Stop ongoing capturing network packets for the site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopWebSiteNetworkTrace"],
          "stopWebSiteNetworkTrace",
          args,
          true,
        ),
    },
    "getNetworkTraces": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTraces"],
          "getNetworkTraces",
          args,
          false,
        ),
    },
    "getNetworkTraceOperationV2": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTraceOperationV2"],
          "getNetworkTraceOperationV2",
          args,
          false,
        ),
    },
    "getNetworkTracesV2": {
      description:
        "Description for Gets a named operation for a network trace capturing (or deployment slot, if specified).",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getNetworkTracesV2"],
          "getNetworkTracesV2",
          args,
          false,
        ),
    },
    "generateNewSitePublishingPassword": {
      description:
        "Description for Generates a new publishing password for an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateNewSitePublishingPassword"],
          "generateNewSitePublishingPassword",
          args,
          true,
        ),
    },
    "listPerfMonCounters": {
      description: "Description for Gets perfmon counters for web app.",
      arguments: z.object({
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPerfMonCounters"],
          "listPerfMonCounters",
          args,
          false,
        ),
    },
    "getSitePhpErrorLogFlag": {
      description: "Description for Gets web app's event logs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSitePhpErrorLogFlag"],
          "getSitePhpErrorLogFlag",
          args,
          false,
        ),
    },
    "listPremierAddOns": {
      description: "Description for Gets the premier add-ons of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPremierAddOns"],
          "listPremierAddOns",
          args,
          false,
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
    "listPublishingProfileXmlWithSecrets": {
      description:
        "Description for Gets the publishing profile for an app (or deployment slot, if specified).",
      arguments: z.object({
        "format": z.string().describe(
          "Name of the format. Valid values are:\nFileZilla3\nWebDeploy -- default\nFtp Known values: FileZilla3, WebDeploy, Ftp.",
        ).nullish(),
        "includeDisasterRecoveryEndpoints": z.boolean().describe(
          "Include the DisasterRecover endpoint if true",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPublishingProfileXmlWithSecrets"],
          "listPublishingProfileXmlWithSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "resetProductionSlotConfig": {
      description:
        "Description for Resets the configuration settings of the current slot if they were previously modified by calling the API with POST.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetProductionSlotConfig"],
          "resetProductionSlotConfig",
          args,
          true,
        ),
    },
    "restart": {
      description:
        "Description for Restarts an app (or deployment slot, if specified).",
      arguments: z.object({
        "softRestart": z.boolean().describe(
          "Specify true to apply the configuration settings and restarts the app only if necessary. By default, the API always restarts and reprovisions the app.",
        ).optional(),
        "synchronous": z.boolean().describe(
          "Specify true to block until the app is restarted. By default, it is set to false, and the API responds immediately (asynchronous).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "restoreFromBackupBlob": {
      description:
        "Description for Restores an app from a backup blob in Azure Storage.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": RestoreRequestPropertiesInput.describe(
          "RestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreFromBackupBlob"],
          "restoreFromBackupBlob",
          args,
          true,
        ),
    },
    "restoreFromDeletedApp": {
      description:
        "Description for Restores a deleted web app to this web app.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": DeletedAppRestoreRequestPropertiesInput.describe(
          "DeletedAppRestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreFromDeletedApp"],
          "restoreFromDeletedApp",
          args,
          true,
        ),
    },
    "restoreSnapshot": {
      description: "Description for Restores a web app from a snapshot.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": SnapshotRestoreRequestPropertiesInput.describe(
          "SnapshotRestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreSnapshot"],
          "restoreSnapshot",
          args,
          true,
        ),
    },
    "listSlotDifferencesFromProduction": {
      description:
        "Description for Get the difference in configuration settings between two web app slots.",
      arguments: z.object({
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSlotDifferencesFromProduction"],
          "listSlotDifferencesFromProduction",
          args,
          false,
        ),
    },
    "swapSlotWithProduction": {
      description: "Description for Swaps two deployment slots of an app.",
      arguments: z.object({
        "targetSlot": z.string().describe(
          "Destination deployment slot during swap operation.",
        ).nullish(),
        "preserveVnet": z.boolean().describe(
          "<code>true</code> to preserve Virtual Network to the slot during swap; otherwise, <code>false</code>.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["swapSlotWithProduction"],
          "swapSlotWithProduction",
          args,
          true,
        ),
    },
    "listSnapshots": {
      description: "Description for Returns all Snapshots to the user.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSnapshots"],
          "listSnapshots",
          args,
          false,
        ),
    },
    "listSnapshotsFromDRSecondary": {
      description:
        "Description for Returns all Snapshots to the user from DRSecondary endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSnapshotsFromDRSecondary"],
          "listSnapshotsFromDRSecondary",
          args,
          false,
        ),
    },
    "start": {
      description:
        "Description for Starts an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "startNetworkTrace": {
      description:
        "Description for Start capturing network packets for the site.",
      arguments: z.object({
        "durationInSeconds": z.number().int().describe(
          "The duration to keep capturing in seconds.",
        ).optional(),
        "maxFrameLength": z.number().int().describe(
          "The maximum frame length in bytes (Optional).",
        ).optional(),
        "sasUrl": z.string().describe("The Blob URL to store capture file.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startNetworkTrace"],
          "startNetworkTrace",
          args,
          true,
        ),
    },
    "stop": {
      description:
        "Description for Stops an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "stopNetworkTrace": {
      description:
        "Description for Stop ongoing capturing network packets for the site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopNetworkTrace"],
          "stopNetworkTrace",
          args,
          true,
        ),
    },
    "syncRepository": {
      description: "Description for Sync web app repository.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncRepository"],
          "syncRepository",
          args,
          true,
        ),
    },
    "syncFunctionTriggers": {
      description:
        "Description for Syncs function trigger metadata to the management database",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncFunctionTriggers"],
          "syncFunctionTriggers",
          args,
          true,
        ),
    },
    "listUsages": {
      description:
        "Description for Gets the quota usage information of an app (or deployment slot, if specified).",
      arguments: z.object({
        "$filter": z.string().describe(
          "Return only information specified in the filter (using OData syntax). For example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsages"],
          "listUsages",
          args,
          false,
        ),
    },
    "deployWorkflowArtifacts": {
      description:
        "Description for Creates the artifacts for web site, or a deployment slot.",
      arguments: z.object({
        "appSettings": z.unknown().describe(
          "Application settings of the workflow.",
        ).nullish(),
        "files": z.record(z.string(), z.unknown().nullable()).describe(
          "Files of the app.",
        ).nullish(),
        "filesToDelete": z.array(z.string()).describe(
          "Files of the app to delete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deployWorkflowArtifacts"],
          "deployWorkflowArtifacts",
          args,
          true,
        ),
    },
    "listWorkflowsConnections": {
      description:
        "Lists logic app's connections for web site, or a deployment slot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWorkflowsConnections"],
          "listWorkflowsConnections",
          args,
          false,
        ),
    },
    "listHistoryForWebApp": {
      description:
        "Description for Get past recommendations for an app, optionally specified by the time range.",
      arguments: z.object({
        "expiredOnly": z.boolean().describe(
          "Specify <code>false</code> to return all recommendations. The default is <code>true</code>, which returns only expired recommendations.",
        ).optional(),
        "$filter": z.string().describe(
          "Filter is specified by using OData syntax. Example: $filter=channel eq 'Api' or channel eq 'Notification' and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[PT1H|PT1M|P1D]",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHistoryForWebApp"],
          "listHistoryForWebApp",
          args,
          false,
        ),
    },
    "listRecommendedRulesForWebApp": {
      description: "Description for Get all recommendations for an app.",
      arguments: z.object({
        "featured": z.boolean().describe(
          "Specify <code>true</code> to return only the most critical recommendations. The default is <code>false</code>, which returns all recommendations.",
        ).optional(),
        "$filter": z.string().describe(
          "Return only channels specified in the filter. Filter is specified by using OData syntax. Example: $filter=channel eq 'Api' or channel eq 'Notification'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRecommendedRulesForWebApp"],
          "listRecommendedRulesForWebApp",
          args,
          false,
        ),
    },
    "disableAllForWebApp": {
      description: "Description for Disable all recommendations for an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAllForWebApp"],
          "disableAllForWebApp",
          args,
          true,
        ),
    },
    "resetAllFiltersForWebApp": {
      description:
        "Description for Reset all recommendation opt-out settings for an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetAllFiltersForWebApp"],
          "resetAllFiltersForWebApp",
          args,
          true,
        ),
    },
    "regenerateAccessKey": {
      description:
        "Regenerates the callback URL access key for request triggers.",
      arguments: z.object({
        "workflowName": z.string().describe("Path parameter workflowName."),
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateAccessKey"],
          "regenerateAccessKey",
          args,
          true,
        ),
    },
    "validate": {
      description: "Validates the workflow definition.",
      arguments: z.object({
        "workflowName": z.string().describe("Path parameter workflowName."),
        "locationArg": z.string().describe("The resource location.").nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "The resource tags.",
        ).nullish(),
        "propertiesArg": WorkflowPropertiesInput.describe(
          "The workflow properties.",
        ).nullish(),
        "identityArg": ManagedServiceIdentityInput.describe(
          "Managed service identity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "refreshSiteSilos": {
      description:
        "Forces a fresh revision for an Active Backup primary Web App and re-syncs all of its silos. The refresh request is recorded synchronously; silos then converge asynchronously — track progress through each silo's revisionNumber.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSiteSilos"],
          "refreshSiteSilos",
          args,
          true,
        ),
    },
    "listMetricDefinitions": {
      description:
        "Gets all metric definitions of an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricDefinitions"],
          "listMetricDefinitions",
          args,
          false,
        ),
    },
    "listMetrics": {
      description:
        "Gets performance metrics of an app (or deployment slot, if specified).",
      arguments: z.object({
        "details": z.boolean().describe(
          'Specify "true" to include metric details in the response. It is "false" by default.',
        ).optional(),
        "$filter": z.string().describe(
          "Return only metrics specified in the filter (using OData syntax). For example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetrics"],
          "listMetrics",
          args,
          false,
        ),
    },
    "recover": {
      description: "Recovers a web app to a previous snapshot.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.object({
          "snapshotTime": z.string().describe(
            "Point in time in which the app recovery should be attempted, formatted as a DateTime string.",
          ).nullish(),
          "recoveryTarget": SnapshotRecoveryTargetInput.describe(
            "Specifies the web app that snapshot contents will be written to.",
          ).nullish(),
          "overwrite": z.boolean().describe(
            "If <code>true</code> the recovery operation can overwrite source app; otherwise, <code>false</code>.",
          ),
          "recoverConfiguration": z.boolean().describe(
            "If true, site configuration, in addition to content, will be reverted.",
          ).nullish(),
          "ignoreConflictingHostNames": z.boolean().describe(
            "If true, custom hostname conflicts will be ignored when recovering to a target web app.\nThis setting is only necessary when RecoverConfiguration is enabled.",
          ).nullish(),
        }).describe("SnapshotRecoveryRequest resource specific properties")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["recover"], "recover", args, true),
    },
    "listBySite": {
      description:
        "Description for Gets the category of ResourceHealthMetadata to use for the given site as a collection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySite"],
          "listBySite",
          args,
          false,
        ),
    },
    "copyProductionSlot": {
      description:
        "Copies a deployment slot to another deployment slot of an app.",
      arguments: z.object({
        "targetSlot": z.string().describe(
          "Destination deployment slot during copy operation.",
        ).nullish(),
        "siteConfig": SiteConfigInput2.describe(
          "The site object which will be merged with the source slot site\nto produce new destination slot site object.\n<code>null</code> to just copy source slot content. Otherwise a <code>Site</code>\nobject with properties to override source slot site.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["copyProductionSlot"],
          "copyProductionSlot",
          args,
          true,
        ),
    },
    "discoverRestore": {
      description:
        "Discovers an existing app backup that can be restored from a blob in Azure storage.",
      arguments: z.object({
        "kindArg": z.string().describe("Kind of resource.").nullish(),
        "propertiesArg": z.object({
          "storageAccountUrl": z.string().describe("SAS URL to the container."),
          "blobName": z.string().describe(
            "Name of a blob which contains the backup.",
          ).nullish(),
          "overwrite": z.boolean().describe(
            "<code>true</code> if the restore operation can overwrite target app; otherwise, <code>false</code>. <code>true</code> is needed if trying to restore over an existing app.",
          ),
          "siteName": z.string().describe("Name of an app.").nullish(),
          "databases": z.array(DatabaseBackupSettingInput2).describe(
            "Collection of databases which should be restored. This list has to match the list of databases included in the backup.",
          ).nullish(),
          "ignoreConflictingHostNames": z.boolean().describe(
            "Changes a logic when restoring an app with custom domains. <code>true</code> to remove custom domains automatically. If <code>false</code>, custom domains are added to \nthe app's object when it is being restored, but that might fail due to conflicts during the operation.",
          ).nullish(),
          "ignoreDatabases": z.boolean().describe(
            "Ignore the databases and only restore the site content",
          ).nullish(),
          "appServicePlan": z.string().describe(
            "Specify app service plan that will own restored site.",
          ).nullish(),
          "operationType": z.enum([
            "Default",
            "Clone",
            "Relocation",
            "Snapshot",
          ]).describe("Operation type.").nullish(),
          "adjustConnectionStrings": z.boolean().describe(
            "<code>true</code> if SiteConfig.ConnectionStrings should be set in new app; otherwise, <code>false</code>.",
          ).nullish(),
          "hostingEnvironment": z.string().describe(
            "App Service Environment name, if needed (only when restoring an app to an App Service Environment).",
          ).nullish(),
        }).describe("RestoreRequest resource specific properties").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["discoverRestore"],
          "discoverRestore",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
